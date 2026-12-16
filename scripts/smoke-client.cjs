const { chromium, devices } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');

const root = (process.env.SITE_URL || 'https://espheraglamping.vercel.app').replace(/\/$/, '');
const routes = ['/', '/casamentos', '/eventos-corporativos', '/reunioes-empresariais', '/retiros-corporativos', '/aniversarios', '/cerimonialistas', '/o-espaco', '/gastronomia', '/galeria', '/agendar-visita', '/politica-de-privacidade'];
const chrome = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(fs.existsSync);
if (!chrome) throw new Error('Chrome/Chromium não encontrado no runner.');

(async () => {
  const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const results = [];
  fs.mkdirSync('/tmp/esphera-screenshots', { recursive: true });

  for (const mode of ['mobile', 'desktop']) {
    const context = await browser.newContext(mode === 'mobile'
      ? { ...devices['Pixel 7'], locale: 'pt-BR' }
      : { viewport: { width: 1440, height: 900 }, locale: 'pt-BR' });

    for (const route of routes) {
      const page = await context.newPage();
      const pageErrors = [];
      const consoleErrors = [];
      page.on('pageerror', e => pageErrors.push(String(e?.stack || e?.message || e)));
      page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });
      page.on('crash', () => pageErrors.push('Chrome renderer crashed'));

      let responseStatus;
      try {
        const response = await page.goto(root + route, { waitUntil: 'domcontentloaded', timeout: 25000 });
        responseStatus = response?.status();
        await page.waitForTimeout(2500);
        const failedOverlay = await page.locator('text=Application error: a client-side exception has occurred').count();
        const h1 = await page.locator('h1').count();
        if (responseStatus !== 200) pageErrors.push('HTTP ' + responseStatus);
        if (failedOverlay) pageErrors.push('Next client-side Application error overlay detected');
        if (!h1) pageErrors.push('No h1 rendered');
        if (route === '/') {
          const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
          if (!canonical || !canonical.startsWith('https://')) {
            pageErrors.push('Canonical absoluta ausente ou inválida na home');
          }
          const metaDescription = await page.locator('meta[name="description"]').getAttribute('content');
          if (!metaDescription || !/Gravataí/i.test(metaDescription)) {
            pageErrors.push('Meta description local ausente');
          }
          const expectedIndexed = process.env.NEXT_PUBLIC_SITE_URL === 'https://eventos.espheraglamping.com.br' &&
            process.env.NEXT_PUBLIC_ENABLE_INDEXING === 'true';
          const robotsMeta = await page.locator('meta[name="robots"]').getAttribute('content');
          if (!expectedIndexed && !/noindex/i.test(robotsMeta || '')) {
            pageErrors.push('Prévia sem diretiva noindex de proteção');
          }
          if (expectedIndexed && /noindex/i.test(robotsMeta || '')) {
            pageErrors.push('Produção aprovada ainda com noindex');
          }
        }
        if (route === '/casamentos') {
          if (!(await page.getByRole('heading', { name: /Menos convidados, mais significado/i }).count())) {
            pageErrors.push('Seção editorial mini weddings ausente');
          }
          if (!(await page.getByText(/Posso realizar um mini wedding sem contratar hospedagem/i).count())) {
            pageErrors.push('FAQ de hospedagem para mini weddings ausente');
          }
        }
        if (route === '/o-espaco') {
          if (!(await page.getByText(/240 m² de área coberta/i).count())) {
            pageErrors.push('Capacidade fornecida pelo André ausente no FAQ');
          }
          const cards = page.locator('section[aria-labelledby="experience-details-title"] article h3');
          const labels = await cards.allTextContents();
          if (labels.slice(0,3).join(' | ') !== 'Sede principal | Áreas externas | Oito domos geodésicos') {
            pageErrors.push('Ordem da sede, áreas externas e domos incorreta');
          }
        }
        if (['/casamentos','/o-espaco','/eventos-corporativos','/aniversarios'].includes(route)) {
          if (!(await page.locator(route === '/casamentos' ? '#wedding-carousel-title' : 'section[aria-labelledby^="photography-"]').count())) {
            pageErrors.push('Carrossel de experiências ausente');
          }
        }
        // Check interactions, not just server-rendered HTML. A previous homepage
        // regression returned HTTP 200 but crashed during client hydration.
        if (mode === 'mobile' && route === '/') {
          const toggle = page.getByRole('button', { name: 'Abrir menu' });
          if (await toggle.count()) {
            await toggle.click();
            const menu = page.locator('#esphera-mobile-nav');
            if (!(await menu.isVisible())) pageErrors.push('Menu mobile não abriu');
            await page.getByRole('button', { name: 'Fechar menu' }).click();
            await page.waitForTimeout(900); // o painel se recolhe com uma transição curta
            if (await menu.isVisible()) pageErrors.push('Menu mobile não fechou');
          } else {
            pageErrors.push('Controle do menu mobile ausente');
          }
        }
        if (mode === 'mobile' && route === '/') {
          const featured = page.locator('#eventos a[href="/casamentos"], #eventos a[href="/eventos-corporativos"], #eventos a[href="/aniversarios"]');
          if (await featured.count() !== 3) pageErrors.push('Três destaques principais não encontrados');
          const compactMeeting = page.locator('#eventos a[href="/reunioes-empresariais"]:visible');
          const compactRetreat = page.locator('#eventos a[href="/retiros-corporativos"]:visible');
          if (!(await compactMeeting.count()) || !(await compactRetreat.count())) {
            pageErrors.push('Atalhos de reuniões e retiros ausentes no mobile');
          }
        }
        if (route === '/agendar-visita') {
          const form = page.locator('#contato form');
          if (!(await form.count())) pageErrors.push('Formulário de contato ausente');
          else {
            await form.locator('button[type="submit"]').click();
            if (!(await form.getByRole('alert').count())) pageErrors.push('Formulário não valida campos vazios');
            if (!(await form.getByRole('button', { name: /Solicitar atendimento no WhatsApp/i }).count())) {
              pageErrors.push('Ação principal do formulário ausente');
            }
            if (!(await form.getByRole('link', { name: /Preencher formulário oficial/i }).count())) {
              pageErrors.push('Canal oficial de proposta não está acessível antes dos campos');
            }
          }
        }
        if (route === '/galeria') {
          const grid = page.locator('#fotografias .editorial-gallery');
          const photos = grid.locator('figure');
          if (await photos.count() !== 12) pageErrors.push('Galeria inicial deve exibir 12 fotografias');
          if (!(await page.getByText('12 de 173 fotografias', {exact:true}).count())) pageErrors.push('Acervo de 173 fotografias não encontrado');
          const expandPhoto = grid.getByRole('button', {name:/^Ampliar:/}).first();
          await expandPhoto.click();
          const dialog = page.getByRole('dialog',{name:'Fotografia ampliada'});
          if (!(await dialog.isVisible())) pageErrors.push('Galeria não abriu lightbox');
          else {
            await dialog.getByRole('button',{name:'Próxima'}).click();
            if (!(await dialog.getByText(/2 \/ 173/).count())) pageErrors.push('Navegação do lightbox não avançou');
            await page.keyboard.press('Escape');
            if (await dialog.isVisible()) pageErrors.push('Escape não fechou lightbox');
          }
          await page.getByRole('button',{name:/Ver mais fotografias/}).click();
          if (await photos.count() !== 24) pageErrors.push('Carregamento progressivo não exibiu 24 fotos');
          const categories = [['Casamentos',54],['Gastronomia',22],['O Espaço',31],['Celebrações',18],['Cerimonialistas',13],['Corporativos · Ambientação',22],['Retiros e reuniões · Ambientação',13]];
          for (const [label,count] of categories) {
            await page.locator('#fotografias').getByRole('button',{name:label,exact:true}).click();
            if (await photos.count() !== Math.min(count,12)) pageErrors.push('Filtro incorreto: '+label);
            if (!(await page.getByText(Math.min(count,12)+' de '+count+' fotografias',{exact:true}).count())) pageErrors.push('Contagem incorreta: '+label);
            const gaps = await grid.evaluate(el=>{
              const bounds=el.getBoundingClientRect(),rows=[];
              for(const item of el.querySelectorAll('figure')){
                const r=item.getBoundingClientRect();
                let row=rows.find(x=>Math.abs(x.top-r.top)<2);
                if(!row){row={top:r.top,left:r.left,right:r.right};rows.push(row);}
                else{row.left=Math.min(row.left,r.left);row.right=Math.max(row.right,r.right);}
              }
              return rows.filter(r=>Math.abs(r.left-bounds.left)>3||Math.abs(r.right-bounds.right)>3).length;
            });
            if(gaps)pageErrors.push('Linha de galeria incompleta: '+label);
          }
        }
      } catch (err) {
        pageErrors.push('navigation error: ' + String(err));
      }

      if (pageErrors.length) {
        const filename = mode + '-' + route.replace(/\W+/g, '_') + '.png';
        await page.screenshot({ path: path.join('/tmp/esphera-screenshots', filename), fullPage: false }).catch(() => {});
      }

      results.push({ mode, route, status: responseStatus, pageErrors, consoleErrors: consoleErrors.slice(0, 8) });
      console.log(JSON.stringify(results[results.length - 1]));
      await page.close();
    }
    await context.close();
  }
  await browser.close();

  const errors = results.filter(r => r.pageErrors.length);
  if (errors.length) {
    console.error('FALHA: exceções JS em ' + errors.length + ' verificações; veja os detalhes acima.');
    process.exitCode = 1;
  } else {
    console.log('PASSOU: todas as rotas renderizaram sem exceções JavaScript não tratadas.');
  }
})().catch(err => { console.error(err.stack || err); process.exitCode = 1; });
