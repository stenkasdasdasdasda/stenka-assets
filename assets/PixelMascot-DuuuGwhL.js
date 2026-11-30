/*!
MIT License

Copyright (c) 2026 Kamran Ahmed <https://kamran.fyi>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
import{m as e,p as t,t as n}from"./jsx-runtime-C2Kw8C2z.js";import{w as r}from"./client-Bizqwf8G.js";var i=e(),a=`https://stenkasdasdasdasda.github.io/stenka-assets/assets/fox-pixel-atlas-Z-9XdGOV.webp`,o=n(),s=[`up-left`,`up`,`up-right`,`left`,`center`,`right`,`down-left`,`down`,`down-right`],c=[5,8,7,6,3,0,1,2],l=[1,2,8],u=Math.PI/4,d=`(prefers-reduced-motion: reduce) and (pointer: fine)`
/*!
* Portions adapted from page-mascot. MIT License.
* Copyright (c) 2026 Kamran Ahmed <https://kamran.fyi>
* Permission is hereby granted, free of charge, to any person obtaining a copy
* of this software and associated documentation files (the "Software"), to deal
* in the Software without restriction, including without limitation the rights
* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the Software is
* furnished to do so, subject to the following conditions:
* The above copyright notice and this permission notice shall be included in all
* copies or substantial portions of the Software.
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
* SOFTWARE.
*/
;function f(){let e=(0,i.useRef)(null),n=(0,i.useRef)(null),f=(0,i.useRef)([]),p=(0,i.useRef)({count:0,at:0,sequence:0}),[m,h]=(0,i.useState)(4),[g,_]=(0,i.useState)(null),[v,y]=(0,i.useState)(!1),[b,x]=(0,i.useState)(!1),S=(0,i.useRef)(null),[C,w]=(0,i.useState)(()=>!matchMedia(d).matches);(0,i.useEffect)(()=>{let e=!0,t=new Image;t.src=a,S.current=t,t.decode().then(()=>{e&&x(!0)}).catch(()=>{});let r=matchMedia(d),i=()=>w(!r.matches);return r.addEventListener(`change`,i),()=>{var t;e=!1,S.current=null,r.removeEventListener(`change`,i),f.current.forEach(clearTimeout),(t=n.current)==null||t.getAnimations().forEach(e=>e.cancel())}},[]),(0,i.useEffect)(()=>{let t=matchMedia(`(hover: hover) and (pointer: fine)`),n=-1,r=null,i=()=>{if(!t.matches||!r||!e.current)return;let i=e.current.getBoundingClientRect(),a=r.x-(i.left+i.width/2),o=r.y-(i.top+i.height/2);if(Math.hypot(a,o)<70){n=-1,h(4);return}let s=Math.atan2(o,a),l=s-n*u;n!==-1&&Math.abs(Math.atan2(Math.sin(l),Math.cos(l)))<u/2+.12||(n=(Math.round(s/u)+8)%8,h(c[n]))},a=e=>{e.pointerType!==`touch`&&(r={x:e.clientX,y:e.clientY},i())},o=()=>{t.matches||(r=null,n=-1,h(4))};return window.addEventListener(`pointermove`,a,{passive:!0}),window.addEventListener(`scroll`,i,{passive:!0}),t.addEventListener(`change`,o),()=>{window.removeEventListener(`pointermove`,a),window.removeEventListener(`scroll`,i),t.removeEventListener(`change`,o)}},[]),(0,i.useEffect)(()=>{var e;if(y(!1),C||(e=n.current)==null||e.getAnimations().forEach(e=>e.cancel()),!C||!b||g!==null){y(!1);return}let t=0,r=window.setInterval(()=>{document.hidden||(y(!0),t=window.setTimeout(()=>y(!1),150))},5200);return()=>{clearInterval(r),clearTimeout(t)}},[C,b,g]);let T=()=>{var e,t;if(!b)return;f.current.forEach(clearTimeout),f.current=[];let r=(e,t)=>{f.current.push(window.setTimeout(()=>_(t),e))},i=Date.now(),a=p.current;a.count=i-a.at<1600?a.count+1:1,a.at=i,y(!1),a.count>=4?(a.count=0,_(7),r(1100,null)):(_(l[a.sequence++%l.length]),r(800,null)),(e=n.current)==null||e.getAnimations().forEach(e=>e.cancel()),C&&((t=n.current)==null||t.animate([{transform:`translateZ(0) scale(1)`,easing:`ease-in`},{transform:`translateZ(0) scale(1.10, 0.86)`,offset:.18,easing:`ease-out`},{transform:`translateZ(0) scale(0.95, 1.08)`,offset:.45,easing:`ease-in-out`},{transform:`translateZ(0) scale(1.03, 0.97)`,offset:.72,easing:`ease-in-out`},{transform:`translateZ(0) scale(1)`}],{duration:420,easing:`linear`}))},E=v||g===0,D=g!==null&&g!==0,O=D?g:m,k=(D?6:E?3:0)+O%3;return(0,o.jsx)(`button`,{ref:e,type:`button`,className:`pixel-fox-button`,"aria-label":t(`Погладить пиксельного лиса`),onClick:T,"data-direction":s[m],"data-state":D?`reaction`:E?`blink`:`idle`,"data-ready":b,children:(0,o.jsx)(`span`,{ref:n,className:`pixel-fox-squash`,children:(0,o.jsx)(`span`,{className:`pixel-fox-frame`,style:{backgroundImage:`url(${b?a:r})`,backgroundSize:b?`900% 300%`:`300% 300%`,backgroundPosition:`${b?k*12.5:m%3*50}% ${Math.floor(O/3)*50}%`}})})})}export{f as default};