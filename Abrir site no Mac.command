#!/bin/bash
# Duplo clique para abrir o site do Esphera neste computador.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
PORTA=4028
echo ""
echo "  ESPHERA GLAMPING"
echo ""
if ! command -v node >/dev/null 2>&1; then
  echo "  Falta instalar o Node.js (gratuito). Vou abrir a página de download."
  echo "  Instale a versão LTS e depois dê duplo clique neste arquivo de novo."
  open "https://nodejs.org/pt" 2>/dev/null
  read -n 1 -s -r -p "  Pressione qualquer tecla para fechar."
  exit 1
fi
if [ ! -x node_modules/.bin/next ]; then
  echo "  Primeira vez: baixando os componentes (1 a 3 minutos)..."
  npm install --no-audit --no-fund --loglevel=error || { read -n 1 -s -r -p "  Não consegui baixar. Confira a internet e tente de novo."; exit 1; }
fi
echo "  Preparando o site..."
npm run build > .abrir-site.log 2>&1 || { tail -20 .abrir-site.log; read -n 1 -s -r -p "  Algo falhou na preparação. O texto acima mostra o motivo."; exit 1; }
IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)
echo ""
echo "  Neste computador:  http://localhost:$PORTA"
[ -n "$IP" ] && echo "  No celular (mesmo Wi-Fi):  http://$IP:$PORTA"
echo ""
echo "  Deixe esta janela aberta enquanto navega. Para encerrar, feche-a."
echo ""
(sleep 3; open "http://localhost:$PORTA" 2>/dev/null) &
npm run serve -- -p $PORTA
