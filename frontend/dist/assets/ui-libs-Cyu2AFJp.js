var ct=Object.defineProperty;var dt=(e,t,i)=>t in e?ct(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var w=(e,t,i)=>dt(e,typeof t!="symbol"?t+"":t,i);import{r as u}from"./react-vendor-DdCJOXCI.js";let ut={data:""},pt=e=>{if(typeof window=="object"){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||ut},mt=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,ft=/\/\*[^]*?\*\/|  +/g,Z=/\n+/g,_=(e,t)=>{let i="",s="",r="";for(let n in e){let o=e[n];n[0]=="@"?n[1]=="i"?i=n+" "+o+";":s+=n[1]=="f"?_(o,n):n+"{"+_(o,n[1]=="k"?"":t)+"}":typeof o=="object"?s+=_(o,t?t.replace(/([^,])+/g,l=>n.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,a=>/&/.test(a)?a.replace(/&/g,l):l?l+" "+a:a)):n):o!=null&&(n=/^--/.test(n)?n:n.replace(/[A-Z]/g,"-$&").toLowerCase(),r+=_.p?_.p(n,o):n+":"+o+";")}return i+(t&&r?t+"{"+r+"}":r)+s},b={},G=e=>{if(typeof e=="object"){let t="";for(let i in e)t+=i+G(e[i]);return t}return e},gt=(e,t,i,s,r)=>{let n=G(e),o=b[n]||(b[n]=(a=>{let c=0,d=11;for(;c<a.length;)d=101*d+a.charCodeAt(c++)>>>0;return"go"+d})(n));if(!b[o]){let a=n!==e?e:(c=>{let d,h,p=[{}];for(;d=mt.exec(c.replace(ft,""));)d[4]?p.shift():d[3]?(h=d[3].replace(Z," ").trim(),p.unshift(p[0][h]=p[0][h]||{})):p[0][d[1]]=d[2].replace(Z," ").trim();return p[0]})(e);b[o]=_(r?{["@keyframes "+o]:a}:a,i?"":"."+o)}let l=i&&b.g?b.g:null;return i&&(b.g=b[o]),((a,c,d,h)=>{h?c.data=c.data.replace(h,a):c.data.indexOf(a)===-1&&(c.data=d?a+c.data:c.data+a)})(b[o],t,s,l),o},vt=(e,t,i)=>e.reduce((s,r,n)=>{let o=t[n];if(o&&o.call){let l=o(i),a=l&&l.props&&l.props.className||/^go/.test(l)&&l;o=a?"."+a:l&&typeof l=="object"?l.props?"":_(l,""):l===!1?"":l}return s+r+(o??"")},"");function A(e){let t=this||{},i=e.call?e(t.p):e;return gt(i.unshift?i.raw?vt(i,[].slice.call(arguments,1),t.p):i.reduce((s,r)=>Object.assign(s,r&&r.call?r(t.p):r),{}):i,pt(t.target),t.g,t.o,t.k)}let J,U,V;A.bind({g:1});let S=A.bind({k:1});function yt(e,t,i,s){_.p=t,J=e,U=i,V=s}function z(e,t){let i=this||{};return function(){let s=arguments;function r(n,o){let l=Object.assign({},n),a=l.className||r.className;i.p=Object.assign({theme:U&&U()},l),i.o=/ *go\d+/.test(a),l.className=A.apply(i,s)+(a?" "+a:"");let c=e;return e[0]&&(c=l.as||e,delete l.as),V&&c[0]&&V(l),J(c,l)}return r}}var wt=e=>typeof e=="function",W=(e,t)=>wt(e)?e(t):e,bt=(()=>{let e=0;return()=>(++e).toString()})(),tt=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),St=20,B="default",et=(e,t)=>{let{toastLimit:i}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,i)};case 1:return{...e,toasts:e.toasts.map(o=>o.id===t.toast.id?{...o,...t.toast}:o)};case 2:let{toast:s}=t;return et(e,{type:e.toasts.find(o=>o.id===s.id)?1:0,toast:s});case 3:let{toastId:r}=t;return{...e,toasts:e.toasts.map(o=>o.id===r||r===void 0?{...o,dismissed:!0,visible:!1}:o)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(o=>o.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let n=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(o=>({...o,pauseDuration:o.pauseDuration+n}))}}},H=[],it={toasts:[],pausedAt:void 0,settings:{toastLimit:St}},v={},st=(e,t=B)=>{v[t]=et(v[t]||it,e),H.forEach(([i,s])=>{i===t&&s(v[t])})},ot=e=>Object.keys(v).forEach(t=>st(e,t)),xt=e=>Object.keys(v).find(t=>v[t].toasts.some(i=>i.id===e)),j=(e=B)=>t=>{st(t,e)},Et={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},_t=(e={},t=B)=>{let[i,s]=u.useState(v[t]||it),r=u.useRef(v[t]);u.useEffect(()=>(r.current!==v[t]&&s(v[t]),H.push([t,s]),()=>{let o=H.findIndex(([l])=>l===t);o>-1&&H.splice(o,1)}),[t]);let n=i.toasts.map(o=>{var l,a,c;return{...e,...e[o.type],...o,removeDelay:o.removeDelay||((l=e[o.type])==null?void 0:l.removeDelay)||(e==null?void 0:e.removeDelay),duration:o.duration||((a=e[o.type])==null?void 0:a.duration)||(e==null?void 0:e.duration)||Et[o.type],style:{...e.style,...(c=e[o.type])==null?void 0:c.style,...o.style}}});return{...i,toasts:n}},zt=(e,t="blank",i)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...i,id:(i==null?void 0:i.id)||bt()}),C=e=>(t,i)=>{let s=zt(t,e,i);return j(s.toasterId||xt(s.id))({type:2,toast:s}),s.id},g=(e,t)=>C("blank")(e,t);g.error=C("error");g.success=C("success");g.loading=C("loading");g.custom=C("custom");g.dismiss=(e,t)=>{let i={type:3,toastId:e};t?j(t)(i):ot(i)};g.dismissAll=e=>g.dismiss(void 0,e);g.remove=(e,t)=>{let i={type:4,toastId:e};t?j(t)(i):ot(i)};g.removeAll=e=>g.remove(void 0,e);g.promise=(e,t,i)=>{let s=g.loading(t.loading,{...i,...i==null?void 0:i.loading});return typeof e=="function"&&(e=e()),e.then(r=>{let n=t.success?W(t.success,r):void 0;return n?g.success(n,{id:s,...i,...i==null?void 0:i.success}):g.dismiss(s),r}).catch(r=>{let n=t.error?W(t.error,r):void 0;n?g.error(n,{id:s,...i,...i==null?void 0:i.error}):g.dismiss(s)}),e};var Tt=1e3,Lt=(e,t="default")=>{let{toasts:i,pausedAt:s}=_t(e,t),r=u.useRef(new Map).current,n=u.useCallback((h,p=Tt)=>{if(r.has(h))return;let m=setTimeout(()=>{r.delete(h),o({type:4,toastId:h})},p);r.set(h,m)},[]);u.useEffect(()=>{if(s)return;let h=Date.now(),p=i.map(m=>{if(m.duration===1/0)return;let T=(m.duration||0)+m.pauseDuration-(h-m.createdAt);if(T<0){m.visible&&g.dismiss(m.id);return}return setTimeout(()=>g.dismiss(m.id,t),T)});return()=>{p.forEach(m=>m&&clearTimeout(m))}},[i,s,t]);let o=u.useCallback(j(t),[t]),l=u.useCallback(()=>{o({type:5,time:Date.now()})},[o]),a=u.useCallback((h,p)=>{o({type:1,toast:{id:h,height:p}})},[o]),c=u.useCallback(()=>{s&&o({type:6,time:Date.now()})},[s,o]),d=u.useCallback((h,p)=>{let{reverseOrder:m=!1,gutter:T=8,defaultPosition:k}=p||{},L=i.filter(f=>(f.position||k)===(h.position||k)&&f.height),N=L.findIndex(f=>f.id===h.id),O=L.filter((f,y)=>y<N&&f.visible).length;return L.filter(f=>f.visible).slice(...m?[O+1]:[0,O]).reduce((f,y)=>f+(y.height||0)+T,0)},[i]);return u.useEffect(()=>{i.forEach(h=>{if(h.dismissed)n(h.id,h.removeDelay);else{let p=r.get(h.id);p&&(clearTimeout(p),r.delete(h.id))}})},[i,n]),{toasts:i,handlers:{updateHeight:a,startPause:l,endPause:c,calculateOffset:d}}},kt=S`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,Mt=S`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Rt=S`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,Ct=z("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${kt} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${Mt} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${Rt} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,Nt=S`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Ot=z("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${Nt} 1s linear infinite;
`,Dt=S`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,$t=S`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,Ht=z("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Dt} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${$t} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,Wt=z("div")`
  position: absolute;
`,At=z("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,jt=S`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,It=z("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${jt} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,Pt=({toast:e})=>{let{icon:t,type:i,iconTheme:s}=e;return t!==void 0?typeof t=="string"?u.createElement(It,null,t):t:i==="blank"?null:u.createElement(At,null,u.createElement(Ot,{...s}),i!=="loading"&&u.createElement(Wt,null,i==="error"?u.createElement(Ct,{...s}):u.createElement(Ht,{...s})))},Yt=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,Ft=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,Xt="0%{opacity:0;} 100%{opacity:1;}",Ut="0%{opacity:1;} 100%{opacity:0;}",Vt=z("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Bt=z("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,qt=(e,t)=>{let i=e.includes("top")?1:-1,[s,r]=tt()?[Xt,Ut]:[Yt(i),Ft(i)];return{animation:t?`${S(s)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${S(r)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},Kt=u.memo(({toast:e,position:t,style:i,children:s})=>{let r=e.height?qt(e.position||t||"top-center",e.visible):{opacity:0},n=u.createElement(Pt,{toast:e}),o=u.createElement(Bt,{...e.ariaProps},W(e.message,e));return u.createElement(Vt,{className:e.className,style:{...r,...i,...e.style}},typeof s=="function"?s({icon:n,message:o}):u.createElement(u.Fragment,null,n,o))});yt(u.createElement);var Zt=({id:e,className:t,style:i,onHeightUpdate:s,children:r})=>{let n=u.useCallback(o=>{if(o){let l=()=>{let a=o.getBoundingClientRect().height;s(e,a)};l(),new MutationObserver(l).observe(o,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return u.createElement("div",{ref:n,className:t,style:i},r)},Qt=(e,t)=>{let i=e.includes("top"),s=i?{top:0}:{bottom:0},r=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:tt()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(i?1:-1)}px)`,...s,...r}},Gt=A`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,$=16,oe=({reverseOrder:e,position:t="top-center",toastOptions:i,gutter:s,children:r,toasterId:n,containerStyle:o,containerClassName:l})=>{let{toasts:a,handlers:c}=Lt(i,n);return u.createElement("div",{"data-rht-toaster":n||"",style:{position:"fixed",zIndex:9999,top:$,left:$,right:$,bottom:$,pointerEvents:"none",...o},className:l,onMouseEnter:c.startPause,onMouseLeave:c.endPause},a.map(d=>{let h=d.position||t,p=c.calculateOffset(d,{reverseOrder:e,gutter:s,defaultPosition:t}),m=Qt(h,p);return u.createElement(Zt,{id:d.id,key:d.id,onHeightUpdate:c.updateHeight,className:d.visible?Gt:"",style:m},d.type==="custom"?W(d.message,d):r?r(d):u.createElement(Kt,{toast:d,position:h}))}))},re=g;function rt(e,t,i){return Math.max(e,Math.min(t,i))}class Jt{advance(t){var l;if(!this.isRunning)return;let i=!1;if(this.lerp)this.value=(s=this.value,r=this.to,n=60*this.lerp,o=t,function(a,c,d){return(1-d)*a+d*c}(s,r,1-Math.exp(-n*o))),Math.round(this.value)===this.to&&(this.value=this.to,i=!0);else{this.currentTime+=t;const a=rt(0,this.currentTime/this.duration,1);i=a>=1;const c=i?1:this.easing(a);this.value=this.from+(this.to-this.from)*c}var s,r,n,o;(l=this.onUpdate)==null||l.call(this,this.value,i),i&&this.stop()}stop(){this.isRunning=!1}fromTo(t,i,{lerp:s=.1,duration:r=1,easing:n=a=>a,onStart:o,onUpdate:l}){this.from=this.value=t,this.to=i,this.lerp=s,this.duration=r,this.easing=n,this.currentTime=0,this.isRunning=!0,o==null||o(),this.onUpdate=l}}class te{constructor({wrapper:t,content:i,autoResize:s=!0,debounce:r=250}={}){w(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});w(this,"onWrapperResize",()=>{this.wrapper===window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});w(this,"onContentResize",()=>{this.wrapper===window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=t,this.content=i,s&&(this.debouncedResize=function(n,o){let l;return function(){let a=arguments,c=this;clearTimeout(l),l=setTimeout(function(){n.apply(c,a)},o)}}(this.resize,r),this.wrapper===window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var t,i;(t=this.wrapperResizeObserver)==null||t.disconnect(),(i=this.contentResizeObserver)==null||i.disconnect(),window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}}class nt{constructor(){this.events={}}emit(t,...i){let s=this.events[t]||[];for(let r=0,n=s.length;r<n;r++)s[r](...i)}on(t,i){var s;return(s=this.events[t])!=null&&s.push(i)||(this.events[t]=[i]),()=>{var r;this.events[t]=(r=this.events[t])==null?void 0:r.filter(n=>i!==n)}}off(t,i){var s;this.events[t]=(s=this.events[t])==null?void 0:s.filter(r=>i!==r)}destroy(){this.events={}}}const Q=100/6;class ee{constructor(t,{wheelMultiplier:i=1,touchMultiplier:s=1}){w(this,"onTouchStart",t=>{const{clientX:i,clientY:s}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=i,this.touchStart.y=s,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})});w(this,"onTouchMove",t=>{const{clientX:i,clientY:s}=t.targetTouches?t.targetTouches[0]:t,r=-(i-this.touchStart.x)*this.touchMultiplier,n=-(s-this.touchStart.y)*this.touchMultiplier;this.touchStart.x=i,this.touchStart.y=s,this.lastDelta={x:r,y:n},this.emitter.emit("scroll",{deltaX:r,deltaY:n,event:t})});w(this,"onTouchEnd",t=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})});w(this,"onWheel",t=>{let{deltaX:i,deltaY:s,deltaMode:r}=t;i*=r===1?Q:r===2?this.windowWidth:1,s*=r===1?Q:r===2?this.windowHeight:1,i*=this.wheelMultiplier,s*=this.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:t})});w(this,"onWindowResize",()=>{this.windowWidth=window.innerWidth,this.windowHeight=window.innerHeight});this.element=t,this.wheelMultiplier=i,this.touchMultiplier=s,this.touchStart={x:null,y:null},this.emitter=new nt,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,{passive:!1}),this.element.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.addEventListener("touchend",this.onTouchEnd,{passive:!1})}on(t,i){return this.emitter.on(t,i)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,{passive:!1}),this.element.removeEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.removeEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.removeEventListener("touchend",this.onTouchEnd,{passive:!1})}}class ne{constructor({wrapper:t=window,content:i=document.documentElement,wheelEventsTarget:s=t,eventsTarget:r=s,smoothWheel:n=!0,syncTouch:o=!1,syncTouchLerp:l=.075,touchInertiaMultiplier:a=35,duration:c,easing:d=f=>Math.min(1,1.001-Math.pow(2,-10*f)),lerp:h=!c&&.1,infinite:p=!1,orientation:m="vertical",gestureOrientation:T="vertical",touchMultiplier:k=1,wheelMultiplier:L=1,autoResize:N=!0,__experimental__naiveDimensions:O=!1}={}){this.__isSmooth=!1,this.__isScrolling=!1,this.__isStopped=!1,this.__isLocked=!1,this.onVirtualScroll=({deltaX:f,deltaY:y,event:x})=>{if(x.ctrlKey)return;const M=x.type.includes("touch"),q=x.type.includes("wheel");if(this.options.syncTouch&&M&&x.type==="touchstart"&&!this.isStopped&&!this.isLocked)return void this.reset();const lt=f===0&&y===0,at=this.options.gestureOrientation==="vertical"&&y===0||this.options.gestureOrientation==="horizontal"&&f===0;if(lt||at)return;let D=x.composedPath();if(D=D.slice(0,D.indexOf(this.rootElement)),D.find(E=>{var I,P,Y,F,X;return((I=E.hasAttribute)===null||I===void 0?void 0:I.call(E,"data-lenis-prevent"))||M&&((P=E.hasAttribute)===null||P===void 0?void 0:P.call(E,"data-lenis-prevent-touch"))||q&&((Y=E.hasAttribute)===null||Y===void 0?void 0:Y.call(E,"data-lenis-prevent-wheel"))||((F=E.classList)===null||F===void 0?void 0:F.contains("lenis"))&&!(!((X=E.classList)===null||X===void 0)&&X.contains("lenis-stopped"))}))return;if(this.isStopped||this.isLocked)return void x.preventDefault();if(this.isSmooth=this.options.syncTouch&&M||this.options.smoothWheel&&q,!this.isSmooth)return this.isScrolling=!1,void this.animate.stop();x.preventDefault();let R=y;this.options.gestureOrientation==="both"?R=Math.abs(y)>Math.abs(f)?y:f:this.options.gestureOrientation==="horizontal"&&(R=f);const ht=M&&this.options.syncTouch,K=M&&x.type==="touchend"&&Math.abs(R)>5;K&&(R=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+R,Object.assign({programmatic:!1},ht?{lerp:K?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}))},this.onNativeScroll=()=>{if(!this.__preventNextScrollEvent&&!this.isScrolling){const f=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.velocity=0,this.direction=Math.sign(this.animatedScroll-f),this.emit()}},window.lenisVersion="1.0.42",t!==document.documentElement&&t!==document.body||(t=window),this.options={wrapper:t,content:i,wheelEventsTarget:s,eventsTarget:r,smoothWheel:n,syncTouch:o,syncTouchLerp:l,touchInertiaMultiplier:a,duration:c,easing:d,lerp:h,infinite:p,gestureOrientation:T,orientation:m,touchMultiplier:k,wheelMultiplier:L,autoResize:N,__experimental__naiveDimensions:O},this.animate=new Jt,this.emitter=new nt,this.dimensions=new te({wrapper:t,content:i,autoResize:N}),this.toggleClassName("lenis",!0),this.velocity=0,this.isLocked=!1,this.isStopped=!1,this.isSmooth=o||n,this.isScrolling=!1,this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.virtualScroll=new ee(r,{touchMultiplier:k,wheelMultiplier:L}),this.virtualScroll.on("scroll",this.onVirtualScroll)}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.toggleClassName("lenis",!1),this.toggleClassName("lenis-smooth",!1),this.toggleClassName("lenis-scrolling",!1),this.toggleClassName("lenis-stopped",!1),this.toggleClassName("lenis-locked",!1)}on(t,i){return this.emitter.on(t,i)}off(t,i){return this.emitter.off(t,i)}setScroll(t){this.isHorizontal?this.rootElement.scrollLeft=t:this.rootElement.scrollTop=t}resize(){this.dimensions.resize()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.isStopped=!1,this.reset())}stop(){this.isStopped||(this.isStopped=!0,this.animate.stop(),this.reset())}raf(t){const i=t-(this.time||t);this.time=t,this.animate.advance(.001*i)}scrollTo(t,{offset:i=0,immediate:s=!1,lock:r=!1,duration:n=this.options.duration,easing:o=this.options.easing,lerp:l=!n&&this.options.lerp,onComplete:a,force:c=!1,programmatic:d=!0}={}){if(!this.isStopped&&!this.isLocked||c){if(["top","left","start"].includes(t))t=0;else if(["bottom","right","end"].includes(t))t=this.limit;else{let h;if(typeof t=="string"?h=document.querySelector(t):t!=null&&t.nodeType&&(h=t),h){if(this.options.wrapper!==window){const m=this.options.wrapper.getBoundingClientRect();i-=this.isHorizontal?m.left:m.top}const p=h.getBoundingClientRect();t=(this.isHorizontal?p.left:p.top)+this.animatedScroll}}if(typeof t=="number"){if(t+=i,t=Math.round(t),this.options.infinite?d&&(this.targetScroll=this.animatedScroll=this.scroll):t=rt(0,t,this.limit),s)return this.animatedScroll=this.targetScroll=t,this.setScroll(this.scroll),this.reset(),void(a==null||a(this));if(!d){if(t===this.targetScroll)return;this.targetScroll=t}this.animate.fromTo(this.animatedScroll,t,{duration:n,easing:o,lerp:l,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=!0},onUpdate:(h,p)=>{this.isScrolling=!0,this.velocity=h-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=h,this.setScroll(this.scroll),d&&(this.targetScroll=h),p||this.emit(),p&&(this.reset(),this.emit(),a==null||a(this),this.__preventNextScrollEvent=!0,requestAnimationFrame(()=>{delete this.__preventNextScrollEvent}))}})}}}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?(t=this.animatedScroll,i=this.limit,(t%i+i)%i):this.animatedScroll;var t,i}get progress(){return this.limit===0?1:this.scroll/this.limit}get isSmooth(){return this.__isSmooth}set isSmooth(t){this.__isSmooth!==t&&(this.__isSmooth=t,this.toggleClassName("lenis-smooth",t))}get isScrolling(){return this.__isScrolling}set isScrolling(t){this.__isScrolling!==t&&(this.__isScrolling=t,this.toggleClassName("lenis-scrolling",t))}get isStopped(){return this.__isStopped}set isStopped(t){this.__isStopped!==t&&(this.__isStopped=t,this.toggleClassName("lenis-stopped",t))}get isLocked(){return this.__isLocked}set isLocked(t){this.__isLocked!==t&&(this.__isLocked=t,this.toggleClassName("lenis-locked",t))}get className(){let t="lenis";return this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isSmooth&&(t+=" lenis-smooth"),t}toggleClassName(t,i){this.rootElement.classList.toggle(t,i),this.emitter.emit("className change",this)}}export{oe as F,ne as L,re as z};
