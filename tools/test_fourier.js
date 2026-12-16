const test = require("node:test");
const assert = require("node:assert/strict");
const {coefficients, sum, samples, initial} = require("../assets/js/fourier.js");

function close(a,b) { assert.ok(Math.abs(a-b)<1e-10, String(a)+" differs from "+b); }
test("two tones separate exactly and the third restores the waveform",()=>{
  const c=coefficients("pair");
  for(let t of [0.1,0.25,0.5,0.775]){
    close(sum(c,t,2),0.7*Math.sin(2*Math.PI*t));
    close(sum(c,t,3,3),0.3*Math.sin(6*Math.PI*t));
    close(sum(c,t,15),sum(c,t,1)+sum(c,t,3,3));
  }
});
test("unit square wave has odd harmonics and converges away from a jump",()=>{
  const c=coefficients("square");
  for(let k=1;k<=15;k++)close(c[k][1],k%2?4/(Math.PI*k):0);
  close(sum(c,0,15),0);
  assert.ok(Math.abs(sum(c,0.25,15)-1)<0.05);
});
test("the drawing retains phase and mean, with no DC in playback",()=>{
  const input=samples(t=>0.21+0.33*Math.cos(8*Math.PI*t)-0.17*Math.sin(30*Math.PI*t));
  const c=coefficients("draw",input);
  close(c[0][0],0.21);
  close(c[4][0],0.33);
  close(c[15][1],-0.17);
  input.forEach((v,i)=>{
    close(sum(c,i/128,15),v);
    close(sum(c,i/128,15,1),v-0.21);
  });
  assert.equal(initial().length,128);
});
