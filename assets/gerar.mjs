// Gera as capas do README: node gerar.mjs
import {writeFileSync} from 'node:fs';
const dir=new URL('.',import.meta.url);
const T={dark:{bg:'#0f3440',panel:'#0b2a34',line:'#1d4a58',title:'#ffffff',sub:'#cfe3e6',acc:'#5fd0c0',kw:'#5fd0c0',ty:'#e8b56a',num:'#f2a48c',fn:'#a9d4ff',tx:'#d5e6e9',dim:'#8fb0b8'},
light:{bg:'#e3eff0',panel:'#f7fbfb',line:'#c3d9dc',title:'#0f3440',sub:'#2f5663',acc:'#0b6e63',kw:'#0b6e63',ty:'#8a5200',num:'#a8391b',fn:'#0b5394',tx:'#1f424d',dim:'#4d6f79'}};
const code=['functio factorialis(numerus n) -> numerus {','    si (n < 2) {','        redde 1;','    }','    redde n * factorialis(n - 1);','}','','functio principalis() { redde factorialis(5); }'];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const paint=(s,c)=>s.replace(/(functio|redde|si)\b|(numerus)\b|(\b\d+\b)|(factorialis|principalis)|([^a-z0-9]+|[a-z]+)/g,(m,k,t,n,f)=>`<tspan fill="${k?c.kw:t?c.ty:n?c.num:f?c.fn:c.tx}">${esc(m)}</tspan>`);
function svg(theme,mob){const c=T[theme],W=mob?640:1200,H=mob?560:320;
 const fs=mob?21:17,lh=mob?31:27,x=mob?36:664,y0=mob?272:58;
 let d=.2;const rows=code.map((l,i)=>l?`<text class="l" style="animation-delay:${(d+=.22).toFixed(2)}s" x="${x+l.search(/\S/)*fs*.56}" y="${y0+i*lh}" font-size="${fs}">${paint(l.trim(),c)}</text>`:'').join('\n');
 const oy=y0+code.length*lh+(mob?6:8);
 const panel=mob?`<path d="M0 226H640V544a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16Z" fill="${c.panel}"/><path d="M0 226H640" stroke="${c.line}"/>`:`<path d="M628 0H1184a16 16 0 0 1 16 16V304a16 16 0 0 1-16 16H628Z" fill="${c.panel}"/><path d="M628 0V320" stroke="${c.line}"/>`;
 const t=mob?[36,[84,52],[136,25],[176,25]]:[56,[142,54],[192,24],[228,24]];
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
<title id="t">Full Stack Developer</title>
<desc id="d">C#/.NET, React, TypeScript, Ruby on Rails, Data Science and AI. A factorial function written in Scriptum returns 120.</desc>
<style>
.s{font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}
.m{font-family:ui-monospace,SFMono-Regular,Consolas,'Liberation Mono',Menlo,monospace;white-space:pre}
@media (prefers-reduced-motion:no-preference){.l{animation:a .35s ease-out both}}
@keyframes a{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
</style>
<rect width="${W}" height="${H}" rx="16" fill="${c.bg}"/>
${panel}
<g class="s"><text x="${t[0]}" y="${t[1][0]}" font-size="${t[1][1]}" font-weight="600" fill="${c.title}">Full Stack Developer</text>
<text x="${t[0]}" y="${t[2][0]}" font-size="${t[2][1]}" fill="${c.sub}">C#/.NET · React · TypeScript · Ruby on Rails</text>
<text x="${t[0]}" y="${t[3][0]}" font-size="${t[3][1]}" font-weight="600" fill="${c.acc}">Data Science &amp; AI</text></g>
<g class="m" xml:space="preserve">
${rows}
<text class="l" style="animation-delay:${(d+.5).toFixed(2)}s" x="${x}" y="${oy}" font-size="${fs}" fill="${c.dim}">$ scriptum run<tspan dx="16" fill="${c.num}" font-weight="700">120</tspan></text>
</g>
</svg>
`}
for(const t of ['dark','light'])for(const m of [0,1])writeFileSync(new URL(`header-${t}${m?'-mobile':''}.svg`,dir),svg(t,m));
