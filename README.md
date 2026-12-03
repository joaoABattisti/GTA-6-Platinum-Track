# GTA VI Tracker

PWA responsiva para acompanhar troféus, checklist de 100%, capítulos e colecionáveis de GTA VI. Projeto independente, sem afiliação oficial.

## Fontes e critérios dos dados

- **Troféus:** nomes e objetivos curtos transcritos das capturas do catálogo oficial do PlayStation fornecidas pelo usuário. O catálogo confirma o conjunto de 55 troféus single-player.
- **Dicas detalhadas:** conferidas com o texto do Estadão/TechTudo Voxel enviado pelo usuário e com o guia da PowerPyx.
- **Checklist de 100%:** metas compiladas do guia [PowerPyx](https://www.powerpyx.com/gta-6-100-completion-checklist-guide). Algumas linhas têm divergências entre guias, destacadas no próprio tracker em vez de tratadas como consenso.
- **Observação do usuário:** no troféu do coquetel em Ocean Beach, outro drink além do Apple Martini também desbloqueou o troféu no teste do usuário.
- **Exploração:** a tela mostra totais confirmados, mas ainda não contém coordenadas ou posições individuais de colecionáveis.

Os guias são fontes independentes; não são documentos oficiais da Rockstar. Os nomes da lista de troféus foram conferidos nas capturas do PS5/PS App. Revisão dos dados: 3 de dezembro de 2026.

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

- Painel para os 55 troféus, 35 requisitos de 100% e 5 capítulos.
- Busca e filtro dos troféus por categoria e estado.
- Notas nos requisitos em que fontes divergem.
- Resumo das metas de colecionáveis e exploração; posições individuais ainda não incluídas.
- Marcações guardadas no armazenamento local do navegador.
- Exportação e importação de backup JSON.
- Manifest e service worker para instalação e uso offline após a primeira abertura em localhost ou HTTPS.
- Layout responsivo para computador e celular.

Os dados de progresso ficam no navegador. Exporte regularmente uma cópia caso os dados locais sejam limpos.

## Arquivos

- `index.html` — estrutura da aplicação
- `styles.css` — tema e layout responsivo
- `app.js` — telas, dados, salvamento e backup JSON
- `manifest.webmanifest` — metadados PWA
- `service-worker.js` — cache para uso offline
- `icon.svg` — ícone
- `apple-touch-icon.png` — ícone para a tela inicial do iPhone
- `INICIAR-GTA-VI-TRACKER.bat` — inicializador local do Windows
