// The Turbo Tune | 140 BPM, two bars, D minor pentatonic
const fleet=['RX-7','Supra','R34','S2000'], roles=['BASS','LEAD','ARP','REESE'];
const ink=['#ff2431','#ff790c','#f1f4ff','#ff3997'];
const halo01=['#ec1123','#ff7000','#164dff','#ff2484'];
let bpmRL=140,tickSec=15/bpmRL,lap=32*tickSec; const tracks=[null,null,null,null];
let ac,bus,noiseBuf,motors,loopStart=0,nextTick=0,selected=1,ride,hover,paused=false,road,ctx,pad;
const clamp01=n=>Math.min(1,Math.max(0,n));
// Eurostile BQ Regular, subset for the instrument controls.
function loadDeckFont(){
 const source = 'url("data:font/woff;base64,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") format("woff")';
 const face = new FontFace('Deck Eurostile',source);
 document.fonts.add(face);
 face.load().catch(error=>console.warn('Eurostile unavailable',error));
}
// Keep the brand, car names and voice names in the original display face.
const zhFontStack='"Microsoft JhengHei","Microsoft JhengHei UI","PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
let zhUI=false;
const zhLabels={
 'DRAG TO PLAY':'按住鼠标左键，拖动画线','RELEASE TO LOOP    /    1–4 SELECT CAR':'松开后，赛车会沿着轨迹循环演奏',
 'PAUSED':'已暂停','SPACE   /   RESUME':'按空格键继续播放','VOLUME':'音量',
 'GESTURE':'手势模式','CAM OFF':'关闭摄像头','ERASE':'擦除','MIXER':'混音台','● REC':'● 录制','■ STOP':'■ 停止','CLEAR':'清空',
 'READY':'就绪','Saving…':'保存中…',
 'GESTURE   /   DRIVING GUIDE':'手势模式操作指南','SELECT CAR':'选择赛车','DRAW PATH':'绘制轨迹',
 'LEFT HAND  /  1–4 FINGERS':'左手伸出 1–4 根手指','RIGHT HAND  /  PINCH + MOVE':'右手拇指和食指捏合后移动',
 'RELEASE TO LOOP':'松开手指，循环演奏','HOLD FOR 0.4 S':'保持 0.4 秒','LEFT SELECTS  /  RIGHT DRAWS':'左手选车，右手画线','SKIP':'跳过',
 'Previous car':'上一辆赛车','Next car':'下一辆赛车','Play / pause · Space':'播放或暂停 · 空格键',
 'Channel mixer · M':'混音台 · M','Record MP4':'录制 MP4','Clear all four loops':'清空全部轨迹','Double speed · N':'NOS · N',
 'Volume · drag up or scroll':'拖动或滚动鼠标滚轮调节音量','Tempo · groove · key · guitar · T':'速度、节奏、调性与音色 · T',
 'Hand tracking · G':'切换鼠标与手势模式 · G','Erase selected loop · Delete':'擦除当前赛车轨迹 · Delete',
 'Replay gesture tutorial':'重看手势教程','Skip tutorial · Esc':'跳过教程 · Esc',
 'Camera blocked · allow camera in Chrome and macOS settings':'请在浏览器和系统设置中允许访问摄像头',
 'Camera not found · connect a camera':'未找到摄像头，请连接摄像头','Camera busy or unavailable · close other camera apps and retry':'摄像头不可用，请关闭占用摄像头的应用后重试',
 'Camera format unsupported · select another camera':'摄像头格式不支持，请更换摄像头','Camera disconnected':'摄像头已断开',
 'Camera needs HTTPS or localhost':'请通过 HTTPS 或本机地址打开页面','Camera disabled in this embed · open the sketch directly':'请直接打开网页以使用摄像头',
 'Waiting for camera access…':'请允许使用摄像头…','Loading hand tracking…':'正在加载手势识别…','Loading CPU hand tracking…':'正在加载备用手势识别…',
 'Starting hand tracking…':'正在启动手势识别…','Hand model could not load · check network and retry GESTURE':'手势识别加载失败，请检查网络后重试',
 'CPU tracking stopped · retry GESTURE':'手势识别已停止，请重新进入手势模式','Gesture input stopped · retry GESTURE':'手势输入已停止，请重新进入手势模式',
 'Groove':'节奏','Lead':'主音','Root':'根音','Scale':'音阶','Camera opacity':'摄像头画面不透明度','Tempo':'速度',
 'Auto · per stroke':'每次画线自动切换','Set Drift tempo · 125 BPM':'设置漂移速度 · 125 BPM','Done':'完成',
 'Drums':'鼓组','Engine':'引擎','Gear Shift':'换挡','Drift':'漂移','Synth':'合成器','ON':'开','OFF':'关','SOLO':'独奏','ALL ON':'全部开启','ALL OFF':'全部关闭','DONE':'完成',
 'Minor pentatonic':'小调五声音阶','Major pentatonic':'大调五声音阶','Natural minor':'自然小调','Major':'大调','Harmonic minor':'和声小调',
 'Dorian':'多利亚','Phrygian':'弗里几亚','Phrygian dominant':'弗里几亚属音阶','Lydian':'利底亚','Mixolydian':'混合利底亚',
 'Minor blues':'小调布鲁斯','Hirajoshi':'平调子','Whole tone':'全音音阶',
 'Preparing MP4…':'正在准备录制…','Recording · 1080p MP4':'录制中 · 1080p MP4','Finishing MP4…':'正在生成 MP4…','MP4 ready':'MP4 已就绪',
 'MP4 recording requires WebCodecs. Try Chrome.':'录制需要支持 WebCodecs 的浏览器，请尝试 Chrome。',
 'Recording canceled. Resume and try again.':'录制已取消，请恢复播放后重试。','Could not start recording.':'无法开始录制。','Save MP4':'保存 MP4'
};
function deckText(value){
 if(!zhUI||typeof value!=='string')return value;
 if(value.startsWith('Camera failed to start'))return '摄像头启动失败';
 if(value.startsWith('■ Stop '))return value.replace('Stop','停止');
 if(value.startsWith('Recording failed'))return '录制失败，请重试';
 return zhLabels[value]??value;
}
function languageKey(x,y,h){
 key01('language',zhUI?'EN':'中文',x,y,Math.max(42,h*1.9),h,false,zhUI?'English · L':'切换到中文 · L');
}
function installLanguage(){
 const englishLabel=pad.getAttribute('aria-label');
 const texts=[];
 for(const el of document.querySelectorAll('#rl label,#rl option,#rl button,#mixRL b,#mixRL button,#recordRL a')){
  for(const node of el.childNodes)if(node.nodeType===3&&zhLabels[node.data])texts.push([node,node.data]);
 }
 function apply(){
  const lang=zhUI?'zh-CN':'en';
  document.documentElement.lang=lang;
  pad.setAttribute('aria-label',zhUI?'The Turbo Tune。拖动画线，松开循环演奏。数字键 1 至 4 选车，空格暂停，G 切换手势，M 混音，T 调音，N NOS，L 切换语言。':englishLabel+' L switches language.');
  for(const [node,en] of texts)node.data=deckText(en);
  for(const ch of stripsRL){
   ch.toggle.textContent=deckText(ch.toggle.getAttribute('aria-pressed')==='true'?'ON':'OFF');
   ch.toggle.setAttribute('aria-label',deckText(ch.name));
   ch.solo.setAttribute('aria-label',zhUI?deckText(ch.name)+'独奏':'Solo '+ch.name);
  }
  pad.title='';
 }
 let saved;
 try{saved=localStorage.getItem('turboTune.language')}catch{}
 zhUI=saved?saved==='zh':/^zh/i.test(navigator.language);
 apply();
 toggleDeckLanguage=()=>{
  zhUI=!zhUI;apply();
  try{localStorage.setItem('turboTune.language',zhUI?'zh':'en')}catch{}
 };
}
let toggleDeckLanguage;

// Layout, pointer events and landmarks stay in CSS pixels. Cap the backing
// store to keep two full-size buffers affordable on large displays.
let deckDpr=1;
function syncDeckDensity(){
 const pixels=windowWidth*windowHeight;
 deckDpr=Math.max(1,Math.min(window.devicePixelRatio||1,3,Math.sqrt(5600000/Math.max(1,pixels))));
 if(pixelDensity()!==deckDpr)pixelDensity(deckDpr);
}
function setup(){
 loadDeckFont();
 document.title='The Turbo Tune';
 loadTurboTitle();
 samplesGT();
 loadGT();
 document.body.style='margin:0;overflow:hidden;background:#101010';
 pad=createCanvas(windowWidth,windowHeight).elt;syncDeckDensity();ctx=drawingContext;
 // Keep p5's inline CSS width and height. Retina backing pixels are larger.
 Object.assign(pad.style,{display:'block',touchAction:'none',userSelect:'none'});
 // A touch can activate Web Audio on release, after pointerdown has already run.
 for(const name of ['pointerup','touchend','click']){
  document.addEventListener(name,resumeDeckAudio,{capture:true,passive:true});
 }
 pad.onpointerdown=beginRide;pad.onpointermove=e=>{if(!moveDial(e))steer(e)};pad.onpointerup=e=>{if(dialDrag?.id===e.pointerId)dialDrag=null;else finishRide(e)};
 pad.onpointercancel=e=>{if(dialDrag?.id===e.pointerId)dialDrag=null;if(ride?.id===e.pointerId){stopGT();ride=hover=null}};pad.onpointerleave=()=>{hot='';if(!handUI.session)hover=null};
 document.addEventListener('visibilitychange',()=>{if(document.hidden){endCamera();if(ac&&!paused)toggleRun()}});
 window.addEventListener('keydown',e=>{if(e.repeat||e.metaKey||e.ctrlKey||ride||e.target.closest?.('input,select,button,summary'))return;
 if(/^[1-4]$/.test(e.key))selected=Number(e.key)-1;
 if(e.code==='Space'){e.preventDefault();toggleRun()}
 if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();tracks[selected]=null}
 if(e.code==='KeyL')toggleDeckLanguage();
 if(e.code==='KeyG')changeCamera();
 if(e.code==='KeyM')panel01('mixRL');
 if(e.code==='KeyT')panel01('rl');
 if(e.key==='Escape'){finishGuide(handUI.session);closePanels()}
 });controlsRL();mixerRL();recordControlsRL();installDeck();installLanguage();
}
function windowResized(){
 const s=handUI.session;
 if(s?.pos)clearPenRL(s);
 syncDeckDensity();resizeCanvas(windowWidth,windowHeight,true);makeRoad()
}
function audioBlocked(){
 return ac?.state==='suspended'||ac?.state==='interrupted';
}
function resumeDeckAudio(){
 if(paused||document.hidden||!audioBlocked())return;
 ac.resume().catch(err=>console.warn('Audio resume:',err));
}
function boot(){
 if(ac){resumeDeckAudio();return}
 // Request media playback on iOS when this API is available.
 if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 }
 ac=new AudioContext();resumeDeckAudio();bus=ac.createDynamicsCompressor();bus.threshold.value=-13;bus.ratio.value=8;bus.attack.value=.003;master=ac.createGain();master.gain.value=volume01;fft01=ac.createAnalyser();fft01.fftSize=1024;fft01.smoothingTimeConstant=.76;bus.connect(master).connect(fft01).connect(ac.destination);wireRL();
 noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);let data=noiseBuf.getChannelData(0);for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1;
 motors=fleet.map(()=>({last:0,fx:0}));setInterval(sequence,22);
}
function toggleRun(){
 if(!ac)return;
 if(!paused&&audioBlocked()&&!document.hidden){resumeDeckAudio();return}
 paused=!paused;
 if(!paused){resumeDeckAudio();return}
 if(recorderRL)recorderRL.stop().then(()=>{if(paused)ac.suspend()});
 else ac.suspend();
}
function hit(channel,t,f,end,d,level,type='sine',q=1,cut=0){
 let src,env=ac.createGain(),flt=ac.createBiquadFilter();
 if(type==='air'){src=ac.createBufferSource();src.buffer=noiseBuf;flt.type='bandpass';flt.frequency.value=f;flt.frequency.exponentialRampToValueAtTime(end,t+d)}
 else{src=ac.createOscillator();src.type=type;src.frequency.setValueAtTime(f,t);src.frequency.exponentialRampToValueAtTime(end,t+d);flt.frequency.value=cut||5000;if(cut)flt.frequency.exponentialRampToValueAtTime(190,t+d)}
 flt.Q.value=q;env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(level,t+.006);env.gain.exponentialRampToValueAtTime(.0001,t+d);
 src.connect(flt).connect(env).connect(stripsRL[channel].node);src.start(t);src.stop(t+d+.01);
}
function kick(t){hit(0,t,155,39,.29,.58);hit(0,t,1800,230,.045,.16,'air')}
// CC0 by myeclecticself, 2018 Maserati GranTurismo, Freesound #585215.
// https://freesound.org/people/myeclecticself/sounds/585215/
let gtSample=null,gtState='Loading V8',gtLoading=false,gtVoice=null;
async function loadGT(){
 if(gtLoading||gtSample)return;gtLoading=true;gtState='Loading V8';
 for(const quality of ['hq','lq']){
 try{
 const file=await fetch('https://cdn.freesound.org/previews/585/585215_1252192-'+quality+'.mp3',{signal:AbortSignal.timeout(18000)});
 if(!file.ok)continue;
 const decoder=new OfflineAudioContext(1,1,44100);
 const decoded=await decoder.decodeAudioData(await file.arrayBuffer());if(decoded.duration<10)continue;
 gtSample=decoded;gtState='V8 • LIVE ONLY';gtLoading=false;return;
 }catch(err){}
 }
 gtLoading=false;gtState='V8 offline · draw to retry';
}
function stopGT(){
 if(!gtVoice)return;
 const v=gtVoice;gtVoice=null;let now=ac.currentTime;
 v.out.gain.cancelAndHoldAtTime(now);v.out.gain.linearRampToValueAtTime(0,now+.018);
 v.layers.forEach(item=>item.source.stop(now+.024));
}
function startGT(i){
 stopGT();if(!gtSample)return;
 const out=ac.createGain(),stereo=ac.createStereoPanner();out.gain.value=0;
 out.connect(stereo).connect(stripsRL[1].node);
 const layers=[[5.45,7.68],[8.15,9.85]].map(([a,b])=>{
 const source=ac.createBufferSource(),level=ac.createGain();level.gain.value=0;
 const r=gtSample.sampleRate,fade=Math.floor(.075*r),lengthRL=Math.floor((b-a)*r)-fade;
 const loopBuffer=ac.createBuffer(1,lengthRL,r),data=loopBuffer.getChannelData(0),original=gtSample.getChannelData(0),clipStartRL=Math.floor(a*r);
 data.set(original.subarray(clipStartRL+fade,clipStartRL+fade+lengthRL));
 for(let j=0;j<fade;j++){let u=j/fade;data[lengthRL-fade+j]=data[lengthRL-fade+j]*(1-u)+original[clipStartRL+j]*u}
 source.buffer=loopBuffer;source.loop=true;source.connect(level).connect(out);source.start();return {source,level};
 });
 gtVoice={i,layers,out,stereo};out.gain.linearRampToValueAtTime(.69,ac.currentTime+.035);
}
function engine(i,p,live){
 let m=motors[i],t=ac.currentTime;
 if(!live||!p){if(gtVoice?.i===i)stopGT();m.last=0;m.corner=false;return}
 if(!gtVoice&&gtSample)startGT(i);
 if(gtVoice){let v=clamp01(p.v),throttleRL=clamp01((v-.08)*1.36),carPitchRL=[.91,1,.97,1.06][i];
 gtVoice.stereo.pan.setTargetAtTime((p.x-.5)*1.12,t,.055);
 gtVoice.layers.forEach(({source,level},j)=>{
 source.playbackRate.setTargetAtTime(carPitchRL*(j ? .79+v*.31:.94+v*.46),t,.072);
 level.gain.setTargetAtTime(j ? .93*throttleRL:.49*(1-throttleRL),t,.046)});}
 if(p.skid>.16&&!m.corner&&t-lastBell>tickSec*4){lastBell=t;sharpTurnRL(t,p)}
 m.corner=p.skid>(m.corner ? .075:.16);
 if(t>m.fx&&m.last&&p.gear!==m.last&&Math.abs(p.acc)<=.32){hit(2,t,155,51,.09,.12,'triangle');hit(2,t,4900,640,.14,.085,'air');m.fx=t+.2}
 m.last=p.gear;
}
function bassLayerRL(t,f,d,wave,gain,cut,end,pan=0,bend=1,attack=.008,hold=.46){
 const o=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner();
 o.type=wave;o.frequency.setValueAtTime(f*bend,t);o.frequency.exponentialRampToValueAtTime(f,t+.035);
 l.Q.value=.3;l.frequency.setValueAtTime(cut,t);l.frequency.exponentialRampToValueAtTime(end,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+attack);g.gain.exponentialRampToValueAtTime(gain*hold,t+d*.72);g.gain.exponentialRampToValueAtTime(.0001,t+d+.025);
 p.pan.value=pan;o.connect(l).connect(g).connect(p).connect(stripsRL[4].node);o.start(t);o.stop(t+d+.03)
}
// RX-7 · C Glide
function glideBassRL(t,f,v){
 bassLayerRL(t,f,.31,'sine',.21,880,390,0,.89,.032,.68);
 bassLayerRL(t,f*2,.29,'sawtooth',.105,350+370*v,170,0,.89,.033,.54);
}
// S2000 · C Grit
function reeseRL(t,f,underBass){
 while(f>83)f/=2;
 const d=.20;
 bassLayerRL(t,f,d,'sine',underBass ? .049 : .122,800,320);
 for(const side of [-1,1]){
  const hz=f*(1+.009*side);
  bassLayerRL(t,hz*2,d,'square',.071,1950,300,.32*side,1.06);
  bassLayerRL(t,hz*3,d,'sawtooth',.067,1500,440,.5*side);
 }
}
// A camera sample arrives once per detected video frame. Round each join with
// a quadratic segment. Keep both ends exact, including the live fingertip.
// Only the last two spans change when a new sample is appended.
function smoothHand01(raw){
 const n=raw.length;
 if(n<2)return;
 const curve=raw.curve||(raw.curve=[]),starts=raw.starts||(raw.starts=[]);
 const start=Math.max(0,n-2);
 curve.length=starts[start]||0;
 if(!curve.length)curve.push({...raw[0]});
 for(let j=start;j<n;j++){
  starts[j]=curve.length;
  const a=raw[Math.max(j-1,0)],b=raw[j],c=raw[Math.min(j+1,n-1)];
  const dist=(p,q)=>Math.hypot((p.x-q.x)*width,(p.y-q.y)*field.h);
  const steps=Math.min(48,Math.max(3,Math.ceil((dist(a,b)+dist(b,c))/9)));
  for(let k=1;k<=steps;k++){
   const t=k/steps,wa=(1-t)*(1-t)*.5,wc=t*t*.5,wb=1-wa-wc;
   const dx=((b.x-a.x)*(1-t)+(c.x-b.x)*t)*width;
   const dy=((b.y-a.y)*(1-t)+(c.y-b.y)*t)*field.h;
   const ang=Math.hypot(dx,dy)>.001?Math.atan2(dy,dx):curve.at(-1).ang;
   curve.push({...b,x:a.x*wa+b.x*wb+c.x*wc,y:a.y*wa+b.y*wb+c.y*wc,
    t:a.t*wa+b.t*wb+c.t*wc,ang});
  }
 }
 curve[0].ang=curve[1].ang;
}

function samplePath(path,u){
 path=path.curve||path;
 let time=u*path[path.length-1].t,l=0,h=path.length-1;
 while(h-l>1){let mid=(l+h)>>1;if(path[mid].t<=time)l=mid;else h=mid}
 let a=path[l],b=path[h],s=clamp01((time-a.t)/Math.max(.001,b.t-a.t));
 return {...a,x:a.x+(b.x-a.x)*s,y:a.y+(b.y-a.y)*s,index:l};
}
function sequence(){
 if(paused||!tracks.some(Boolean))return;
 let now=ac.currentTime;nextTick=Math.max(nextTick,Math.ceil((now-loopStart-.03)/tickSec));
 while(loopStart+nextTick*tickSec<now+.08){
 let t=Math.max(now,loopStart+nextTick*tickSec),k=nextTick++%32;
 let q=nextTick-1,driveStep=playPos(q)%32,fast=q>=boostAt&&q<boostAt+32;
 let low=rhythmRL(t,k,q);if(q===boostAt-1)continue;
 if(Math.floor(q/16)%8===6)driftBarRL(t,k,q);else anchorRL=null;
 tracks.forEach((path,i)=>{if(!path||ride?.i===i)return;
 let p=samplePath(path,driveStep/32),n=Math.floor((1-p.y)*(stepsRL.length*2-1))+(i===2?[0,2,4,2][(k+p.gear)%4]:0);
 let f=32.70319566*2**(Math.floor(n/stepsRL.length)+(tonicRL+stepsRL[n%stepsRL.length])/12),v=p.v;
 let eventRL=path.fxRL?.[driveStep],extraSlot=fast?path.fxRL?.[(driveStep+1)%32]:null;
 let turn=eventRL?.bend||extraSlot?.bend;
 if(turn)sharpTurnRL(t,turn);
 if(eventRL?.shift||extraSlot?.shift){hit(2,t,138,62,.067,.066,'triangle');hit(2,t,4400,840,.095,.062,'air')}
 if(i===0&&(low||k%16===15&&genreRL===1))glideBassRL(t,f,v);
 if(i===1&&k%4===0)guitarGT(t,f*4,fast?4:path.patch,v);
 if(i===2&&(fast||v>.53||k%2===0))hit(4,t,f*2,f*2,.17,.088,'square',1,1300+v*2600);
 if(i===3&&([0,5,8,11,14].includes(k%16)||fast&&k%16===3))reeseRL(t,f,Boolean(tracks[0]));
 });}
}
function beginRide(e){
 if(e.pointerId!==-7&&e.button===0&&ride?.id===-7&&zoneAt(e.clientX,e.clientY)?.id==='guideHelp'){
  replayGuide(handUI.session);return;
 }
 if(ride||e.button!==0||dialDrag)return;
 if(e.pointerId!==-7 && deckPress(e))return;
 boot();loadGT();if(paused)toggleRun();if(e.pointerId!==-7)pad.setPointerCapture(e.pointerId);ride={id:e.pointerId,i:selected,start:e.timeStamp,path:[]};steer(e);if(!tracks.some(Boolean)){boostAt=Infinity;kick(ac.currentTime)}
}
function steer(e){
 if(handUI.session?.pos&&e.pointerId!==-7&&!ride&&!zoneAt(e.clientX,e.clientY)){pad.style.cursor='default';return}
 if(ride&&ride.id!==e.pointerId)return;
 if(e.pointerId!==-7&&!ride&&deckMove(e))return;
 if(guideBlocks(handUI.session)){hover=null;pad.style.cursor='default';return}
 if(ride&&field.gesture&&e.pointerId!==-7&&!onScreen01(e))return;
 let x=clamp01(e.clientX/width),y=clamp01((e.clientY-field.y)/field.h);
 pad.style.cursor='none';
 let path=ride?.path,a=path?path[path.length-1]:hover,t=ride?e.timeStamp-ride.start:e.timeStamp;
 let dx=a?(x-a.x)*width:0,dy=a?(y-a.y)*field.h:0,d=Math.hypot(dx,dy);
 if(a&&d<(e.pointerId===-7?3:1.4))return;
 let dt=a?Math.max(5,t-a.t):16,dir=Math.atan2(dy,dx),ang=a?a.ang:foregroundAngle();
 let turnAngle=Math.atan2(Math.sin(dir-ang),Math.cos(dir-ang));if(a)ang+=turnAngle*(path?.length===1?1:1-Math.exp(-d/7));
 let prev=a?a.v:0,acc=clamp01(d/dt/1.25)-prev,v=prev+acc*(1-Math.exp(-dt/55));
 let gear=1+Math.floor(v*4.9),rpm=950+v*3250+(v*4.9-gear+1)*3000;
 let p={x,y,t,ang,v,gear,rpm,acc,skid:a&&path?.length>2?clamp01(Math.abs(turnAngle)*v*1.85):0};
 hover=p;if(path){if(path.length===1)path[0].ang=ang;path.push(p);if(e.pointerId===-7)smoothHand01(path)}
}
function foregroundAngle(){return hover?.ang||0}
function finishRide(e){if(!ride||ride.id!==e.pointerId)return;
 stopGT();steer(e);let {path,i}=ride;ride=null;hover=null;
 if(path.length<2)return;
 if(!tracks.some(Boolean)){newBeat();boostAt=Infinity;loopStart=ac.currentTime;nextTick=0}
 path.fxRL=Array.from({length:32},()=>({}));
 let lastTurn=-4,lastShift=-5;
 path.forEach((pt,j)=>{let slot=Math.min(31,Math.round(pt.t*32/Math.max(1,path[path.length-1].t)));
 if(pt.skid>.16&&slot-lastTurn>=3){path.fxRL[slot].bend=pt;lastTurn=slot}
 else if(pt.skid>.16&&slot-lastTurn<3&&pt.skid>path.fxRL[lastTurn].bend.skid)path.fxRL[lastTurn].bend=pt;
 if(j>1&&pt.gear!==path[j-1].gear&&slot-lastShift>=5){path.fxRL[slot].shift=true;lastShift=slot}
 });
 path.shapesRL=[readShapeRL(path,0),readShapeRL(path,1)];
 if(i===1){path.patch=modeGT<0?nextGT:modeGT;nextGT=(path.patch+1)%4}
 tracks[i]=path;sequence();
}
// All three views are rendered from the same four faceted meshes.
function car(i,p){
 const g=ctx,z=Math.min(1.18,Math.max(.51,width/1410));
 const w=[53,55,56,51][i],h=w/2;
 g.save();g.translate(p.x*width,field.y+p.y*field.h);g.rotate(p.ang);g.scale(z,z);
 g.shadowColor='#040212';g.shadowBlur=5*z;
 sprite01(i,2,-w/2,-h/2,w,h);
 g.shadowBlur=3*z;
 for(const s of [-1,1]){
  g.shadowColor='#ff3152';g.fillStyle='#ff5261';g.fillRect(-w*.47,s*w*.132-1,2,2.5);
  g.shadowColor='#aeebff';g.fillStyle='#eafdff';g.fillRect(w*.411,s*w*.111-1.2,2.8,2.4);
 }
 g.restore();
}
// The Turbo Tune. The two source bitmaps contain no controls or recorded paths.
// The display and the bottom receiver resize separately to keep the dial circular.
let field, caseArt, rosterArt, master, fft01, volume01=.79, dialDrag, hot='', zones=[], lastDeck=-1, changedAt=0, showVolume=0;
const spectrum01=new Uint8Array(512);
const byId01=id=>document.getElementById(id);
function installDeck(){
 const css=document.createElement('style');
 css.textContent=`
 #rl,#mixRL {position:fixed!important;top:auto!important;left:auto!important;right:auto!important;bottom:0!important}
 #rl summary,#mixRL summary,#recordRL button {display:none!important}
 #rl section,#mixRL section {position:fixed!important;top:auto!important;bottom:var(--panel-bottom)!important;max-height:calc(100dvh - var(--panel-bottom) - 12px)!important;
 background:linear-gradient(150deg,#292929fb,#141414fb 65%)!important;border:1px solid #a8a8a8!important;box-shadow:inset 0 0 12px #ffffff1f,0 8px 24px #000c!important;color:#ffffff;overscroll-behavior:contain}
 #rl section{left:clamp(5px,16vw,calc(100vw - 302px))}
 #mixRL section{right:2vw;left:auto!important}
 #rl section input,#rl select,#rl section button,#mixRL section button{accent-color:#ffffff;background:linear-gradient(#505050,#292929 54%,#161616);border-color:#909090;border-radius:7px;color:#ffffff}
 #mixRL section button[aria-pressed=true]{background:#eeeeee;color:#131313}
 #mixRL section i{background:#eeeeee}
 #recordRL {top:auto!important;bottom:calc(var(--panel-bottom) + 6px);right:3vw!important;pointer-events:none}
 #recordRL a{pointer-events:auto;color:#ffffff!important}
 #recordRL span:not(:empty){top:auto!important;right:0;bottom:100%;color:#fff!important;white-space:normal}
 `;
 css.textContent += `
 #rl, #mixRL, #recordRL, #rl *, #mixRL *, #recordRL * {
  font-family: "Deck Eurostile", "Eurostile BQ", Arial, sans-serif !important;
  font-style: normal !important;
  font-weight: 400 !important;
 }
 html[lang="zh-CN"] :is(#rl,#mixRL,#recordRL),html[lang="zh-CN"] :is(#rl,#mixRL,#recordRL) * {
  font-family:${zhFontStack} !important;
 }`;
 document.head.append(css);
 frameRate(45);pad.tabIndex=0;pad.setAttribute('aria-label','The Turbo Tune. Drag to play, release to loop. 1–4 select car. Space pauses. M mixer, T tuning, G gesture, N boost. Delete removes a loop.');
 pad.addEventListener('wheel',e=>{if(zoneAt(e.clientX,e.clientY)?.id==='vol'){e.preventDefault();setVolume01(volume01-Math.sign(e.deltaY)*.035)}},{passive:false});
 for(const id of ['rl','mixRL'])byId01(id).addEventListener('pointerdown',e=>e.stopPropagation());
 // Draw the controls in-canvas so MP4 exports match the performance.
 caseArt=new Image();rosterArt=new Image();
 for(const file of [caseArt,rosterArt]){
  if(location.protocol!=='file:')file.crossOrigin='anonymous';
  file.onload=makeRoad;
  file.onerror=()=>{console.error('Artwork unavailable:',file.src)};
 }
 caseArt.src='grade.png';rosterArt.src='polygon.png';
 makeRoad();
}
// One aperture definition for the mask, bezel, hand tracker and pointer input.
function screenPath01(g,pad=0){
 const {x,y,w,h,radius,oval}=field.screen;
 g.beginPath();
 if(oval)g.ellipse(x+w/2,y+h/2,w/2+pad,h/2+pad,0,0,Math.PI*2);
 else g.roundRect(x-pad,y-pad,w+2*pad,h+2*pad,radius+pad);
}
function inside01(u,v,oval){
 return oval?(2*u-1)**2+(2*v-1)**2<=1:u>=0&&u<=1&&v>=0&&v<=1;
}
function onScreen01(e){
 const {x,y,w,h,oval}=field.screen;
 return inside01((e.clientX-x)/w,(e.clientY-y)/h,oval);
}
function metal01(g,x,y,x2,y2,values){
 const ramp=g.createLinearGradient(x,y,x2,y2);
 values.forEach((v,i)=>ramp.addColorStop(i/(values.length-1),'rgb('+v+','+v+','+v+')'));
 return ramp;
}
function makeRoad(){
 const gesture=!!handUI.session;
 const normalH=Math.min(height*.394,Math.max(158,width*.18));
 // Both input modes share the same deck and hit targets.
 const dh=Math.min(normalH,height*.23,Math.max(104,Math.min(160,height*.15)));
 const top=height-dh;
 const kw=Math.min(.222*width,dh*.944),x0=kw+width*.01,right=width-width*.026;
 const rim=Math.max(6,Math.min(gesture?23:17,width*.025,top*.041));
 const margin=rim+2,end=top-rim*.86;
 field={gesture,dh,top,kw,x0,right,y:margin,end,h:end-margin,narrow:width<710};
 field.screen={x:margin,y:margin,w:width-2*margin,h:field.h,oval:gesture,
  radius:Math.min(36,width*.044,field.h*.145)};
 document.documentElement.style.setProperty('--panel-bottom',Math.min(height*.46,dh+6)+'px');
 road=document.createElement('canvas');road.width=Math.round(width*deckDpr);road.height=Math.round(height*deckDpr);
 const g=road.getContext('2d'),outerR=Math.min(width*.06,dh*.24,44);
 g.scale(road.width/width,road.height/height);
 const plate=(x,y,w,h,r,fill,edge)=>{
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();
  if(edge){g.lineWidth=1;g.strokeStyle=edge;g.stroke()}
 };
 const vertical=(y,h,v)=>metal01(g,0,y,0,y+h,v);
 g.fillStyle='#141414';g.fillRect(0,0,width,height);
 plate(1,1,width-2,height-2,outerR,vertical(0,height,[250,188,165,194,105,61]),'#404040');
 plate(3,3,width-6,height-7,outerR-2,metal01(g,0,0,width,height*.38,[229,249,211,198,231,192,164]),'#f8f8f8');
 g.save();g.clip();
 g.fillStyle=vertical(0,top,[255,186,154,225,247]);g.globalAlpha=.29;g.fillRect(0,0,width,top);g.restore();
 // The lower player's two wells and sculpted silver fascia are cached at resize.
 const f=top-.048*dh;
 plate(3,f,width-6,height-f-4,[dh*.14,dh*.14,outerR,outerR],vertical(f,dh*1.05,[243,199,159,208,228,202,172,136]),'#767676');
 plate(5,f+2,width-10,height-f-9,[dh*.13,dh*.13,outerR,outerR],vertical(f,dh,[254,211,177,202,219,198,174]),'#f9f9f9');
 const bed=(x,y,w,h,r)=>{
  plate(x-3,y-3,w+6,h+6,r+3,vertical(y,h,[101,174,246,255]));
  plate(x-1.6,y-1.6,w+3.2,h+3.2,r+2,vertical(y,h,[24,61,91,90]));
  plate(x,y,w,h,r,vertical(y,h,[8,27,35,19,12]),'#161616');
  g.save();g.clip();
  g.fillStyle=vertical(y,h*.49,[70,38,40]);g.globalAlpha=.42;g.fillRect(x,y,w,h*.43);g.restore();
 };
 const y0=top+dh*.039,rackH=dh*.32,bayY=top+dh*.394;
 const xr=x0-width*.006,rw=right-xr+width*.009;
 bed(xr,y0,rw,rackH,rackH*.49);
 bed(xr,bayY,rw,top+dh*.905-bayY,Math.min(dh*.122,rw*.06));
 for(let i=1;i<4;i++){
  const x=Math.round(x0+(right-x0)*i/4);
  g.fillStyle='#0b0b0b';g.fillRect(x,bayY+dh*.057,1,top+dh*.843-bayY-.057*dh);
  g.fillStyle='#ffffff21';g.fillRect(x+1,bayY+dh*.057,1,top+dh*.843-bayY-.057*dh);
 }
 if(gesture){
  // Fine engraved arcs along the exposed corners of the lens mount.
  const {x,y,w,h}=field.screen;
  for(let a of [.24,Math.PI-.91,Math.PI+.24,2*Math.PI-.91]){
   for(let j=0;j<2;j++){
    g.beginPath();g.ellipse(x+w/2,y+h/2,w/2+rim*1.27+j,h/2+rim*1.27+j,0,a,a+.67);
    g.strokeStyle=j?'#ffffffba':'#00000038';g.lineWidth=1;g.stroke();
   }
  }
 }
 // Rolled edge, dark seal, then the display cutout. No tint in the metal.
 for(const [p,v] of [[.77,[255,173,142,235,251]],[.68,[103,192,236,168,73]],[.56,[248,222,187,154,235]],[.27,[99,67,111,223,255]],[.16,[17,36,19,54]]]){
  screenPath01(g,rim*p);g.fillStyle=vertical(0,top,v);g.fill();
 }
 if(gesture&&width>500){
  const {x,y,w,h}=field.screen;
  for(const a of [.67,Math.PI-.67,Math.PI+.67,-.67]){
   const cx=x+w/2+(w/2+rim*.48)*Math.cos(a),cy=y+h/2+(h/2+rim*.48)*Math.sin(a),r=rim*.39;
   const lens=g.createRadialGradient(cx-r*.32,cy-r*.44,r*.05,cx,cy,r);
   ['#fff','#ddd','#999','#585858','#bbb'].forEach((c,j)=>lens.addColorStop(j/4,c));
   g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);g.fillStyle=lens;g.fill();g.strokeStyle='#444';g.stroke();
  }
 }
 g.save();screenPath01(g);g.clip();g.fillStyle='#101010';g.fillRect(0,0,width,top);
 if(caseArt?.naturalWidth&&caseArt.complete!==false){
  g.imageSmoothingQuality='high';
  const {sx,sy,sw,sh,x,y,w,h}=coverRect01(caseArt.naturalWidth,caseArt.naturalHeight);
  g.drawImage(caseArt,sx,sy,sw,sh,x,y,w,h);
  const shade=g.createLinearGradient(0,0,0,top);
  shade.addColorStop(0,'#00000060');shade.addColorStop(.5,'#00000082');shade.addColorStop(1,'#00000063');
  g.fillStyle=shade;g.fillRect(0,0,width,top);
  // Compress the artwork's contrast before drawing the live feed and controls.
  g.fillStyle='rgba(36,36,36,0.23)';g.fillRect(x,y,w,h);
 }
 g.restore();
}

function closePanels(){byId01('rl').open=byId01('mixRL').open=false}
function panel01(id){
 const obj=byId01(id),was=obj.open;closePanels();obj.open=!was;
}
function zoneAt(x,y){return zones.find(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h)}
function zone(id,x,y,w,h,title){zones.push({id,x,y,w,h,title:deckText(title)})}
function deckMove(e){
 const r=zoneAt(e.clientX,e.clientY);
 hot=r?.id||'';
 if(pad.title!==(r?.title||''))pad.title=r?.title||'';
 if(r||!onScreen01(e)){
  hover=null;pad.style.cursor=r?(hot==='vol'?'ns-resize':'pointer'):'default';return true;
 }
 return false;
}
function setVolume01(value){
 volume01=clamp01(value);showVolume=performance.now()+1000;
 if(master)master.gain.setTargetAtTime(volume01,ac.currentTime,.018);
}
function moveDial(e){
 if(!dialDrag||e.pointerId!==dialDrag.id)return false;
 setVolume01(dialDrag.v+((e.clientX-dialDrag.x)-(e.clientY-dialDrag.y))/Math.max(90,field.dh*.65));return true;
}
function deckPress(e){
 let r=zoneAt(e.clientX,e.clientY),id=r?.id;
 if(id==='language'){toggleDeckLanguage();return true}
 if(id==='guideHelp'){replayGuide(handUI.session);return true}
 if(id==='guideSkip'){finishGuide(handUI.session);return true}
 if(!r)return guideBlocks(handUI.session)||!onScreen01(e);
 hover=null;
 if(id==='vol'){pad.setPointerCapture(e.pointerId);dialDrag={id:e.pointerId,v:volume01,x:e.clientX,y:e.clientY};setVolume01(volume01)}
 if(id.startsWith('car'))selected=Number(id.slice(-1));
 if(id==='prev'||id==='next')selected=(selected+(id==='next'?1:3))%4;
 if(id==='play'){if(paused||tracks.some(Boolean))toggleRun();else boot()}
 if(id==='tune'||id==='mix'){e.stopPropagation();panel01(id==='tune'?'rl':'mixRL')}

 if(id==='rec'&&!recordButtonRL.disabled)toggleRecordingRL();
 if(id==='camera')changeCamera();
 if(id==='erase')tracks[selected]=null;
 if(id==='clear'){tracks.fill(null);boostAt=Infinity}
 if(id==='nos')fireNOS();
 return true;
}
function box01(x,y,w,h,r,fill,edge){
 const g=ctx;g.beginPath();g.roundRect(x,y,w,h,r);
 if(fill){g.fillStyle=fill;g.fill()}
 if(edge){g.lineWidth=1;g.strokeStyle=edge;g.stroke()}
}
function steel01(y,h,colors){
 const gr=ctx.createLinearGradient(0,y,0,y+h);
 colors.forEach((c,i)=>gr.addColorStop(i/(colors.length-1),c));return gr;
}
function type01(str,x,y,h,col,align='center',limit=width,fit=false){
 const g=ctx;
 g.save();
 str=deckText(str);
 const chinese=/[一-鿿]/.test(str);
 const family=chinese?zhFontStack:'"Deck Eurostile","Eurostile BQ",Arial,sans-serif';
 g.font=h+'px '+family;
 g.textAlign=align;
 g.textBaseline='alphabetic';
 g.fillStyle=col;
 if('letterSpacing' in g) g.letterSpacing=((chinese?.02:-.03)*h)+'px';
 let metrics=g.measureText(str);
 // Reduce size as well as width on compact controls, reserving the bevel.
 if(fit&&metrics.width>limit){
  const ratio=Math.max(.69,limit/metrics.width);
  g.font=(h*ratio)+'px '+family;
  metrics=g.measureText(str);
 }
 const center=(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2;
 g.fillText(str,x,y+center,limit);
 g.restore();
}
function key01(id,txt,x,y,w,h,on,title){
 const g=ctx,lit=hot===id||on,r=h*.48;
 zone(id,x,y,w,h,title);
 if(zhUI&&txt==='CAM OFF'&&w<82)txt='关摄像头';
 g.save();
 box01(x+1,y,w-2,h,r,steel01(y,h,['#1d1d1d','#747474','#eee']),'#303030');
 box01(x+2.5,y+1.4,w-5,h-3.2,r,steel01(y,h,lit?['#343434','#555','#252525','#414141']:['#fff','#ededed','#d8d8d8','#ababab','#e5e5e5']),'#737373');
 const col=lit?'#fff':'#242424';
 if(['prev','next','play'].includes(id)){
  g.translate(x+w/2,y+h/2);g.fillStyle=col;
  if(id==='play'&&on){
   for(const dx of [-.108,.03])g.fillRect(dx*h,-.155*h,.078*h,.31*h);
  }else{
   if(id==='prev')g.scale(-1,1);
   g.beginPath();g.moveTo(-h*.129,-h*.176);g.lineTo(h*.13,0);g.lineTo(-h*.129,h*.176);g.fill();
   if(id!=='play')g.fillRect(.132*h,-.161*h,.047*h,.322*h);
  }
 }else{
  if(id==='rec'&&on)g.fillStyle='#ff4242';
  const fs=h*(id==='guideHelp'?.65:(zhUI&&id!=='nos')||id==='language'?.5:.462);
  const inset=Math.max(5,Math.min(h*.24,w*.135));
  type01(txt,x+w/2,y+h*.5,fs,id==='rec'&&on?'#ff7474':col,'center',w-2*inset,true);
 }
 g.restore();
}

// polygon.png: front three-quarter, side and top. Nose points right in the top view.
const faceRows=fleet.map((_,i)=>[
 [0,i*200,480,200],[480,i*200+35,368,130],[848,i*200+56,176,88]
]);
// Cache only the side views. Selection never affects the hero or the performing cars.
const blackSides01=[];
function blackSide01(i){
 if(blackSides01[i])return blackSides01[i];
 const [sx,sy,sw,sh]=faceRows[i][1],c=document.createElement('canvas');
 c.width=sw;c.height=sh;
 const g=c.getContext('2d');
 // Filter the sprite directly so its transparent pixels stay transparent.
 const filters='filter' in g;
 if(filters)g.filter='grayscale(100%) brightness(32%)';
 g.drawImage(rosterArt,sx,sy,sw,sh,0,0,sw,sh);
 if(!filters){
  g.globalCompositeOperation='source-in';
  g.fillStyle='#111';g.fillRect(0,0,sw,sh);
 }
 return blackSides01[i]=c;
}
function sprite01(i,view,x,y,w,h){
 if(!rosterArt?.naturalWidth||rosterArt.complete===false)return;
 const [sx,sy,sw,sh]=faceRows[i][view];
 const k=Math.min(w/sw,h/sh);
 const dx=x+(w-sw*k)/2,dy=y+(h-sh*k)/2;
 if(view===1&&i!==selected){
  ctx.save();ctx.shadowColor='#ffffff85';ctx.shadowBlur=Math.max(1,k*3.5);
  ctx.drawImage(blackSide01(i),dx,dy,sw*k,sh*k);ctx.restore();
 }else ctx.drawImage(rosterArt,sx,sy,sw,sh,dx,dy,sw*k,sh*k);
}
function glow01(x,y,w,h,c){
 const g=ctx;g.save();g.translate(x,y);g.scale(w,h);
 const glow=g.createRadialGradient(0,0,0,0,0,1);glow.addColorStop(0,c);glow.addColorStop(1,'transparent');g.fillStyle=glow;g.fillRect(-1,-1,2,2);g.restore();
}
// Outlined Zen Dots titles from Figma. Keep the SVGs in this sketch so
// the p5 editor and offline builds render the same metallic gradients.
const turboTitleArtwork = {
 mouse: {
  x:42, y:36, width:778, height:112,
  svg:`<svg width="778" height="112" viewBox="0 0 778 112" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_32_539)">
<path d="M22.4361 17.9196L25.111 5.33529H56.3862L53.7113 17.9196H47.9538L49.6681 9.85453H41.9204L37.5977 30.1911H31.9113L36.234 9.85453H29.9079L28.1936 17.9196H22.4361ZM55.1803 30.1911L60.4636 5.33529H66.15L63.985 15.521H81.8971L84.0621 5.33529H89.7485L84.4653 30.1911H78.7789L80.9365 20.0402H63.0244L60.8667 30.1911H55.1803ZM89.4362 30.1911L94.7194 5.33529H122.583L121.622 9.85453H99.4452L98.2777 15.3471H118.393L117.433 19.8664H97.3172L96.0832 25.6719H118.26L117.3 30.1911H89.4362Z" fill="url(#paint0_linear_32_539)"/>
<path d="M22.4361 17.9196H21.9361C21.8787 18.1897 22.056 18.4087 22.3322 18.4087L22.4361 17.9196ZM25.111 5.33529L25.215 4.84622C24.9388 4.84622 24.6684 5.06519 24.611 5.33529H25.111ZM56.3862 5.33529H56.8862C56.9436 5.06519 56.7663 4.84622 56.4902 4.84622L56.3862 5.33529ZM53.7113 17.9196L53.6074 18.4087C53.8835 18.4087 54.1539 18.1897 54.2113 17.9196H53.7113ZM47.9538 17.9196H47.4538C47.3964 18.1897 47.5737 18.4087 47.8499 18.4087L47.9538 17.9196ZM49.6681 9.85453H50.1681C50.2255 9.58442 50.0482 9.36546 49.7721 9.36546L49.6681 9.85453ZM41.9204 9.85453L42.0244 9.36546C41.7482 9.36546 41.4778 9.58442 41.4204 9.85453H41.9204ZM37.5977 30.1911L37.4938 30.6802C37.7699 30.6802 38.0403 30.4612 38.0977 30.1911H37.5977ZM31.9113 30.1911H31.4113C31.3539 30.4612 31.5312 30.6802 31.8074 30.6802L31.9113 30.1911ZM36.234 9.85453H36.734C36.7914 9.58442 36.6141 9.36546 36.338 9.36546L36.234 9.85453ZM29.9079 9.85453L30.0118 9.36546C29.7357 9.36546 29.4653 9.58442 29.4079 9.85453H29.9079ZM28.1936 17.9196L28.0896 18.4087C28.3658 18.4087 28.6362 18.1897 28.6936 17.9196H28.1936ZM55.1803 30.1911H54.6803C54.6229 30.4612 54.8002 30.6802 55.0764 30.6802L55.1803 30.1911ZM60.4636 5.33529L60.5675 4.84622C60.2914 4.84622 60.021 5.06519 59.9636 5.33529H60.4636ZM66.15 5.33529H66.65C66.7074 5.06519 66.5301 4.84622 66.2539 4.84622L66.15 5.33529ZM63.985 15.521H63.485C63.4275 15.7911 63.6049 16.01 63.881 16.01L63.985 15.521ZM81.8971 15.521L81.7932 16.01C82.0693 16.01 82.3397 15.7911 82.3971 15.521H81.8971ZM84.0621 5.33529L84.1661 4.84622C83.89 4.84622 83.6196 5.06519 83.5621 5.33529H84.0621ZM89.7485 5.33529H90.2485C90.306 5.06519 90.1287 4.84622 89.8525 4.84622L89.7485 5.33529ZM84.4653 30.1911L84.3613 30.6802C84.6375 30.6802 84.9079 30.4612 84.9653 30.1911H84.4653ZM78.7789 30.1911H78.2789C78.2215 30.4612 78.3988 30.6802 78.6749 30.6802L78.7789 30.1911ZM80.9365 20.0402H81.4365C81.4939 19.7701 81.3166 19.5511 81.0405 19.5511L80.9365 20.0402ZM63.0244 20.0402L63.1283 19.5511C62.8522 19.5511 62.5818 19.7701 62.5244 20.0402H63.0244ZM60.8667 30.1911L60.7628 30.6802C61.0389 30.6802 61.3093 30.4612 61.3667 30.1911H60.8667ZM89.4362 30.1911H88.9362C88.8788 30.4612 89.0561 30.6802 89.3322 30.6802L89.4362 30.1911ZM94.7194 5.33529L94.8234 4.84622C94.5472 4.84622 94.2768 5.06519 94.2194 5.33529H94.7194ZM122.583 5.33529H123.083C123.14 5.06519 122.963 4.84622 122.687 4.84622L122.583 5.33529ZM121.622 9.85453L121.518 10.3436C121.794 10.3436 122.065 10.1246 122.122 9.85453H121.622ZM99.4452 9.85453L99.5492 9.36546C99.273 9.36546 99.0026 9.58442 98.9452 9.85453H99.4452ZM98.2777 15.3471H97.7777C97.7203 15.6173 97.8976 15.8362 98.1738 15.8362L98.2777 15.3471ZM118.393 15.3471H118.893C118.951 15.077 118.773 14.8581 118.497 14.8581L118.393 15.3471ZM117.433 19.8664L117.329 20.3555C117.605 20.3555 117.875 20.1365 117.933 19.8664H117.433ZM97.3172 19.8664L97.4211 19.3773C97.145 19.3773 96.8746 19.5963 96.8172 19.8664H97.3172ZM96.0832 25.6719H95.5832C95.5257 25.942 95.7031 26.1609 95.9792 26.1609L96.0832 25.6719ZM118.26 25.6719H118.76C118.818 25.4018 118.64 25.1828 118.364 25.1828L118.26 25.6719ZM117.3 30.1911L117.196 30.6802C117.472 30.6802 117.742 30.4612 117.8 30.1911H117.3ZM22.4361 17.9196H22.9361L25.611 5.33529H25.111H24.611L21.9361 17.9196H22.4361ZM25.111 5.33529L25.007 5.82437H56.2823L56.3862 5.33529L56.4902 4.84622H25.215L25.111 5.33529ZM56.3862 5.33529H55.8862L53.2113 17.9196H53.7113H54.2113L56.8862 5.33529H56.3862ZM53.7113 17.9196L53.8153 17.4306H48.0578L47.9538 17.9196L47.8499 18.4087H53.6074L53.7113 17.9196ZM47.9538 17.9196H48.4538L50.1681 9.85453H49.6681H49.1681L47.4538 17.9196H47.9538ZM49.6681 9.85453L49.7721 9.36546H42.0244L41.9204 9.85453L41.8165 10.3436H49.5642L49.6681 9.85453ZM41.9204 9.85453H41.4204L37.0977 30.1911H37.5977H38.0977L42.4204 9.85453H41.9204ZM37.5977 30.1911L37.7017 29.702H32.0153L31.9113 30.1911L31.8074 30.6802H37.4938L37.5977 30.1911ZM31.9113 30.1911H32.4113L36.734 9.85453H36.234H35.734L31.4113 30.1911H31.9113ZM36.234 9.85453L36.338 9.36546H30.0118L29.9079 9.85453L29.8039 10.3436H36.1301L36.234 9.85453ZM29.9079 9.85453H29.4079L27.6936 17.9196H28.1936H28.6936L30.4079 9.85453H29.9079ZM28.1936 17.9196L28.2976 17.4306H22.5401L22.4361 17.9196L22.3322 18.4087H28.0896L28.1936 17.9196ZM55.1803 30.1911H55.6803L60.9636 5.33529H60.4636H59.9636L54.6803 30.1911H55.1803ZM60.4636 5.33529L60.3596 5.82437H66.046L66.15 5.33529L66.2539 4.84622H60.5675L60.4636 5.33529ZM66.15 5.33529H65.65L63.485 15.521H63.985H64.485L66.65 5.33529H66.15ZM63.985 15.521L63.881 16.01H81.7932L81.8971 15.521L82.0011 15.0319H64.0889L63.985 15.521ZM81.8971 15.521H82.3971L84.5621 5.33529H84.0621H83.5621L81.3971 15.521H81.8971ZM84.0621 5.33529L83.9582 5.82437H89.6446L89.7485 5.33529L89.8525 4.84622H84.1661L84.0621 5.33529ZM89.7485 5.33529H89.2485L83.9653 30.1911H84.4653H84.9653L90.2485 5.33529H89.7485ZM84.4653 30.1911L84.5692 29.702H78.8828L78.7789 30.1911L78.6749 30.6802H84.3613L84.4653 30.1911ZM78.7789 30.1911H79.2789L81.4365 20.0402H80.9365H80.4365L78.2789 30.1911H78.7789ZM80.9365 20.0402L81.0405 19.5511H63.1283L63.0244 20.0402L62.9204 20.5293H80.8326L80.9365 20.0402ZM63.0244 20.0402H62.5244L60.3667 30.1911H60.8667H61.3667L63.5244 20.0402H63.0244ZM60.8667 30.1911L60.9707 29.702H55.2843L55.1803 30.1911L55.0764 30.6802H60.7628L60.8667 30.1911ZM89.4362 30.1911H89.9362L95.2194 5.33529H94.7194H94.2194L88.9362 30.1911H89.4362ZM94.7194 5.33529L94.6155 5.82437H122.479L122.583 5.33529L122.687 4.84622H94.8234L94.7194 5.33529ZM122.583 5.33529H122.083L121.122 9.85453H121.622H122.122L123.083 5.33529H122.583ZM121.622 9.85453L121.726 9.36546H99.5492L99.4452 9.85453L99.3413 10.3436H121.518L121.622 9.85453ZM99.4452 9.85453H98.9452L97.7777 15.3471H98.2777H98.7777L99.9452 9.85453H99.4452ZM98.2777 15.3471L98.1738 15.8362H118.289L118.393 15.3471L118.497 14.8581H98.3817L98.2777 15.3471ZM118.393 15.3471H117.893L116.933 19.8664H117.433H117.933L118.893 15.3471H118.393ZM117.433 19.8664L117.537 19.3773H97.4211L97.3172 19.8664L97.2132 20.3555H117.329L117.433 19.8664ZM97.3172 19.8664H96.8172L95.5832 25.6719H96.0832H96.5832L97.8172 19.8664H97.3172ZM96.0832 25.6719L95.9792 26.1609H118.156L118.26 25.6719L118.364 25.1828H96.1871L96.0832 25.6719ZM118.26 25.6719H117.76L116.8 30.1911H117.3H117.8L118.76 25.6719H118.26ZM117.3 30.1911L117.403 29.702H89.5401L89.4362 30.1911L89.3322 30.6802H117.196L117.3 30.1911Z" fill="url(#paint1_linear_32_539)"/>
<path d="M9.02189 69.9428L15.3441 40.1993H89.2641L82.9419 69.9428H69.3339L73.3857 50.8807H55.0737L44.8569 98.9469H31.4169L41.6337 50.8807H26.6817L22.6299 69.9428H9.02189ZM110.603 99.3577C104.499 99.3577 99.8456 98.5908 96.6436 97.0571C93.4533 95.4686 91.4397 93.0858 90.603 89.9088C89.7663 86.7318 89.8603 82.7331 90.8849 77.9128L98.9011 40.1993H112.341L104.325 77.9128C103.44 82.0758 103.815 84.9242 105.449 86.4579C107.15 87.9369 110.381 88.6763 115.141 88.6763H131.353C136.113 88.6763 139.63 87.9369 141.905 86.4579C144.247 84.9242 145.86 82.0758 146.745 77.9128L154.761 40.1993H168.201L160.185 77.9128C159.16 82.7331 157.554 86.7318 155.367 89.9088C153.18 93.0858 150.153 95.4686 146.288 97.0571C142.434 98.5908 137.455 99.3577 131.351 99.3577H110.603ZM167.461 98.9469L179.948 40.1993H230.264C236.48 40.1993 240.97 41.7331 243.734 44.8005C246.554 47.868 247.3 52.524 245.973 58.7685C244.844 64.0818 242.699 68.2448 239.538 71.2575C236.378 74.2702 232.392 76.16 227.581 76.9268L236.761 98.9469H221.473L213.214 77.3376H185.494L180.901 98.9469H167.461ZM226.398 50.8807H191.118L187.782 66.5741L223.044 66.6563C225.508 66.6563 227.512 66.0537 229.057 64.8487C230.657 63.6436 231.76 61.6169 232.365 58.7685C232.982 55.8653 232.741 53.8386 231.641 52.6883C230.61 51.4832 228.862 50.8807 226.398 50.8807ZM247.523 98.9469L259.976 40.3637L310.578 40.1993C317.242 40.1993 321.879 41.5687 324.489 44.3076C327.167 46.9916 327.929 51.045 326.776 56.4679C325.624 61.8907 322.932 65.862 318.7 68.3817C320.885 69.6964 322.332 71.4492 323.042 73.6402C323.764 75.7765 323.764 78.5427 323.042 81.9389C321.867 87.4713 319.346 91.689 315.481 94.5922C311.683 97.4405 306.453 98.8647 299.789 98.8647L247.523 98.9469ZM306.747 50.7164H271.215L268.421 63.8627H303.953C309.049 63.8627 312.074 61.6169 313.029 57.1252C313.937 52.8527 311.843 50.7164 306.747 50.7164ZM303.397 74.3797H266.185L263.216 88.3477H300.428C305.524 88.3477 308.573 85.9923 309.574 81.2815C310.552 76.6803 308.493 74.3797 303.397 74.3797ZM358.889 99.3577C348.193 99.3577 340.435 96.8654 335.614 91.8807C330.805 86.8413 329.449 79.3918 331.545 69.532C333.629 59.7271 338.14 52.3323 345.08 47.3476C352.031 42.3082 361.051 39.7885 372.139 39.7885H387.259C398.347 39.7885 406.295 42.3082 411.104 47.3476C415.924 52.3323 417.293 59.7271 415.209 69.532C413.113 79.3918 408.589 86.8413 401.638 91.8807C394.699 96.8654 385.825 99.3577 375.017 99.3577H358.889ZM370.792 50.4699C364.576 50.4699 359.499 51.5654 355.562 53.7565C351.624 55.9475 348.701 59.4258 346.792 64.1913H402.232C402.349 59.4258 400.904 55.9475 397.898 53.7565C394.891 51.5654 390.28 50.4699 384.064 50.4699H370.792ZM362.923 88.6763H375.943C382.215 88.6763 387.292 87.5808 391.174 85.3898C395.112 83.1987 398.041 79.693 399.961 74.8727H344.521C344.393 79.693 345.832 83.1987 348.838 85.3898C351.844 87.5808 356.539 88.6763 362.923 88.6763ZM450.76 69.9428L457.082 40.1993H531.002L524.68 69.9428H511.072L515.124 50.8807H496.812L486.595 98.9469H473.155L483.372 50.8807H468.42L464.368 69.9428H450.76ZM552.341 99.3577C546.237 99.3577 541.584 98.5908 538.382 97.0571C535.192 95.4686 533.178 93.0858 532.341 89.9088C531.505 86.7318 531.599 82.7331 532.623 77.9128L540.639 40.1993H554.079L546.063 77.9128C545.178 82.0758 545.553 84.9242 547.187 86.4579C548.888 87.9369 552.119 88.6763 556.879 88.6763H573.091C577.851 88.6763 581.368 87.9369 583.643 86.4579C585.985 84.9242 587.598 82.0758 588.483 77.9128L596.499 40.1993H609.939L601.923 77.9128C600.899 82.7331 599.293 86.7318 597.105 89.9088C594.918 93.0858 591.892 95.4686 588.026 97.0571C584.172 98.5908 579.193 99.3577 573.089 99.3577H552.341ZM609.199 98.9469L621.686 40.1993H635.294L668.821 82.4318L677.798 40.1993H691.238L678.751 98.9469H665.143L631.633 56.6322L622.639 98.9469H609.199ZM690.492 98.9469L702.979 40.1993H768.835L766.565 50.8807H714.149L711.389 63.8627H758.933L756.663 74.5441H709.119L706.202 88.2655H758.618L756.348 98.9469H690.492Z" fill="url(#paint2_linear_32_539)"/>
<path d="M9.02189 69.9428H8.09689C7.99068 70.4425 8.31871 70.8476 8.82957 70.8476L9.02189 69.9428ZM15.3441 40.1993L15.5364 39.2945C15.0255 39.2945 14.5253 39.6996 14.4191 40.1993H15.3441ZM89.2641 40.1993H90.1891C90.2953 39.6996 89.9673 39.2945 89.4564 39.2945L89.2641 40.1993ZM82.9419 69.9428L82.7496 70.8476C83.2604 70.8476 83.7607 70.4425 83.8669 69.9428H82.9419ZM69.3339 69.9428H68.4089C68.3027 70.4425 68.6307 70.8476 69.1416 70.8476L69.3339 69.9428ZM73.3857 50.8807H74.3107C74.4169 50.381 74.0889 49.9759 73.578 49.9759L73.3857 50.8807ZM55.0737 50.8807L55.266 49.9759C54.7551 49.9759 54.2549 50.381 54.1487 50.8807H55.0737ZM44.8569 98.9469L44.6646 99.8517C45.1754 99.8517 45.6757 99.4466 45.7819 98.9469H44.8569ZM31.4169 98.9469H30.4919C30.3857 99.4466 30.7137 99.8517 31.2246 99.8517L31.4169 98.9469ZM41.6337 50.8807H42.5587C42.6649 50.381 42.3369 49.9759 41.826 49.9759L41.6337 50.8807ZM26.6817 50.8807L26.874 49.9759C26.3631 49.9759 25.8629 50.381 25.7567 50.8807H26.6817ZM22.6299 69.9428L22.4376 70.8476C22.9484 70.8476 23.4487 70.4425 23.5549 69.9428H22.6299ZM96.6436 97.0571L96.0821 97.8791L96.0922 97.8839L96.6436 97.0571ZM98.9011 40.1993L99.0934 39.2945C98.5826 39.2945 98.0823 39.6996 97.9761 40.1993H98.9011ZM112.341 40.1993H113.266C113.372 39.6996 113.044 39.2945 112.533 39.2945L112.341 40.1993ZM105.449 86.4579L104.721 87.1644C104.727 87.1703 104.733 87.1761 104.74 87.1817L105.449 86.4579ZM141.905 86.4579L142.317 87.1743L142.321 87.1721L141.905 86.4579ZM154.761 40.1993L154.953 39.2945C154.443 39.2945 153.942 39.6996 153.836 40.1993H154.761ZM168.201 40.1993H169.126C169.232 39.6996 168.904 39.2945 168.393 39.2945L168.201 40.1993ZM146.288 97.0571L146.488 97.884L146.5 97.879L146.288 97.0571ZM167.461 98.9469H166.536C166.43 99.4466 166.758 99.8517 167.268 99.8517L167.461 98.9469ZM179.948 40.1993L180.14 39.2945C179.629 39.2945 179.129 39.6996 179.023 40.1993H179.948ZM243.734 44.8005L242.967 45.4671L242.971 45.472L243.734 44.8005ZM227.581 76.9268L227.617 76.0346C227.303 76.0847 227.004 76.279 226.818 76.553C226.633 76.827 226.586 77.1449 226.693 77.4012L227.581 76.9268ZM236.761 98.9469L236.568 99.8517C236.904 99.8517 237.25 99.6743 237.475 99.3882C237.699 99.102 237.766 98.7517 237.649 98.4725L236.761 98.9469ZM221.473 98.9469L220.577 99.4019C220.683 99.6803 220.951 99.8517 221.28 99.8517L221.473 98.9469ZM213.214 77.3376L214.11 76.8827C214.004 76.6042 213.736 76.4329 213.406 76.4329L213.214 77.3376ZM185.494 77.3376L185.686 76.4329C185.175 76.4329 184.675 76.8379 184.569 77.3376H185.494ZM180.901 98.9469L180.708 99.8517C181.219 99.8517 181.72 99.4466 181.826 98.9469H180.901ZM191.118 50.8807L191.31 49.9759C190.799 49.9759 190.299 50.381 190.193 50.8807H191.118ZM187.782 66.5741H186.857C186.751 67.073 187.078 67.4777 187.587 67.4789L187.782 66.5741ZM223.044 66.6563L222.85 67.5611H222.852L223.044 66.6563ZM229.057 64.8487L228.573 64.1817C228.568 64.186 228.562 64.1904 228.556 64.1948L229.057 64.8487ZM231.641 52.6883L230.863 53.3422C230.871 53.3514 230.879 53.3604 230.888 53.3692L231.641 52.6883ZM247.523 98.9469H246.598C246.547 99.1871 246.596 99.4175 246.734 99.5872C246.871 99.7569 247.087 99.8521 247.332 99.8517L247.523 98.9469ZM259.976 40.3637L260.165 39.4589C259.655 39.4605 259.157 39.8651 259.051 40.3637H259.976ZM310.578 40.1993L310.771 39.2945L310.768 39.2946L310.578 40.1993ZM324.489 44.3076L323.735 44.9877C323.738 44.9914 323.742 44.9951 323.745 44.9987L324.489 44.3076ZM318.7 68.3817L318.329 67.6394C318.028 67.8187 317.815 68.1182 317.766 68.4312C317.717 68.7441 317.839 69.0259 318.088 69.176L318.7 68.3817ZM323.042 73.6402L322.134 74.0608L322.137 74.0692L323.042 73.6402ZM315.481 94.5922L315.962 95.2606L315.963 95.2601L315.481 94.5922ZM299.789 98.8647L299.981 97.9599L299.98 97.9599L299.789 98.8647ZM271.215 50.7164L271.407 49.8116C270.896 49.8116 270.396 50.2167 270.29 50.7164H271.215ZM268.421 63.8627H267.496C267.389 64.3624 267.718 64.7675 268.228 64.7675L268.421 63.8627ZM266.185 74.3797L266.378 73.4749C265.867 73.4749 265.366 73.88 265.26 74.3797H266.185ZM263.216 88.3477H262.291C262.185 88.8474 262.513 89.2525 263.024 89.2525L263.216 88.3477ZM335.614 91.8807L334.86 92.5613L334.863 92.5645L335.614 91.8807ZM345.08 47.3476L345.54 48.0314L345.545 48.0282L345.08 47.3476ZM411.104 47.3476L410.35 48.0282L410.353 48.0314L411.104 47.3476ZM401.638 91.8807L402.099 92.5645L402.103 92.5613L401.638 91.8807ZM355.562 53.7565L355.902 54.5168V54.5168L355.562 53.7565ZM346.792 64.1913L345.917 64.0277C345.811 64.2919 345.826 64.564 345.958 64.7704C346.09 64.9768 346.325 65.0961 346.599 65.0961L346.792 64.1913ZM402.232 64.1913L402.039 65.0961C402.314 65.0961 402.6 64.9768 402.819 64.7704C403.039 64.564 403.17 64.2919 403.176 64.0277L402.232 64.1913ZM397.898 53.7565L397.235 54.5168V54.5168L397.898 53.7565ZM391.174 85.3898L390.834 84.6294L390.827 84.6331L391.174 85.3898ZM399.961 74.8727L400.837 75.0346C400.942 74.7706 400.927 74.499 400.795 74.293C400.663 74.087 400.428 73.9679 400.154 73.9679L399.961 74.8727ZM344.521 74.8727L344.714 73.9679C344.439 73.9679 344.154 74.087 343.934 74.293C343.715 74.499 343.584 74.7706 343.577 75.0346L344.521 74.8727ZM450.76 69.9428H449.835C449.729 70.4425 450.057 70.8476 450.568 70.8476L450.76 69.9428ZM457.082 40.1993L457.275 39.2945C456.764 39.2945 456.264 39.6996 456.157 40.1993H457.082ZM531.002 40.1993H531.927C532.034 39.6996 531.706 39.2945 531.195 39.2945L531.002 40.1993ZM524.68 69.9428L524.488 70.8476C524.999 70.8476 525.499 70.4425 525.605 69.9428H524.68ZM511.072 69.9428H510.147C510.041 70.4425 510.369 70.8476 510.88 70.8476L511.072 69.9428ZM515.124 50.8807H516.049C516.155 50.381 515.827 49.9759 515.316 49.9759L515.124 50.8807ZM496.812 50.8807L497.004 49.9759C496.493 49.9759 495.993 50.381 495.887 50.8807H496.812ZM486.595 98.9469L486.403 99.8517C486.914 99.8517 487.414 99.4466 487.52 98.9469H486.595ZM473.155 98.9469H472.23C472.124 99.4466 472.452 99.8517 472.963 99.8517L473.155 98.9469ZM483.372 50.8807H484.297C484.403 50.381 484.075 49.9759 483.564 49.9759L483.372 50.8807ZM468.42 50.8807L468.612 49.9759C468.101 49.9759 467.601 50.381 467.495 50.8807H468.42ZM464.368 69.9428L464.176 70.8476C464.687 70.8476 465.187 70.4425 465.293 69.9428H464.368ZM538.382 97.0571L537.82 97.8791L537.83 97.8839L538.382 97.0571ZM540.639 40.1993L540.832 39.2945C540.321 39.2945 539.821 39.6996 539.714 40.1993H540.639ZM554.079 40.1993H555.004C555.111 39.6996 554.783 39.2945 554.272 39.2945L554.079 40.1993ZM547.187 86.4579L546.459 87.1644C546.465 87.1703 546.471 87.1761 546.478 87.1817L547.187 86.4579ZM583.643 86.4579L584.056 87.1743L584.059 87.1721L583.643 86.4579ZM596.499 40.1993L596.692 39.2945C596.181 39.2945 595.681 39.6996 595.574 40.1993H596.499ZM609.939 40.1993H610.864C610.971 39.6996 610.643 39.2945 610.132 39.2945L609.939 40.1993ZM588.026 97.0571L588.226 97.884L588.238 97.879L588.026 97.0571ZM609.199 98.9469H608.274C608.168 99.4466 608.496 99.8517 609.007 99.8517L609.199 98.9469ZM621.686 40.1993L621.879 39.2945C621.368 39.2945 620.867 39.6996 620.761 40.1993H621.686ZM635.294 40.1993L636.088 39.5646C635.951 39.3918 635.734 39.2945 635.487 39.2945L635.294 40.1993ZM668.821 82.4318L668.027 83.0666C668.235 83.3283 668.617 83.4083 668.994 83.2691C669.371 83.1299 669.668 82.7991 669.746 82.4318H668.821ZM677.798 40.1993L677.991 39.2945C677.48 39.2945 676.979 39.6996 676.873 40.1993H677.798ZM691.238 40.1993H692.163C692.269 39.6996 691.941 39.2945 691.431 39.2945L691.238 40.1993ZM678.751 98.9469L678.559 99.8517C679.07 99.8517 679.57 99.4466 679.676 98.9469H678.751ZM665.143 98.9469L664.348 99.581C664.486 99.7541 664.703 99.8517 664.951 99.8517L665.143 98.9469ZM631.633 56.6322L632.428 55.9981C632.22 55.736 631.838 55.6557 631.461 55.7948C631.084 55.9339 630.786 56.2648 630.708 56.6322H631.633ZM622.639 98.9469L622.447 99.8517C622.958 99.8517 623.458 99.4466 623.564 98.9469H622.639ZM690.492 98.9469H689.567C689.461 99.4466 689.789 99.8517 690.3 99.8517L690.492 98.9469ZM702.979 40.1993L703.172 39.2945C702.661 39.2945 702.16 39.6996 702.054 40.1993H702.979ZM768.835 40.1993H769.76C769.866 39.6996 769.538 39.2945 769.028 39.2945L768.835 40.1993ZM766.565 50.8807L766.373 51.7855C766.883 51.7855 767.384 51.3804 767.49 50.8807H766.565ZM714.149 50.8807L714.341 49.9759C713.83 49.9759 713.33 50.381 713.224 50.8807H714.149ZM711.389 63.8627H710.464C710.358 64.3624 710.686 64.7675 711.197 64.7675L711.389 63.8627ZM758.933 63.8627H759.858C759.965 63.363 759.637 62.9579 759.126 62.9579L758.933 63.8627ZM756.663 74.5441L756.471 75.4488C756.982 75.4488 757.482 75.0438 757.588 74.5441H756.663ZM709.119 74.5441L709.311 73.6393C708.8 73.6393 708.3 74.0444 708.194 74.5441H709.119ZM706.202 88.2655H705.277C705.171 88.7652 705.499 89.1703 706.01 89.1703L706.202 88.2655ZM758.618 88.2655H759.543C759.65 87.7658 759.322 87.3607 758.811 87.3607L758.618 88.2655ZM756.348 98.9469L756.156 99.8517C756.667 99.8517 757.167 99.4466 757.273 98.9469H756.348ZM9.02189 69.9428H9.94689L16.2691 40.1993H15.3441H14.4191L8.09689 69.9428H9.02189ZM15.3441 40.1993L15.1518 41.1041H89.0718L89.2641 40.1993L89.4564 39.2945H15.5364L15.3441 40.1993ZM89.2641 40.1993H88.3391L82.0169 69.9428H82.9419H83.8669L90.1891 40.1993H89.2641ZM82.9419 69.9428L83.1342 69.0381H69.5262L69.3339 69.9428L69.1416 70.8476H82.7496L82.9419 69.9428ZM69.3339 69.9428H70.2589L74.3107 50.8807H73.3857H72.4607L68.4089 69.9428H69.3339ZM73.3857 50.8807L73.578 49.9759H55.266L55.0737 50.8807L54.8814 51.7855H73.1934L73.3857 50.8807ZM55.0737 50.8807H54.1487L43.9319 98.9469H44.8569H45.7819L55.9987 50.8807H55.0737ZM44.8569 98.9469L45.0492 98.0421H31.6092L31.4169 98.9469L31.2246 99.8517H44.6646L44.8569 98.9469ZM31.4169 98.9469H32.3419L42.5587 50.8807H41.6337H40.7087L30.4919 98.9469H31.4169ZM41.6337 50.8807L41.826 49.9759H26.874L26.6817 50.8807L26.4894 51.7855H41.4414L41.6337 50.8807ZM26.6817 50.8807H25.7567L21.7049 69.9428H22.6299H23.5549L27.6067 50.8807H26.6817ZM22.6299 69.9428L22.8222 69.0381H9.21421L9.02189 69.9428L8.82957 70.8476H22.4376L22.6299 69.9428ZM110.603 99.3577L110.795 98.4529C104.753 98.4529 100.245 97.6914 97.195 96.2303L96.6436 97.0571L96.0922 97.8839C99.4458 99.4903 104.244 100.262 110.41 100.262L110.603 99.3577ZM96.6436 97.0571L97.2051 96.2352C94.1785 94.7283 92.3038 92.4927 91.5228 89.5269L90.603 89.9088L89.6833 90.2906C90.5756 93.679 92.728 96.2089 96.0821 97.879L96.6436 97.0571ZM90.603 89.9088L91.5228 89.5269C90.7271 86.5056 90.8034 82.6478 91.8099 77.9128H90.8849H89.9599C88.9171 82.8184 88.8056 86.9579 89.6833 90.2906L90.603 89.9088ZM90.8849 77.9128H91.8099L99.8261 40.1993H98.9011H97.9761L89.9599 77.9128H90.8849ZM98.9011 40.1993L98.7088 41.1041H112.149L112.341 40.1993L112.533 39.2945H99.0934L98.9011 40.1993ZM112.341 40.1993H111.416L103.4 77.9128H104.325H105.25L113.266 40.1993H112.341ZM104.325 77.9128H103.4C102.496 82.1647 102.808 85.3693 104.721 87.1644L105.449 86.4579L106.177 85.7514C104.821 84.479 104.384 81.9869 105.25 77.9128H104.325ZM105.449 86.4579L104.74 87.1817C106.652 88.844 110.142 89.5811 114.949 89.5811L115.141 88.6763L115.333 87.7715C110.62 87.7715 107.648 87.0297 106.157 85.7341L105.449 86.4579ZM115.141 88.6763L114.949 89.5811H131.161L131.353 88.6763L131.545 87.7715H115.333L115.141 88.6763ZM131.353 88.6763L131.161 89.5811C135.964 89.5811 139.747 88.8456 142.317 87.1743L141.905 86.4579L141.492 85.7415C139.513 87.0281 136.262 87.7715 131.545 87.7715L131.353 88.6763ZM141.905 86.4579L142.321 87.1721C145.058 85.3794 146.765 82.1718 147.67 77.9128H146.745H145.82C144.955 81.9798 143.435 84.469 141.488 85.7437L141.905 86.4579ZM146.745 77.9128H147.67L155.686 40.1993H154.761H153.836L145.82 77.9128H146.745ZM154.761 40.1993L154.569 41.1041H168.009L168.201 40.1993L168.393 39.2945H154.953L154.761 40.1993ZM168.201 40.1993H167.276L159.26 77.9128H160.185H161.11L169.126 40.1993H168.201ZM160.185 77.9128H159.26C158.253 82.6478 156.69 86.5056 154.61 89.5269L155.367 89.9088L156.124 90.2906C158.419 86.9579 160.067 82.8184 161.11 77.9128H160.185ZM155.367 89.9088L154.61 89.5269C152.568 92.4927 149.743 94.7283 146.076 96.2352L146.288 97.0571L146.5 97.879C150.564 96.2089 153.792 93.679 156.124 90.2906L155.367 89.9088ZM146.288 97.0571L146.088 96.2303C142.416 97.6914 137.584 98.4529 131.543 98.4529L131.351 99.3577L131.158 100.262C137.325 100.262 142.451 99.4903 146.488 97.8839L146.288 97.0571ZM131.351 99.3577L131.543 98.4529H110.795L110.603 99.3577L110.41 100.262H131.158L131.351 99.3577ZM167.461 98.9469H168.386L180.873 40.1993H179.948H179.023L166.536 98.9469H167.461ZM179.948 40.1993L179.756 41.1041H230.072L230.264 40.1993L230.456 39.2945H180.14L179.948 40.1993ZM230.264 40.1993L230.072 41.1041C236.136 41.1041 240.382 42.5987 242.967 45.4671L243.734 44.8005L244.501 44.134C241.558 40.8674 236.824 39.2945 230.456 39.2945L230.264 40.1993ZM243.734 44.8005L242.971 45.472C245.582 48.3121 246.342 52.6828 245.048 58.7685H245.973H246.898C248.259 52.3652 247.526 47.4239 244.497 44.1291L243.734 44.8005ZM245.973 58.7685H245.048C243.947 63.9488 241.882 67.8838 238.944 70.6845L239.538 71.2575L240.133 71.8304C243.515 68.6057 245.74 64.2148 246.898 58.7685H245.973ZM239.538 71.2575L238.944 70.6845C235.993 73.4976 232.244 75.2971 227.617 76.0346L227.581 76.9268L227.546 77.819C232.541 77.0228 236.763 75.0428 240.133 71.8304L239.538 71.2575ZM227.581 76.9268L226.693 77.4012L235.872 99.4212L236.761 98.9469L237.649 98.4725L228.47 76.4525L227.581 76.9268ZM236.761 98.9469L236.953 98.0421H221.665L221.473 98.9469L221.28 99.8517H236.568L236.761 98.9469ZM221.473 98.9469L222.369 98.4919L214.11 76.8827L213.214 77.3376L212.318 77.7926L220.577 99.4019L221.473 98.9469ZM213.214 77.3376L213.406 76.4329H185.686L185.494 77.3376L185.302 78.2424H213.022L213.214 77.3376ZM185.494 77.3376H184.569L179.976 98.9469H180.901H181.826L186.419 77.3376H185.494ZM180.901 98.9469L181.093 98.0421H167.653L167.461 98.9469L167.268 99.8517H180.708L180.901 98.9469ZM226.398 50.8807L226.59 49.9759H191.31L191.118 50.8807L190.925 51.7855H226.205L226.398 50.8807ZM191.118 50.8807H190.193L186.857 66.5741H187.782H188.707L192.043 50.8807H191.118ZM187.782 66.5741L187.587 67.4789L222.85 67.5611L223.044 66.6563L223.239 65.7515L187.976 65.6693L187.782 66.5741ZM223.044 66.6563L222.852 67.5611C225.462 67.5611 227.738 66.9218 229.557 65.5025L229.057 64.8487L228.556 64.1948C227.286 65.1857 225.555 65.7515 223.237 65.7515L223.044 66.6563ZM229.057 64.8487L229.54 65.5156C231.473 64.0598 232.662 61.7226 233.29 58.7685H232.365H231.44C230.857 61.5111 229.841 63.2273 228.573 64.1817L229.057 64.8487ZM232.365 58.7685H233.29C233.927 55.7714 233.741 53.4152 232.395 52.0074L231.641 52.6883L230.888 53.3692C231.741 54.262 232.037 55.9593 231.44 58.7685H232.365ZM231.641 52.6883L232.42 52.0345C231.204 50.6152 229.2 49.9759 226.59 49.9759L226.398 50.8807L226.205 51.7855C228.523 51.7855 230.015 52.3513 230.863 53.3422L231.641 52.6883ZM247.523 98.9469H248.448L260.901 40.3637H259.976H259.051L246.598 98.9469H247.523ZM259.976 40.3637L259.786 41.2684L310.389 41.1041L310.578 40.1993L310.768 39.2946L260.165 39.4589L259.976 40.3637ZM310.578 40.1993L310.386 41.1041C316.947 41.1041 321.323 42.4566 323.735 44.9877L324.489 44.3076L325.244 43.6274C322.436 40.6809 317.538 39.2945 310.771 39.2945L310.578 40.1993ZM324.489 44.3076L323.745 44.9987C326.203 47.4618 326.966 51.2248 325.852 56.4679H326.776H327.701C328.892 50.8653 328.131 46.5214 325.233 43.6164L324.489 44.3076ZM326.776 56.4679H325.852C324.745 61.672 322.21 65.3287 318.329 67.6394L318.7 68.3817L319.071 69.124C323.654 66.3954 326.502 62.1095 327.701 56.4679H326.776ZM318.7 68.3817L318.088 69.176C320.147 70.4148 321.481 72.045 322.134 74.0608L323.042 73.6402L323.951 73.2197C323.184 70.8534 321.622 68.9779 319.312 67.5874L318.7 68.3817ZM323.042 73.6402L322.137 74.0692C322.8 76.0315 322.82 78.6359 322.117 81.9389H323.042H323.967C324.709 78.4495 324.729 75.5215 323.948 73.2113L323.042 73.6402ZM323.042 81.9389H322.117C320.979 87.2942 318.575 91.2384 314.999 93.9242L315.481 94.5922L315.963 95.2601C320.117 92.1397 322.754 87.6483 323.967 81.9389H323.042ZM315.481 94.5922L315 93.9237C311.49 96.5558 306.535 97.9599 299.981 97.9599L299.789 98.8647L299.596 99.7695C306.371 99.7695 311.877 98.3252 315.962 95.2606L315.481 94.5922ZM299.789 98.8647L299.98 97.9599L247.714 98.0421L247.523 98.9469L247.332 99.8517L299.598 99.7695L299.789 98.8647ZM306.747 50.7164L306.939 49.8116H271.407L271.215 50.7164L271.023 51.6212H306.555L306.747 50.7164ZM271.215 50.7164H270.29L267.496 63.8627H268.421H269.346L272.14 50.7164H271.215ZM268.421 63.8627L268.228 64.7675H303.76L303.953 63.8627L304.145 62.9579H268.613L268.421 63.8627ZM303.953 63.8627L303.76 64.7675C306.429 64.7675 308.727 64.1816 310.52 62.8505C312.335 61.5032 313.441 59.5362 313.954 57.1252H313.029H312.104C311.662 59.2058 310.778 60.6076 309.567 61.5062C308.335 62.4209 306.573 62.9579 304.145 62.9579L303.953 63.8627ZM313.029 57.1252H313.954C314.446 54.8099 314.151 52.9202 312.887 51.6316C311.647 50.3659 309.598 49.8116 306.939 49.8116L306.747 50.7164L306.555 51.6212C308.992 51.6212 310.538 52.135 311.391 53.0055C312.222 53.8532 312.52 55.1679 312.104 57.1252H313.029ZM303.397 74.3797L303.59 73.4749H266.378L266.185 74.3797L265.993 75.2845H303.205L303.397 74.3797ZM266.185 74.3797H265.26L262.291 88.3477H263.216H264.141L267.11 74.3797H266.185ZM263.216 88.3477L263.024 89.2525H300.236L300.428 88.3477L300.621 87.4429H263.409L263.216 88.3477ZM300.428 88.3477L300.236 89.2525C302.914 89.2525 305.226 88.6345 307.032 87.2387C308.851 85.8339 309.966 83.7899 310.499 81.2815H309.574H308.649C308.181 83.484 307.271 84.973 306.041 85.9235C304.799 86.8831 303.039 87.4429 300.621 87.4429L300.428 88.3477ZM309.574 81.2815H310.499C311.022 78.822 310.764 76.8165 309.532 75.4403C308.312 74.0768 306.263 73.4749 303.59 73.4749L303.397 74.3797L303.205 75.2845C305.628 75.2845 307.156 75.833 307.995 76.77C308.822 77.6945 309.104 79.1398 308.649 81.2815H309.574ZM358.889 99.3577L359.081 98.4529C348.524 98.4529 341.004 95.9934 336.365 91.197L335.614 91.8807L334.863 92.5645C339.866 97.7373 347.861 100.262 358.697 100.262L358.889 99.3577ZM335.614 91.8807L336.368 91.2002C331.768 86.3794 330.412 79.2116 332.47 69.532H331.545H330.62C328.485 79.5719 329.843 87.3033 334.86 92.5613L335.614 91.8807ZM331.545 69.532H332.47C334.515 59.9085 338.905 52.7974 345.54 48.0314L345.08 47.3476L344.619 46.6639C337.376 51.8671 332.742 59.5456 330.62 69.532H331.545ZM345.08 47.3476L345.545 48.0282C352.227 43.1837 360.99 40.6933 371.946 40.6933L372.139 39.7885L372.331 38.8837C361.112 38.8837 351.835 41.4328 344.615 46.6671L345.08 47.3476ZM372.139 39.7885L371.946 40.6933H387.066L387.259 39.7885L387.451 38.8837H372.331L372.139 39.7885ZM387.259 39.7885L387.066 40.6933C398.023 40.6933 405.727 43.1837 410.35 48.0282L411.104 47.3476L411.858 46.6671C406.863 41.4328 398.67 38.8837 387.451 38.8837L387.259 39.7885ZM411.104 47.3476L410.353 48.0314C414.962 52.7974 416.329 59.9085 414.284 69.532H415.209H416.134C418.256 59.5456 416.887 51.8671 411.855 46.6639L411.104 47.3476ZM415.209 69.532H414.284C412.226 79.2116 407.823 86.3794 401.173 91.2002L401.638 91.8807L402.103 92.5613C409.356 87.3033 413.999 79.5719 416.134 69.532H415.209ZM401.638 91.8807L401.178 91.197C394.502 95.9921 385.881 98.4529 375.209 98.4529L375.017 99.3577L374.825 100.262C385.769 100.262 394.895 97.7387 402.099 92.5645L401.638 91.8807ZM375.017 99.3577L375.209 98.4529H359.081L358.889 99.3577L358.697 100.262H374.825L375.017 99.3577ZM370.792 50.4699L370.985 49.5651C364.675 49.5651 359.394 50.6745 355.222 52.9962L355.562 53.7565L355.902 54.5168C359.605 52.4563 364.478 51.3747 370.6 51.3747L370.792 50.4699ZM355.562 53.7565L355.222 52.9962C350.993 55.3491 347.903 59.0695 345.917 64.0277L346.792 64.1913L347.667 64.355C349.498 59.7821 352.255 56.5459 355.902 54.5168L355.562 53.7565ZM346.792 64.1913L346.599 65.0961H402.039L402.232 64.1913L402.424 63.2866H346.984L346.792 64.1913ZM402.232 64.1913L403.176 64.0277C403.298 59.0695 401.789 55.3491 398.561 52.9962L397.898 53.7565L397.235 54.5168C400.019 56.5459 401.399 59.7821 401.287 64.355L402.232 64.1913ZM397.898 53.7565L398.561 52.9962C395.375 50.6745 390.567 49.5651 384.257 49.5651L384.064 50.4699L383.872 51.3747C389.994 51.3747 394.408 52.4563 397.235 54.5168L397.898 53.7565ZM384.064 50.4699L384.257 49.5651H370.985L370.792 50.4699L370.6 51.3747H383.872L384.064 50.4699ZM362.923 88.6763L362.731 89.5811H375.751L375.943 88.6763L376.136 87.7715H363.116L362.923 88.6763ZM375.943 88.6763L375.751 89.5811C382.114 89.5811 387.398 88.473 391.52 86.1464L391.174 85.3898L390.827 84.6331C387.186 86.6886 382.317 87.7715 376.136 87.7715L375.943 88.6763ZM391.174 85.3898L391.514 86.15C395.746 83.7952 398.841 80.0447 400.837 75.0346L399.961 74.8727L399.086 74.7109C397.241 79.3413 394.477 82.6022 390.834 84.6295L391.174 85.3898ZM399.961 74.8727L400.154 73.9679H344.714L344.521 74.8727L344.329 75.7775H399.769L399.961 74.8727ZM344.521 74.8727L343.577 75.0346C343.443 80.0447 344.944 83.7952 348.175 86.15L348.838 85.3898L349.501 84.6295C346.719 82.6022 345.342 79.3413 345.466 74.7109L344.521 74.8727ZM348.838 85.3898L348.175 86.15C351.363 88.4738 356.259 89.5811 362.731 89.5811L362.923 88.6763L363.116 87.7715C356.82 87.7715 352.325 86.6879 349.501 84.6295L348.838 85.3898ZM450.76 69.9428H451.685L458.007 40.1993H457.082H456.157L449.835 69.9428H450.76ZM457.082 40.1993L456.89 41.1041H530.81L531.002 40.1993L531.195 39.2945H457.275L457.082 40.1993ZM531.002 40.1993H530.077L523.755 69.9428H524.68H525.605L531.927 40.1993H531.002ZM524.68 69.9428L524.873 69.0381H511.265L511.072 69.9428L510.88 70.8476H524.488L524.68 69.9428ZM511.072 69.9428H511.997L516.049 50.8807H515.124H514.199L510.147 69.9428H511.072ZM515.124 50.8807L515.316 49.9759H497.004L496.812 50.8807L496.62 51.7855H514.932L515.124 50.8807ZM496.812 50.8807H495.887L485.67 98.9469H486.595H487.52L497.737 50.8807H496.812ZM486.595 98.9469L486.787 98.0421H473.347L473.155 98.9469L472.963 99.8517H486.403L486.595 98.9469ZM473.155 98.9469H474.08L484.297 50.8807H483.372H482.447L472.23 98.9469H473.155ZM483.372 50.8807L483.564 49.9759H468.612L468.42 50.8807L468.228 51.7855H483.18L483.372 50.8807ZM468.42 50.8807H467.495L463.443 69.9428H464.368H465.293L469.345 50.8807H468.42ZM464.368 69.9428L464.56 69.0381H450.952L450.76 69.9428L450.568 70.8476H464.176L464.368 69.9428ZM552.341 99.3577L552.533 98.4529C546.492 98.4529 541.984 97.6914 538.933 96.2303L538.382 97.0571L537.83 97.8839C541.184 99.4903 545.982 100.262 552.149 100.262L552.341 99.3577ZM538.382 97.0571L538.943 96.2352C535.917 94.7283 534.042 92.4927 533.261 89.5269L532.341 89.9088L531.422 90.2906C532.314 93.679 534.466 96.2089 537.82 97.879L538.382 97.0571ZM532.341 89.9088L533.261 89.5269C532.465 86.5056 532.542 82.6478 533.548 77.9128H532.623H531.698C530.655 82.8184 530.544 86.9579 531.422 90.2906L532.341 89.9088ZM532.623 77.9128H533.548L541.564 40.1993H540.639H539.714L531.698 77.9128H532.623ZM540.639 40.1993L540.447 41.1041H553.887L554.079 40.1993L554.272 39.2945H540.832L540.639 40.1993ZM554.079 40.1993H553.154L545.138 77.9128H546.063H546.988L555.004 40.1993H554.079ZM546.063 77.9128H545.138C544.234 82.1647 544.546 85.3693 546.459 87.1644L547.187 86.4579L547.915 85.7514C546.559 84.479 546.122 81.9869 546.988 77.9128H546.063ZM547.187 86.4579L546.478 87.1817C548.391 88.844 551.88 89.5811 556.687 89.5811L556.879 88.6763L557.072 87.7715C552.359 87.7715 549.386 87.0297 547.896 85.7341L547.187 86.4579ZM556.879 88.6763L556.687 89.5811H572.899L573.091 88.6763L573.284 87.7715H557.072L556.879 88.6763ZM573.091 88.6763L572.899 89.5811C577.702 89.5811 581.485 88.8456 584.056 87.1743L583.643 86.4579L583.23 85.7415C581.252 87.0281 578.001 87.7715 573.284 87.7715L573.091 88.6763ZM583.643 86.4579L584.059 87.1721C586.796 85.3794 588.503 82.1718 589.408 77.9128H588.483H587.558C586.694 81.9798 585.173 84.469 583.227 85.7437L583.643 86.4579ZM588.483 77.9128H589.408L597.424 40.1993H596.499H595.574L587.558 77.9128H588.483ZM596.499 40.1993L596.307 41.1041H609.747L609.939 40.1993L610.132 39.2945H596.692L596.499 40.1993ZM609.939 40.1993H609.014L600.998 77.9128H601.923H602.848L610.864 40.1993H609.939ZM601.923 77.9128H600.998C599.992 82.6478 598.428 86.5056 596.348 89.5269L597.105 89.9088L597.863 90.2906C600.157 86.9579 601.805 82.8184 602.848 77.9128H601.923ZM597.105 89.9088L596.348 89.5269C594.306 92.4927 591.481 94.7283 587.814 96.2352L588.026 97.0571L588.238 97.879C592.302 96.2089 595.53 93.679 597.863 90.2906L597.105 89.9088ZM588.026 97.0571L587.826 96.2303C584.154 97.6914 579.323 98.4529 573.281 98.4529L573.089 99.3577L572.897 100.262C579.063 100.262 584.189 99.4903 588.226 97.8839L588.026 97.0571ZM573.089 99.3577L573.281 98.4529H552.533L552.341 99.3577L552.149 100.262H572.897L573.089 99.3577ZM609.199 98.9469H610.124L622.611 40.1993H621.686H620.761L608.274 98.9469H609.199ZM621.686 40.1993L621.494 41.1041H635.102L635.294 40.1993L635.487 39.2945H621.879L621.686 40.1993ZM635.294 40.1993L634.5 40.8341L668.027 83.0666L668.821 82.4318L669.616 81.7971L636.088 39.5646L635.294 40.1993ZM668.821 82.4318H669.746L678.723 40.1993H677.798H676.873L667.896 82.4318H668.821ZM677.798 40.1993L677.606 41.1041H691.046L691.238 40.1993L691.431 39.2945H677.991L677.798 40.1993ZM691.238 40.1993H690.313L677.826 98.9469H678.751H679.676L692.163 40.1993H691.238ZM678.751 98.9469L678.943 98.0421H665.335L665.143 98.9469L664.951 99.8517H678.559L678.751 98.9469ZM665.143 98.9469L665.938 98.3128L632.428 55.9981L631.633 56.6322L630.839 57.2663L664.348 99.581L665.143 98.9469ZM631.633 56.6322H630.708L621.714 98.9469H622.639H623.564L632.558 56.6322H631.633ZM622.639 98.9469L622.831 98.0421H609.391L609.199 98.9469L609.007 99.8517H622.447L622.639 98.9469ZM690.492 98.9469H691.417L703.904 40.1993H702.979H702.054L689.567 98.9469H690.492ZM702.979 40.1993L702.787 41.1041H768.643L768.835 40.1993L769.028 39.2945H703.172L702.979 40.1993ZM768.835 40.1993H767.91L765.64 50.8807H766.565H767.49L769.76 40.1993H768.835ZM766.565 50.8807L766.757 49.9759H714.341L714.149 50.8807L713.957 51.7855H766.373L766.565 50.8807ZM714.149 50.8807H713.224L710.464 63.8627H711.389H712.314L715.074 50.8807H714.149ZM711.389 63.8627L711.197 64.7675H758.741L758.933 63.8627L759.126 62.9579H711.582L711.389 63.8627ZM758.933 63.8627H758.008L755.738 74.5441H756.663H757.588L759.858 63.8627H758.933ZM756.663 74.5441L756.855 73.6393H709.311L709.119 74.5441L708.927 75.4488H756.471L756.663 74.5441ZM709.119 74.5441H708.194L705.277 88.2655H706.202H707.127L710.044 74.5441H709.119ZM706.202 88.2655L706.01 89.1703H758.426L758.618 88.2655L758.811 87.3607H706.395L706.202 88.2655ZM758.618 88.2655H757.693L755.423 98.9469H756.348H757.273L759.543 88.2655H758.618ZM756.348 98.9469L756.54 98.0421H690.684L690.492 98.9469L690.3 99.8517H756.156L756.348 98.9469Z" fill="url(#paint3_linear_32_539)"/>
<rect x="131.582" y="10.1348" width="428.077" height="3" fill="url(#paint4_linear_32_539)"/>
<rect x="129.159" y="19.827" width="266.538" height="3" fill="url(#paint5_linear_32_539)"/>
</g>
<defs>
<filter id="filter0_d_32_539" x="-6.64881" y="-1.17294" width="784.506" height="112.743" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="3.23077"/>
<feGaussianBlur stdDeviation="4.03846"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.85 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_32_539"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_32_539" result="shape"/>
</filter>
<linearGradient id="paint0_linear_32_539" x1="75.5895" y1="-2.08777" x2="75.5895" y2="39.9726" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="0.27" stop-color="white"/>
<stop offset="0.52" stop-color="#C2C2C2"/>
<stop offset="0.56" stop-color="#9C9C9C"/>
<stop offset="0.6" stop-color="#D4D4D4"/>
<stop offset="0.85" stop-color="white"/>
<stop offset="1" stop-color="#D8D8D8"/>
</linearGradient>
<linearGradient id="paint1_linear_32_539" x1="66.6493" y1="39.9726" x2="66.6493" y2="-2.08777" gradientUnits="userSpaceOnUse">
<stop offset="0.254519"/>
<stop offset="0.625532" stop-color="#656565"/>
<stop offset="0.702058" stop-color="#D4D4D4"/>
<stop offset="0.837605" stop-color="#9C9C9C"/>
<stop offset="1"/>
</linearGradient>
<linearGradient id="paint2_linear_32_539" x1="374.795" y1="121.444" x2="374.795" y2="22.6514" gradientUnits="userSpaceOnUse">
<stop offset="0.257234" stop-color="#DCDCDC"/>
<stop offset="0.371486" stop-color="white"/>
<stop offset="0.488311" stop-color="#C2C2C2"/>
<stop offset="0.519359" stop-color="#9C9C9C"/>
<stop offset="0.565741" stop-color="#E3E7E9"/>
<stop offset="0.85" stop-color="white"/>
<stop offset="0.889423" stop-color="#D8D8D8"/>
</linearGradient>
<linearGradient id="paint3_linear_32_539" x1="395.794" y1="22.6514" x2="395.794" y2="121.444" gradientUnits="userSpaceOnUse">
<stop offset="0.207096" stop-color="#C2C2C2"/>
<stop offset="0.338983" stop-color="#878787"/>
<stop offset="0.420385" stop-color="#9C9C9C"/>
<stop offset="0.649252"/>
<stop offset="0.76063" stop-color="#525252"/>
</linearGradient>
<linearGradient id="paint4_linear_32_539" x1="131.582" y1="11.6348" x2="559.659" y2="11.6348" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="0.58" stop-color="#ECECEC" stop-opacity="0.8"/>
<stop offset="1" stop-color="white" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint5_linear_32_539" x1="129.159" y1="21.327" x2="395.697" y2="21.327" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="0.58" stop-color="#ECECEC" stop-opacity="0.8"/>
<stop offset="1" stop-color="white" stop-opacity="0"/>
</linearGradient>
</defs>
</svg>`
 },
 gesture: {
  x:25, y:15, width:313, height:45,
  svg:`<svg width="313" height="45" viewBox="0 0 313 45" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.1788 7.15188L13.6626 0.171137H31.0115L29.5277 7.15188H26.3339L27.2848 2.67803H22.9871L20.5892 13.9591H17.4349L19.8327 2.67803H16.3235L15.3726 7.15188H12.1788ZM30.3426 13.9591L33.2733 0.171137H36.4276L35.2266 5.8213H45.1628L46.3638 0.171137H49.5181L46.5874 13.9591H43.4331L44.63 8.3282H34.6938L33.4969 13.9591H30.3426ZM49.3448 13.9591L52.2756 0.171137H67.7318L67.199 2.67803H54.897L54.2494 5.72488H65.4079L64.875 8.23178H53.7166L53.032 11.4522H65.334L64.8011 13.9591H49.3448Z" fill="url(#paint0_linear_34_154)"/>
<path d="M12.1788 7.15188H12.0038C11.9837 7.24642 12.0458 7.32306 12.1424 7.32306L12.1788 7.15188ZM13.6626 0.171137L13.699 -3.81609e-05C13.6023 -3.81609e-05 13.5077 0.0765998 13.4876 0.171137H13.6626ZM31.0115 0.171137H31.1865C31.2066 0.0765998 31.1445 -3.81609e-05 31.0479 -3.81609e-05L31.0115 0.171137ZM29.5277 7.15188L29.4913 7.32306C29.5879 7.32306 29.6826 7.24642 29.7027 7.15188H29.5277ZM26.3339 7.15188H26.1589C26.1388 7.24642 26.2009 7.32306 26.2975 7.32306L26.3339 7.15188ZM27.2848 2.67803H27.4598C27.4799 2.5835 27.4179 2.50686 27.3212 2.50686L27.2848 2.67803ZM22.9871 2.67803L23.0234 2.50686C22.9268 2.50686 22.8322 2.5835 22.8121 2.67803H22.9871ZM20.5892 13.9591L20.5528 14.1302C20.6495 14.1302 20.7441 14.0536 20.7642 13.9591H20.5892ZM17.4349 13.9591H17.2599C17.2398 14.0536 17.3018 14.1302 17.3985 14.1302L17.4349 13.9591ZM19.8327 2.67803H20.0077C20.0278 2.5835 19.9658 2.50686 19.8691 2.50686L19.8327 2.67803ZM16.3235 2.67803L16.3599 2.50686C16.2632 2.50686 16.1686 2.5835 16.1485 2.67803H16.3235ZM15.3726 7.15188L15.3362 7.32306C15.4328 7.32306 15.5275 7.24642 15.5476 7.15188H15.3726ZM30.3426 13.9591H30.1676C30.1475 14.0536 30.2095 14.1302 30.3062 14.1302L30.3426 13.9591ZM33.2733 0.171137L33.3097 -3.81609e-05C33.213 -3.81609e-05 33.1184 0.0765998 33.0983 0.171137H33.2733ZM36.4276 0.171137H36.6026C36.6227 0.0765998 36.5606 -3.81609e-05 36.464 -3.81609e-05L36.4276 0.171137ZM35.2266 5.8213H35.0516C35.0315 5.91584 35.0936 5.99247 35.1902 5.99247L35.2266 5.8213ZM45.1628 5.8213L45.1264 5.99247C45.2231 5.99247 45.3177 5.91584 45.3378 5.8213H45.1628ZM46.3638 0.171137L46.4002 -3.81609e-05C46.3035 -3.81609e-05 46.2089 0.0765998 46.1888 0.171137H46.3638ZM49.5181 0.171137H49.6931C49.7132 0.0765998 49.6512 -3.81609e-05 49.5545 -3.81609e-05L49.5181 0.171137ZM46.5874 13.9591L46.551 14.1302C46.6477 14.1302 46.7423 14.0536 46.7624 13.9591H46.5874ZM43.4331 13.9591H43.2581C43.238 14.0536 43.3 14.1302 43.3967 14.1302L43.4331 13.9591ZM44.63 8.3282H44.8049C44.825 8.23366 44.763 8.15702 44.6663 8.15702L44.63 8.3282ZM34.6938 8.3282L34.7302 8.15702C34.6335 8.15702 34.5389 8.23366 34.5188 8.3282H34.6938ZM33.4969 13.9591L33.4605 14.1302C33.5572 14.1302 33.6518 14.0536 33.6719 13.9591H33.4969ZM49.3448 13.9591H49.1698C49.1497 14.0536 49.2118 14.1302 49.3085 14.1302L49.3448 13.9591ZM52.2756 0.171137L52.3119 -3.81609e-05C52.2153 -3.81609e-05 52.1207 0.0765998 52.1006 0.171137H52.2756ZM67.7318 0.171137H67.9068C67.9269 0.0765998 67.8649 -3.81609e-05 67.7682 -3.81609e-05L67.7318 0.171137ZM67.199 2.67803L67.1626 2.84921C67.2592 2.84921 67.3539 2.77257 67.374 2.67803H67.199ZM54.897 2.67803L54.9334 2.50686C54.8368 2.50686 54.7421 2.5835 54.722 2.67803H54.897ZM54.2494 5.72488H54.0744C54.0543 5.81942 54.1164 5.89606 54.213 5.89606L54.2494 5.72488ZM65.4079 5.72488H65.5829C65.603 5.63034 65.5409 5.5537 65.4443 5.5537L65.4079 5.72488ZM64.875 8.23178L64.8387 8.40295C64.9353 8.40295 65.0299 8.32631 65.05 8.23178H64.875ZM53.7166 8.23178L53.7529 8.0606C53.6563 8.0606 53.5617 8.13724 53.5416 8.23178H53.7166ZM53.032 11.4522H52.857C52.8369 11.5467 52.899 11.6234 52.9957 11.6234L53.032 11.4522ZM65.334 11.4522H65.509C65.5291 11.3576 65.467 11.281 65.3704 11.281L65.334 11.4522ZM64.8011 13.9591L64.7647 14.1302C64.8614 14.1302 64.956 14.0536 64.9761 13.9591H64.8011ZM12.1788 7.15188H12.3538L13.8376 0.171137H13.6626H13.4876L12.0038 7.15188H12.1788ZM13.6626 0.171137L13.6262 0.342313H30.9751L31.0115 0.171137L31.0479 -3.81609e-05H13.699L13.6626 0.171137ZM31.0115 0.171137H30.8365L29.3527 7.15188H29.5277H29.7027L31.1865 0.171137H31.0115ZM29.5277 7.15188L29.5641 6.98071H26.3703L26.3339 7.15188L26.2975 7.32306H29.4913L29.5277 7.15188ZM26.3339 7.15188H26.5089L27.4598 2.67803H27.2848H27.1098L26.1589 7.15188H26.3339ZM27.2848 2.67803L27.3212 2.50686H23.0234L22.9871 2.67803L22.9507 2.84921H27.2485L27.2848 2.67803ZM22.9871 2.67803H22.8121L20.4142 13.9591H20.5892H20.7642L23.1621 2.67803H22.9871ZM20.5892 13.9591L20.6256 13.7879H17.4712L17.4349 13.9591L17.3985 14.1302H20.5528L20.5892 13.9591ZM17.4349 13.9591H17.6099L20.0077 2.67803H19.8327H19.6577L17.2599 13.9591H17.4349ZM19.8327 2.67803L19.8691 2.50686H16.3599L16.3235 2.67803L16.2871 2.84921H19.7963L19.8327 2.67803ZM16.3235 2.67803H16.1485L15.1976 7.15188H15.3726H15.5476L16.4985 2.67803H16.3235ZM15.3726 7.15188L15.4089 6.98071H12.2152L12.1788 7.15188L12.1424 7.32306H15.3362L15.3726 7.15188ZM30.3426 13.9591H30.5176L33.4483 0.171137H33.2733H33.0983L30.1676 13.9591H30.3426ZM33.2733 0.171137L33.2369 0.342313H36.3912L36.4276 0.171137L36.464 -3.81609e-05H33.3097L33.2733 0.171137ZM36.4276 0.171137H36.2526L35.0516 5.8213H35.2266H35.4016L36.6026 0.171137H36.4276ZM35.2266 5.8213L35.1902 5.99247H45.1264L45.1628 5.8213L45.1992 5.65012H35.263L35.2266 5.8213ZM45.1628 5.8213H45.3378L46.5388 0.171137H46.3638H46.1888L44.9878 5.8213H45.1628ZM46.3638 0.171137L46.3274 0.342313H49.4817L49.5181 0.171137L49.5545 -3.81609e-05H46.4002L46.3638 0.171137ZM49.5181 0.171137H49.3431L46.4124 13.9591H46.5874H46.7624L49.6931 0.171137H49.5181ZM46.5874 13.9591L46.6238 13.7879H43.4695L43.4331 13.9591L43.3967 14.1302H46.551L46.5874 13.9591ZM43.4331 13.9591H43.6081L44.8049 8.3282H44.63H44.455L43.2581 13.9591H43.4331ZM44.63 8.3282L44.6663 8.15702H34.7302L34.6938 8.3282L34.6574 8.49937H44.5936L44.63 8.3282ZM34.6938 8.3282H34.5188L33.3219 13.9591H33.4969H33.6719L34.8688 8.3282H34.6938ZM33.4969 13.9591L33.5333 13.7879H30.3789L30.3426 13.9591L30.3062 14.1302H33.4605L33.4969 13.9591ZM49.3448 13.9591H49.5198L52.4506 0.171137H52.2756H52.1006L49.1698 13.9591H49.3448ZM52.2756 0.171137L52.2392 0.342313H67.6954L67.7318 0.171137L67.7682 -3.81609e-05H52.3119L52.2756 0.171137ZM67.7318 0.171137H67.5568L67.024 2.67803H67.199H67.374L67.9068 0.171137H67.7318ZM67.199 2.67803L67.2354 2.50686H54.9334L54.897 2.67803L54.8607 2.84921H67.1626L67.199 2.67803ZM54.897 2.67803H54.722L54.0744 5.72488H54.2494H54.4244L55.072 2.67803H54.897ZM54.2494 5.72488L54.213 5.89606H65.3715L65.4079 5.72488L65.4443 5.5537H54.2858L54.2494 5.72488ZM65.4079 5.72488H65.2329L64.7 8.23178H64.875H65.05L65.5829 5.72488H65.4079ZM64.875 8.23178L64.9114 8.0606H53.7529L53.7166 8.23178L53.6802 8.40295H64.8387L64.875 8.23178ZM53.7166 8.23178H53.5416L52.857 11.4522H53.032H53.207L53.8916 8.23178H53.7166ZM53.032 11.4522L52.9957 11.6234H65.2976L65.334 11.4522L65.3704 11.281H53.0684L53.032 11.4522ZM65.334 11.4522H65.159L64.6261 13.9591H64.8011H64.9761L65.509 11.4522H65.334ZM64.8011 13.9591L64.8375 13.7879H49.3812L49.3448 13.9591L49.3085 14.1302H64.7647L64.8011 13.9591Z" fill="#121214" fill-opacity="0.8"/>
<path d="M0.306471 30.5339L2.8728 18.4603H32.8787L30.3124 30.5339H24.7886L26.4333 22.7961H19L14.8528 42.3073H9.39714L13.5444 22.7961H7.475L5.83029 30.5339H0.306471ZM41.5405 42.4741C39.0628 42.4741 37.174 42.1628 35.8742 41.5402C34.5792 40.8954 33.7619 39.9282 33.4222 38.6385C33.0826 37.3489 33.1207 35.7258 33.5366 33.7691L36.7906 18.4603H42.2462L38.9922 33.7691C38.6331 35.4589 38.7851 36.6152 39.4484 37.2377C40.1391 37.8381 41.4506 38.1383 43.3828 38.1383H49.9636C51.8958 38.1383 53.3235 37.8381 54.2467 37.2377C55.1974 36.6152 55.8524 35.4589 56.2116 33.7691L59.4655 18.4603H64.9212L61.6672 33.7691C61.2513 35.7258 60.5994 37.3489 59.7115 38.6385C58.8236 39.9282 57.5951 40.8954 56.0259 41.5402C54.4615 42.1628 52.4404 42.4741 49.9626 42.4741H41.5405ZM64.6207 42.3073L69.6895 18.4603H90.114C92.6372 18.4603 94.4598 19.0828 95.5818 20.328C96.7265 21.5732 97.0294 23.4631 96.4906 25.9979C96.0322 28.1547 95.1615 29.8446 93.8787 31.0675C92.5958 32.2904 90.9779 33.0576 89.025 33.3688L92.7512 42.3073H86.5454L83.193 33.5356H71.9408L70.0763 42.3073H64.6207ZM88.5445 22.7961H74.2235L72.8695 29.1664L87.1834 29.1998C88.1836 29.1998 88.9971 28.9552 89.6239 28.466C90.2734 27.9769 90.7211 27.1542 90.9668 25.9979C91.2173 24.8195 91.1194 23.9968 90.6731 23.5298C90.2542 23.0407 89.5447 22.7961 88.5445 22.7961ZM97.12 42.3073L102.175 18.527L122.716 18.4603C125.421 18.4603 127.303 19.0161 128.362 20.1279C129.449 21.2174 129.759 22.8628 129.291 25.0641C128.823 27.2653 127.73 28.8774 126.012 29.9002C126.899 30.4338 127.487 31.1453 127.775 32.0347C128.068 32.9019 128.068 34.0248 127.775 35.4033C127.298 37.6491 126.275 39.3612 124.706 40.5396C123.164 41.6959 121.041 42.274 118.336 42.274L97.12 42.3073ZM121.16 22.7294H106.737L105.603 28.0658H120.026C122.095 28.0658 123.323 27.1542 123.71 25.3309C124.079 23.5966 123.229 22.7294 121.16 22.7294ZM119.801 32.3349H104.695L103.49 38.0048H118.595C120.664 38.0048 121.901 37.0487 122.308 35.1365C122.705 33.2688 121.869 32.3349 119.801 32.3349ZM142.326 42.4741C137.984 42.4741 134.835 41.4624 132.878 39.439C130.926 37.3934 130.375 34.3694 131.226 30.3671C132.072 26.387 133.904 23.3853 136.721 21.3619C139.542 19.3163 143.203 18.2935 147.704 18.2935H153.842C158.343 18.2935 161.569 19.3163 163.521 21.3619C165.478 23.3853 166.033 26.387 165.187 30.3671C164.337 34.3694 162.501 37.3934 159.679 39.439C156.862 41.4624 153.26 42.4741 148.873 42.4741H142.326ZM147.158 22.6293C144.635 22.6293 142.574 23.074 140.975 23.9634C139.377 24.8528 138.19 26.2648 137.415 28.1992H159.92C159.967 26.2648 159.381 24.8528 158.161 23.9634C156.94 23.074 155.068 22.6293 152.545 22.6293H147.158ZM143.964 38.1383H149.249C151.795 38.1383 153.856 37.6936 155.431 36.8042C157.03 35.9147 158.219 34.4917 158.998 32.535H136.494C136.442 34.4917 137.026 35.9147 138.246 36.8042C139.466 37.6936 141.372 38.1383 143.964 38.1383ZM179.619 30.5339L182.185 18.4603H212.191L209.625 30.5339H204.101L205.746 22.7961H198.312L194.165 42.3073H188.709L192.857 22.7961H186.787L185.143 30.5339H179.619ZM220.853 42.4741C218.375 42.4741 216.486 42.1628 215.186 41.5402C213.891 40.8954 213.074 39.9282 212.734 38.6385C212.395 37.3489 212.433 35.7258 212.849 33.7691L216.103 18.4603H221.558L218.304 33.7691C217.945 35.4589 218.097 36.6152 218.761 37.2377C219.451 37.8381 220.763 38.1383 222.695 38.1383H229.276C231.208 38.1383 232.636 37.8381 233.559 37.2377C234.51 36.6152 235.165 35.4589 235.524 33.7691L238.778 18.4603H244.233L240.979 33.7691C240.563 35.7258 239.912 37.3489 239.024 38.6385C238.136 39.9282 236.907 40.8954 235.338 41.5402C233.774 42.1628 231.753 42.4741 229.275 42.4741H220.853ZM243.933 42.3073L249.002 18.4603H254.526L268.135 35.6035L271.779 18.4603H277.235L272.166 42.3073H266.642L253.04 25.1308L249.389 42.3073H243.933ZM276.932 42.3073L282.001 18.4603H308.733L307.811 22.7961H286.535L285.414 28.0658H304.714L303.792 32.4016H284.493L283.309 37.9715H304.586L303.664 42.3073H276.932Z" fill="url(#paint1_linear_34_154)"/>
<path d="M0.306471 30.5339H0.00647058C-0.0279774 30.6959 0.0784115 30.8273 0.244097 30.8273L0.306471 30.5339ZM2.8728 18.4603L2.93517 18.1668C2.76948 18.1668 2.60724 18.2982 2.5728 18.4603H2.8728ZM32.8787 18.4603H33.1787C33.2132 18.2982 33.1068 18.1668 32.9411 18.1668L32.8787 18.4603ZM30.3124 30.5339L30.25 30.8273C30.4157 30.8273 30.5779 30.6959 30.6124 30.5339H30.3124ZM24.7886 30.5339H24.4886C24.4541 30.6959 24.5605 30.8273 24.7262 30.8273L24.7886 30.5339ZM26.4333 22.7961H26.7333C26.7677 22.634 26.6613 22.5026 26.4957 22.5026L26.4333 22.7961ZM19 22.7961L19.0624 22.5026C18.8967 22.5026 18.7345 22.634 18.7 22.7961H19ZM14.8528 42.3073L14.7904 42.6008C14.9561 42.6008 15.1183 42.4694 15.1528 42.3073H14.8528ZM9.39714 42.3073H9.09714C9.0627 42.4694 9.16908 42.6008 9.33477 42.6008L9.39714 42.3073ZM13.5444 22.7961H13.8444C13.8788 22.634 13.7724 22.5026 13.6068 22.5026L13.5444 22.7961ZM7.475 22.7961L7.53738 22.5026C7.37169 22.5026 7.20945 22.634 7.175 22.7961H7.475ZM5.83029 30.5339L5.76791 30.8273C5.9336 30.8273 6.09584 30.6959 6.13029 30.5339H5.83029ZM35.8742 41.5402L35.6921 41.8068L35.6954 41.8084L35.8742 41.5402ZM36.7906 18.4603L36.853 18.1668C36.6873 18.1668 36.5251 18.2982 36.4906 18.4603H36.7906ZM42.2462 18.4603H42.5462C42.5807 18.2982 42.4743 18.1668 42.3086 18.1668L42.2462 18.4603ZM39.4484 37.2377L39.2121 37.467L39.2185 37.4725L39.4484 37.2377ZM54.2467 37.2377L54.3806 37.4701L54.3817 37.4694L54.2467 37.2377ZM59.4655 18.4603L59.5279 18.1668C59.3622 18.1668 59.2 18.2982 59.1655 18.4603H59.4655ZM64.9212 18.4603H65.2212C65.2556 18.2982 65.1492 18.1668 64.9835 18.1668L64.9212 18.4603ZM56.0259 41.5402L56.0908 41.8084L56.0947 41.8068L56.0259 41.5402ZM64.6207 42.3073H64.3207C64.2862 42.4694 64.3926 42.6008 64.5583 42.6008L64.6207 42.3073ZM69.6895 18.4603L69.7519 18.1668C69.5862 18.1668 69.424 18.2982 69.3895 18.4603H69.6895ZM95.5818 20.328L95.3329 20.5442L95.3344 20.5458L95.5818 20.328ZM89.025 33.3688L89.0366 33.0795C88.9348 33.0957 88.8377 33.1587 88.7776 33.2476C88.7175 33.3365 88.7022 33.4396 88.7369 33.5227L89.025 33.3688ZM92.7512 42.3073L92.6888 42.6008C92.7975 42.6008 92.9099 42.5433 92.9827 42.4504C93.0554 42.3576 93.0771 42.244 93.0394 42.1535L92.7512 42.3073ZM86.5454 42.3073L86.2548 42.4549C86.2893 42.5452 86.3762 42.6008 86.4831 42.6008L86.5454 42.3073ZM83.193 33.5356L83.4837 33.388C83.4491 33.2977 83.3622 33.2422 83.2554 33.2422L83.193 33.5356ZM71.9408 33.5356L72.0031 33.2422C71.8375 33.2422 71.6752 33.3735 71.6408 33.5356H71.9408ZM70.0763 42.3073L70.0139 42.6008C70.1796 42.6008 70.3418 42.4694 70.3763 42.3073H70.0763ZM74.2235 22.7961L74.2859 22.5026C74.1202 22.5026 73.958 22.634 73.9235 22.7961H74.2235ZM72.8695 29.1664H72.5695C72.5351 29.3282 72.641 29.4595 72.8064 29.4599L72.8695 29.1664ZM87.1834 29.1998L87.1203 29.4932H87.121L87.1834 29.1998ZM89.6239 28.466L89.4671 28.2497L89.4616 28.254L89.6239 28.466ZM90.6731 23.5298L90.4204 23.7421L90.4286 23.7507L90.6731 23.5298ZM97.12 42.3073H96.82C96.8034 42.3852 96.8192 42.4599 96.8639 42.515C96.9085 42.57 96.9784 42.6009 97.0581 42.6008L97.12 42.3073ZM102.175 18.527L102.236 18.2335C102.071 18.2341 101.909 18.3653 101.875 18.527H102.175ZM122.716 18.4603L122.778 18.1668L122.777 18.1668L122.716 18.4603ZM128.362 20.1279L128.118 20.3485L128.121 20.3521L128.362 20.1279ZM126.012 29.9002L125.892 29.6594C125.794 29.7176 125.725 29.8147 125.709 29.9162C125.693 30.0177 125.733 30.1091 125.814 30.1578L126.012 29.9002ZM127.775 32.0347L127.48 32.1711L127.481 32.1739L127.775 32.0347ZM124.706 40.5396L124.862 40.7564L124.862 40.7563L124.706 40.5396ZM118.336 42.274L118.398 41.9805L118.398 41.9805L118.336 42.274ZM106.737 22.7294L106.799 22.4359C106.634 22.4359 106.471 22.5673 106.437 22.7294H106.737ZM105.603 28.0658H105.303C105.268 28.2279 105.375 28.3592 105.54 28.3592L105.603 28.0658ZM104.695 32.3349L104.758 32.0415C104.592 32.0415 104.43 32.1728 104.395 32.3349H104.695ZM103.49 38.0048H103.19C103.156 38.1669 103.262 38.2983 103.428 38.2983L103.49 38.0048ZM132.878 39.439L132.634 39.6597L132.635 39.6608L132.878 39.439ZM136.721 21.3619L136.87 21.5837L136.871 21.5826L136.721 21.3619ZM163.521 21.3619L163.277 21.5826L163.278 21.5837L163.521 21.3619ZM159.679 39.439L159.828 39.6608L159.83 39.6597L159.679 39.439ZM140.975 23.9634L141.086 24.21V24.21L140.975 23.9634ZM137.415 28.1992L137.132 28.1461C137.097 28.2318 137.102 28.3201 137.145 28.387C137.188 28.4539 137.264 28.4926 137.353 28.4926L137.415 28.1992ZM159.92 28.1992L159.857 28.4926C159.947 28.4926 160.039 28.4539 160.11 28.387C160.182 28.3201 160.224 28.2318 160.226 28.1461L159.92 28.1992ZM158.161 23.9634L157.946 24.21V24.21L158.161 23.9634ZM155.431 36.8042L155.321 36.5576L155.319 36.5588L155.431 36.8042ZM158.998 32.535L159.282 32.5875C159.316 32.5019 159.311 32.4138 159.269 32.347C159.226 32.2802 159.15 32.2416 159.061 32.2416L158.998 32.535ZM136.494 32.535L136.556 32.2416C136.467 32.2416 136.375 32.2802 136.303 32.347C136.232 32.4138 136.19 32.5019 136.187 32.5875L136.494 32.535ZM179.619 30.5339H179.319C179.284 30.6959 179.391 30.8273 179.556 30.8273L179.619 30.5339ZM182.185 18.4603L182.247 18.1668C182.082 18.1668 181.919 18.2982 181.885 18.4603H182.185ZM212.191 18.4603H212.491C212.525 18.2982 212.419 18.1668 212.253 18.1668L212.191 18.4603ZM209.625 30.5339L209.562 30.8273C209.728 30.8273 209.89 30.6959 209.925 30.5339H209.625ZM204.101 30.5339H203.801C203.766 30.6959 203.873 30.8273 204.038 30.8273L204.101 30.5339ZM205.746 22.7961H206.046C206.08 22.634 205.974 22.5026 205.808 22.5026L205.746 22.7961ZM198.312 22.7961L198.375 22.5026C198.209 22.5026 198.047 22.634 198.012 22.7961H198.312ZM194.165 42.3073L194.103 42.6008C194.268 42.6008 194.431 42.4694 194.465 42.3073H194.165ZM188.709 42.3073H188.409C188.375 42.4694 188.481 42.6008 188.647 42.6008L188.709 42.3073ZM192.857 22.7961H193.157C193.191 22.634 193.085 22.5026 192.919 22.5026L192.857 22.7961ZM186.787 22.7961L186.85 22.5026C186.684 22.5026 186.522 22.634 186.487 22.7961H186.787ZM185.143 30.5339L185.08 30.8273C185.246 30.8273 185.408 30.6959 185.443 30.5339H185.143ZM215.186 41.5402L215.004 41.8068L215.008 41.8084L215.186 41.5402ZM216.103 18.4603L216.165 18.1668C216 18.1668 215.837 18.2982 215.803 18.4603H216.103ZM221.558 18.4603H221.858C221.893 18.2982 221.787 18.1668 221.621 18.1668L221.558 18.4603ZM218.761 37.2377L218.524 37.467L218.531 37.4725L218.761 37.2377ZM233.559 37.2377L233.693 37.4701L233.694 37.4694L233.559 37.2377ZM238.778 18.4603L238.84 18.1668C238.674 18.1668 238.512 18.2982 238.478 18.4603H238.778ZM244.233 18.4603H244.533C244.568 18.2982 244.461 18.1668 244.296 18.1668L244.233 18.4603ZM235.338 41.5402L235.403 41.8084L235.407 41.8068L235.338 41.5402ZM243.933 42.3073H243.633C243.598 42.4694 243.705 42.6008 243.871 42.6008L243.933 42.3073ZM249.002 18.4603L249.064 18.1668C248.898 18.1668 248.736 18.2982 248.702 18.4603H249.002ZM254.526 18.4603L254.783 18.2544C254.739 18.1984 254.668 18.1668 254.588 18.1668L254.526 18.4603ZM268.135 35.6035L267.878 35.8093C267.945 35.8942 268.069 35.9202 268.191 35.875C268.313 35.8299 268.41 35.7226 268.435 35.6035H268.135ZM271.779 18.4603L271.841 18.1668C271.676 18.1668 271.513 18.2982 271.479 18.4603H271.779ZM277.235 18.4603H277.535C277.569 18.2982 277.463 18.1668 277.297 18.1668L277.235 18.4603ZM272.166 42.3073L272.103 42.6008C272.269 42.6008 272.431 42.4694 272.466 42.3073H272.166ZM266.642 42.3073L266.384 42.513C266.429 42.5691 266.499 42.6008 266.58 42.6008L266.642 42.3073ZM253.04 25.1308L253.297 24.9251C253.23 24.8401 253.106 24.8141 252.984 24.8592C252.861 24.9043 252.765 25.0116 252.739 25.1308H253.04ZM249.389 42.3073L249.326 42.6008C249.492 42.6008 249.654 42.4694 249.689 42.3073H249.389ZM276.932 42.3073H276.632C276.597 42.4694 276.704 42.6008 276.869 42.6008L276.932 42.3073ZM282.001 18.4603L282.063 18.1668C281.897 18.1668 281.735 18.2982 281.7 18.4603H282.001ZM308.733 18.4603H309.033C309.067 18.2982 308.961 18.1668 308.795 18.1668L308.733 18.4603ZM307.811 22.7961L307.749 23.0895C307.915 23.0895 308.077 22.9582 308.111 22.7961H307.811ZM286.535 22.7961L286.597 22.5026C286.431 22.5026 286.269 22.634 286.235 22.7961H286.535ZM285.414 28.0658H285.114C285.08 28.2279 285.186 28.3592 285.352 28.3592L285.414 28.0658ZM304.714 28.0658H305.014C305.048 27.9037 304.942 27.7723 304.776 27.7723L304.714 28.0658ZM303.792 32.4016L303.73 32.6951C303.895 32.6951 304.058 32.5637 304.092 32.4016H303.792ZM284.493 32.4016L284.555 32.1082C284.389 32.1082 284.227 32.2396 284.193 32.4016H284.493ZM283.309 37.9715H283.009C282.974 38.1336 283.081 38.2649 283.247 38.2649L283.309 37.9715ZM304.586 37.9715H304.886C304.92 37.8094 304.814 37.678 304.648 37.678L304.586 37.9715ZM303.664 42.3073L303.602 42.6008C303.768 42.6008 303.93 42.4694 303.964 42.3073H303.664ZM0.306471 30.5339H0.606471L3.1728 18.4603H2.8728H2.5728L0.00647058 30.5339H0.306471ZM2.8728 18.4603L2.81042 18.7537H32.8163L32.8787 18.4603L32.9411 18.1668H2.93517L2.8728 18.4603ZM32.8787 18.4603H32.5787L30.0124 30.5339H30.3124H30.6124L33.1787 18.4603H32.8787ZM30.3124 30.5339L30.3748 30.2404H24.8509L24.7886 30.5339L24.7262 30.8273H30.25L30.3124 30.5339ZM24.7886 30.5339H25.0886L26.7333 22.7961H26.4333H26.1333L24.4886 30.5339H24.7886ZM26.4333 22.7961L26.4957 22.5026H19.0624L19 22.7961L18.9376 23.0895H26.3709L26.4333 22.7961ZM19 22.7961H18.7L14.5528 42.3073H14.8528H15.1528L19.3 22.7961H19ZM14.8528 42.3073L14.9151 42.0139H9.45952L9.39714 42.3073L9.33477 42.6008H14.7904L14.8528 42.3073ZM9.39714 42.3073H9.69714L13.8444 22.7961H13.5444H13.2444L9.09714 42.3073H9.39714ZM13.5444 22.7961L13.6068 22.5026H7.53738L7.475 22.7961L7.41263 23.0895H13.482L13.5444 22.7961ZM7.475 22.7961H7.175L5.53029 30.5339H5.83029H6.13029L7.775 22.7961H7.475ZM5.83029 30.5339L5.89266 30.2404H0.368844L0.306471 30.5339L0.244097 30.8273H5.76791L5.83029 30.5339ZM41.5405 42.4741L41.6029 42.1806C39.1454 42.1806 37.3037 41.8711 36.0531 41.2721L35.8742 41.5402L35.6954 41.8084C37.0443 42.4545 38.9801 42.7675 41.4782 42.7675L41.5405 42.4741ZM35.8742 41.5402L36.0563 41.2736C34.8144 40.6553 34.0421 39.7358 33.7205 38.5147L33.4222 38.6385L33.1239 38.7624C33.4816 40.1205 34.344 41.1355 35.6921 41.8068L35.8742 41.5402ZM33.4222 38.6385L33.7205 38.5147C33.3942 37.2756 33.4266 35.6981 33.8366 33.7691H33.5366H33.2366C32.8148 35.7534 32.771 37.4223 33.1239 38.7624L33.4222 38.6385ZM33.5366 33.7691H33.8366L37.0906 18.4603H36.7906H36.4906L33.2366 33.7691H33.5366ZM36.7906 18.4603L36.7282 18.7537H42.1839L42.2462 18.4603L42.3086 18.1668H36.853L36.7906 18.4603ZM42.2462 18.4603H41.9462L38.6922 33.7691H38.9922H39.2922L42.5462 18.4603H42.2462ZM38.9922 33.7691H38.6922C38.3269 35.4878 38.4587 36.7595 39.2123 37.4669L39.4484 37.2377L39.6845 37.0086C39.1115 36.4708 38.9392 35.4301 39.2922 33.7691H38.9922ZM39.4484 37.2377L39.2185 37.4725C39.9776 38.1323 41.3729 38.4317 43.3204 38.4317L43.3828 38.1383L43.4452 37.8448C41.5282 37.8448 40.3006 37.5439 39.6783 37.003L39.4484 37.2377ZM43.3828 38.1383L43.3204 38.4317H49.9013L49.9636 38.1383L50.026 37.8448H43.4452L43.3828 38.1383ZM49.9636 38.1383L49.9013 38.4317C51.8474 38.4317 53.3615 38.1328 54.3806 37.4701L54.2467 37.2377L54.1129 37.0054C53.2856 37.5434 51.9442 37.8448 50.026 37.8448L49.9636 38.1383ZM54.2467 37.2377L54.3817 37.4694C55.4606 36.7628 56.1457 35.4901 56.5116 33.7691H56.2116H55.9115C55.559 35.4278 54.9342 36.4675 54.1118 37.0061L54.2467 37.2377ZM56.2116 33.7691H56.5116L59.7655 18.4603H59.4655H59.1655L55.9115 33.7691H56.2116ZM59.4655 18.4603L59.4032 18.7537H64.8588L64.9212 18.4603L64.9835 18.1668H59.5279L59.4655 18.4603ZM64.9212 18.4603H64.6212L61.3672 33.7691H61.6672H61.9672L65.2212 18.4603H64.9212ZM61.6672 33.7691H61.3672C60.9571 35.6981 60.319 37.2756 59.4658 38.5147L59.7115 38.6385L59.9571 38.7624C60.8798 37.4223 61.5454 35.7534 61.9672 33.7691H61.6672ZM59.7115 38.6385L59.4658 38.5147C58.6252 39.7358 57.4619 40.6553 55.9572 41.2736L56.0259 41.5402L56.0947 41.8068C57.7283 41.1355 59.0221 40.1205 59.9571 38.7624L59.7115 38.6385ZM56.0259 41.5402L55.9611 41.2721C54.4559 41.8711 52.4825 42.1806 50.025 42.1806L49.9626 42.4741L49.9003 42.7675C52.3983 42.7675 54.4672 42.4545 56.0908 41.8084L56.0259 41.5402ZM49.9626 42.4741L50.025 42.1806H41.6029L41.5405 42.4741L41.4782 42.7675H49.9003L49.9626 42.4741ZM64.6207 42.3073H64.9207L69.9895 18.4603H69.6895H69.3895L64.3207 42.3073H64.6207ZM69.6895 18.4603L69.6271 18.7537H90.0516L90.114 18.4603L90.1764 18.1668H69.7519L69.6895 18.4603ZM90.114 18.4603L90.0516 18.7537C92.5257 18.7537 94.2692 19.3636 95.3329 20.5442L95.5818 20.328L95.8306 20.1118C94.6504 18.8021 92.7487 18.1668 90.1764 18.1668L90.114 18.4603ZM95.5818 20.328L95.3344 20.5458C96.4113 21.7172 96.7185 23.5146 96.1906 25.9979H96.4906H96.7906C97.3404 23.4116 97.0416 21.4291 95.8291 20.1102L95.5818 20.328ZM96.4906 25.9979H96.1906C95.7414 28.1116 94.8967 29.7275 93.686 30.8817L93.8787 31.0675L94.0714 31.2533C95.4264 29.9617 96.323 28.1979 96.7906 25.9979H96.4906ZM93.8787 31.0675L93.686 30.8817C92.471 32.0399 90.9298 32.7777 89.0366 33.0795L89.025 33.3688L89.0134 33.6582C91.026 33.3374 92.7206 32.541 94.0714 31.2533L93.8787 31.0675ZM89.025 33.3688L88.7369 33.5227L92.463 42.4612L92.7512 42.3073L93.0394 42.1535L89.3132 33.215L89.025 33.3688ZM92.7512 42.3073L92.8136 42.0139H86.6078L86.5454 42.3073L86.4831 42.6008H92.6888L92.7512 42.3073ZM86.5454 42.3073L86.8361 42.1598L83.4837 33.388L83.193 33.5356L82.9023 33.6832L86.2548 42.4549L86.5454 42.3073ZM83.193 33.5356L83.2554 33.2422H72.0031L71.9408 33.5356L71.8784 33.829H83.1306L83.193 33.5356ZM71.9408 33.5356H71.6408L69.7763 42.3073H70.0763H70.3763L72.2408 33.5356H71.9408ZM70.0763 42.3073L70.1386 42.0139H64.683L64.6207 42.3073L64.5583 42.6008H70.0139L70.0763 42.3073ZM88.5445 22.7961L88.6069 22.5026H74.2859L74.2235 22.7961L74.1611 23.0895H88.4821L88.5445 22.7961ZM74.2235 22.7961H73.9235L72.5695 29.1664H72.8695H73.1695L74.5235 22.7961H74.2235ZM72.8695 29.1664L72.8064 29.4599L87.1203 29.4932L87.1834 29.1998L87.2465 28.9063L72.9325 28.873L72.8695 29.1664ZM87.1834 29.1998L87.121 29.4932C88.1685 29.4932 89.0704 29.2367 89.7862 28.6781L89.6239 28.466L89.4616 28.254C88.9238 28.6737 88.1986 28.9063 87.2457 28.9063L87.1834 29.1998ZM89.6239 28.466L89.7806 28.6823C90.5381 28.1119 91.0138 27.1885 91.2668 25.9979H90.9668H90.6668C90.4284 27.1198 90.0087 27.8419 89.4671 28.2497L89.6239 28.466ZM90.9668 25.9979H91.2668C91.5238 24.789 91.4437 23.8595 90.9176 23.309L90.6731 23.5298L90.4286 23.7507C90.7951 24.1341 90.9108 24.85 90.6668 25.9979H90.9668ZM90.6731 23.5298L90.9255 23.3178C90.4472 22.7592 89.6544 22.5026 88.6069 22.5026L88.5445 22.7961L88.4821 23.0895C89.435 23.0895 90.0613 23.3222 90.4207 23.7419L90.6731 23.5298ZM97.12 42.3073H97.42L102.475 18.527H102.175H101.875L96.82 42.3073H97.12ZM102.175 18.527L102.113 18.8204L122.654 18.7537L122.716 18.4603L122.777 18.1668L102.236 18.2335L102.175 18.527ZM122.716 18.4603L122.653 18.7537C125.325 18.7537 127.122 19.3041 128.118 20.3485L128.362 20.1279L128.607 19.9073C127.483 18.7282 125.516 18.1668 122.778 18.1668L122.716 18.4603ZM128.362 20.1279L128.121 20.3521C129.136 21.3699 129.446 22.9211 128.991 25.0641H129.291H129.591C130.071 22.8045 129.762 21.0649 128.604 19.9037L128.362 20.1279ZM129.291 25.0641H128.991C128.538 27.1944 127.496 28.7044 125.892 29.6594L126.012 29.9002L126.133 30.1409C127.964 29.0503 129.108 27.3363 129.591 25.0641H129.291ZM126.012 29.9002L125.814 30.1578C126.66 30.6668 127.21 31.3386 127.48 32.1711L127.775 32.0347L128.07 31.8983C127.763 30.9521 127.138 30.2008 126.211 29.6426L126.012 29.9002ZM127.775 32.0347L127.481 32.1739C127.755 32.9846 127.762 34.055 127.475 35.4033H127.775H128.075C128.374 33.9946 128.381 32.8192 128.069 31.8956L127.775 32.0347ZM127.775 35.4033H127.475C127.01 37.5916 126.024 39.215 124.549 40.323L124.706 40.5396L124.862 40.7563C126.525 39.5073 127.585 37.7065 128.075 35.4033H127.775ZM124.706 40.5396L124.549 40.3228C123.102 41.4089 121.068 41.9805 118.398 41.9805L118.336 42.274L118.273 42.5674C121.014 42.5674 123.227 41.9828 124.862 40.7564L124.706 40.5396ZM118.336 42.274L118.398 41.9805L97.1818 42.0139L97.12 42.3073L97.0581 42.6008L118.274 42.5674L118.336 42.274ZM121.16 22.7294L121.223 22.4359H106.799L106.737 22.7294L106.675 23.0228H121.098L121.16 22.7294ZM106.737 22.7294H106.437L105.303 28.0658H105.603H105.903L107.037 22.7294H106.737ZM105.603 28.0658L105.54 28.3592H119.964L120.026 28.0658L120.088 27.7723H105.665L105.603 28.0658ZM120.026 28.0658L119.964 28.3592C121.037 28.3592 121.948 28.1234 122.653 27.6001C123.365 27.0715 123.805 26.2961 124.01 25.3309H123.71H123.41C123.228 26.1889 122.86 26.781 122.344 27.1641C121.821 27.5524 121.084 27.7723 120.088 27.7723L120.026 28.0658ZM123.71 25.3309H124.01C124.207 24.4057 124.087 23.6621 123.592 23.157C123.104 22.6593 122.293 22.4359 121.223 22.4359L121.16 22.7294L121.098 23.0228C122.096 23.0228 122.744 23.2331 123.107 23.6026C123.462 23.9646 123.582 24.5218 123.41 25.3309H123.71ZM119.801 32.3349L119.863 32.0415H104.758L104.695 32.3349L104.633 32.6284H119.738L119.801 32.3349ZM104.695 32.3349H104.395L103.19 38.0048H103.49H103.79L104.995 32.3349H104.695ZM103.49 38.0048L103.428 38.2983H118.533L118.595 38.0048L118.658 37.7114H103.552L103.49 38.0048ZM118.595 38.0048L118.533 38.2983C119.609 38.2983 120.525 38.0498 121.236 37.501C121.95 36.9493 122.394 36.1422 122.608 35.1365H122.308H122.008C121.815 36.043 121.438 36.6701 120.914 37.0745C120.387 37.4818 119.65 37.7114 118.658 37.7114L118.595 38.0048ZM122.308 35.1365H122.608C122.817 34.1511 122.712 33.3599 122.228 32.8197C121.748 32.2836 120.938 32.0415 119.863 32.0415L119.801 32.3349L119.738 32.6284C120.732 32.6284 121.373 32.8532 121.729 33.2509C122.082 33.6446 122.195 34.2542 122.008 35.1365H122.308ZM142.326 42.4741L142.388 42.1806C138.092 42.1806 135.019 41.1796 133.122 39.2172L132.878 39.439L132.635 39.6608C134.65 41.7452 137.877 42.7675 142.264 42.7675L142.326 42.4741ZM132.878 39.439L133.123 39.2183C131.238 37.2436 130.688 34.311 131.526 30.3671H131.226H130.926C130.063 34.4278 130.614 37.5432 132.634 39.6597L132.878 39.439ZM131.226 30.3671H131.526C132.36 26.4459 134.152 23.5362 136.87 21.5837L136.721 21.3619L136.571 21.1402C133.656 23.2345 131.785 26.3282 130.926 30.3671H131.226ZM136.721 21.3619L136.871 21.5826C139.606 19.6003 143.184 18.5869 147.642 18.5869L147.704 18.2935L147.767 18.0001C143.223 18.0001 139.479 19.0324 136.57 21.1412L136.721 21.3619ZM147.704 18.2935L147.642 18.5869H153.78L153.842 18.2935L153.904 18.0001H147.767L147.704 18.2935ZM153.842 18.2935L153.78 18.5869C158.238 18.5869 161.385 19.6003 163.277 21.5826L163.521 21.3619L163.766 21.1412C161.754 19.0324 158.448 18.0001 153.904 18.0001L153.842 18.2935ZM163.521 21.3619L163.278 21.5837C165.166 23.5362 165.721 26.4459 164.887 30.3671H165.187H165.487C166.346 26.3282 165.79 23.2345 163.765 21.1402L163.521 21.3619ZM165.187 30.3671H164.887C164.049 34.311 162.252 37.2436 159.528 39.2183L159.679 39.439L159.83 39.6597C162.749 37.5432 164.624 34.4278 165.487 30.3671H165.187ZM159.679 39.439L159.53 39.2172C156.798 41.1792 153.278 42.1806 148.935 42.1806L148.873 42.4741L148.81 42.7675C153.242 42.7675 156.926 41.7456 159.828 39.6608L159.679 39.439ZM148.873 42.4741L148.935 42.1806H142.388L142.326 42.4741L142.264 42.7675H148.81L148.873 42.4741ZM147.158 22.6293L147.22 22.3359C144.666 22.3359 142.54 22.7851 140.865 23.7169L140.975 23.9634L141.086 24.21C142.608 23.363 144.603 22.9228 147.095 22.9228L147.158 22.6293ZM140.975 23.9634L140.865 23.7169C139.172 24.6587 137.932 26.1492 137.132 28.1461L137.415 28.1992L137.699 28.2523C138.449 26.3803 139.582 25.0469 141.086 24.21L140.975 23.9634ZM137.415 28.1992L137.353 28.4926H159.857L159.92 28.1992L159.982 27.9058H137.478L137.415 28.1992ZM159.92 28.1992L160.226 28.1461C160.275 26.1492 159.668 24.6587 158.376 23.7169L158.161 23.9634L157.946 24.21C159.094 25.0469 159.659 26.3803 159.614 28.2523L159.92 28.1992ZM158.161 23.9634L158.376 23.7169C157.097 22.7851 155.161 22.3359 152.608 22.3359L152.545 22.6293L152.483 22.9228C154.976 22.9228 156.783 23.363 157.946 24.21L158.161 23.9634ZM152.545 22.6293L152.608 22.3359H147.22L147.158 22.6293L147.095 22.9228H152.483L152.545 22.6293ZM143.964 38.1383L143.901 38.4317H149.186L149.249 38.1383L149.311 37.8448H144.026L143.964 38.1383ZM149.249 38.1383L149.186 38.4317C151.762 38.4317 153.89 37.9829 155.544 37.0495L155.431 36.8042L155.319 36.5588C153.821 37.4042 151.828 37.8448 149.311 37.8448L149.249 38.1383ZM155.431 36.8042L155.541 37.0507C157.235 36.1082 158.478 34.6058 159.282 32.5875L158.998 32.535L158.714 32.4825C157.959 34.3776 156.824 35.7213 155.321 36.5576L155.431 36.8042ZM158.998 32.535L159.061 32.2416H136.556L136.494 32.535L136.431 32.8285H158.936L158.998 32.535ZM136.494 32.535L136.187 32.5875C136.134 34.6058 136.738 36.1082 138.031 37.0507L138.246 36.8042L138.461 36.5576C137.314 35.7213 136.75 34.3776 136.8 32.4825L136.494 32.535ZM138.246 36.8042L138.031 37.0507C139.31 37.9832 141.281 38.4317 143.901 38.4317L143.964 38.1383L144.026 37.8448C141.463 37.8448 139.622 37.4039 138.461 36.5576L138.246 36.8042ZM179.619 30.5339H179.919L182.485 18.4603H182.185H181.885L179.319 30.5339H179.619ZM182.185 18.4603L182.123 18.7537H212.129L212.191 18.4603L212.253 18.1668H182.247L182.185 18.4603ZM212.191 18.4603H211.891L209.325 30.5339H209.625H209.925L212.491 18.4603H212.191ZM209.625 30.5339L209.687 30.2404H204.163L204.101 30.5339L204.038 30.8273H209.562L209.625 30.5339ZM204.101 30.5339H204.401L206.046 22.7961H205.746H205.446L203.801 30.5339H204.101ZM205.746 22.7961L205.808 22.5026H198.375L198.312 22.7961L198.25 23.0895H205.683L205.746 22.7961ZM198.312 22.7961H198.012L193.865 42.3073H194.165H194.465L198.612 22.7961H198.312ZM194.165 42.3073L194.227 42.0139H188.772L188.709 42.3073L188.647 42.6008H194.103L194.165 42.3073ZM188.709 42.3073H189.009L193.157 22.7961H192.857H192.557L188.409 42.3073H188.709ZM192.857 22.7961L192.919 22.5026H186.85L186.787 22.7961L186.725 23.0895H192.794L192.857 22.7961ZM186.787 22.7961H186.487L184.843 30.5339H185.143H185.443L187.087 22.7961H186.787ZM185.143 30.5339L185.205 30.2404H179.681L179.619 30.5339L179.556 30.8273H185.08L185.143 30.5339ZM220.853 42.4741L220.915 42.1806C218.458 42.1806 216.616 41.8711 215.365 41.2721L215.186 41.5402L215.008 41.8084C216.357 42.4545 218.292 42.7675 220.79 42.7675L220.853 42.4741ZM215.186 41.5402L215.369 41.2736C214.127 40.6553 213.354 39.7358 213.033 38.5147L212.734 38.6385L212.436 38.7624C212.794 40.1205 213.656 41.1355 215.004 41.8068L215.186 41.5402ZM212.734 38.6385L213.033 38.5147C212.706 37.2756 212.739 35.6981 213.149 33.7691H212.849H212.549C212.127 35.7534 212.083 37.4223 212.436 38.7624L212.734 38.6385ZM212.849 33.7691H213.149L216.403 18.4603H216.103H215.803L212.549 33.7691H212.849ZM216.103 18.4603L216.04 18.7537H221.496L221.558 18.4603L221.621 18.1668H216.165L216.103 18.4603ZM221.558 18.4603H221.258L218.004 33.7691H218.304H218.604L221.858 18.4603H221.558ZM218.304 33.7691H218.004C217.639 35.4878 217.771 36.7595 218.524 37.4669L218.761 37.2377L218.997 37.0086C218.424 36.4708 218.251 35.4301 218.604 33.7691H218.304ZM218.761 37.2377L218.531 37.4725C219.29 38.1323 220.685 38.4317 222.633 38.4317L222.695 38.1383L222.757 37.8448C220.84 37.8448 219.613 37.5439 218.991 37.003L218.761 37.2377ZM222.695 38.1383L222.633 38.4317H229.213L229.276 38.1383L229.338 37.8448H222.757L222.695 38.1383ZM229.276 38.1383L229.213 38.4317C231.16 38.4317 232.674 38.1328 233.693 37.4701L233.559 37.2377L233.425 37.0054C232.598 37.5434 231.256 37.8448 229.338 37.8448L229.276 38.1383ZM233.559 37.2377L233.694 37.4694C234.773 36.7628 235.458 35.4901 235.824 33.7691H235.524H235.224C234.871 35.4278 234.246 36.4675 233.424 37.0061L233.559 37.2377ZM235.524 33.7691H235.824L239.078 18.4603H238.778H238.478L235.224 33.7691H235.524ZM238.778 18.4603L238.715 18.7537H244.171L244.233 18.4603L244.296 18.1668H238.84L238.778 18.4603ZM244.233 18.4603H243.933L240.679 33.7691H240.979H241.279L244.533 18.4603H244.233ZM240.979 33.7691H240.679C240.269 35.6981 239.631 37.2756 238.778 38.5147L239.024 38.6385L239.269 38.7624C240.192 37.4223 240.858 35.7534 241.279 33.7691H240.979ZM239.024 38.6385L238.778 38.5147C237.937 39.7358 236.774 40.6553 235.269 41.2736L235.338 41.5402L235.407 41.8068C237.04 41.1355 238.334 40.1205 239.269 38.7624L239.024 38.6385ZM235.338 41.5402L235.273 41.2721C233.768 41.8711 231.795 42.1806 229.337 42.1806L229.275 42.4741L229.213 42.7675C231.711 42.7675 233.779 42.4545 235.403 41.8084L235.338 41.5402ZM229.275 42.4741L229.337 42.1806H220.915L220.853 42.4741L220.79 42.7675H229.213L229.275 42.4741ZM243.933 42.3073H244.233L249.302 18.4603H249.002H248.702L243.633 42.3073H243.933ZM249.002 18.4603L248.939 18.7537H254.463L254.526 18.4603L254.588 18.1668H249.064L249.002 18.4603ZM254.526 18.4603L254.268 18.6661L267.878 35.8093L268.135 35.6035L268.393 35.3976L254.783 18.2544L254.526 18.4603ZM268.135 35.6035H268.435L272.079 18.4603H271.779H271.479L267.835 35.6035H268.135ZM271.779 18.4603L271.717 18.7537H277.172L277.235 18.4603L277.297 18.1668H271.841L271.779 18.4603ZM277.235 18.4603H276.935L271.866 42.3073H272.166H272.466L277.535 18.4603H277.235ZM272.166 42.3073L272.228 42.0139H266.704L266.642 42.3073L266.58 42.6008H272.103L272.166 42.3073ZM266.642 42.3073L266.9 42.1017L253.297 24.9251L253.04 25.1308L252.782 25.3364L266.384 42.513L266.642 42.3073ZM253.04 25.1308H252.739L249.089 42.3073H249.389H249.689L253.34 25.1308H253.04ZM249.389 42.3073L249.451 42.0139H243.995L243.933 42.3073L243.871 42.6008H249.326L249.389 42.3073ZM276.932 42.3073H277.232L282.3 18.4603H282.001H281.7L276.632 42.3073H276.932ZM282.001 18.4603L281.938 18.7537H308.671L308.733 18.4603L308.795 18.1668H282.063L282.001 18.4603ZM308.733 18.4603H308.433L307.511 22.7961H307.811H308.111L309.033 18.4603H308.733ZM307.811 22.7961L307.874 22.5026H286.597L286.535 22.7961L286.472 23.0895H307.749L307.811 22.7961ZM286.535 22.7961H286.235L285.114 28.0658H285.414H285.714L286.835 22.7961H286.535ZM285.414 28.0658L285.352 28.3592H304.651L304.714 28.0658L304.776 27.7723H285.477L285.414 28.0658ZM304.714 28.0658H304.414L303.492 32.4016H303.792H304.092L305.014 28.0658H304.714ZM303.792 32.4016L303.854 32.1082H284.555L284.493 32.4016L284.43 32.6951H303.73L303.792 32.4016ZM284.493 32.4016H284.193L283.009 37.9715H283.309H283.609L284.793 32.4016H284.493ZM283.309 37.9715L283.247 38.2649H304.523L304.586 37.9715L304.648 37.678H283.371L283.309 37.9715ZM304.586 37.9715H304.286L303.364 42.3073H303.664H303.964L304.886 37.9715H304.586ZM303.664 42.3073L303.727 42.0139H276.994L276.932 42.3073L276.869 42.6008H303.602L303.664 42.3073Z" fill="#121214" fill-opacity="0.8"/>
<rect x="76" y="3" width="156" height="1.85" fill="url(#paint2_linear_34_154)"/>
<rect x="74" y="9" width="116" height="1.35" fill="url(#paint3_linear_34_154)"/>
<defs>
<linearGradient id="paint0_linear_34_154" x1="36.8052" y1="18.8498" x2="36.8052" y2="-4.62573" gradientUnits="userSpaceOnUse">
<stop stop-color="#111111"/>
<stop offset="0.28" stop-color="#606060"/>
<stop offset="0.39" stop-color="#777777"/>
<stop offset="0.48" stop-color="#3C3C3C"/>
<stop offset="0.51" stop-color="#0E0E0E"/>
<stop offset="0.73" stop-color="#181818"/>
<stop offset="1" stop-color="#363636"/>
</linearGradient>
<linearGradient id="paint1_linear_34_154" x1="148.898" y1="51.1106" x2="148.898" y2="11.0066" gradientUnits="userSpaceOnUse">
<stop stop-color="#111111"/>
<stop offset="0.283654" stop-color="#3E3E3E"/>
<stop offset="0.39" stop-color="#A6A6A6"/>
<stop offset="0.48" stop-color="#3C3C3C"/>
<stop offset="0.51" stop-color="#0E0E0E"/>
<stop offset="0.73" stop-color="#181818"/>
<stop offset="1" stop-color="#363636"/>
</linearGradient>
<linearGradient id="paint2_linear_34_154" x1="76" y1="3.925" x2="232" y2="3.925" gradientUnits="userSpaceOnUse">
<stop stop-color="#1C1C1C"/>
<stop offset="0.55" stop-color="#4A4A4A" stop-opacity="0.8"/>
<stop offset="1" stop-color="#585858" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint3_linear_34_154" x1="74" y1="9.675" x2="190" y2="9.675" gradientUnits="userSpaceOnUse">
<stop stop-color="#1C1C1C"/>
<stop offset="0.55" stop-color="#4A4A4A" stop-opacity="0.8"/>
<stop offset="1" stop-color="#585858" stop-opacity="0"/>
</linearGradient>
</defs>
</svg>`
 }
};

function loadTurboTitle(){
 for (const artwork of Object.values(turboTitleArtwork)){
  artwork.image = new Image();
  artwork.image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(artwork.svg);
 }
}

function drawTurboTitle(mode){
 const { x,y,width:w,height:h,image } = turboTitleArtwork[mode];
 if (!image?.complete || !image.naturalWidth) return;
 // Fit the 1440px reference layout without crowding the car or camera aperture.
 const scale = Math.min(width/1440,field.top/680);
 const left = mode === 'gesture' ? Math.max(9,x*scale) : Math.max(field.y+3,x*scale);
 const top = mode === 'gesture' ? Math.max(6,y*scale) : Math.max(field.y+3,y*scale);
 ctx.drawImage(image,left,top,w*scale,h*scale);
}

// The camera controls occupy the silver corners outside the oval.
function handHeader01(s){
 const {top,screen}=field,i=selected;
 const h=Math.min(32,Math.max(19,top*.048)),bw=Math.min(Math.max(74,width*.164),122);
 const left=Math.max(9,width*.021),by=top-h-Math.max(11,top*.027);
 nameGT();
 drawTurboTitle('gesture');
 const w=Math.min(width*.176,top*.32);
 sprite01(i,0,width-left-w,Math.max(6,top*.018),w,w*.417);
 key01('camera','CAM OFF',left,by,bw,h,false,'Hand tracking · G');
 if(s.ready){
  const size=Math.max(24,h);
  key01('guideHelp','?',left+bw+4,by+h-size,size,size,false,'Replay gesture tutorial');
 }
 languageKey(width-left-bw-Math.max(42,h*1.9)-5,by,h);
 key01('erase','ERASE',width-left-bw,by,bw,h,false,'Erase selected loop · Delete');
 const status=(s.hands||0)+(s.hands===1?' HAND  /  ':' HANDS  /  ')+(ride?.id===-7?'DRAW':s.pos?'PINCH':'SHOW RIGHT HAND');
 if(handUI.msg)type01(handUI.msg,width*.5,top*.58,14,'#fff','center',width*.73);
 else if(!guideBlocks(s)&&zhUI){
  const tip=ride?.id===-7?'正在绘制':s.pos?'右手捏合画线':s.hands?'请伸出右手':width<800?'请把手放到镜头前':'未检测到手，请把手放到镜头前';
  type01(tip,width-left,by-13,Math.min(13,Math.max(10,top*.025)),'#252525','right',Math.min(width*.24,196));
 }
 else if(!guideBlocks(s))type01(width<610?(s.pos?'PINCH':'SHOW RIGHT HAND'):status,width-left,by-13,Math.min(11.7,top*.025),'#252525','right',Math.min(width*.24,bw*1.6));
 if(recorderRL)type01(recordButtonRL.textContent,width*.5,field.y+20,14,'#ffb1ca','center',width*.21);
}

function headline01(active,p,fast){
 const g=ctx,{top,narrow}=field,i=selected;
 if(lastDeck!==i){changedAt=performance.now();lastDeck=i}
 const t=clamp01((performance.now()-changedAt)/300),shift=(1-t)**3;
 // Keep the complete body inside the upper-right inset, including on car changes.
 const w=Math.min(width*(narrow?.40:.224),top*.515)*(1-.06*shift),h=w*.41;
 const x=width*(narrow?.758:.82)-w/2,y=Math.max(field.y+3,Math.min(top*.19-h/2,width*.052));
 g.save();g.globalAlpha=.35+.65*t;
 glow01(x+w*.48,y+h*.88,w*.61,h*.16,fast?'#ffffff':'#cccccc6b');
 sprite01(i,0,x,y,w,h);
 g.save();g.translate(x,y+h*1.38);g.scale(1,-.49);g.globalAlpha*=.125;sprite01(i,0,0,0,w,h);g.restore();
 if(fast)glow01(x+w*.29,y+h*.55,w*.49,h*.37,'#ffffffa0');
 g.restore();
 drawTurboTitle('mouse');
 nameGT();
 const bh=Math.min(32,Math.max(24,top*.047)),bw=Math.min(118,Math.max(86,width*.19)),by=field.end-bh-6;
 const edge=Math.max(width*.026,field.y+4);
 key01('camera','GESTURE',edge,by,bw,bh,false,'Hand tracking · G');
 languageKey(width-edge-bw*.78-Math.max(42,bh*1.9)-5,by,bh);
 key01('erase','ERASE',width-edge-bw*.78,by,bw*.78,bh,hot==='erase','Erase selected loop · Delete');
 if(recorderRL)type01(recordButtonRL.textContent,width*.5,field.y+20,14,'#ffb1ca','center',width*.21);
 if(handUI.msg)type01(handUI.msg,width*.5,by-12,13,'#ffe578','center',width*.91);
 if(pad.title&&hot&&width>=710&&!handUI.msg)type01(pad.title,width/2,by+bh/2,13,'#eee','center',width*.41);
}
// A round dial shared by both input modes, with a recessed scale.
function drawDial01(kw,dh,top){
 const g=ctx,r=Math.min(kw*.461,dh*.443),cx=kw*.533,cy=top+dh*.452;
 const start=Math.PI*.75,sweep=Math.PI*1.5,end=start+volume01*sweep;
 g.save();g.translate(cx,cy);g.scale(r/100,r/100);
 function disc(radius,fill){
  g.fillStyle=fill;g.beginPath();g.arc(0,0,radius,0,Math.PI*2);g.fill();
 }
 const vert=(v)=>metal01(g,0,-100,0,100,v);
 disc(103,vert([90,151,242,251]));
 disc(101,vert([255,232,159,119]));
 disc(95,vert([59,82,244]));
 disc(92,vert([14,32,50,17]));
 // Draw the whole rail first so the active end always rounds outwards.
 g.lineWidth=12;g.lineCap='round';
 function volumeArc(angle,color){
  g.beginPath();g.arc(0,0,79,start,angle);g.strokeStyle=color;g.stroke();
 }
 volumeArc(start+sweep,'#515151');
 if(volume01>0)volumeArc(end,'#f9f9f9');
 disc(66,vert([119,32,1]));disc(63,vert([255,196,123,79]));
 const brushed=typeof g.createConicGradient==='function'?g.createConicGradient(-.6,0,0):vert([248,162,230]);
 if(typeof g.createConicGradient==='function'){
  const bands=[192,239,203,140,179,236,204,148,192];
  bands.forEach((v,j)=>brushed.addColorStop(j/8,'rgb('+v+','+v+','+v+')'));
 }
 disc(59,brushed);
 for(const rad of [54,56,58]){g.strokeStyle='#ffffff4d';g.lineWidth=.55;g.beginPath();g.arc(0,0,rad,0,7);g.stroke()}
 g.save();g.rotate(end);g.lineCap='round';g.beginPath();g.moveTo(52,0);g.lineTo(62,0);g.lineWidth=6;g.strokeStyle='#eee';g.stroke();g.lineWidth=4;g.strokeStyle='#202020';g.stroke();g.restore();
 const show=dialDrag||showVolume>performance.now()||hot==='vol';
 // Stationary engraved legend with a small highlight on the brushed cap.
 const label=show?Math.round(100*volume01)+'%':'VOLUME';
 const size=show?26:zhUI?27:21;
 type01(label,0,1.5,size,'#ffffff95','center',93);
 type01(label,0,0,size,'#101010','center',93);
 g.restore();
}

function compactCars01(u){
 const g=ctx,{dh,top,x0,right}=field;
 const cell=(right-x0)/4,cy=top+dh*.65;
 fleet.forEach((name,i)=>{
  const x=x0+cell*i,sel=i===selected,small=cell<145;
  const h=dh*.435,w=cell*.955,mid=x+cell/2;
  zone('car'+i,x,top+dh*.39,cell,dh*.54,name+' / '+roles[i]);
  if(sel||hot==='car'+i){
   g.save();g.shadowBlur=8;g.shadowColor=sel?'#ffffff33':'#ffffff36';
   box01(mid-w/2,cy-h/2,w,h,9,sel?'#535353':'#353535',sel?'#f7f7f7':'#888888');g.restore();
  }
  const sw=Math.min(cell*(small?.83:.48),h*(small?1.38:2.5)),sh=sw*.408;
  const sx=small?mid:mid-cell*.214;
  if(sel)glow01(sx,cy,sw*.62,sh*.53,'#ffffff25');
  sprite01(i,1,sx-sw/2,cy-sh*.5-(small?h*.16:0),sw,sh);
  const tx=small?mid:mid+cell*.234;
  type01(name.toUpperCase(),tx,cy+(small?h*.265:-h*.13),Math.min(small?13:18,h*(small?.28:.34)),sel?'#ffffff':'#fff','center',cell*(small?.78:.41),true);
  if(!small)type01('0'+(i+1)+'  /  '+roles[i],tx,cy+h*.21,Math.min(h*.24,14),sel?'#eeeeee':'#bcbcbc','center',cell*.4);
  if(tracks[i]||handUI.session?.count===i+1){
   g.fillStyle=sel?ink[i]:'#aaa';g.fillRect(mid-w*.38,cy+h*.46,w*.76*(field.gesture?1:u),2);
  }
 });
}
function display01(u,active,q){
 const g=ctx,{dh,top,x0,kw,right,narrow}=field, area=right-x0;
 zone('vol',0,top,kw,dh,'Volume · drag up or scroll');
 drawDial01(kw,dh,top);
 const row=top+dh*.20,barH=dh*.30;
 const left=x0,span=narrow?Math.min(area*.243,104):area*Math.min(.5,.415+(width-710)*.00022);
 const mid=row,fs=Math.min(dh*.16,Math.max(11,span*.049));
 zone('tune',left,mid-barH/2,span*(narrow?1:.44),barH,'Tempo · groove · key · guitar · T');
 if(narrow){
  type01(bpmRL+(span<66?' ▾':' BPM ▾'),left+span*.5,mid,Math.min(13,dh*.125),'#ffffff','center',span*.82,true);
 }else{
 type01(bpmRL+' BPM',left+span*.112,mid,fs,hot==='tune'?'#ffffff':'#ffffff','center',span*.2);
 type01(zhUI?keysRL[tonicRL]+' '+['小调','大调','自然小调','大调','和声小调','多利亚','弗里几亚','弗里几亚属','利底亚','混合利底亚','布鲁斯','平调子','全音'][Object.values(modesRL).indexOf(stepsRL)]+' ▾':byId01('rl').querySelector('summary').textContent.split(' · ')[1].split(' ▾')[0].replace(' pent','').toUpperCase()+' ▾',left+span*.32,mid,fs*.9,'#eeeeee','center',span*.19);
 const stepW=span*.405/32;
 for(let i=0;i<32;i++){
  g.save();g.translate(left+span*.435+i*stepW,mid);g.transform(1,0,-.22,1,0,0);
  g.fillStyle=active&&i===Math.floor(u*32)?'white':active&&i<u*32?'#e6e6e6':i%4<2?'#898989':'#525252';
  g.fillRect(0,-fs*.36,stepW*.84,fs*.72);g.restore();
 }
 if(fft01)fft01.getByteFrequencyData(spectrum01);
 const bar=span*.149/17;
 for(let n=0;n<17;n++){
  let v=(active&&!paused||ride)?spectrum01[Math.round(2**(n*.51))]/255:0;
  const lvl=Math.max(1,Math.round(v*8));
  for(let j=0;j<lvl;j++){g.fillStyle=j>4?'#ffffff':'#bfbfbf';g.fillRect(left+span*.85+n*bar,mid+fs*.54-j*fs*.19,bar*.8,Math.max(1,fs*.15))}
 }
 }
 let leftKey=x0+span+.006*width;
 const space=right-leftKey,bh=Math.min(dh*.263,narrow?Math.max(25,space*.103):36,36),pending=active&&q<boostAt&&Number.isFinite(boostAt),fast=active&&q>=boostAt&&q<boostAt+32;
 const playing=active&&!paused&&!audioBlocked();
 const keys=[
  ['prev','|◀',.097,false,'Previous car'],
  ['play',playing?'Ⅱ':'▶',.098,playing,'Play / pause · Space'],
  ['next','▶|',.097,false,'Next car'],
  ['mix','MIXER',.152,byId01('mixRL').open||soloRL>=0||stripsRL.some(c=>!c.on),'Channel mixer · M'],
  ['rec',recorderRL?'■ STOP':'● REC',.144,!!recorderRL,'Record MP4'],
  ['clear','CLEAR',.158,false,'Clear all four loops'],
  ['nos',fast?'×2  '+Math.ceil((boostAt+32-q)/4):pending?'READY':'NOS  ▰▰▰',.254,pending||fast,'Double speed · N']
 ];
 const visibleKeys=narrow?keys.slice(3):keys;
 if(narrow){
  visibleKeys.unshift(['play',playing?'Ⅱ':'▶',.12,playing,'Play / pause · Space']);
  // NOS has no stripes here. Give the freed space to the longer labels.
  const weights=zhUI?[.72,1.12,1.14,.96,1]:[.70,1.16,1.09,1.18,.92];
  visibleKeys.forEach((key,i)=>key[2]=weights[i]);
 }
 const buttonUnit=space/visibleKeys.reduce((sum,k)=>sum+k[2],0);
 for(const [id,txt,f,on,hint] of visibleKeys){
  key01(id,narrow&&id==='nos'&&!fast&&!pending?'NOS':txt,leftKey,row-bh/2,buttonUnit*f,bh,on,hint);
  leftKey+=buttonUnit*f;
 }
 compactCars01(u);
}
function trails(i,path,j){
 if(path.length<2)return;
 const g=ctx,route=new Path2D(),tail=new Path2D();
 let tailDistance=0;
 for(let n=path.length-1;n>=0;n--){
  const p=path[n],x=p.x*width,y=field.y+p.y*field.h;
  if(n===path.length-1)route.moveTo(x,y);else route.lineTo(x,y);
  if(n<=j&&tailDistance<width*.098){
   if(n===j)tail.moveTo(x,y);else tail.lineTo(x,y);
   if(n)tailDistance+=Math.hypot((path[n-1].x-p.x)*width,(path[n-1].y-p.y)*field.h);
  }
 }
 g.save();g.lineJoin=g.lineCap='round';g.strokeStyle=ink[i];
 const z=Math.max(.6,Math.min(1.4,width/1500));
 for(const [deckLine,opacity01] of [[17,.055],[9,i===2?.3:.12],[5,i===2?.9:.42],[2.9,1]]){
  g.strokeStyle=deckLine>3?halo01[i]:ink[i];g.lineWidth=deckLine*z;g.globalAlpha=opacity01;g.stroke(route);
 }
 g.shadowBlur=9;g.shadowColor=halo01[i];g.lineWidth=4.7*z;g.stroke(tail);
 g.strokeStyle='#ffffffa8';g.lineWidth=1.1*z;g.stroke(tail);g.restore();
}
function draw(){
 if(!field)return;
 const camera01=handUI.session;
 if(field.gesture!==!!camera01)makeRoad();
 const hint01=deckText(handUI.msg)||(zhUI?(camera01?'右手绘画，左手选车':'手势模式已关闭'):(camera01?.ready?('Hand tracking active · '+(camera01.cpu?'CPU':'WebGL')+' · '+(camera01.hands||0)+' hands'):'Gesture off'));
 if(pad.getAttribute('aria-description')!==hint01)pad.setAttribute('aria-description',hint01);
 const g=ctx,now=ac?.currentTime||0,q=(now-loopStart)/tickSec||0,u=(playPos(q)/32%1+1)%1;
 const active=tracks.some(Boolean),fast=active&&q>=boostAt&&q<boostAt+32;
 zones=[];g.drawImage(road,0,0,width,height);
 g.save();screenPath01(g);g.clip();
 drawChromeScore01(g);
 drawFeedRL(g);
 const s=handUI.session;
 if(s?.pos&&performance.now()-s.seen>s.expiry)clearPenRL(s);
 const cars=tracks.map((track,i)=>{
  const live=ride?.i===i,path=live?ride.path:track,p=live?(path.curve||path).at(-1):path?samplePath(path,u):null;
  if(ac&&!paused){
   const decay=live?Math.exp(-Math.max(0,performance.now()-ride.start-p.t-70)/100):1;
   engine(i,live?{...p,v:p.v*decay,rpm:950+(p.rpm-950)*decay,skid:p.skid*decay,acc:p.acc*decay}:p,live);
  }
  return p;
 });
 if(!s)headline01(active,cars[selected],fast);
 if((!active&&!ride&&!s)||paused){
  const h=Math.min(zhUI?29:31,width*(zhUI?.055:.042),field.h*.08);
  const gap=h*(zhUI?1.18:1);
  const y=paused?field.top*(zhUI?.56:.62):field.top*.54-gap/2;
  g.save();g.shadowBlur=12;g.shadowColor='#000';
  type01(paused?'PAUSED':'DRAG TO PLAY',width/2,y,h,'#fff','center',width*.8,true);
  type01(paused?'SPACE   /   RESUME':'RELEASE TO LOOP    /    1–4 SELECT CAR',width/2,y+gap,Math.max(10,h*(zhUI?.58:.46)),'#d4d4d4','center',width*.72);g.restore();
 }
 cars.forEach((p,i)=>{if(p){const live=ride?.i===i,path=live?ride.path:tracks[i];const route01=path.curve||path;trails(i,route01,live?route01.length-1:p.index)}});
 cars.forEach((p,i)=>{if(p)car(i,p)});
 if(!ride&&hover&&(s?.pos||pad.style.cursor==='none')){
  g.globalAlpha=cars[selected]?.48:1;car(selected,hover);g.globalAlpha=1;
  if(s?.pos){g.beginPath();g.arc(s.pos.clientX,s.pos.clientY,28,0,Math.PI*2);g.strokeStyle=ink[selected];g.stroke()}
 }
 g.restore();
 if(s)handHeader01(s);
 display01(u,active,q);if(s?.ready&&s.guide)drawGuide(s);metersRL();recorderRL?.frame();
}

// Two-hand input. Inference runs locally on unmirrored video.
const handUI={session:null,model:null,msg:''};
async function loadDriver(){
 const cdn='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
 const api=await import(cdn+'/vision_bundle.mjs');
 const files=await api.FilesetResolver.forVisionTasks(cdn+'/wasm');
 return api.HandLandmarker.createFromOptions(files,{
 baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'},
 runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.52,minHandPresenceConfidence:.5,minTrackingConfidence:.5});
}
function hasHandLine(s){
 return ride?.id===-7&&ride.path.length>2&&s.travel>16;
}
function liftPen(s){
 if(ride?.id===-7){
 if(hasHandLine(s))finishRide(s.pos);else {stopGT();ride=null}
 }
 s.down=0;s.up=0;s.travel=0;
}
// The worker receives only a single downscaled frame at a time. No image is uploaded.
function cpuHandsWorker(){
 async function loadCPU(){
  const cdn='https://cdn.jsdelivr.net/npm/';
  const wasmBase=cdn+'@tensorflow/tfjs-backend-wasm@4.22.0/dist/';
  self.importScripts(cdn+'@tensorflow/tfjs@4.22.0/dist/tf.min.js',wasmBase+'tf-backend-wasm.js',cdn+'@tensorflow-models/hand-pose-detection@2.0.1/dist/hand-pose-detection.min.js');
  const tf01=self.tf,hp=self.handPoseDetection;
  tf01.wasm.setWasmPaths(wasmBase);
  await tf01.setBackend('wasm');await tf01.ready();
  const detector=await hp.createDetector(hp.SupportedModels.MediaPipeHands,{runtime:'tfjs',modelType:'lite',maxHands:2});
  self.onmessage=async ({data})=>{
   try{
    const result=await detector.estimateHands(data,{flipHorizontal:false});
    self.postMessage({hands:result.map(h=>({tag:h.handedness,score:h.score,
     pts:h.keypoints.map(p=>({x:p.x/data.width,y:p.y/data.height}))}))});
   }catch(e){self.postMessage({error:String(e)})}
  };
  self.postMessage({ready:true});
 }
 loadCPU().catch(e=>self.postMessage({error:String(e)}));
}
function cpuDriver01(){
 const address=URL.createObjectURL(new Blob(['('+cpuHandsWorker.toString()+')()'],{type:'text/javascript'}));
 let worker;
 try{worker=new Worker(address)}finally{URL.revokeObjectURL(address)}
 const thumb=document.createElement('canvas');
 const surface=thumb.getContext('2d',{willReadFrequently:true,alpha:false});
 let cancel;
 function request01(send,timeout){
  return new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>fail(new Error('Hand model timeout')),timeout);
   function finish(){clearTimeout(timer);cancel=null;worker.onerror=worker.onmessage=null}
   function fail(error){finish();reject(error)}
   cancel=()=>fail(new Error('Hand tracking stopped'));
   worker.onerror=e=>fail(new Error(e.message||'Hand worker failed'));
   worker.onmessage=({data})=>{if(data.error)fail(new Error(data.error));else{finish();resolve(data)}};
   try{if(send)send()}catch(error){fail(error)}
  });
 }
 return {ready:request01(null,45000),
  async detect(feed){
   const w=320,h=Math.max(1,Math.round(feed.videoHeight*w/feed.videoWidth));
   if(thumb.width!==w||thumb.height!==h){thumb.width=w;thumb.height=h}
   surface.drawImage(feed,0,0,w,h);
   const frame01=surface.getImageData(0,0,w,h);
   const result=await request01(()=>worker.postMessage(frame01,[frame01.data.buffer]),9000);
   return result.hands;
  },
  close(){cancel?.();worker.terminate()}
 };
}
function cameraReason(e){
 switch(e.name){
  case 'NotAllowedError':case 'SecurityError':return 'Camera blocked · allow camera in Chrome and macOS settings';
  case 'NotFoundError':return 'Camera not found · connect a camera';
  case 'NotReadableError':case 'AbortError':return 'Camera busy or unavailable · close other camera apps and retry';
  case 'OverconstrainedError':return 'Camera format unsupported · select another camera';
  default:return 'Camera failed to start · '+e.name;
 }
}
function endCamera(message=''){
 const s=handUI.session;
 if(s){
  handUI.session=null;cancelAnimationFrame(s.raf);s.cpu?.close();
  s.feed.srcObject?.getTracks().forEach(track=>{track.onended=null;track.stop()});
  s.feed.srcObject=null;
  liftPen(s);hover=null;pad.style.cursor='default';
 }
 handUI.msg=message;
}
window.addEventListener('pagehide',()=>endCamera());
let useCPU01=false;
function gpuAvailable01(){
 try{
  const probe=document.createElement('canvas').getContext('webgl2');
  if(!probe)return false;
  probe.getExtension('WEBGL_lose_context')?.loseContext();
  return true;
 }catch{return false}
}
async function startTracking01(s){
 if(!useCPU01&&!handUI.model&&!gpuAvailable01())useCPU01=true;
 if(!useCPU01){
  try{
   handUI.msg='Loading hand tracking…';
   const pending=handUI.model ||= loadDriver();
   s.detector=await pending;
   return;
  }catch(err){
   handUI.model=null;
   if(handUI.session!==s)return;
   console.warn('Hand model initialization:',err);
   useCPU01=true;
  }
 }
 handUI.msg='Loading CPU hand tracking…';
 s.cpu=cpuDriver01();await s.cpu.ready;
}
// One A3 guide per camera session. Start timing only once tracking and the artwork are ready.
const guideDuration=10000;
let guideImage=null;
function prepareGuide(){
 if(guideImage)return;
 guideImage=new Image();
 guideImage.src='data:image/webp;base64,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';
}
function guideBlocks(s){
 return s?.guide!=null&&!s.guide.practice;
}
function replayGuide(s){
 if(!s?.ready)return;
 clearPenRL(s);
 s.count=0;s.committed=false;s.fistTime=null;
 s.guide={};
}
function finishGuide(s){
 if(!s?.guide)return;
 s.guide=null;hot='';pad.title='';if(!s.pos)hover=null;
}
function drawGuide(s){
 const state=s.guide,g=ctx,now=performance.now();
 if(!guideImage.complete)return;
 if(!guideImage.naturalWidth){s.guide=null;return}
 state.start??=now;
 const elapsed=now-state.start;
 state.practice=elapsed>=guideDuration;
 const t=clamp01((elapsed-guideDuration)/950);
 const fade=t*t*(3-2*t);
 const top=field.top,stack=width<760&&top>width*.96;
 const w=stack?504:912,h=stack?708:426;
 const unit=Math.min(width/476,Math.max(.68,Math.min(width/1440,top/680)));
 const z=Math.min(width*(stack?.92:.94)/w,(top-108*unit)/(h+36),stack?top*.84/(h+76):Math.min(top/680*1.18,Math.max(1,width/1440)));
 const left=(width-w*z)/2,y=(top-(h+36)*z)/2;
 // Composite the panel as one layer so stacked metallic fills fade uniformly.
 const panelKey=[width,top,deckDpr,zhUI].join('/');
 if(!state.panel||state.panelKey!==panelKey){
  const panel=document.createElement('canvas');
  panel.width=Math.round(width*deckDpr);panel.height=Math.ceil(top*deckDpr);
  try{
   ctx=panel.getContext('2d');ctx.scale(panel.width/width,panel.height/top);
   paintGuidePanel(ctx,left,y,z,w,h,stack);
  }finally{ctx=g}
  state.panel=panel;state.panelKey=panelKey;
 }
 g.save();
 if(fade<1){
  screenPath01(g);g.save();g.clip();g.globalAlpha=1-fade;
  g.fillStyle='#06070999';g.fillRect(0,0,width,top);g.restore();
 }
 g.globalAlpha=1-.8*fade;
 g.drawImage(state.panel,0,0,width,top);g.restore();
 if(fade===1)return;
 const center=width/2,fy=y+h*z+34*unit;
 g.save();g.globalAlpha=1-fade;
 const white="#fafafa",orange="#ff9b38";
 if(stack||z<.7)box01(center-230*unit,fy-21*unit,460*unit,45*unit,22*unit,"#111");
 type01('LEFT SELECTS  /  RIGHT DRAWS',center-57*unit,fy,14*unit,'#eee','center',303*unit);
 const sx=center+114*unit;
 box01(sx,fy-16*unit,108*unit,32*unit,16*unit,hot==='guideSkip'?'#555':'#212122','#aaa');
 type01('SKIP',sx+54*unit,fy,15*unit,white);
 if(!state.practice)zone('guideSkip',sx-5,fy-22*unit,108*unit+10,44*unit,'Skip tutorial · Esc');
 box01(center-165*unit,fy+36*unit,330*unit,3,1,'#555');
 box01(center-165*unit,fy+36*unit,330*unit*Math.min(1,elapsed/guideDuration),3,1,orange);
 g.restore();
}
function paintGuidePanel(g,left,y,z,w,h,stack){
 g.save();
 g.translate(left,y);g.scale(z,z);
 const dark='#161619',orange='#ff9b38',white='#fafafa';
 const label=(str,x,y,size,color,limit,italic=false)=>{
  g.save();g.translate(x,y);if(italic)g.transform(1,0,-.19,1,0,0);
  type01(str,0,0,size,color,'center',limit);g.restore();
 };
 box01(0,0,w,h,38,steel01(0,h,['#fff','#ccc','#797979','#ddd','#fff']),'#222');
 box01(6,6,w-12,h-12,33,steel01(6,h-12,['#fafafa','#ccc','#bfbfbf','#eee']),'#383838');
 box01(22,21,w-44,49,23,steel01(21,49,['#444','#070707','#242424']));
 label('GESTURE   /   DRIVING GUIDE',w/2,46,22,white,w-72,true);
 const right=stack?12:410;
 for(let j=0;j<2;j++){
  const cy=stack?132+j*302:162+j*157;
  const cx=stack?282:252;
  box01(40,cy-22,56,44,10,dark);
  label('0'+(j+1),68,cy,21,orange,48,true);
  label(j?'DRAW PATH':'SELECT CAR',cx,cy-24,25,dark,266,true);
  label(j?'RIGHT HAND  /  PINCH + MOVE':'LEFT HAND  /  1–4 FINGERS',cx,cy+10,stack?17:14,dark,stack?350:276);
  label(j?'RELEASE TO LOOP':'HOLD FOR 0.4 S',cx,cy+35,stack?17:14,dark,266);
 }
 if(!stack){
  box01(35,241,361,1,0,'#999');box01(35,243,361,1,0,white);
  box01(right,83,480,320,24,'#565656','#fff');box01(right+3,86,474,313,21,'#000','#212121');
  box01(right+24,254,432,1,0,'#393939');
 }else{
  box01(right,190,480,181,22,'#000','#555');box01(right,493,480,188,22,'#000','#555');
 }
 g.translate(right,stack?300:153);
 g.imageSmoothingQuality='high';
 const icon=(i,x,y,height)=>{
  const width=height*.67;
  g.drawImage(guideImage,[230,670,1080,1490,1925][i]/2-100.5,21.5,201,300,x-width/2,y-height/2,width,height);
 };
 for(let i=0;i<4;i++){
  const x=67+115*i;
  icon(i,x,stack?-49:0,119);
  label('0'+(i+1),x,stack?22:64,stack?16:13,orange,80);
  label(fleet[i].toUpperCase(),x,stack?46:83,stack?16:13,white,104);
 }
 g.translate(0,stack?286:173);
 icon(4,382,0,139);
 g.save();g.setLineDash([7,7]);g.strokeStyle=orange;g.lineWidth=2.6;g.lineCap='round';
 g.beginPath();g.moveTo(45,14);g.bezierCurveTo(130,-117,176,97,242,8);g.bezierCurveTo(308,-81,305,-1,352,-7);g.stroke();g.restore();
 for(const [x,dy,r] of [[45,14,5],[352,-7,4],[352,-7,11]]){
  g.beginPath();g.arc(x,dy,r,0,Math.PI*2);g.fillStyle=g.strokeStyle=orange;g.lineWidth=1.5;
  if(r===11)g.stroke();else g.fill();
 }
 g.restore();
}
async function changeCamera(){
 if(handUI.session){endCamera();return}
 if(ride)return;
 if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){handUI.msg='Camera needs HTTPS or localhost';return}
 if(document.featurePolicy?.allowsFeature('camera')===false){handUI.msg='Camera disabled in this embed · open the sketch directly';return}
 boot();
 const s={feed:document.createElement('video'),guide:{},seen:0,count:0,since:0,down:0,up:0,travel:0,expiry:280};
 prepareGuide();
 handUI.session=s;handUI.msg='Waiting for camera access…';
 const live=()=>handUI.session===s;
 try{
  // Prefer a frame shape close to the enlarged drawing area, never force a resolution.
  const ratio01=width/(height*.83);
  const target01=ratio01<.88?[540,960]:ratio01<1.54?[800,600]:[960,540];
  const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'user'},
   width:{ideal:target01[0]},height:{ideal:target01[1]},frameRate:{ideal:30}}});
  if(!live()){stream.getTracks().forEach(track=>track.stop());return}
  s.feed.muted=true;s.feed.playsInline=true;s.feed.srcObject=stream;
  const track=stream.getVideoTracks()[0];
  s.mirror=track.getSettings?.()?.facingMode!=='environment';
  track.onended=()=>{if(live())endCamera('Camera disconnected')};
  await s.feed.play();
 }catch(err){if(live())endCamera(cameraReason(err));return}
 if(!live())return;
 async function begin01(){
  try{await startTracking01(s)}
  catch(err){if(live()){console.error('Hand model:',err);endCamera('Hand model could not load · check network and retry GESTURE')}return}
  if(!live())return;
  handUI.msg='Starting hand tracking…';
  s.raf=requestAnimationFrame(detectHands);
 }
 let last=-1,stamp=0;
 async function detectHands(){
  if(!live())return;
  const now=performance.now();
  if(!document.hidden&&now-stamp>=15&&s.feed.readyState>=2&&s.feed.videoWidth&&s.feed.currentTime!==last){
   last=s.feed.currentTime;stamp=now;
   let hands;
   try{
    if(s.cpu)hands=await s.cpu.detect(s.feed);
    else{
     const result=s.detector.detectForVideo(s.feed,now);
     const sides=result.handedness||result.handednesses;
     hands=result.landmarks.map((pts,i)=>({pts,tag:sides[i][0].categoryName,score:sides[i][0].score}));
    }
   }catch(err){
    if(!live())return;
    console.warn('Hand inference:',err);
    if(s.cpu){endCamera('CPU tracking stopped · retry GESTURE');return}
    useCPU01=true;handUI.model=null;
    try{s.detector.close()}catch{}
    s.detector=null;clearPenRL(s);s.roles=null;s.count=0;s.ready=false;
    return begin01();
   }
   if(!live())return;
   const done=performance.now();
   s.expiry=s.cpu?Math.min(1400,Math.max(420,(done-stamp)*2.6+95)):280;
   if(!s.ready){s.ready=true;handUI.msg=''}
   s.hands=hands.length;
   try{const pair=fixedHands(s,hands,done);handlePair(s,pair.pen,pair.switcher,done)}
   catch(err){console.error('Gesture input:',err);endCamera('Gesture input stopped · retry GESTURE');return}
  }
  if(live())s.raf=requestAnimationFrame(detectHands);
 }
 await begin01();
}
// The models expect selfie input. On raw frames "Left" is the player's right.
// Track palms in sensor space, independent of preview mirroring and list order.
function fixedHands(s,hands,now){
 const roles=s.roles??={},pair={},aspect=s.feed.videoWidth/s.feed.videoHeight||1.333;
 const dist=(a,b)=>Math.hypot((a.x-b.x)*aspect,a.y-b.y);
 const palms=[];
 for(const {tag,score,pts} of hands){
  if(!(score>=.58)||!['Left','Right'].includes(tag)||pts?.length!==21||
     !pts.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)))continue;
  let x=0,y=0;
  for(const j of [0,5,9,13,17]){x+=pts[j].x/5;y+=pts[j].y/5}
  palms.push({x,y,pts,tag,size:Math.max(.045,dist(pts[0],pts[9]),dist(pts[5],pts[17]))});
 }
 const overlap=palms.length===2&&dist(...palms)<.55*Math.min(...palms.map(p=>p.size));
 const drawing=ride?.id===-7;
 for(const key of ['pen','switcher']){
  if(roles[key]&&now-roles[key].time>s.expiry)delete roles[key];
 }
 const predict=t=>({x:t.x+t.vx*Math.min(90,now-t.time),y:t.y+t.vy*Math.min(90,now-t.time)});
 const prev={...roles};
 for(const [key,tag,other] of [['pen','Left','switcher'],['switcher','Right','pen']]){
  const t=prev[key],alt=prev[other],matches=palms.filter(p=>p.tag===tag);
  const p=matches.length===1&&!overlap?matches[0]:null;
  // Pause ambiguous frames. A new palm cannot take over an active stroke.
  if(!p||(!t&&drawing&&key==='pen')){
   if(t?.frames<3)delete roles[key];
   continue;
  }
  const d=t?dist(p,predict(t)):Infinity;
  if(alt?.frames===3&&dist(p,predict(alt))<Math.min(d*.8,alt.size*.65)){
   if(t?.frames<3)delete roles[key];
   continue;
  }
  if(!t||d>Math.max(.10,t.size*1.15)+Math.min(.14,(now-t.time)*.001)){
   if(t?.frames!==3)roles[key]={...p,time:now,frames:1,vx:0,vy:0};
   continue;
  }
  const dt=Math.max(16,now-t.time),frames=Math.min(3,t.frames+1);
  roles[key]={...p,time:now,frames,vx:(p.x-t.x)/dt,vy:(p.y-t.y)/dt};
  if(frames===3)pair[key]=p.pts;
 }
 return pair;
}
function clearPenRL(s){
 liftPen(s);s.pos=hover=null;s.armed=false;pad.style.cursor='default';
}
function handlePair(s,r,l,now){
 if(guideBlocks(s))return;
 if(!field.gesture)makeRoad();
 const aspect=s.feed.videoWidth/s.feed.videoHeight||1.333;
 const gap=(a,b)=>Math.hypot((a.x-b.x)*aspect,a.y-b.y);
 const frame=cameraRectRL(s.feed);
 if(l&&!cameraPointRL(frame,l[9]))l=null;
 nosHand(s,l,now,gap);if(ride&&ride.id!==-7)return;
 const tip=r&&cameraPointRL(frame,r[8]);
 if(!tip){
  s.down=0;
  if(s.pos&&(r||now-s.seen>s.expiry))clearPenRL(s);
 }
 else{
 let span=Math.max(.025,gap(r[0],r[9]),gap(r[5],r[17]));
 let pinch=gap(r[4],r[8])/span;
 const {x,y}=tip;
 let old=s.pos;
 if(old&&now-s.seen>s.expiry){liftPen(s);old=null}
 if(old){let dx=x-old.clientX,dy=y-old.clientY,d=Math.hypot(dx,dy);
 if(ride&&d>Math.hypot(width,height)*.32){liftPen(s);s.armed=false}}
 s.seen=now;
 const e={pointerId:-7,button:0,clientX:x,clientY:y,timeStamp:now};
 if(pinch>.48)s.armed=true;
 if(ride){
 s.up=pinch>.48?s.up+1:0;
 if(s.up>=2)liftPen(s);
 else if(!s.up){s.travel+=Math.hypot(x-old.clientX,y-old.clientY);steer(e);s.pos=e;
  if(s.guide?.practice&&hasHandLine(s))finishGuide(s);
 }
 }else{
 s.pos=e;steer(e);pad.style.cursor="default";s.down=pinch<.29&&s.armed&&!paused?s.down+1:0;
 if(s.down>=2){beginRide(e);s.armed=false;s.down=0}
 }
 }
 let n=0;
 if(l&&!ride){for(let j of [8,12,16,20]){
 if(gap(l[j],l[0])>1.17*gap(l[j-2],l[0])&&gap(l[j],l[j-3])>1.45*gap(l[j-2],l[j-3]))n++}}
 if(n!==s.count){s.count=n;s.since=now;s.committed=false}
 if(n&&!s.committed&&now-s.since>=400){selected=n-1;s.committed=true}
}
const modesRL={
 'Minor pentatonic':[0,3,5,7,10], 'Major pentatonic':[0,2,4,7,9],
 'Natural minor':[0,2,3,5,7,8,10], 'Major':[0,2,4,5,7,9,11],
 'Harmonic minor':[0,2,3,5,7,8,11], 'Dorian':[0,2,3,5,7,9,10],
 'Phrygian':[0,1,3,5,7,8,10], 'Phrygian dominant':[0,1,4,5,7,8,10],
 'Lydian':[0,2,4,6,7,9,11], 'Mixolydian':[0,2,4,5,7,9,10],
 'Minor blues':[0,3,5,6,7,10], 'Hirajoshi':[0,2,3,7,8], 'Whole tone':[0,2,4,6,8,10]};
const keysRL='C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' ');
let stepsRL=modesRL['Minor pentatonic'],tonicRL=2,camMix=.58;
function controlsRL(){
 const pane=document.createElement('details');pane.id='rl';
 const sheet=document.createElement('style');sheet.textContent=
 '#rl{position:fixed;z-index:10;left:12px;top:33px;color:#eef1fa;font:12px monospace;color-scheme:dark}#rl summary{cursor:pointer;list-style:none;color:#ced4df;padding:4px 2px;width:max-content;font-size:11px}#rl summary:hover,#rl[open] summary{color:#ff7790}#rl section{box-sizing:border-box;width:min(292px,94vw);padding:16px;margin-top:7px;background:#10131bf7;border:1px solid #343842;border-radius:8px;box-shadow:0 8px 32px #0008;max-height:calc(100vh - 85px);overflow:auto}#rl label{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px}#rl input,#rl select,#rl button{accent-color:#ff537c;background:#242936;border:1px solid #3c4351;color:white;border-radius:4px;font:12px monospace;padding:6px}#rl input[type=range]{width:100%;box-sizing:border-box;margin:0 0 16px;padding:0}#rl button{width:100%;cursor:pointer}#rl select{max-width:74%}';document.head.append(sheet);
 pane.innerHTML='<summary></summary><section><label>BPM<input type="number" min="60" max="200" value="140"></label><input aria-label="Tempo" type="range" min="60" max="200" value="140"><label>Root<select></select></label><label>Scale<select></select></label><label>Camera opacity<output>58%</output></label><input type="range" aria-label="Camera opacity" value="58"><button>Done</button></section>';
 document.body.append(pane);
 const [num,slider,mix]=pane.querySelectorAll('input'),[rootSel,scaleSel]=pane.querySelectorAll('select');
 keysRL.forEach(k=>rootSel.add(new Option(k,k)));rootSel.selectedIndex=2;
 Object.keys(modesRL).forEach(k=>scaleSel.add(new Option(k,k)));
 function refreshRL(){tonicRL=rootSel.selectedIndex;stepsRL=modesRL[scaleSel.value];
 let shortName=['Min pent','Maj pent','Minor','Major','Harm min','Dorian','Phryg','Phryg dom','Lydian','Mixolyd','Blues','Hirajoshi','Whole'][scaleSel.selectedIndex];
 pane.querySelector('summary').textContent=bpmRL+' BPM · '+rootSel.value+' '+shortName+' ▾'}
 function tempoRL(v){let now=ac?.currentTime||0,elapsed=(now-loopStart)/tickSec;
 bpmRL=Math.max(60,Math.min(200,Math.round(v)));tickSec=15/bpmRL;lap=32*tickSec;
 loopStart=now-elapsed*tickSec;num.value=slider.value=bpmRL;refreshRL()}
 const tempoButton=document.createElement('button');tempoButton.textContent='Set Drift tempo · 125 BPM';tempoButton.style.marginBottom='12px';tempoButton.onclick=()=>tempoRL(125);slider.after(tempoButton);
 slider.oninput=()=>tempoRL(+slider.value);num.onchange=()=>tempoRL(+num.value||bpmRL);
 rootSel.onchange=scaleSel.onchange=refreshRL;mix.oninput=()=>{camMix=+mix.value/100;pane.querySelector('output').value=mix.value+'%'};
 pane.querySelector('section button:last-child').onclick=()=>pane.open=false;
 pane.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')pane.open=false;if(e.key==='Enter'&&e.target===num)num.blur()};
 document.addEventListener('pointerdown',e=>{if(!pane.contains(e.target))pane.open=false});refreshRL();performanceRL(pane,tempoRL);
}
// Both display shapes use a centred cover crop for the art and camera.
function coverRect01(vw,vh){
 const {x,y,w,h,oval}=field.screen;
 const fitRatio=Math.max(w/vw,h/vh);
 const sw=Math.min(vw,w/fitRatio),sh=Math.min(vh,h/fitRatio);
 return {x,y,w,h,oval,vw,vh,sx:(vw-sw)/2,sy:(vh-sh)/2,sw,sh};
}
function cameraRectRL(feed){
 return {...coverRect01(feed.videoWidth||16,feed.videoHeight||9),mirror:handUI.session?.mirror!==false};
}
function cameraPointRL(frame,p){
 // Both detectors see the full, unmirrored sensor image. Match the preview transform.
 const {x,y,w,h,oval,vw,vh,sx,sy,sw,sh}=frame;
 const raw=(p.x*vw-sx)/sw,u=frame.mirror===false?raw:1-raw,v=(p.y*vh-sy)/sh;
 if(!inside01(u,v,oval))return null;
 return {x:x+u*w,y:y+v*h};
}
function drawFeedRL(g){let s=handUI.session;if(!s?.ready||!s.feed.videoWidth||s.feed.readyState<2||!camMix)return;
 const {x,y,w,h,sx,sy,sw,sh,mirror}=cameraRectRL(s.feed);
 g.save();g.globalAlpha=camMix;g.translate(x+(mirror?w:0),y);if(mirror)g.scale(-1,1);
 g.drawImage(s.feed,sx,sy,sw,sh,0,0,w,h);

 g.restore();
}

// All sources pass through one of five gain stages before master compression.
const stripsRL=['Drums','Engine','Gear Shift','Drift','Synth'].map(name=>({name,on:true}));
let soloRL=-1;
function audibleRL(i){return soloRL<0?stripsRL[i].on:soloRL===i}
function wireRL(){
 stripsRL.forEach((ch,i)=>{
 ch.node=ac.createGain();ch.node.gain.value=Number(audibleRL(i));
 ch.meter=ac.createAnalyser();ch.meter.fftSize=1024;ch.samples=new Float32Array(1024);
 ch.node.connect(ch.meter).connect(bus);
 });
}
function metersRL(){
 if(!ac||!stripsRL[0].bar?.isConnected||!stripsRL[0].bar.closest('details').open)return;
 stripsRL.forEach(ch=>{
 ch.meter.getFloatTimeDomainData(ch.samples);let peak=0;
 for(let j=0;j<ch.samples.length;j++)peak=Math.max(peak,Math.abs(ch.samples[j]));
 ch.bar.style.transform='scaleX('+(paused?0:Math.min(1,Math.sqrt(peak)*1.4))+')';
 });
}
function mixerRL(){
 const boxRL=document.createElement('details');boxRL.id='mixRL';
 const css=document.createElement('style');css.textContent=
 '#mixRL{position:fixed;z-index:12;left:144px;top:7px;color:#edf0f6;font:12px monospace}#mixRL summary{list-style:none;cursor:pointer;font:bold 11px monospace;letter-spacing:1px;padding:6px 9px;background:#222632;border-radius:4px}#mixRL[open] summary,#mixRL summary:hover{color:#ff7896}#mixRL section{position:fixed;left:clamp(8px,calc(100vw - 293px),144px);top:63px;width:min(275px,94vw);box-sizing:border-box;padding:15px;background:#10131bfa;border:1px solid #373d49;border-radius:8px;box-shadow:0 12px 34px #0009;max-height:calc(100vh - 90px);overflow:auto}#mixRL article{display:grid;grid-template-columns:1fr 52px 55px;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #ffffff12}#mixRL b{font-weight:500}#mixRL i{display:block;background:#71f0c1;height:2px;margin-top:6px;transform-origin:left;transform:scaleX(0);transition:transform 70ms}#mixRL button{font:11px monospace;color:#c8cfda;border:1px solid #363d4b;border-radius:4px;background:#202530;padding:7px;cursor:pointer}#mixRL button[aria-pressed=true]{background:#183c35;color:#7affd0;border-color:#266252}#mixRL button:last-child[aria-pressed=true]{color:#ff96ad;background:#582138;border-color:#93344c}#mixRL footer{display:flex;justify-content:space-between;margin-top:14px}#mixRL button:hover{border-color:white}@media(max-width:430px){#mixRL{left:auto;right:12px;top:111px}#mixRL section{top:142px;max-height:calc(100vh - 152px)}}';
 document.head.append(css);boxRL.innerHTML='<summary>MIXER ▾</summary><section></section>';document.body.append(boxRL);
 const panel=boxRL.querySelector('section'),caption=boxRL.querySelector('summary');
 function syncMix(){
 stripsRL.forEach((ch,i)=>{
 let on=audibleRL(i);ch.toggle.textContent=deckText(on?'ON':'OFF');ch.toggle.setAttribute('aria-pressed',String(on));ch.solo.setAttribute('aria-pressed',String(soloRL===i));
 ch.bar.parentNode.style.opacity=on?'1':'.45';
 if(ch.node){const param=ch.node.gain,now=ac.currentTime;param.cancelAndHoldAtTime(now);param.linearRampToValueAtTime(Number(on),now+.012)}
 });
 caption.textContent=soloRL>=0?'MIXER · S ▾':stripsRL.every(ch=>ch.on)?'MIXER ▾':'MIXER · '+stripsRL.filter(ch=>ch.on).length+' ▾';
 }
 stripsRL.forEach((ch,i)=>{
 const row=document.createElement('article');row.innerHTML='<b>'+ch.name+'<i></i></b><button></button><button>SOLO</button>';panel.append(row);
 [ch.toggle,ch.solo]=row.querySelectorAll('button');ch.bar=row.querySelector('i');
 ch.toggle.setAttribute('aria-label',ch.name);ch.solo.setAttribute('aria-label','Solo '+ch.name);
 ch.toggle.onclick=()=>{if(soloRL>=0){stripsRL.forEach((c,k)=>c.on=k===soloRL);soloRL=-1}ch.on=!ch.on;syncMix()};
 ch.solo.onclick=()=>{soloRL=soloRL===i?-1:i;syncMix()};
 });
 const foot=document.createElement('footer');foot.innerHTML='<button>ALL ON</button><button>ALL OFF</button><button>DONE</button>';panel.append(foot);
 const listenRL=document.createElement('button');listenRL.textContent='▶ DRIFT · 125 BPM';listenRL.style='width:100%;margin-top:12px;color:#8df4dc';listenRL.onclick=()=>previewDriftRL(listenRL);panel.append(listenRL);
 Array.from(foot.children).forEach((btn,i)=>btn.onclick=()=>{if(i===2){boxRL.open=false;return}soloRL=-1;stripsRL.forEach(ch=>ch.on=i===0);syncMix()});
 boxRL.onkeydown=e=>{if(e.key==='Escape')boxRL.open=false;if(e.key===' '||e.key==='Enter')e.stopPropagation()};
 document.addEventListener('pointerdown',e=>{if(!boxRL.contains(e.target))boxRL.open=false});syncMix();
}

// Two-bar grooves. The first stroke chooses a different kick line.
const grooveBank=[
 ['J Hip-Hop',96,[[0,6,10,16,23,26],[0,3,10,16,22,27,30],[0,7,10,15,16,24,27],[0,6,9,16,19,26,29]]],
 ['Breakbeat',140,[[0,6,10,16,19,26,30],[0,3,8,11,16,22,25,30],[0,7,10,14,16,18,24,27],[0,2,9,14,16,23,26,31]]],
 ['Drum & Bass',172,[[0,10,16,26],[0,10,16,22,26],[0,7,10,16,26,30],[0,10,15,16,25,27]]]
];
let genreRL=1,variantRL=[-1,-1,-1],boostAt=Infinity,lastBell=-10;
function newBeat(){let prev=variantRL[genreRL];variantRL[genreRL]=prev<0?Math.floor(Math.random()*4):(prev+1+Math.floor(Math.random()*3))%4}
function playPos(q){return q+(q>=boostAt&&q<boostAt+32?q-boostAt:0)}
function fireNOS(){if(!ac||paused||!tracks.some(Boolean))return;
 let q=(ac.currentTime-loopStart)/tickSec;if(Number.isFinite(boostAt)&&q<boostAt+32)return;
 boostAt=4*Math.ceil(Math.max(nextTick+2,q+2)/4);
 hit(4,ac.currentTime,410,4800,Math.min(.88,(boostAt-q)*tickSec),.14,'air',3)}
function nosHand(s,l,now,gap){
 if(!l){s.fistTime=null;return}
 let palm=gap(l[0],l[9]);let fist=palm>.04&&[8,12,16,20].every(j=>gap(l[j],l[0])<gap(l[j-2],l[0])*1.04&&gap(l[j],l[j-3])<palm*.69);
 if(!fist){s.fistTime=null;if(gap(l[8],l[0])>1.32*palm)s.latched=false;return}
 if(s.fistTime==null)s.fistTime=now;
 if(!s.latched&&now-s.fistTime>=350){fireNOS();s.latched=true}
}
// A single shared five-attack rhythm per bar. Pitch follows the strongest bend.
function driftNoteRL(t,p,j,unit){
 const rootIndex=Math.min(stepsRL.length-1,Math.floor((1-p.y)*stepsRL.length));
 const degreeRL=rootIndex+[0,0,2,0,0,1][j];
 const hzRL=261.625565*2**((tonicRL+stepsRL[degreeRL%stepsRL.length])/12+Math.floor(degreeRL/stepsRL.length));
 const baseRL=hzRL>700?hzRL/2:hzRL;
 const strength=[1,.84,1.08,.94,.87,.64][j]*(.52+.58*p.skid);
 const ringRL=Math.min(.68,unit*[3.3,4.4,2.45,2.55,2.75,1.9][j]);
 for(const [mul,vol,life] of [[1,.235,1],[1.008,.102,.93],[2.64,.085,.51],[3.92,.044,.32],[5.19,.028,.2],[6.68,.013,.13]]){
 let hz=baseRL*mul;hit(3,t,hz*1.004,hz,ringRL*life,strength*vol);
 // One damped dotted-eighth repeat through the Drift mixer strip.
 if(mul<4&&!(p.step>=13))hit(3,t+unit*3,hz*1.003,hz,ringRL*life*.88,strength*vol*.10,'sine',.7,3400)}
 hit(3,t,4100,1250,.029,.095*strength,'air',2);
}
const driftPatternsRL=[
 ['RIGHT',[0,3,6,8,12]],['LEFT',[0,2,6,9,13]],
 ['RISE',[0,3,7,10,14]],['FALL',[0,2,5,8,11,14]],
 ['SWITCH',[0,3,6,10,13]],['ARC',[0,3,5,9,12,15]]
];
let anchorRL=null,previewUntil=-1,listenIndexRL=0;
function readShapeRL(path,half){
 // Evaluate motion in time, independent of camera resolution and pointer rate.
 const points=Array.from({length:13},(_,i)=>samplePath(path,(half+i/12)/2));
 const startPt=points[0],endPt=points[12];let dx=endPt.x-startPt.x,dy=endPt.y-startPt.y;
 let travel=0,heading=null,bendSum=0,curl=0,peakPoint=points[6],intensity=0;
 for(let i=1;i<points.length;i++){
 const p=points[i],a=points[i-1],vx=p.x-a.x,vy=p.y-a.y,len=Math.hypot(vx,vy);
 if(len<.004)continue;travel+=len;
 const angleRL=Math.atan2(vy,vx);
 if(heading!==null){let diff=angleRL-heading,turn=Math.atan2(Math.sin(diff),Math.cos(diff));bendSum+=Math.abs(turn);curl+=turn;
 let power=Math.abs(turn)*(.42+a.v);if(power>intensity){intensity=power;peakPoint=a}}
 heading=angleRL;
 }
 if(travel<.035)return null;
 let kind=Math.abs(dy)>.6*Math.abs(dx)?(dy<0?2:3):(dx<0?1:0);
 if(bendSum>1.18&&Math.hypot(dx,dy)<travel*.91)kind=Math.abs(curl)>bendSum*.68&&Math.abs(curl)<2.85?5:4;
 const force=clamp01(Math.max(intensity*.77,travel*.26));
 return {kind,y:peakPoint.y,skid:force,weight:force+Math.min(.4,travel*.4),path};
}
function traceScoreRL(){
 const bins=Array.from({length:16},(_,step)=>({step,score:0,bend:0,weight:0}));
 let paths=tracks.map((p,i)=>ride?.i===i?null:p),count=0;
 paths.forEach(path=>{if(!path)return;
 for(const shape of path.shapesRL){if(!shape)continue;count++;
 for(const step01 of driftPatternsRL[shape.kind][1])bins[step01].score+=.38+.24*shape.weight;
 }
 // Fold both laps of sixteen steps onto one fill. Ignore pen jitter.
 for(let n=0;n<32;n++){
 const u=n/32,p=samplePath(path,u),a=samplePath(path,Math.max(0,u-.038)),b=samplePath(path,Math.min(1,u+.038));
 const x=p.x-a.x,y=p.y-a.y,X=b.x-p.x,Y=b.y-p.y,L=Math.hypot(x,y),M=Math.hypot(X,Y);
 const angle=Math.abs(Math.atan2(x*Y-y*X,x*X+y*Y));
 const bend=clamp01((angle-.14)/1.55)*clamp01(Math.min(L,M)/.014);
 const bin=bins[n%16],power=bend*2.4+Math.min(.37,Math.abs(L-M)*6)+.14;
 bin.score+=power;bin.bend+=bend;
 if(power>bin.weight)Object.assign(bin,{weight:power,path,y:clamp01(p.y),skid:clamp01(.32+bend*.64+(p.skid||0)*.2)});
 }});
 if(!count)return null;
 const density=bins.reduce((s,b)=>s+b.bend,0)/Math.max(1,count/2);
 const limit=Math.min(6,3+Math.round(density*.85));
 let hits=[bins[0]];
 for(const bin of bins.slice(1).sort((a,b)=>b.score-a.score)){
 if(hits.length>=limit)break;
 if(hits.every(h=>Math.abs(h.step-bin.step)>=2))hits.push(bin);
 }
 return {paths,hits:hits.sort((a,b)=>a.step-b.step)};
}
function driftBarRL(t,k,q){
 const slot=k%16;
 if(!slot||!anchorRL||tracks.some((p,i)=>(ride?.i===i?null:p)!==anchorRL.paths[i]))anchorRL=traceScoreRL();
 if(!anchorRL||t<previewUntil)return;
 const j=anchorRL.hits.findIndex(h=>h.step===slot);
 if(j>=0)driftNoteRL(t,anchorRL.hits[j],j,tickSec);
}
function sharpTurnRL(t,p){
 if(p.skid>.72){hit(0,t,185,92,.105,.095,'triangle');hit(0,t,2600,670,.102,.16,'air');hit(2,t+.027,145,56,.065,.085,'triangle')}
}
function previewDriftRL(btn){
 boot();if(paused)toggleRun();let start=ac.currentTime+.04,unit=15/125;
 if(start<previewUntil)return;
 previewUntil=start+16*unit;
 const example={y:.68,skid:.8};
 let previewShape=driftPatternsRL[listenIndexRL++%driftPatternsRL.length];
 previewShape[1].forEach((stepRL,j)=>driftNoteRL(start+stepRL*unit,example,j,unit));
 btn.textContent=previewShape[0]+' · 125 BPM';setTimeout(()=>btn.textContent='▶ DRIFT · 125 BPM',1980);
}
function rhythmRL(t,k,q){
 let mode=genreRL,heavy=q>=boostAt&&q<boostAt+32;
 if(q===boostAt-1)return false;
 if(heavy&&(!tracks[1]||ride?.i===1)&&k%8===0)guitarGT(t,261.6256*2**(tonicRL/12),4,.65);
 let swing=mode===0 ? .16:mode===1 ? .065:0,at=t+(k%2?swing*tickSec:0);
 const kicks=grooveBank[mode][2][Math.max(0,variantRL[mode])];
 let low=kicks.includes(k)||q===boostAt;
 if(low)kick(at);
 if(q===boostAt){let sub=32.7032*2**(tonicRL/12);hit(4,t,sub*3,sub,.78,.43);hit(4,t,5900,780,.46,.21,'air')}
 if(k%8===4){let st=t+(mode===0 ? .016:0);hit(0,st,206,106,.13,.18,'triangle');hit(0,st,3200,1420,mode===2 ? .13:.19,.32,'air');if(mode===0)hit(0,st+.019,2100,900,.14,.12,'air')}
 const ghosts=[[11,30],[3,15,23,29],[7,11,15,19,23,30]][mode];
 if(ghosts.includes(k)&&!low)hit(0,at,2400,1200,.074,.085,'air');
 if(k%2===0||heavy||mode===2||mode===1&&k%8===7){let openHat=k%16===14;hit(0,at,8600,5200,openHat ? .155:.052,k%2 ? .043:k%4 ? .104:.069,'air')}
 return low;
}
function performanceRL(pane,tempo){
 let row=document.createElement('label'),list=document.createElement('select');row.textContent='Groove';row.append(list);
 grooveBank.forEach(item=>list.add(new Option(item[0],item[0])));list.selectedIndex=genreRL;
 pane.querySelector('section').prepend(row);panelGT(row);list.onchange=()=>{genreRL=list.selectedIndex;if(tracks.some(Boolean))newBeat();tempo(grooveBank[genreRL][1])};
 window.addEventListener('keydown',e=>{if(!e.repeat&&!e.metaKey&&!e.ctrlKey&&e.code==='KeyN')fireNOS()});
}
// Supra: commit one patch per completed stroke. NOS never advances the sequence.
const patchesGT=['03 CHORUS','04 MUTE','06 DRIVE','10 GLIDE','07 REVERSE'];
let modeGT=-1,nextGT=0,bankGT=[],infoGT,curveGT;
function panelGT(row){
 const label=document.createElement('label'),sel=document.createElement('select');
 label.textContent='Lead';sel.setAttribute('aria-label','Supra Lead');label.append(sel);row.after(label);
 ['Auto · per stroke',...patchesGT.slice(0,4)].forEach((s,i)=>sel.add(new Option(s,i-1)));
 infoGT=document.createElement('div');infoGT.style='color:#8ccfc8;font:10px monospace;margin:-4px 0 15px';label.after(infoGT);
 sel.onchange=()=>{modeGT=+sel.value;if(modeGT>=0){if(tracks[1])tracks[1].patch=modeGT;nextGT=(modeGT+1)%4}sel.blur()};
}
function nameGT(){
 let q=ac?(ac.currentTime-loopStart)/tickSec:0;
 let patch=q>=boostAt&&q<boostAt+32?4:tracks[1]?.patch??(modeGT<0?nextGT:modeGT);
 let deckLabel=zhUI?(modeGT<0?'自动':'锁定')+' · NOS 07 REV · '+(bankGT[0]&&bankGT[1]?'采样':bankGT.failed?'拨弦':'加载中'):(modeGT<0?'AUTO':'LOCK')+' · NOS 07 REV · '+(bankGT[0]&&bankGT[1]?'SAMPLES':bankGT.failed?'PLUCK':'LOADING');
 if(infoGT&&infoGT.textContent!==deckLabel)infoGT.textContent=deckLabel;
 return patchesGT[patch];
}
async function samplesGT(){
 curveGT=Float32Array.from({length:2049},(_,i)=>Math.tanh((i/1024-1)*6));
 await Promise.all(['clean','muted'].map(async(type,i)=>{
 try{
 const r=await fetch('https://gleitz.github.io/midi-js-soundfonts/MusyngKite/electric_guitar_'+type+'-mp3/D4.mp3');if(!r.ok)throw Error();
 const buf=await new OfflineAudioContext(1,44100,44100).decodeAudioData(await r.arrayBuffer());
 const data=buf.getChannelData(0);let peak=0;for(const v of data)peak=Math.max(peak,Math.abs(v));if(!peak)throw Error();
 const start=data.findIndex(v=>Math.abs(v)>.035*peak);
 const mono=new AudioBuffer({length:data.length-start,sampleRate:buf.sampleRate,numberOfChannels:1});
 mono.getChannelData(0).set(data.slice(start).map(v=>v/peak));bankGT[i]=mono;
 }catch(e){bankGT.failed=true}
 }));
}
function pluckGT(){
 if(bankGT.backup)return bankGT.backup;
 const a=new AudioBuffer({numberOfChannels:1,length:44100,sampleRate:44100}),x=a.getChannelData(0);
 for(let n=0;n<x.length;n++)x[n]=n<150?Math.random()-.5:.497*(x[n-150]+x[n-149]);
 return bankGT.backup=a;
}
function guitarGT(t,hz,patch,v){
 const rev=patch===4,mute=patch===1,drive=patch===2,glide=patch===3;
 if(!(hz>0&&Number.isFinite(hz)))return;while(hz<185)hz*=2;while(hz>780)hz/=2;
 const rate=hz/293.665,beat=tickSec*4,d=mute?Math.min(.119,beat*.39):Math.min(.57,beat*(rev?.93:.87));
 let buffer=bankGT[mute?1:0]||bankGT[0]||pluckGT();
 if(rev){const n=Math.min(buffer.length,Math.ceil(d*rate*buffer.sampleRate));let b=ac.createBuffer(1,n,buffer.sampleRate);b.getChannelData(0).set(buffer.getChannelData(0).slice(0,n).reverse());buffer=b}
 let hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter(),env=ac.createGain();hp.type='highpass';hp.frequency.value=drive?325:155;
 if(drive){let sh=ac.createWaveShaper();sh.curve=curveGT;sh.oversample='2x';hp.connect(sh).connect(lp)}else hp.connect(lp);
 lp.frequency.setValueAtTime([3300,3900,3550,2900,3200][patch],t);lp.frequency.exponentialRampToValueAtTime([870,1000,2100,1750,3500][patch],t+d);
 const gain=[.185,.42,.094,.2,.32][patch]*(.83+.27*clamp01(v));
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(gain,t+(rev?d*.94:.004));if(!rev)env.gain.exponentialRampToValueAtTime(gain*(mute?.1:.55),t+d*.85);env.gain.exponentialRampToValueAtTime(.0001,t+d+(rev?.012:mute?.045:.16));lp.connect(env);env.connect(stripsRL[4].node);
 function layer(det,vol,offset,pan,saw=false){
 const s=saw?ac.createOscillator():ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner(),at=t+offset;
 if(saw)s.type='sawtooth';else s.buffer=buffer;
 const par=saw?s.frequency:s.playbackRate,target=(saw?hz:rate)*2**(det/1200);
 par.setValueAtTime(target*2**((glide?-2:drive?-.34:0)/12),at);par.setTargetAtTime(target,at+.001,.047);
 g.gain.setValueAtTime(saw?0:vol,at);if(saw)g.gain.linearRampToValueAtTime(vol,at+.096);
 p.pan.value=pan;s.connect(g).connect(p).connect(hp);s.start(at);s.stop(t+d+.18);
 }
 layer(0,1,0,0);
 if(!patch){layer(7.5,.77,.021,-.92);layer(-6,.6,.034,.92)}
 if(glide){layer(-6,.24,.001,-.76,true);layer(6,.24,.001,.76,true);layer(0,.18,0,0,true)}
 if(rev)layer(-8,.55,.012,-.72);
 for(let j=1;j<=2;j++){
 const delay=ac.createDelay(2),wet=ac.createGain(),pan=ac.createStereoPanner();delay.delayTime.value=j*tickSec*(drive?2:3);wet.gain.value=[.27,.48,.14,.25,.33][patch]**j;pan.pan.value=j===1?.8:-.8;env.connect(delay).connect(wet).connect(pan).connect(stripsRL[4].node);
 }
}


// Record the rendered canvas and post-compressor mix on the audio clock.
const recSizeRL = { width: 1920, height: 1080 };
let recorderRL, recordButtonRL, recordStatusRL, recordLinkRL, takeUrlRL, tapModuleRL;

function recordControlsRL() {
  const controls = document.createElement('div');
  controls.id = 'recordRL';
  controls.innerHTML = '<button type="button" aria-pressed="false">● Record</button><span role="status"></span><a hidden download="garage-deck-01.mp4">Save MP4</a>';
  [recordButtonRL, recordStatusRL, recordLinkRL] = controls.children;
  recordButtonRL.onclick = toggleRecordingRL;
  controls.onkeydown = event => event.stopPropagation();
  const style = document.createElement('style');
  style.textContent = '#recordRL{position:fixed;top:4px;right:8px;z-index:11;display:flex;align-items:center;gap:7px;font:11px monospace;color:#edf0f6}#recordRL button,#recordRL a{border:1px solid #454858;border-radius:4px;padding:3px 7px;color:inherit;background:#222632;font:inherit;text-decoration:none;cursor:pointer}#recordRL button[aria-pressed=true]{background:#831f35;border-color:#ff6b84;color:#fff}#recordRL button:disabled{cursor:wait;opacity:.75}#recordRL span:not(:empty){position:absolute;right:0;top:61px;max-width:62vw;width:max-content;padding:5px 7px;border-radius:4px;background:#161821;color:#f7c3cf;pointer-events:none}@media(max-width:520px){#recordRL span:not(:empty){top:99px}}';
  document.head.append(style);
  document.body.append(controls);
}

async function toggleRecordingRL() {
  if (recorderRL) {
    recorderRL.stop();
    return;
  }
  recordButtonRL.disabled = true;
  recordStatusRL.textContent = deckText('Preparing MP4…');
  try {
    if (!window.VideoEncoder || !window.AudioEncoder) throw Error('MP4 recording requires WebCodecs. Try Chrome.');
    boot();
    if (paused) toggleRun();
    await ac.resume();
    recorderRL = await createRecorderRL();
    if (paused || document.hidden) {
      recorderRL.cancel('Recording canceled. Resume and try again.');
      return;
    }
    recordButtonRL.setAttribute('aria-pressed', 'true');
    recordStatusRL.textContent = deckText('Recording · 1080p MP4');
    recorderRL.begin();
  } catch (error) {
    recordStatusRL.textContent = deckText(error.message || 'Could not start recording.');
  } finally {
    if (!recorderRL?.stopping) recordButtonRL.disabled = false;
  }
}

async function createRecorderRL() {
  const { Muxer, ArrayBufferTarget } = await import('https://cdn.jsdelivr.net/npm/mp4-muxer@5.2.2/build/mp4-muxer.mjs');
  const rate = ac.sampleRate;
  const videoConfig = { ...recSizeRL, codec: 'avc1.420028', bitrate: 6000000,
    framerate: 30, latencyMode: 'realtime', avc: { format: 'avc' } };
  const audioConfig = { codec: 'mp4a.40.2', sampleRate: rate, numberOfChannels: 2, bitrate: 160000 };
  const support = await Promise.all([VideoEncoder.isConfigSupported(videoConfig), AudioEncoder.isConfigSupported(audioConfig)]);
  if (support.some(config => !config.supported)) throw Error('H.264/AAC recording is unavailable in this browser.');
  if (!tapModuleRL) {
    const script = new Blob([`
      registerProcessor('garage-recording-tap', class extends AudioWorkletProcessor {
        constructor() {
          super();
          this.pcm = new Float32Array(4096);
          this.used = 0;
          this.port.onmessage = () => {
            this.finished = true;
            this.flush();
            this.port.postMessage(null);
          };
        }
        flush() {
          if (!this.used) return;
          const pcm = this.pcm.slice(0, this.used);
          this.port.postMessage({ first: this.first, pcm }, [pcm.buffer]);
          this.used = 0;
        }
        process(inputs, outputs) {
          if (this.finished) return false;
          const [left, right = left] = inputs[0];
          for (let i = 0; i < outputs[0][0].length; i++) {
            if (!this.used) this.first = currentFrame + i;
            this.pcm[this.used++] = left ? left[i] : 0;
            this.pcm[this.used++] = right ? right[i] : 0;
            if (this.used === this.pcm.length) this.flush();
          }
          return true;
        }
      });`], { type: 'text/javascript' });
    const url = URL.createObjectURL(script);
    tapModuleRL = ac.audioWorklet.addModule(url).catch(error => {
      tapModuleRL = null;
      throw error;
    }).finally(() => URL.revokeObjectURL(url));
  }
  await tapModuleRL;
  const canvas = document.createElement('canvas');
  canvas.width = recSizeRL.width;
  canvas.height = recSizeRL.height;
  const composite = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  const muxer = new Muxer({ target: new ArrayBufferTarget(), fastStart: 'in-memory', firstTimestampBehavior: 'strict',
    video: { codec: 'avc', ...recSizeRL }, audio: { codec: 'aac', sampleRate: rate, numberOfChannels: 2 } });
  const tap = new AudioWorkletNode(ac, 'garage-recording-tap', { channelCount: 2, channelCountMode: 'explicit' });
  let origin, end = Infinity, pending, keyTime = -2000000, closed = false, audioStarted = false, releaseAudio, timeout;
  const micros = samples => Math.round(samples * 1000000 / rate);
  const sample = () => Math.round(ac.currentTime * rate);

  function cleanup(message) {
    if (closed) return;
    closed = true;
    clearTimeout(timeout);
    releaseAudio?.();
    pending?.close();
    try { master.disconnect(tap); } catch {}
    tap.disconnect();
    tap.port.close();
    for (const encoder of [video, audio]) if (encoder.state !== 'closed') encoder.close();
    recorderRL = null;
    recordButtonRL.textContent = '● Record';
    recordButtonRL.setAttribute('aria-pressed', 'false');
    recordButtonRL.disabled = false;
    recordStatusRL.textContent = deckText(message);
  }
  const fail = error => cleanup('Recording failed · ' + (error.message || 'Please retry.'));
  const video = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error: fail });
  const audio = new AudioEncoder({ output: (chunk, meta) => muxer.addAudioChunk(chunk, meta), error: fail });
  const encodeFrame = nextTime => {
    const keyFrame = pending.timestamp - keyTime >= 2000000;
    const frame = new VideoFrame(pending, { timestamp: pending.timestamp, duration: nextTime - pending.timestamp });
    try { video.encode(frame, { keyFrame }); } finally { frame.close(); }
    if (keyFrame) keyTime = pending.timestamp;
    pending.close();
    pending = null;
  };
  tap.onprocessorerror = () => fail(Error('Audio capture stopped.'));
  tap.port.onmessage = async ({ data }) => {
    if (closed) return;
    try {
      if (!data) {
        clearTimeout(timeout);
        releaseAudio?.();
        await Promise.all([video.flush(), audio.flush()]);
        muxer.finalize();
        if (takeUrlRL) URL.revokeObjectURL(takeUrlRL);
        takeUrlRL = URL.createObjectURL(new Blob([muxer.target.buffer], { type: 'video/mp4' }));
        recordLinkRL.href = takeUrlRL;
        recordLinkRL.hidden = false;
        cleanup('MP4 ready');
        recordLinkRL.click();
        return;
      }
      const { first, pcm } = data;
      const from = Math.max(first, origin);
      const to = Math.min(first + pcm.length / 2, end);
      if (to <= from) return;
      let interleaved = pcm.subarray((from - first) * 2, (to - first) * 2);
      const start = audioStarted ? from : origin;
      if (start < from) {
        const leadingSilence = new Float32Array((to - start) * 2);
        leadingSilence.set(interleaved, (from - start) * 2);
        interleaved = leadingSilence;
      }
      audioStarted = true;
      const block = new AudioData({ format: 'f32', sampleRate: rate, numberOfChannels: 2,
        numberOfFrames: to - start, timestamp: micros(start - origin), data: interleaved });
      try { audio.encode(block); } finally { block.close(); }
    } catch (error) { fail(error); }
  };

  function capture(timestamp) {
    try {
      if (pending) encodeFrame(timestamp);
      const videoScale = Math.min(canvas.width / pad.width, canvas.height / pad.height);
      const w = pad.width * videoScale, h = pad.height * videoScale;
      composite.fillStyle = '#090b10';
      composite.fillRect(0, 0, canvas.width, canvas.height);
      composite.drawImage(pad, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
      const frameBytes = composite.getImageData(0, 0, canvas.width, canvas.height).data;
      pending = new VideoFrame(frameBytes, { format: 'RGBA', codedWidth: canvas.width,
        codedHeight: canvas.height, timestamp, transfer: [frameBytes.buffer] });
    } catch (error) { fail(error); }
  }

  return {
    get stopping() { return end !== Infinity; },
    cancel: cleanup,
    begin() {
      try {
        video.configure(videoConfig);
        audio.configure(audioConfig);
        origin = sample();
        master.connect(tap);
        tap.connect(ac.destination);
        capture(0);
      } catch (error) { fail(error); }
    },
    frame() {
      if (closed || this.stopping || !pending) return;
      const timestamp = micros(sample() - origin);
      const seconds = Math.floor(timestamp / 1000000);
      const time = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
      if (recordButtonRL.textContent !== '■ Stop ' + time) recordButtonRL.textContent = '■ Stop ' + time;
      if (video.encodeQueueSize < 4 && timestamp - pending.timestamp >= 30000) capture(timestamp);
    },
    stop() {
      if (this.stopping || closed) return Promise.resolve();
      end = sample();
      if (!pending || end - origin < rate / 10) {
        cleanup('Hold Record for at least a moment.');
        return Promise.resolve();
      }
      recordButtonRL.disabled = true;
      recordButtonRL.textContent = 'Saving…';
      recordStatusRL.textContent = deckText('Finishing MP4…');
      const audioDrained = new Promise(resolve => { releaseAudio = resolve; });
      try {
        encodeFrame(Math.max(pending.timestamp + 1, micros(end - origin)));
        timeout = setTimeout(() => fail(Error('Audio capture did not finish.')), 4000);
        tap.port.postMessage('finish');
      } catch (error) { fail(error); }
      return audioDrained;
    }
  };
}

// Chrome Score | orthographic model, animated reflections behind the live feed.
const drawChromeScore01=(()=>{
 const settings={metal:25,staff:6,room:3,warm:2,speed:3,fps:19};
 // Preserve the lower note pair in a wide deck and the full score at 16:9.
 const centerY=h=>h<=392?653.5-h/2:337.5+120*(675-h)/283;
// Units match the front elevation of the 1200 by 675 artwork. Positive z faces the camera.
function sculpt(){
 const V=[],I=[],parts=[];
 const tau=Math.PI*2;
 function surface(name,rows,cols,kind,point){
  const start=I.length,off=V.length/7;
  for(let y=0;y<=rows;y++){for(let x=0;x<cols;x++){
   V.push(...point(y/rows,x*tau/cols),kind);
   if(y===0)continue;
   const a=off+(y-1)*cols+x,b=a-x+(x+1)%cols;
   if(name.includes('head')||name.includes('bead')||name==='Treble foot'||name==='Echo')I.push(a,a+cols,b,b,a+cols,b+cols);
   else I.push(a,b,a+cols,b,b+cols,a+cols);
  }}
  for(const ring of [off,off+rows*cols]){
   for(let k=1;k<cols-1;k++){
    if(ring===off)I.push(ring,ring+k+1,ring+k);else I.push(ring,ring+k,ring+k+1);
   }
  }
  parts.push({name,start,length:I.length-start,kind});
 }
 function tube(name,z,points,kind=1,aspect=1){
  const list=points.map(([x,y,r,d=0])=>[x,y,r,d+z]);
  const last=list.length-1;
  function at(t){
   const i=Math.min(last-1,Math.max(0,t|0)),u=t-i;
   const a=list[Math.max(i-1,0)],b=list[i],c=list[i+1],d=list[Math.min(i+2,last)];
   return b.map((v,j)=>v+.5*u*(c[j]-a[j]+u*(2*a[j]-5*v+4*c[j]-d[j]+u*(3*(v-c[j])+d[j]-a[j]))));
  }
  const segments=last*(kind===2?9:6),sides=kind===2?14:20;
  let frame;
  surface(name,segments,sides,kind,(t,f)=>{
   if(f===0){
    const u=t*last,[x,y,r,h]=at(u),m=at(u-.002),p=at(u+.002);
    const dx=p[0]-m[0],dy=p[1]-m[1],dz=p[3]-m[3],len=Math.hypot(dx,dy)||1,tangentLength=Math.hypot(len,dz);
    frame={x,y,h,r:Math.max(.1,r),a:dx/len,b:dy/len,c:len/tangentLength,d:dz/tangentLength,s:(p[2]-m[2])/tangentLength};
   }
   const {x,y,h,r,a,b,c,d,s}=frame,C=Math.cos(f),S=Math.sin(f);
   const nx=-b*C-a*d*S/aspect-s*a*c,ny=a*C-b*d*S/aspect-s*b*c,nz=c*S/aspect-s*d;
   const q=1/Math.hypot(nx,ny,nz);
   return [x-r*(b*C+a*d*S*aspect),y+r*(a*C-b*d*S*aspect),h+r*c*S*aspect,nx*q,ny*q,nz*q];
  });
 }
 function oval(name,x,y,z,w,h,d,angle){
  const a=Math.cos(angle),b=Math.sin(angle);
  surface(name,18,36,1,(t,f)=>{
   const X=Math.cos(f)*Math.sin(t*Math.PI),Y=Math.sin(f)*Math.sin(t*Math.PI),Z=Math.cos(t*Math.PI);
   const q=1/Math.hypot(X/w,Y/h,Z/d);
   return [x+w*X*a-h*Y*b,y+w*X*b+h*Y*a,z+d*Z,q*(X*a/w-Y*b/h),q*(X*b/w+Y*a/h),q*Z/d];
  });
 }
 const rails=[
 [[-80,215,23],[30,138,20],[145,64,17],[263,11,13],[390,-39,11],[574,-77,10]],
 [[-90,427,24],[-2,348,21],[145,246,17],[272,161,16],[414,85,14],[590,37,12],[734,27,11],[894,43,10],[1055,83,9],[1153,95,8],[1200,61,8],[1260,-26,7]],
 [[-102,678,24],[0,568,23],[120,448,20],[249,334,17],[391,233,15],[563,149,14],[742,108,12],[894,108,10],[1035,142,9],[1144,171,8],[1200,158,8],[1270,96,6]],
 [[-24,805,24],[100,680,22],[243,520,20],[347,423,18],[503,306,16],[678,223,14],[822,181,11],[957,181,10],[1121,217,9],[1196,213,8],[1291,145,6]],
 [[176,818,24],[342,628,20],[437,496,18],[552,391,16],[719,298,14],[883,248,12],[1011,248,11],[1145,269,9],[1222,253,9],[1284,183,7]]
 ];
 rails.forEach((P,i)=>tube('Staff '+(i+1),-87+i*13,P.map(([x,y,r])=>[x,y,r,34-75*x/1200]),2));
 for(let j=0;j<5;j++){tube('Return '+(j+1),-184-j*10,[[538-j*33,180,5],[612-j*31,273,6],[701-j*29,361+j*34,7],[841-j*22,437+j*51,8],[996-j*9,468+j*56,9],[1124,477+j*59,9],[1320,452+j*61,10],[1550,380+j*62,11]],3);}
 tube('Near loop',101,[[-92,-41,19],[28,80,19],[163,172,22],[253,210,25],[324,204,30],[364,155,34],[358,73,40],[321,5,46],[274,-49,51],[202,-110,55]],1,.82);
 tube('Near hook',83,[[180,-90,21],[193,32,20],[203,162,20],[209,285,20],[195,395,22],[164,431,23],[110,436,22],[30,411,20],[-81,357,17]]);
 oval('Near bead',11,258,138,106,90,79,.77);
 tube('Near stem',120,[[96,244,12],[65,173,13],[35,111,15],[-50,-24,19]]);
 const noteStart=V.length;
 tube('Eighth stem',116,[[382,581,16],[401,511,17],[425,366,18],[449,214,20],[470,93,21]],1,.7);
 oval('Stem cap',470,93,116,21,8,14.7,.17);
 oval('Eighth head',304,608,121,104,74,62,-.51);
 tube('Eighth flag',109,[[468,94,18],[476,186,19],[485,236,25],[527,273,18],[550,333,13],[552,404,9],[531,482,6],[489,568,2]],1,.62);
 const noteEnd=V.length;
 tube('Treble coil',42,[[723,318,1.1],[696,315,4],[677,298,5],[681,255,6],[714,224,8],[755,213,9],[787,233,8],[793,269,7],[767,317,6.5],[704,356,6],[632,371,7.5],[591,356,10],[577,322,14],[589,256,16],[636,184,15],[688,112,11],[704,59,9],[695,22,8],[676,7,7],[655,18,6.5],[643,58,5.5],[655,112,5],[701,205,4,-17],[759,307,3.6,-15],[786,379,3.8],[778,422,4],[750,449,4.5],[713,447,6],[705,426,6]],1,.92);
 oval('Treble foot',729,422,45,41,21,19,-.68);
 tube('Flat upright',16,[[846,-50,8],[815,48,8],[779,146,8]]);
 tube('Flat belly',16,[[806,86,6],[829,72,8],[855,78,10],[864,99,9],[848,120,7],[779,146,3]]);
 function eighth(x,y,z,s,tilt,tag){
  oval(tag+' head',x,y,z,42*s,31*s,30*s,-.32);
  const tipX=x+s*(37+98*tilt),tipY=y-253*s;
  tube(tag+' stem',z,[[x+35*s,y-8*s,5*s],[x+36*s+48*s*tilt,y-132*s,6*s],[tipX,tipY,6*s]]);
  for(let m=0;m<2;m++){
   const dx=tipX-21*m*s*tilt,dy=tipY+61*m*s;
   tube(tag+' wing '+m,z,[[dx,dy,4.8*s],[dx+6*s,dy+26*s,8*s],[dx+29*s,dy+65*s,11*s],[dx+32*s,dy+103*s,7*s],[dx+13*s,dy+153*s,3*s],[dx-14*s,dy+195*s,s]],1,.48);
  }
 }
 eighth(851,294,36,1,1,'Double');
 eighth(1076,178,13,.53,.65,'Upper');
 eighth(1111,298,28,.38,1.2,'Far');
 // A complete eighth note with a single tapered flag joined to the top of its stem.
 oval('Solo head',1009,586,91,61,38,34,-.49);
 tube('Solo stem',91,[[1059,568,7],[1038,446,7],[1016,325,7]]);
 tube('Solo flag',91,[[1016,325,6.8],[1028,346,10],[1056,366,16],[1092,388,17],[1119,419,12],[1130,452,8],[1129,480,5],[1120,503,1.5]],1,.68);
 function sharp(x,y,z,s,angle){
  const a=Math.cos(angle)*s,b=Math.sin(angle)*s;
  function beam(u,v,r,t,w){tube('Sharp',z,[[x+a*u-b*v,y+b*u+a*v,w*s],[x+a*r-b*t,y+b*r+a*t,w*s]])}
  beam(-9,-62,-9,62,2.5);beam(9,-62,9,62,2.5);beam(-20,-12,20,-22,7);beam(-20,24,20,14,7);
 }
 sharp(296,369,57,1,-.03);sharp(1046,251,25,.62,-.68);
 function rest(x,y,z,s){
  tube('Rest',z,[[0,0,9],[-2,32,11],[-49,41,11],[-45,83,12],[-43,131,12],[-91,136,12],[-104,185,9]].map(([a,b,r])=>[x+a*s,y+b*s,r*s]));
 }
 rest(154,501,109,1.12);rest(1092,0,20,.49);
 tube('Top bead stem',30,[[513,-23,5],[558,23,4]]);oval('Top bead',563,20,32,22,17,16,.25);
 // A single sloped beam joins two upward stems in the same local coordinate frame.
 const span=122,slant=.166,inset=(142-span)/2;
 const origin=[631+inset*Math.cos(slant),482+inset*Math.sin(slant)];
 const pt=(u,v,r)=>[origin[0]+u*Math.cos(slant)-v*Math.sin(slant),origin[1]+u*Math.sin(slant)+v*Math.cos(slant),r];
 for(const [u,v] of [[0,114],[span,116]]){
  const [x,y]=pt(u-23,v);
  oval('Beamed eighth head',x,y,59,28,17,15,slant-.48);
  tube('Beamed eighth stem',59,[pt(u,v-6,4.6),pt(u,0,4.6)]);
 }
 // Bevel the two long edges of a flat beam so its profile stays distinct from the round staff.
 surface('Eighth beam',2,32,1,(t,f)=>{
  const c=Math.cos(f),s=Math.sin(f);
  const y=10*Math.sign(c)*Math.sqrt(Math.abs(c)),z=5*Math.sign(s)*Math.sqrt(Math.abs(s));
  const [x0,y0]=pt(-4.6+(span+9.2)*t,y);
  const a=(y/10)**3,b=2*(z/5)**3,q=1/Math.hypot(a,b);
  return [x0,y0,59+z,-q*a*Math.sin(slant),q*a*Math.cos(slant),q*b];
 });
 return {V:Float32Array.from(V),I:Uint32Array.from(I),parts,noteStart,noteEnd};
}

  const scoreTau=2*Math.PI, N=2048, MASK=N-1;
  const phase=x=>(x*N+16384)&MASK;
  const scoreMain=new Float32Array(N), rail=new Float32Array(N), scoreFill=new Float32Array(N), gold=new Float32Array(N);
  for(let i=0;i<N;i++){
    const a=scoreTau*i/N;
    const soft=Math.cos(a), strip=Math.max(0,soft);
    scoreMain[i]=.74*strip**12+.30*soft+.34*Math.max(0,Math.cos(a+2.31))**24-.13;
    rail[i]=.83*strip**16+.26*soft+.43*Math.max(0,Math.cos(a-2.7))**32-.13;
    scoreFill[i]=.76*soft+.24*Math.cos(2*a-.5);
    gold[i]=Math.max(0,soft)**4;
  }
  function animate(scene,clock,settings,ctx){
    if(!scene)return;
    const {base,frame,indices,angles,weights,count}=scene;
    const src=base.data,out=frame.data;
    const m=phase(clock/16),r=phase(clock/22),a=phase(clock/35),z=phase(clock/28);
    const metal=settings.metal*2.55, staff=settings.staff*2.55, room=settings.room*2.55, warmth=settings.warm*2.55;
    indices.subarray(0,count).forEach((pixel,n)=>{const j=n*4,q=n*3;
      const i=pixel,u=weights[q],v=weights[q+1];
      const light=u*metal*scoreMain[(angles[j]-m)&MASK]+v*staff*rail[(angles[j+1]-r)&MASK]+weights[q+2]*room*scoreFill[(angles[j+2]-a)&MASK];
      const tint=(u+v)*warmth*gold[(angles[j+3]-z)&MASK];
      out[i]=src[i]+light+tint;
      out[i+1]=src[i+1]+light+tint*.18;
      out[i+2]=src[i+2]+light-tint*.54;
    });
    ctx.putImageData(frame,0,0);
  }

// Orthographic depth and normal pass. Run only on angle or viewport changes.
function project(mesh,yaw,w,h){
 const {V,I}=mesh,rad=yaw*Math.PI/180,C=Math.cos(rad),S=Math.sin(rad);
 const n=w*h,fitRatio=Math.max(w/1200,h/675),viewH=h/fitRatio;
 const pos=new Float32Array(V.length);
 const depth=new Float32Array(n).fill(-1e5),nx=new Float32Array(n),ny=new Float32Array(n),nz=new Float32Array(n),part=new Uint8Array(n);
 // Fit just the foreground eighth note to the available score height.
 // Uniform model-space scaling preserves the head, stem, flag and their normals.
 const noteScale=Math.min(.90,.83*viewH/602);
 const vertices=new Uint8Array(V.length/7); vertices.forEach((_,n)=>{const i=n*7;
  let X=V[i]-600,Y=V[i+1]-centerY(viewH),Z=V[i+2];
  if(i>=mesh.noteStart&&i<mesh.noteEnd){
   X=-225+(V[i]-395)*noteScale;
   Y=(V[i+1]-389)*noteScale;
   Z=116+(Z-116)*noteScale;
  }
  pos[i]=w/2+(C*X+S*Z)*fitRatio-.5;pos[i+1]=Y*fitRatio+h/2-.5;pos[i+2]=Z*C-X*S;
  pos[i+3]=C*V[i+3]+S*V[i+5];pos[i+4]=V[i+4];pos[i+5]=C*V[i+5]-S*V[i+3];pos[i+6]=V[i+6];
 });
 const rows=new Uint8Array(h),cols=new Uint8Array(w); new Uint8Array(I.length/3).forEach((_,tri)=>{const j=tri*3;
  const a=7*I[j],b=7*I[j+1],c=7*I[j+2],x=pos[a],y=pos[a+1],u=pos[b],v=pos[b+1],r=pos[c],s=pos[c+1];
  const dx=u-x,dy=v-y,ex=r-x,ey=s-y,det=dx*ey-dy*ex;
  if(Math.abs(det)<.00001)return;
  const x1=Math.max(0,Math.ceil(Math.min(x,u,r))),x2=Math.min(w-1,Math.floor(Math.max(x,u,r)));
  const y1=Math.max(0,Math.ceil(Math.min(y,v,s))),y2=Math.min(h-1,Math.floor(Math.max(y,v,s)));
  if(x2<x1||y2<y1)return;
  const gain=1/det;
  rows.subarray(y1,y2+1).forEach((_,dyRow)=>{const Y=y1+dyRow;cols.subarray(x1,x2+1).forEach((_,dxCol)=>{const X=x1+dxCol;
   const l=((X-x)*ey-(Y-y)*ex)*gain,m=((Y-y)*dx-(X-x)*dy)*gain,o=1-l-m;
   if(l<-.00001||m<-.00001||o<-.00001)return;
   const k=Y*w+X,z=o*pos[a+2]+l*pos[b+2]+m*pos[c+2];
   if(z<=depth[k])return;
   depth[k]=z;part[k]=pos[a+6];
   nx[k]=o*pos[a+3]+l*pos[b+3]+m*pos[c+3];
   ny[k]=o*pos[a+4]+l*pos[b+4]+m*pos[c+4];
   nz[k]=o*pos[a+5]+l*pos[b+5]+m*pos[c+5];
  });});
 });
 return {depth,nx,ny,nz,part};
}
function studio(mesh,yaw,canvas){
 const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d');
 const {depth,nx,ny,nz,part}=project(mesh,yaw,w,h);
 const unit=Math.min(1200/w,675/h),midY=centerY(h*unit);
 const frame=ctx.createImageData(w,h),base=frame.data,full=w*h;
 const ids=new Int32Array(full),angles=new Uint16Array(full*4),amp=new Float32Array(full*3);
 const sat=x=>Math.min(1,Math.max(0,x)),g=x=>Math.exp(-x*x);
 const tone=new Float32Array(256);
 const gain=2**(.1/2.2),mix=.77*.85,offset=36*(1-mix)*gain-54*.48;
 for(let i=0;i<256;i++){
  const x=i/255,q=x-.1664*x*x*(3-2*x);
  tone[i]=255*(q+.0266*q**5);
 }
 let count=0;
 const columns=new Uint8Array(w),near=new Uint8Array(81); new Uint8Array(h).forEach((_,y)=>{
  const Y=midY+(y+.5-h/2)*unit,p=2*(19+(y+.5)*481.22/h)/514.84;
  const weight=mix*gain*(1-(p<1?96+34*p:130-31*(p-1))/255);
  columns.forEach((_,x)=>{const k=y*w+x;
   const X=600+(x+.5-w/2)*unit,i=k*4;
   base[i+3]=255;
   const pool=g((X-885)/219)*g((Y-414)/147);
   const up=(X-.68*Y)/1230;
   let spec=0,metal=0,staff=0,haze=0,ph=0,rho=0;
   if(!part[k]){
    if(pool<.06)return;
    base[i]=base[i+1]=base[i+2]=Math.max(0,21*pool-3);
    haze=.79*pool;
   }else{
    const d=1/Math.sqrt(nx[k]**2+ny[k]**2+nz[k]**2+.000001),a=nx[k]*d,b=ny[k]*d,c=Math.abs(nz[k])*d;
    const rx=2*a*c,ry=2*b*c,rz=2*c*c-1;
    const rear=part[k]===3,bar=part[k]===2;
    const arc=rx*.69+ry*.71+.15*Math.sin(X*.012+Y*.006);
    const edge=(1-c)**3;
    const card=g((arc+.32+.13*Math.sin(.011*Y-.002*X))/.32)*sat(1.3*rz+.44);
    const strip=g((arc-.52)/.105)*sat(rz+.53);
    const rim=g((rz+.67+.21*rx)/.115);
    const floor=g((ry-.68+.18*rx)/.22);
    const sky=.45+.32*Math.sin(.013*X+.007*Y)+.23*Math.sin(.019*Y);
    const sheen=g((rz-.77)/.25);
    // Soften the distant staff where it passes behind the new symbols.
    let gap=14;
    if(rear && Y>300 && X>510){
     near.forEach((_,n)=>{const dy=3*Math.floor(n/9)-12,dx=3*(n%9)-12;
      if(x+dx<0||x+dx>=w||part[k+dy*w+dx]!==1)return;
      gap=Math.min(gap,Math.sqrt(dx*dx+dy*dy));
     });
    }
    const dim=rear?.60*(.25+.75*sat(gap/14)):bar?.85:1;
    const key=rx*.55+ry*.83+.21*rz+.072*Math.sin(X*.017+Y*.015)+.15*Math.sin(Y*.013);
    const panel=sat(5*(.265-Math.abs(key+.12)))*sat(6*(rz-.18));
    const line1=g((key-.32)/.055)*sat(3*(rz+.22));
    const line2=g((rz+.2*ry+.13)/.065);
    const band=sat((rz-.76)*11)*sat(.95+rx-.32*ry);
    const lumen=38+20*sky+130*card+135*strip+137*rim+43*floor+44*sheen+38*edge+10*pool+75*panel+98*line1+79*line2+105*band;
    const L=sat(lumen*dim/255),light=offset+weight*tone[Math.round(255*L)];
    const warm=weight*(card*22+rim*16+strip*10-floor*9+panel*11-band*7)*dim;
    base[i]=light+warm;base[i+1]=light+warm*.13;base[i+2]=light-warm*.78+floor*3.5;
    ph=up+.00027*Y+.14+.088*Math.sin((X+Y)*.012)+.14*rx-.11*ry+.061*rz;
    rho=1.26*up+.00025*Y+.031+.048*rx-.024*ry+.058*rz;
    spec=(.11+.89*L)*dim*(.76+.24*c);
    if(bar||rear)staff=spec;else metal=spec;
    haze=.26*L;
   }
   const q=3*count,j=4*count;
   ids[count++]=i;
   amp[q]=metal;amp[q+1]=staff;amp[q+2]=haze;
   angles[j]=phase(ph);angles[j+1]=phase(rho);angles[j+2]=phase(.00071*X-.00059*Y+.12);
   angles[j+3]=phase(.58*(metal?ph:rho)+.33);
  });
 });
 const data=ctx.createImageData(w,h);data.data.set(base);
 return {base:frame,frame:data,indices:ids,weights:amp,angles,count};
}

 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
 let mesh,canvas,context,scene,failed=false,desired=0,desiredW=0,rebuildAt=0;
 let clock=12,previous=null,next=0;
 return function drawScore(g){
  if(failed)return;
  const now=performance.now(),screen=field.screen;
  // Spend the background pixel budget on visible notes, not the cropped sides.
  const scale=Math.min(Math.max(1.35,deckDpr),Math.sqrt(1050000/(screen.w*screen.h)));
  const target=Math.max(1,Math.round(screen.h*scale)),targetW=Math.max(1,Math.round(screen.w*scale));
  if(target!==desired||targetW!==desiredW){desired=target;desiredW=targetW;rebuildAt=now+150}
  try{
   const rebuild=!scene||((canvas.height!==desired||canvas.width!==desiredW)&&now>=rebuildAt);
   if(rebuild){
    if(!mesh)mesh=sculpt();
    if(!canvas)canvas=document.createElement('canvas');
    canvas.width=desiredW;canvas.height=desired;
    context=canvas.getContext('2d',{alpha:false});
    scene=studio(mesh,30,canvas);
   }
   const still=paused||reduced?.matches;
   if(still)previous=null;
   if(rebuild||(!still&&now>=next)){
    if(previous!==null)clock+=Math.min(250,now-previous)*settings.speed/1000;
    previous=still?null:now;
    const step=1000/settings.fps;
    next=next>0&&now-next<step&&!rebuild?next+step:now+step;
    animate(scene,clock,settings,context);
   }
   const {sx,sy,sw,sh,x,y,w,h}=coverRect01(canvas.width,canvas.height);
   g.drawImage(canvas,sx,sy,sw,sh,x,y,w,h);
  }catch(error){
   failed=true;
   console.warn('Chrome Score: using static artwork '+String(error)+' '+error.stack);
  }
 };
})();
