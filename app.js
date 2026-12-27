/* Jovi Lens | HTML, CSS, JavaScript e Bootstrap.
 * Demo acadêmica: não há reconhecimento, OCR, tradução ou geração por IA real.
 * Cenas e respostas são preparadas; preferências, legendas e capturas são locais.
 */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const normalize = (value) => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const imagePath = (name) => `assets/images/${name}`;
  const icon = (name) => `<i class="bi bi-${name}" aria-hidden="true"></i>`;
  const STORAGE_KEY = 'jovi-lens-demo-v1';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scenes = {
    lion: {title:'Leão africano', scientific:'Panthera leo', image:'lion.jpg', position:'58% 45%', type:'animal', category:'animals', label:'Safári', location:'Maasai Mara, Quênia', caption:'Um encontro com a força e a beleza da savana.', description:'Um grande felino da savana africana, reconhecido pela juba dos machos. Os leões vivem em grupos e são importantes para o equilíbrio de seus ecossistemas.', facts:[['Habitat','Savanas e campos abertos'],['Alimentação','Carnívora'],['Curiosidade','Vivem em grupos sociais']], tags:['leão','leoes','felino','animal','safári','savana','africa','natureza','viagem'], note:'Observe animais selvagens à distância. Nunca tente se aproximar para uma foto.'},
    elephant: {title:'Elefante africano', scientific:'Loxodonta sp.', image:'elephant.jpg', position:'50% 40%', type:'animal', category:'animals', label:'Safári', location:'Savana africana', caption:'Gigantes da natureza, em um momento de tranquilidade.', description:'A tromba, as grandes orelhas e o porte imponente são características dos elefantes africanos. Esses mamíferos têm relações sociais complexas.', facts:[['Alimentação','Plantas, folhas e frutos'],['Destaque','Tromba muito versátil'],['Curiosidade','Aprendem com seu grupo']], tags:['elefante','elefantes','animal','safári','savana','africa','natureza','viagem'], note:'Uma fotografia nem sempre permite determinar a espécie com precisão. Identificação ilustrativa.'},
    giraffe: {title:'Girafa', scientific:'Giraffa sp.', image:'giraffe.jpg', position:'50% 35%', type:'animal', category:'animals', label:'Safári', location:'Savana africana', caption:'Uma perspectiva diferente sobre a vida na savana.', description:'O pescoço longo ajuda a girafa a alcançar folhas em árvores altas. Sua pelagem tem padrões de manchas característicos.', facts:[['Habitat','Savanas e bosques abertos'],['Alimentação','Herbívora'],['Curiosidade','Manchas com padrões individuais']], tags:['girafa','girafas','animal','safári','savana','africa','natureza','viagem'], note:'Identificação de exemplo. A espécie exata exigiria uma análise especializada.'},
    cat: {title:'Gato doméstico', scientific:'Felis catus', image:'cat.jpg', position:'50% 45%', type:'animal', category:'animals', label:'Pets', location:'São Paulo, Brasil', caption:'O melhor lugar do mundo é onde a gente se sente em casa.', description:'Um felino doméstico em um momento de descanso. Gatos usam os sentidos aguçados para explorar o ambiente e se comunicar.', facts:[['Família','Felidae'],['Comportamento','Curioso e territorial'],['Curiosidade','Os bigodes ajudam na orientação']], tags:['gato','gatos','gatinho','gatinha','pet','pets','felino','animal','casa','fofo','descanso'], note:'A foto não permite confirmar raça, saúde ou estado emocional do animal.'},
    translation: {title:'Texto em inglês', scientific:'Inglês → Português', image:'translation.jpg', position:'50% 43%', type:'translation', category:'texts', label:'Tradução', location:'Café de demonstração', caption:'Café e bons momentos: uma pausa que fala todas as línguas.', description:'Um convite para uma pausa, agora no seu idioma.', tags:['texto','inglês','ingles','tradução','traducao','placa','café','cafe','viagem'], original:'Welcome!\nCoffee & good moments\nOPEN 8 AM – 6 PM', translated:'Bem-vindo!\nCafé e bons momentos\nABERTO DAS 8H ÀS 18H'},
    math: {title:'Equação identificada', scientific:'Equação do 2º grau', image:'math.jpg', position:'50% 38%', type:'math', category:'texts', label:'Matemática', location:'Mesa de estudos · exemplo', caption:'Cada desafio é uma nova oportunidade de aprender.', description:'Vamos resolver a equação por fatoração, passo a passo.', tags:['conta','contas','equação','equacao','matemática','matematica','caderno','estudo','escola','faculdade']},
    beach: {title:'Praia de Copacabana', scientific:'Paisagem litorânea', image:'beach.jpg', position:'50% 50%', type:'place', category:'places', label:'Lugares', location:'Rio de Janeiro, Brasil', caption:'Entre o mar e o céu, um instante para guardar.', description:'Uma paisagem costeira com mar, areia e luz de fim de tarde. Neste exemplo, a imagem representa uma lembrança de Copacabana.', facts:[['Na imagem','Praia e mar'],['Momento','Fim de tarde'],['Sugestão','Guarde uma legenda da viagem']], tags:['praia','praias','mar','oceano','água','agua','pôr do sol','por do sol','sol','rio','rio de janeiro','copacabana','viagem','férias','ferias','natureza'], note:'O local é um metadado de demonstração, não uma geolocalização feita pelo Lens.'},
    mountain: {title:'Lago nos Alpes', scientific:'Paisagem de montanha', image:'mountain.jpg', position:'50% 50%', type:'place', category:'places', label:'Natureza', location:'Alpes · exemplo de viagem', caption:'Um respiro entre montanhas, flores e um lago azul.', description:'Montanhas, um lago e flores compõem esta paisagem. O Lens pode reunir o contexto de uma lembrança em um único lugar.', facts:[['Na imagem','Lago, montanhas e flores'],['Categoria','Natureza'],['Sugestão','Encontre por “montanhas” ou “lago”']], tags:['lago','lagos','montanha','montanhas','alpes','flores','água','agua','natureza','paisagem','viagem','férias','ferias'], note:'A localização exibida é um exemplo, não foi extraída do arquivo.'},
    city: {title:'Parque Ibirapuera', scientific:'Natureza na cidade', image:'city.jpg', position:'50% 50%', type:'place', category:'places', label:'Lugares', location:'São Paulo, Brasil', caption:'Um pouco de calma no meio da cidade que não para.', description:'O lago e o cenário urbano se encontram nesta foto do Parque Ibirapuera. Uma lembrança que também pode ser encontrada por “parque” ou “cidade”.', facts:[['Na imagem','Lago, parque e edifícios'],['Contexto','Passeio urbano'],['Cidade','São Paulo']], tags:['cidade','cidades','são paulo','sao paulo','sp','parque','ibirapuera','lago','natureza','passeio','viagem'], note:'As informações são um exemplo preparado para esta demonstração.'},
    christ: {title:'Cristo Redentor', scientific:'Ponto turístico', image:'christ.jpg', position:'50% 40%', type:'place', category:'places', label:'Lugares', location:'Rio de Janeiro, Brasil', caption:'Um novo olhar sobre um dos símbolos do Rio.', description:'O Cristo Redentor é um dos marcos mais conhecidos do Rio de Janeiro, no alto do Corcovado.', facts:[['Cidade','Rio de Janeiro'],['Local','Corcovado'],['Categoria','Ponto turístico']], tags:['cristo','cristo redentor','corcovado','rio','rio de janeiro','monumento','cidade','turismo','ponto turístico','ponto turistico','viagem'], note:'Exemplo de reconhecimento de ponto turístico; não há análise real desta imagem.'},
    pizza: {title:'Pizza', scientific:'Gastronomia', image:'pizza.jpg', position:'50% 50%', type:'food', category:'food', label:'Comida', location:'São Paulo · exemplo', caption:'Bons momentos também têm sabor.', description:'Uma pizza fotografada de cima. Buscar por “comida”, “pizza” ou “jantar” ajuda a reencontrar este momento.', facts:[['Na imagem','Pizza'],['Categoria','Comida'],['Busca sugerida','Pizza ou jantar']], tags:['pizza','comida','comidas','alimento','gastronomia','jantar','almoço','almoco','restaurante'], note:'Ingredientes, calorias e alergênicos não podem ser determinados com segurança apenas pela foto.'}
  };
  const cameraOrder = ['lion','elephant','giraffe','cat','translation','math'];
  const samplePhotos = [
    {id:'sample-cat', sceneId:'cat', date:'2026-09-18T08:12:00', favorite:true},
    {id:'sample-cat-2', sceneId:'cat', image:'cat-2.jpg', title:'Meu companheiro de casa', date:'2026-09-18T07:42:00', caption:'Um olhar curioso e um carinho que faz o dia melhor.'},
    {id:'sample-city', sceneId:'city', date:'2026-09-17T16:20:00'},
    {id:'sample-pizza', sceneId:'pizza', date:'2026-09-17T20:10:00'},
    {id:'sample-lion', sceneId:'lion', date:'2026-09-15T10:42:00', favorite:true},
    {id:'sample-elephant', sceneId:'elephant', date:'2026-09-15T11:18:00'},
    {id:'sample-giraffe', sceneId:'giraffe', date:'2026-09-15T11:50:00'},
    {id:'sample-beach', sceneId:'beach', date:'2026-09-12T17:35:00', favorite:true},
    {id:'sample-christ', sceneId:'christ', date:'2026-09-12T11:25:00'},
    {id:'sample-mountain', sceneId:'mountain', date:'2026-09-10T09:05:00'},
    {id:'sample-translation', sceneId:'translation', date:'2026-09-09T10:15:00'},
    {id:'sample-math', sceneId:'math', date:'2026-09-08T14:30:00'}
  ];
  const saved = (() => {
    try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); return data && typeof data === 'object' ? data : {}; }
    catch { return {}; }
  })();
  const captures = (Array.isArray(saved.captures) ? saved.captures : []).filter((p) => p && scenes[p.sceneId] && /^capture-[\w-]+$/.test(p.id) && !Number.isNaN(new Date(p.date).getTime())).slice(0,50).map((p) => ({id:p.id,sceneId:p.sceneId,date:p.date,captured:true,enhanced:!!p.enhanced,zoom:[0.6,1,2].includes(p.zoom)?p.zoom:1}));
  const knownIds = new Set([...samplePhotos,...captures].map((p) => p.id));
  const state = {
    app:'camera', sceneId:'lion', lensEnabled:saved.lensEnabled !== false, zoom:1, mode:'photo', flash:false, hdr:true, timer:0, aspect:'4:3', grid:!!saved.grid,
    autoplay:false, slideshow:null, recording:false, recordingTimer:null, elapsed:0, captureToken:0, capturing:false,
    captures, favorites:new Set((Array.isArray(saved.favorites) ? saved.favorites : samplePhotos.filter((p) => p.favorite).map((p) => p.id)).filter((id) => knownIds.has(id))),
    captions:Object.fromEntries(Object.entries(saved.captions && typeof saved.captions === 'object' ? saved.captions : {}).filter(([id,text]) => knownIds.has(id) && typeof text === 'string').slice(0,100).map(([id,text]) => [id,text.slice(0,200)])),
    enhancements:new Set((Array.isArray(saved.enhancements) ? saved.enhancements : []).filter((id) => knownIds.has(id))),
    filter:'all', query:'', selectedPhoto:null, sheet:null, sheetPhoto:null, sheetFocus:null, enhancedCamera:false
  };
  const scene = () => scenes[state.sceneId];
  const photos = () => [...state.captures,...samplePhotos];
  const photoScene = (photo) => scenes[photo.sceneId];
  const photoImage = (photo) => imagePath(photo.image || photoScene(photo).image);
  const photoCaption = (photo) => state.captions[photo.id] ?? photo.caption ?? photoScene(photo).caption;
  const photoEnhanced = (photo) => state.enhancements.has(photo.id) || photo.enhanced;
  const formattedDate = (date, options = {}) => new Date(date).toLocaleDateString('pt-BR', {day:'2-digit',month:'long',year:'numeric',...options});
  let toastTimeout;

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY,JSON.stringify({captures:state.captures,favorites:[...state.favorites],captions:state.captions,enhancements:[...state.enhancements],lensEnabled:state.lensEnabled,grid:state.grid}));
      return true;
    } catch { toast('Salvo nesta sessão. O navegador não permitiu persistir os dados.'); return false; }
  }
  function announce(message) { $('site-status').textContent = message; }
  function toast(message) {
    clearTimeout(toastTimeout); $('phone-toast').textContent=message; $('phone-toast').classList.add('visible');
    toastTimeout=setTimeout(() => $('phone-toast').classList.remove('visible'),3200);
    announce(message);
  }
  function selectButtons(selector, value, property) {
    $$(selector).forEach((button) => {const selected=button.dataset[property]===String(value);button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});
  }
  function applyImageAppearance() {
    const filters = [];
    if(state.enhancedCamera) filters.push('brightness(1.08) contrast(1.08) saturate(1.18)');
    if(state.mode==='portrait') filters.push('contrast(1.04)');
    $('scene-image').style.filter=filters.join(' ') || 'none';
    $('scene-image').style.transform=`scale(${state.zoom===2 ? 1.7 : state.zoom===0.6 ? 1 : 1.06})`;
    $('viewfinder').classList.toggle('wide',state.aspect==='16:9');
  }
  function updateLens() {
    $('lens-toggle').setAttribute('aria-pressed',String(state.lensEnabled));
    $('lens-toggle').setAttribute('aria-label',`${state.lensEnabled?'Desativar':'Ativar'} Jovi Lens`);
    $('lens-toggle').classList.toggle('disabled-lens',!state.lensEnabled);
    $('lens-suggestion').hidden=!state.lensEnabled;
    $('suggestion-title').textContent=scene().title;
    $('suggestion-subtitle').textContent=scene().type==='translation'?'Toque para traduzir':scene().type==='math'?'Toque para resolver':'Toque para descobrir';
    $('lens-suggestion').setAttribute('aria-label',`Abrir Jovi Lens: ${scene().title}`);
  }
  function setScene(id, manual=true) {
    if(!scenes[id]) return;
    if(manual) {setAutoplay(false);stopRecording();}
    state.sceneId=id;state.zoom=1;state.enhancedCamera=false;
    $('scene-image').src=imagePath(scene().image);$('scene-image').alt=scene().title;$('scene-image').style.objectPosition=scene().position;
    updateLens();applyImageAppearance();selectButtons('[data-zoom]',1,'zoom');
    selectButtons('[data-scene]',['lion','elephant','giraffe'].includes(id)?'lion':id,'scene');
    announce(`Cena de demonstração: ${scene().title}`);
  }
  function setAutoplay(on) {
    clearInterval(state.slideshow);state.slideshow=null;state.autoplay=on;
    $('autoplay-button').setAttribute('aria-pressed',String(on));
    $('autoplay-button').innerHTML=`${icon(on?'pause-fill':'play-fill')}<span>${on?'Pausar cenas':'Reproduzir cenas'}</span>`;
    if(on) state.slideshow=setInterval(() => {
      if(document.hidden || state.sheet || state.app!=='camera' || state.capturing) return;
      const next=(cameraOrder.indexOf(state.sceneId)+1)%cameraOrder.length;
      setScene(cameraOrder[next],false);
    },12000);
  }
  function cancelCapture() {state.captureToken++;state.capturing=false;$('countdown').hidden=true;$('shutter').disabled=false;}
  function showApp(app) {
    cancelCapture();closeSheet();stopRecording();state.app=app;state.selectedPhoto=null;
    $('photo-detail').hidden=true;$('phone-screen').classList.remove('photo-screen');$('camera-app').hidden=app!=='camera';$('gallery-app').hidden=app!=='gallery';
    $('phone-screen').classList.toggle('gallery-screen',app==='gallery');
    $('show-camera').classList.toggle('selected',app==='camera');$('show-gallery').classList.toggle('selected',app==='gallery');
    $('show-camera').setAttribute('aria-pressed',String(app==='camera'));$('show-gallery').setAttribute('aria-pressed',String(app==='gallery'));
    $('demo-controls').hidden=app!=='camera';$('gallery-guide').hidden=app!=='gallery';
    $('interaction-hint').innerHTML=`${icon('hand-index')} ${app==='camera'?'Toque na sugestão do Lens dentro do celular.':'Pesquise uma lembrança ou toque em uma foto.'}`;
    if(app==='gallery') {setAutoplay(false);renderGallery();}
    announce(app==='camera'?'Câmera aberta.':'Galeria inteligente aberta.');
  }
  function stopRecording() {
    clearInterval(state.recordingTimer);state.recordingTimer=null;state.recording=false;state.elapsed=0;
    $('shutter').classList.remove('recording');$('camera-footnote').textContent='Cenas de demonstração';
  }
  function setMode(mode) {
    if(mode==='more') {
      openSheet('more',null,`${sheetHeader('Mais possibilidades','Escolha uma demonstração')}<div class="sheet-body"><p>A câmera segue familiar. O Lens acompanha sua curiosidade.</p><div class="more-options">${cameraOrder.map((id) => `<button data-sheet-scene="${id}">${icon(scenes[id].type==='math'?'calculator':scenes[id].type==='translation'?'translate':'compass')}<span>${escapeHTML(scenes[id].title)}</span>${icon('chevron-right')}</button>`).join('')}</div></div>`);
      return;
    }
    stopRecording();state.mode=mode;
    selectButtons('[data-mode]',mode,'mode');$('shutter').classList.toggle('video-mode',mode==='video');
    $('shutter').setAttribute('aria-label',mode==='video'?'Iniciar sequência de demonstração':'Tirar foto');
    $('camera-footnote').textContent=mode==='video'?'Sequência simulada · sem gravação real':mode==='portrait'?'Retrato · prévia de demonstração':'Cenas de demonstração';
    applyImageAppearance();
  }
  async function capture() {
    if(state.capturing) return;
    if(state.mode==='video') {
      if(state.recording) {stopRecording();setAutoplay(false);toast('Sequência de demonstração pausada.');$('shutter').setAttribute('aria-label','Iniciar sequência de demonstração');return;}
      state.recording=true;$('shutter').classList.add('recording');$('shutter').setAttribute('aria-label','Parar sequência de demonstração');setAutoplay(true);
      $('camera-footnote').textContent='00:00 · sequência simulada';
      state.recordingTimer=setInterval(() => {state.elapsed++;$('camera-footnote').textContent=`${String(Math.floor(state.elapsed/60)).padStart(2,'0')}:${String(state.elapsed%60).padStart(2,'0')} · sequência simulada`;},1000);
      toast('Sequência simulada. Nenhum vídeo é gravado.');return;
    }
    state.capturing=true;$('shutter').disabled=true;const token=++state.captureToken;
    for(let remaining=state.timer;remaining>0;remaining--) {
      if(token!==state.captureToken) return;
      $('countdown').hidden=false;$('countdown').textContent=String(remaining);
      await new Promise((resolve) => setTimeout(resolve,1000));
    }
    if(token!==state.captureToken) return;
    $('countdown').hidden=true;
    const photo={id:`capture-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,sceneId:state.sceneId,date:new Date().toISOString(),captured:true,enhanced:state.enhancedCamera,zoom:state.zoom};
    if(state.captures.length>=50) {cancelCapture();toast('Limite de 50 capturas nesta demonstração. As fotos existentes foram preservadas.');return;}
    state.captures.unshift(photo);
    $('gallery-thumbnail').querySelector('img').src=photoImage(photo);
    if(!reducedMotion) {$('camera-flash').classList.add('flash');setTimeout(() => $('camera-flash').classList.remove('flash'),220);}
    cancelCapture();if(persist()) toast('Foto de demonstração salva na galeria.');
  }

  const searchFamilies = [
    ['gato','gatos','gatinho','gatinhos','gatinha','gatinhas','cat','cats'],
    ['animal','animais','bicho','bichos'], ['pet','pets','doméstico','domestico','estimação','estimacao'],
    ['praia','praias','mar','oceano','litoral','beach'], ['safari','safári','savana','africa','africana'],
    ['leao','leão','leões','leoes','lion'], ['elefante','elefantes','elephant'], ['girafa','girafas','giraffe'],
    ['viagem','viagens','ferias','férias','turismo'], ['comida','comidas','alimento','alimentos','jantar','almoco','almoço'],
    ['matematica','matemática','conta','contas','equacao','equação','estudo','estudos'],
    ['traducao','tradução','ingles','inglês','texto','textos','placa'], ['cidade','cidades','urbano','urbana'],
    ['montanha','montanhas','alpes'], ['favorita','favoritas','favorito','favoritos'], ['foto','fotos','imagem','imagens']
  ].map((family) => family.map(normalize));
  function matchesSearch(photo, query) {
    const s=photoScene(photo);const words=normalize(query).split(/\s+/).filter(Boolean);
    const stopWords=new Set(['de','do','da','dos','das','em','no','na','nos','nas','com','um','uma','a','o','as','os','minhas','meus','meu','minha','fotos','foto','imagens','imagem']);
    const meaningful=words.filter((word) => !stopWords.has(word));
    if(!meaningful.length) return true;
    const content=normalize([s.title,s.scientific,s.location,...s.tags,photo.title || '',photoCaption(photo),formattedDate(photo.date)].join(' '));
    return meaningful.every((word) => {
      if(['favorita','favoritas','favorito','favoritos'].includes(word)) return state.favorites.has(photo.id);
      if(['hoje','recentes','recente'].includes(word)) return new Date(photo.date).toDateString()===new Date().toDateString();
      const family=searchFamilies.find((group) => group.includes(word));
      return (family || [word]).some((term) => content.includes(term));
    });
  }
  function filteredPhotos() {
    return photos().filter((p) => (state.filter==='all' || (state.filter==='favorites'?state.favorites.has(p.id):photoScene(p).category===state.filter)) && matchesSearch(p,state.query));
  }
  function renderGallery() {
    selectButtons('[data-filter]',state.filter,'filter');
    const results=filteredPhotos();$('gallery-count').textContent=`${results.length} ${results.length===1?'foto':'fotos'}`;
    $('gallery-group-title').textContent=state.query?'Resultados':state.filter==='favorites'?'Favoritas':'Suas lembranças';
    $('search-explanation').hidden=!state.query;
    $('search-explanation').textContent=state.query?'Busca por significado · exemplos preparados':'';
    $('photo-grid').innerHTML=results.map((p) => `<button class="photo-tile" data-photo="${p.id}" aria-label="Abrir ${escapeHTML(p.title || photoScene(p).title)}, ${escapeHTML(formattedDate(p.date))}"><img src="${photoImage(p)}" alt="${escapeHTML(p.title || photoScene(p).title)}" loading="lazy" width="200" height="200" style="object-position:${photoScene(p).position};${photoEnhanced(p)?'filter:brightness(1.08) contrast(1.08) saturate(1.18);':''}">${state.favorites.has(p.id)?`<span class="tile-favorite">${icon('heart-fill')}</span>`:''}${p.captured?`<span class="tile-captured">${icon('camera-fill')}</span>`:''}</button>`).join('');
    $('gallery-empty').hidden=results.length>0;
    $('gallery-photos').classList.toggle('selected',state.filter!=='favorites');$('gallery-favorites').classList.toggle('selected',state.filter==='favorites');
    announce(`${results.length} ${results.length===1?'foto encontrada':'fotos encontradas'}${state.query?` para ${state.query}`:''}.`);
  }
  function setSearch(value) {state.filter='all';state.query=String(value).slice(0,160);$('gallery-search').value=state.query;renderGallery();}
  function openPhoto(id) {
    const p=photos().find((photo) => photo.id===id);if(!p) return;
    closeSheet();state.selectedPhoto=p;$('gallery-app').hidden=true;$('photo-detail').hidden=false;$('phone-screen').classList.add('photo-screen');
    const title=p.title || photoScene(p).title;
    $('photo-detail').innerHTML=`<header class="photo-detail-header"><button id="detail-back" aria-label="Voltar para a galeria">${icon('chevron-left')}</button><div><strong>${escapeHTML(formattedDate(p.date))}</strong><small>${escapeHTML(new Date(p.date).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}))} · ${p.captured?'Captura da demonstração':'Foto de exemplo'}</small></div><button id="detail-favorite" aria-label="${state.favorites.has(p.id)?'Remover dos favoritos':'Adicionar aos favoritos'}" aria-pressed="${state.favorites.has(p.id)}">${icon(state.favorites.has(p.id)?'heart-fill':'heart')}</button></header><div class="detail-image-wrap"><img id="detail-image" src="${photoImage(p)}" alt="${escapeHTML(title)}" style="object-position:${photoScene(p).position};${photoEnhanced(p)?'filter:brightness(1.08) contrast(1.08) saturate(1.18);':''}"><button class="detail-lens-pill" id="detail-lens">${icon('stars')}<span>Descobrir com Lens</span>${icon('chevron-right')}</button></div><div class="detail-caption"><span>${icon('stars')} LEGENDA SUGERIDA</span><p id="detail-caption-text">${escapeHTML(photoCaption(p))}</p></div><div class="detail-actions"><button id="detail-info">${icon('info-circle')}<span>Informações</span></button><button id="detail-enhance">${icon('magic')}<span>Melhorar</span></button><button id="detail-caption-edit">${icon('pencil-square')}<span>Legenda</span></button></div>`;
    $('detail-back').onclick=closePhoto;$('detail-favorite').onclick=() => toggleFavorite(p);
    $('detail-lens').onclick=() => openRecognition(p);$('detail-info').onclick=() => openMetadata(p);
    $('detail-enhance').onclick=() => openEnhancement(p);$('detail-caption-edit').onclick=() => openCaption(p);
    $('detail-back').focus({preventScroll:true});
  }
  function closePhoto() {closeSheet();state.selectedPhoto=null;$('photo-detail').hidden=true;$('gallery-app').hidden=false;$('phone-screen').classList.remove('photo-screen');renderGallery();}
  function toggleFavorite(photo) {
    if(state.favorites.has(photo.id)) state.favorites.delete(photo.id);else state.favorites.add(photo.id);
    const on=state.favorites.has(photo.id);$('detail-favorite').innerHTML=icon(on?'heart-fill':'heart');$('detail-favorite').setAttribute('aria-pressed',String(on));$('detail-favorite').setAttribute('aria-label',on?'Remover dos favoritos':'Adicionar aos favoritos');persist();toast(on?'Adicionada às favoritas.':'Removida das favoritas.');
  }

  function sheetHeader(title, subtitle='JOVI LENS') {
    return `<div class="sheet-handle" aria-hidden="true"></div><header class="sheet-header"><div><span>${icon('stars')} ${escapeHTML(subtitle)}</span><h2 id="sheet-title">${escapeHTML(title)}</h2></div><button class="sheet-close" data-close-sheet aria-label="Fechar painel">${icon('x-lg')}</button></header>`;
  }
  function openSheet(type, photo, content) {
    const replacing=!$('lens-sheet').hidden;
    if(!replacing) state.sheetFocus=document.activeElement;
    state.sheet=type;state.sheetPhoto=photo || null;
    $('sheet-backdrop').hidden=false;$('lens-sheet').innerHTML=content;$('lens-sheet').hidden=false;
    $('lens-sheet').querySelector('[data-close-sheet]')?.focus({preventScroll:true});
    $('lens-sheet').scrollTop=0;
  }
  function closeSheet() {
    if(!state.sheet) return;
    state.sheet=null;state.sheetPhoto=null;$('lens-sheet').hidden=true;$('sheet-backdrop').hidden=true;
    if(state.sheetFocus?.isConnected) state.sheetFocus.focus({preventScroll:true});state.sheetFocus=null;
  }
  function openRecognition(photo=null) {
    const s=photo?photoScene(photo):scene();
    let body='';
    if(s.type==='translation') {
      body=`<div class="translation-block"><span>ORIGINAL · INGLÊS</span><p>${escapeHTML(s.original).replace(/\n/g,'<br>')}</p></div><div class="translation-block translated"><span>${icon('translate')} PORTUGUÊS</span><p>${escapeHTML(s.translated).replace(/\n/g,'<br>')}</p></div><p class="sheet-explanation">Tradução preparada para esta cena. Em um produto real, o texto seria reconhecido e traduzido.</p><button class="sheet-primary" data-copy-translation>${icon('copy')} Copiar tradução</button>`;
    } else if(s.type==='math') {
      body=`<div class="equation-display">x² − 5x + 6 = 0</div><p class="sheet-explanation">Do enunciado ao entendimento.</p><ol class="math-steps"><li><span>1</span><div><strong>Encontre dois números</strong><p>A soma deve ser −5 e o produto, 6:<br>−2 e −3.</p></div></li><li><span>2</span><div><strong>Fatore a expressão</strong><p>(x − 2)(x − 3) = 0</p></div></li><li><span>3</span><div><strong>Iguale cada fator a zero</strong><p>x − 2 = 0 ou x − 3 = 0</p></div></li></ol><div class="math-answer"><span>RESULTADO</span><strong>x = 2 ou x = 3</strong>${icon('check-circle')}</div><p class="sheet-explanation">Verificação: 4 − 10 + 6 = 0 e<br>9 − 15 + 6 = 0.</p>`;
    } else {
      body=`<span class="scientific-name">${escapeHTML(s.scientific)}</span><p class="recognition-description">${escapeHTML(s.description)}</p><div class="fact-list">${s.facts.map(([label,value]) => `<div><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></div>`).join('')}</div><div class="lens-note">${icon('info-circle')}<p>${escapeHTML(s.note || '')}</p></div><button class="sheet-primary" data-enhance-current>${icon('magic')} Experimentar melhoria visual</button>`;
    }
    openSheet('recognition',photo,`${sheetHeader(s.type==='translation'?'Tradução na sua câmera':s.type==='math'?'Vamos resolver juntos':s.title)}<div class="sheet-body">${body}<p class="simulation-label">Resposta de exemplo · IA simulada</p></div>`);
  }
  function openMetadata(photo) {
    const s=photoScene(photo);const captured=photo.captured;
    openSheet('metadata',photo,`${sheetHeader('A história desta foto','GALERIA INTELIGENTE')}<div class="sheet-body"><div class="metadata-row">${icon('calendar3')}<div><span>Data e hora</span><strong>${escapeHTML(formattedDate(photo.date))}</strong><p>${escapeHTML(new Date(photo.date).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}))}${captured?' · captura no protótipo':' · exemplo simulado'}</p></div></div><div class="metadata-row">${icon('geo-alt')}<div><span>Local</span><strong>${escapeHTML(captured?'Sem localização registrada':s.location)}</strong><p>${captured?'Não solicitamos acesso à localização.':'Local de exemplo, não extraído da foto.'}</p></div></div><div class="metadata-row">${icon('view-list')}<div><span>O que aparece</span><strong>${escapeHTML(photo.title || s.title)}</strong><p>${escapeHTML(s.tags.slice(0,4).join(' · '))}</p></div></div><div class="metadata-caption"><span>${icon('stars')} LEGENDA</span><p>${escapeHTML(photoCaption(photo))}</p><button data-edit-caption>${icon('pencil')} Editar legenda</button></div><p class="simulation-label">Conteúdo e contexto preparados para a demonstração.</p></div>`);
  }
  function openCaption(photo) {
    openSheet('caption',photo,`${sheetHeader('Um toque seu','LEGENDA DA FOTO')}<form class="sheet-body" id="caption-form"><label for="caption-input" class="caption-label">Como você quer lembrar deste momento?</label><textarea id="caption-input" rows="4" maxlength="200">${escapeHTML(photoCaption(photo))}</textarea><div class="caption-count"><span>Salva somente neste navegador</span><span id="caption-count">${photoCaption(photo).length}/200</span></div><button type="button" class="caption-generate" data-generate-caption>${icon('stars')} Usar sugestão do Lens</button><button class="sheet-primary" type="submit">${icon('check2')} Salvar legenda</button><p class="simulation-label">A sugestão é um texto preparado, não gerado por IA.</p></form>`);
    $('caption-input').addEventListener('input',() => {$('caption-count').textContent=`${$('caption-input').value.length}/200`;});
    $('caption-form').addEventListener('submit',(event) => {
      event.preventDefault();state.captions[photo.id]=$('caption-input').value.trim().slice(0,200);
      if($('detail-caption-text')) $('detail-caption-text').textContent=photoCaption(photo);
      const stored=persist();closeSheet();if(stored) toast('Legenda salva. Sua lembrança, do seu jeito.');
    });
  }
  function openEnhancement(photo=null) {
    const s=photo?photoScene(photo):scene();const source=photo?photoImage(photo):imagePath(s.image);
    openSheet('enhancement',photo,`${sheetHeader('Um pouco mais de brilho','MELHORIA VISUAL')}<div class="sheet-body"><div class="enhancement-preview"><img id="enhancement-image" src="${source}" alt="Prévia de melhoria de ${escapeHTML(s.title)}" style="object-position:${s.position}"><span id="enhancement-label">Depois</span></div><div class="enhancement-switch" role="group" aria-label="Comparar melhoria"><button data-preview="before" aria-pressed="false">Antes</button><button data-preview="after" class="selected" aria-pressed="true">Depois</button></div><p class="sheet-explanation">Uma prévia de cor, luz e contraste. Aqui, o efeito usa ajustes visuais simples — não uma IA real.</p><button class="sheet-primary" data-apply-enhancement>${icon('check2')} Aplicar à ${photo?'foto':'cena'}</button><p class="simulation-label">Demonstração de melhoria · arquivo original preservado</p></div>`);
    $('enhancement-image').style.filter='brightness(1.08) contrast(1.08) saturate(1.18)';
  }
  function openSettings() {
    openSheet('settings',null,`${sheetHeader('Sua câmera, seu jeito','CONFIGURAÇÕES')}<div class="sheet-body"><div class="setting-row"><div><strong>Jovi Lens</strong><p>Sugestões discretas no visor</p></div><button role="switch" class="setting-switch ${state.lensEnabled?'on':''}" id="setting-lens" aria-checked="${state.lensEnabled}" aria-label="Jovi Lens"><span></span></button></div><div class="setting-row"><div><strong>Grade de composição</strong><p>Ajuda a enquadrar a cena</p></div><button role="switch" class="setting-switch ${state.grid?'on':''}" id="setting-grid" aria-checked="${state.grid}" aria-label="Grade de composição"><span></span></button></div><div class="settings-info">${icon('shield-check')}<p>Este protótipo usa imagens prontas. Não acessa sua câmera, microfone ou localização.</p></div><p class="simulation-label">Interface inspirada na câmera nativa do JOVI V70. Não é um aplicativo oficial.</p></div>`);
  }
  function toggleLens() {state.lensEnabled=!state.lensEnabled;updateLens();persist();toast(state.lensEnabled?'Lens ativado. Toque na sugestão para descobrir.':'Lens desativado. Sua câmera continua livre.');}

  function bringDeviceIntoView() {
    if(window.matchMedia('(max-width:991px)').matches) document.querySelector('.device-column').scrollIntoView({behavior:reducedMotion?'instant':'smooth',block:'start'});
  }
  $('show-camera').onclick=() => {showApp('camera');bringDeviceIntoView();};$('show-gallery').onclick=() => {showApp('gallery');bringDeviceIntoView();};
  $('gallery-thumbnail').onclick=() => {showApp('gallery');setSearch('');};$('back-camera').onclick=() => showApp('camera');
  $$('[data-scene]').forEach((button) => button.onclick=() => {showApp('camera');setScene(button.dataset.scene);bringDeviceIntoView();});
  $('camera-flip').onclick=() => setScene(cameraOrder[(cameraOrder.indexOf(state.sceneId)+1)%cameraOrder.length]);
  $('autoplay-button').onclick=() => {if(state.recording) stopRecording();setAutoplay(!state.autoplay);};
  $('lens-toggle').onclick=toggleLens;$('lens-suggestion').onclick=() => openRecognition();$('shutter').onclick=capture;
  $('settings-button').onclick=openSettings;
  $$('[data-zoom]').forEach((button) => button.onclick=() => {state.zoom=Number(button.dataset.zoom);selectButtons('[data-zoom]',button.dataset.zoom,'zoom');applyImageAppearance();});
  $$('[data-mode]').forEach((button) => button.onclick=() => setMode(button.dataset.mode));
  $('flash-toggle').onclick=() => {state.flash=!state.flash;$('flash-toggle').setAttribute('aria-pressed',String(state.flash));$('flash-toggle').setAttribute('aria-label',`Flash ${state.flash?'ativado':'desligado'}`);$('flash-toggle').innerHTML=icon(state.flash?'lightning-fill':'lightning');toast(`Flash ${state.flash?'ativado':'desligado'} · configuração simulada.`);};
  $('hdr-toggle').onclick=() => {state.hdr=!state.hdr;$('hdr-toggle').setAttribute('aria-pressed',String(state.hdr));$('hdr-toggle').innerHTML=`HDR<span>${state.hdr?' A':' OFF'}</span>`;$('hdr-toggle').setAttribute('aria-label',state.hdr?'HDR automático':'HDR desligado');toast(`HDR ${state.hdr?'automático':'desligado'} · configuração simulada.`);};
  $('aspect-toggle').onclick=() => {state.aspect=state.aspect==='4:3'?'16:9':'4:3';$('aspect-toggle').textContent=state.aspect;$('aspect-toggle').setAttribute('aria-label',`Proporção ${state.aspect}`);applyImageAppearance();toast(`Enquadramento ${state.aspect} · prévia.`);};
  $('timer-toggle').onclick=() => {state.timer=state.timer===0?3:state.timer===3?5:0;$('timer-toggle').innerHTML=state.timer?`<span class="timer-label">${state.timer}s</span>`:icon('stopwatch');$('timer-toggle').setAttribute('aria-label',state.timer?`Temporizador de ${state.timer} segundos`:'Temporizador desligado');toast(state.timer?`A próxima foto será capturada em ${state.timer} segundos.`:'Temporizador desligado.');};
  $('viewfinder').addEventListener('click',(event) => {if(event.target!==$('scene-image')) return;$('viewfinder').classList.remove('focusing');void $('viewfinder').offsetWidth;$('viewfinder').classList.add('focusing');});
  $('gallery-search').addEventListener('input',(event) => {state.query=event.target.value.slice(0,160);renderGallery();});
  $('clear-search').onclick=() => setSearch('');
  $$('[data-filter]').forEach((button) => button.onclick=() => {state.filter=button.dataset.filter;renderGallery();});
  $('gallery-photos').onclick=() => {state.filter='all';renderGallery();};$('gallery-favorites').onclick=() => {state.filter='favorites';renderGallery();};
  $('gallery-options').onclick=() => openSheet('search-tips',null,`${sheetHeader('Encontre pelo significado','BUSCA INTELIGENTE')}<div class="sheet-body"><p>Experimente buscar por “gatos”, “fotos de praia”, “safári”, “comida” ou “montanhas”.</p><p>A busca associa sinônimos e as etiquetas preparadas das fotos, além de considerar suas legendas.</p><p class="simulation-label">Simulação local por palavras-chave e associações. Não utiliza embeddings ou IA real.</p></div>`);
  $('photo-grid').addEventListener('click',(event) => {const button=event.target.closest('[data-photo]');if(button) openPhoto(button.dataset.photo);});
  $$('[data-search]').forEach((button) => button.onclick=() => {showApp('gallery');setSearch(button.dataset.search);bringDeviceIntoView();});
  $$('[data-feature]').forEach((button) => button.onclick=() => {if(button.dataset.feature==='gallery') showApp('gallery');else {showApp('camera');setScene(button.dataset.feature);} $('experiencia').scrollIntoView({behavior:reducedMotion?'instant':'smooth'});});
  $('sheet-backdrop').onclick=closeSheet;
  $('lens-sheet').addEventListener('click',async (event) => {
    const button=event.target.closest('button');if(!button) return;
    if(button.hasAttribute('data-close-sheet')) closeSheet();
    else if(button.dataset.sheetScene) {const id=button.dataset.sheetScene;closeSheet();setScene(id);}
    else if(button.hasAttribute('data-enhance-current')) openEnhancement(state.sheetPhoto);
    else if(button.hasAttribute('data-edit-caption')) openCaption(state.sheetPhoto);
    else if(button.hasAttribute('data-generate-caption')) {$('caption-input').value=photoScene(state.sheetPhoto).caption;$('caption-count').textContent=`${$('caption-input').value.length}/200`;toast('Sugestão de exemplo adicionada. Toque em salvar.');}
    else if(button.hasAttribute('data-copy-translation')) {
      try {await navigator.clipboard.writeText(scenes.translation.translated);toast('Tradução copiada.');}
      catch {toast('Não foi possível copiar. Você pode selecionar o texto acima.');}
    }
    else if(button.dataset.preview) {
      const after=button.dataset.preview==='after';$('enhancement-image').style.filter=after?'brightness(1.08) contrast(1.08) saturate(1.18)':'none';$('enhancement-label').textContent=after?'Depois':'Antes';selectButtons('[data-preview]',button.dataset.preview,'preview');
    }
    else if(button.hasAttribute('data-apply-enhancement')) {
      const p=state.sheetPhoto;
      if(p) {state.enhancements.add(p.id);$('detail-image').style.filter='brightness(1.08) contrast(1.08) saturate(1.18)';persist();}
      else {state.enhancedCamera=true;applyImageAppearance();}
      closeSheet();toast('Melhoria visual aplicada. Original preservado.');
    }
    else if(button.id==='setting-lens') {toggleLens();button.classList.toggle('on',state.lensEnabled);button.setAttribute('aria-checked',String(state.lensEnabled));}
    else if(button.id==='setting-grid') {state.grid=!state.grid;$('camera-grid').hidden=!state.grid;button.classList.toggle('on',state.grid);button.setAttribute('aria-checked',String(state.grid));persist();}
  });
  document.addEventListener('keydown',(event) => {
    if(event.key==='Escape') {if(state.sheet) closeSheet();else if(state.selectedPhoto) closePhoto();return;}
    if(event.key==='Tab' && state.sheet) {
      const focusable=[...$('lens-sheet').querySelectorAll('button,input,textarea,a,[tabindex="0"]')].filter((element) => !element.disabled && !element.hidden);
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey && (document.activeElement===first || !$('lens-sheet').contains(document.activeElement))) {event.preventDefault();last?.focus();}
      else if(!event.shiftKey && (document.activeElement===last || !$('lens-sheet').contains(document.activeElement))) {event.preventDefault();first?.focus();}
    }
  });
  $('mobile-menu').onclick=() => {const open=$('mobile-menu').getAttribute('aria-expanded')!=='true';$('mobile-menu').setAttribute('aria-expanded',String(open));$('mobile-menu').setAttribute('aria-label',open?'Fechar navegação':'Abrir navegação');document.querySelector('.header-inner nav').classList.toggle('open',open);};
  $$('.header-inner nav a').forEach((link) => link.addEventListener('click',() => {document.querySelector('.header-inner nav').classList.remove('open');$('mobile-menu').setAttribute('aria-expanded','false');}));
  const sectionObserver = new IntersectionObserver((entries) => {entries.forEach((entry) => {if(!entry.isIntersecting) return;$$('.header-inner .nav-link').forEach((link) => link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`));});},{rootMargin:'-20% 0px -60% 0px'});
  ['experiencia','possibilidades','projeto'].forEach((id) => sectionObserver.observe($(id)));
  document.addEventListener('visibilitychange',() => {if(document.hidden && state.recording) {stopRecording();setAutoplay(false);}});
  $('camera-grid').hidden=!state.grid;setScene('lion',false);renderGallery();
  if(state.captures[0]) $('gallery-thumbnail').querySelector('img').src=photoImage(state.captures[0]);
  if(!reducedMotion) setAutoplay(true);

  // Progressive enhancement: identical visible actions, no remote data or API.
  if(navigator.modelContext?.registerTool || document.modelContext?.registerTool) {
    const context=document.modelContext || navigator.modelContext;
    const lifetime=new AbortController();
    const registrations=[
      {name:'jovi_search_demo_gallery',title:'Buscar fotos da demonstração',description:'Abre a galeria local e busca as fotos de exemplo pelo conteúdo e pela legenda. Não analisa imagens com IA real.',inputSchema:{type:'object',properties:{query:{type:'string',maxLength:160}},required:['query'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:true},execute(input){if(!input || typeof input.query!=='string' || input.query.length>160 || Object.keys(input).some((key) => key!=='query')) throw new Error('Informe uma busca de até 160 caracteres.');showApp('gallery');setSearch(input.query);return {simulated:true,count:filteredPhotos().length,photos:filteredPhotos().map((p) => ({id:p.id,title:p.title || photoScene(p).title}))};}},
      {name:'jovi_open_demo_camera_scene',title:'Abrir cena da câmera',description:'Abre uma cena preparada na câmera do protótipo. Não acessa a câmera física e não captura uma foto.',inputSchema:{type:'object',properties:{scene:{type:'string',enum:cameraOrder}},required:['scene'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute(input){if(!input || !cameraOrder.includes(input.scene) || Object.keys(input).some((key) => key!=='scene')) throw new Error('Escolha uma cena de demonstração válida.');showApp('camera');setScene(input.scene);return {simulated:true,scene:state.sceneId,title:scene().title};}}
    ];
    for(const tool of registrations) {try {Promise.resolve(context.registerTool(tool,{signal:lifetime.signal})).catch(() => {});}catch { /* Browser without the experimental standard: normal UI stays functional. */ }}
    window.addEventListener('pagehide',() => lifetime.abort(),{once:true});
  }
})();
