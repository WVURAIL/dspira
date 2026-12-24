/* DSPIRA Fourier activity. One period sampled at 128 points.
   Each term [a,b] contributes a cos(2πkt) + b sin(2πkt).
   Use exact coefficients for the two analytic signals. */
(function () {
  "use strict";
  const TAU = 2 * Math.PI, N = 128, limit = 15;
  const samples = fn => Array.from({length: N}, (_, i) => fn(i / N));
  const initial = () => samples(t => 1 - 4 * Math.abs(t - 0.5));
  function coefficients(mode, points) {
    return Array.from({length: limit + 1}, (_, k) => {
      if (mode === "square") return [0, k % 2 ? 4 / (Math.PI * k) : 0];
      if (mode === "pair") return [0, k === 1 ? 0.7 : k === 3 ? 0.3 : 0];
      let a = 0, b = 0;
      points.forEach((v, i) => {
        a += v * Math.cos(TAU * k * i / N);
        b += v * Math.sin(TAU * k * i / N);
      });
      return [(k ? 2 : 1) * a / N, 2 * b / N];
    });
  }
  function sum(terms, t, last, first = 0) {
    let y = 0;
    for (let k = first; k <= last; k++) {
      const phase = TAU * k * t;
      y += terms[k][0] * Math.cos(phase) + terms[k][1] * Math.sin(phase);
    }
    return y;
  }
  if (typeof module !== "undefined") module.exports = {coefficients, sum, samples, initial};
  if (typeof document === "undefined") return;
  const root = document.getElementById("fourier-explorer");
  if (!root) return;
  const find = s => root.querySelector(s);
  const mode = find("#wave-kind"), cutoff = find("#wave-highest");
  const wave = find("[data-wave]"), bars = find("[data-spectrum]");
  const stop = find("[data-stop]"), message = find("[data-audio]");
  const ink = "#002855", teal = "#00685b", grid = "#a4b5c4";
  const soundButtons = Array.from(root.querySelectorAll("[data-play]"));
  let drawing = initial(), cursor = 0, last = null, audio, playing;
  function svg(target, tag, attrs, label) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (label !== undefined) node.textContent = label;
    target.appendChild(node);
    return node;
  }
  const x = i => 24 + i * 512 / N;
  const y = v => 91 - v * 54;
  function render() {
    const custom = mode.value === "draw", k = Number(cutoff.value);
    const terms = coefficients(mode.value, drawing);
    const original = custom ? drawing : samples(t => mode.value === "square" ?
      (t < 0.5 ? 1 : -1) : sum(terms, t, 3));
    const approx = samples(t => sum(terms, t, k));
    const rms = Math.sqrt(approx.reduce((v, val, i) => v + (val - original[i]) ** 2, 0) / N);
    find("[data-drawing]").hidden = !custom;
    for (const button of soundButtons.slice(1)) button.hidden = mode.value !== "pair";
    find("#wave-cutoff").textContent = k + " (" + k * 220 + " Hz)";
    wave.style.touchAction = custom ? "none" : "auto";
    wave.style.cursor = custom ? "crosshair" : "default";
    wave.setAttribute("tabindex", custom ? "0" : "-1");
    wave.setAttribute("role", custom ? "slider" : "img");
    for (const name of ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "aria-describedby"]) {
      wave.removeAttribute(name);
    }
    wave.replaceChildren();
    for (const v of [-1, 0, 1]) {
      svg(wave, "line", {x1: 24, x2: 536, y1: y(v), y2: y(v), stroke: grid});
      svg(wave, "text", {x: 20, y: y(v)+5, fill: ink, "text-anchor": "end", "font-size": 16}, v);
    }
    for (const i of [0, 32, 64, 96, 128]) {
      svg(wave, "line", {x1: x(i), x2: x(i), y1: 16, y2: 156, stroke: grid, "stroke-dasharray": "2 4"});
      svg(wave, "text", {x: x(i), y: 177, fill: ink, "text-anchor": "middle", "font-size": 16},
          (1000 * i / (220 * N)).toFixed(2));
    }
    function line(values, dashed) {
      const points = values.concat(values[0]).map((v,i) => x(i)+","+y(v)).join(" ");
      svg(wave,"polyline",{points, fill:"none", stroke: dashed ? ink : teal,
        "stroke-width":dashed ? 2.5 : 3, "stroke-dasharray":dashed ? "6 5" : "none"});
    }
    line(approx, false);
    if (mode.value === "square") {
      svg(wave, "path", {d:"M24 37H280V145H536",fill:"none",stroke:ink,"stroke-width":2.5,"stroke-dasharray":"6 5"});
    } else line(original, true);
    const position = "Sample " + (cursor + 1) + " of 128, height " + drawing[cursor].toFixed(2);
    find("[data-cursor]").textContent = custom ? position : "";
    if (custom) {
      wave.setAttribute("aria-valuemin","-1");
      wave.setAttribute("aria-valuemax","1");
      wave.setAttribute("aria-valuenow",drawing[cursor].toFixed(2));
      wave.setAttribute("aria-valuetext",position);
      wave.setAttribute("aria-describedby","draw-help");
      svg(wave,"circle",{cx:x(cursor),cy:y(drawing[cursor]),r:6,stroke:ink,fill:"#eaaa00","stroke-width":2});
    }
    bars.replaceChildren();
    const values = terms.slice(1).map(pair => Math.hypot(...pair));
    const scale = 90 / Math.max(1.3,...values);
    const labels = [];
    values.forEach((v, i) => {
      const cx = 35 + 35*i, height = scale*v;
      if (v > 1e-6) {
        const rect = svg(bars,"rect",{x:cx-10,y:110-height,width:20,height,
          stroke:ink,"stroke-width":2,fill:i<k?teal:"none"});
        const text = ((i+1)*220) + " Hz at " + v.toFixed(3);
        svg(rect,"title",{},text);
        labels.push(text);
      }
      svg(bars,"text",{x:cx,y:133,fill:ink,"font-size":17,"text-anchor":"middle"},i+1);
    });
    svg(bars,"line",{x1:14,x2:546,y1:111,y2:111,stroke:ink});
    bars.setAttribute("aria-label","Harmonic amplitudes. " + (labels.join(", ") || "All zero."));
    const count = values.slice(0,k).filter(v => v>1e-6).length;
    find("[data-description]").textContent = count + (count===1?" harmonic included. ":" harmonics included. ") +
        "Root mean square error at the 128 sample points is " + rms.toFixed(3) + ".";
  }
  function silence() {
    if (playing) { playing.onended=null; playing.stop(); playing.disconnect(); playing=null; }
    stop.disabled = true;
    message.textContent = "Optional audio plays for one second. Start with low volume.";
  }
  async function listen(kind) {
    try {
      silence();
      audio = audio || new AudioContext();
      await audio.resume();
      const mix = coefficients(mode.value, drawing);
      const first = kind === "high" ? 3 : 1;
      const end = kind === "mix" ? Number(cutoff.value) : first;
      const buffer = audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
      const channel = buffer.getChannelData(0);
      for(let i=0;i<channel.length;i++) {
        const fade = Math.min(1,i/(0.015*audio.sampleRate),(channel.length-1-i)/(0.015*audio.sampleRate));
        channel[i]=0.12 * fade * sum(mix,220*i/audio.sampleRate,end,first);
      }
      silence();
      const src = audio.createBufferSource();
      src.buffer=buffer;
      src.connect(audio.destination);
      playing=src;
      src.onended=()=>{ if(playing===src){src.disconnect();playing=null;stop.disabled=true;message.textContent="Playback finished.";} };
      src.start();stop.disabled=false;message.textContent="Playing for one second.";
    } catch { message.textContent="Audio is unavailable. You can still compare both plots."; }
  }
  function update() { silence(); render(); }
  function draw(event) {
    const rect = wave.getBoundingClientRect();
    const index = Math.max(0, Math.min(N-1, Math.round(((event.clientX-rect.left)/rect.width*560-24)/4)));
    const v = Math.max(-1, Math.min(1,(91-(event.clientY-rect.top)/rect.height*185)/54));
    if (last!==null && last!==index) {
      const start = drawing[last];
      for(let i=last; i!==index; i+=Math.sign(index-last)) drawing[i]=start+(v-start)*(i-last)/(index-last);
    }
    drawing[index]=v;
    cursor=last=index;
    update();
  }
  wave.addEventListener("pointerdown", event=>{
    if(mode.value!=="draw" || !event.isPrimary) return;
    wave.setPointerCapture(event.pointerId);last=null;draw(event);
  });
  wave.addEventListener("pointermove",event=>{ if (wave.hasPointerCapture(event.pointerId)) draw(event); });
  wave.addEventListener("lostpointercapture",()=>{last=null;});
  wave.addEventListener("keydown",event=>{
    if(mode.value!=="draw" || !["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    if(event.key==="ArrowLeft")cursor=(cursor+N-1)%N;
    if(event.key==="ArrowRight")cursor=(cursor+1)%N;
    if(event.key==="ArrowUp" || event.key==="ArrowDown")drawing[cursor]=Math.max(-1,Math.min(1,drawing[cursor]+(event.key==="ArrowUp"?0.1:-0.1)));
    update();
  });
  soundButtons.forEach(b=>b.addEventListener("click",()=>listen(b.dataset.play)));
  stop.addEventListener("click",silence);
  find("[data-reset]").addEventListener("click",()=>{drawing=initial();cursor=0;update();});
  mode.addEventListener("change",update);
  cutoff.addEventListener("input",update);
  root.querySelector("[data-instrument]").hidden=false;
  render();
}());
