const english = document.documentElement.lang === 'en';
const localize = (ru, en) => english ? en : ru;
const languageLink = document.getElementById('language');
const steamGames=[
  ['katanaut','Katanaut','3032830'],
  ['hyperviolent','HYPERVIOLENT','1409200']
];
const sections = {
  releases: steamGames.map(([slug,title,app])=>[slug,title,[1,2,3].map(n=>[title+localize(' — скриншот ',' — screenshot ')+n,'steam-'+app+'-'+n+'.jpg'])]),
  characters: [

    ['games',localize('Избранное','Featured'),[[localize('Девушка с гаечным ключом','Mechanic with a wrench'),'mechanic.png'],[localize('Волколак','Werewolf'),'volkolak.png'],[localize('Гоблин','Goblin'),'goblin.png'],[localize('Рыцарь с собакой','Knight with a dog'),'knight.png']]],
    ['katanaut','Katanaut',[
      ['Syringe NPC','kat-syringe.png'],['Witch','kat-witch.png'],
      ['Limbhooker','kat-limbhooker.png']
    ]]
  ],
  animation: [
    ['x',localize('Избранное','Featured'),[
      [localize('Боец','Fighter'),'fighter.gif'],[localize('Крыса','Rat'),'export-rat.gif'],[localize('Мертвец','Undead'),'corpse.gif'],
      [localize('Некромант','Necromancer'),'necromancer-new.gif'],[localize('Казак','Cossack'),'cossack.gif']]],
    ['katanaut','Katanaut',[[localize('Самурай — 2','Samurai — 2'),'samurai-b.gif'],[localize('Зомби','Zombie'),'drag.gif'],[localize('Самурай — 1','Samurai — 1'),'samurai-a.gif'],[localize('Зомби в скафандре','Zombie in a spacesuit'),'zombie.gif'],[localize('Бегущий враг','Running enemy'),'kat-motion-5.webp']]]
  ],
  scenery: [
    ['landscapes',localize('Избранное','Featured'),[[localize('Лагерь на берегу озера','Lakeside camp'),'camp.png'],[localize('Город под облаками','City beneath the clouds'),'city-training.png'],[localize('Дом в лесу','House in the woods'),'hut.png']]],
    ['katanaut','Katanaut',[['Commercial District','commercial-district.png'],[localize('Фон Katanaut','Katanaut background'),'kat-scene-3.webp']]]
  ],
  maps: [['worlds',localize('Избранное','Featured'),[[localize('Город в дельте реки','River delta city'),'river-map.png'],['Map of the Dead World','dead-world.png'],['Other Miami','miami.png'],['Pixel Cities in the Middle Ages','qed9vz.jpg']]]],
  models: [['project-b','',[[localize('Деревянная церковь','Wooden church'),'church.glb'],[localize('Повозка','Wagon'),'wagon.glb'],[localize('Дом','House'),'house.glb']]]],
  fanart: [['works','',[[localize('Рука на рукояти меча','Hand on a sword hilt'),'fan-2024-8.png'],[localize('Крылатый всадник','Winged rider'),'fan-2024-4.png'],[localize('Отряд на закате','Squad at sunset'),'fan-2024-5.png'],[localize('Воин на троне','Warrior on the throne'),'fan-2023-7.png']]]],
  series: [
    ['arcana',localize('Старшие арканы','Major Arcana'),[[localize('Сила','Strength'),'tarot-08.png'],[localize('Смерть','Death'),'tarot-13.png'],[localize('Дьявол','The Devil'),'tarot-15.png'],[localize('Башня','The Tower'),'tarot-16.png'],[localize('Звезда','The Star'),'tarot-17.png'],[localize('Суд','Judgement'),'tarot-20.png']]],
    ['dnd','D&D', [[localize('Рыцарь со щитом','Knight with a shield'),'dnd-213.png'],[localize('Бромгар','Bromgar'),'bromgar.png'],[localize('Персонаж при свечах','Figure by candlelight'),'dnd-123.png']]]
  ]
};
const byId = id => document.getElementById(id);
const nodes = [...document.querySelectorAll('[data-key]')];

const workPlural=new Intl.PluralRules('ru');
for(const node of nodes){
  const key=node.dataset.key;
  node.dataset.label=node.textContent;
  const count=sections[key].reduce((total,project)=>total+project[2].length,0);
  const icon=new Image();
  icon.src='skill-'+key+'.png';icon.alt='';
  const name=document.createElement('span');name.textContent=node.dataset.label;
  const amount=document.createElement('small');
  amount.textContent=count+' '+(english ? (count===1?'work':'works') : ({one:'работа',few:'работы'}[workPlural.select(count)]||'работ'));
  if(key==='releases') amount.textContent=steamGames.length+localize(' игры',' games');
  node.replaceChildren(icon,name,amount);
}
const timers=new Set();
function button(label, action) {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = action;
  return b;
}
function makeCard([label,file,frames]){
  const card=document.createElement('figure');
  const stage=document.createElement('div');
  stage.className='media';
  const caption=document.createElement('figcaption');
  caption.hidden=true;
  card.append(stage,caption);
  if (frames) {
    const sprite = document.createElement('div');
    sprite.className='sprite';
    sprite.setAttribute('role','img');
    sprite.setAttribute('aria-label',label);
    sprite.style.backgroundImage='url('+file+')';
    sprite.style.backgroundSize=frames*100+'% 100%';
    let frame=0, playing=false, clock;
    const toggle=button('',()=>{
      playing=!playing;
      toggle.textContent=playing?localize('Пауза','Pause'):localize('Воспроизвести','Play');
      clearInterval(clock); timers.delete(clock);
      if(playing) clock=setInterval(()=>{
        frame=(frame+1)%frames;
        sprite.style.backgroundPosition=frame/(frames-1)*100+'% 0';
      },120);
      if(playing) timers.add(clock);
    });
    toggle.textContent=localize('Воспроизвести','Play');
    stage.append(sprite,toggle);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) toggle.click();
  } else if (file.endsWith('.mp4')) {
    const video=document.createElement('video');
    video.src=file;video.poster=file.replace('.mp4','.jpg');video.controls=true;
    video.loop=true;video.muted=true;video.playsInline=true;video.preload='metadata';
    video.setAttribute('aria-label',label);
    stage.append(video);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(()=>{});
  } else if (file.endsWith('.glb')) {
    if(!document.querySelector('#viewer-script')){
      const script=document.createElement('script');
      script.id='viewer-script';script.type='module';script.src='model-viewer.min.js';document.head.append(script);
    }
    const model=document.createElement('model-viewer');
    model.setAttribute('src',file);model.setAttribute('alt',label);model.setAttribute('camera-controls','');
    model.setAttribute('shadow-intensity','0.6');
    model.addEventListener('error',()=>{if(!model.isConnected)return;caption.hidden=false;caption.textContent=localize('Не удалось открыть 3D. Для просмотра нужен браузер с WebGL.','Could not load the 3D model. Please use a browser with WebGL support.')});
    stage.append(model);
  } else {
    const image = new Image();
    image.onload = () => {
      card.style.setProperty('--ratio', image.naturalWidth / image.naturalHeight);
    };
    image.src = file;
    image.alt = label;
    const zoom=button('',()=>{
      byId('prev').hidden=byId('next').hidden=document.querySelectorAll('#works .enlarge').length<2;byId('large').src=file;byId('large').alt=label;byId('lightbox').showModal();
    });
    zoom.className='enlarge';zoom.setAttribute('aria-label',localize('Увеличить ','Enlarge ')+label);zoom.append(image);stage.append(zoom);
  }
  return card;
}

function navigate(key,project,index){
  const hash='#'+[key,project].join('/');
  if(location.hash!==hash) history.pushState(null,'',hash);
  restore();
}
function restore(){
  languageLink.hash = location.hash;
  if(location.hash.startsWith('#characters/dnd')) history.replaceState(null,'',location.hash.replace('#characters/dnd','#series/dnd'));
  const [route,slug,position]=location.hash.slice(1).split('/');
  if(['contact','work'].includes(route) && byId('name').textContent) return;
  const training=route==='drawing';
  byId('drawing').hidden=!training;
  const showBio=!Object.hasOwn(sections,route);
  byId('artist').hidden=!showBio || training;
  byId('gallery').hidden=showBio;
  if(showBio){
    nodes.forEach(node=>node.setAttribute('aria-pressed','false'));
    timers.forEach(clearInterval);
    timers.clear();
    byId('works').replaceChildren();
    byId('name').textContent='';
    return;
  }
  const key=route;
  const projects=sections[key];
  const [id,title,works]=projects.find(project=>project[0]===slug)||projects[0];
  const requested=Number(position)-1;
  const index=Number.isInteger(requested)&&requested>=0&&requested<works.length?requested:0;
  nodes.forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.key===key)));
  byId('name').textContent=nodes.find(node=>node.dataset.key===key).dataset.label;
  byId('projects').replaceChildren(...projects.map(([slug,name,items])=>{
    const tab=button(name+' · '+items.length,()=>navigate(key,slug,0));
    tab.setAttribute('aria-pressed',String(slug===id));
    return tab;
  }));
  byId('projects').hidden=!title;
  const storeLink=byId('steam-link');
  storeLink.hidden=key!=='releases';
  if(key==='releases'){
    const game=steamGames.find(([slug])=>slug===id);
    storeLink.href='https://store.steampowered.com/app/'+game[2]+'/'+game[1]+'/';
  }
  byId('gallery').dataset.section=key;
  timers.forEach(clearInterval);
  timers.clear();
  const grid=byId('works');
  grid.replaceChildren(...works.map(makeCard));
  if(!works.length) grid.textContent=localize('В этом разделе пока нет работ.','No artwork in this section yet.');
  if(position && Number(position)===index+1) grid.children[index]?.scrollIntoView({block:'center'});
}
nodes.forEach(node=>node.onclick=()=>{
  const key=node.dataset.key;
  navigate(key,sections[key][0][0],0);
  byId('gallery').scrollIntoView({block:'start'});
});
document.querySelectorAll('.badges a').forEach(link=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  const [key,project]=link.hash.slice(1).split('/');
  navigate(key,project,0);
  byId('gallery').scrollIntoView({block:'start'});
}));
byId('close').onclick=()=>byId('lightbox').close();
window.addEventListener('hashchange',restore);
restore();





function stepArtwork(direction) {
  const images = Array.from(document.querySelectorAll('#works .enlarge img'));
  const large = byId('large');
  const current = images.findIndex(image => image.src === large.src);
  if (current < 0) return;
  const image = images[(current + direction + images.length) % images.length];
  large.src = image.src;
  large.alt = image.alt;
}
byId('prev').onclick = () => stepArtwork(-1);
byId('next').onclick = () => stepArtwork(1);
byId('lightbox').addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  stepArtwork(event.key === 'ArrowLeft' ? -1 : 1);
});
byId('lightbox').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});