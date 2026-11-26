// DADOS.JS — dados OFICIAIS fixos (clubes, jogadores, categorias, data da cerimônia).
// Tudo aqui já vem pronto no código. A administração só define os VENCEDORES,
// que ficam guardados no navegador (localStorage).

// Quarta-feira, 25/11/2026, 07:00 (horário de Brasília).
const CEREMONY_DATE = '2026-11-25T07:00:00-03:00';

const DEFAULT_CLUBS = [
 { id:'c1', name:'CACAU FC', founder:'Cauã Dalprá', foundation:'2026', colors:['#102d59','#f2c230','#ffffff'], crest:'assets/clubs/cacau-fc.png',
   filosofia:'Ambição esportiva, Excelência dos atletas, cobrança, competitividade e personalidade forte.',
   historia:'Fundado em 2026, CACAU FC surge para agrupar jogadores de qualidade para o campeonato que estava por vir, vencendo os 2 e únicos títulos contados do campeonato, originando uma rivalidade histórica com MANCHESTER FC.',
   titulos:2 },
 { id:'c2', name:'MANCHESTER FC', founder:'Davi M.A', foundation:'2026', colors:['#681526','#d4af37','#111111'], crest:'assets/clubs/manchester-fc.png',
   filosofia:'Tradição, organização, inteligência tática, disciplina e evolução coletiva.',
   historia:'Fundado em 2026, MANCHESTER FC surge para rivalizar com CACAU FC no campeonato, usando da organização e inteligência para combater o talento, disputando ponto a ponto com seu adversário.',
   titulos:0 }
];

const DEFAULT_PARTICIPANTES = [
 {id:'p1', nome:'CAUÃ DALPRÁ', posicao:'Atacante/Meia', clube:'c1', foto:'assets/players/cau.jpg', bio:'Craque e fundador do CACAU FC, Cauã Dalprá se define em jogador de alta classe, sendo peça fundamental do time e motor para vitória.'},
 {id:'p2', nome:'DAVI M.A', posicao:'Meia/Zagueiro', clube:'c2', foto:'assets/players/davi.jpg', bio:'Fundador do MANCHESTER FC, Davi se resume em cérebro e barreira do time, organizando e protegendo com excelência.'},
 {id:'p3', nome:'TEODORO JEW', posicao:'Atacante/Ala', clube:'c1', foto:'assets/players/jew.jpg', bio:'Segundo maior acionista do CACAU FC, Teodoro, vulgo JEW, é um craque ofensivo do elenco, com muita qualidade e velocidade em seu jogo.'},
 {id:'p4', nome:'MICHEL', posicao:'Atacante', clube:'c2', foto:'assets/players/michel.jpg', bio:'Com faro de gol, Michel é o 9 do MANCHESTER FC.'},
 {id:'p5', nome:'GABRIEL DIAS', posicao:'Goleiro', clube:'c2', foto:'assets/players/dias.jpg', bio:'Um goleiro que pode atuar na linha com maestria, Dias traz suas habilidades do vôlei para o futebol.'},
 {id:'p6', nome:'GUSTAVO', posicao:'Meia/Zagueiro', clube:'c2', foto:'assets/players/gusta.jpg', bio:'Gustavo é o personagem que busca a redenção e a melhoria constante, com o objetivo de deixar de ser a chacota.'},
 {id:'p7', nome:'V. JORDÃO', posicao:'Atacante', clube:'c2', foto:'assets/players/jordao.jpg', bio:'Jordão, apesar da estatura, é letal na área, as vezes pro adversário e as vezes para a bola.'},
 {id:'p8', nome:'ARTHUR', posicao:'Atacante/Zagueiro', clube:'c1', foto:'assets/players/arthur.jpg', bio:'Arthur é o brutamonte das áreas, seja pra atacar ou defender, sua imposição física prevalece.'},
 {id:'p9', nome:'ISAAC', posicao:'Zagueiro', clube:'c1', foto:'assets/players/isaac.jpg', bio:'Zagueiro Bruto e simples o define, a bola passa, você não.'},
 {id:'p10', nome:'CARNEIRO', posicao:'Zagueiro', clube:'c1', foto:'assets/players/carneiro.jpg', bio:'Devia ser exemplo, faz o simples que funciona.'},
 {id:'p11', nome:'GUI', posicao:'Goleiro', clube:'c1', foto:'assets/players/gui.jpg', bio:'Dedicação e intensidade seja na linha ou no gol, Guilherme entrega o máximo que pode dar.'},
 {id:'p12', nome:'BIG JHON', posicao:'Goleiro', clube:'c2', foto:'assets/players/jhon.jpg', bio:'Goleiro seguro e grande, passa a confiança necessária, e quando está em forma faz milagres.'},
 {id:'p13', nome:'SILVA', posicao:'Zagueiro', clube:'c1', foto:'assets/players/silva.jpg', bio:'É o Silva.'}
];

const DEFAULT_CATEGORIAS = [
 ['Jew de Ouro','Melhor jogador da temporada.'],['Bagre de Ouro','Pior jogador.'],['Jewskas','Gol mais bonito.'],['Pé do Silva','Gol mais perdido.'],['Serial Killer','Atacante do ano.'],['Bota no Bolso','Zagueiro do ano.'],['Pega Bolas','Goleiro do ano.'],['Kevin Jew Bruyne','Meia do ano.'],['Jew Gaúcho','Melhor driblador.'],['0 fair-play','Lance/Jogador menos fair play.'],['99 fair play','Mais fair play.'],['Novo Jew','Revelação do ano.'],['Vergonha da Profissão','Decepção do ano.'],['Jew Oscar','Melhor atuação dramática ou simulação.'],['Merece Replay','Lance/Acontecimento mais memorável.'],['Professor Jewrafales','Liderança e pensamento tático.'],['Estátua','Jogador que menos se movimenta.'],['Deu a Vida','Jogador que mais corre e se entrega.'],['Jewdas','Traidor do ano.']
].map((c,i)=>({id:`cat${i+1}`,nome:c[0],desc:c[1],ano:2026}));

// Database adapter: local demo mode or connected Supabase. All edits persist as state.
const JD_CONFIG = window.JD_CONFIG || { supabaseUrl:'', supabaseAnonKey:'' };
class DB {
 static storageKey='jewdor_state_v1'; static state=null; static client=null; static remote=false; static admin=false; static ready=false;
 static defaults(){return {participants:DEFAULT_PARTICIPANTES.map(x=>({...x})),clubs:DEFAULT_CLUBS.map(x=>({...x,colors:[...(x.colors||[])]})),categories:DEFAULT_CATEGORIAS.map(x=>({...x})),winners:{},published:[],editions:[{id:'ed2026',year:2026,name:"JEW D'OR 2026",date:CEREMONY_DATE,status:'completed',description:'Edição inaugural do arquivo oficial.'},{id:'ed2027',year:2027,name:"JEW D'OR 2027",date:'',status:'upcoming',description:'Próxima edição — data a definir.'}],settings:{ceremonyDate:'',ceremonyTitle:"JEW D'OR 2027",aboutText:'O JEW D\'OR celebra os destaques, as histórias, os momentos e as figuras que marcaram a temporada. Cada edição amplia o legado e transforma lembranças em registro.'}}}
 static clone(v){return JSON.parse(JSON.stringify(v))}
 static readLocal(){try{const saved=JSON.parse(localStorage.getItem(this.storageKey));if(saved)return saved;const migrated=this.defaults();const oldW=JSON.parse(localStorage.getItem('jd_vencedores')||'{}'),oldP=JSON.parse(localStorage.getItem('jd_publicados')||'[]');migrated.winners=oldW;migrated.published=oldP;return migrated}catch{return this.defaults()}}
 static async init(){this.state=this.readLocal();
  if(JD_CONFIG.supabaseUrl&&JD_CONFIG.supabaseAnonKey&&window.supabase){try{this.client=window.supabase.createClient(JD_CONFIG.supabaseUrl,JD_CONFIG.supabaseAnonKey);this.remote=true;const {data}=await this.client.auth.getSession();this.admin=!!data?.session&&await this.checkAdmin();await this.loadRemote();}catch(e){console.warn('Supabase indisponível, usando modo local.',e);this.remote=false;this.client=null}}
  this.ready=true;return this.state;
 }
 static async checkAdmin(){if(!this.client)return false;try{const {data,error}=await this.client.from('admin_users').select('user_id').limit(1);return !error&&Array.isArray(data)&&data.length>0}catch{return false}}
 static async loadRemote(){if(!this.client)return;try{if(this.admin){const {data,error}=await this.client.from('site_state').select('state').eq('id','main').maybeSingle();if(!error&&data?.state){this.state=this.normalize(data.state);this.persistLocal();return}if(this.admin){const initial=this.readLocal();const {error:seedError}=await this.client.from('site_state').upsert({id:'main',state:initial,updated_at:new Date().toISOString()});if(!seedError){this.state=this.normalize(initial);this.persistLocal();return}}}const {data,error}=await this.client.rpc('jewdor_public_state');if(!error&&data){this.state=this.normalize(data);this.persistLocal()}}catch(e){console.warn('Falha na leitura remota',e)}}
 static normalize(s){const d=this.defaults();return {...d,...s,participants:s.participants||d.participants,clubs:s.clubs||d.clubs,categories:s.categories||d.categories,winners:s.winners||{},published:s.published||[],editions:s.editions||d.editions,settings:{...d.settings,...s.settings}}}
 static persistLocal(){localStorage.setItem(this.storageKey,JSON.stringify(this.state))}
 static async save(){this.persistLocal();if(this.remote&&this.admin&&this.client){const {error}=await this.client.from('site_state').upsert({id:'main',state:this.state,updated_at:new Date().toISOString()});if(error){console.error(error);UI?.toast?.('Não foi possível sincronizar: '+error.message);return false}}return true}
 static getParticipants(){return this.state.participants} static getParticipantes(){return this.getParticipants()}
 static getClubs(){return this.state.clubs} static getClubes(){return this.getClubs()}
 static getClub(id){return this.getClubs().find(c=>c.id===id)}
 static getCategories(){return this.state.categories.map(c=>({...c,winnerReal:this.state.winners[c.id]||null,winner:this.state.published.includes(c.id)?(this.state.winners[c.id]||null):null}))} static getCategorias(){return this.getCategories()}
 static getWinners(){return this.getCategories().map(c=>{const p=this.getParticipants().find(x=>x.id===c.winner)||null;return {key:`${c.year||c.ano}_${c.id}`,year:c.year||c.ano,categoryId:c.id,categoryName:c.name||c.nome,participant:p,club:p?this.getClub(p.clube):null,isMain:(c.name||c.nome)==='Jew de Ouro'}})}
 static getWinnerAssignments(){return this.state.winners} static getPublished(){return this.state.published} static getPublicados(){return this.state.published}
 static setWinner(catId,partId){if(partId)this.state.winners[catId]=partId;else{delete this.state.winners[catId];this.state.published=this.state.published.filter(x=>x!==catId)}} static setVencedor(c,p){this.setWinner(c,p)}
 static publish(catId){if(!this.state.published.includes(catId))this.state.published.push(catId)} static publicar(c){this.publish(c)} static setPublished(list){this.state.published=[...list]} static setPublicados(l){this.setPublished(l)}
 static async exportData(){const blob=new Blob([JSON.stringify({type:'jewdor-backup',version:1,createdAt:new Date().toISOString(),state:this.state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='jewdor_backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 static async importData(data){const s=data.state||data;this.state=this.normalize(s);await this.save();location.reload()}
 static async exportVencedores(){return this.exportData()} static importVencedores(data){this.importData(data)} static async resetWinners(){this.state.winners={};this.state.published=[];await this.save()} static resetVencedores(){return this.resetWinners()}
 static async signIn(email,password){if(!this.client)return {error:'Supabase não está configurado.'};const {data,error}=await this.client.auth.signInWithPassword({email,password});if(error)return {error:error.message};this.admin=!!data.session&&await this.checkAdmin();if(!this.admin){await this.client.auth.signOut();return {error:'Conta autenticada, mas ainda não está autorizada como administradora.'}}await this.loadRemote();return {ok:true}}
 static async signOut(){if(this.client)await this.client.auth.signOut();this.admin=false;await this.loadRemote()}
 static async saveRemote(){return this.save()}
 static get ceremonyDate(){return this.state.settings.ceremonyDate||''}
}
