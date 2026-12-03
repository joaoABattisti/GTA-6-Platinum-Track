const KEY = "gta-vi-tracker-v2";

const TROPHIES = [
  {id:"vice-city-cobra-caro",name:"Vice City cobra caro!",kind:"Platina",group:"História",desc:"Conquiste todos os outros troféus do modo história para receber a Platina."},
  {id:"vivendo-no-paraiso",name:"Vivendo no paraíso",kind:"Bronze",group:"História",desc:"Conclua a missão Gone Fishing. Troféu de história."},
  {id:"paraiso-perdido",name:"Paraíso perdido",kind:"Bronze",group:"História",desc:"Conclua o Capítulo 1. Desbloqueia no início do Capítulo 2."},
  {id:"rabeta-droga-grana",name:"T***, rabeta, droga e grana",kind:"Bronze",group:"História",desc:"Conclua o Capítulo 2. Desbloqueia no início do Capítulo 3."},
  {id:"vice-city-baby",name:"Vice City, baby!",kind:"Bronze",group:"História",desc:"Conclua o Capítulo 3."},
  {id:"no-topo-do-mundo",name:"No topo do mundo",kind:"Bronze",group:"História",desc:"Conclua o Capítulo 4."},
  {id:"hora-de-sair",name:"Tem que saber a hora de sair",kind:"Ouro",group:"História",desc:"Conclua a última missão da história."},
  {id:"confia",name:"Confia",kind:"Bronze",group:"História",desc:"Conclua Breakfast Run."},
  {id:"fechando-a-conta",name:"Fechando a conta",kind:"Bronze",group:"História",desc:"Conclua The Cartel Heist."},
  {id:"questoes-de-familia",name:"Questões de família",kind:"Bronze",group:"História",desc:"Conclua Child's Play."},
  {id:"dwngrade",name:"DWNGRADE",kind:"Bronze",group:"História",desc:"Conclua Headliners."},
  {id:"extraviado",name:"Extraviado",kind:"Bronze",group:"História",desc:"Conclua VCIA Takedown."},
  {id:"empoderado",name:"Empoderado",kind:"Bronze",group:"História",desc:"Conclua Operation Savage Glory."},
  {id:"longa-estrada",name:"Longa estrada",kind:"Ouro",group:"Conclusão",desc:"Atinja 100% no checklist de conclusão do jogo. O checklist aparece após a história."},
  {id:"manobras-cranios",name:"Manobras e crânios rachados",kind:"Prata",group:"Atividades",desc:"Complete 250 acrobacias, em qualquer combinação das 397 disponíveis. O checklist de 100% pede 300."},
  {id:"pau-pra-toda-obra",name:"Pau pra toda obra",kind:"Bronze",group:"Atividades",desc:"Experimente uma vez cada um dos 9 tipos: pesca, caça, golfe, estande de tiro, sinuca, basquete, videogame, corrida ou drone e acrobacia."},
  {id:"atirador",name:"O atirador",kind:"Prata",group:"Atividades",desc:"Conquiste ouro nos 42 desafios dos estandes de tiro."},
  {id:"top-fun",name:"Top Fun",kind:"Bronze",group:"Atividades",desc:"Vença uma corrida de drone em cada um dos 14 locais (42 provas no total)."},
  {id:"sempre-no-corre",name:"Sempre no corre",kind:"Bronze",group:"Atividades",desc:"Vença 20 corridas diferentes. São 40 locais de corrida segundo PowerPyx."},
  {id:"pega-na-minha-vara",name:"Pega na minha vara",kind:"Bronze",group:"Atividades",desc:"Derrote Cal em um desafio de pesca. A missão é marcada após Feng Shui, no Capítulo 1."},
  {id:"meia-lua-soco",name:"Meia-lua e soco",kind:"Bronze",group:"Atividades",desc:"Termine todas as fases de um dos 4 videogames; não é necessário vencer todos os desafios internos."},
  {id:"rumo-reabilitacao",name:"Rumo à reabilitação",kind:"Bronze",group:"Missões secundárias",desc:"Conclua a missão final de Andy. Linha exclusiva de Lucia, com 5 missões."},
  {id:"nao-foi-acidente",name:"Não foi acidente de barco",kind:"Bronze",group:"Missões secundárias",desc:"Conclua a missão final de Kenton após avançar na sequência de mergulhos e tesouros."},
  {id:"estrada-solitaria",name:"Estrada solitária",kind:"Bronze",group:"Missões secundárias",desc:"Conclua a missão final de Billy. A linha dele tem 5 missões."},
  {id:"estranhos-doidos",name:"Estranhos e doidos",kind:"Prata",group:"Missões secundárias",desc:"Conclua 8 linhas de missões de Estranhos e Doidos. Nem toda missão opcional conta para este troféu."},
  {id:"oferta-procura",name:"Oferta e procura",kind:"Bronze",group:"Missões secundárias",desc:"Conclua a missão final de Randy, após avançar nas entregas de veículos da lista dele."},
  {id:"spin-on-this",name:"Spin On This!",kind:"Bronze",group:"Missões secundárias",desc:"Conclua a missão final de Tyrone. Destrua laboratórios sintéticos nas atividades marcadas e avance na linha dele."},
  {id:"pensamentos-positivos",name:"Pensamentos positivos",kind:"Bronze",group:"Exploração",desc:"Medite nos pontos marcados no mundo aberto. A meditação opcional na casa de Jason no Capítulo 1 não é necessária, segundo PowerPyx."},
  {id:"presa-facil",name:"Presa fácil",kind:"Bronze",group:"Exploração",desc:"Cace um animal único para Bret e avance na linha de caça dele, jogando com Jason."},
  {id:"nao-toca-baralho",name:"Não toca no meu baralho",kind:"Prata",group:"Exploração",desc:"Complete 3 conjuntos de cartas colecionáveis."},
  {id:"so-no-waink",name:"Só no WAiNK",kind:"Prata",group:"Exploração",desc:"Use o WAiNK em 100 pontos de interesse. Há mais de 100 opções; qualquer combinação serve."},
  {id:"so-mais-uma-coisa",name:"Só mais uma coisa",kind:"Bronze",group:"Desafios",desc:"Complete 50 dos 80 desafios. O checklist de 100% exige 70."},
  {id:"pressao-a-dois",name:"Pressão a dois",kind:"Bronze",group:"Ações especiais",desc:"Com Jason e Lucia juntos, escape de um nível de procurado de 4 estrelas."},
  {id:"banho-de-loja",name:"Banho de loja",kind:"Bronze",group:"Ações especiais",desc:"Assalte 3 lojas seguidas com seu parceiro sem perder o nível de procurado. O guia recomenda manter a perseguição ativa entre os assaltos."},
  {id:"autos-achados",name:"Autos achados",kind:"Bronze",group:"Descobertas",desc:"Descubra 100 veículos diferentes escaneando-os com o WAiNK. O checklist de 100% pede 200 modelos base."},
  {id:"pontaria-focada",name:"Pontaria focada",kind:"Bronze",group:"Ações especiais",desc:"Mate 5 inimigos em um único uso do Foco de Combate. O guia recomenda tentar em criminosos durante uma Operação de Gangue."},
  {id:"prenda-me-se-for-capaz",name:"Prenda-me se for capaz",kind:"Bronze",group:"Ações especiais",desc:"Faça uma decolagem improvisada em um avião comercial ligado a um portão do aeroporto VCIA e voe para longe."},
  {id:"tanquinho-invejavel",name:"Tanquinho invejável",kind:"Bronze",group:"Ações especiais",desc:"Roube um tanque militar e dispare contra inimigos. O guia indica a base Mile Zero Air Station."},
  {id:"mao-leve",name:"Mão leve",kind:"Bronze",group:"Assaltos",desc:"Assalte uma joalheria sem ser detectado. Use a Snap Gun na entrada dos fundos e desative alarme e câmeras."},
  {id:"sacou-vazou",name:"Sacou, vazou",kind:"Prata",group:"Assaltos",desc:"Roube 5 cofres de banco e escape da polícia. Para o checklist de 100%, são necessários os 8 cofres."},
  {id:"jogada-ensaiada",name:"Jogada ensaiada clássica",kind:"Bronze",group:"Assaltos",desc:"Roube um carro-forte e escape. O assalto a um cofre de banco grande também pode contar."},
  {id:"estado-curticao",name:"O Estado da Curtição",kind:"Bronze",group:"Exploração",desc:"Revele todo o mapa de Leonida, removendo a névoa escura. Sobrevoar as áreas é uma forma de avançar."},
  {id:"fazendo-limpa",name:"Fazendo a limpa",kind:"Bronze",group:"Assaltos",desc:"Conclua uma Operação Ilegal de cada uma das 9 gangues. O checklist de 100% exige todas as 39 operações."},
  {id:"no-inicio",name:"No início...",kind:"Bronze",group:"Ações especiais",desc:"Tome um coquetel no Ocean View Rooftop Bar, em Ocean Beach. Apple Martini é a recomendação do guia; no seu teste, outro drink também contou."},
  {id:"infracao-capital",name:"Infração capital",kind:"Bronze",group:"Ações especiais",desc:"Pegue o Banshee azul específico da concessionária ao sul de Vice City e atravesse a vitrine. Requer o Key Cloner, liberado na linha de Randy."},
  {id:"bora-pro-boliche",name:"Bora pro boliche",kind:"Bronze",group:"Assaltos",desc:"Na operação do Kingpin Bowling, pegue os 3 itens valiosos (relógio, escopeta única e cofre) e escape."},
  {id:"recorde-pessoal",name:"Recorde pessoal",kind:"Bronze",group:"Atributos",desc:"Maximize a Força de Jason e Lucia. Treinar com os dois juntos ajuda a aumentar ambos os atributos."},
  {id:"melhor-fazer-do-que-falar",name:"Melhor fazer do que falar",kind:"Bronze",group:"Ações especiais",desc:"Realize 500 ações que alterem o Perfil Criminal. As notificações do HUD ajudam a acompanhar ações contabilizadas."},
  {id:"azar-eu-acho",name:"Azar, eu acho",kind:"Bronze",group:"Assaltos",desc:"Com Lucia, assalte novamente a loja Payday Loans do prólogo e fuja a pé. O requisito é mais específico do que apenas voltar à loja."},
  {id:"verdade-la-fora",name:"A verdade está lá fora",kind:"Bronze",group:"Exploração",desc:"Encontre o evento do OVNI à noite, converse com a mulher e ajude-a a voltar ao carro. O evento fica a noroeste do Starlet Motel."},
  {id:"strike",name:"Strike",kind:"Bronze",group:"Ações especiais",desc:"Enquanto pilota uma moto, chute 10 pedestres em até 60 segundos."},
  {id:"lavou-ta-novo",name:"Lavou, tá novo",kind:"Bronze",group:"Assaltos",desc:"Entregue um total acumulado de US$ 250.000 em cédulas marcadas a receptadores."},
  {id:"eu-mereco",name:"Eu mereço",kind:"Bronze",group:"Compras",desc:"Gaste US$ 100.000 no total entre os tipos de loja. Não é necessário gastar esse valor em cada loja."},
  {id:"tudo-reservado",name:"Tudo reservado",kind:"Bronze",group:"Compras",desc:"Compre as 8 garagens que podem ser adquiridas pelo aplicativo imobiliário (custo indicado: US$ 160.000)."},
  {id:"ta-na-mao",name:"Tá na mão",kind:"Bronze",group:"Veículos",desc:"Registre 10 veículos no aplicativo Scooter Bros. É preciso ter vagas de garagem disponíveis."}
];

const TASKS = [
  {id:"story",name:"Concluir a história",group:"História",desc:"Termine a campanha principal. O checklist fica visível depois; o progresso anterior conta."},
  {id:"optional",name:"100 tarefas opcionais",group:"Missões e assaltos",desc:"PowerPyx/GTABase dizem que basta qualquer 100. A descrição da IGN diverge e fala em todas as missões opcionais."},
  {id:"gangs",name:"39 operações ilegais",group:"Missões e assaltos",desc:"Conclua todas as operações de gangue."},
  {id:"banks",name:"22 trabalhos de banco",group:"Missões e assaltos",desc:"Complete os 22 trabalhos."},
  {id:"payday",name:"7 empréstimos Payday",group:"Missões e assaltos",desc:"Complete os 7 trabalhos de empréstimo."},
  {id:"smash",name:"34 de 35 Smash 'n' Grabs",group:"Missões e assaltos",desc:"Assaltos a penhores e joalherias."},
  {id:"stickups",name:"50 de 91 assaltos a lojas",group:"Missões e assaltos",desc:"PowerPyx/GTABase indicam 50; a tabela da IGN indica 100. O progresso do jogo deve desempatar."},
  {id:"narcotics",name:"US$ 100.000 em narcóticos vendidos",group:"Receptação",desc:"Valor acumulado entregue a receptadores."},
  {id:"jewelry",name:"US$ 100.000 em joias vendidas",group:"Receptação",desc:"Valor acumulado entregue a receptadores."},
  {id:"marked-bills",name:"US$ 250.000 em cédulas marcadas",group:"Receptação",desc:"PowerPyx/GTABase indicam US$ 250 mil; a IGN indica US$ 100 mil."},
  {id:"vaults",name:"8 cofres de banco",group:"Receptação",desc:"Roube os 8 cofres."},
  {id:"vehicles-fenced",name:"US$ 200.000 em veículos vendidos",group:"Receptação",desc:"A tabela da IGN diz US$ 200 mil, mas o texto diz US$ 100 mil; PowerPyx indica US$ 200 mil."},
  {id:"kenton",name:"5 de 7 conjuntos de tesouro do Kenton",group:"Exploração e atividades",desc:"Conjuntos de tesouros submarinos."},
  {id:"cards",name:"15 de 18 conjuntos de cartas",group:"Exploração e atividades",desc:"480 cartas no total; são necessários 15 conjuntos."},
  {id:"waink",name:"100 locais escaneados com WAiNK",group:"Exploração e atividades",desc:"Escaneie 100 pontos de interesse."},
  {id:"underwater",name:"33 descobertas submarinas",group:"Exploração e atividades",desc:"Conclua as 33."},
  {id:"magazines",name:"30 de 34 revistas, livros e quadrinhos",group:"Exploração e atividades",desc:"O total inclui 27 publicações e 7 trocas de livros."},
  {id:"meditations",name:"15 de 18 pontos de meditação",group:"Exploração e atividades",desc:"A meditação opcional no Capítulo 1 não é necessária para o troféu, segundo PowerPyx."},
  {id:"flamingos",name:"100 de 125 flamingos",group:"Exploração e atividades",desc:"Destrua 100 flamingos com cocaína."},
  {id:"playlists",name:"2 playlists únicas",group:"Exploração e atividades",desc:"Conclua as duas."},
  {id:"styles",name:"70 de 79 estilos descobertos",group:"Exploração e atividades",desc:"Roupas, tatuagens e relógios."},
  {id:"races",name:"30 corridas únicas vencidas",group:"Exploração e atividades",desc:"PowerPyx indica 40 corridas no total; IGN lista 39. O alvo de 30 coincide."},
  {id:"race-golds",name:"10 de 13 medalhas de ouro em desafios de corrida",group:"Exploração e atividades",desc:"Ganhe 10 medalhas de ouro."},
  {id:"range-golds",name:"42 medalhas de ouro nos estandes de tiro",group:"Exploração e atividades",desc:"Obtenha ouro em todos os 42 desafios."},
  {id:"arcades",name:"Jogue os 4 videogames",group:"Exploração e atividades",desc:"PowerPyx diz que iniciar cada jogo basta; a IGN diz para completar todos. Divergência entre guias."},
  {id:"pool",name:"Derrote 5 de 7 adversários na sinuca",group:"Exploração e atividades",desc:"Vença cinco adversários."},
  {id:"minigolf",name:"Jogue em 2 de 3 campos de minigolfe",group:"Exploração e atividades",desc:"PowerPyx/GTABase indicam minigolfe; a IGN diverge e menciona campos de golfe tradicionais."},
  {id:"basketball",name:"Acerte 90 de 100 cestas de basquete",group:"Exploração e atividades",desc:"Marque cestas em 90 locais diferentes."},
  {id:"drones",name:"42 provas de drones Top Fun",group:"Exploração e atividades",desc:"Conclua as 42 provas."},
  {id:"stunts",name:"300 de 397 acrobacias",group:"Exploração e atividades",desc:"Saltos, voos sob pontes, voos de faca e saltos de base."},
  {id:"challenges",name:"70 de 80 desafios",group:"Exploração e atividades",desc:"Pode escolher quais 70 completar."},
  {id:"bret",name:"15 conjuntos de caça do Bret",group:"Exploração e atividades",desc:"Complete todos os conjuntos de alvos."},
  {id:"vehicles",name:"200 de 277 modelos base de veículos",group:"Descobertas",desc:"Escaneie modelos base com o WAiNK."},
  {id:"weapons",name:"50 de 66 armas padrão",group:"Descobertas",desc:"Descubra armas de fogo, brancas e explosivos."},
  {id:"animals",name:"100 de 255 animais estudados",group:"Descobertas",desc:"Observe com binóculos; não é preciso caçar para este requisito."}
];

const CHAPTERS = Array.from({length:5},(_,i)=>({id:"ch"+(i+1),name:"Capítulo "+(i+1),status:"Não iniciado"}));
const EXPLORE = [
  ["Cartas colecionáveis","18 conjuntos · o troféu pede 3 conjuntos e o 100% pede 15."],
  ["Flamingos","125 no mundo · 100 contam para o checklist de 100%."],
  ["Descobertas submarinas","33 locais · todos contam para o checklist."],
  ["Meditações","18 pontos · o checklist pede 15; ver observação sobre o troféu."],
  ["Acrobacias","397 no total · 250 para o troféu e 300 para o checklist."],
  ["WAiNK","100 pontos de interesse para o troféu e para o checklist."],
  ["Veículos","277 modelos base para a meta de 100%; o troféu pede 100 descobertos."],
  ["Animais","255 espécies · estude 100 para o checklist de 100%."]
];

function initial(){
  return {
    trophies:TROPHIES.map(x=>({...x,unlocked:false})),
    tasks:TASKS.map(x=>({...x,done:false})),
    chapters:CHAPTERS.map(x=>({...x})),
    spoilerProtection:true,
    platform:"PS5"
  };
}
function loadState(){
  const base=initial();
  try {
    const saved=JSON.parse(localStorage.getItem(KEY)||"null");
    if(!saved)return base;
    const byId=(defaults,old,key)=>defaults.map(item=>({...item,...((old||[]).find(x=>x.id===item.id)||{}),[key]:Boolean((old||[]).find(x=>x.id===item.id)?.[key])}));
    return {
      ...base,...saved,
      trophies:byId(base.trophies,saved.trophies,"unlocked"),
      tasks:byId(base.tasks,saved.tasks,"done"),
      chapters:base.chapters.map(item=>({...item,...(saved.chapters||[]).find(x=>x.id===item.id)}))
    };
  } catch { return base; }
}
let state=loadState(),page="dashboard",timer;
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function save(){
  localStorage.setItem(KEY,JSON.stringify(state));
  const el=$("#trophy-count");
  if(el)el.textContent=state.trophies.filter(x=>x.unlocked).length+"/"+state.trophies.length;
}
function toast(s){
  const e=$("#toast");e.textContent=s;e.classList.add("show");clearTimeout(timer);
  timer=setTimeout(()=>e.classList.remove("show"),2300);
}
function badge(){return'<span class="badge">DADOS ATUALIZADOS · 03/12/2026</span>'}
function head(k,t,s){return'<div class="title-row"><div><div class="eyebrow">'+k+'</div><h1>'+t+'</h1><p class="subtitle">'+s+'</p></div>'+badge()+'</div>'}
function counts(){
  return{
    t:state.trophies.filter(x=>x.unlocked).length,tn:state.trophies.length,
    c:state.tasks.filter(x=>x.done).length,cn:state.tasks.length,
    ch:state.chapters.filter(x=>x.status==="Concluído").length,chn:state.chapters.length
  };
}
function progress(name,n,total){
  const p=total?Math.round(n/total*100):0;
  return'<div class="progress-line"><span>'+name+'</span><b>'+n+' / '+total+' ('+p+'%)</b></div><div class="bar"><span style="--pct:'+p+'%"></span></div>';
}
function stat(label,value,hint,icon){
  return'<article class="stat"><div class="stat-label">'+label+'<b>'+icon+'</b></div><div class="stat-value">'+value+'</div><div class="hint">'+hint+'</div></article>';
}
function dashboard(){
  const s=counts();
  return head("PAINEL PESSOAL","Sua jornada, no seu ritmo.","Acompanhe o progresso dos troféus, do checklist de 100% e da história.")
  +'<section class="hero"><div class="hero-content"><div class="eyebrow">LEONIDA · '+state.platform+'</div><h2>Seu progresso, organizado.</h2><p>Dados de troféus conferidos com a lista do PlayStation. Requisitos detalhados compilados de guias; divergências entre fontes aparecem nas notas.</p><div class="hero-meta"><span>◈ Plataforma <strong>'+state.platform+'</strong></span><span>▤ Modo <strong>Single-player</strong></span><span>⌖ Checklist <strong>35 requisitos</strong></span></div></div></section>'
  +'<div class="stat-grid">'+stat("Troféus desbloqueados",s.t+'<small> / '+s.tn+'</small>',"Lista PlayStation","◇")+stat("Checklist 100%",s.c+'<small> / '+s.cn+'</small>',"35 requisitos","✓")+stat("Capítulos concluídos",s.ch+'<small> / '+s.chn+'</small>',"Campanha principal","▤")+stat("Plataforma",state.platform,"Progresso salvo neste navegador","◉")+'</div>'
  +'<div class="columns"><section class="panel"><div class="panel-head"><h3>Visão do progresso</h3><button class="link-btn" data-go="checklist">Abrir checklist →</button></div>'+progress("Troféus",s.t,s.tn)+progress("Checklist",s.c,s.cn)+'<p class="note">O checklist de 100% só aparece depois da história; o progresso feito antes é contabilizado.</p></section><section class="panel"><div class="panel-head"><h3>Atalhos</h3></div><div class="activity"><div><i></i>Revise seus troféus <span>◇</span></div><div><i></i>Consulte os requisitos de 100% <span>✓</span></div><div><i></i>Exporte um backup JSON <span>→</span></div></div><p class="note">Seus dados ficam neste navegador.</p></section></div>';
}
const GROUP_ICONS={"História":"▤","Conclusão":"✦","Atividades":"✳","Missões secundárias":"↗","Exploração":"⌖","Desafios":"▦","Ações especiais":"✧","Descobertas":"◇","Assaltos":"↗","Atributos":"↗","Compras":"✦","Veículos":"▰","Missões e assaltos":"↗","Receptação":"＄","Exploração e atividades":"⌖"};
function groupIcon(group){return GROUP_ICONS[group]||"◇"}
function trophyPage(){
  const groups=[...new Set(state.trophies.map(x=>x.group))];
  return head("COLEÇÃO","Troféus","55 troféus single-player. Marque os que já conquistou.")
  +'<div class="notice"><strong>Fonte e observações.</strong> Nomes e objetivos curtos foram conferidos nas imagens do PS5/PS App. As dicas detalhadas usam o texto do Estadão e a PowerPyx; diferenças e seu teste do coquetel estão sinalizados.</div>'
  +'<div class="toolbar"><input class="search" id="search" placeholder="Buscar troféu..." aria-label="Buscar troféu"><select class="select" id="filter"><option value="all">Todos</option><option value="locked">Não desbloqueados</option><option value="unlocked">Desbloqueados</option></select><select class="select" id="group-filter"><option value="all">Todos os grupos</option>'+groups.map(g=>'<option>'+esc(g)+'</option>').join("")+'</select></div><div class="list" id="trophies"></div>';
}
function renderTrophies(){
  const search=$("#search").value.toLowerCase(),filter=$("#filter").value,group=$("#group-filter").value;
  const arr=state.trophies.filter(t=>(t.name+" "+t.desc+" "+t.group).toLowerCase().includes(search)
    &&(filter==="all"||(filter==="unlocked"?t.unlocked:!t.unlocked))
    &&(group==="all"||t.group===group));
  $("#trophies").innerHTML=arr.length?arr.map(t=>'<article class="item trophy-entry"><span class="entry-icon trophy-icon" aria-hidden="true">'+groupIcon(t.group)+'</span><div class="item-copy '+(state.spoilerProtection&&t.spoiler?'spoiler':'')+'"><div class="entry-heading"><b><i class="rarity '+t.kind.toLowerCase()+'"></i>'+esc(t.name)+'</b><span class="item-meta">'+t.kind.toUpperCase()+'</span></div><details class="entry-details"><summary>Como conquistar <span aria-hidden="true">⌄</span></summary><p>'+esc(t.desc)+'</p></details></div><label class="check-control" title="Marcar como conquistado"><input type="checkbox" class="check trophy" aria-label="Marcar '+esc(t.name)+' como conquistado" data-id="'+t.id+'" '+(t.unlocked?'checked':'')+'></label></article>').join(""):'<div class="empty">Nenhum troféu encontrado.</div>';
  $("#search").oninput=renderTrophies;$("#filter").onchange=renderTrophies;$("#group-filter").onchange=renderTrophies;
}
function checklist(){
  const groups=[...new Set(state.tasks.map(x=>x.group))],s=counts();
  return head("RUMO A 100%","Checklist de conclusão","Marque cada requisito quando atingir a meta indicada.")
  +'<div class="notice"><strong>35 requisitos.</strong> Alguns guias divergem em tarefas opcionais, assaltos a lojas, dinheiro marcado, golfe e videogames. As notas mostram qual valor está cadastrado e onde há divergência; confira o contador do jogo quando disponível.</div>'
  +progress("Requisitos concluídos",s.c,s.cn)+'<div style="height:14px"></div>'
  +groups.map(g=>'<section class="panel" style="margin-bottom:12px"><div class="panel-head"><h3>'+esc(g)+'</h3><span class="item-meta">'+state.tasks.filter(x=>x.group===g&&x.done).length+' / '+state.tasks.filter(x=>x.group===g).length+'</span></div><div class="list">'+state.tasks.filter(x=>x.group===g).map(t=>'<article class="item task-entry"><span class="entry-icon task-icon" aria-hidden="true">'+groupIcon(t.group)+'</span><div class="item-copy"><div class="entry-heading"><b>'+esc(t.name)+'</b><span class="item-meta">100%</span></div><details class="entry-details"><summary>Ver o que precisa fazer <span aria-hidden="true">⌄</span></summary><p>'+esc(t.desc)+'</p></details></div><label class="check-control" title="Marcar requisito como concluído"><input class="check task" type="checkbox" aria-label="Marcar '+esc(t.name)+' como concluído" data-id="'+t.id+'" '+(t.done?'checked':'')+'></label></article>').join("")+'</div></section>').join("");
}
function chapters(){
  return head("PLANEJAMENTO","Capítulos","Marque o andamento dos 5 capítulos da campanha.")
  +'<div class="notice"><strong>Proteção contra spoilers ativa por padrão.</strong> A lista usa apenas a numeração dos capítulos, sem revelar eventos da história.</div>'
  +'<div class="chapter-grid">'+state.chapters.map((c,i)=>'<article class="chapter"><div class="eyebrow">ETAPA '+String(i+1).padStart(2,"0")+'</div><h3>'+esc(c.name)+'</h3><p>Atualize conforme avança na campanha.</p><select class="select chapter-status" data-id="'+c.id+'">'+["Não iniciado","Em andamento","Concluído"].map(x=>'<option '+(x===c.status?'selected':'')+'>'+x+'</option>').join("")+'</select></article>').join("")+'</div>';
}
function explore(){
  return head("MAPA & EXPLORAÇÃO","Colecionáveis e atividades","Resumo das categorias confirmadas; esta tela ainda não contém posições individuais no mapa.")
  +'<div class="notice"><strong>Sem coordenadas inventadas.</strong> Os totais ajudam a planejar a exploração. A inclusão de locais específicos pode ser feita depois de conferir cada posição.</div>'
  +'<div class="explore-grid">'+EXPLORE.map((x,i)=>'<article class="region"><div class="region-icon">'+["◇","⌖","⌁","◉","↗","▧","🚗","◈"][i]+'</div><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><div class="region-foot">DADOS DE PROGRESSO</div></article>').join("")+'</div>';
}
function settings(){
  return head("PREFERÊNCIAS","Ajustes","Controle a proteção contra spoilers e faça cópias dos dados locais.")
  +'<div class="settings-grid"><section class="setting"><div class="switch-row"><h3>Proteção contra spoilers</h3><input class="switch" id="spoiler-setting" type="checkbox" '+(state.spoilerProtection?'checked':'')+'></div><p>Ativada por padrão. Oculte descrições sinalizadas como spoiler.</p></section><section class="setting"><h3>Plataforma principal</h3><p>O tracker está configurado para a lista de troféus do PS5.</p><select id="platform" class="select"><option value="PS5">PlayStation 5</option><option value="Xbox" disabled>Xbox (referência futura)</option></select></section><section class="setting"><h3>Exportar backup</h3><p>Baixe progresso e preferências em JSON.</p><button class="action primary" id="export">Exportar JSON</button></section><section class="setting"><h3>Importar backup</h3><p>Restaure um backup JSON exportado pelo Tracker.</p><input id="file" type="file" accept=".json,application/json" hidden><button class="action" id="import">Escolher arquivo JSON</button></section></div><p class="note">Os dados ficam neste navegador. Exporte uma cópia para não perder seu progresso se limpar os dados locais.</p>';
}
function exportData(){
  const a=document.createElement("a"),blob=new Blob([JSON.stringify({app:"GTA VI Tracker",version:2,exportedAt:new Date().toISOString(),data:state},null,2)],{type:"application/json"});
  a.href=URL.createObjectURL(blob);a.download="gta-vi-tracker-backup.json";a.click();URL.revokeObjectURL(a.href);toast("Backup JSON exportado.");
}
async function importData(e){
  const f=e.target.files?.[0];if(!f)return;
  try{const o=JSON.parse(await f.text()),d=o.data||o;if(!Array.isArray(d.trophies)||!Array.isArray(d.tasks)||!Array.isArray(d.chapters))throw Error();
    const base=initial();
    state={...base,spoilerProtection:d.spoilerProtection??base.spoilerProtection,platform:d.platform??base.platform,
      trophies:base.trophies.map(x=>({...x,unlocked:Boolean(d.trophies.find(y=>y.id===x.id)?.unlocked)})),
      tasks:base.tasks.map(x=>({...x,done:Boolean(d.tasks.find(y=>y.id===x.id)?.done)})),
      chapters:base.chapters.map(x=>({...x,...(d.chapters.find(y=>y.id===x.id)||{})}))};
    save();render();toast("Backup importado com sucesso.");
  }catch{toast("Arquivo inválido. Use um backup JSON do Tracker.")}finally{e.target.value=""}
}
const LABELS={dashboard:"VISÃO GERAL",trophies:"TROFÉUS",checklist:"100%",chapters:"CAPÍTULOS",explore:"EXPLORAÇÃO",settings:"AJUSTES"};
function go(p){page=p;document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===p));render()}
function bind(){
  document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
  document.querySelectorAll(".trophy").forEach(x=>x.onchange=()=>{const t=state.trophies.find(t=>t.id===x.dataset.id);if(t)t.unlocked=x.checked;save();render()});
  document.querySelectorAll(".task").forEach(x=>x.onchange=()=>{const t=state.tasks.find(t=>t.id===x.dataset.id);if(t)t.done=x.checked;save();render()});
  document.querySelectorAll(".chapter-status").forEach(x=>x.onchange=()=>{const c=state.chapters.find(c=>c.id===x.dataset.id);if(c)c.status=x.value;save();render()});
  const s=$("#spoiler-setting");if(s)s.onchange=()=>{state.spoilerProtection=s.checked;save();render()};
  const p=$("#platform");if(p){p.value=state.platform;p.onchange=()=>{state.platform=p.value;save();render()}}
  const ex=$("#export");if(ex)ex.onclick=exportData;
  const im=$("#import");if(im)im.onclick=()=>$("#file").click();
  const file=$("#file");if(file)file.onchange=importData;
}
function render(){
  const pages={dashboard,trophies:trophyPage,checklist,chapters,explore,settings};
  $("#crumb").textContent=LABELS[page];$("#content").innerHTML=pages[page]();
  $("#spoiler-toggle").style.opacity=state.spoilerProtection?"1":".45";
  if(page==="trophies")renderTrophies();bind();
}
document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.onclick=()=>go(b.dataset.page));
$("#spoiler-toggle").onclick=()=>{state.spoilerProtection=!state.spoilerProtection;save();render();toast(state.spoilerProtection?"Proteção contra spoilers ativada.":"Proteção contra spoilers desativada.")};
save();render();
if("serviceWorker"in navigator&&(location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname)))navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
