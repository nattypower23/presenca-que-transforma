const $=s=>document.querySelector(s);
const LIB={
"Bom dia":[["Que a misericórdia do Senhor seja a primeira lembrança do seu dia e a sua fidelidade sustente cada passo.","Lamentações 3:22–23"],["Hoje é mais uma oportunidade de reconhecer a bondade de Deus e caminhar com confiança na sua Palavra.","Salmos 118:24"],["Que a paz de Cristo governe seus pensamentos e que suas atitudes revelem o amor do Senhor.","Colossenses 3:15"],["Comece este dia em oração. Deus conhece suas necessidades e ouve o coração que se aproxima dele com fé.","Filipenses 4:6–7"],["Que a sabedoria do alto conduza suas escolhas e que o Senhor fortaleça suas mãos para fazer o bem.","Tiago 1:5"],["☀️ Que o Senhor abençoe sua manhã. Antes de começar suas tarefas, separe um momento para orar, agradecer e colocar seus planos diante de Deus. Que suas escolhas hoje sejam guiadas pela Palavra.", "Provérbios 3:5–6"],["🌷 Que hoje não faltem motivos para agradecer, sabedoria para decidir e graça para tratar cada pessoa com amor. Que Cristo seja visto em suas palavras e atitudes.", "Colossenses 4:6"],["🙏 Entregue ao Senhor as preocupações deste dia. Faça com responsabilidade o que estiver ao seu alcance e confie em Deus para conduzir o que você não pode controlar.", "Salmos 37:5"]],
"Boa noite":[["Ao terminar este dia, entregue ao Senhor o que você não pode controlar. Descanse na fidelidade daquele que cuida de você.","Salmos 4:8"],["Que Deus aquiete seu coração, renove suas forças e conceda um descanso tranquilo nesta noite.","Salmos 127:2"],["Mesmo quando o dia não sai como esperamos, a bondade do Senhor permanece. Descanse nele.","Salmos 23:1–3"],["Que a Palavra de Deus seja conforto para sua mente e esperança para o seu amanhã.","Salmos 119:105"],["🌙 Que, ao encerrar este dia, seu coração encontre descanso na certeza de que Deus continua sendo fiel. Entregue a Ele suas preocupações e descanse em paz.", "Salmos 4:8"],["🤍 Talvez nem tudo tenha acontecido como você planejou, mas ainda há motivos para agradecer. Que o Senhor renove sua esperança e lhe conceda uma noite tranquila.", "Lamentações 3:22–23"]],
"Aniversário":[["Que o Senhor conduza este novo ciclo com graça, conceda sabedoria para suas decisões e fortaleça sua fé. Feliz aniversário!","Números 6:24–26"],["Hoje agradecemos a Deus pela sua vida. Que você cresça em amor, maturidade e conhecimento da vontade do Senhor.","Colossenses 1:9–10"],["Que cada novo ano seja uma oportunidade de servir a Deus com alegria e viver os propósitos que honram seu nome. Parabéns!","Salmos 90:12"],["Receba nosso carinho neste dia. Que a bondade e a misericórdia do Senhor acompanhem sua caminhada.","Salmos 23:6"],["🎉 Hoje celebramos sua vida com gratidão a Deus. Que este novo ciclo seja marcado por crescimento espiritual, saúde, sabedoria e oportunidades de glorificar ao Senhor. Feliz aniversário!", "Salmos 20:4"],["🎂 Que o Senhor ilumine seus caminhos, fortaleça sua fé e lhe dê discernimento para cada decisão. Que você reconheça a bondade de Deus em cada etapa deste novo ano. Parabéns!", "Salmos 90:12"]],
"Palavra de fé":[["A fé não elimina todas as perguntas, mas nos ensina a confiar no caráter de Deus enquanto caminhamos.","Hebreus 11:1"],["Permaneça firme. A Palavra nos chama a lançar sobre Deus a ansiedade, porque Ele cuida de nós.","1 Pedro 5:7"],["Quando faltar direção, peça sabedoria ao Senhor e examine seus passos à luz das Escrituras.","Tiago 1:5"],["A esperança cristã está firmada em Deus, não na facilidade das circunstâncias. Continue perseverando em oração.","Romanos 12:12"],["O Senhor é refúgio e fortaleza. Em tempos difíceis, podemos buscar nele socorro e firmeza.","Salmos 46:1"]],
"Ânimo":[["Não confunda um tempo difícil com o fim da sua história. Continue fazendo o bem e confiando no Senhor.","Gálatas 6:9"],["Se hoje o caminho parece pesado, dê o próximo passo com fé. A graça de Deus é suficiente para sustentar você.","2 Coríntios 12:9"],["Deus não nos chama a viver dominados pelo medo, mas a buscar nele força, amor e equilíbrio.","2 Timóteo 1:7"],["Que a Palavra renove sua esperança e que você encontre forças para perseverar um dia de cada vez.","Isaías 40:31"]],
"Aniversário de casamento":[["Que o Senhor fortaleça a aliança de vocês com amor, respeito, perdão e compromisso diário. Feliz aniversário de casamento!","1 Coríntios 13:4–7"],["Que a caminhada a dois continue sendo marcada por paciência, bondade e temor a Deus. Celebrem com gratidão!","Eclesiastes 4:9–12"]],
"Natal":[["Que o nascimento de Jesus nos conduza novamente ao centro da verdadeira celebração: Deus enviou o Salvador. Feliz Natal!","Lucas 2:10–11"],["Que a mensagem do Natal renove em sua casa a gratidão, a paz e a esperança que encontramos em Cristo.","Mateus 1:21"],["Celebramos o cumprimento da promessa: nasceu o Salvador, Cristo, o Senhor. Que essa verdade encha seu coração de alegria.","Lucas 2:11"]],
"Páscoa":[["A ressurreição de Jesus é fundamento da esperança cristã. Que a vitória de Cristo fortaleça sua fé todos os dias.","1 Coríntios 15:20–22"],["Na Páscoa, lembramos a morte e a ressurreição de Jesus, centro da nossa fé e anúncio da graça de Deus.","1 Coríntios 15:3–4"],["Que a mensagem da cruz e da ressurreição nos leve a viver em gratidão, santidade e amor a Cristo.","Romanos 5:8"]],
"Sexta-feira Santa":[["Nesta Sexta-feira Santa, lembramos com reverência o sacrifício de Jesus. A cruz revela o amor de Deus por nós.","Romanos 5:8"],["Que a lembrança da entrega de Cristo nos conduza à gratidão e a uma vida comprometida com o Evangelho.","1 Pedro 2:24"],["A cruz não é apenas um símbolo: aponta para o sacrifício de Jesus, realizado por amor e segundo as Escrituras.","1 Coríntios 15:3"]],
"Corpus Christi":[["Que a lembrança da comunhão em Cristo nos inspire a viver em unidade, amor ao próximo e fidelidade à Palavra.","1 Coríntios 10:16–17"],["Que nossa comunhão com Cristo seja demonstrada também no cuidado, no serviço e no amor fraternal.","João 13:34–35"]],
"Dia das mães":[["Que Deus fortaleça seu coração e recompense seu cuidado com graça e sabedoria. Feliz Dia das Mães!","Provérbios 31:28"],["Hoje agradecemos ao Senhor pela vida das mães e por todo cuidado oferecido com amor. Que Deus as sustente!","Provérbios 31:26"]],
"Dia dos pais":[["Que o Senhor conceda sabedoria, firmeza e amor para continuar sendo presença que orienta e cuida. Feliz Dia dos Pais!","Efésios 6:4"],["Que Deus fortaleça os pais para ensinarem com exemplo, amor e fidelidade ao Senhor.","Deuteronômio 6:6–7"]],
"Mensagem para igreja":[["Que a igreja permaneça firme na doutrina dos apóstolos, na comunhão, no partir do pão e nas orações.","Atos 2:42"],["Que nosso serviço seja feito com amor, humildade e dedicação, para a glória de Deus e edificação da igreja.","1 Pedro 4:10–11"],["Que sejamos praticantes da Palavra, demonstrando a fé por meio do amor e das boas obras.","Tiago 1:22"]],
"Agradecimento":[["Meu coração se alegra e agradece a Deus pelo carinho recebido. Que o Senhor recompense sua atenção e abençoe sua vida.","Filipenses 1:3"],["Obrigada pelo cuidado e pela lembrança. Receba meu carinho; oro para que Deus continue conduzindo seus passos.","Colossenses 1:3"],["💛 Muito obrigada por ter lembrado de mim e demonstrado carinho. Gestos assim tornam o caminho mais leve. Que Deus abençoe sua vida, sua casa e recompense sua bondade com graça e paz.", "Filipenses 1:3"],["🙏 Recebi seu carinho com alegria e gratidão. Que o Senhor continue sustentando você e fazendo florescer tudo aquilo que estiver de acordo com a vontade dele.", "Colossenses 3:15"]],
"Consolo":[["Que o Deus de toda consolação fortaleça seu coração. Você não precisa esconder sua dor diante daquele que ouve sua oração.","2 Coríntios 1:3–4"],["Em meio à tristeza, que a presença do Senhor seja seu amparo e que pessoas amorosas caminhem ao seu lado.","Salmos 34:18"]],
"Convite para culto":[["Será uma alegria estarmos reunidos para adorar ao Senhor e aprender da sua Palavra. Você é nosso convidado!","Salmos 122:1"],["Venha participar conosco de um momento de louvor, comunhão e Palavra. Que Deus fale ao seu coração!","Hebreus 10:24–25"],["⛪ Quero convidar você para estar conosco em nosso culto. Será uma alegria compartilhar um tempo de louvor, oração e estudo da Palavra. Venha com o coração aberto para buscar ao Senhor. Será muito bem-vindo!", "Hebreus 10:24–25"],["🙌 Sua presença será muito bem-vinda! Vamos nos reunir para adorar a Deus e fortalecer nossa fé por meio da Palavra. Convide sua família e venha participar conosco.", "Salmos 122:1"]]
};
const ICONS={"Bom dia":"☀","Boa noite":"☾","Aniversário":"🎂","Aniversário de casamento":"♡","Palavra de fé":"✧","Ânimo":"♡","Natal":"❋","Páscoa":"✝","Sexta-feira Santa":"✝","Corpus Christi":"✧","Dia das mães":"♡","Dia dos pais":"♡","Mensagem para igreja":"⌂","Agradecimento":"✦","Consolo":"♡","Convite para culto":"✝"};
let contacts=JSON.parse(localStorage.getItem("pqt_contacts")||"[]"), history=JSON.parse(localStorage.getItem("pqt_history")||"[]"), brand=JSON.parse(localStorage.getItem("pqt_brand")||"{}"), kind="Bom dia", currentText="", currentRef="", currentBase="";
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function toast(t){let e=$("#toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2300)}
function renderOccasions(){let g=$("#occasionGrid");g.innerHTML="";Object.keys(LIB).forEach(k=>{let b=document.createElement("button");b.className="occasion"+(k===kind?" active":"");b.innerHTML=`<b>${ICONS[k]||"✧"}</b>${k}`;b.onclick=()=>{kind=k;renderOccasions()};g.append(b)})}
function renderContacts(){let s=$("#contactSelect"),old=s.value;s.innerHTML='<option value="">Mensagem geral (sem nome)</option>';contacts.forEach(n=>{let o=document.createElement("option");o.value=n;o.textContent=n;s.append(o)});if(contacts.includes(old))s.value=old;$("#contactsList").innerHTML=contacts.length?"":"<p class='hint'>Nenhum contato cadastrado ainda.</p>";contacts.forEach(n=>{let d=document.createElement("div");d.className="contact-item";d.innerHTML=`<strong>${esc(n)}</strong><button class="chipbtn" aria-label="Remover ${esc(n)}">Remover</button>`;d.querySelector("button").onclick=()=>{contacts=contacts.filter(x=>x!==n);save("pqt_contacts",contacts);renderContacts();toast("Contato removido.")};$("#contactsList").append(d)})}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function make(){
let pool=LIB[kind],used=new Set(history.filter(h=>h.kind===kind).map(h=>h.base));
let available=pool.map((x,i)=>({x,i})).filter(o=>!used.has(o.x[0]));
if(!available.length){toast("Você já usou todas as opções desta categoria. O ciclo será reiniciado.");available=pool.map((x,i)=>({x,i}))}
let tone=$("#tone").value;
if(tone==="curta")available=available.slice().sort((a,b)=>a.x[0].length-b.x[0].length);
if(tone==="forte")available=available.slice().sort((a,b)=>b.x[0].length-a.x[0].length);
let item=available[Math.floor(Math.random()*available.length)],base=item.x[0],ref=item.x[1];
let name=$("#contactSelect").value,rel=$("#relationship").value,salutation=$("#salutation").value;
let occasionGreeting=kind==="Aniversário"?"Feliz aniversário!":kind==="Bom dia"?"Bom dia!":kind==="Boa noite"?"Boa noite!":kind==="Aniversário de casamento"?"Feliz aniversário de casamento!":kind+"!";
let address=[rel,name].filter(Boolean).join(" ");
let greeting="";
if(salutation){
  let cleanSalutation=salutation.replace(/[!,.;\s]+$/,"");
  greeting=cleanSalutation+(address?", "+address:"")+"!";
  greeting+="\n"+occasionGreeting;
}else{
  greeting=address?address+", "+occasionGreeting:occasionGreeting;
}
let note=$("#customNote").value.trim(),verse=$("#includeVerse").checked?ref:"";
let emojiMap={"Bom dia":"☀️","Boa noite":"🌙","Aniversário":"🎂🎉","Aniversário de casamento":"💍❤️","Palavra de fé":"📖✨","Ânimo":"🙏🌷","Natal":"🎄✨","Páscoa":"✝️🌅","Sexta-feira Santa":"✝️","Corpus Christi":"🙏","Dia das mães":"🌷❤️","Dia dos pais":"💙🙏","Mensagem para igreja":"⛪📖","Agradecimento":"💛🙏","Consolo":"🤍🙏","Convite para culto":"⛪🙌"};
let emoji=emojiMap[kind]||"✨";
let closing=$("#owner").value.trim()||"Com carinho,\n"+($("#signature").value.trim()||"Presença que Transforma");
currentBase=base;currentRef=verse;
currentText=`${greeting}\n\n${emoji} ${base}${note?"\n\n"+note:""}${verse?"\n\n📖 "+verse:""}\n\n${closing}\n\n${($("#signature").value.trim()||"Presença que Transforma")}`;
$("#artGreeting").textContent=greeting;
$("#artText").textContent=emoji+" "+base+(note?" "+note:"");
$("#artVerse").textContent=verse?"📖 "+verse:"";
$("#artBrand").textContent=($("#signature").value||"Presença que Transforma").toUpperCase();
$("#artSignature").textContent=closing;
history.unshift({kind,base,text:currentText,ref:verse,date:new Date().toISOString(),name:name||"Mensagem geral"});
history=history.slice(0,250);save("pqt_history",history);renderHistory();
$("#resultPanel").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderHistory(){let el=$("#historyList");el.innerHTML=history.length?"":"<p class='hint'>Suas mensagens criadas aparecerão aqui.</p>";history.forEach((h,i)=>{let d=document.createElement("div");d.className="history-item";d.innerHTML=`<strong>${esc(h.kind)} · ${esc(h.name)}</strong><small> — ${new Date(h.date).toLocaleString("pt-BR")}</small><p>${esc(h.base)}</p>`;el.append(d)})}
$("#addContact").onclick=()=>{let n=$("#newContact").value.trim();if(!n)return toast("Digite um nome.");if(!contacts.some(x=>x.toLowerCase()===n.toLowerCase())){contacts.push(n);save("pqt_contacts",contacts)}$("#contactSelect").value=contacts.find(x=>x.toLowerCase()===n.toLowerCase());$("#newContact").value="";renderContacts();toast("Contato salvo neste aparelho.")};
$("#generateBtn").onclick=make;$("#anotherBtn").onclick=make;
async function createArtBlob(){
 const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;
 const c=canvas.getContext("2d");
 const grad=c.createLinearGradient(0,0,0,1350);grad.addColorStop(0,"#fffdf9");grad.addColorStop(1,"#f3e5df");c.fillStyle=grad;c.fillRect(0,0,1080,1350);
 c.strokeStyle="#b18a50";c.lineWidth=5;c.strokeRect(35,35,1010,1280);c.strokeStyle="#ead8ba";c.lineWidth=2;c.strokeRect(55,55,970,1240);
 c.textAlign="center";c.fillStyle="#b18a50";c.font="54px Georgia";c.fillText("✦",540,170);
 c.fillStyle="#5a3d4c";c.font="bold 28px Arial";c.fillText(($("#signature").value||"Presença que Transforma").toUpperCase(),540,245);
 c.fillStyle="#b18a50";c.fillRect(430,285,220,2);
 function wrap(text,font,maxWidth){c.font=font;let words=text.split(/\s+/),lines=[],line="";for(let w of words){let test=line?line+" "+w:w;if(c.measureText(test).width>maxWidth&&line){lines.push(line);line=w}else line=test}if(line)lines.push(line);return lines}
 let title=$("#artGreeting").textContent;let titleLines=wrap(title,"bold 54px Georgia",850);c.fillStyle="#5a3d4c";c.font="bold 54px Georgia";let y=410;titleLines.forEach(l=>{c.fillText(l,540,y);y+=68});
 let body=$("#artText").textContent;let lines=wrap(body,"42px Georgia",820);c.fillStyle="#57444c";c.font="42px Georgia";y+=55;lines.forEach(l=>{c.fillText(l,540,y);y+=62});
 let verse=$("#artVerse").textContent;if(verse){y+=45;c.fillStyle="#9a7847";c.font="28px Arial";wrap(verse,"28px Arial",850).forEach(l=>{c.fillText(l,540,y);y+=40})}
 y=Math.min(Math.max(y+80,1120),1190);c.fillStyle="#765566";c.font="26px Arial";wrap($("#artSignature").textContent,"26px Arial",850).forEach(l=>{c.fillText(l,540,y);y+=38});
 c.fillStyle="#b18a50";c.font="48px Georgia";c.fillText("✦",540,1270);
 return await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
}
$("#shareBtn").onclick=async()=>{
 if(!currentText)make();
 try{
  const blob=await createArtBlob(),file=new File([blob],"presenca-que-transforma.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({title:"Presença que Transforma",text:currentText,files:[file]});}
  else if(navigator.share){await navigator.share({title:"Presença que Transforma",text:currentText});toast("Seu aparelho compartilhou o texto. Use Baixar arte PNG para enviar a imagem.");}
  else {await navigator.clipboard.writeText(currentText);toast("Texto copiado. Baixe a arte PNG para compartilhar a imagem.");}
 }catch(e){if(e.name!=="AbortError")toast("Não foi possível compartilhar. Use Baixar arte PNG.");}
};
$("#copyBtn").onclick=async()=>{if(!currentText)make();try{await navigator.clipboard.writeText(currentText);toast("Mensagem copiada.")}catch{toast("Não foi possível copiar.")}};
$("#downloadBtn").onclick=async()=>{if(!currentText)make();try{let blob=await createArtBlob(),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="presenca-que-transforma.png";a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);toast("Arte PNG salva.")}catch{toast("Não foi possível gerar a arte neste navegador.")}};

// Navegação, identidade da marca, backup e instalação PWA
function activateTab(name){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));document.querySelectorAll('.tabpage').forEach(p=>p.classList.toggle('hidden',p.id!==`tab-${name}`));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('.tab[data-tab]').forEach(button=>button.addEventListener('click',()=>activateTab(button.dataset.tab)));
renderOccasions();renderContacts();renderHistory();
if(brand.signature)$('#signature').value=brand.signature;
if(brand.slogan)$('#slogan').value=brand.slogan;
if(brand.owner)$('#owner').value=brand.owner;
$('#saveBrand').addEventListener('click',()=>{brand={signature:$('#signature').value.trim()||'Presença que Transforma',slogan:$('#slogan').value.trim(),owner:$('#owner').value.trim()};save('pqt_brand',brand);toast('Identidade da marca salva neste aparelho.')});
$('#exportData').addEventListener('click',()=>{const data={contacts,history,brand,exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='backup-presenca-que-transforma.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);toast('Backup preparado para salvar.')});
$('#importFile').addEventListener('change',async event=>{const file=event.target.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!Array.isArray(data.contacts)||!Array.isArray(data.history))throw new Error('Arquivo inválido');contacts=data.contacts;history=data.history;brand=data.brand||{};save('pqt_contacts',contacts);save('pqt_history',history);save('pqt_brand',brand);$('#signature').value=brand.signature||'Presença que Transforma';$('#slogan').value=brand.slogan||'';$('#owner').value=brand.owner||'';renderContacts();renderHistory();toast('Backup restaurado com sucesso.')}catch{toast('Não foi possível restaurar este arquivo de backup.')}event.target.value=''});
let deferredInstallPrompt=null;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event;$('#installBtn').hidden=false});
$('#installBtn').addEventListener('click',async()=>{if(!deferredInstallPrompt){toast('Use o menu do navegador para adicionar à tela inicial.');return}deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;$('#installBtn').hidden=true});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
