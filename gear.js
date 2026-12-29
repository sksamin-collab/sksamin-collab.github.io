// One illustrative stage: ring fixed, sun driven; radius is proportional to tooth count.
const svg=document.querySelector('#gear'), spin=document.querySelector('#spin');
function point(r,a){let u=a*Math.PI/180;return [r*Math.cos(u),r*Math.sin(u)].map(n=>n.toFixed(2)).join(' ')}
function repeat(n,fn){return Array.from({length:n},(_,i)=>fn(360*i/n,i)).join('')}
function profile(n,inward=false){
 const r=n*3,sign=inward?-1:1;
 return 'M'+repeat(n,a=>[[0,-6],[.12,-6],[.22,-4],[.36,5],[.64,5],[.78,-4],[.88,-6]].map(([u,h])=>point(r+h*sign,a+(u-.5)*360/n)).join(' ')+' ')+'Z'
}
function holes(n,r,d){return repeat(n,a=>'<circle cx="'+r+'" r="'+d+'" transform="rotate('+a+')" />')}
function wheel(n,r,color,fill){return '<path d="'+profile(n)+'" fill="'+fill+'" stroke="'+color+'" stroke-width="1.65"/><circle r="'+(r-10)+'"/><circle r="'+(r-14)+'"/><g fill="#0b1e30">'+holes(6,r*.54,r*.127)+'</g><circle r="'+(r*.31)+'"/><circle r="'+(r*.24)+'" fill="#091d2e"/><path d="M-9 0H9M0 -9V9" opacity=".7"/>'}
svg.innerHTML=`<defs><g id="planet" fill="none" stroke="#a9d8ee">${wheel(20,60,'#adddf1','#153953')}</g></defs>
<g transform="translate(310 242)" fill="none" stroke="#6289a4">
<circle r="226" stroke-dasharray="3 7"/>
${repeat(120,(a,i)=>'<path d="M219 0h'+(i%5?4:9)+'" transform="rotate('+a+')"/>')}
<path d="M-289 0h578 M0 -238v476" stroke-dasharray="14 4 2 4"/>
<path transform="rotate(2.903226)" fill="#183952" stroke="#87bdd5" stroke-width="1.6" fill-rule="evenodd" d="M-214 0a214 214 0 1 0 428 0a214 214 0 1 0 -428 0 ${profile(62,true)}"/>
<circle r="210"/><circle r="197"/><g stroke="#9bc8db" fill="#081e30">${holes(12,203,4.3)}</g>
<circle r="126" stroke-dasharray="10 5 2 5"/>
<g id="carrier">${repeat(3,a=>'<g transform="rotate('+(a-90)+') translate(126)"><use class="planet" href="#planet" /></g>')}</g>
<g id="sun" stroke="#ff985a">${wheel(22,66,'#ffa367','#5e3327')}</g>
</g>
<g fill="none" stroke="#91b5cc" stroke-width="1.2"><path d="M158 108 111 61H18"/><path d="M349 105 428 26H502"/><path stroke="#ff975d" d="M348 217 444 166H600"/></g>
<g fill="#bcd6e5" font-family="monospace" font-size="15"><circle cx="158" cy="108" r="4"/><circle cx="349" cy="105" r="4"/><text x="18" y="52">FIXED RING</text><text x="510" y="31">PLANET</text><g fill="#ffa26b"><circle cx="348" cy="217" r="4"/><text x="529" y="156">INPUT</text></g></g>`;
let angle=0,last=0,run=false;
const sun=svg.querySelector('#sun'),carrier=svg.querySelector('#carrier'),planets=svg.querySelectorAll('.planet');
function draw(){
 const orbit=angle*22/84;
 carrier.setAttribute('transform','rotate('+orbit+')');
 sun.setAttribute('transform','rotate('+(angle+90)+')');
 for (const p of planets) p.setAttribute('transform','rotate('+(9-(angle-orbit)*22/20)+')')
}
function frame(t){if(!run)return;if(last)angle+=Math.min(t-last,60)*.032;last=t;draw();requestAnimationFrame(frame)}
spin.onclick=()=>{run=!run;last=0;spin.textContent=run?'Pause mechanism':'Run mechanism';if(run) requestAnimationFrame(frame)};
draw();
