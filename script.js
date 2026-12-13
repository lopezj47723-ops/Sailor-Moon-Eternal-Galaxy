const senshi=[
{name:"Sailor Moon",planet:"Luna · Princesa Serenity",group:"inner",symbol:"☾",color:"#f5c7e1",bio:"Usagi Tsukino: una chica alegre que descubre su destino como protectora del amor y la justicia.",source:"https://sailormoon-official.com/"},
{name:"Sailor Mercury",planet:"Mercurio · Agua e inteligencia",group:"inner",symbol:"☿",color:"#b9e5f8",bio:"Ami Mizuno es brillante, sensible y estratégica. Su poder se relaciona con el agua y el hielo.",source:"https://sailormoon-official.com/"},
{name:"Sailor Mars",planet:"Marte · Fuego y intuición",group:"inner",symbol:"火",color:"#f5b6b8",bio:"Rei Hino es decidida y espiritual. Combina fuego, talismanes y percepción sobrenatural.",source:"https://sailormoon-official.com/"},
{name:"Sailor Jupiter",planet:"Júpiter · Trueno y naturaleza",group:"inner",symbol:"♃",color:"#bce7d2",bio:"Makoto Kino es fuerte, amable y protectora; sus ataques evocan relámpagos y plantas.",source:"https://sailormoon-official.com/"},
{name:"Sailor Venus",planet:"Venus · Amor y luz",group:"inner",symbol:"♀",color:"#f8df9e",bio:"Minako Aino es vivaz y carismática. Antes de reunirse con el equipo, actuó como Sailor V.",source:"https://sailormoon-official.com/"},
{name:"Sailor Uranus",planet:"Urano · Cielo y espada",group:"outer",symbol:"♅",color:"#f4d49e",bio:"Haruka Tenoh es audaz y veloz, una guardiana exterior con un fuerte sentido del deber.",source:"https://sailormoon-official.com/"},
{name:"Sailor Neptune",planet:"Neptuno · Océano y espejo",group:"outer",symbol:"♆",color:"#b8e4df",bio:"Michiru Kaiou es refinada y talentosa; sus poderes se vinculan al mar y la intuición.",source:"https://sailormoon-official.com/"},
{name:"Sailor Pluto",planet:"Plutón · Tiempo y espacio",group:"outer",symbol:"♇",color:"#c9b9ed",bio:"Setsuna Meioh custodia la Puerta del Tiempo y protege los límites espacio-temporales.",source:"https://sailormoon-official.com/"},
{name:"Sailor Saturn",planet:"Saturno · Silencio y renacimiento",group:"outer",symbol:"♄",color:"#d8c7eb",bio:"Hotaru Tomoe posee un poder inmenso ligado a la destrucción y al renacimiento.",source:"https://sailormoon-official.com/"},
{name:"Sailor Chibi Moon",planet:"Luna del futuro",group:"other",symbol:"♡",color:"#f3b9d8",bio:"Chibiusa, hija de Usagi y Mamoru en el futuro, aprende a ser una guardiana.",source:"https://sailormoon-official.com/"},
{name:"Sailor Chibi Chibi",planet:"Misterio estelar",group:"other",symbol:"✧",color:"#f6d4ec",bio:"Una pequeña figura enigmática que aparece durante la etapa final de la historia.",source:"https://sailormoon-official.com/"},
{name:"Sailor Star Fighter",planet:"Estrella · Kinmoku",group:"other",symbol:"✦",color:"#c8d0f4",bio:"Seiya Kou forma parte de las Sailor Starlights, que buscan a su princesa.",source:"https://sailormoon-official.com/"},
{name:"Sailor Star Maker",planet:"Estrella · Kinmoku",group:"other",symbol:"✧",color:"#c7e8e3",bio:"Taiki Kou es una integrante analítica de las Starlights y del grupo Three Lights.",source:"https://sailormoon-official.com/"},
{name:"Sailor Star Healer",planet:"Estrella · Kinmoku",group:"other",symbol:"★",color:"#e4c7f3",bio:"Yaten Kou completa el trío de Starlights, con una personalidad reservada y aguda.",source:"https://sailormoon-official.com/"},
{name:"Sailor Cosmos",planet:"Cosmos · Futuro lejano",group:"other",symbol:"☄",color:"#d9c9f5",bio:"Una figura del futuro distante relacionada con el destino final del conflicto galáctico.",source:"https://sailormoon-official.com/"},
{name:"Sailor Kakyuu",planet:"Princesa de Kinmoku",group:"other",symbol:"❀",color:"#f3c9d9",bio:"La princesa que las Starlights protegen y buscan a lo largo de la saga final.",source:"https://sailormoon-official.com/"}
];
const people=[
["Tuxedo Mask / Mamoru Chiba","Aliado y amor de Usagi","🎩"],["Luna","Gata guía de Usagi y las guardianas","🐈‍⬛"],["Artemis","Compañero de Minako y Luna","🐾"],["Diana","Gatita del futuro, hija de Luna y Artemis","🐱"],["Chibiusa","La pequeña dama del futuro","🎀"],["Naru Osaka","Amiga civil de Usagi","🌷"],["Umino Gurio","Compañero escolar y amigo","📚"],["Ikuko Tsukino","Madre de Usagi","🍰"],["Kenji Tsukino","Padre de Usagi","📰"],["Shingo Tsukino","Hermano menor de Usagi","🎮"],["Mamoru Chiba","Estudiante y héroe enmascarado","🌹"],["Reina de Serenity","Madre de Usagi en el Milenio de Plata","👑"]];
const villains=[
["Reino Oscuro","Saga clásica","Queen Beryl, Jadeite, Nephrite, Zoisite y Kunzite buscan energía y el Cristal de Plata."],
["Black Moon","Saga R","Wiseman y el Clan de la Luna Negra amenazan el futuro de Crystal Tokyo."],
["Death Busters","Saga S","Pharaoh 90, Mistress 9 y sus aliados buscan abrir paso a una fuerza destructiva."],
["Dead Moon Circus","Saga SuperS","Queen Nehelenia y el circo persiguen el poder del espejo y los sueños."],
["Shadow Galactica","Saga Stars","Sailor Galaxia y sus Animamates libran una guerra por las Star Seeds."],
["Otros antagonistas","Manga y adaptaciones","La franquicia incluye amenazas y personajes exclusivos de cada versión narrativa."]];
const sagas=[
["01","Reino Oscuro · Acto inicial","Usagi despierta como Sailor Moon, conoce a las guardianas y descubre el vínculo con el Milenio de Plata."],
["02","Black Moon · El futuro","La llegada de Chibiusa abre una aventura entre el presente y Crystal Tokyo."],
["03","Death Busters · El despertar","Las guardianas exteriores entran en escena y la historia explora el poder del silencio y el renacimiento."],
["04","Dead Moon · El circo de los sueños","Los sueños, el Circo Dead Moon y el poder del Golden Crystal se vuelven centrales."],
["05","Shadow Galactica · La galaxia","El conflicto alcanza las estrellas: las Starlights y Sailor Galaxia participan en el desenlace cósmico."]];
const media=[
["Manga original","Manga","La obra de Naoko Takeuchi es la base narrativa de la franquicia. La publicación original se serializó en los años noventa.","📖"],
["Anime clásico (1992–1997)","Anime · Toei","La adaptación televisiva se divide en Sailor Moon, R, S, SuperS y Sailor Stars.","📺"],
["Películas del anime clásico","Cine","Incluye Sailor Moon R: The Movie, Sailor Moon S: The Movie y SuperS: The Movie.","🎞️"],
["Sailor Moon Crystal","Anime · Relectura","Adaptación que sigue más de cerca la estructura del manga y sus arcos principales.","💎"],
["Eternal y Cosmos","Películas · Crystal","Eternal adapta el arco Dream; Cosmos adapta el arco final Stars.","🌌"],
["Live-action y musicales","Televisión · Teatro","La franquicia también cuenta con Pretty Guardian Sailor Moon (serie live-action) y numerosos musicales.","🎭"]];
const senshiGrid=document.getElementById("senshiGrid");
function renderSenshi(filter="all",query=""){senshiGrid.innerHTML="";senshi.filter(s=>(filter==="all"||s.group===filter)&&(`${s.name} ${s.planet} ${s.bio}`.toLowerCase().includes(query.toLowerCase()))).forEach(s=>{const card=document.createElement("article");card.className="character-card";card.innerHTML=`<div class="portrait" style="--card-bg:${s.color}"><span class="symbol">${s.symbol}</span></div><h3>${s.name}</h3><div class="planet-label">${s.planet}</div><p>${s.bio}</p><a class="source-link" href="${s.source}" target="_blank" rel="noopener">Consultar fuente oficial ↗</a>`;card.style.setProperty("--tilt", `${((senshiGrid.children.length%5)-2)*0.35}deg`);senshiGrid.append(card)})}
renderSenshi();
document.getElementById("senshiFilters").addEventListener("click",e=>{if(!e.target.matches("button"))return;document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");renderSenshi(e.target.dataset.filter,document.getElementById("characterSearch").value)});
document.getElementById("characterSearch").addEventListener("input",e=>renderSenshi(document.querySelector(".filter.active").dataset.filter,e.target.value));
document.getElementById("peopleGrid").innerHTML=people.map(p=>`<article class="person-card"><div class="person-icon">${p[2]}</div><div><h3>${p[0]}</h3><p>${p[1]}</p></div></article>`).join("");
document.getElementById("villainGrid").innerHTML=villains.map(v=>`<article class="villain-card"><div class="villain-type">${v[1]}</div><h3>${v[0]}</h3><p>${v[2]}</p></article>`).join("");
document.getElementById("sagaTimeline").innerHTML=sagas.map(s=>`<article class="saga-item"><span class="saga-dot"></span><div class="saga-content"><div class="saga-number">SAGA ${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div></article>`).join("");
document.getElementById("mediaGrid").innerHTML=media.map(m=>`<article class="media-card"><div class="media-cover">${m[3]}</div><div class="media-info"><span class="media-tag">${m[1]}</span><h3>${m[0]}</h3><p>${m[2]}</p></div></article>`).join("");
const quiz=[
{q:"¿Cuál es la identidad civil de Sailor Moon?",a:["Ami Mizuno","Usagi Tsukino","Rei Hino","Minako Aino"],correct:1},
{q:"¿Qué guardiana se relaciona con Mercurio?",a:["Sailor Jupiter","Sailor Mars","Sailor Mercury","Sailor Venus"],correct:2},
{q:"¿Quién es Tuxedo Mask?",a:["Mamoru Chiba","Seiya Kou","Umino Gurio","Taiki Kou"],correct:0},
{q:"¿Qué gata guía a Usagi?",a:["Artemis","Diana","Luna","Chibi"],correct:2},
{q:"¿Qué saga presenta a las Sailor Starlights?",a:["Black Moon","Dead Moon","Death Busters","Shadow Galactica"],correct:3}];
let qi=0,score=0,active=false;
const qEl=document.getElementById("quizQuestion"),opts=document.getElementById("quizOptions"),progress=document.getElementById("quizProgress"),start=document.getElementById("quizStart"),feedback=document.getElementById("quizFeedback");
function showQuestion(){const q=quiz[qi];qEl.textContent=q.q;progress.textContent=`${qi+1} / ${quiz.length}`;opts.innerHTML=q.a.map((a,i)=>`<button class="quiz-option" data-index="${i}">${a}</button>`).join("");start.textContent="Siguiente ✨";start.disabled=true;feedback.textContent="";opts.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{if(!active||start.disabled)return;const ix=Number(b.dataset.index);opts.querySelectorAll("button").forEach(x=>x.disabled=true);if(ix===q.correct){score++;b.classList.add("correct");feedback.textContent="¡Correcto! ✨";}else{b.classList.add("wrong");opts.querySelector(`[data-index="${q.correct}"]`).classList.add("correct");feedback.textContent="¡Casi! La respuesta correcta está marcada en verde. 💗"}start.disabled=false;}))}
start.addEventListener("click",()=>{if(!active){active=true;qi=0;score=0;showQuestion();return}if(qi<quiz.length-1){qi++;showQuestion()}else{qEl.textContent=`¡Terminaste! Tu puntuación: ${score} de ${quiz.length} 💖`;opts.innerHTML="";progress.textContent="Misión completada";start.textContent="Jugar de nuevo";active=false;start.disabled=false;feedback.textContent=score===5?"¡Eres una guardiana lunar experta!":"¡Sigue explorando la Moonlight Library y vuelve a intentarlo!"}});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
const back=document.getElementById("backTop");window.addEventListener("scroll",()=>back.classList.toggle("show",window.scrollY>450));back.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
