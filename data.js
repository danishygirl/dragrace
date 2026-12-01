// Edite este arquivo. IDs devem ser únicos. Imagens: assets/nome.webp ou URL HTTPS.
window.DRAG = {
 season: 10, whatsapp: '',
 // Informe uma imagem promocional limpa, sem texto, quando estiver disponível.
 cover: '',
 title: 'Season 10',
 footer: 'DRAG RACE © 2018 – 2026',
 groupLabel: 'WhatsApp group',
 synopsis: 'As queens retornam ao work room para uma nova temporada de Drag Race, mas mal sabem elas que o mal está à espreita.',
 queens: [
  {
    "id": "demo-1",
    "name": "Queen 01",
    "player": "A definir",
    "age": "A definir",
    "origin": "A definir",
    "photoplayer": "A definir",
    "bio": "Ficha de demonstração. Substitua este texto pela biografia da participante.",
    "image": "assets/queen-demo-1.webp",
    "position": "50% 20%",
    "results": {}
  },
  {
    "id": "demo-2",
    "name": "Queen 02",
    "player": "A definir",
    "age": "A definir",
    "origin": "A definir",
    "photoplayer": "A definir",
    "bio": "Ficha de demonstração. Substitua este texto pela biografia da participante.",
    "image": "assets/queen-demo-2.webp",
    "position": "50% 15%",
    "results": {}
  },
  {
    "id": "demo-3",
    "name": "Queen 03",
    "player": "A definir",
    "age": "A definir",
    "origin": "A definir",
    "photoplayer": "A definir",
    "bio": "Ficha de demonstração. Substitua este texto pela biografia da participante.",
    "image": "assets/queen-demo-3.webp",
    "position": "50% 0%",
    "results": {}
  }
],
 episodes: [{id:'demo-episode',number:1,demo:true,title:'The First Runway',date:'',image:'',synopsis:'Episódio de demonstração para visualizar o layout. Todos os textos e resultados poderão ser substituídos.',miniWinner:'A definir',maxiWinner:'A definir',miniChallenge:'Apresentação das participantes no Werk Room.',challenge:'Criar um look que traduza a identidade artística da queen.',runway:'Signature Drag',guests:[{name:'Jurado convidado',role:'Nome a confirmar'}],winner:'A definir',eliminated:'A definir',lipsync:{song:'A definir',artist:'',queens:[],saved:'',eliminated:'',description:'Espaço para descrever a performance.',looks:[1,2].map(n=>({queenId:'demo-'+n,image:'assets/queen-demo-'+n+'.webp',description:'Narração demonstrativa da performance da Queen 0'+n+'. Substitua pelo texto e mosaico do lip sync.'}))},looks:[1,2,3].map(n=>({queenId:'demo-'+n,image:'assets/queen-demo-'+n+'.webp',description:'Texto demonstrativo da Queen 0'+n+'. Aqui entra a descrição individual do mosaico, incluindo referências, peças, maquiagem, acessórios e conceito do look.'}))}],
 winners: [
  {
    "id": "winner-demo-1",
    "name": "Queen 01",
    "player": "A definir",
    "age": "A definir",
    "origin": "A definir",
    "photoplayer": "A definir",
    "bio": "Ficha de demonstração do Hall of Fame. Informações provisórias.",
    "image": "assets/queen-demo-1.webp",
    "position": "50% 20%",
    "results": {},
    "season": 7
  },
  {
    "id": "winner-demo-2",
    "name": "Queen 02",
    "player": "A definir",
    "age": "A definir",
    "origin": "A definir",
    "photoplayer": "A definir",
    "bio": "Ficha de demonstração do Hall of Fame. Informações provisórias.",
    "image": "assets/queen-demo-2.webp",
    "position": "50% 15%",
    "results": {},
    "season": 8
  },
  {
    "id": "winner-demo-3",
    "name": "Queen 03",
    "player": "A definir",
    "age": "A definir",
    "origin": "A definir",
    "photoplayer": "A definir",
    "bio": "Ficha de demonstração do Hall of Fame. Informações provisórias.",
    "image": "assets/queen-demo-3.webp",
    "position": "50% 0%",
    "results": {},
    "season": 9
  }
],
 // Exemplos de estrutura (não aparecem no site enquanto comentados):
 // queens: [{id:'queen-1',name:'Nome da queen',player:'Player',age:25,origin:'Cidade',photoplayer:'Nome',bio:'Biografia',image:'assets/queen.jpg',position:'50% 25%',results:{'ep-1':'WIN'}}],
 // episodes: [{id:'ep-1',number:1,title:'Título',image:'assets/ep.jpg',synopsis:'Sinopse',challenge:'Maxi challenge',runway:'Tema',winner:'Nome',eliminated:'Nome',looks:[{queenId:'queen-1',name:'Nome da queen',image:'assets/look.jpg',description:'Descrição da runway'}]}],
 // winners: [{id:'winner-1',name:'Nome',season:9,player:'Player',age:25,origin:'Cidade',photoplayer:'Nome',bio:'Biografia',image:'assets/winner.jpg'}],
};
