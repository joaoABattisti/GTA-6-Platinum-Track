# GTA VI Tracker

PWA responsiva de acompanhamento pessoal com tema Vice City. Projeto independente, sem afiliação oficial.

## Aviso sobre os dados

**Este projeto não contém dados oficiais de GTA VI.** Troféus, checklist e capítulos vêm como conteúdo demonstrativo, claramente marcado na interface. Nomes, requisitos, quantidade de capítulos, locais e progresso real não foram presumidos. Substitua os exemplos somente por informações verificadas.

O foco atual é PlayStation 5. A estrutura mantém uma referência para Xbox, sem afirmar disponibilidade ou paridade de recursos.

## Iniciar no Windows

1. Extraia o ZIP para uma pasta.
2. Instale Python 3, se necessário, e confirme que o comando `python` funciona no Prompt de Comando.
3. Abra a pasta extraída e execute `INICIAR-GTA-VI-TRACKER.bat`.
4. O navegador abrirá `http://localhost:8000`. Mantenha a janela do servidor aberta durante o uso.
5. Para parar, volte à janela do servidor e pressione `Ctrl+C`.

Alternativa manual: abra o Prompt de Comando na pasta do projeto e execute:

    python -m http.server 8000

Depois, acesse `http://localhost:8000`. Abrir `index.html` diretamente não ativa os recursos PWA.

## Instalar no iPhone

A instalação no iPhone exige que os arquivos estejam publicados em um endereço **HTTPS**. Este pacote não publica nem hospeda o site.

1. Publique a pasta do projeto em um serviço de hospedagem estática que ofereça HTTPS.
2. No iPhone, abra o endereço HTTPS no Safari.
3. Toque em **Compartilhar** → **Adicionar à Tela de Início**.

Sem HTTPS, não é possível instalar esta cópia no iPhone a partir do endereço local do PC.

## Recursos

- Painel de progresso para troféus, checklist e capítulos.
- Marcações guardadas no armazenamento local do navegador.
- Planejamento neutro por capítulos, sem eventos de história inventados.
- Proteção contra spoilers ativada por padrão; conteúdo futuro aceita o campo `spoiler: true`.
- Área de exploração preparada para expansão, sem mapa, coordenadas ou locais inventados.
- Exportação e importação de backup JSON.
- Manifest e service worker para instalação e uso offline após a primeira abertura online em localhost ou HTTPS.
- Layout responsivo para computador e celular.

Os dados ficam no navegador. Exportar regularmente mantém uma cópia do progresso caso os dados locais sejam limpos.

## Arquivos

- `index.html` — estrutura da aplicação
- `styles.css` — tema e layout responsivo
- `app.js` — telas, dados demonstrativos, salvamento e backup JSON
- `manifest.webmanifest` — metadados PWA
- `service-worker.js` — cache para uso offline
- `icon.svg` — ícone
- `apple-touch-icon.png` — ícone para a tela inicial do iPhone
- `INICIAR-GTA-VI-TRACKER.bat` — inicializador local do Windows
