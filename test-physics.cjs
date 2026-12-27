// Run with node test-physics.cjs. Uses the very same engine as the browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname,'index.html'), 'utf8');
const engine = html.slice(html.indexOf('const Chairs ='), html.indexOf('const Art='));
const C = vm.runInNewContext(engine+'\nChairs;', Object.create(null));

const g=C.fresh();assert.equal(C.tension(0),0);assert.equal(C.tension(C.SLACK),0);
let last=0,delta=0; for(let i=1;i<250;i++){
 const f=C.tension(C.SLACK+i); assert(f-last>delta);delta=f-last;last=f;
}
C.brake(g,1);const v=g.p[1].v;
for(let i=1;i<=60;i++){
 const prev=g.p[1].v; C.step(g); assert(g.p[1].v<=prev);if(i===30)assert(Math.abs(g.p[1].v-v*.5)<.01);
}
assert(g.p[1].v<.0001);
console.log('Half-second brake, slack and increasing stiffness OK');
function run(seconds,delay,start=1){
 const g=C.fresh();let frames=[],count=0;
 C.brake(g,start);
 for(let n=0;n<120*65;n++){
   const e=C.step(g);assert(Number.isFinite(g.midX+g.midS+g.zoom));assert(g.zoom>=1&&g.zoom<=1.5);
   if(e==='wall'){assert(g.phase==='ready'&&g.midS===0&&g.elapsed===0);return [e,Math.round(g.wallHit.progress/C.METRE)]}
   frames.push([g.midS,g.zoom,g.midX]);if(e==='finish'){
     let dist=0,side=0;for(let i=0;i<frames.length;i++){
       const [s,z,x]=frames[i],f=frames[Math.min(i+Math.round(C.LOOKAHEAD/C.STEP),frames.length-1)][0];
       dist=Math.max(dist,(f-s)/z);side=Math.max(side, Math.abs(C.track(f)-x)/z);
     }
     assert(side<=235,'turn centre must stay within a narrow display');
     assert(dist<=C.CLEAR_VIEW,'1.5 seconds of road should fit above the midpoint');
     return [e,g.elapsed.toFixed(2),g.bestCombo,Math.ceil(dist),Math.ceil(side)];
   }
   count=g.cue?count+1:0;
   if(g.age+1e-6>=seconds||count>delay||g.wait>.18){C.brake(g,1-g.active);count=0}
 }
 return ['timeout']
}
for(const t of [.22,.40,.56,.75,.85,.95,1,1.1,1.2,1.4,2]){
 const r=run(t,Infinity); console.log('Fixed rhythm',t, ...r);if(t===.22)assert.equal(r[0],'wall');
}
for(const t of [0,.05,.1,.15,.19,.2,.24,.28,.32,.38,.45]){
 const r=run(Infinity,t*120);console.log('Cue delay',t,...r);if(t<=.25)assert.equal(r[0],'finish');
}
for (const firstChair of [0,1]) {
  for (let delay=0; delay<=30; delay++) {
    assert.equal(run(Infinity,delay,firstChair)[0],'finish');
  }
}
console.log('Passed both opening choices across 31 timing offsets each.');
