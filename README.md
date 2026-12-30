# Market Intelligence — Dropshipping Edition
Aplicação local, sem login nem servidor externo.

## Windows
1. Instale o Node.js LTS (nodejs.org).
2. Extraia o ZIP e dê dois cliques em `iniciar.bat`. A primeira vez precisa de internet.
3. Abre em http://localhost:5173. Use sempre o mesmo navegador e endereço.

Testes: `npm test`. Backup e restauração: menu Backup.

## Atualizar
Faça backup, pare o app e substitua os arquivos. O banco fica no navegador, não na pasta.

## Estrutura
`src/modules` (um por pasta, detectados automaticamente), `src/services` (banco e backup), `tests`.

## Limitações e fontes
Sem conectores automáticos: concorrentes e tendências são registrados à mão ou por CSV/JSON. Funciona offline após instalado, pelo iniciar.bat (sem PWA). Imagens de concorrentes não são armazenadas. Vínculo entre concorrente e produto é pelo nome.
