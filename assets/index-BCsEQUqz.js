var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l,u,d,f,p,m,h,g,_,v,y=Symbol.for(`pv`),b={},x=[],S=/^m(i|n|o|s|text|space)$/,C=Array.isArray,w=x.slice,T=Object.assign;function ee(e){e&&e.parentNode&&e.remove()}function te(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?w.call(arguments,2):n),ne(e,o,r,i,null)}function ne(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:y,__v:i||++u,__i:-1,__u:0};return!i&&l.vnode&&l.vnode(a),a}function E(e){return e.children}function D(e,t){this.props=e,this.context=t,this.__g=0}function re(e,t){if(t==null)return e.__&&re(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!=`function`||e.props.__P?null:re(e)}function O(e){var t,n=e.__v,r=n.__e,i=[],a=[],o=e.__P;o&&((t=T({constructor:y},n)).__v=n.__v+1,l.vnode&&l.vnode(t),me(o,t,n,e.__n,o.namespaceURI,32&n.__u?[r]:null,i,r||re(n),32&n.__u,a),t.__v=n.__v,t.__.__k[t.__i]=t,_e(i,t,a),n.__=n.__e=null,t.__e!=r&&ie(t))}function ie(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),ie(e)}function ae(e){(8&e.__g||(e.__g|=8,d.push(e),p++))&&f==l.debounceRendering||((f=l.debounceRendering)||queueMicrotask)(oe)}function oe(){try{for(var e,t=1;d.length;)d.length>t&&d.sort(m),e=d.shift(),t=d.length,8&e.__g&&O(e)}finally{(p=d.length)&&(f||queueMicrotask)(oe)}}function se(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,h,g,_=r.__k||x,v=t.length;for(c=ce(n,t,_,c,v),d=0;d<v;d++)(p=n.__k[d])!=null&&(f=~p.__i&&_[p.__i]||b,p.__i=d,g=me(e,p,f,i,a,o,s,c,l,u),m=p.__e,(f.ref!=p.ref||8&f.__u)&&(f.ref&&ye(f.ref,null,p,f),p.ref&&u.push(p.ref,p.__c||m,p)),h||=m,4&p.__u?(c=le(p,c,e,!f.__v),f.__e&&(f.__e=null)):typeof p.type==`function`&&g!==void 0?c=g:m&&(c=m.nextSibling),p.__u&=-21);return n.__e=h,c}function ce(e,t,n,r,i){var a,o,s,c,l,u,d,f,p,m=n.length,h=m,g=0,_=0,v=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=v[a]=ne(null,o):C(o)?o=v[a]=ne(E,{children:o}):o.constructor===y&&o.__b?o=v[a]=ne(o.type,o.props,o.key,o.ref,o.__v):v[a]=o,c=a+g,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=ue(o,n,c,h))&&(h--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?g--:l==c+1?g++:l!=c&&(l>c?g--:g++,_=1)):(~l||(i>m?g--:i<m&&g++),typeof o.type!=`function`&&(o.__u|=4))):v[a]=null;if(_){for(u=[],d=[],a=0;a<i;a++)if((o=v[a])&&16&o.__u){for(g=0,f=u.length;g<f;)u[p=g+f>>1]<o.__i?g=p+1:f=p;u[g]=o.__i,d[a]=g+1}for(g=u.length;a--;)d[a]&&(d[a]==g?g--:v[a].__u|=4)}if(h)for(a=0;a<m;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=re(s)),be(s,s));return r}function le(e,t,n,r){var i,a,o,s;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&(i[a].__=e,t=le(i[a],t,n,!1));return t}for(t&&!t.parentNode&&(t=re(e))&&!t.parentNode&&(t=null),o=e.__e,s=t;s&&s.nodeType==8;)s=s.nextSibling;for(o!=s&&(!r&&n.moveBefore&&o.parentNode?n.moveBefore(o,t):n.insertBefore(o,t||null)),t=o;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function ue(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function de(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function fe(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||de(e.style,t);if(n)for(t in n)r&&n[t]==r[t]||de(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),typeof r!=`function`&&(r=null),(e.__e||={})[t]=n,n&&r||(o=v[t]||(v[t]=pe(t)),(e.__a||={})[t]=_,a=t!=(t=t.replace(g,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function pe(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[h]==null)t[h]=_++;else if(t[h]<this.__a[e])return;return n(l.event?l.event(t):t)}}}function me(e,t,n,r,i,a,o,s,c,u){var d,f,p,m,h,g,_,v,b,S,w,te,ne,O,ie,ae,oe,ce,le=t.type;if(t.constructor!==y)return null;128&n.__u&&(c=32&n.__u,d=n.__c.__z)&&(t.__u|=c,f=a=[],d.nodeType==8?s=he(d,a):a.push(d),s=a[0]||s),(d=l.__b)&&d(t);e:if(typeof le==`function`){p=o.length;try{if(v=t.props,b=(d=le.prototype)&&d.render,S=(d=le.contextType)&&r[d.__c],w=d?S?S.props.value:d.__:r,(m=n.__c)?(t.__c=m,2&m.__g&&(m.__g|=1)):(b?t.__c=m=new le(v,w):(t.__c=m=new D(v,w),m.constructor=le,m.render=xe),S&&S.sub(m),m.state||(m.state={}),m.__n=r,m.__g|=8,m.__h=[],m.__k=[]),b&&(m.__s||(m.__s=m.state),le.getDerivedStateFromProps&&(m.__s==m.state&&(m.__s=T({},m.__s)),T(m.__s,le.getDerivedStateFromProps(v,m.__s)))),h=m.props,g=m.state,m.__v=t,n.__c){if(v!==h&&b&&!le.getDerivedStateFromProps&&m.componentWillReceiveProps&&m.componentWillReceiveProps(v,w),t.__v==n.__v&&!(8&m.__g)||!(4&m.__g)&&m.shouldComponentUpdate&&!1===m.shouldComponentUpdate(v,m.__s,w)){t.__v!=n.__v&&(m.props=v,m.state=m.__s,m.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),x.push.apply(m.__h,m.__k),m.__k=[],m.__h.length&&o.push(m),s=re(n);break e}m.componentWillUpdate&&m.componentWillUpdate(v,m.__s,w),b&&m.componentDidUpdate&&m.__h.push(function(){m.componentDidUpdate(h,g,_)})}else b&&!le.getDerivedStateFromProps&&m.componentWillMount&&m.componentWillMount(),b&&m.componentDidMount&&m.__h.push(m.componentDidMount);m.context=w,m.props=v,m.__P=e,m.__g&=-5,te=l.__r,ne=b?25:0;do m.__g&=-9,te&&te(t),d=m.render(m.props,m.state=m.__s,m.context);while(8&m.__g&&++ne<25);b&&(x.push.apply(m.__h,m.__k),m.__k=[]),m.state=m.__s,m.getChildContext&&(r=T({},r,m.getChildContext())),b&&n.__c&&m.getSnapshotBeforeUpdate&&(_=m.getSnapshotBeforeUpdate(h,g)),O=d&&d.type===E&&d.key==null?d.props.children:d,v.__P&&(d=s,i=(e=v.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&be(e,e)}),n.__k=null),s=n.__k?re(n,0):null),s=se(e,C(O)?O:[O],t,n,r,i,a,o,s,c,u),v.__P&&(t.__e=null,s=d),t.__u&=-161,f&&f.some(ee),m.__h.length&&o.push(m),1&m.__g&&(m.__g&=-4)}catch(e){if(o.length=p,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(oe=a.indexOf(s||void 0))||(oe=a.length);(ce=a[oe-1])&&ce.nodeType==8;)oe--;for(;oe<a.length;oe++)if(ce=a[oe]){if(a[oe]=null,ie){if(ce==ae)break}else{if(ce.nodeType!=8)break;ce.data.startsWith(`$s`)&&(ae=he(ie=ce))}}}if(!ie){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;ie=s}(d=he(ie=t.__c.__z||(t.__c.__z=ie)))?(t.__e=ie,s=d):t.__e=s,s&&=s.nextSibling}else a&&a.some(ee)}else t.__e=n.__e;t.__k||=n.__k||[],e&&e.then||ge(t),l.__e(e,t,n)}}else s=t.__e=ve(n.__e,t,n,r,i,a,o,c,u,e);return(d=l.diffed)&&d(t),s}function he(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function ge(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ge))}function _e(e,t,n){for(var r=0;r<n.length;)ye(n[r++],n[r++],n[r++]);l.__c&&l.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){l.__e(e,t.__v)}})}function ve(e,t,n,r,i,a,o,s,c,u){var d,f,p,m,h,g,_,v,y=n.props||b,x=t.props,T=t.type;if(T==`svg`?i=`http://www.w3.org/2000/svg`:T==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(d=0;d<a.length;d++)if((h=a[d])&&(T?h.localName==T:h.nodeType==3)){e=h,a[d]=null;break}}if(!e){if(v=u.ownerDocument||document,!T)return v.createTextNode(x);e=v.createElementNS(i,T,x.is?x:u),s&&=(l.__m&&l.__m(t,a),!1),a=null}if(T){if(u=T==`template`&&e.content||e,a=T==`textarea`&&x.defaultValue!=null?null:a&&w.call(u.childNodes),!s&&a)for(y={},d=0;d<e.attributes.length;d++)y[(h=e.attributes[d]).name]=h.value;for(d in y)h=y[d],d==`dangerouslySetInnerHTML`?p=h:d==`children`||d in x||d==`value`&&`defaultValue`in x||d==`checked`&&`defaultChecked`in x||fe(e,d,null,h,i);for(d in x)h=x[d],d==`children`?m=h:d==`dangerouslySetInnerHTML`?f=h:d==`value`?g=h:d==`checked`?_=h:s&&typeof h!=`function`||y[d]===h||fe(e,d,h,y[d],i);f?(s||p&&(f.__html==p.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[]):(p&&(e.textContent=``),(T==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&S.test(T))&&(i=`http://www.w3.org/1999/xhtml`),se(u,C(m)?m:[m],t,n,r,i,a,o,a?a[0]:n.__k&&re(n,0),s,c),a&&a.some(ee)),s&&T!=`textarea`||(d=`value`,T==`progress`&&g==null?e.removeAttribute(d):g==null||g===e[d]&&(T!=`progress`||g)||fe(e,d,g,y[d],i),d=`checked`,_!=null&&_!=e[d]&&fe(e,d,_,y[d],i))}else y===x||s&&e.data==x||(e.data=x);return e}function ye(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){l.__e(e,n)}}function be(e,t,n){var r,i,a,o;if(l.unmount&&l.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||ye(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){l.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&be(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);!n&&(r=e.__c)&&(r=r.__z)&&(i=he(r,a=[]))&&(r==e.__e&&a.some(ee),ee(i),ee(r)),n||ee(e.__e),e.__e=e.__c=e.__=null}function xe(e,t,n){return this.constructor(e,n)}function Se(e,t){var n,r,i,a;l.__&&l.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=ne(E,{children:[e]}),i=[],a=[],me(t,t.__k,r||b,b,t.namespaceURI,r?null:t.firstChild?w.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),_e(i,t.__k,a),t.__k.props.children=null}l={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!(1&i.__g)){i.__g|=4;try{if((o=(a=i.constructor)&&a.getDerivedStateFromError)&&i.setState(a.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),o=1),o&&8&i.__g)return void(i.__g|=2)}catch(t){e=t}}throw p=0,e}},u=0,D.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=T({},this.state)),typeof e==`function`&&(e=e(T({},n),this.props)),e&&(T(n,e),this.__v&&(t&&this.__k.push(t),ae(this)))},D.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ae(this))},D.prototype.render=E,d=[],p=0,m=function(e,t){return e.__v.__b-t.__v.__b},h=Symbol(),g=/(PointerCapture)$|Capture$/i,_=0,v={};var Ce=`modulepreload`,k=function(e,t){return new URL(e,t).href},we={},Te={},A=function(e){return e.pathname.endsWith(`.css`)},Ee=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},De=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=k(t,n);let r=s(t),i=A(r);return Ee(we,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Te[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Ce,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Te[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Te[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Oe=`true`,ke=`false`,Ae=Oe===`true`,je=ke===`true`;function Me(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,Ae||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await De(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!je){if(Ae)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}var Ne,j,Pe,Fe,Ie=Object.is,Le=0,Re=[],ze=[],M=l,Be=M.__b,Ve=M.__r,He=M.diffed,Ue=M.__c,We=M.unmount,Ge=M.__;function Ke(e,t){M.__h&&M.__h(j,e,Le||t),Le=0;var n=j.__H||(j.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function N(e){return Le=1,qe(et,e)}function qe(e,t,n){var r=Ke(Ne++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):et(void 0,t),function(e){var t=(r.__N||r.__)[0],n=r.t(t,e);Ie(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=j,!j.__f)){j.__f=!0;var i=j.shouldComponentUpdate;j.shouldComponentUpdate=function(e,t,n){var r=this.__H;if(!r)return!0;var a=!1,o=this.props!=e;if(r.__.some(function(e){e.__N&&(a=!0,Ie(e.__[0],e.__N[0])||(o=!0))}),i){var s=i.call(this,e,t,n);return a?s||o:s}return!a||o}}return r.__}function P(e,t){var n=Ke(Ne++,3);!M.__s&&$e(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,j.__H.__h.push(n))}function F(e){return Le=5,I(function(){return{current:e}},[])}function I(e,t){var n=Ke(Ne++,7);return $e(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Je(){var e;do{for(;e=ze.shift();)try{Ze(e)}catch(t){M.__e(t,{__:(e=e.__P)&&e.__v})}for(;e=Re.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ze),t.__h.some(Qe),t.__h=[]}catch(n){t.__h=[],M.__e(n,e.__v)}}}while(ze.length)}M.__b=function(e){j=null,Be&&Be(e)},M.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Ge&&Ge(e,t)},M.__r=function(e){Ve&&Ve(e),Ne=0;var t=(j=e.__c).__H;t&&(Pe==j?j.__h=[]:(t.__h.some(Ze),t.__h.some(Qe),Ne=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),Pe=j},M.diffed=function(e){He&&He(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&L(Re.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),Pe=j=null},M.__c=function(e,t){t.some(function(e){try{e.__h.some(Ze),e.__h=e.__h.filter(function(e){return!e.__||Qe(e)})}catch(t){e.__h=[function(){throw t}]}}),Ue&&Ue(e,t)},M.unmount=function(e){We&&We(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,L(ze.push(r))}else Ze(r)}catch(e){t=e}}),r.__H=void 0,t&&M.__e(t,r.__v))};var Ye=typeof requestAnimationFrame==`function`;function Xe(e){var t,n=function(){clearTimeout(r),Ye&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Ye&&(t=requestAnimationFrame(n))}function L(e){e!=1&&Fe==M.requestAnimationFrame||((Fe=M.requestAnimationFrame)||Xe)(Je)}function Ze(e){var t=j,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),j=t}function Qe(e){var t=j;e.__c=e.__(),j=t}function $e(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!Ie(t,e[n])})}function et(e,t){return typeof t==`function`?t(e):t}var tt=[`home`,`drawing`,`math`,`abc`,`reading`,`parent`,`rewards`,`stories`,`adventure`];function nt(e){let[t,n,r]=e.replace(/^#\/?/,``).split(`/`),i=tt.includes(t)?t:`home`;return{route:i,sub:i===`home`?null:n||null,item:i===`home`?null:r?decodeURIComponent(r):null}}function R(e,t,n){e===`home`?location.hash=`#/`:location.hash=[`#`,e,t,n==null?null:encodeURIComponent(n)].filter(Boolean).join(`/`)}function rt(){let[e,t]=N(()=>nt(location.hash));return P(()=>{let e=()=>t(nt(location.hash));return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),e}var it=c(o(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self,n.Dexie=i())})(n,(function(){var e=function(t,n){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])},e(t,n)};function t(t,n){if(typeof n!=`function`&&n!==null)throw TypeError(`Class extends value `+String(n)+` is not a constructor or null`);e(t,n);function r(){this.constructor=t}t.prototype=n===null?Object.create(n):(r.prototype=n.prototype,new r)}var n=function(){return n=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n],t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e},n.apply(this,arguments)};function r(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,a;r<i;r++)(a||!(r in t))&&(a||=Array.prototype.slice.call(t,0,r),a[r]=t[r]);return e.concat(a||Array.prototype.slice.call(t))}var i=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,a=Object.keys,o=Array.isArray;typeof Promise<`u`&&!i.Promise&&(i.Promise=Promise);function s(e,t){return typeof t==`object`&&a(t).forEach(function(n){e[n]=t[n]}),e}var c=Object.getPrototypeOf,l={}.hasOwnProperty;function u(e,t){return l.call(e,t)}function d(e,t){typeof t==`function`&&(t=t(c(e))),(typeof Reflect>`u`?a:Reflect.ownKeys)(t).forEach(function(n){p(e,n,t[n])})}var f=Object.defineProperty;function p(e,t,n,r){f(e,t,s(n&&u(n,`get`)&&typeof n.get==`function`?{get:n.get,set:n.set,configurable:!0}:{value:n,configurable:!0,writable:!0},r))}function m(e){return{from:function(t){return e.prototype=Object.create(t.prototype),p(e.prototype,`constructor`,e),{extend:d.bind(null,e.prototype)}}}}var h=Object.getOwnPropertyDescriptor;function g(e,t){var n=h(e,t),r;return n||(r=c(e))&&g(r,t)}var _=[].slice;function v(e,t,n){return _.call(e,t,n)}function y(e,t){return t(e)}function b(e){if(!e)throw Error(`Assertion Failed`)}function x(e){i.setImmediate?setImmediate(e):setTimeout(e,0)}function S(e,t){return e.reduce(function(e,n,r){var i=t(n,r);return i&&(e[i[0]]=i[1]),e},{})}function C(e,t){if(typeof t==`string`&&u(e,t))return e[t];if(!t)return e;if(typeof t!=`string`){for(var n=[],r=0,i=t.length;r<i;++r){var a=C(e,t[r]);n.push(a)}return n}var o=t.indexOf(`.`);if(o!==-1){var s=e[t.substr(0,o)];return s==null?void 0:C(s,t.substr(o+1))}}function w(e,t,n){if(e&&t!==void 0&&!(`isFrozen`in Object&&Object.isFrozen(e))){if(typeof t!=`string`&&`length`in t){b(typeof n!=`string`&&`length`in n);for(var r=0,i=t.length;r<i;++r)w(e,t[r],n[r])}else{var a=t.indexOf(`.`);if(a!==-1){var s=t.substr(0,a),c=t.substr(a+1);if(c===``)n===void 0?o(e)&&!isNaN(parseInt(s))?e.splice(s,1):delete e[s]:e[s]=n;else{var l=e[s];if(!l||!u(e,s)){if(n===void 0)return;l=e[s]={}}w(l,c,n)}}else n===void 0?o(e)&&!isNaN(parseInt(t))?e.splice(t,1):delete e[t]:e[t]=n}}}function T(e,t){typeof t==`string`?w(e,t,void 0):`length`in t&&[].map.call(t,function(t){w(e,t,void 0)})}function ee(e){var t={};for(var n in e)u(e,n)&&(t[n]=e[n]);return t}var te=[].concat;function ne(e){return te.apply([],e)}var E=`BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey`.split(`,`).concat(ne([8,16,32,64].map(function(e){return[`Int`,`Uint`,`Float`].map(function(t){return t+e+`Array`})}))).filter(function(e){return i[e]}),D=new Set(E.map(function(e){return i[e]}));function re(e){var t={};for(var n in e)if(u(e,n)){var r=e[n];t[n]=!r||typeof r!=`object`||D.has(r.constructor)?r:re(r)}return t}var O=null;function ie(e){O=new WeakMap;var t=ae(e);return O=null,t}function ae(e){if(!e||typeof e!=`object`)return e;var t=O.get(e);if(t)return t;if(o(e)){t=[],O.set(e,t);for(var n=0,r=e.length;n<r;++n)t.push(ae(e[n]))}else if(D.has(e.constructor))t=e;else{var i=c(e);for(var a in t=i===Object.prototype?{}:Object.create(i),O.set(e,t),e)u(e,a)&&(t[a]=ae(e[a]))}return t}var oe={}.toString;function se(e){return oe.call(e).slice(8,-1)}var ce=typeof Symbol<`u`?Symbol.iterator:`@@iterator`,le=typeof ce==`symbol`?function(e){var t;return e!=null&&(t=e[ce])&&t.apply(e)}:function(){return null};function ue(e,t){var n=e.indexOf(t);return n>=0&&e.splice(n,1),n>=0}var de={};function fe(e){var t,n,r,i;if(arguments.length===1){if(o(e))return e.slice();if(this===de&&typeof e==`string`)return[e];if(i=le(e)){for(n=[];r=i.next(),!r.done;)n.push(r.value);return n}if(e==null)return[e];if(t=e.length,typeof t==`number`){for(n=Array(t);t--;)n[t]=e[t];return n}return[e]}for(t=arguments.length,n=Array(t);t--;)n[t]=arguments[t];return n}var pe=typeof Symbol<`u`?function(e){return e[Symbol.toStringTag]===`AsyncFunction`}:function(){return!1},me=[`Modify`,`Bulk`,`OpenFailed`,`VersionChange`,`Schema`,`Upgrade`,`InvalidTable`,`MissingAPI`,`NoSuchDatabase`,`InvalidArgument`,`SubTransaction`,`Unsupported`,`Internal`,`DatabaseClosed`,`PrematureCommit`,`ForeignAwait`],he=[`Unknown`,`Constraint`,`Data`,`TransactionInactive`,`ReadOnly`,`Version`,`NotFound`,`InvalidState`,`InvalidAccess`,`Abort`,`Timeout`,`QuotaExceeded`,`Syntax`,`DataClone`],ge=me.concat(he),_e={VersionChanged:`Database version changed by other database connection`,DatabaseClosed:`Database has been closed`,Abort:`Transaction aborted`,TransactionInactive:`Transaction has already completed or failed`,MissingAPI:`IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb`};function ve(e,t){this.name=e,this.message=t}m(ve).from(Error).extend({toString:function(){return this.name+`: `+this.message}});function ye(e,t){return e+`. Errors: `+Object.keys(t).map(function(e){return t[e].toString()}).filter(function(e,t,n){return n.indexOf(e)===t}).join(`
`)}function be(e,t,n,r){this.failures=t,this.failedKeys=r,this.successCount=n,this.message=ye(e,t)}m(be).from(ve);function xe(e,t){this.name=`BulkError`,this.failures=Object.keys(t).map(function(e){return t[e]}),this.failuresByPos=t,this.message=ye(e,this.failures)}m(xe).from(ve);var Se=ge.reduce(function(e,t){return e[t]=t+`Error`,e},{}),Ce=ve,k=ge.reduce(function(e,t){var n=t+`Error`;function r(e,r){this.name=n,e?typeof e==`string`?(this.message=`${e}${r?`
 `+r:``}`,this.inner=r||null):typeof e==`object`&&(this.message=`${e.name} ${e.message}`,this.inner=e):(this.message=_e[t]||n,this.inner=null)}return m(r).from(Ce),e[t]=r,e},{});k.Syntax=SyntaxError,k.Type=TypeError,k.Range=RangeError;var we=he.reduce(function(e,t){return e[t+`Error`]=k[t],e},{}),Te=ge.reduce(function(e,t){return[`Syntax`,`Type`,`Range`].indexOf(t)===-1&&(e[t+`Error`]=k[t]),e},{});Te.ModifyError=be,Te.DexieError=ve,Te.BulkError=xe;function A(){}function Ee(e){return e}function De(e,t){return e==null||e===Ee?t:function(n){return t(e(n))}}function Oe(e,t){return function(){e.apply(this,arguments),t.apply(this,arguments)}}function ke(e,t){return e===A?t:function(){var n=e.apply(this,arguments);n!==void 0&&(arguments[0]=n);var r=this.onsuccess,i=this.onerror;this.onsuccess=null,this.onerror=null;var a=t.apply(this,arguments);return r&&(this.onsuccess=this.onsuccess?Oe(r,this.onsuccess):r),i&&(this.onerror=this.onerror?Oe(i,this.onerror):i),a===void 0?n:a}}function Ae(e,t){return e===A?t:function(){e.apply(this,arguments);var n=this.onsuccess,r=this.onerror;this.onsuccess=this.onerror=null,t.apply(this,arguments),n&&(this.onsuccess=this.onsuccess?Oe(n,this.onsuccess):n),r&&(this.onerror=this.onerror?Oe(r,this.onerror):r)}}function je(e,t){return e===A?t:function(){var n=e.apply(this,arguments);s(arguments[0],n);var r=this.onsuccess,i=this.onerror;this.onsuccess=null,this.onerror=null;var a=t.apply(this,arguments);return r&&(this.onsuccess=this.onsuccess?Oe(r,this.onsuccess):r),i&&(this.onerror=this.onerror?Oe(i,this.onerror):i),n===void 0?a===void 0?void 0:a:s(n,a)}}function Me(e,t){return e===A?t:function(){return t.apply(this,arguments)!==!1&&e.apply(this,arguments)}}function Ne(e,t){return e===A?t:function(){var n=e.apply(this,arguments);if(n&&typeof n.then==`function`){for(var r=this,i=arguments.length,a=Array(i);i--;)a[i]=arguments[i];return n.then(function(){return t.apply(r,a)})}return t.apply(this,arguments)}}var j=typeof location<`u`&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Pe(e,t){j=e}var Fe={},Ie=100,Le=typeof Promise>`u`?[]:(function(){var e=Promise.resolve();if(typeof crypto>`u`||!crypto.subtle)return[e,c(e),e];var t=crypto.subtle.digest(`SHA-512`,new Uint8Array([0]));return[t,c(t),e]})(),Re=Le[0],ze=Le[1],M=Le[2],Be=ze&&ze.then,Ve=Re&&Re.constructor,He=!!M;function Ue(){queueMicrotask(rt)}var We=function(e,t){Je.push([e,t]),Ke&&=(Ue(),!1)},Ge=!0,Ke=!0,N=[],qe=[],P=Ee,F={id:`global`,global:!0,ref:0,unhandleds:[],onunhandled:A,pgp:!1,env:{},finalize:A},I=F,Je=[],Ye=0,Xe=[];function L(e){if(typeof this!=`object`)throw TypeError(`Promises must be constructed via new`);this._listeners=[],this._lib=!1;var t=this._PSD=I;if(typeof e!=`function`){if(e!==Fe)throw TypeError(`Not a function`);this._state=arguments[1],this._value=arguments[2],this._state===!1&&et(this,this._value)}else this._state=null,this._value=null,++t.ref,$e(this,e)}var Ze={get:function(){var e=I,t=ht;function n(n,r){var i=this,a=!e.global&&(e!==I||t!==ht),o=a&&!_t(),s=new L(function(t,s){nt(i,new Qe(wt(n,e,a,o),wt(r,e,a,o),t,s,e))});return this._consoleTask&&(s._consoleTask=this._consoleTask),s}return n.prototype=Fe,n},set:function(e){p(this,`then`,e&&e.prototype===Fe?Ze:{get:function(){return e},set:Ze.set})}};d(L.prototype,{then:Ze,_then:function(e,t){nt(this,new Qe(null,null,e,t,I))},catch:function(e){if(arguments.length===1)return this.then(null,e);var t=arguments[0],n=arguments[1];return typeof t==`function`?this.then(null,function(e){return e instanceof t?n(e):ut(e)}):this.then(null,function(e){return e&&e.name===t?n(e):ut(e)})},finally:function(e){return this.then(function(t){return L.resolve(e()).then(function(){return t})},function(t){return L.resolve(e()).then(function(){return ut(t)})})},timeout:function(e,t){var n=this;return e<1/0?new L(function(r,i){var a=setTimeout(function(){return i(new k.Timeout(t))},e);n.then(r,i).finally(clearTimeout.bind(null,a))}):this}}),typeof Symbol<`u`&&Symbol.toStringTag&&p(L.prototype,Symbol.toStringTag,`Dexie.Promise`),F.env=St();function Qe(e,t,n,r,i){this.onFulfilled=typeof e==`function`?e:null,this.onRejected=typeof t==`function`?t:null,this.resolve=n,this.reject=r,this.psd=i}d(L,{all:function(){var e=fe.apply(null,arguments).map(vt);return new L(function(t,n){e.length===0&&t([]);var r=e.length;e.forEach(function(i,a){return L.resolve(i).then(function(n){e[a]=n,--r||t(e)},n)})})},resolve:function(e){return e instanceof L?e:e&&typeof e.then==`function`?new L(function(t,n){e.then(t,n)}):new L(Fe,!0,e)},reject:ut,race:function(){var e=fe.apply(null,arguments).map(vt);return new L(function(t,n){e.map(function(e){return L.resolve(e).then(t,n)})})},PSD:{get:function(){return I},set:function(e){return I=e}},totalEchoes:{get:function(){return ht}},newPSD:B,usePSD:Ct,scheduler:{get:function(){return We},set:function(e){We=e}},rejectionMapper:{get:function(){return P},set:function(e){P=e}},follow:function(e,t){return new L(function(n,r){return B(function(t,n){var r=I;r.unhandleds=[],r.onunhandled=n,r.finalize=Oe(function(){var e=this;st(function(){e.unhandleds.length===0?t():n(e.unhandleds[0])})},r.finalize),e()},t,n,r)})}}),Ve&&(Ve.allSettled&&p(L,`allSettled`,function(){var e=fe.apply(null,arguments).map(vt);return new L(function(t){e.length===0&&t([]);var n=e.length,r=Array(n);e.forEach(function(e,i){return L.resolve(e).then(function(e){return r[i]={status:`fulfilled`,value:e}},function(e){return r[i]={status:`rejected`,reason:e}}).then(function(){return--n||t(r)})})})}),Ve.any&&typeof AggregateError<`u`&&p(L,`any`,function(){var e=fe.apply(null,arguments).map(vt);return new L(function(t,n){e.length===0&&n(AggregateError([]));var r=e.length,i=Array(r);e.forEach(function(e,a){return L.resolve(e).then(function(e){return t(e)},function(e){i[a]=e,--r||n(AggregateError(i))})})})}),Ve.withResolvers&&(L.withResolvers=Ve.withResolvers));function $e(e,t){try{t(function(t){if(e._state===null){if(t===e)throw TypeError(`A promise cannot be resolved with itself.`);var n=e._lib&&it();t&&typeof t.then==`function`?$e(e,function(e,n){t instanceof L?t._then(e,n):t.then(e,n)}):(e._state=!0,e._value=t,tt(e)),n&&at()}},et.bind(null,e))}catch(t){et(e,t)}}function et(e,t){if(qe.push(t),e._state===null){var n=e._lib&&it();t=P(t),e._state=!1,e._value=t,ct(e),tt(e),n&&at()}}function tt(e){var t=e._listeners;e._listeners=[];for(var n=0,r=t.length;n<r;++n)nt(e,t[n]);var i=e._PSD;--i.ref||i.finalize(),Ye===0&&(++Ye,We(function(){--Ye===0&&ot()},[]))}function nt(e,t){if(e._state===null)e._listeners.push(t);else{var n=e._state?t.onFulfilled:t.onRejected;if(n===null)return(e._state?t.resolve:t.reject)(e._value);++t.psd.ref,++Ye,We(R,[n,e,t])}}function R(e,t,n){try{var r,i=t._value;!t._state&&qe.length&&(qe=[]),r=j&&t._consoleTask?t._consoleTask.run(function(){return e(i)}):e(i),!t._state&&qe.indexOf(i)===-1&&lt(t),n.resolve(r)}catch(e){n.reject(e)}finally{--Ye===0&&ot(),--n.psd.ref||n.psd.finalize()}}function rt(){Ct(F,function(){it()&&at()})}function it(){var e=Ge;return Ge=!1,Ke=!1,e}function at(){var e,t,n;do for(;Je.length>0;)for(e=Je,Je=[],n=e.length,t=0;t<n;++t){var r=e[t];r[0].apply(null,r[1])}while(Je.length>0);Ge=!0,Ke=!0}function ot(){var e=N;N=[],e.forEach(function(e){e._PSD.onunhandled.call(null,e._value,e)});for(var t=Xe.slice(0),n=t.length;n;)t[--n]()}function st(e){function t(){e(),Xe.splice(Xe.indexOf(t),1)}Xe.push(t),++Ye,We(function(){--Ye===0&&ot()},[])}function ct(e){N.some(function(t){return t._value===e._value})||N.push(e)}function lt(e){for(var t=N.length;t;)if(N[--t]._value===e._value){N.splice(t,1);return}}function ut(e){return new L(Fe,!1,e)}function z(e,t){var n=I;return function(){var r=it(),i=I;try{return xt(n,!0),e.apply(this,arguments)}catch(e){t&&t(e)}finally{xt(i,!1),r&&at()}}}var dt={awaits:0,echoes:0,id:0},ft=0,pt=[],mt=0,ht=0,gt=0;function B(e,t,n,r){var i=I,a=Object.create(i);a.parent=i,a.ref=0,a.global=!1,a.id=++gt,F.env,a.env=He?{Promise:L,PromiseProp:{value:L,configurable:!0,writable:!0},all:L.all,race:L.race,allSettled:L.allSettled,any:L.any,resolve:L.resolve,reject:L.reject}:{},t&&s(a,t),++i.ref,a.finalize=function(){--this.parent.ref||this.parent.finalize()};var o=Ct(a,e,n,r);return a.ref===0&&a.finalize(),o}function V(){return dt.id||=++ft,++dt.awaits,dt.echoes+=Ie,dt.id}function _t(){return dt.awaits?(--dt.awaits===0&&(dt.id=0),dt.echoes=dt.awaits*Ie,!0):!1}(``+Be).indexOf(`[native code]`)===-1&&(V=_t=A);function vt(e){return dt.echoes&&e&&e.constructor===Ve?(V(),e.then(function(e){return _t(),e},function(e){return _t(),H(e)})):e}function yt(e){++ht,dt.echoes&&--dt.echoes!==0||(dt.echoes=dt.awaits=dt.id=0),pt.push(I),xt(e,!0)}function bt(){var e=pt[pt.length-1];pt.pop(),xt(e,!1)}function xt(e,t){var n=I;if((t?dt.echoes&&(!mt++||e!==I):mt&&(!--mt||e!==I))&&queueMicrotask(t?yt.bind(null,e):bt),e!==I&&(I=e,n===F&&(F.env=St()),He)){var r=F.env.Promise,a=e.env;(n.global||e.global)&&(Object.defineProperty(i,"Promise",a.PromiseProp),r.all=a.all,r.race=a.race,r.resolve=a.resolve,r.reject=a.reject,a.allSettled&&(r.allSettled=a.allSettled),a.any&&(r.any=a.any))}}function St(){var e=i.Promise;return He?{Promise:e,PromiseProp:Object.getOwnPropertyDescriptor(i,`Promise`),all:e.all,race:e.race,allSettled:e.allSettled,any:e.any,resolve:e.resolve,reject:e.reject}:{}}function Ct(e,t,n,r,i){var a=I;try{return xt(e,!0),t(n,r,i)}finally{xt(a,!1)}}function wt(e,t,n,r){return typeof e==`function`?function(){var i=I;n&&V(),xt(t,!0);try{return e.apply(this,arguments)}finally{xt(i,!1),r&&queueMicrotask(_t)}}:e}function Tt(e){Promise===Ve&&dt.echoes===0?mt===0?e():enqueueNativeMicroTask(e):setTimeout(e,0)}var H=L.reject;function Et(e,t,n,r){if(!e.idbdb||!e._state.openComplete&&!I.letThrough&&!e._vip){if(e._state.openComplete)return H(new k.DatabaseClosed(e._state.dbOpenError));if(!e._state.isBeingOpened){if(!e._state.autoOpen)return H(new k.DatabaseClosed);e.open().catch(A)}return e._state.dbReadyPromise.then(function(){return Et(e,t,n,r)})}var i=e._createTransaction(t,n,e._dbSchema);try{i.create(),e._state.PR1398_maxLoop=3}catch(i){return i.name===Se.InvalidState&&e.isOpen()&&--e._state.PR1398_maxLoop>0?(console.warn(`Dexie: Need to reopen db`),e.close({disableAutoOpen:!1}),e.open().then(function(){return Et(e,t,n,r)})):H(i)}return i._promise(t,function(e,t){return B(function(){return I.trans=i,r(e,t,i)})}).then(function(e){if(t===`readwrite`)try{i.idbtrans.commit()}catch{}return t===`readonly`?e:i._completion.then(function(){return e})})}var Dt=`4.4.7`,Ot=`￿`,kt=-1/0,At=`Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.`,jt=`String expected.`,Mt=1e3,Nt=`__dbnames`,Pt=`readonly`,Ft=`readwrite`;function It(e,t){return e?t?function(){return e.apply(this,arguments)&&t.apply(this,arguments)}:e:t}var Lt={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function U(e){return typeof e==`string`&&!/\./.test(e)?function(t){return t[e]===void 0&&e in t&&(t=ie(t),delete t[e]),t}:function(e){return e}}function Rt(){throw k.Type(`Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.`)}function W(e,t){try{var n=Bt(e),r=Bt(t);if(n!==r)return n===`Array`?1:r===`Array`?-1:n===`binary`?1:r===`binary`?-1:n===`string`?1:r===`string`?-1:n===`Date`?1:r===`Date`?-1:NaN;switch(n){case`number`:case`Date`:case`string`:return e>t?1:e<t?-1:0;case`binary`:return G(Vt(e),Vt(t));case`Array`:return zt(e,t)}}catch{}return NaN}function zt(e,t){for(var n=e.length,r=t.length,i=n<r?n:r,a=0;a<i;++a){var o=W(e[a],t[a]);if(o!==0)return o}return n===r?0:n<r?-1:1}function G(e,t){for(var n=e.length,r=t.length,i=n<r?n:r,a=0;a<i;++a)if(e[a]!==t[a])return e[a]<t[a]?-1:1;return n===r?0:n<r?-1:1}function Bt(e){var t=typeof e;if(t!==`object`)return t;if(ArrayBuffer.isView(e))return`binary`;var n=se(e);return n===`ArrayBuffer`?`binary`:n}function Vt(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function Ht(e,t,n){var r=e.schema.yProps;return r?(t&&n.numFailures>0&&(t=t.filter(function(e,t){return!n.failures[t]})),Promise.all(r.map(function(n){var r=n.updatesTable;return t?e.db.table(r).where(`k`).anyOf(t).delete():e.db.table(r).clear()})).then(function(){return n})):n}var K=function(){function e(e){this[`@@propmod`]=e}return e.prototype.execute=function(e){var t=this[`@@propmod`];if(t.add!==void 0){var n=t.add;if(o(n))return r(r([],o(e)?e:[],!0),n,!0).sort();if(typeof n==`number`)return(Number(e)||0)+n;if(typeof n==`bigint`)try{return BigInt(e)+n}catch{return BigInt(0)+n}throw TypeError(`Invalid term ${n}`)}if(t.remove!==void 0){var i=t.remove;if(o(i))return o(e)?e.filter(function(e){return!i.includes(e)}).sort():[];if(typeof i==`number`)return Number(e)-i;if(typeof i==`bigint`)try{return BigInt(e)-i}catch{return BigInt(0)-i}throw TypeError(`Invalid subtrahend ${i}`)}var a=t.replacePrefix?.[0];return a&&typeof e==`string`&&e.startsWith(a)?t.replacePrefix[1]+e.substring(a.length):e},e}();function Ut(e,t){for(var n=a(t),r=n.length,i=!1,o=0;o<r;++o){var s=n[o],c=t[s],l=C(e,s);c instanceof K?(w(e,s,c.execute(l)),i=!0):l!==c&&(w(e,s,c),i=!0)}return i}var Wt=function(){function e(){}return e.prototype._trans=function(e,t,n){var r=this._tx||I.trans,i=this.name,a=j&&typeof console<`u`&&console.createTask&&console.createTask(`Dexie: ${e===`readonly`?`read`:`write`} ${this.name}`);function o(e,n,r){if(!r.schema[i])throw new k.NotFound(`Table `+i+` not part of transaction`);return t(r.idbtrans,r)}var s=it();try{var c=r&&r.db._novip===this.db._novip?r===I.trans?r._promise(e,o,n):B(function(){return r._promise(e,o,n)},{trans:r,transless:I.transless||I}):Et(this.db,e,[this.name],o);return a&&(c._consoleTask=a,c=c.catch(function(e){return console.trace(e),H(e)})),c}finally{s&&at()}},e.prototype.get=function(e,t){var n=this;return e&&e.constructor===Object?this.where(e).first(t):e==null?H(new k.Type(`Invalid argument to Table.get()`)):this._trans(`readonly`,function(t){return n.core.get({trans:t,key:e}).then(function(e){return n.hook.reading.fire(e)})}).then(t)},e.prototype.where=function(e){if(typeof e==`string`)return new this.db.WhereClause(this,e);if(o(e))return new this.db.WhereClause(this,`[${e.join(`+`)}]`);var t=a(e);if(t.length===1)return this.where(t[0]).equals(e[t[0]]);var n=this.schema.indexes.concat(this.schema.primKey).filter(function(e){if(e.compound&&t.every(function(t){return e.keyPath.indexOf(t)>=0})){for(var n=0;n<t.length;++n)if(t.indexOf(e.keyPath[n])===-1)return!1;return!0}return!1}).sort(function(e,t){return e.keyPath.length-t.keyPath.length})[0];if(n&&this.db._maxKey!==Ot){var r=n.keyPath.slice(0,t.length);return this.where(r).equals(r.map(function(t){return e[t]}))}!n&&j&&console.warn(`The query ${JSON.stringify(e)} on ${this.name} would benefit from a compound index [${t.join(`+`)}]`);var i=this.schema.idxByName;function s(e,t){return W(e,t)===0}var c=t.reduce(function(t,n){var r=t[0],a=t[1],c=i[n],l=e[n];return[r||c,r||!c?It(a,c&&c.multi?function(e){var t=C(e,n);return o(t)&&t.some(function(e){return s(l,e)})}:function(e){return s(l,C(e,n))}):a]},[null,null]),l=c[0],u=c[1];return l?this.where(l.name).equals(e[l.keyPath]).filter(u):n?this.filter(u):this.where(t).equals(``)},e.prototype.filter=function(e){return this.toCollection().and(e)},e.prototype.count=function(e){return this.toCollection().count(e)},e.prototype.offset=function(e){return this.toCollection().offset(e)},e.prototype.limit=function(e){return this.toCollection().limit(e)},e.prototype.each=function(e){return this.toCollection().each(e)},e.prototype.toArray=function(e){return this.toCollection().toArray(e)},e.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},e.prototype.orderBy=function(e){return new this.db.Collection(new this.db.WhereClause(this,o(e)?`[${e.join(`+`)}]`:e))},e.prototype.reverse=function(){return this.toCollection().reverse()},e.prototype.mapToClass=function(e){var n=this,r=n.db,i=n.name;this.schema.mappedClass=e,e.prototype instanceof Rt&&(e=function(e){t(n,e);function n(){return e!==null&&e.apply(this,arguments)||this}return Object.defineProperty(n.prototype,"db",{get:function(){return r},enumerable:!1,configurable:!0}),n.prototype.table=function(){return i},n}(e));for(var a=new Set,o=e.prototype;o;o=c(o))Object.getOwnPropertyNames(o).forEach(function(e){return a.add(e)});var s=function(t){if(!t)return t;var n=Object.create(e.prototype);for(var r in t)if(!a.has(r))try{n[r]=t[r]}catch{}return n};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=s,this.hook(`reading`,s),e},e.prototype.defineClass=function(){function e(e){s(this,e)}return this.mapToClass(e)},e.prototype.add=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=U(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`add`,keys:t==null?null:[t],values:[o]})}).then(function(e){return e.numFailures?L.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{w(e,a,t)}catch{}return t})},e.prototype.upsert=function(e,t){var n=this,r=this.schema.primKey.keyPath;return this._trans(`readwrite`,function(i){return n.core.get({trans:i,key:e}).then(function(a){var o=a??{};return Ut(o,t),r&&w(o,r,e),n.core.mutate({trans:i,type:`put`,values:[o],keys:[e],upsert:!0,updates:{keys:[e],changeSpecs:[t]}}).then(function(e){return e.numFailures?L.reject(e.failures[0]):!!a})})})},e.prototype.update=function(e,t){if(typeof e==`object`&&!o(e)){var n=C(e,this.schema.primKey.keyPath);return n===void 0?H(new k.InvalidArgument(`Given object does not contain its primary key`)):this.where(`:id`).equals(n).modify(t)}return this.where(`:id`).equals(e).modify(t)},e.prototype.put=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=U(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`put`,values:[o],keys:t==null?null:[t]})}).then(function(e){return e.numFailures?L.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{w(e,a,t)}catch{}return t})},e.prototype.delete=function(e){var t=this;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:[e]}).then(function(n){return Ht(t,[e],n)}).then(function(e){return e.numFailures?L.reject(e.failures[0]):void 0})})},e.prototype.clear=function(){var e=this;return this._trans(`readwrite`,function(t){return e.core.mutate({trans:t,type:`deleteRange`,range:Lt}).then(function(t){return Ht(e,null,t)})}).then(function(e){return e.numFailures?L.reject(e.failures[0]):void 0})},e.prototype.bulkGet=function(e){var t=this;return this._trans(`readonly`,function(n){return t.core.getMany({keys:e,trans:n}).then(function(e){return e.map(function(e){return t.hook.reading.fire(e)})})})},e.prototype.bulkAdd=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0;n||=i?void 0:t;var a=n?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,s=n.keyPath;if(s&&i)throw new k.InvalidArgument(`bulkAdd(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new k.InvalidArgument(`Arguments objects and keys must have the same length`);var c=e.length,l=s&&o?e.map(U(s)):e;return r.core.mutate({trans:t,type:`add`,keys:i,values:l,wantResults:a}).then(function(e){var t=e.numFailures,n=e.results,i=e.lastResult,o=e.failures,s=a?n:i;if(t===0)return s;throw new xe(`${r.name}.bulkAdd(): ${t} of ${c} operations failed`,o)})})},e.prototype.bulkPut=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0;n||=i?void 0:t;var a=n?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,s=n.keyPath;if(s&&i)throw new k.InvalidArgument(`bulkPut(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new k.InvalidArgument(`Arguments objects and keys must have the same length`);var c=e.length,l=s&&o?e.map(U(s)):e;return r.core.mutate({trans:t,type:`put`,keys:i,values:l,wantResults:a}).then(function(e){var t=e.numFailures,n=e.results,i=e.lastResult,o=e.failures,s=a?n:i;if(t===0)return s;throw new xe(`${r.name}.bulkPut(): ${t} of ${c} operations failed`,o)})})},e.prototype.bulkUpdate=function(e){var t=this,n=e.map(function(e){return e.key}),r=e.map(function(e){return e.changes}),i=[];return this._trans(`readwrite`,function(a){var o=t.core;return o.getMany({trans:a,keys:n,cache:`clone`}).then(function(s){var c=o.schema.primaryKey,l=c.outbound,u=c.extractKey,d=[],f=[];e.forEach(function(e,t){var n=e.key,r=e.changes,a=s[t];if(a){for(var o=0,c=Object.keys(r);o<c.length;o++){var p=c[o];w(a,p,r[p])}if(!l&&W(u(a),n)!==0)throw new k.Constraint(`Cannot update primary key in bulkUpdate()`);i.push(t),d.push(n),f.push(a)}});var p=d.length;return o.mutate({trans:a,type:`put`,keys:d,values:f,updates:{keys:n,changeSpecs:r}}).then(function(e){var n=e.numFailures,r=e.failures;if(n===0)return p;for(var a=0,o=Object.keys(r);a<o.length;a++){var s=o[a],c=i[Number(s)];if(c!=null){var l=r[s];delete r[s],r[c]=l}}throw new xe(`${t.name}.bulkUpdate(): ${n} of ${p} operations failed`,r)})})})},e.prototype.bulkDelete=function(e){var t=this,n=e.length;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:e}).then(function(n){return Ht(t,e,n)})}).then(function(e){var r=e.numFailures,i=e.lastResult,a=e.failures;if(r===0)return i;throw new xe(`${t.name}.bulkDelete(): ${r} of ${n} operations failed`,a)})},e}();function Gt(e){var t={},n=function(n,r){if(r){for(var i=arguments.length,a=Array(i-1);--i;)a[i-1]=arguments[i];return t[n].subscribe.apply(null,a),e}if(typeof n==`string`)return t[n]};n.addEventType=s;for(var r=1,i=arguments.length;r<i;++r)s(arguments[r]);return n;function s(e,r,i){if(typeof e==`object`)return c(e);r||=Me,i||=A;var a={subscribers:[],fire:i,subscribe:function(e){a.subscribers.indexOf(e)===-1&&(a.subscribers.push(e),a.fire=r(a.fire,e))},unsubscribe:function(e){a.subscribers=a.subscribers.filter(function(t){return t!==e}),a.fire=a.subscribers.reduce(r,i)}};return t[e]=n[e]=a,a}function c(e){a(e).forEach(function(t){var n=e[t];if(o(n))s(t,e[t][0],e[t][1]);else if(n===`asap`)var r=s(t,Ee,function(){for(var e=arguments.length,t=Array(e);e--;)t[e]=arguments[e];r.subscribers.forEach(function(e){x(function(){e.apply(null,t)})})});else throw new k.InvalidArgument(`Invalid event config`)})}}function Kt(e,t){return m(t).from({prototype:e}),t}function qt(e){return Kt(Wt.prototype,function(t,n,r){this.db=e,this._tx=r,this.name=t,this.schema=n,this.hook=e._allTables[t]?e._allTables[t].hook:Gt(null,{creating:[ke,A],reading:[De,Ee],updating:[je,A],deleting:[Ae,A]})})}function Jt(e,t){return!(e.filter||e.algorithm||e.or)&&(t?e.justLimit:!e.replayFilter)}function Yt(e,t){e.filter=It(e.filter,t)}function Xt(e,t,n){var r=e.replayFilter;e.replayFilter=r?function(){return It(r(),t())}:t,e.justLimit=n&&!r}function q(e,t){e.isMatch=It(e.isMatch,t)}function J(e,t){if(e.isPrimKey)return t.primaryKey;var n=t.getIndexByKeyPath(e.index);if(!n)throw new k.Schema(`KeyPath `+e.index+` on object store `+t.name+` is not indexed`);return n}function Zt(e,t,n){var r=J(e,t.schema);return t.openCursor({trans:n,values:!e.keysOnly,reverse:e.dir===`prev`,unique:!!e.unique,query:{index:r,range:e.range}})}function Qt(e,t,n,r){var i=e.replayFilter?It(e.filter,e.replayFilter()):e.filter;if(e.or){var a={},o=function(e,n,r){if(!i||i(n,r,function(e){return n.stop(e)},function(e){return n.fail(e)})){var o=n.primaryKey,s=``+o;s===`[object ArrayBuffer]`&&(s=``+new Uint8Array(o)),u(a,s)||(a[s]=!0,t(e,n,r))}};return Promise.all([e.or._iterate(o,n),$t(Zt(e,r,n),e.algorithm,o,!e.keysOnly&&e.valueMapper)])}return $t(Zt(e,r,n),It(e.algorithm,i),t,!e.keysOnly&&e.valueMapper)}function $t(e,t,n,r){var i=z(r?function(e,t,i){return n(r(e),t,i)}:n);return e.then(function(e){if(e)return e.start(function(){var n=function(){return e.continue()};(!t||t(e,function(e){return n=e},function(t){e.stop(t),n=A},function(t){e.fail(t),n=A}))&&i(e.value,e,function(e){return n=e}),n()})})}var en=function(){function e(){}return e.prototype._read=function(e,t){var n=this._ctx;return n.error?n.table._trans(null,H.bind(null,n.error)):n.table._trans(`readonly`,e).then(t)},e.prototype._write=function(e){var t=this._ctx;return t.error?t.table._trans(null,H.bind(null,t.error)):t.table._trans(`readwrite`,e,`locked`)},e.prototype._addAlgorithm=function(e){var t=this._ctx;t.algorithm=It(t.algorithm,e)},e.prototype._iterate=function(e,t){return Qt(this._ctx,e,t,this._ctx.table.core)},e.prototype.clone=function(e){var t=Object.create(this.constructor.prototype),n=Object.create(this._ctx);return e&&s(n,e),t._ctx=n,t},e.prototype.raw=function(){return this._ctx.valueMapper=null,this},e.prototype.each=function(e){var t=this._ctx;return this._read(function(n){return Qt(t,e,n,t.table.core)})},e.prototype.count=function(e){var t=this;return this._read(function(e){var n=t._ctx,r=n.table.core;if(Jt(n,!0))return r.count({trans:e,query:{index:J(n,r.schema),range:n.range}}).then(function(e){return Math.min(e,n.limit)});var i=0;return Qt(n,function(){return++i,!1},e,r).then(function(){return i})}).then(e)},e.prototype.sortBy=function(e,t){var n=e.split(`.`).reverse(),r=n[0],i=n.length-1;function a(e,t){return t?a(e[n[t]],t-1):e[r]}var o=this._ctx.dir===`next`?1:-1;function s(e,t){return W(a(e,i),a(t,i))*o}return this.toArray(function(e){return e.slice().sort(s)}).then(t)},e.prototype.toArray=function(e){var t=this;return this._read(function(e){var n=t._ctx;if(Jt(n,!0)&&n.limit>0){var r=n.valueMapper,i=J(n,n.table.core.schema);return n.table.core.query({trans:e,limit:n.limit,values:!0,direction:n.dir===`prev`?`prev`:void 0,query:{index:i,range:n.range}}).then(function(e){var t=e.result;return r?t.map(r):t})}var a=[];return Qt(n,function(e){return a.push(e)},e,n.table.core).then(function(){return a})},e)},e.prototype.offset=function(e){var t=this._ctx;return e<=0||(t.offset+=e,Jt(t)?Xt(t,function(){var t=e;return function(e,n){return t===0?!0:t===1?(--t,!1):(n(function(){e.advance(t),t=0}),!1)}}):Xt(t,function(){var t=e;return function(){return--t<0}})),this},e.prototype.limit=function(e){return this._ctx.limit=Math.min(this._ctx.limit,e),Xt(this._ctx,function(){var t=e;return function(e,n,r){return--t<=0&&n(r),t>=0}},!0),this},e.prototype.until=function(e,t){return Yt(this._ctx,function(n,r,i){return!e(n.value)||(r(i),t)}),this},e.prototype.first=function(e){return this.limit(1).toArray(function(e){return e[0]}).then(e)},e.prototype.last=function(e){return this.reverse().first(e)},e.prototype.filter=function(e){return Yt(this._ctx,function(t){return e(t.value)}),q(this._ctx,e),this},e.prototype.and=function(e){return this.filter(e)},e.prototype.or=function(e){return new this.db.WhereClause(this._ctx.table,e,this)},e.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir===`prev`?`next`:`prev`,this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},e.prototype.desc=function(){return this.reverse()},e.prototype.eachKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.key,n)})},e.prototype.eachUniqueKey=function(e){return this._ctx.unique=`unique`,this.eachKey(e)},e.prototype.eachPrimaryKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.primaryKey,n)})},e.prototype.keys=function(e){var t=this._ctx;t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.key)}).then(function(){return n}).then(e)},e.prototype.primaryKeys=function(e){var t=this._ctx;if(Jt(t,!0)&&t.limit>0)return this._read(function(e){var n=J(t,t.table.core.schema);return t.table.core.query({trans:e,values:!1,limit:t.limit,direction:t.dir===`prev`?`prev`:void 0,query:{index:n,range:t.range}})}).then(function(e){return e.result}).then(e);t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.primaryKey)}).then(function(){return n}).then(e)},e.prototype.uniqueKeys=function(e){return this._ctx.unique=`unique`,this.keys(e)},e.prototype.firstKey=function(e){return this.limit(1).keys(function(e){return e[0]}).then(e)},e.prototype.lastKey=function(e){return this.reverse().firstKey(e)},e.prototype.distinct=function(){var e=this._ctx,t=e.index&&e.table.schema.idxByName[e.index];if(!t||!t.multi)return this;var n={};return Yt(this._ctx,function(e){var t=e.primaryKey.toString(),r=u(n,t);return n[t]=!0,!r}),this},e.prototype.modify=function(e){var t=this,n=this._ctx;return this._write(function(r){var i=typeof e==`function`?e:function(t){return Ut(t,e)},o=n.table.core,s=o.schema.primaryKey,c=s.outbound,l=s.extractKey,u=200,d=t.db._options.modifyChunkSize;d&&(u=typeof d==`object`?d[o.name]||d[`*`]||200:d);var f=[],p=0,m=[],h=function(e,t){var n=t.failures,r=t.numFailures;p+=e-r;for(var i=0,o=a(n);i<o.length;i++){var s=o[i];f.push(n[s])}},g=e===tn;return t.clone().primaryKeys().then(function(t){var a=Jt(n)&&n.limit===1/0&&(typeof e!=`function`||g)&&{index:n.index,range:n.range},s=function(d){var f=Math.min(u,t.length-d),p=t.slice(d,d+f);return(g?Promise.resolve([]):o.getMany({trans:r,keys:p,cache:`immutable`})).then(function(m){var _=[],v=[],y=c?[]:null,b=g?p:[];if(!g)for(var x=0;x<f;++x){var S=m[x],C={value:ie(S),primKey:t[d+x]};i.call(C,C.value,C)!==!1&&(C.value==null?b.push(t[d+x]):!c&&W(l(S),l(C.value))!==0?(b.push(t[d+x]),_.push(C.value)):(v.push(C.value),c&&y.push(t[d+x])))}return Promise.resolve(_.length>0&&o.mutate({trans:r,type:`add`,values:_}).then(function(e){for(var t in e.failures)b.splice(parseInt(t),1);h(_.length,e)})).then(function(){return(v.length>0||a&&typeof e==`object`)&&o.mutate({trans:r,type:`put`,keys:y,values:v,criteria:a,changeSpec:typeof e!=`function`&&e,isAdditionalChunk:d>0}).then(function(e){return h(v.length,e)})}).then(function(){return(b.length>0||a&&g)&&o.mutate({trans:r,type:`delete`,keys:b,criteria:a,isAdditionalChunk:d>0}).then(function(e){return Ht(n.table,b,e)}).then(function(e){return h(b.length,e)})}).then(function(){return t.length>d+f&&s(d+u)})})};return s(0).then(function(){if(f.length>0)throw new be(`Error modifying one or more objects`,f,p,m);return t.length})})})},e.prototype.delete=function(){var e=this._ctx,t=e.range;return Jt(e)&&!e.table.schema.yProps&&(e.isPrimKey||t.type===3)?this._write(function(n){var r=e.table.core.schema.primaryKey,i=t;return e.table.core.count({trans:n,query:{index:r,range:i}}).then(function(t){return e.table.core.mutate({trans:n,type:`deleteRange`,range:i}).then(function(e){var n=e.failures,r=e.numFailures;if(r)throw new be(`Could not delete some values`,Object.keys(n).map(function(e){return n[e]}),t-r);return t-r})})}):this.modify(tn)},e}(),tn=function(e,t){return t.value=null};function nn(e){return Kt(en.prototype,function(t,n){this.db=e;var r=Lt,i=null;if(n)try{r=n()}catch(e){i=e}var a=t._ctx,o=a.table,s=o.hook.reading.fire;this._ctx={table:o,index:a.index,isPrimKey:!a.index||o.schema.primKey.keyPath&&a.index===o.schema.primKey.name,range:r,keysOnly:!1,dir:`next`,unique:``,algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:i,or:a.or,valueMapper:s===Ee?null:s}})}function rn(e,t){return e<t?-1:e===t?0:1}function an(e,t){return e>t?-1:e===t?0:1}function on(e,t,n){var r=e instanceof mn?new e.Collection(e):e;return r._ctx.error=n?new n(t):TypeError(t),r}function sn(e){var t=new e.Collection(e,function(){return pn(``)});return t._addAlgorithm(function(){return!1}),t}function cn(e){return e===`next`?function(e){return e.toUpperCase()}:function(e){return e.toLowerCase()}}function ln(e){return e===`next`?function(e){return e.toLowerCase()}:function(e){return e.toUpperCase()}}function un(e,t,n,r,i,a){for(var o=Math.min(e.length,r.length),s=-1,c=0;c<o;++c){var l=t[c];if(l!==r[c])return i(e[c],n[c])<0?e.substr(0,c)+n[c]+n.substr(c+1):i(e[c],r[c])<0?e.substr(0,c)+r[c]+n.substr(c+1):s>=0?e.substr(0,s)+t[s]+n.substr(s+1):null;i(e[c],l)<0&&(s=c)}return o<r.length&&a===`next`?e+n.substr(e.length):o<e.length&&a===`prev`?e.substr(0,n.length):s<0?null:e.substr(0,s)+r[s]+n.substr(s+1)}function dn(e,t,n,r){var i,a,o,s,c,l,u,d=n.length;if(!n.every(function(e){return typeof e==`string`}))return on(e,jt);function f(e){i=cn(e),a=ln(e),o=e===`next`?rn:an;var t=n.map(function(e){return{lower:a(e),upper:i(e)}}).sort(function(e,t){return o(e.lower,t.lower)});s=t.map(function(e){return e.upper}),c=t.map(function(e){return e.lower}),l=e,u=e===`next`?``:r}f(`next`);var p=new e.Collection(e,function(){return fn(s[0],c[d-1]+r)});p._ondirectionchange=function(e){f(e)};var m=0;return p._addAlgorithm(function(e,n,r){var i=e.key;if(typeof i!=`string`)return!1;var f=a(i);if(t(f,c,m))return!0;for(var p=null,h=m;h<d;++h){var g=un(i,f,s[h],c[h],o,l);g===null&&p===null?m=h+1:(p===null||o(p,g)>0)&&(p=g)}return n(p===null?r:function(){e.continue(p+u)}),!1}),p}function fn(e,t,n,r){return{type:2,lower:e,upper:t,lowerOpen:n,upperOpen:r}}function pn(e){return{type:1,lower:e,upper:e}}var mn=function(){function e(){}return Object.defineProperty(e.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),e.prototype.between=function(e,t,n,r){n=n!==!1,r=r===!0;try{return this._cmp(e,t)>0||this._cmp(e,t)===0&&(n||r)&&!(n&&r)?sn(this):new this.Collection(this,function(){return fn(e,t,!n,!r)})}catch{return on(this,At)}},e.prototype.equals=function(e){return e==null?on(this,At):new this.Collection(this,function(){return pn(e)})},e.prototype.above=function(e){return e==null?on(this,At):new this.Collection(this,function(){return fn(e,void 0,!0)})},e.prototype.aboveOrEqual=function(e){return e==null?on(this,At):new this.Collection(this,function(){return fn(e,void 0,!1)})},e.prototype.below=function(e){return e==null?on(this,At):new this.Collection(this,function(){return fn(void 0,e,!1,!0)})},e.prototype.belowOrEqual=function(e){return e==null?on(this,At):new this.Collection(this,function(){return fn(void 0,e)})},e.prototype.startsWith=function(e){return typeof e==`string`?this.between(e,e+Ot,!0,!0):on(this,jt)},e.prototype.startsWithIgnoreCase=function(e){return e===``?this.startsWith(e):dn(this,function(e,t){return e.indexOf(t[0])===0},[e],Ot)},e.prototype.equalsIgnoreCase=function(e){return dn(this,function(e,t){return e===t[0]},[e],``)},e.prototype.anyOfIgnoreCase=function(){var e=fe.apply(de,arguments);return e.length===0?sn(this):dn(this,function(e,t){return t.indexOf(e)!==-1},e,``)},e.prototype.startsWithAnyOfIgnoreCase=function(){var e=fe.apply(de,arguments);return e.length===0?sn(this):dn(this,function(e,t){return t.some(function(t){return e.indexOf(t)===0})},e,Ot)},e.prototype.anyOf=function(){var e=this,t=fe.apply(de,arguments),n=this._cmp;try{t.sort(n)}catch{return on(this,At)}if(t.length===0)return sn(this);var r=new this.Collection(this,function(){return fn(t[0],t[t.length-1])});r._ondirectionchange=function(r){n=r===`next`?e._ascending:e._descending,t.sort(n)};var i=0;return r._addAlgorithm(function(e,r,a){for(var o=e.key;n(o,t[i])>0;)if(++i,i===t.length)return r(a),!1;return n(o,t[i])===0||(r(function(){e.continue(t[i])}),!1)}),r},e.prototype.notEqual=function(e){return this.inAnyRange([[kt,e],[e,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},e.prototype.noneOf=function(){var e=fe.apply(de,arguments);if(e.length===0)return new this.Collection(this);try{e.sort(this._ascending)}catch{return on(this,At)}var t=e.reduce(function(e,t){return e?e.concat([[e[e.length-1][1],t]]):[[kt,t]]},null);return t.push([e[e.length-1],this.db._maxKey]),this.inAnyRange(t,{includeLowers:!1,includeUppers:!1})},e.prototype.inAnyRange=function(e,t){var n=this,r=this._cmp,i=this._ascending,a=this._descending,o=this._min,s=this._max;if(e.length===0)return sn(this);if(!e.every(function(e){return e[0]!==void 0&&e[1]!==void 0&&i(e[0],e[1])<=0}))return on(this,`First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower`,k.InvalidArgument);var c=!t||t.includeLowers!==!1,l=t&&t.includeUppers===!0;function u(e,t){for(var n=0,i=e.length;n<i;++n){var a=e[n];if(r(t[0],a[1])<0&&r(t[1],a[0])>0){a[0]=o(a[0],t[0]),a[1]=s(a[1],t[1]);break}}return n===i&&e.push(t),e}var d=i;function f(e,t){return d(e[0],t[0])}var p;try{p=e.reduce(u,[]),p.sort(f)}catch{return on(this,At)}var m=0,h=l?function(e){return i(e,p[m][1])>0}:function(e){return i(e,p[m][1])>=0},g=c?function(e){return a(e,p[m][0])>0}:function(e){return a(e,p[m][0])>=0};function _(e){return!h(e)&&!g(e)}var v=h,y=new this.Collection(this,function(){return fn(p[0][0],p[p.length-1][1],!c,!l)});return y._ondirectionchange=function(e){e===`next`?(v=h,d=i):(v=g,d=a),p.sort(f)},y._addAlgorithm(function(e,t,r){for(var a=e.key;v(a);)if(++m,m===p.length)return t(r),!1;return _(a)?!0:(n._cmp(a,p[m][1])===0||n._cmp(a,p[m][0])===0||t(function(){d===i?e.continue(p[m][0]):e.continue(p[m][1])}),!1)}),y},e.prototype.startsWithAnyOf=function(){var e=fe.apply(de,arguments);return e.every(function(e){return typeof e==`string`})?e.length===0?sn(this):this.inAnyRange(e.map(function(e){return[e,e+Ot]})):on(this,`startsWithAnyOf() only works with strings`)},e}();function hn(e){return Kt(mn.prototype,function(t,n,r){if(this.db=e,this._ctx={table:t,index:n===`:id`?null:n,or:r},this._cmp=this._ascending=W,this._descending=function(e,t){return W(t,e)},this._max=function(e,t){return W(e,t)>0?e:t},this._min=function(e,t){return W(e,t)<0?e:t},this._IDBKeyRange=e._deps.IDBKeyRange,!this._IDBKeyRange)throw new k.MissingAPI})}function gn(e){return z(function(t){return _n(t),e(t.target.error),!1})}function _n(e){e.stopPropagation&&e.stopPropagation(),e.preventDefault&&e.preventDefault()}var vn=`storagemutated`,yn=`x-storagemutated-1`,bn=Gt(null,vn),xn=function(){function e(){}return e.prototype._lock=function(){return b(!I.global),++this._reculock,this._reculock===1&&!I.global&&(I.lockOwnerFor=this),this},e.prototype._unlock=function(){if(b(!I.global),--this._reculock===0)for(I.global||(I.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var e=this._blockedFuncs.shift();try{Ct(e[1],e[0])}catch{}}return this},e.prototype._locked=function(){return this._reculock&&I.lockOwnerFor!==this},e.prototype.create=function(e){var t=this;if(!this.mode)return this;var n=this.db.idbdb,r=this.db._state.dbOpenError;if(b(!this.idbtrans),!e&&!n)switch(r&&r.name){case`DatabaseClosedError`:throw new k.DatabaseClosed(r);case`MissingAPIError`:throw new k.MissingAPI(r.message,r);default:throw new k.OpenFailed(r)}if(!this.active)throw new k.TransactionInactive;return b(this._completion._state===null),e=this.idbtrans=e||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):n.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),e.onerror=z(function(n){_n(n),t._reject(e.error)}),e.onabort=z(function(n){_n(n),t.active&&t._reject(new k.Abort(e.error)),t.active=!1,t.on(`abort`).fire(n)}),e.oncomplete=z(function(){t.active=!1,t._resolve(),`mutatedParts`in e&&bn.storagemutated.fire(e.mutatedParts)}),this},e.prototype._promise=function(e,t,n){var r=this;if(e===`readwrite`&&this.mode!==`readwrite`)return H(new k.ReadOnly(`Transaction is readonly`));if(!this.active)return H(new k.TransactionInactive);if(this._locked())return new L(function(i,a){r._blockedFuncs.push([function(){r._promise(e,t,n).then(i,a)},I])});if(n)return B(function(){var e=new L(function(e,n){r._lock();var i=t(e,n,r);i&&i.then&&i.then(e,n)});return e.finally(function(){return r._unlock()}),e._lib=!0,e});var i=new L(function(e,n){var i=t(e,n,r);i&&i.then&&i.then(e,n)});return i._lib=!0,i},e.prototype._root=function(){return this.parent?this.parent._root():this},e.prototype.waitFor=function(e){var t=this._root(),n=L.resolve(e);if(t._waitingFor)t._waitingFor=t._waitingFor.then(function(){return n});else{t._waitingFor=n,t._waitingQueue=[];var r=t.idbtrans.objectStore(t.storeNames[0]);(function e(){for(++t._spinCount;t._waitingQueue.length;)t._waitingQueue.shift()();t._waitingFor&&(r.get(-1/0).onsuccess=e)})()}var i=t._waitingFor;return new L(function(e,r){n.then(function(n){return t._waitingQueue.push(z(e.bind(null,n)))},function(e){return t._waitingQueue.push(z(r.bind(null,e)))}).finally(function(){t._waitingFor===i&&(t._waitingFor=null)})})},e.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new k.Abort))},e.prototype.table=function(e){var t=this._memoizedTables||={};if(u(t,e))return t[e];var n=this.schema[e];if(!n)throw new k.NotFound(`Table `+e+` not part of transaction`);var r=new this.db.Table(e,n,this);return r.core=this.db.core.table(e),t[e]=r,r},e}();function Sn(e){return Kt(xn.prototype,function(t,n,r,i,a){var o=this;t!==`readonly`&&n.forEach(function(e){var t=r[e]?.yProps;t&&(n=n.concat(t.map(function(e){return e.updatesTable})))}),this.db=e,this.mode=t,this.storeNames=n,this.schema=r,this.chromeTransactionDurability=i,this.idbtrans=null,this.on=Gt(this,`complete`,`error`,`abort`),this.parent=a||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new L(function(e,t){o._resolve=e,o._reject=t}),this._completion.then(function(){o.active=!1,o.on.complete.fire()},function(e){var t=o.active;return o.active=!1,o.on.error.fire(e),o.parent?o.parent._reject(e):t&&o.idbtrans&&o.idbtrans.abort(),H(e)})})}function Cn(e,t,n,r,i,a,o,s){return{name:e,keyPath:t,unique:n,multi:r,auto:i,compound:a,src:(n&&!o?`&`:``)+(r?`*`:``)+(i?`++`:``)+wn(t),type:s}}function wn(e){return typeof e==`string`?e:e?`[`+[].join.call(e,`+`)+`]`:``}function Tn(e,t,n){return{name:e,primKey:t,indexes:n,mappedClass:null,idxByName:S(n,function(e){return[e.name,e]})}}function En(e){return e.length===1?e[0]:e}var Dn=function(e){try{return e.only([[]]),Dn=function(){return[[]]},[[]]}catch{return Dn=function(){return Ot},Ot}};function On(e){return e==null?function(){}:typeof e==`string`?kn(e):function(t){return C(t,e)}}function kn(e){return e.split(`.`).length===1?function(t){return t[e]}:function(t){return C(t,e)}}function An(e){return[].slice.call(e)}var jn=0;function Mn(e){return e==null?`:id`:typeof e==`string`?e:`[${e.join(`+`)}]`}function Nn(e,t,n){function r(e,t){var n=An(e.objectStoreNames),r=n.length>0?t.objectStore(n[0]):{};return{schema:{name:e.name,tables:n.map(function(e){return t.objectStore(e)}).map(function(e){var t=e.keyPath,n=e.autoIncrement,r=o(t),i=t==null,a={},s={name:e.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:i,compound:r,keyPath:t,autoIncrement:n,unique:!0,extractKey:On(t)},indexes:An(e.indexNames).map(function(t){return e.index(t)}).map(function(e){var t=e.name,n=e.unique,r=e.multiEntry,i=e.keyPath,s={name:t,compound:o(i),keyPath:i,unique:n,multiEntry:r,extractKey:On(i)};return a[Mn(i)]=s,s}),getIndexByKeyPath:function(e){return a[Mn(e)]}};return a[`:id`]=s.primaryKey,t!=null&&(a[Mn(t)]=s.primaryKey),s})},hasGetAll:n.length>0&&`getAll`in r&&!(typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:`getAllRecords`in r}}function i(e){if(e.type===3)return null;if(e.type===4)throw Error(`Cannot convert never type to IDBKeyRange`);var n=e.lower,r=e.upper,i=e.lowerOpen,a=e.upperOpen;return n===void 0?r===void 0?null:t.upperBound(r,!!a):r===void 0?t.lowerBound(n,!!i):t.bound(n,r,!!i,!!a)}function a(e){var t=e.name;function n(e){var n=e.trans,r=e.type,a=e.keys,o=e.values,s=e.range;return new Promise(function(e,c){e=z(e);var l=n.objectStore(t),u=l.keyPath==null,d=r===`put`||r===`add`;if(!d&&r!==`delete`&&r!==`deleteRange`)throw Error(`Invalid operation type: `+r);var f=(a||o||{length:1}).length;if(a&&o&&a.length!==o.length)throw Error(`Given keys array must have same length as given values array.`);if(f===0)return e({numFailures:0,failures:{},results:[],lastResult:void 0});var p,m=[],h=[],g=0,_=function(e){++g,_n(e)};if(r===`deleteRange`){if(s.type===4)return e({numFailures:g,failures:h,results:[],lastResult:void 0});s.type===3?m.push(p=l.clear()):m.push(p=l.delete(i(s)))}else{var v=d?u?[o,a]:[o,null]:[a,null],y=v[0],b=v[1];if(d)for(var x=0;x<f;++x)m.push(p=b&&b[x]!==void 0?l[r](y[x],b[x]):l[r](y[x])),p.onerror=_;else for(var x=0;x<f;++x)m.push(p=l[r](y[x])),p.onerror=_}var S=function(t){var n=t.target.result;m.forEach(function(e,t){return e.error!=null&&(h[t]=e.error)}),e({numFailures:g,failures:h,results:r===`delete`?a:m.map(function(e){return e.result}),lastResult:n})};p.onerror=function(e){_(e),S(e)},p.onsuccess=S})}function r(e){var n=e.trans,r=e.values,a=e.query,o=e.reverse,s=e.unique;return new Promise(function(e,c){e=z(e);var l=a.index,u=a.range,d=n.objectStore(t),f=l.isPrimaryKey?d:d.index(l.name),p=o?s?`prevunique`:`prev`:s?`nextunique`:`next`,m=r||!(`openKeyCursor`in f)?f.openCursor(i(u),p):f.openKeyCursor(i(u),p);m.onerror=gn(c),m.onsuccess=z(function(t){var r=m.result;if(!r)e(null);else{r.___id=++jn,r.done=!1;var i=r.continue.bind(r),a=r.continuePrimaryKey;a&&=a.bind(r);var o=r.advance.bind(r),s=function(){throw Error(`Cursor not started`)},l=function(){throw Error(`Cursor not stopped`)};r.trans=n,r.stop=r.continue=r.continuePrimaryKey=r.advance=s,r.fail=z(c),r.next=function(){var e=this,t=1;return this.start(function(){return t--?e.continue():e.stop()}).then(function(){return e})},r.start=function(e){var t=new Promise(function(e,t){e=z(e),m.onerror=gn(t),r.fail=t,r.stop=function(t){r.stop=r.continue=r.continuePrimaryKey=r.advance=l,e(t)}}),n=function(){if(m.result)try{e()}catch(e){r.fail(e)}else r.done=!0,r.start=function(){throw Error(`Cursor behind last entry`)},r.stop()};return m.onsuccess=z(function(e){m.onsuccess=n,n()}),r.continue=i,r.continuePrimaryKey=a,r.advance=o,n(),t},e(r)}},c)})}function a(e,n){return function(r){return new Promise(function(a,o){a=z(a);var s=r.trans,c=r.values,l=r.limit,u=r.query,d=r.direction??`next`,f=l===1/0?void 0:l,p=u.index,m=u.range,h=s.objectStore(t),g=p.isPrimaryKey?h:h.index(p.name),_=i(m);if(l===0)return a({result:[]});if(n){var v={query:_,count:f,direction:d},y=c?g.getAll(v):g.getAllKeys(v);y.onsuccess=function(e){return a({result:e.target.result})},y.onerror=gn(o)}else if(e&&d===`next`){var y=c?g.getAll(_,f):g.getAllKeys(_,f);y.onsuccess=function(e){return a({result:e.target.result})},y.onerror=gn(o)}else{var b=0,x=c||!(`openKeyCursor`in g)?g.openCursor(_,d):g.openKeyCursor(_,d),S=[];x.onsuccess=function(){var e=x.result;if(!e||(S.push(c?e.value:e.primaryKey),++b===l))return a({result:S});e.continue()},x.onerror=gn(o)}})}}return{name:t,schema:e,mutate:n,getMany:function(e){var n=e.trans,r=e.keys;return new Promise(function(e,i){e=z(e);for(var a=n.objectStore(t),o=r.length,s=Array(o),c=0,l=0,u,d=function(t){var n=t.target;s[n._pos]=n.result,++l===c&&e(s)},f=gn(i),p=0;p<o;++p)r[p]!=null&&(u=a.get(r[p]),u._pos=p,u.onsuccess=d,u.onerror=f,++c);c===0&&e(s)})},get:function(e){var n=e.trans,r=e.key;return new Promise(function(e,i){e=z(e);var a=n.objectStore(t).get(r);a.onsuccess=function(t){return e(t.target.result)},a.onerror=gn(i)})},query:a(l,u),openCursor:r,count:function(e){var n=e.query,r=e.trans,a=n.index,o=n.range;return new Promise(function(e,n){var s=r.objectStore(t),c=a.isPrimaryKey?s:s.index(a.name),l=i(o),u=l?c.count(l):c.count();u.onsuccess=z(function(t){return e(t.target.result)}),u.onerror=gn(n)})}}}var s=r(e,n),c=s.schema,l=s.hasGetAll,u=s.hasIdb3Features,d=c.tables.map(function(e){return a(e)}),f={};return d.forEach(function(e){return f[e.name]=e}),{stack:`dbcore`,transaction:e.transaction.bind(e),table:function(e){if(!f[e])throw Error(`Table '${e}' not found`);return f[e]},MIN_KEY:-1/0,MAX_KEY:Dn(t),schema:c}}function Pn(e,t){return t.reduce(function(e,t){var r=t.create;return n(n({},e),r(e))},e)}function Fn(e,t,n,r){var i=n.IDBKeyRange;return n.indexedDB,{dbcore:Pn(Nn(t,i,r),e.dbcore)}}function In(e,t){var n=t.db;e.core=Fn(e._middlewares,n,e._deps,t).dbcore,e.tables.forEach(function(t){var n=t.name;e.core.schema.tables.some(function(e){return e.name===n})&&(t.core=e.core.table(n),e[n]instanceof e.Table&&(e[n].core=t.core))})}function Ln(e,t,n,r){n.forEach(function(n){var i=r[n];t.forEach(function(t){var r=g(t,n);(!r||`value`in r&&r.value===void 0)&&(t===e.Transaction.prototype||t instanceof e.Transaction?p(t,n,{get:function(){return this.table(n)},set:function(e){f(this,n,{value:e,writable:!0,configurable:!0,enumerable:!0})}}):t[n]=new e.Table(n,i))})})}function Rn(e,t){t.forEach(function(t){for(var n in t)t[n]instanceof e.Table&&delete t[n]})}function zn(e,t){return e._cfg.version-t._cfg.version}function Bn(e,t,n,r){var i=e._dbSchema;n.objectStoreNames.contains(`$meta`)&&!i.$meta&&(i.$meta=Tn(`$meta`,$n(``)[0],[]),e._storeNames.push(`$meta`));var o=e._createTransaction(`readwrite`,e._storeNames,i);o.create(n),o._completion.catch(r);var s=o._reject.bind(o),c=I.transless||I;B(function(){if(I.trans=o,I.transless=c,t===0)a(i).forEach(function(e){Gn(n,e,i[e].primKey,i[e].indexes)}),In(e,n),L.follow(function(){return e.on.populate.fire(o)}).catch(s);else return In(e,n),Hn(e,o,t).then(function(t){return Un(e,t,o,n)}).catch(s)})}function Vn(e,t){Kn(e._dbSchema,t),t.db.version%10==0&&!t.objectStoreNames.contains(`$meta`)&&t.db.createObjectStore(`$meta`).add(Math.ceil(t.db.version/10-1),`version`);var n=Yn(e,e.idbdb,t);Qn(e,e._dbSchema,t);for(var r=Wn(n,e._dbSchema),i=function(e){if(e.change.length||e.recreate)return console.warn(`Unable to patch indexes of table ${e.name} because it has changes on the type of index or primary key.`),{value:void 0};var n=t.objectStore(e.name);e.add.forEach(function(t){j&&console.debug(`Dexie upgrade patch: Creating missing index ${e.name}.${t.src}`),Jn(n,t)})},a=0,o=r.change;a<o.length;a++){var s=i(o[a]);if(typeof s==`object`)return s.value}}function Hn(e,t,n){return t.storeNames.includes(`$meta`)?t.table(`$meta`).get(`version`).then(function(e){return e??n}):L.resolve(n)}function Un(e,t,n,r){var i=[],o=e._versions,s=e._dbSchema=Yn(e,e.idbdb,r),c=o.filter(function(e){return e._cfg.version>=t});if(c.length===0)return L.resolve();c.forEach(function(o){i.push(function(){var i=s,c=o._cfg.dbschema;Qn(e,i,r),Qn(e,c,r),s=e._dbSchema=c;var l=Wn(i,c);l.add.forEach(function(e){Gn(r,e[0],e[1].primKey,e[1].indexes)}),l.change.forEach(function(e){if(e.recreate)throw new k.Upgrade(`Not yet support for changing primary key`);var t=r.objectStore(e.name);e.add.forEach(function(e){return Jn(t,e)}),e.change.forEach(function(e){t.deleteIndex(e.name),Jn(t,e)}),e.del.forEach(function(e){return t.deleteIndex(e)})});var u=o._cfg.contentUpgrade;if(u&&o._cfg.version>t){In(e,r),n._memoizedTables={};var d=ee(c);l.del.forEach(function(e){d[e]=i[e]}),Rn(e,[e.Transaction.prototype]),Ln(e,[e.Transaction.prototype],a(d),d),n.schema=d;var f=pe(u);f&&V();var p,m=L.follow(function(){if(p=u(n),p&&f){var e=_t.bind(null,null);p.then(e,e)}});return p&&typeof p.then==`function`?L.resolve(p):m.then(function(){return p})}}),i.push(function(t){qn(o._cfg.dbschema,t),Rn(e,[e.Transaction.prototype]),Ln(e,[e.Transaction.prototype],e._storeNames,e._dbSchema),n.schema=e._dbSchema}),i.push(function(t){e.idbdb.objectStoreNames.contains(`$meta`)&&(Math.ceil(e.idbdb.version/10)===o._cfg.version?(e.idbdb.deleteObjectStore(`$meta`),delete e._dbSchema.$meta,e._storeNames=e._storeNames.filter(function(e){return e!==`$meta`})):t.objectStore(`$meta`).put(o._cfg.version,`version`))})});function l(){return i.length?L.resolve(i.shift()(n.idbtrans)).then(l):L.resolve()}return l().then(function(){Kn(s,r)})}function Wn(e,t){var n={del:[],add:[],change:[]},r;for(r in e)t[r]||n.del.push(r);for(r in t){var i=e[r],a=t[r];if(!i)n.add.push([r,a]);else{var o={name:r,def:a,recreate:!1,del:[],add:[],change:[]};if(``+(i.primKey.keyPath||``)!=``+(a.primKey.keyPath||``)||i.primKey.auto!==a.primKey.auto)o.recreate=!0,n.change.push(o);else{var s=i.idxByName,c=a.idxByName,l=void 0;for(l in s)c[l]||o.del.push(l);for(l in c){var u=s[l],d=c[l];u?u.src!==d.src&&o.change.push(d):o.add.push(d)}(o.del.length>0||o.add.length>0||o.change.length>0)&&n.change.push(o)}}}return n}function Gn(e,t,n,r){var i=e.db.createObjectStore(t,n.keyPath?{keyPath:n.keyPath,autoIncrement:n.auto}:{autoIncrement:n.auto});return r.forEach(function(e){return Jn(i,e)}),i}function Kn(e,t){a(e).forEach(function(n){t.db.objectStoreNames.contains(n)||(j&&console.debug(`Dexie: Creating missing table`,n),Gn(t,n,e[n].primKey,e[n].indexes))})}function qn(e,t){[].slice.call(t.db.objectStoreNames).forEach(function(n){return e[n]==null&&t.db.deleteObjectStore(n)})}function Jn(e,t){e.createIndex(t.name,t.keyPath,{unique:t.unique,multiEntry:t.multi})}function Yn(e,t,n){var r={};return v(t.objectStoreNames,0).forEach(function(e){for(var t=n.objectStore(e),i=t.keyPath,a=Cn(wn(i),i||``,!0,!1,!!t.autoIncrement,i&&typeof i!=`string`,!0),o=[],s=0;s<t.indexNames.length;++s){var c=t.index(t.indexNames[s]);i=c.keyPath;var l=Cn(c.name,i,!!c.unique,!!c.multiEntry,!1,i&&typeof i!=`string`,!1);o.push(l)}r[e]=Tn(e,a,o)}),r}function Xn(e,t,n){e.verno=t.version/10;var r=e._dbSchema=Yn(e,t,n);e._storeNames=v(t.objectStoreNames,0),Ln(e,[e._allTables],a(r),r)}function Zn(e,t){var n=Wn(Yn(e,e.idbdb,t),e._dbSchema);return!(n.add.length||n.change.some(function(e){return e.add.length||e.change.length}))}function Qn(e,t,n){for(var r=n.db.objectStoreNames,a=0;a<r.length;++a){var o=r[a],s=n.objectStore(o);e._hasGetAll=`getAll`in s;for(var c=0;c<s.indexNames.length;++c){var l=s.indexNames[c],u=s.index(l).keyPath,d=typeof u==`string`?u:`[`+v(u).join(`+`)+`]`;if(t[o]){var f=t[o].idxByName[d];f&&(f.name=l,delete t[o].idxByName[d],t[o].idxByName[l]=f)}}}typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&i.WorkerGlobalScope&&i instanceof i.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(e._hasGetAll=!1)}function $n(e){return e.split(`,`).map(function(e,t){var n=e.split(`:`),r=n[1]?.trim();e=n[0].trim();var i=e.replace(/([&*]|\+\+)/g,``),a=/^\[/.test(i)?i.match(/^\[(.*)\]$/)[1].split(`+`):i;return Cn(i,a||null,/\&/.test(e),/\*/.test(e),/\+\+/.test(e),o(a),t===0,r)})}var er=function(){function e(){}return e.prototype._createTableSchema=function(e,t,n){return Tn(e,t,n)},e.prototype._parseIndexSyntax=function(e){return $n(e)},e.prototype._parseStoresSpec=function(e,t){var n=this;a(e).forEach(function(r){if(e[r]!==null){var i=n._parseIndexSyntax(e[r]),a=i.shift();if(!a)throw new k.Schema(`Invalid schema for table `+r+`: `+e[r]);if(a.unique=!0,a.multi)throw new k.Schema(`Primary key cannot be multiEntry*`);i.forEach(function(e){if(e.auto)throw new k.Schema(`Only primary key can be marked as autoIncrement (++)`);if(!e.keyPath)throw new k.Schema(`Index must have a name and cannot be an empty string`)}),t[r]=n._createTableSchema(r,a,i)}})},e.prototype.stores=function(e){var t=this.db;this._cfg.storesSource=this._cfg.storesSource?s(this._cfg.storesSource,e):e;var n=t._versions,r={},i={};return n.forEach(function(e){s(r,e._cfg.storesSource),i=e._cfg.dbschema={},e._parseStoresSpec(r,i)}),t._dbSchema=i,Rn(t,[t._allTables,t,t.Transaction.prototype]),Ln(t,[t._allTables,t,t.Transaction.prototype,this._cfg.tables],a(i),i),t._storeNames=a(i),this},e.prototype.upgrade=function(e){return this._cfg.contentUpgrade=Ne(this._cfg.contentUpgrade||A,e),this},e}();function tr(e){return Kt(er.prototype,function(t){this.db=e,this._cfg={version:t,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var nr=rr();function rr(){if(typeof FinalizationRegistry<`u`&&typeof WeakRef<`u`){var e=new Set,t=new FinalizationRegistry(function(t){e.delete(t)}),n=function(){return Array.from(e).map(function(e){return e.deref()}).filter(function(e){return e!==void 0})},r=function(n){var r=new WeakRef(n._novip);if(e.add(r),t.register(n._novip,r,r),e.size>n._options.maxConnections){var i=e.values().next().value;e.delete(i),t.unregister(i)}},i=function(n){if(n)for(var r=e.values(),i=r.next();!i.done;){var a=i.value;if(a.deref()===n._novip){e.delete(a),t.unregister(a);return}i=r.next()}};return{toArray:n,add:r,remove:i}}var a=[],n=function(){return a},r=function(e){a.push(e._novip)},i=function(e){if(e){var t=a.indexOf(e._novip);t!==-1&&a.splice(t,1)}};return{toArray:n,add:r,remove:i}}function ir(e,t){var n=e._dbNamesDB;return n||(n=e._dbNamesDB=new ai(Nt,{addons:[],indexedDB:e,IDBKeyRange:t}),n.version(1).stores({dbnames:`name`})),n.table(`dbnames`)}function ar(e){return e&&typeof e.databases==`function`}function or(e){var t=e.indexedDB,n=e.IDBKeyRange;return ar(t)?Promise.resolve(t.databases()).then(function(e){return e.map(function(e){return e.name}).filter(function(e){return e!==Nt})}):ir(t,n).toCollection().primaryKeys()}function sr(e,t){var n=e.indexedDB,r=e.IDBKeyRange;!ar(n)&&t!==Nt&&ir(n,r).put({name:t}).catch(A)}function cr(e,t){var n=e.indexedDB,r=e.IDBKeyRange;!ar(n)&&t!==Nt&&ir(n,r).delete(t).catch(A)}function lr(e){return B(function(){return I.letThrough=!0,e()})}function ur(){if(navigator.userAgentData||!/Safari\//.test(navigator.userAgent)||/Chrom(e|ium)\//.test(navigator.userAgent)||!indexedDB.databases)return Promise.resolve();var e;return new Promise(function(t){var n=function(){return indexedDB.databases().finally(t)};e=setInterval(n,100),n()}).finally(function(){return clearInterval(e)})}var dr;function fr(e){return!(`from`in e)}var pr=function(e,t){if(this)s(this,arguments.length?{d:1,from:e,to:arguments.length>1?t:e}:{d:0});else{var n=new pr;return e&&`d`in e&&s(n,e),n}};d(pr.prototype,(dr={add:function(e){return hr(this,e),this},addKey:function(e){return mr(this,e,e),this},addKeys:function(e){var t=this;return e.forEach(function(e){return mr(t,e,e)}),this},hasKey:function(e){var t=_r(this).next(e).value;return t&&W(t.from,e)<=0&&W(t.to,e)>=0}},dr[ce]=function(){return _r(this)},dr));function mr(e,t,n){var r=W(t,n);if(!isNaN(r)){if(r>0)throw RangeError();if(fr(e))return s(e,{from:t,to:n,d:1});var i=e.l,a=e.r;if(W(n,e.from)<0)return i?mr(i,t,n):e.l={from:t,to:n,d:1,l:null,r:null},vr(e);if(W(t,e.to)>0)return a?mr(a,t,n):e.r={from:t,to:n,d:1,l:null,r:null},vr(e);W(t,e.from)<0&&(e.from=t,e.l=null,e.d=a?a.d+1:1),W(n,e.to)>0&&(e.to=n,e.r=null,e.d=e.l?e.l.d+1:1);var o=!e.r;i&&!e.l&&hr(e,i),a&&o&&hr(e,a)}}function hr(e,t){function n(e,t){var r=t.from,i=t.to,a=t.l,o=t.r;mr(e,r,i),a&&n(e,a),o&&n(e,o)}fr(t)||n(e,t)}function gr(e,t){var n=_r(t),r=n.next();if(r.done)return!1;for(var i=r.value,a=_r(e),o=a.next(i.from),s=o.value;!r.done&&!o.done;){if(W(s.from,i.to)<=0&&W(s.to,i.from)>=0)return!0;W(i.from,s.from)<0?i=(r=n.next(s.from)).value:s=(o=a.next(i.from)).value}return!1}function _r(e){var t=fr(e)?null:{s:0,n:e};return{next:function(e){for(var n=arguments.length>0;t;)switch(t.s){case 0:if(t.s=1,n)for(;t.n.l&&W(e,t.n.from)<0;)t={up:t,n:t.n.l,s:1};else for(;t.n.l;)t={up:t,n:t.n.l,s:1};case 1:if(t.s=2,!n||W(e,t.n.to)<=0)return{value:t.n,done:!1};case 2:if(t.n.r){t.s=3,t={up:t,n:t.n.r,s:0};continue}case 3:t=t.up}return{done:!0}}}}function vr(e){var t=(e.r?.d||0)-(e.l?.d||0),r=t>1?`r`:t<-1?`l`:``;if(r){var i=r===`r`?`l`:`r`,a=n({},e),o=e[r];e.from=o.from,e.to=o.to,e[r]=o[r],a[r]=o[i],e[i]=a,a.d=yr(a)}e.d=yr(e)}function yr(e){var t=e.r,n=e.l;return(t?n?Math.max(t.d,n.d):t.d:n?n.d:0)+1}function br(e,t){return a(t).forEach(function(n){e[n]?hr(e[n],t[n]):e[n]=re(t[n])}),e}function xr(e,t){return e.all||t.all||Object.keys(e).some(function(n){return t[n]&&gr(t[n],e[n])})}var Sr={},Cr={},wr=!1;function Tr(e,t){br(Cr,e),wr||(wr=!0,setTimeout(function(){wr=!1;var e=Cr;Cr={},Er(e,!1)},0))}function Er(e,t){t===void 0&&(t=!1);var n=new Set;if(e.all)for(var r=0,i=Object.values(Sr);r<i.length;r++){var a=i[r];Dr(a,e,n,t)}else for(var o in e){var s=/^idb\:\/\/(.*)\/(.*)\//.exec(o);if(s){var a=Sr[`idb://${s[1]}/${s[2]}`];a&&Dr(a,e,n,t)}}n.forEach(function(e){return e()})}function Dr(e,t,n,r){for(var i=[],a=0,o=Object.entries(e.queries.query);a<o.length;a++){for(var s=o[a],c=s[0],l=s[1],u=[],d=0,f=l;d<f.length;d++){var p=f[d];xr(t,p.obsSet)?p.subscribers.forEach(function(e){return n.add(e)}):r&&u.push(p)}r&&i.push([c,u])}if(r)for(var m=0,h=i;m<h.length;m++){var g=h[m],c=g[0],u=g[1];e.queries.query[c]=u}}function Or(e){var t=e._state,n=e._deps.indexedDB;if(t.isBeingOpened||e.idbdb)return t.dbReadyPromise.then(function(){return t.dbOpenError?H(t.dbOpenError):e});t.isBeingOpened=!0,t.dbOpenError=null,t.openComplete=!1;var r=t.openCanceller,a=Math.round(e.verno*10),o=!1;function s(){if(t.openCanceller!==r)throw new k.DatabaseClosed(`db.open() was cancelled`)}var c=t.dbReadyResolve,l=null,u=!1,d=function(){return new L(function(r,i){if(s(),!n)throw new k.MissingAPI;var c=e.name,f=t.autoSchema||!a?n.open(c):n.open(c,a);if(!f)throw new k.MissingAPI;f.onerror=gn(i),f.onblocked=z(e._fireOnBlocked),f.onupgradeneeded=z(function(r){if(l=f.transaction,t.autoSchema&&!e._options.allowEmptyDB){f.onerror=_n,l.abort(),f.result.close();var a=n.deleteDatabase(c);a.onsuccess=a.onerror=z(function(){i(new k.NoSuchDatabase(`Database ${c} doesnt exist`))})}else{l.onerror=gn(i);var s=r.oldVersion>2**62?0:r.oldVersion;u=s<1,e.idbdb=f.result,o&&Vn(e,l),Bn(e,s/10,l,i)}},i),f.onsuccess=z(function(){l=null;var n=e.idbdb=f.result,i=v(n.objectStoreNames);if(i.length>0)try{var s=n.transaction(En(i),`readonly`);if(t.autoSchema)Xn(e,n,s);else if(Qn(e,e._dbSchema,s),!Zn(e,s)&&!o)return console.warn(`Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.`),n.close(),a=n.version+1,o=!0,r(d());In(e,s)}catch{}nr.add(e),n.onversionchange=z(function(n){t.vcFired=!0,e.on(`versionchange`).fire(n)}),n.onclose=z(function(){e.close({disableAutoOpen:!1})}),u&&sr(e._deps,c),r()},i)}).catch(function(e){switch(e?.name){case`UnknownError`:if(t.PR1398_maxLoop>0)return t.PR1398_maxLoop--,console.warn(`Dexie: Workaround for Chrome UnknownError on open()`),d();break;case`VersionError`:if(a>0)return a=0,d()}return L.reject(e)})},f=typeof navigator<`u`&&!!n&&n===i.indexedDB;return L.race([r,(f?ur():L.resolve()).then(d)]).then(function(){return s(),t.onReadyBeingFired=[],L.resolve(lr(function(){return e.on.ready.fire(e.vip)})).then(function n(){if(t.onReadyBeingFired.length>0){var r=t.onReadyBeingFired.reduce(Ne,A);return t.onReadyBeingFired=[],L.resolve(lr(function(){return r(e.vip)})).then(n)}})}).finally(function(){t.openCanceller===r&&(t.onReadyBeingFired=null,t.isBeingOpened=!1)}).catch(function(n){t.dbOpenError=n;try{l&&l.abort()}catch{}return r===t.openCanceller&&e._close(),H(n)}).finally(function(){t.openComplete=!0,c()}).then(function(){if(u){var t={};e.tables.forEach(function(n){n.schema.indexes.forEach(function(r){r.name&&(t[`idb://${e.name}/${n.name}/${r.name}`]=new pr(-1/0,[[[]]]))}),t[`idb://${e.name}/${n.name}/`]=t[`idb://${e.name}/${n.name}/:dels`]=new pr(-1/0,[[[]]])}),bn(vn).fire(t),Er(t,!0)}return e})}function kr(e){var t=function(t){return e.next(t)},n=function(t){return e.throw(t)},r=a(t),i=a(n);function a(e){return function(t){var n=e(t),a=n.value;return n.done?a:!a||typeof a.then!=`function`?o(a)?Promise.all(a).then(r,i):r(a):a.then(r,i)}}return a(t)()}function Ar(e,t,n){var r=arguments.length;if(r<2)throw new k.InvalidArgument(`Too few arguments`);for(var i=Array(r-1);--r;)i[r-1]=arguments[r];return n=i.pop(),[e,ne(i),n]}function jr(e,t,n,r,i){return L.resolve().then(function(){var a=I.transless||I,o=e._createTransaction(t,n,e._dbSchema,r);o.explicit=!0;var s={trans:o,transless:a};if(r)o.idbtrans=r.idbtrans;else try{o.create(),o.idbtrans._explicit=!0,e._state.PR1398_maxLoop=3}catch(r){return r.name===Se.InvalidState&&e.isOpen()&&--e._state.PR1398_maxLoop>0?(console.warn(`Dexie: Need to reopen db`),e.close({disableAutoOpen:!1}),e.open().then(function(){return jr(e,t,n,null,i)})):H(r)}var c=pe(i);c&&V();var l,u=L.follow(function(){if(l=i.call(o,o),l){if(c){var e=_t.bind(null,null);l.then(e,e)}else typeof l.next==`function`&&typeof l.throw==`function`&&(l=kr(l))}},s);return(l&&typeof l.then==`function`?L.resolve(l).then(function(e){return o.active?e:H(new k.PrematureCommit(`Transaction committed too early. See http://bit.ly/2kdckMn`))}):u.then(function(){return l})).then(function(e){return r&&o._resolve(),o._completion.then(function(){return e})}).catch(function(e){return o._reject(e),H(e)})})}function Mr(e,t,n){for(var r=o(e)?e.slice():[e],i=0;i<n;++i)r.push(t);return r}function Nr(e){return n(n({},e),{table:function(t){var r=e.table(t),i=r.schema,a=Object.create(null),o=[];function s(e,t,r){var i=Mn(e),c=a[i]=a[i]||[],l=e==null?0:typeof e==`string`?1:e.length,u=t>0,d=n(n({},r),{name:u?`${i}(virtual-from:${r.name})`:r.name,lowLevelIndex:r,isVirtual:u,keyTail:t,keyLength:l,extractKey:On(e),unique:!u&&r.unique});return c.push(d),d.isPrimaryKey||o.push(d),l>1&&s(l===2?e[0]:e.slice(0,l-1),t+1,r),c.sort(function(e,t){return e.keyTail-t.keyTail}),d}var c=s(i.primaryKey.keyPath,0,i.primaryKey);a[`:id`]=[c];for(var l=0,u=i.indexes;l<u.length;l++){var d=u[l];s(d.keyPath,0,d)}function f(e){var t=a[Mn(e)];return t&&t[0]}function p(t,n){return{type:t.type===1?2:t.type,lower:Mr(t.lower,t.lowerOpen?e.MAX_KEY:e.MIN_KEY,n),lowerOpen:!0,upper:Mr(t.upper,t.upperOpen?e.MIN_KEY:e.MAX_KEY,n),upperOpen:!0}}function m(e){var t=e.query.index;return t.isVirtual?n(n({},e),{query:{index:t.lowLevelIndex,range:p(e.query.range,t.keyTail)}}):e}return n(n({},r),{schema:n(n({},i),{primaryKey:c,indexes:o,getIndexByKeyPath:f}),count:function(e){return r.count(m(e))},query:function(e){return r.query(m(e))},openCursor:function(t){var n=t.query.index,i=n.keyTail,a=n.isVirtual,o=n.keyLength;if(!a)return r.openCursor(t);function s(n){function r(r){r==null?t.unique?n.continue(n.key.slice(0,o).concat(t.reverse?e.MIN_KEY:e.MAX_KEY,i)):n.continue():n.continue(Mr(r,t.reverse?e.MAX_KEY:e.MIN_KEY,i))}return Object.create(n,{continue:{value:r},continuePrimaryKey:{value:function(t,r){n.continuePrimaryKey(Mr(t,e.MAX_KEY,i),r)}},primaryKey:{get:function(){return n.primaryKey}},key:{get:function(){var e=n.key;return o===1?e[0]:e.slice(0,o)}},value:{get:function(){return n.value}}})}return r.openCursor(m(t)).then(function(e){return e&&s(e)})}})}})}var Pr={stack:`dbcore`,name:`VirtualIndexMiddleware`,level:1,create:Nr};function Fr(e,t,n,r){return n||={},r||=``,a(e).forEach(function(i){if(!u(t,i))n[r+i]=void 0;else{var a=e[i],o=t[i];if(typeof a==`object`&&typeof o==`object`&&a&&o){var s=se(a);s===se(o)?s===`Object`?Fr(a,o,n,r+i+`.`):a!==o&&(n[r+i]=t[i]):n[r+i]=t[i]}else a!==o&&(n[r+i]=t[i])}}),a(t).forEach(function(i){u(e,i)||(n[r+i]=t[i])}),n}function Ir(e,t){return t.type===`delete`?t.keys:t.keys||t.values.map(e.extractKey)}var Lr={stack:`dbcore`,name:`HooksMiddleware`,level:2,create:function(e){return n(n({},e),{table:function(t){var i=e.table(t),a=i.schema.primaryKey;return n(n({},i),{mutate:function(e){var o=I.trans,s=o.table(t).hook,c=s.deleting,l=s.creating,d=s.updating;switch(e.type){case`add`:if(l.fire===A)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`put`:if(l.fire===A&&d.fire===A)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`delete`:if(c.fire===A)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`deleteRange`:if(c.fire===A)break;return o._promise(`readwrite`,function(){return p(e)},!0)}return i.mutate(e);function f(e){var t=I.trans,o=e.keys||Ir(a,e);if(!o)throw Error(`Keys missing`);return e=e.type===`add`||e.type===`put`?n(n({},e),{keys:o}):n({},e),e.type!==`delete`&&(e.values=r([],e.values,!0)),e.keys&&(e.keys=r([],e.keys,!0)),Rr(i,e,o).then(function(n){var r=o.map(function(r,i){var o=n[i],s={onerror:null,onsuccess:null};if(e.type===`delete`)c.fire.call(s,r,o,t);else if(e.type===`add`||o===void 0){var f=l.fire.call(s,r,e.values[i],t);r==null&&f!=null&&(r=f,e.keys[i]=r,a.outbound||w(e.values[i],a.keyPath,r))}else{var p=Fr(o,e.values[i]),m=d.fire.call(s,p,r,o,t);if(m){var h=e.values[i];Object.keys(m).forEach(function(e){u(h,e)?h[e]=m[e]:w(h,e,m[e])})}}return s});return i.mutate(e).then(function(t){for(var i=t.failures,a=t.results,s=t.numFailures,c=t.lastResult,l=0;l<o.length;++l){var u=a?a[l]:o[l],d=r[l];u==null?d.onerror&&d.onerror(i[l]):d.onsuccess&&d.onsuccess(e.type===`put`&&n[l]?e.values[l]:u)}return{failures:i,results:a,numFailures:s,lastResult:c}}).catch(function(e){return r.forEach(function(t){return t.onerror&&t.onerror(e)}),Promise.reject(e)})})}function p(e){return m(e.trans,e.range,1e4)}function m(e,t,r){return i.query({trans:e,values:!1,query:{index:a,range:t},limit:r}).then(function(i){var a=i.result;return f({type:`delete`,keys:a,trans:e}).then(function(i){return i.numFailures>0?Promise.reject(i.failures[0]):a.length<r?{failures:[],numFailures:0,lastResult:void 0}:m(e,n(n({},t),{lower:a[a.length-1],lowerOpen:!0}),r)})})}}})}})}};function Rr(e,t,n){return t.type===`add`?Promise.resolve([]):e.getMany({trans:t.trans,keys:n,cache:`immutable`})}function zr(e,t,n){try{if(!t||t.keys.length<e.length)return null;for(var r=[],i=0,a=0;i<t.keys.length&&a<e.length;++i)W(t.keys[i],e[a])===0&&(r.push(n?ie(t.values[i]):t.values[i]),++a);return r.length===e.length?r:null}catch{return null}}var Br={stack:`dbcore`,level:-1,create:function(e){return{table:function(t){var r=e.table(t);return n(n({},r),{getMany:function(e){if(!e.cache)return r.getMany(e);var t=zr(e.keys,e.trans._cache,e.cache===`clone`);return t?L.resolve(t):r.getMany(e).then(function(t){return e.trans._cache={keys:e.keys,values:e.cache===`clone`?ie(t):t},t})},mutate:function(e){return e.type!==`add`&&(e.trans._cache=null),r.mutate(e)}})}}}};function Vr(e,t){return e.trans.mode===`readonly`&&!!e.subscr&&!e.trans.explicit&&e.trans.db._options.cache!==`disabled`&&!t.schema.primaryKey.outbound}function Hr(e,t){switch(e){case`query`:return t.values&&!t.unique;case`get`:case`getMany`:case`count`:case`openCursor`:return!1}}var Ur={stack:`dbcore`,level:0,name:`Observability`,create:function(e){var t=e.schema.name,r=new pr(e.MIN_KEY,e.MAX_KEY);return n(n({},e),{transaction:function(t,n,r){if(I.subscr&&n!==`readonly`)throw new k.ReadOnly(`Readwrite transaction in liveQuery context. Querier source: ${I.querier}`);return e.transaction(t,n,r)},table:function(i){var s=e.table(i),c=s.schema,l=c.primaryKey,u=c.indexes,d=l.extractKey,f=l.outbound,p=l.autoIncrement&&u.filter(function(e){return e.compound&&e.keyPath.includes(l.keyPath)}),m=n(n({},s),{mutate:function(n){var a=n.trans,u=n.mutatedParts||={},d=function(e){var n=`idb://${t}/${i}/${e}`;return u[n]||(u[n]=new pr)},f=d(``),m=d(`:dels`),h=n.type,g=n.type===`deleteRange`?[n.range]:n.type===`delete`?[n.keys]:n.values.length<50?[Ir(l,n).filter(function(e){return e!=null}),n.values]:[],_=g[0],v=g[1],y=n.trans._cache;if(o(_)){f.addKeys(_);var b=h===`delete`||_.length===v.length?zr(_,y):null;b||m.addKeys(_),(b||v)&&Wr(d,c,b,v)}else if(_){var x={from:_.lower??e.MIN_KEY,to:_.upper??e.MAX_KEY};m.add(x),f.add(x)}else f.add(r),m.add(r),c.indexes.forEach(function(e){return d(e.name).add(r)});return s.mutate(n).then(function(e){return _&&(n.type===`add`||n.type===`put`)&&(f.addKeys(e.results),p&&p.forEach(function(t){for(var r=n.values.map(function(e){return t.extractKey(e)}),i=t.keyPath.findIndex(function(e){return e===l.keyPath}),a=0,o=e.results.length;a<o;++a)r[a][i]=e.results[a];d(t.name).addKeys(r)})),a.mutatedParts=br(a.mutatedParts||{},u),e})}}),h=function(t){var n=t.query,r=n.index,i=n.range;return[r,new pr(i.lower??e.MIN_KEY,i.upper??e.MAX_KEY)]},g={get:function(e){return[l,new pr(e.key)]},getMany:function(e){return[l,new pr().addKeys(e.keys)]},count:h,query:h,openCursor:h};return a(g).forEach(function(e){m[e]=function(a){var o=I.subscr,c=!!o,l=Vr(I,s)&&Hr(e,a)?a.obsSet={}:o;if(c){var u=function(e){var n=`idb://${t}/${i}/${e}`;return l[n]||(l[n]=new pr)},p=u(``),m=u(`:dels`),h=g[e](a),_=h[0],v=h[1];if(e===`query`&&_.isPrimaryKey&&!a.values?m.add(v):u(_.name||``).add(v),!_.isPrimaryKey){if(e===`count`)m.add(r);else{var y=e===`query`&&f&&a.values&&s.query(n(n({},a),{values:!1}));return s[e].apply(this,arguments).then(function(t){if(e===`query`){if(f&&a.values)return y.then(function(e){var n=e.result;return p.addKeys(n),t});var n=a.values?t.result.map(d):t.result;a.values?p.addKeys(n):m.addKeys(n)}else if(e===`openCursor`){var r=t,i=a.values;return r&&Object.create(r,{key:{get:function(){return m.addKey(r.primaryKey),r.key}},primaryKey:{get:function(){var e=r.primaryKey;return m.addKey(e),e}},value:{get:function(){return i&&p.addKey(r.primaryKey),r.value}}})}return t})}}}return s[e].apply(this,arguments)}}),m}})}};function Wr(e,t,n,r){function i(t){var i=e(t.name||``);function a(e){return e==null?null:t.extractKey(e)}var s=function(e){return t.multiEntry&&o(e)?e.forEach(function(e){return i.addKey(e)}):i.addKey(e)};(n||r).forEach(function(e,t){var i=n&&a(n[t]),o=r&&a(r[t]);W(i,o)!==0&&(i!=null&&s(i),o!=null&&s(o))})}t.indexes.forEach(i)}function Gr(e,t,r){if(r.numFailures===0)return t;if(t.type===`deleteRange`)return null;var i=t.keys?t.keys.length:`values`in t&&t.values?t.values.length:1;if(r.numFailures===i)return null;var a=n({},t);return o(a.keys)&&(a.keys=a.keys.filter(function(e,t){return!(t in r.failures)})),`values`in a&&o(a.values)&&(a.values=a.values.filter(function(e,t){return!(t in r.failures)})),a}function Kr(e,t){return t.lower===void 0?!0:t.lowerOpen?W(e,t.lower)>0:W(e,t.lower)>=0}function qr(e,t){return t.upper===void 0?!0:t.upperOpen?W(e,t.upper)<0:W(e,t.upper)<=0}function Jr(e,t){return Kr(e,t)&&qr(e,t)}function Yr(e,t,n,r,i,a){if(!n||n.length===0)return e;var s=t.query.index,c=s.multiEntry,l=t.query.range,u=r.schema.primaryKey.extractKey,d=s.extractKey,f=(s.lowLevelIndex||s).extractKey,p=n.reduce(function(e,n){var r=e,i=[];if(n.type===`add`||n.type===`put`)for(var a=new pr,s=n.values.length-1;s>=0;--s){var f=n.values[s],p=u(f);if(!a.hasKey(p)){var m=d(f);(c&&o(m)?m.some(function(e){return Jr(e,l)}):Jr(m,l))&&(a.addKey(p),i.push(f))}}switch(n.type){case`add`:var h=new pr().addKeys(t.values?e.map(function(e){return u(e)}):e);r=e.concat(t.values?i.filter(function(e){var t=u(e);return!h.hasKey(t)&&(h.addKey(t),!0)}):i.map(function(e){return u(e)}).filter(function(e){return!h.hasKey(e)&&(h.addKey(e),!0)}));break;case`put`:var g=new pr().addKeys(n.values.map(function(e){return u(e)}));r=e.filter(function(e){return!g.hasKey(t.values?u(e):e)}).concat(t.values?i:i.map(function(e){return u(e)}));break;case`delete`:var _=new pr().addKeys(n.keys);r=e.filter(function(e){return!_.hasKey(t.values?u(e):e)});break;case`deleteRange`:var v=n.range;r=e.filter(function(e){return!Jr(u(e),v)})}return r},e);if(p===e)return e;var m=function(e,t){return W(f(e),f(t))||W(u(e),u(t))};return p.sort(t.direction===`prev`||t.direction===`prevunique`?function(e,t){return m(t,e)}:m),t.limit&&t.limit<1/0&&(p.length>t.limit?p.length=t.limit:e.length===t.limit&&p.length<t.limit&&(i.dirty=!0)),a?Object.freeze(p):p}function Xr(e,t){return W(e.lower,t.lower)===0&&W(e.upper,t.upper)===0&&!!e.lowerOpen==!!t.lowerOpen&&!!e.upperOpen==!!t.upperOpen}function Zr(e,t,n,r){if(e===void 0)return t===void 0?0:-1;if(t===void 0)return 1;var i=W(e,t);if(i===0){if(n&&r)return 0;if(n)return 1;if(r)return-1}return i}function Qr(e,t,n,r){if(e===void 0)return t===void 0?0:1;if(t===void 0)return-1;var i=W(e,t);if(i===0){if(n&&r)return 0;if(n)return-1;if(r)return 1}return i}function $r(e,t){return Zr(e.lower,t.lower,e.lowerOpen,t.lowerOpen)<=0&&Qr(e.upper,t.upper,e.upperOpen,t.upperOpen)>=0}function ei(e,t,n,r){var i=Sr[`idb://${e}/${t}`];if(!i)return[];var a=i.queries[n];if(!a)return[null,!1,i,null];var o=a[(r.query?r.query.index.name:null)||``];if(!o)return[null,!1,i,null];switch(n){case`query`:var s=r.direction??`next`,c=o.find(function(e){return e.req.limit===r.limit&&e.req.values===r.values&&(e.req.direction??`next`)===s&&Xr(e.req.query.range,r.query.range)});return c?[c,!0,i,o]:[o.find(function(e){return(`limit`in e.req?e.req.limit:1/0)>=r.limit&&(e.req.direction??`next`)===s&&(!r.values||e.req.values)&&$r(e.req.query.range,r.query.range)}),!1,i,o];case`count`:var l=o.find(function(e){return Xr(e.req.query.range,r.query.range)});return[l,!!l,i,o]}}function ti(e,t,n,r){e.subscribers.add(n),r.addEventListener(`abort`,function(){e.subscribers.delete(n),e.subscribers.size===0&&ni(e,t)})}function ni(e,t){setTimeout(function(){e.subscribers.size===0&&ue(t,e)},3e3)}var ri={stack:`dbcore`,level:0,name:`Cache`,create:function(e){var t=e.schema.name;return n(n({},e),{transaction:function(n,r,i){var a=e.transaction(n,r,i);if(r===`readwrite`){var o=new AbortController,s=o.signal,c=function(i){return function(){if(o.abort(),r===`readwrite`){for(var s=new Set,c=0,l=n;c<l.length;c++){var u=l[c],d=Sr[`idb://${t}/${u}`];if(d){var f=e.table(u),p=d.optimisticOps.filter(function(e){return e.trans===a});if(a._explicit&&i&&a.mutatedParts)for(var m=0,h=Object.values(d.queries.query);m<h.length;m++)for(var g=h[m],_=0,v=g.slice();_<v.length;_++){var y=v[_];xr(y.obsSet,a.mutatedParts)&&(ue(g,y),y.subscribers.forEach(function(e){return s.add(e)}))}else if(p.length>0){d.optimisticOps=d.optimisticOps.filter(function(e){return e.trans!==a});for(var b=0,x=Object.values(d.queries.query);b<x.length;b++)for(var g=x[b],S=0,C=g.slice();S<C.length;S++){var y=C[S];if(y.res!=null&&a.mutatedParts){if(i&&!y.dirty){var w=Object.isFrozen(y.res),T=Yr(y.res,y.req,p,f,y,w);y.dirty?(ue(g,y),y.subscribers.forEach(function(e){return s.add(e)})):T!==y.res&&(y.res=T,y.promise=L.resolve({result:T}))}else y.dirty&&ue(g,y),y.subscribers.forEach(function(e){return s.add(e)})}}}}}s.forEach(function(e){return e()})}}};a.addEventListener(`abort`,c(!1),{signal:s}),a.addEventListener(`error`,c(!1),{signal:s}),a.addEventListener(`complete`,c(!0),{signal:s})}return a},table:function(r){var i=e.table(r),a=i.schema.primaryKey;return n(n({},i),{mutate:function(e){var o=I.trans;if(a.outbound||o.db._options.cache===`disabled`||o.explicit||o.idbtrans.mode!==`readwrite`)return i.mutate(e);var s=Sr[`idb://${t}/${r}`];if(!s)return i.mutate(e);var c=i.mutate(e);return(e.type===`add`||e.type===`put`)&&(e.values.length>=50||Ir(a,e).some(function(e){return e==null}))?c.then(function(t){var r=Gr(s,n(n({},e),{values:e.values.map(function(e,r){if(t.failures[r])return e;var i=a.keyPath?.includes(`.`)?ie(e):n({},e);return w(i,a.keyPath,t.results[r]),i})}),t);s.optimisticOps.push(r),queueMicrotask(function(){return e.mutatedParts&&Tr(e.mutatedParts)})}):(s.optimisticOps.push(e),e.mutatedParts&&Tr(e.mutatedParts),c.then(function(t){if(t.numFailures>0){ue(s.optimisticOps,e);var n=Gr(s,e,t);n&&s.optimisticOps.push(n),e.mutatedParts&&Tr(e.mutatedParts)}}),c.catch(function(){ue(s.optimisticOps,e),e.mutatedParts&&Tr(e.mutatedParts)})),c},query:function(e){if(!Vr(I,i)||!Hr(`query`,e))return i.query(e);var n=I.trans?.db._options.cache===`immutable`,a=I,o=a.requery,s=a.signal,c=ei(t,r,`query`,e),l=c[0],u=c[1],d=c[2],f=c[3];if(l&&u)l.obsSet=e.obsSet;else{var p=i.query(e).then(function(e){var t=e.result;if(l&&(l.res=t),n){for(var r=0,i=t.length;r<i;++r)Object.freeze(t[r]);Object.freeze(t)}return e}).catch(function(e){return f&&l&&ue(f,l),Promise.reject(e)});l={obsSet:e.obsSet,promise:p,subscribers:new Set,type:`query`,req:e,dirty:!1},f?f.push(l):(f=[l],d||=Sr[`idb://${t}/${r}`]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}},d.queries.query[e.query.index.name||``]=f)}return ti(l,f,o,s),l.promise.then(function(t){var r=Yr(t.result,e,d?.optimisticOps,i,l,n);return{result:n?r:ie(r)}})}})}})}};function ii(e,t){return new Proxy(e,{get:function(e,n,r){return n===`db`?t:Reflect.get(e,n,r)}})}var ai=function(){function e(t,r){var i=this;this._middlewares={},this.verno=0;var a=e.dependencies;this._options=r=n({addons:e.addons,autoOpen:!0,indexedDB:a.indexedDB,IDBKeyRange:a.IDBKeyRange,cache:`cloned`,maxConnections:Mt},r),this._deps={indexedDB:r.indexedDB,IDBKeyRange:r.IDBKeyRange};var o=r.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var s={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:A,dbReadyPromise:null,cancelOpen:A,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:r.autoOpen};s.dbReadyPromise=new L(function(e){s.dbReadyResolve=e}),s.openCanceller=new L(function(e,t){s.cancelOpen=t}),this._state=s,this.name=t,this.on=Gt(this,`populate`,`blocked`,`versionchange`,`close`,{ready:[Ne,A]}),this.once=function(e,t){var n=function(){var r=[...arguments];i.on(e).unsubscribe(n),t.apply(i,r)};return i.on(e,n)},this.on.ready.subscribe=y(this.on.ready.subscribe,function(t){return function(n,r){e.vip(function(){var e=i._state;if(e.openComplete)e.dbOpenError||L.resolve().then(n),r&&t(n);else if(e.onReadyBeingFired)e.onReadyBeingFired.push(n),r&&t(n);else{t(n);var a=i;r||t(function e(){a.on.ready.unsubscribe(n),a.on.ready.unsubscribe(e)})}})}}),this.Collection=nn(this),this.Table=qt(this),this.Transaction=Sn(this),this.Version=tr(this),this.WhereClause=hn(this),this.on(`versionchange`,function(e){e.newVersion>0?console.warn(`Another connection wants to upgrade database '${i.name}'. Closing db now to resume the upgrade.`):console.warn(`Another connection wants to delete database '${i.name}'. Closing db now to resume the delete request.`),i.close({disableAutoOpen:!1})}),this.on(`blocked`,function(e){!e.newVersion||e.newVersion<e.oldVersion?console.warn(`Dexie.delete('${i.name}') was blocked`):console.warn(`Upgrade '${i.name}' blocked by other connection holding version ${e.oldVersion/10}`)}),this._maxKey=Dn(r.IDBKeyRange),this._createTransaction=function(e,t,n,r){return new i.Transaction(e,t,n,i._options.chromeTransactionDurability,r)},this._fireOnBlocked=function(e){i.on(`blocked`).fire(e),nr.toArray().filter(function(e){return e.name===i.name&&e!==i&&!e._state.vcFired}).map(function(t){return t.on(`versionchange`).fire(e)})},this.use(Br),this.use(ri),this.use(Ur),this.use(Pr),this.use(Lr);var c=new Proxy(this,{get:function(e,t,n){if(t===`_vip`)return!0;if(t===`table`)return function(e){return ii(i.table(e),c)};var r=Reflect.get(e,t,n);return r instanceof Wt?ii(r,c):t===`tables`?r.map(function(e){return ii(e,c)}):t===`_createTransaction`?function(){return ii(r.apply(this,arguments),c)}:r}});this.vip=c,o.forEach(function(e){return e(i)})}return e.prototype.version=function(e){if(isNaN(e)||e<.1)throw new k.Type(`Given version is not a positive number`);if(e=Math.round(e*10)/10,this.idbdb||this._state.isBeingOpened)throw new k.Schema(`Cannot add version when database is open`);this.verno=Math.max(this.verno,e);var t=this._versions,n=t.filter(function(t){return t._cfg.version===e})[0];return n||(n=new this.Version(e),t.push(n),t.sort(zn),n.stores({}),this._state.autoSchema=!1,n)},e.prototype._whenReady=function(e){var t=this;return this.idbdb&&(this._state.openComplete||I.letThrough||this._vip)?e():new L(function(e,n){if(t._state.openComplete)return n(new k.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen){n(new k.DatabaseClosed);return}t.open().catch(A)}t._state.dbReadyPromise.then(e,n)}).then(e)},e.prototype.use=function(e){var t=e.stack,n=e.create,r=e.level,i=e.name;i&&this.unuse({stack:t,name:i});var a=this._middlewares[t]||(this._middlewares[t]=[]);return a.push({stack:t,create:n,level:r??10,name:i}),a.sort(function(e,t){return e.level-t.level}),this},e.prototype.unuse=function(e){var t=e.stack,n=e.name,r=e.create;return t&&this._middlewares[t]&&(this._middlewares[t]=this._middlewares[t].filter(function(e){return r?e.create!==r:n?e.name!==n:!1})),this},e.prototype.open=function(){var e=this;return Ct(F,function(){return Or(e)})},e.prototype._close=function(){this.on.close.fire(new CustomEvent(`close`));var e=this._state;if(nr.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}e.isBeingOpened||(e.dbReadyPromise=new L(function(t){e.dbReadyResolve=t}),e.openCanceller=new L(function(t,n){e.cancelOpen=n}))},e.prototype.close=function(e){var t=(e===void 0?{disableAutoOpen:!0}:e).disableAutoOpen,n=this._state;t?(n.isBeingOpened&&n.cancelOpen(new k.DatabaseClosed),this._close(),n.autoOpen=!1,n.dbOpenError=new k.DatabaseClosed):(this._close(),n.autoOpen=this._options.autoOpen||n.isBeingOpened,n.openComplete=!1,n.dbOpenError=null)},e.prototype.delete=function(e){var t=this;e===void 0&&(e={disableAutoOpen:!0});var n=arguments.length>0&&typeof arguments[0]!=`object`,r=this._state;return new L(function(i,a){var o=function(){t.close(e);var n=t._deps.indexedDB.deleteDatabase(t.name);n.onsuccess=z(function(){cr(t._deps,t.name),i()}),n.onerror=gn(a),n.onblocked=t._fireOnBlocked};if(n)throw new k.InvalidArgument(`Invalid closeOptions argument to db.delete()`);r.isBeingOpened?r.dbReadyPromise.then(o):o()})},e.prototype.backendDB=function(){return this.idbdb},e.prototype.isOpen=function(){return this.idbdb!==null},e.prototype.hasBeenClosed=function(){var e=this._state.dbOpenError;return e&&e.name===`DatabaseClosedError`},e.prototype.hasFailed=function(){return this._state.dbOpenError!==null},e.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(e.prototype,"tables",{get:function(){var e=this;return a(this._allTables).map(function(t){return e._allTables[t]})},enumerable:!1,configurable:!0}),e.prototype.transaction=function(){var e=Ar.apply(this,arguments);return this._transaction.apply(this,e)},e.prototype._transaction=function(e,t,n){var r=this,i=I.trans;i&&i.db===this&&e.indexOf(`!`)===-1||(i=null);var a=e.indexOf(`?`)!==-1;e=e.replace(`!`,``).replace(`?`,``);var o,s;try{if(s=t.map(function(e){var t=e instanceof r.Table?e.name:e;if(typeof t!=`string`)throw TypeError(`Invalid table argument to Dexie.transaction(). Only Table or String are allowed`);return t}),e==`r`||e===Pt)o=Pt;else if(e==`rw`||e==Ft)o=Ft;else throw new k.InvalidArgument(`Invalid transaction mode: `+e);if(i){if(i.mode===Pt&&o===Ft){if(a)i=null;else throw new k.SubTransaction(`Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY`)}i&&s.forEach(function(e){if(i&&i.storeNames.indexOf(e)===-1){if(a)i=null;else throw new k.SubTransaction(`Table `+e+` not included in parent transaction.`)}}),a&&i&&!i.active&&(i=null)}}catch(e){return i?i._promise(null,function(t,n){n(e)}):H(e)}var c=jr.bind(null,this,o,s,i,n);return i?i._promise(o,c,`lock`):I.trans?Ct(I.transless,function(){return r._whenReady(c)}):this._whenReady(c)},e.prototype.table=function(e){if(!u(this._allTables,e))throw new k.InvalidTable(`Table ${e} does not exist`);return this._allTables[e]},e}(),oi=typeof Symbol<`u`&&`observable`in Symbol?Symbol.observable:`@@observable`,si=function(){function e(e){this._subscribe=e}return e.prototype.subscribe=function(e,t,n){return this._subscribe(!e||typeof e==`function`?{next:e,error:t,complete:n}:e)},e.prototype[oi]=function(){return this},e}(),Y;try{Y={indexedDB:i.indexedDB||i.mozIndexedDB||i.webkitIndexedDB||i.msIndexedDB,IDBKeyRange:i.IDBKeyRange||i.webkitIDBKeyRange}}catch{Y={indexedDB:null,IDBKeyRange:null}}function X(e){var t=!1,n,r=new si(function(r){var i=pe(e);function a(t){var n=it();try{i&&V();var r=B(e,t);return i&&(r=r.finally(_t)),r}finally{n&&at()}}var o=!1,s,c={},l={},u={get closed(){return o},unsubscribe:function(){o||(o=!0,s&&s.abort(),d&&bn.storagemutated.unsubscribe(m))}};r.start&&r.start(u);var d=!1,f=function(){return Tt(h)};function p(){return xr(l,c)}var m=function(e){br(c,e),p()&&f()},h=function(){if(!o&&Y.indexedDB){c={};var i={};s&&s.abort(),s=new AbortController;var u={subscr:i,signal:s.signal,requery:f,querier:e,trans:null},h=a(u);d||=(bn.storagemutated.subscribe(m),!0),Promise.resolve(h).then(function(e){t=!0,n=e,o||u.signal.aborted||(p()?f():(l=i,p()?f():(c={},Tt(function(){return!o&&r.next&&r.next(e)}))))},function(e){o||u.signal.aborted||(t=!1,[`DatabaseClosedError`,`AbortError`].includes(e?.name)||o||Tt(function(){o||r.error&&r.error(e)}))})}};return setTimeout(f,0),u});return r.hasValue=function(){return t},r.getValue=function(){return n},r}var ci=ai;d(ci,n(n({},Te),{delete:function(e){return new ci(e,{addons:[]}).delete()},exists:function(e){return new ci(e,{addons:[]}).open().then(function(e){return e.close(),!0}).catch(`NoSuchDatabaseError`,function(){return!1})},getDatabaseNames:function(e){try{return or(ci.dependencies).then(e)}catch{return H(new k.MissingAPI)}},defineClass:function(){function e(e){s(this,e)}return e},ignoreTransaction:function(e){return I.trans?Ct(I.transless||F,e):e()},vip:lr,async:function(e){return function(){try{var t=kr(e.apply(this,arguments));return!t||typeof t.then!=`function`?L.resolve(t):t}catch(e){return H(e)}}},spawn:function(e,t,n){try{var r=kr(e.apply(n,t||[]));return!r||typeof r.then!=`function`?L.resolve(r):r}catch(e){return H(e)}},currentTransaction:{get:function(){return I.trans||null}},waitFor:function(e,t){var n=L.resolve(typeof e==`function`?ci.ignoreTransaction(e):e).timeout(t||6e4);return I.trans?I.trans.waitFor(n):n},Promise:L,debug:{get:function(){return j},set:function(e){Pe(e)}},derive:m,extend:s,props:d,override:y,Events:Gt,on:bn,liveQuery:X,extendObservabilitySet:br,getByKeyPath:C,setByKeyPath:w,delByKeyPath:T,shallowClone:ee,deepClone:ie,getObjectDiff:Fr,cmp:W,asap:x,minKey:kt,addons:[],connections:{get:nr.toArray},errnames:Se,dependencies:Y,cache:Sr,semVer:Dt,version:Dt.split(`.`).map(function(e){return parseInt(e)}).reduce(function(e,t,n){return e+t/10**(n*2)})})),ci.maxKey=Dn(ci.dependencies.IDBKeyRange),typeof dispatchEvent<`u`&&typeof addEventListener<`u`&&(bn(vn,function(e){if(!ui){var t=new CustomEvent(yn,{detail:e});ui=!0,dispatchEvent(t),ui=!1}}),addEventListener(yn,function(e){var t=e.detail;ui||li(t)}));function li(e){var t=ui;try{ui=!0,bn.storagemutated.fire(e),Er(e,!0)}finally{ui=t}}var ui=!1,di,fi=function(){};typeof BroadcastChannel<`u`&&(fi=function(){di=new BroadcastChannel(yn),di.onmessage=function(e){return e.data&&li(e.data)}},fi(),typeof di.unref==`function`&&di.unref(),bn(vn,function(e){ui||di.postMessage(e)})),typeof addEventListener<`u`&&(addEventListener(`pagehide`,function(e){if(!ai.disableBfCache&&e.persisted){j&&console.debug(`Dexie: handling persisted pagehide`),di?.close();for(var t=0,n=nr.toArray();t<n.length;t++)n[t].close({disableAutoOpen:!1})}}),addEventListener(`pageshow`,function(e){!ai.disableBfCache&&e.persisted&&(j&&console.debug(`Dexie: handling persisted pageshow`),fi(),li({all:new pr(-1/0,[[]])}))}));function pi(e){return new K({add:e})}function mi(e){return new K({remove:e})}function hi(e,t){return new K({replacePrefix:[e,t]})}return L.rejectionMapper=function(e,t){if(!e||e instanceof ve||e instanceof TypeError||e instanceof SyntaxError||!e.name||!we[e.name])return e;var n=new we[e.name](t||e.message,e);return`stack`in e&&p(n,`stack`,{get:function(){return this.inner.stack}}),n},Pe(j),n(ai,Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:Mt,Dexie:ai,Entity:Rt,PropModification:K,RangeSet:pr,add:pi,cmp:W,default:ai,liveQuery:X,mergeRanges:hr,rangesOverlap:gr,remove:mi,replacePrefix:hi}),{default:ai}),ai}))}))(),1),at=Symbol.for(`Dexie`),ot=globalThis[at]||(globalThis[at]=it.default);if(it.default.semVer!==ot.semVer)throw Error(`Two different versions of Dexie loaded in the same app: ${it.default.semVer} and ${ot.semVer}`);var{liveQuery:st,mergeRanges:ct,rangesOverlap:lt,RangeSet:ut,cmp:z,Entity:dt,PropModification:ft,replacePrefix:pt,add:mt,remove:ht,DexieYProvider:gt}=ot,B=`default`,V=new class extends ot{progress;attempts;stars;badges;drawings;settings;storyProgress;collectibles;constructor(e=`little-explorer`){super(e),this.version(1).stores({progress:`[profileId+activityId], profileId, module`,attempts:`++id, profileId, activityId, startedAt`,stars:`++id, profileId, at`,badges:`[profileId+badgeId], profileId`,drawings:`++id, profileId, createdAt`,settings:`key`}),this.version(2).stores({storyProgress:`[profileId+storyId], profileId`,collectibles:`[profileId+characterId], profileId`})}};async function _t(){return navigator.storage?.persist?await navigator.storage.persisted()?!0:navigator.storage.persist():!1}var vt={soundOn:!0,musicOn:!1,dailyTargetMinutes:20,onboardingDone:!1,voiceURI:null,speechRate:.9,bedtimeMode:!1},yt={...vt},bt=new Set;async function xt(){let e=await V.settings.toArray(),t={};for(let n of e)t[n.key]=n.value;return yt={...vt,...t},bt.forEach(e=>e(yt)),yt}function St(){return yt}async function Ct(e){yt={...yt,...e},await V.settings.bulkPut(Object.entries(e).map(([e,t])=>({key:e,value:t}))),bt.forEach(e=>e(yt))}function wt(){let[e,t]=N(yt);return P(()=>(bt.add(t),()=>{bt.delete(t)}),[]),e}var Tt=3e4;function H(e=new Date){let t=e=>String(e).padStart(2,`0`);return`playtime-${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}async function Et(e=new Date){return(await V.settings.get(H(e)))?.value??0}async function Dt(e){let t=H(),n=((await V.settings.get(t))?.value??0)+e;return await V.settings.put({key:t,value:n}),n}function Ot(e){let t=window.setInterval(async()=>{if(document.visibilityState!==`visible`)return;let t=await Dt(Tt/1e3);e?.(t)},Tt);return()=>window.clearInterval(t)}function kt(){return typeof window<`u`&&`speechSynthesis`in window}function At(){return kt()?window.speechSynthesis.getVoices().filter(e=>e.lang.toLowerCase().startsWith(`en`)).map(e=>({uri:e.voiceURI,name:e.name,lang:e.lang,local:e.localService})).sort((e,t)=>Number(t.local)-Number(e.local)||e.lang.localeCompare(t.lang)||e.name.localeCompare(t.name)):[]}function jt(e){return kt()?(window.speechSynthesis.addEventListener(`voiceschanged`,e),()=>window.speechSynthesis.removeEventListener(`voiceschanged`,e)):()=>{}}function Mt(e,t){let n=e.filter(e=>e.lang.toLowerCase().startsWith(`en`));return t&&n.find(e=>e.voiceURI===t)||n.find(e=>e.localService&&e.default)||n.find(e=>e.localService&&e.lang.toLowerCase()===`en-us`)||n.find(e=>e.localService)||n[0]||null}var Nt=null,Pt=new Map,Ft=null;function It(){Nt||=new AudioContext,Nt.state===`suspended`&&Nt.resume()}async function Lt(e){if(Pt.has(e))return Pt.get(e);if(!Nt)return null;try{let t=await fetch(`./audio/${e}.mp3`);if(!t.ok)throw Error(String(t.status));let n=await Nt.decodeAudioData(await t.arrayBuffer());return Pt.set(e,n),n}catch{return Pt.set(e,null),null}}async function U(e,t){if(!St().soundOn)return;W();let n=await Lt(e);if(n&&Nt){let e=Nt.createBufferSource();e.buffer=n,e.connect(Nt.destination),e.start(),Ft=e}else t&&`speechSynthesis`in window&&Rt(t)}function Rt(e,t=St().voiceURI,n=St().speechRate){if(!(`speechSynthesis`in window))return;window.speechSynthesis.cancel();let r=new SpeechSynthesisUtterance(e),i=Mt(window.speechSynthesis.getVoices(),t);i&&(r.voice=i),r.lang=i?.lang??`en-US`,r.rate=n,r.pitch=1.1,window.speechSynthesis.speak(r)}function W(){try{Ft?.stop()}catch{}Ft=null,`speechSynthesis`in window&&window.speechSynthesis.cancel()}var zt={tap:[[660,0,.06]],correct:[[523,0,.12],[659,.1,.12],[784,.2,.2]],tryAgain:[[392,0,.15],[349,.14,.2]],star:[[880,0,.08],[1175,.07,.08],[1568,.14,.18]]};function G(e){let t=St();if(!t.soundOn||!Nt||t.bedtimeMode&&(e===`star`||e===`correct`))return;let n=Nt.currentTime;for(let[t,r,i]of zt[e]){let e=Nt.createOscillator(),a=Nt.createGain();e.type=`sine`,e.frequency.value=t,a.gain.setValueAtTime(1e-4,n+r),a.gain.exponentialRampToValueAtTime(.25,n+r+.01),a.gain.exponentialRampToValueAtTime(1e-4,n+r+i),e.connect(a).connect(Nt.destination),e.start(n+r),e.stop(n+r+i+.02)}}var Bt=180;function Vt(){let[e,t]=N(null),n=F(null);P(()=>()=>{n.current!==null&&window.clearTimeout(n.current)},[]);function r(e,r,i,a,o){if(n.current!==null)return;if(G(`tap`),U(i,a),St().bedtimeMode||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){R(r,o);return}t(e);let s=window.location.hash;n.current=window.setTimeout(()=>{n.current=null,window.location.hash===s&&R(r,o)},Bt)}return{selected:e,select:r}}var Ht=[{id:`ocean`,name:`Ocean World`,theme:`Counting & reading`,activities:[{label:`Count the dolphins`,route:`math`,sub:`count-dolphins`},{label:`Find the missing letter`,route:`abc`,sub:`complete-dolphin`},{label:`Color a dolphin`,route:`drawing`,sub:`ocean-coloring`,item:`dolphin`},{label:`Dolphin puzzle`,route:`drawing`,sub:`puzzle`,item:`dolphin`},{label:`Add ocean animals`,route:`math`,sub:`add-ocean-friends`}],discoveries:[{name:`Pippa the dolphin`,art:`dolphin`,fact:`Dolphins breathe air. They come up to the surface to take a breath. Watch wild dolphins from a safe distance.`},{name:`Mudge the whale`,art:`whale`,fact:`Whales breathe through blowholes on top of their heads. Some whales use sounds to call to each other.`},{name:`Meet the octopus`,art:`octopus`,fact:`An octopus has eight arms. It can hide between rocks under the sea.`}]},{id:`jungle`,name:`Jungle World`,theme:`Drawing & colors`,activities:[{label:`Draw with colors`,route:`drawing`,sub:`free`}],discoveries:[{name:`Tango the toucan`,fact:`A toucan has a big, light beak. It uses its beak to reach fruit.`}]},{id:`mountain`,name:`Mountain World`,theme:`Math & logic`,activities:[{label:`Find the missing number`,route:`math`,sub:`train`}],discoveries:[{name:`Meet the yak`,art:`yak`,fact:`A yak has thick fur to keep it warm high in the mountains.`}]},{id:`desert`,name:`Desert World`,theme:`ABC & 123`,activities:[{label:`Trace a number`,route:`abc`,sub:`trace-numbers`}],discoveries:[{name:`Meet the camel`,fact:`A camel has broad feet that help it walk on sand. Its hump stores fat.`}]},{id:`space`,name:`Space World`,theme:`Numbers & discovery`,activities:[{label:`Meet numbers`,route:`math`,sub:`meet`}],discoveries:[{name:`Look at the Moon`,fact:`The Moon goes around Earth. It shines because sunlight bounces off it.`}]},{id:`treehouse`,name:`Story Treehouse`,theme:`Quiet time`,activities:[],discoveries:[{name:`Take a quiet moment`,fact:`Sit somewhere comfy. Look around and find something soft. Take a slow breath with Momo.`}]}];function K(e){return`./art/explorer/${e}.webp`}var Ut=new URL(`cheer-CybHpIbL.webp`,import.meta.url).href,Wt=new URL(`happy-CL5N_7GB.webp`,import.meta.url).href,Gt=new URL(`oops-D58mNopO.webp`,import.meta.url).href,Kt=new URL(`sleepy-BXGiOTpe.webp`,import.meta.url).href,qt=new URL(`thinking-B0sX-Cy_.webp`,import.meta.url).href,Jt=new URL(`wave-D8DLJGVJ.webp`,import.meta.url).href,Yt=Symbol.for(`pv`),Xt=0;Array.isArray;function q(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var u={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Yt,__v:--Xt,__i:-1,__u:0};return(i||a)&&(u.__source=i,u.__self=a),l.vnode&&l.vnode(u),u}var J={hair:`#4A3222`,skin:`#D9A07A`,skinShade:`#C48A64`,eye:`#3B2618`,cheek:`#F28F8F`,coral:`#FF9EAE`,coralDeep:`#E57F92`,mint:`#A8E6CF`,mintDeep:`#6CC7A1`,sand:`#F6D7B0`,sandDeep:`#DCB98D`,butter:`#FFE08A`,butterDeep:`#E8B93A`,cocoa:`#5A4333`,sky:`#A9D8F5`,mouth:`#B5505E`};function Zt({d:e,hand:t}){return q(`g`,{children:[q(`path`,{d:e,stroke:J.skin,"stroke-width":`13`,"stroke-linecap":`round`,fill:`none`}),q(`circle`,{cx:t[0],cy:t[1],r:`8.5`,fill:J.skin})]})}function Qt({x:e,y:t}){return q(`g`,{transform:`translate(${e} ${t})`,children:[[0,72,144,216,288].map(e=>q(`ellipse`,{cx:`0`,cy:`-7`,rx:`5`,ry:`7.5`,fill:`#FFFFFF`,stroke:`#EFE6D6`,"stroke-width":`1`,transform:`rotate(${e})`},e)),q(`circle`,{r:`3.5`,fill:J.butterDeep})]})}var $t=Object.assign({"../../assets/art/momo/cheer.webp":Ut,"../../assets/art/momo/happy.webp":Wt,"../../assets/art/momo/oops.webp":Gt,"../../assets/art/momo/sleepy.webp":Kt,"../../assets/art/momo/thinking.webp":qt,"../../assets/art/momo/wave.webp":Jt});function en(e){for(let[t,n]of Object.entries($t))if(t.split(`/`).pop().replace(/\.(png|webp)$/,``)===e)return n}function tn({pose:e=`happy`,class:t=``}){let n=en(e);if(n)return q(`img`,{class:`mascot ${t}`,src:n,alt:`Momo the explorer`,draggable:!1});let r=e===`oops`?`rotate(-9 100 112)`:e===`thinking`?`rotate(6 100 112)`:``,i=e===`cheer`?q(Zt,{d:`M66 132 Q50 112 44 92`,hand:[43,88]}):e===`oops`?q(Zt,{d:`M66 132 Q46 112 50 84`,hand:[52,78]}):q(Zt,{d:`M66 132 Q56 152 54 172`,hand:[54,176]}),a=e===`cheer`?q(Zt,{d:`M134 132 Q150 112 156 92`,hand:[157,88]}):e===`wave`?q(`g`,{class:`arm-wave`,children:q(Zt,{d:`M134 132 Q154 116 158 92`,hand:[159,87]})}):e===`thinking`?q(Zt,{d:`M134 132 Q136 116 120 108`,hand:[116,106]}):q(Zt,{d:`M134 132 Q144 152 146 172`,hand:[146,176]}),o=e===`sleepy`?q(E,{children:[q(`path`,{d:`M71 80 Q80 87 89 80`,stroke:J.eye,"stroke-width":`4`,fill:`none`,"stroke-linecap":`round`}),q(`path`,{d:`M111 80 Q120 87 129 80`,stroke:J.eye,"stroke-width":`4`,fill:`none`,"stroke-linecap":`round`})]}):q(E,{children:[q(`ellipse`,{cx:`80`,cy:`79`,rx:`10`,ry:e===`oops`?12:11,fill:J.eye}),q(`ellipse`,{cx:`120`,cy:`79`,rx:`10`,ry:e===`oops`?12:11,fill:J.eye}),q(`circle`,{cx:`83.5`,cy:`74.5`,r:`3.8`,fill:`#fff`}),q(`circle`,{cx:`123.5`,cy:`74.5`,r:`3.8`,fill:`#fff`}),q(`circle`,{cx:`77`,cy:`84`,r:`1.6`,fill:`#fff`,opacity:`0.8`}),q(`circle`,{cx:`117`,cy:`84`,r:`1.6`,fill:`#fff`,opacity:`0.8`})]}),s=e===`cheer`?q(`path`,{d:`M87 95 Q100 113 113 95 Z`,fill:J.mouth}):e===`oops`?q(`ellipse`,{cx:`100`,cy:`100`,rx:`5.5`,ry:`6.5`,fill:J.mouth}):e===`thinking`?q(`path`,{d:`M93 99 Q100 101 107 97`,stroke:J.cocoa,"stroke-width":`3.5`,fill:`none`,"stroke-linecap":`round`}):e===`sleepy`?q(`path`,{d:`M94 98 Q100 102 106 98`,stroke:J.cocoa,"stroke-width":`3.5`,fill:`none`,"stroke-linecap":`round`}):q(`path`,{d:`M88 95 Q100 108 112 95 Z`,fill:J.mouth});return q(`svg`,{class:`mascot ${t}`,viewBox:`0 0 200 262`,role:`img`,"aria-label":`Momo the explorer`,children:[q(`rect`,{x:`56`,y:`116`,width:`88`,height:`56`,rx:`18`,fill:J.butter,stroke:J.butterDeep,"stroke-width":`2`}),q(`rect`,{x:`77`,y:`200`,width:`14`,height:`30`,rx:`6`,fill:J.skin}),q(`rect`,{x:`109`,y:`200`,width:`14`,height:`30`,rx:`6`,fill:J.skin}),q(`path`,{d:`M68 226 Q68 220 74 220 L94 220 Q98 220 98 226 L98 248 Q98 254 92 254 L70 254 Q64 254 64 248 Z`,fill:J.butter,stroke:J.butterDeep,"stroke-width":`2`}),q(`path`,{d:`M102 226 Q102 220 108 220 L128 220 Q132 220 132 226 L136 248 Q136 254 130 254 L108 254 Q102 254 102 248 Z`,fill:J.butter,stroke:J.butterDeep,"stroke-width":`2`}),q(`path`,{d:`M66 176 L134 176 L136 206 Q136 210 132 210 L104 210 L100 196 L96 210 L68 210 Q64 210 64 206 Z`,fill:J.sand,stroke:J.sandDeep,"stroke-width":`2`}),q(`rect`,{x:`64`,y:`118`,width:`72`,height:`64`,rx:`22`,fill:J.coral}),q(`circle`,{cx:`66`,cy:`132`,r:`11`,fill:J.coral}),q(`circle`,{cx:`134`,cy:`132`,r:`11`,fill:J.coral}),q(`path`,{d:`M66 126 Q66 118 76 118 L92 118 L92 182 L72 182 Q64 182 64 172 Z`,fill:J.mint,stroke:J.mintDeep,"stroke-width":`2`}),q(`path`,{d:`M134 126 Q134 118 124 118 L108 118 L108 182 L128 182 Q136 182 136 172 Z`,fill:J.mint,stroke:J.mintDeep,"stroke-width":`2`}),q(`rect`,{x:`114`,y:`150`,width:`17`,height:`17`,rx:`4`,fill:J.mint,stroke:J.mintDeep,"stroke-width":`2`}),q(`g`,{fill:J.mintDeep,transform:`translate(122.5 158.5)`,children:[q(`ellipse`,{cx:`0`,cy:`-4`,rx:`2`,ry:`3.2`}),q(`ellipse`,{cx:`0`,cy:`4`,rx:`2`,ry:`3.2`}),q(`ellipse`,{cx:`-4`,cy:`0`,rx:`3.2`,ry:`2`}),q(`ellipse`,{cx:`4`,cy:`0`,rx:`3.2`,ry:`2`})]}),q(`path`,{d:`M74 118 L78 176`,stroke:J.butterDeep,"stroke-width":`5`,"stroke-linecap":`round`}),q(`path`,{d:`M126 118 L122 176`,stroke:J.butterDeep,"stroke-width":`5`,"stroke-linecap":`round`}),q(`path`,{d:`M88 118 Q100 136 112 118`,stroke:J.cocoa,"stroke-width":`2.5`,fill:`none`}),q(`g`,{children:[q(`rect`,{x:`88`,y:`132`,width:`11`,height:`14`,rx:`4`,fill:J.cocoa}),q(`rect`,{x:`101`,y:`132`,width:`11`,height:`14`,rx:`4`,fill:J.cocoa}),q(`circle`,{cx:`93.5`,cy:`146`,r:`4.5`,fill:J.sky,stroke:J.cocoa,"stroke-width":`2`}),q(`circle`,{cx:`106.5`,cy:`146`,r:`4.5`,fill:J.sky,stroke:J.cocoa,"stroke-width":`2`})]}),i,a,q(`g`,{transform:r,children:[q(`rect`,{x:`92`,y:`104`,width:`16`,height:`16`,rx:`6`,fill:J.skinShade}),q(`path`,{d:`M40 72 Q40 18 100 16 Q160 18 160 72 L158 116 Q158 122 152 122 L48 122 Q42 122 42 116 Z`,fill:J.hair}),q(`ellipse`,{cx:`100`,cy:`74`,rx:`50`,ry:`46`,fill:J.skin}),q(`path`,{d:`M50 56 Q48 20 100 18 Q152 20 150 56 Z`,fill:J.hair}),q(`path`,{d:`M72 62 Q80 58 88 62`,stroke:J.hair,"stroke-width":`3`,fill:`none`,"stroke-linecap":`round`,opacity:e===`sleepy`?0:1}),q(`path`,{d:`M112 62 Q120 58 128 62`,stroke:J.hair,"stroke-width":`3`,fill:`none`,"stroke-linecap":`round`,opacity:e===`sleepy`?0:1}),o,q(`ellipse`,{cx:`100`,cy:`90`,rx:`3`,ry:`2`,fill:J.skinShade}),q(`circle`,{cx:`68`,cy:`93`,r:`7.5`,fill:J.cheek,opacity:`0.55`}),q(`circle`,{cx:`132`,cy:`93`,r:`7.5`,fill:J.cheek,opacity:`0.55`}),s,q(Qt,{x:58,y:44})]})]})}var nn=new Set;function rn(e){return nn.add(e),()=>nn.delete(e)}async function an(e,t,n=B,r=V){if(!Number.isInteger(e)||e<=0)throw Error(`Star amount must be a positive whole number, got ${e}`);await r.stars.add({profileId:n,amount:e,reason:t,at:Date.now()}),nn.forEach(e=>e())}async function on(e=B,t=V){let n=0;return await t.stars.where(`profileId`).equals(e).each(e=>{n+=e.amount}),n}function sn(){return q(`svg`,{viewBox:`0 0 48 48`,"aria-hidden":`true`,children:q(`path`,{d:`M24 3 L30 17 L45 18 L33.5 28 L37 43 L24 35 L11 43 L14.5 28 L3 18 L18 17 Z`,fill:`#FFC93C`,stroke:`#E0A100`,"stroke-width":`2.5`,"stroke-linejoin":`round`})})}function cn(){return q(`svg`,{viewBox:`0 0 48 48`,"aria-hidden":`true`,children:q(`path`,{d:`M30 8 L14 24 L30 40`,stroke:`#5A4333`,"stroke-width":`7`,fill:`none`,"stroke-linecap":`round`,"stroke-linejoin":`round`})})}function ln(){return q(`svg`,{viewBox:`0 0 48 48`,"aria-hidden":`true`,children:[q(`rect`,{x:`10`,y:`21`,width:`28`,height:`21`,rx:`5`,fill:`#7A8599`}),q(`path`,{d:`M16 21 V15 a8 8 0 0 1 16 0 V21`,stroke:`#7A8599`,"stroke-width":`5`,fill:`none`}),q(`circle`,{cx:`24`,cy:`31`,r:`3`,fill:`#fff`})]})}function un(){let[e,t]=N(null),[n,r]=N(!1),i=F(!0);return P(()=>{let e=()=>on().then(e=>{t(e),i.current||(r(!0),setTimeout(()=>r(!1),500)),i.current=!1});return e(),rn(e)},[]),q(`button`,{class:`stars ${n?`bump`:``}`,"aria-label":`${e??0} stars. See my badges`,onClick:()=>{G(`tap`),R(`rewards`)},children:[q(sn,{}),q(`span`,{children:e??``})]})}function dn(){return q(`button`,{class:`round-btn`,"aria-label":`Back to home`,onClick:()=>{G(`tap`),R(`home`)},children:q(cn,{})})}function fn({left:e,center:t,right:n}){return q(`div`,{class:`topbar`,children:[q(`div`,{children:e??q(dn,{})}),t&&q(`div`,{class:`topbar-center`,children:t}),q(`div`,{children:n??q(un,{})})]})}var pn=[`drawing`,`math`,`abc`,`reading`];function mn(e,t,n,r,i,a,o){return{id:e,name:t,emoji:n,description:r,hint:i,count:a,need:o,earned:e=>a(e)>=o}}var hn=[mn(`first-star`,`First Star`,`⭐`,`Got your very first star!`,`Win one star.`,e=>e.stars,1),mn(`artist`,`Little Artist`,`🎨`,`Saved a picture!`,`Draw a picture and save it.`,e=>e.drawingsSaved,1),mn(`letter-tracer`,`Letter Tracer`,`✏️`,`Traced 5 letters!`,`Trace five letters.`,e=>e.lettersTraced,5),mn(`number-tracer`,`Number Tracer`,`🔢`,`Traced 5 numbers!`,`Trace five numbers.`,e=>e.numbersTraced,5),mn(`star-25`,`Star Catcher`,`🌟`,`Collected 25 stars!`,`Collect twenty-five stars.`,e=>e.stars,25),mn(`explorer`,`Big Explorer`,`🧭`,`Played all four games!`,`Play Drawing, Numbers, ABC and Reading.`,e=>pn.filter(t=>e.modulesPlayed.has(t)).length,4),mn(`star-100`,`Super Star`,`🏆`,`Collected 100 stars!`,`Collect one hundred stars.`,e=>e.stars,100)];function gn(e,t){let n=Math.min(e.need,Math.max(0,e.count(t)));return{done:n,need:e.need,almost:n<e.need&&n>0&&n/e.need>=.5}}function _n(e,t){return hn.filter(n=>!t.has(n.id)&&n.earned(e))}var vn=[mn(`star-hunter`,`Star Hunter`,`🌠`,`Collected 10 stars this week!`,`Collect ten stars this week.`,e=>e.week.stars,10),mn(`busy-artist`,`Busy Artist`,`🖍️`,`Saved 2 pictures this week!`,`Draw or color two pictures and save them.`,e=>e.week.pictures,2),mn(`trace-time`,`Tracing Time`,`✍️`,`Traced 3 letters or numbers this week!`,`Trace three letters or numbers this week.`,e=>e.week.traced,3),mn(`happy-days`,`Happy Days`,`🌈`,`Played on 3 days this week!`,`Come and play on three days this week.`,e=>e.week.days,3)];function yn(e=new Date){let t=new Date(e.getFullYear(),e.getMonth(),e.getDate());return t.setDate(t.getDate()-(t.getDay()+6)%7),t}function bn(e,t=new Date){let n=yn(t),r=e=>String(e).padStart(2,`0`);return`week-${n.getFullYear()}-${r(n.getMonth()+1)}-${r(n.getDate())}-${e}`}function xn(e,t,n=new Date){return vn.filter(r=>!t.has(bn(r.id,n))&&r.earned(e))}var Sn=new Set;function Cn(e){return Sn.add(e),()=>Sn.delete(e)}async function wn(e,t,n){await V.attempts.add({profileId:B,activityId:e,startedAt:n,durationMs:Date.now()-n,correct:t})}async function Tn(e){await an(1,e),await kn()}async function En(e,t,n=0){let r=[B,e],i=await V.progress.get(r);await V.progress.put({profileId:B,activityId:e,module:t,bestStars:Math.max(i?.bestStars??0,n),timesCompleted:(i?.timesCompleted??0)+1,lastPlayedAt:Date.now()}),await kn()}async function Dn(){let e=await V.progress.where(`profileId`).equals(B).toArray();return{stars:await on(),drawingsSaved:await V.drawings.count(),lettersTraced:e.filter(e=>e.activityId.startsWith(`trace-letter-`)).length,numbersTraced:e.filter(e=>e.activityId.startsWith(`trace-number-`)).length,modulesPlayed:new Set(e.map(e=>e.module)),week:await On(e)}}async function On(e,t=new Date){let n=yn(t).getTime(),r=await V.stars.where(`profileId`).equals(B).filter(e=>e.at>=n).toArray(),i=await V.drawings.where(`profileId`).equals(B).filter(e=>e.createdAt>=n).count(),a=e.filter(e=>e.activityId.startsWith(`trace-`)&&e.lastPlayedAt>=n).length,o=0;for(let e=new Date(n);e<=t;e.setDate(e.getDate()+1)){let t=e.getTime(),n=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1).getTime();(r.some(e=>e.at>=t&&e.at<n)||await Et(e)>0)&&o++}return{stars:r.reduce((e,t)=>e+t.amount,0),pictures:i,traced:a,days:o}}async function kn(){let e=await Dn(),t=new Set((await V.badges.where(`profileId`).equals(B).toArray()).map(e=>e.badgeId)),n=_n(e,t);for(let e of n)await V.badges.put({profileId:B,badgeId:e.id,unlockedAt:Date.now()}),Sn.forEach(t=>t(e));let r=xn(e,t);for(let e of r)await V.badges.put({profileId:B,badgeId:bn(e.id),unlockedAt:Date.now()}),Sn.forEach(t=>t(e));return[...n,...r]}async function An(e){let t=await V.progress.where(`profileId`).equals(B).toArray();return new Set(t.filter(t=>t.activityId.startsWith(e)).map(e=>e.activityId))}function jn({e,size:t,label:n}){return q(`span`,{class:`pic`,role:n?`img`:void 0,"aria-label":n,"aria-hidden":!n||void 0,style:t?{fontSize:t}:void 0,children:e})}var Mn={undo:`↩️`,redo:`↪️`,clear:`🗑️`,save:`💾`,saved:`✅`,eraser:`🧽`,again:`🔄`};function Nn({name:e}){let[t,n]=N();return t===e?q(`span`,{"aria-hidden":`true`,children:Mn[e]}):q(`img`,{class:`tool-icon`,src:K(`tool-${e}`),alt:``,draggable:!1,onError:()=>n(e)})}function Pn(){return q(`svg`,{viewBox:`0 0 48 48`,"aria-hidden":`true`,children:[q(`path`,{d:`M8 18 H16 L27 9 V39 L16 30 H8 Z`,fill:`#5A4333`,stroke:`#5A4333`,"stroke-width":`3`,"stroke-linejoin":`round`}),q(`path`,{d:`M33 17 Q38 24 33 31 M37 12 Q45 24 37 36`,stroke:`#5A4333`,"stroke-width":`4`,fill:`none`,"stroke-linecap":`round`})]})}function Fn({onHear:e,label:t=`Hear it again`}){return q(`button`,{class:`round-btn hear`,"aria-label":t,onClick:e,children:q(Pn,{})})}function In({icon:e,emoji:t}){let[n,r]=N();return q(`span`,{class:`activity-tile-picture learning-icon`,children:e&&n!==e?q(`img`,{src:K(e),alt:``,draggable:!1,onError:()=>r(e)}):q(jn,{e:t})})}var Ln={drawing:`jungle`,math:`mountain`,abc:`desert`,reading:`treehouse`};function Rn(e){return e===`drawing`||e===`math`||e===`abc`||e===`reading`?Ln[e]:void 0}function zn({route:e,title:t,color:n,tiles:r}){let{selected:i,select:a}=Vt(),o=Rn(e);return q(`div`,{class:`screen activity-theme theme-${e} activity-menu`,children:[q(fn,{}),q(`div`,{class:`activity-banner`,children:[q(`h1`,{class:`menu-title`,children:t}),o&&q(`img`,{src:K(o),alt:``})]}),q(`nav`,{class:`tiles`,"aria-label":t,children:r.map(t=>q(`button`,{class:`tile learning-tile`,"data-module":e,"data-activity":t.id,"data-selected":i===t.id?`true`:void 0,style:{"--activity-tile":n},"aria-label":t.label,onClick:()=>a(t.id,e,`prompts/${e}-${t.id}`,t.spoken,t.id),children:[q(In,{icon:t.icon,emoji:t.emoji}),q(`span`,{class:`label`,children:t.label})]},t.id))})]})}function Bn({route:e,children:t,right:n,title:r,backSub:i,class:a=``}){let o=Rn(e)?e:null;return e===`adventure`&&i===`ocean`&&(o=`ocean`),(e===`stories`||a===`story`)&&(o=`stories`),q(`div`,{class:`screen ${a}${o?` activity-theme theme-${o}`:``}`,children:[q(fn,{left:q(`button`,{class:`round-btn`,"aria-label":`Back`,onClick:()=>{G(`tap`),R(e,i)},children:q(`svg`,{viewBox:`0 0 48 48`,"aria-hidden":`true`,children:q(`path`,{d:`M30 8 L14 24 L30 40`,stroke:`#5A4333`,"stroke-width":`7`,fill:`none`,"stroke-linecap":`round`,"stroke-linejoin":`round`})})}),center:r,right:n}),t]})}var Vn=[`Great job!`,`You did it!`,`Super!`,`Well done!`,`Amazing!`];function Hn({onAgain:e,onDone:t,message:n,again:r={text:`🔁 Again`,aria:`Play again`}}){let[i]=N(()=>n??Vn[Math.floor(Math.random()*Vn.length)]),a=St().bedtimeMode;return P(()=>{G(`star`),U(`prompts/celebrate`,i)},[]),q(`div`,{class:`celebration`,role:`dialog`,"aria-label":i,children:[!a&&q(`div`,{class:`confetti`,"aria-hidden":`true`,children:Array.from({length:18},(e,t)=>q(`span`,{style:{left:`${t*37%100}%`,animationDelay:`${t%6*.15}s`},children:[`⭐`,`🎉`,`✨`,`🌟`][t%4]},t))}),q(tn,{pose:a?`happy`:`cheer`}),q(`p`,{class:`title`,children:i}),q(`div`,{class:`celebration-actions`,children:[q(`button`,{class:`big-btn`,"aria-label":r.aria,onClick:e,children:r.text}),q(`button`,{class:`big-btn secondary`,"aria-label":`Done`,onClick:t,children:`✅ Done`})]})]})}function Un(){let[e,t]=N([]);P(()=>Cn(e=>t(t=>[...t,e])),[]);let n=e[0]??null;return P(()=>{if(!n)return;G(`star`);let e=setTimeout(()=>void U(`prompts/badge-${n.id}`,`New badge! ${n.description}`),600),r=setTimeout(()=>t(e=>e.slice(1)),3500);return()=>{clearTimeout(e),clearTimeout(r)}},[n]),n?q(`div`,{class:`badge-toast`,role:`status`,children:[q(`span`,{class:`badge-emoji`,children:n.emoji}),q(`span`,{children:[q(`strong`,{children:`New badge!`}),q(`br`,{}),n.name]})]},n.id):null}function Wn(){let[e,t]=N(`none`);return{show:e=>{t(e),setTimeout(()=>t(`none`),e===`right`?900:700)},node:e===`none`?null:q(`div`,{class:`feedback ${e}`,"aria-live":`assertive`,children:e===`right`?`⭐`:`🤔`}),busy:e!==`none`}}function Gn({onStart:e}){return q(`main`,{class:`screen explorer-screen explorer-start`,children:q(`div`,{class:`explorer-shell`,children:q(`section`,{class:`explorer-hero`,children:[q(`img`,{class:`explorer-landscape`,src:K(`island`),alt:``}),q(`div`,{class:`explorer-hero-copy`,children:[q(`h1`,{children:`Little Explorer`}),q(`button`,{class:`explorer-cta`,"aria-label":`Play`,onClick:()=>{It(),G(`tap`),U(`prompts/play-welcome`,`Hi, explorer! Ready to play?`),e()},children:[`Play `,q(`span`,{"aria-hidden":`true`,children:`→`})]})]}),q(tn,{pose:`wave`})]})})})}var Kn={schemaVersion:1,worlds:[{id:`ocean`,title:{"id-ID":`Laut`}},{id:`jungle`,title:{"id-ID":`Hutan`}},{id:`mountain`,title:{"id-ID":`Pegunungan`}},{id:`desert`,title:{"id-ID":`Gurun`}},{id:`space`,title:{"id-ID":`Luar Angkasa`}},{id:`treehouse`,title:{"id-ID":`Rumah Cerita`}}],characters:[{id:`pippa`,name:`Pippa`,species:`dolphin`,status:`approved`,provenance:`Named in story-momo-and-pippa-the-dolphin.md`},{id:`mudge`,name:`Mudge`,species:`grey whale`,status:`approved`,provenance:`Named in story-momo-and-mudge-the-grey-whale.md`},{id:`tango`,name:`Tango`,species:`toucan`,status:`approved`,provenance:`Named in story-momo-and-tango-the-toucan.md`},{id:`yoyo`,name:`Yoyo`,species:`yak`,status:`approved`,provenance:`Named in story-momo-and-yoyo-the-yak.md`},{id:`humphrey`,name:`Humphrey`,species:`camel`,status:`approved`,provenance:`Named in story-momo-and-humphrey-the-camel.md`},{id:`baby_bibi`,name:`Baby Bibi`,species:`baby cousin`,status:`approved`,provenance:`Named in story-momo-and-baby-bibi.md`},{id:`bango`,name:`Bango`,species:`stork`,status:`approved`,provenance:`Named in story-momo-and-bango-the-stork.md`},{id:`bimo`,name:`Bimo`,species:`bus`,status:`approved`,provenance:`Named in story-momo-and-bimo-the-bus.md`},{id:`bobble`,name:`Bobble`,species:`snowman`,status:`approved`,provenance:`Named in story-momo-and-bobble-the-snowman.md`},{id:`bongo`,name:`Bongo`,species:`baby gorilla`,status:`approved`,provenance:`Named in story-momo-and-bongo-the-baby-gorilla.md`},{id:`brooklyn`,name:`Brooklyn`,species:`shark`,status:`approved`,provenance:`Named in story-momo-and-brooklyn-the-shark.md`},{id:`captain_crumb`,name:`Captain Crumb`,species:`ant`,status:`approved`,provenance:`Named in story-momo-and-captain-crumb-the-ant.md`},{id:`cari`,name:`Cari`,species:`squirrel`,status:`approved`,provenance:`Named in story-momo-and-cari-the-squirrel.md`},{id:`cato`,name:`Cato`,species:`caterpillar`,status:`approved`,provenance:`Named in story-momo-and-cato-the-caterpillar.md`},{id:`cika`,name:`Cika`,species:`gecko`,status:`approved`,provenance:`Named in story-momo-and-cika-the-gecko.md`},{id:`clack`,name:`Clack`,species:`deep-diving whale`,status:`approved`,provenance:`Named in story-momo-and-clack-the-sperm-whale.md`},{id:`dilly`,name:`Dilly`,species:`dragonfly`,status:`approved`,provenance:`Named in story-momo-and-dilly-the-dragonfly.md`},{id:`domi`,name:`Domi`,species:`sheep`,status:`approved`,provenance:`Named in story-momo-and-domi-the-sheep.md`},{id:`duyu`,name:`Duyu`,species:`sea cow`,status:`approved`,provenance:`Named in story-momo-and-duyu-the-sea-cow.md`},{id:`flipsy`,name:`Flipsy`,species:`bat`,status:`approved`,provenance:`Named in story-momo-and-flipsy-the-bat.md`},{id:`gogo`,name:`Gogo`,species:`gorilla`,status:`approved`,provenance:`Named in story-momo-and-gogo-the-gorilla.md`},{id:`gurgle`,name:`Gurgle`,species:`tummy`,status:`approved`,provenance:`Named in story-momo-and-gurgle-the-tummy.md`},{id:`hermie`,name:`Hermie`,species:`hermit crab`,status:`approved`,provenance:`Named in story-momo-and-hermie-the-hermit-crab.md`},{id:`hettie`,name:`Hettie`,species:`hyena`,status:`approved`,provenance:`Named in story-momo-and-hettie-the-hyena.md`},{id:`hikari`,name:`Hikari`,species:`bullet train`,status:`approved`,provenance:`Named in story-momo-and-hikari-the-bullet-train.md`},{id:`hoofie`,name:`Hoofie`,species:`horse`,status:`approved`,provenance:`Named in story-momo-and-hoofie-the-horse-at-bromo.md`},{id:`hooky`,name:`Hooky`,species:`reindeer`,status:`approved`,provenance:`Named in story-momo-and-hooky-the-reindeer-with-blue-eyes.md`},{id:`jacko`,name:`Jacko`,species:`pumpkin lantern`,status:`approved`,provenance:`Named in story-momo-and-jacko-the-pumpkin-lantern.md`},{id:`kabo`,name:`Kabo`,species:`buffalo`,status:`approved`,provenance:`Named in story-momo-and-kabo-the-buffalo.md`},{id:`kapi`,name:`Kapi`,species:`capybara`,status:`approved`,provenance:`Named in story-momo-and-kapi-the-capybara.md`},{id:`kemi`,name:`Kemi`,species:`chameleon`,status:`approved`,provenance:`Named in story-momo-and-kemi-the-chameleon.md`},{id:`kuna`,name:`Kuna`,species:`firefly`,status:`approved`,provenance:`Named in story-momo-and-kuna-the-firefly.md`},{id:`kuromi`,name:`Kuromi`,species:`bunny`,status:`approved`,provenance:`Named in story-momo-and-kuromi-the-bunny.md`},{id:`lebi`,name:`Lebi`,species:`honeybee`,status:`approved`,provenance:`Named in story-momo-and-lebi-the-honeybee.md`},{id:`luna`,name:`Luna`,species:`moon`,status:`approved`,provenance:`Named in story-momo-and-luna-the-moon.md`},{id:`mr_wobble`,name:`Mr. Wobble`,species:`seahorse`,status:`approved`,provenance:`Named in story-momo-and-mr-wobble-the-seahorse.md`},{id:`nappy`,name:`Nappy`,species:`koala`,status:`approved`,provenance:`Named in story-momo-and-nappy-the-koala.md`},{id:`okta`,name:`Okta`,species:`octopus`,status:`approved`,provenance:`Named in story-momo-and-okta-the-octopus.md`},{id:`ozi`,name:`Ozi`,species:`ostrich`,status:`approved`,provenance:`Named in story-momo-and-ozi-the-ostrich.md`},{id:`pickles`,name:`Pickles`,species:`cat`,status:`approved`,provenance:`Named in story-momo-and-pickles-the-cat.md`},{id:`pinkle`,name:`Pinkle`,species:`flamingo`,status:`approved`,provenance:`Named in story-momo-and-pinkle-the-flamingo.md`},{id:`professor_puff`,name:`Professor Puff`,species:`yeast`,status:`approved`,provenance:`Named in story-momo-and-professor-puff-the-yeast.md`},{id:`pudding`,name:`Pudding`,species:`jellyfish`,status:`approved`,provenance:`Named in story-momo-and-pudding-the-jellyfish.md`},{id:`pufi`,name:`Pufi`,species:`pufferfish`,status:`approved`,provenance:`Named in story-momo-and-pufi-the-pufferfish.md`},{id:`rama`,name:`Rama`,species:`peacock`,status:`approved`,provenance:`Named in story-momo-and-rama-the-peacock.md`},{id:`rena`,name:`Rena`,species:`reindeer`,status:`approved`,provenance:`Named in story-momo-and-rena-the-reindeer.md`},{id:`ringo`,name:`Ringo`,species:`lemur`,status:`approved`,provenance:`Named in story-momo-and-ringo-the-lemur.md`},{id:`rumble`,name:`Rumble`,species:`thunder`,status:`approved`,provenance:`Named in story-momo-and-rumble-the-thunder.md`},{id:`selo`,name:`Selo`,species:`seal`,status:`approved`,provenance:`Named in story-momo-and-selo-the-seal.md`},{id:`sigo`,name:`Sigo`,species:`wolf`,status:`approved`,provenance:`Named in story-momo-and-sigo-the-wolf.md`},{id:`sir_chomp`,name:`Sir Chomp`,species:`shark`,status:`approved`,provenance:`Named in story-momo-and-sir-chomp-the-shark.md`},{id:`snuffle`,name:`Snuffle`,species:`hedgehog`,status:`approved`,provenance:`Named in story-momo-and-snuffle-the-hedgehog.md`},{id:`spindle`,name:`Spindle`,species:`spider`,status:`approved`,provenance:`Named in story-momo-and-spindle-the-spider.md`},{id:`splashy`,name:`Splashy`,species:`sea otter`,status:`approved`,provenance:`Named in story-momo-and-splashy-the-sea-otter.md`},{id:`stretch`,name:`Stretch`,species:`giraffe`,status:`approved`,provenance:`Named in story-momo-and-stretch-the-giraffe.md`},{id:`suri`,name:`Suri`,species:`meerkat`,status:`approved`,provenance:`Named in story-momo-and-suri-the-meerkat.md`},{id:`barong`,name:`Barong`,species:`barong`,status:`approved`,provenance:`Named in story-momo-and-the-barong.md`},{id:`tomtom`,name:`Tomtom`,species:`tomato`,status:`approved`,provenance:`Named in story-momo-and-tomtom-the-tomato.md`},{id:`tori`,name:`Tori`,species:`triceratops`,status:`approved`,provenance:`Named in story-momo-and-tori-the-triceratops.md`},{id:`walu`,name:`Walu`,species:`walrus`,status:`approved`,provenance:`Named in story-momo-and-walu-the-walrus.md`},{id:`wiggy`,name:`Wiggy`,species:`worm`,status:`approved`,provenance:`Named in story-momo-and-wiggy-the-worm.md`},{id:`zoom`,name:`Zoom`,species:`swallow`,status:`approved`,provenance:`Named in story-momo-and-zoom-the-swallow.md`},{id:`awan`,name:`Awan`,species:`little cloud`,status:`approved`,provenance:`Named in story-momo-and-awan-the-cloud.md`},{id:`badu`,name:`Badu`,species:`rhino`,status:`approved`,provenance:`Named in story-momo-and-badu-the-rhino.md`},{id:`bao`,name:`Bao`,species:`panda`,status:`approved`,provenance:`Named in story-momo-and-bao-the-panda.md`},{id:`bebi`,name:`Bebi`,species:`duck`,status:`approved`,provenance:`Named in story-momo-and-bebi-the-duck.md`},{id:`beru`,name:`Beru`,species:`bear`,status:`approved`,provenance:`Named in story-momo-and-beru-the-bear.md`},{id:`bintra`,name:`Bintra`,species:`little star`,status:`approved`,provenance:`Named in story-momo-and-bintra-the-little-star.md`},{id:`bu_sami`,name:`Bu Sami`,species:`mother cow`,status:`approved`,provenance:`Named in story-momo-and-bu-sami-the-mother-cow.md`},{id:`buya`,name:`Buya`,species:`crocodile`,status:`approved`,provenance:`Named in story-momo-and-buya-the-crocodile.md`},{id:`cita`,name:`Cita`,species:`cheetah`,status:`approved`,provenance:`Named in story-momo-and-cita-the-cheetah.md`},{id:`dino`,name:`Dino`,species:`dinosaur`,status:`approved`,provenance:`Named in story-momo-and-dino-the-dinosaur.md`},{id:`fina`,name:`Fina`,species:`elf wizard`,status:`approved`,provenance:`Named in story-momo-and-fina-the-elf-wizard.md`},{id:`gaga`,name:`Gaga`,species:`elephant`,status:`approved`,provenance:`Named in story-momo-and-gaga-the-elephant.md`},{id:`garu`,name:`Garu`,species:`javan hawk-eagle`,status:`approved`,provenance:`Named in story-momo-and-garu-the-javan-hawk-eagle.md`},{id:`guguk`,name:`Guguk`,species:`dog`,status:`approved`,provenance:`Named in story-momo-and-guguk-the-dog.md`},{id:`hami`,name:`Hami`,species:`hamster`,status:`approved`,provenance:`Named in story-momo-and-hami-the-hamster.md`},{id:`hantu`,name:`Hantu`,species:`owl`,status:`approved`,provenance:`Named in story-momo-and-hantu-the-owl.md`},{id:`kaka`,name:`Kaka`,species:`cockatoo`,status:`approved`,provenance:`Named in story-momo-and-kaka-the-cockatoo.md`},{id:`kambi`,name:`Kambi`,species:`goat`,status:`approved`,provenance:`Named in story-momo-and-kambi-the-goat.md`},{id:`kangi`,name:`Kangi`,species:`kangaroo`,status:`approved`,provenance:`Named in story-momo-and-kangi-the-kangaroo.md`},{id:`keco`,name:`Keco`,species:`cockroach`,status:`approved`,provenance:`Named in story-momo-and-keco-the-cockroach.md`},{id:`keli`,name:`Keli`,species:`rabbit`,status:`approved`,provenance:`Named in story-momo-and-keli-the-rabbit.md`},{id:`koko`,name:`Koko`,species:`frog`,status:`approved`,provenance:`Named in story-momo-and-koko-the-frog.md`},{id:`komo`,name:`Komo`,species:`komodo dragon`,status:`approved`,provenance:`Named in story-momo-and-komo-the-komodo-dragon.md`},{id:`kungki`,name:`Kungki`,species:`sloth`,status:`approved`,provenance:`Named in story-momo-and-kungki-the-sloth.md`},{id:`kupi`,name:`Kupi`,species:`butterfly`,status:`approved`,provenance:`Named in story-momo-and-kupi-the-butterfly.md`},{id:`kura`,name:`Kura`,species:`old tortoise`,status:`approved`,provenance:`Named in story-momo-and-kura-the-old-tortoise.md`},{id:`moni`,name:`Moni`,species:`monkey`,status:`approved`,provenance:`Named in story-momo-and-moni-the-monkey.md`},{id:`pan`,name:`Pan`,species:`panda`,status:`approved`,provenance:`Named in story-momo-and-pan-the-panda.md`},{id:`pano`,name:`Pano`,species:`black panther`,status:`approved`,provenance:`Named in story-momo-and-pano-the-black-panther.md`},{id:`pelan`,name:`Pelan`,species:`snail`,status:`approved`,provenance:`Named in story-momo-and-pelan-the-snail.md`},{id:`pino`,name:`Pino`,species:`penguin`,status:`approved`,provenance:`Named in story-momo-and-pino-the-penguin.md`},{id:`rako`,name:`Rako`,species:`raccoon`,status:`approved`,provenance:`Named in story-momo-and-rako-the-raccoon.md`},{id:`rimau`,name:`Rimau`,species:`tiger`,status:`approved`,provenance:`Named in story-momo-and-rimau-the-tiger.md`},{id:`rusi`,name:`Rusi`,species:`deer`,status:`approved`,provenance:`Named in story-momo-and-rusi-the-deer.md`},{id:`singgo`,name:`Singgo`,species:`lion`,status:`approved`,provenance:`Named in story-momo-and-singgo-the-lion.md`},{id:`hiyu`,name:`Hiyu`,species:`whale shark`,status:`approved`,provenance:`Named in story-momo-and-the-whale-shark-family.md`},{id:`tiku`,name:`Tiku`,species:`little mouse`,status:`approved`,provenance:`Named in story-momo-and-tiku-the-little-mouse.md`},{id:`tutu`,name:`Tutu`,species:`sea turtle`,status:`approved`,provenance:`Named in story-momo-and-tutu-the-sea-turtle.md`},{id:`utan`,name:`Utan`,species:`orangutan`,status:`approved`,provenance:`Named in story-momo-and-utan-the-orangutan.md`}],stories:[{id:`ocean_dolphin`,title:{"id-ID":`Momo dan Lumba-Lumba`,"en-US":`Momo and Pippa the Dolphin`},worldId:`ocean`,friendIds:[`pippa`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-pippa-the-dolphin.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`At five o'clock in the morning, the sky was still dark. Momo sat in the back of a car, yawning, with a blanket around her shoulders.

"Where are we going?" she mumbled.

"To see dolphins," said Dad. "In Bali. They come out early, when the sea is calm."

Momo's eyes popped open. "Real dolphins? In the sea?"`}},{id:`p02`,text:{"en-US":`"Real ones," said Mom. "But we have to be quiet and patient. Dolphins are wild. They come if they feel like it."

The car stopped at a beach. A man with a kind, wrinkled face was waiting beside a small wooden boat with colourful sails.

"Welcome," he said. "I'm Pak Made. Please put on your life jackets, and we'll go."`}},{id:`p03`,text:{"en-US":`The boat rocked gently on the quiet water. Momo sat between Mom and Dad in her bright orange life jacket. The sky began to glow pink and gold over the sea.

Pak Made steered slowly. "Remember," he said, "we never chase the dolphins. We keep our distance, and we let them come to us."

"How do we know they're there?" asked Momo.`}},{id:`p04`,text:{"en-US":`"Watch for a splash," said Pak Made. "And listen."

Momo held her breath. All she could hear was the creak of the boat and the lapping of the waves.

Then she heard it.

Pffffff!

A soft puff, like someone blowing out a candle.

"There!" shouted Momo.`}},{id:`p05`,text:{"en-US":`A dark, curved back rose from the water, slid along the surface, and sank again. Then another. And another.

"Dolphins!" whispered Dad.

One of them swam right alongside the boat. It had a long, smiling snout and a little curved fin on its back. It poked its head up and looked straight at Momo.

"Good morning," said the dolphin, in a voice like a squeaky whistle. "I'm Pippa."`}},{id:`p06`,text:{"en-US":`Momo covered her mouth. "A talking dolphin!"

"Only for people who sit still and don't shout," said Pippa. "You're doing very well."

Momo sat very still. She hardly even breathed.`}},{id:`p07`,text:{"en-US":`"Pippa, are you a big fish?" she whispered.

"Ooh," said Pippa, wriggling. "Everyone asks that. No, I'm not a fish. I'm a mammal."

"A mammal? Like me?"

"Like you. I breathe air. I have warm blood. When I was a baby, I drank my mummy's milk."`}},{id:`p08`,text:{"en-US":`Momo's mouth fell open. She had been so sure that anything living in the sea was a fish. She had been wrong, and it was thrilling.

"But how can you breathe air underwater?"`}},{id:`p09`,text:{"en-US":`"I can't," said Pippa. "That's why I come up. See this little hole on top of my head? It's called a blowhole. I breathe through it. When I come up, I go pffff, and take a big breath of air. Then I dive again."

"That's the puffing noise!"

"That's it," said Pippa proudly.`}},{id:`p10`,text:{"en-US":`"How do you sleep?" asked Momo. "If you must come up for air, you can't sleep underwater, can you?"

"Aha!" said Pippa. "That's a good question. I do sleep. But I only let half of my brain sleep at a time."

"Half a brain?"`}},{id:`p11`,text:{"en-US":`"Half. The other half stays awake. That way, I can still swim up and breathe, and keep an eye out for danger. After a while, we swap. The sleepy half wakes up, and the awake half goes to sleep."

"That's clever!" said Momo. "So you're never fully asleep."

"Never. But I feel rested."

Momo yawned. It was still early, and she had only been awake for an hour.`}},{id:`p12`,text:{"en-US":`"I'm jealous. I wish I could sleep with half a brain," she said, rubbing her eyes.

Pippa laughed, a sound like a squeaky toy. "Then you'd miss out on breakfast."`}},{id:`p13`,text:{"en-US":`"Do dolphins have names?" asked Momo.

"We do," said Pippa. "Each of us has a special whistle that is just ours. It's like a name. My mum made it up for me when I was little. When my friends want to call me, they whistle my sound."

"What does yours sound like?"

Pippa whistled. Wheee-wit-wheeeet!

"That's lovely!"

"What's yours?" asked Pippa.`}},{id:`p14`,text:{"en-US":`Momo thought. She puckered her lips and made a little tune. Whooo-whit-wheeee!

"Perfect," said Pippa. "That's your dolphin name. I'll remember it."

Momo grinned all the way up to her ears.

Wheee-wit-wheeeet! came a call from across the water. Another dolphin leapt out of the sea in a big arc, then splashed back down.

"That's my cousin," said Pippa. "She says breakfast is ready. I must go!"

"Goodbye, Pippa!"

"Goodbye, Momo! Whooo-whit-wheeee!"

And with a flick of her tail, Pippa was gone.`}},{id:`p15`,text:{"en-US":`The boat turned back towards the beach. The sun was up now, round and golden over the water.

Momo sat in the front with Dad's arm around her. She whistled her new dolphin name softly.

"Dad," she said. "Dolphins are mammals, and they have names, and they sleep with half a brain."

"Is that so?" said Dad.

"It is. Pippa told me."`}},{id:`p16`,text:{"en-US":`On the beach, Pak Made had made a little breakfast of fried bananas and sweet tea. Momo sat on the sand with her legs stretched out, eating warm banana and watching the waves.

Somewhere out there, a dolphin was whistling a small tune, and for the first time in her life, Momo knew what to whistle back.`}},{id:`p17`,text:{"en-US":`Today I Learned

1. Dolphins are mammals, not fish. They breathe air through a blowhole on top of their heads, have warm blood, and feed their babies milk.

2. Dolphins sleep with half a brain. One half sleeps while the other half stays awake, so the dolphin can still come up to breathe.

3. Each dolphin has its own whistle. It works like a name, and dolphins whistle to call each other.`}}],activityIds:[`ocean_dolphin_q1`,`ocean_dolphin_q2`,`ocean_dolphin_q3`]},{id:`ocean_whale`,title:{"id-ID":`Momo dan Paus`,"en-US":`Momo and Mudge the Grey Whale`},worldId:`ocean`,friendIds:[`mudge`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-mudge-the-grey-whale.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`It was winter, and Momo was standing on top of a tall cliff by the sea, in a wind so strong that her scarf kept flapping in her face.

"Hold on to your hat!" laughed Grandpa.

"I am!" said Momo, with both hands on her woolly hat.`}},{id:`p02`,text:{"en-US":`They had come all the way to the cold, rocky coast of Oregon, far from home, to visit Grandpa and Grandma's friends. On the very first morning, Grandma had said, "Today we're going whale watching. And we won't even need a boat."`}},{id:`p03`,text:{"en-US":`At the edge of the cliff there was a wooden railing and a little sign that said Whale Watching Spot. Grandpa gave Momo a pair of binoculars on a strap.

"Hang them round your neck," he said. "We stay behind the railing, and we never lean over. Safety first."

"Safety first," said Momo.`}},{id:`p04`,text:{"en-US":`For a long time, nothing happened. The sea was grey and wrinkly, with white foam on the waves. Seagulls wheeled in the air. Momo's nose went pink. Grandma poured hot chocolate from a flask, and the steam smelled sweet.

"I don't see any whales," said Momo.

"Be patient," said Grandma. "Whales don't come when you call. They come when they're ready."`}},{id:`p05`,text:{"en-US":`Momo put the binoculars up to her eyes and slowly moved them across the waves. Then, far out, she saw a puff of mist shoot up into the air.

Pfffffshhh.

"There!" she cried. "A whale!"`}},{id:`p06`,text:{"en-US":`A great, dark back rose out of the water, slowly, like a hill that had decided to take a swim. Then it slid under again.

Momo held her breath. She watched, and watched, and the dark shape came closer to the cliff, closer and closer, until it was just below the rocks.`}},{id:`p07`,text:{"en-US":`A huge, round eye the size of a plum came out of the water and looked up at her.

"Good morning," said a deep, bubbly, rumbling voice. "I'm Mudge. Don't worry. I'm friendly."

Momo almost dropped the binoculars. "You can talk!"

"Only to people who whisper," said Mudge. "It's polite. Whales don't like shouting."

"Sorry," whispered Momo. "I'm Momo. Are you a grey whale?"`}},{id:`p08`,text:{"en-US":`"Grey, with a bit of white and orange," said Mudge. "I'm about as long as a bus."

Momo looked at the long, patchy back. It was grey, but covered in pale patches, like a rock covered in little shells.`}},{id:`p09`,text:{"en-US":`"Mudge, what do you eat? Big fish?" asked Momo, in her softest whisper. "Whales are so big. You must eat enormous things."

"Ha!" said Mudge, and a few bubbles came up. "Not at all. Do you want to know what I eat?"

"Yes, please."

"Tiny creatures. Little shrimp-like things, no bigger than a grain of rice. They live in the mud at the bottom of the sea."`}},{id:`p10`,text:{"en-US":`Momo's mouth fell open. She had been so sure that a big whale would eat big fish. She had been wrong, and it made her smile.

"But how do you catch them? They're so small."`}},{id:`p11`,text:{"en-US":`"I go to the bottom," said Mudge. "I turn on my side and scoop up a big mouthful of mud and water. Then I push the water out through the sides of my mouth. I have long, stiff, bristly plates that act like a strainer. The mud goes out. The tiny creatures stay in. And I swallow them."

"Like a spoon and a sieve!"`}},{id:`p12`,text:{"en-US":`"Exactly. And here's a secret. Most grey whales prefer to roll over on one particular side, just like most people prefer one hand. Mine is the right side."

"You're right-handed!"

"Right-sided," said Mudge, with great dignity.`}},{id:`p13`,text:{"en-US":`"Mudge, why are you here? Is this your home?"

"Not exactly," said Mudge. "This is a stopover. I'm on a very long trip."

"How long?"`}},{id:`p14`,text:{"en-US":`"Right now, I'm swimming from the cold seas of the far north, where I spent the summer eating, all the way down to the warm lagoons of Mexico. That's where my friends and I have our babies. Then, in spring, we swim all the way back."

"All the way back?"`}},{id:`p15`,text:{"en-US":`"All the way back. It's about sixteen thousand kilometres there and back, sometimes even more. It's the longest trip of any mammal on Earth."

Momo tried to imagine it. The farthest she had ever travelled was on an aeroplane. Mudge was doing it with only his tail.

"That's an extremely long swim," she whispered.

"I'm in no hurry," said Mudge. "I swim day and night. I only stop to snack."`}},{id:`p16`,text:{"en-US":`Momo noticed the pale patches again, all over his skin.

"What are those white bits? Do they hurt?"

"They don't hurt," said Mudge. "Some are scars. But most are barnacles, tiny shelled creatures that glue themselves onto my skin. Some are little whale lice, too. Not the same as the lice on a person. They're just small travellers who hitch a ride."`}},{id:`p17`,text:{"en-US":`"Ew!" said Momo. Then, because Mudge looked a little hurt: "But kind of cool, too."

"Every whale has a different pattern," said Mudge. "Scientists use the patches to tell us apart. Like a name tag, made of barnacles."`}},{id:`p18`,text:{"en-US":`A big wave crashed against the rocks, and Mudge blinked slowly.

"I must be going. My friends are waiting down the coast, and I don't want to fall behind. It's nearly lunchtime."

"Goodbye, Mudge. Have a safe trip."

"Thank you, little Momo. Look for me in spring. I'll be the one going north."`}},{id:`p19`,text:{"en-US":`He slid back beneath the waves. A great grey tail rose out of the water, dripped silver, and slowly disappeared.

Momo stayed still, watching the place where he had been.

"Grandpa," she said, very quietly. "I think I saw a whale."

"You did," said Grandpa. "I saw it too."

"He eats tiny things from the mud. And he's swimming all the way to Mexico."`}},{id:`p20`,text:{"en-US":`"Is that so?" said Grandma. "Well, then. I think he has earned his lunch. And so have we."

Momo took her hat in both hands, held on tight against the wind, and walked back to the car, still whispering.

"Safe trip, Mudge."`}},{id:`p21`,text:{"en-US":`Today I Learned

1. Grey whales eat tiny creatures from the sea floor. They scoop up mud and water, then push the water out through bristly plates in their mouths and swallow the tiny animals left behind.

2. Grey whales make the longest trip of any mammal. They swim about sixteen thousand kilometres there and back each year, between cold feeding seas and warm lagoons where they have their babies.

3. A grey whale's pale patches are mostly barnacles and scars. Each whale has its own pattern, so scientists can tell whales apart.`}},{id:`p22`,text:{"en-US":`Safety note: when watching whales from a cliff, stay behind the railing, hold on to your hat, and never lean over the edge. At sea, boats keep a safe distance and never chase whales.`}}],activityIds:[`ocean_whale_q1`,`ocean_whale_q2`,`ocean_whale_q3`]},{id:`jungle_toucan`,title:{"id-ID":`Momo dan Burung Tukan`,"en-US":`Momo and Tango the Toucan`},worldId:`jungle`,friendIds:[`tango`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-tango-the-toucan.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Early in the morning, a soft white mist floated between the trees.

Momo stood at the beginning of a long hanging bridge, high above the rainforest in Costa Rica. Below her, a green sea of treetops stretched as far as she could see. Somewhere deep in the leaves, birds were calling, hoo-hoo, tweet, kraaak, and drops of dew fell from the branches like tiny glass beads.`}},{id:`p02`,text:{"en-US":`"It's so high," whispered Momo.

"It is," said Mom. "But the bridge is strong. Hold the rope with one hand and my hand with the other."

"And look where you put your feet," said Dad. "We stay on the path, and we never lean over the side."

"Rope, hand, feet," said Momo, nodding.

Slowly, step by step, the three of them walked out onto the bridge. It swayed gently, like a hammock.`}},{id:`p03`,text:{"en-US":`Halfway across, Momo stopped.

On a branch right beside the bridge sat a bird with glossy black feathers, a bright yellow bib, and the biggest beak she had ever seen. It was orange and yellow and red, with a black tip, and it looked almost too big for the bird's face.

"Mom! Dad! Look!"

"A toucan!" whispered Dad.`}},{id:`p04`,text:{"en-US":`The toucan turned its head and looked at Momo with a pale blue eye ringed in bright skin.

"Good morning," said the toucan, in a croaky, cheerful voice. "I'm Tango. Have you got any fruit?"

Momo gasped. "You can talk!"

"Only to people on bridges," said Tango. "It's the best place to meet new friends. Fruit?"`}},{id:`p05`,text:{"en-US":`"I'm sorry, I don't have any," said Momo. "And I'm not allowed to feed wild animals."

"Very sensible," said Tango. "I only eat fruit that I find myself."`}},{id:`p06`,text:{"en-US":`Momo couldn't stop looking at his beak.

"Tango, your beak is enormous," she said. "It must be so heavy. How do you hold your head up?"

"Everybody asks me that," said Tango, with a sigh. "They think my beak is a big, heavy lump. But look."`}},{id:`p07`,text:{"en-US":`He picked up a little berry from the branch and tossed it in the air. Flip. He caught it in his beak, and gulped it down.

"If it were heavy, I couldn't do that," he said. "Do you know what's inside my beak?"

"Bone?" guessed Momo.`}},{id:`p08`,text:{"en-US":`"Nope. It's almost hollow, with a spongy, honeycomb inside, like a very light foam. The outside is a thin, strong shell, a bit like your fingernails. So my beak is big, but it weighs hardly anything."

Momo had been so sure it was heavy. She had been wrong, and she loved it.

"So it's like a big, light balloon on your face!" she said.

"A beautiful balloon," said Tango proudly.`}},{id:`p09`,text:{"en-US":`A ray of sunshine broke through the mist. It lit up Tango's beak, and it glowed like a bright orange lantern.

"It's pretty," said Momo. "But what is it for?"

"Lots of things!" said Tango. "I use it to reach fruit on thin branches, where bigger birds can't go. I use it to peel fruit. And here's a secret."

He leaned in close.

"It helps me stay cool."`}},{id:`p10`,text:{"en-US":`"A beak that cools you? How?"

"It's full of tiny blood vessels," said Tango. "When I get too hot, my body sends warm blood to my beak. The air cools it down, and I feel cooler. It works like a radiator, but in reverse."

"Like a fan!"

"Something like that. And if I get cold, I can send less blood there, and keep my warmth."`}},{id:`p11`,text:{"en-US":`Momo fanned her face with her hand. It was already warm and damp in the rainforest, even in the morning.

"I wish I had a beak," she said.

"You'd look very handsome," said Tango.`}},{id:`p12`,text:{"en-US":`Far down the forest, a monkey shrieked. Tango tilted his head.

"I should go," he said. "I have a nest in a hole in an old tree, and my family is waiting for breakfast."

"Where do you sleep?"`}},{id:`p13`,text:{"en-US":`"In the nest hole," said Tango. "And I do something very funny when I sleep. I tuck my beak into my back feathers, and fold my tail up over my head. I look like a fluffy ball with a tail on top."

"A ball!" said Momo, giggling. "I'd like to see that."

"You can't. I'm only a ball at night. Good morning, Momo."

"Good morning, Tango!"`}},{id:`p14`,text:{"en-US":`With a flap of wide, rounded wings, he swooped away into the mist. His beak gleamed orange for one last moment before it vanished among the leaves.`}},{id:`p15`,text:{"en-US":`At the other end of the bridge, there was a small wooden cabin with a veranda. The cook had put out a long table with fresh pineapple, mango and bananas, and warm bread with butter.

Momo sat down and chose a piece of juicy pineapple. She took a bite, tossed the next piece in the air, and tried to catch it with her mouth.

It landed on her nose.`}},{id:`p16`,text:{"en-US":`"Momo!" said Mom, laughing.

"I'm practising," said Momo. "For when my beak grows."

Dad passed her a napkin. "What did the toucan teach you today?"

"That a toucan's beak is big, but light inside like foam," said Momo. "That it works like a radiator. And that toucans sleep like a ball with a tail on top."

"I knew none of that," said Dad.

"Me neither," said Mom.`}},{id:`p17`,text:{"en-US":`Momo smiled and ate another piece of pineapple, this time without throwing it. Out in the trees, a soft, croaky call echoed through the mist, and she was sure it said, Good morning.`}},{id:`p18`,text:{"en-US":`Today I Learned

1. A toucan's big beak is very light. Inside it is like a honeycomb of foam, covered by a thin, strong shell, so it weighs hardly anything.

2. A toucan's beak helps it stay cool. It is full of tiny blood vessels, and when the toucan is hot, warm blood flows to the beak and the air cools it down.

3. A toucan sleeps curled up like a ball. It tucks its beak into its back feathers and folds its tail up over its head.`}},{id:`p19`,text:{"en-US":`Safety note: on a hanging bridge, hold the rope, stay with a grown-up, watch where you step, and never lean over the side. We never feed wild animals.`}}],activityIds:[`jungle_toucan_q1`,`jungle_toucan_q2`,`jungle_toucan_q3`]},{id:`mountain_yak`,title:{"id-ID":`Momo di Pegunungan`,"en-US":`Momo and Yoyo the Yak`},worldId:`mountain`,friendIds:[`yoyo`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-yoyo-the-yak.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo had never been so high up in her whole life.

She was in Nepal, in a tiny mountain village, with Dad and a friendly guide named Pasang. Behind the village, huge white mountains stood against the sky, so tall that Momo had to tip her head all the way back to see the tops.

"Is that where the sky begins?" she asked.`}},{id:`p02`,text:{"en-US":`"Almost," said Pasang, smiling. "The air is thin up here. So we walk slowly and take lots of rests. The mountain is not in a hurry."

Momo took a big breath. The air was cold and sharp and clean, like a mouthful of ice water. Her cheeks tingled. She wore a woolly hat with ear flaps, mittens on a string, and boots that crunched on the stones.

"Slowly," she said to herself. "Like a snail."`}},{id:`p03`,text:{"en-US":`They set off along a narrow path with a steep hill on one side and a long drop on the other. Momo held Dad's hand tightly. She walked on the hill side, close to the rocks, just as Pasang had shown her.

Then she heard a sound.

Clonk, clonk, clonk. A bell.`}},{id:`p04`,text:{"en-US":`Round the bend came a line of big, hairy animals, carrying bags on their backs. They had long, shaggy coats that swept almost to the ground, and curved horns, and big, dark, kind eyes.

"Dad," whispered Momo. "Those are the biggest, hairiest cows I've ever seen!"

"Those are yaks," said Dad. "Stand still, sweetheart. Let them pass."`}},{id:`p05`,text:{"en-US":`Pasang put a hand on Momo's shoulder. "Rule of the mountain. When yaks come, we stand on the hill side, against the rock, and wait. Never on the edge. Yaks have right of way."

Momo pressed herself against the rock and held her breath. The yaks plodded past her, one by one, so close she could smell their warm, woolly fur.

The very last yak stopped. He looked down at her through a curtain of shaggy hair.`}},{id:`p06`,text:{"en-US":`"Hello, little one," he said, in a deep, rumbling voice. "I'm Yoyo."

Momo's mouth fell open. "You can talk!"

"Only at high altitude," said Yoyo. "Up here, there's very little air. I save it for the important things. Like chatting."

"I'm Momo. I thought yaks went moo."

"Moo?" Yoyo sounded offended. "Certainly not. Listen."

He took a deep breath. Hrrunk. Hrrunk.

Momo giggled. "That sounds like a pig!"`}},{id:`p07`,text:{"en-US":`"It's a grunt," said Yoyo proudly. "That's what yaks do. We grunt. In fact, our scientific name means 'grunting ox'. I'm very official."

Momo had been so sure that a big hairy cow would moo. She had been wrong, and she loved the surprise.

"Hrrunk," she tried.

"Excellent," said Yoyo. "You'd make a lovely yak."`}},{id:`p08`,text:{"en-US":`Momo looked at Yoyo's thick coat. It hung down in long shaggy waves, and under the long hair there was a layer of soft, thick, fluffy fur.

"Aren't you hot in all that?"`}},{id:`p09`,text:{"en-US":`"Hot?" said Yoyo. "Never. I live very high up, where it's freezing. My long hair keeps off the wind and snow, and my thick, soft fur underneath keeps in the warmth. It's like wearing a coat and a blanket at once."

Momo looked at her own puffy jacket. "I have two jackets."`}},{id:`p10`,text:{"en-US":`"Then you're halfway to being a yak," said Yoyo. "But in summer, I find it too warm down in the valley. I like the mountains cold."

"Do you ever get out of breath?"`}},{id:`p11`,text:{"en-US":`"Not as much as people. My body is built for thin air. I have very big lungs, and my blood is good at grabbing the little air there is. That's how I can carry heavy bags up a very high mountain, without stopping every five minutes."

"I stop every five minutes," said Momo.

"You're a beginner," said Yoyo kindly. "It's your first mountain. Nobody climbs it in a day."`}},{id:`p12`,text:{"en-US":`Pasang whistled from further up the path. "Come along! The tea house is just ahead."

"Goodbye, Yoyo!"

"Goodbye, Momo. Go slowly. Rest often. And remember..."

He took another deep breath. "Hrrunk."

Momo grunted back. Dad burst out laughing.`}},{id:`p13`,text:{"en-US":`At the tea house, a woman in a bright striped apron gave them hot, sweet milk tea and a bowl of warm noodle soup. Momo held her cup with both hands and let the steam tickle her nose.`}},{id:`p14`,text:{"en-US":`Through the window, she could see the yaks standing in a row outside, with their bags taken off, munching the grass. Yoyo was easy to spot. He had the longest hair, and he was the one who looked up at the window and gave a very small nod.

"Dad," said Momo, slurping her noodles. "Yaks grunt. They have two coats. And big lungs."`}},{id:`p15`,text:{"en-US":`"I learned all of that from you," said Dad.

"And you stand on the hill side when they come."

"That, too," said Dad.

Momo smiled, with her cheeks pink from the wind and the soup. High above the village, the great white mountains glowed gold in the afternoon sun, and not one of them was in a hurry.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. A yak grunts instead of mooing. Its scientific name means "grunting ox".

2. A yak has two layers of fur. The long, shaggy outer hair keeps off the wind and snow, and the soft, thick fur underneath keeps in the warmth.

3. Yaks are built for thin mountain air. They have big lungs and blood that is good at taking in oxygen, so they can carry heavy loads high up in the mountains.`}},{id:`p17`,text:{"en-US":`Mountain safety: when animals pass on a narrow path, stand on the hill side, away from the edge, stay still and let them go by. Never walk behind or touch a yak.`}}],activityIds:[`mountain_yak_q1`,`mountain_yak_q2`,`mountain_yak_q3`]},{id:`desert_camel`,title:{"id-ID":`Momo di Gurun`,"en-US":`Momo and Humphrey the Camel`},worldId:`desert`,friendIds:[`humphrey`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-humphrey-the-camel.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`In the late afternoon, the desert turned the colour of warm honey.

Momo stood at the edge of a huge, quiet sea of sand in Morocco. Big golden dunes rolled away in every direction, one after another, like waves that had stopped in the middle of moving.

"It's so big," she whispered.

"It certainly is," said Dad. "Come on. Your ride is waiting."`}},{id:`p02`,text:{"en-US":`Momo turned around. Beside a guide named Youssef, who wore a long blue scarf wrapped around his head, stood a line of tall, knobbly animals. They had long necks, long legs, and one big hump each on their backs.

"Camels!" said Momo, jumping up and down.`}},{id:`p03`,text:{"en-US":`"Remember the rules," said Mom, tucking Momo's hat down. "We wait for Youssef to help us up. We hold on tight with both hands. And we never walk behind a camel, or touch it without asking."

"Never behind, always ask," said Momo.`}},{id:`p04`,text:{"en-US":`Youssef smiled and led a camel with a creamy-brown coat over to her. It folded its legs, one at a time, and knelt down in the sand with a long, rumbling sigh. Momo climbed into the saddle with Dad right behind her.

"Hold on," said Youssef. The camel stood up, back legs first, then front, and Momo found herself swaying, high up in the air.

"Whoa!" she squealed.`}},{id:`p05`,text:{"en-US":`The camel turned its long neck and looked back at her. It had a very long face, a split upper lip, and very, very long eyelashes.`}},{id:`p06`,text:{"en-US":`"Good afternoon," it said, in a slow, creaky voice. "I'm Humphrey. And I'd be grateful if you didn't pull my hump."

Momo gasped and let go of the saddle. "You can talk!"

"Only at sunset," said Humphrey. "In the desert, everything goes quiet at sunset. It's the best time for chatting."

"Humphrey, I'm Momo. I'm not pulling your hump. I'm holding on tight."

"Very sensible," said Humphrey. "Shall we walk?"

He set off across the sand, with a soft, rolling walk, swish, swish, swish. The saddle rocked like a boat.`}},{id:`p07`,text:{"en-US":`"Humphrey," said Momo, after a while, "what's inside your hump?"

"What do you think?"

"Water," said Momo at once. "So you can drink it when there isn't any. Everybody knows that."

"Ha!" said Humphrey. "Everybody thinks that. But you're wrong."

"Wrong?"

"Not water. Fat."

Momo blinked. "Your hump is made of fat?"`}},{id:`p08`,text:{"en-US":`"A big lump of it," said Humphrey proudly. "When there's no food, I can use the fat for energy. That's why I can walk for days without eating a thing. When I've had a long journey, my hump gets smaller and floppy. After a few good meals, it plumps up again."`}},{id:`p09`,text:{"en-US":`Momo had been so sure it was water. She had been wrong, and it made her feel clever to learn the truth.

"So what do you do for water?"

"I drink a lot, all at once," said Humphrey. "A very thirsty camel can drink nearly a bathtub full in just a few minutes. Then I can go a long time without."

"A bathtub!" said Momo. "That's more than I drink."

"I should hope so," said Humphrey.`}},{id:`p10`,text:{"en-US":`A puff of wind blew across the dune. It lifted a curtain of sand, and Momo squeezed her eyes shut and turned her face into Dad's jacket.

"Oh, that's just sand," said Humphrey. "It doesn't bother me."

Momo peeked out. "How come?"

"Look at my eyelashes."

Momo looked. They were enormous, thick and long, like little black brushes.`}},{id:`p11`,text:{"en-US":`"They keep sand out of my eyes," said Humphrey. "And if the wind gets really strong, I can close my nostrils. Squeeze, like this."

He wrinkled his nose, and Momo watched the nostrils shut.

"That's the best trick I've ever seen," she said.

"There's one more," said Humphrey. "Look down."`}},{id:`p12`,text:{"en-US":`Momo peeked over the side. At the bottom of each of the camel's long legs was a big, wide, flat, round foot, with a soft, thick pad underneath.

"That's why I don't sink," said Humphrey. "My feet spread out on the sand, like snowshoes. And the thick pads keep my feet safe from hot ground. A camel can walk where lots of animals can't."`}},{id:`p13`,text:{"en-US":`The sun slipped lower. The sky turned from gold to orange, and then to pink. The dunes glowed.

Youssef stopped the camels near a little camp of striped tents. A fire was crackling, and the smell of warm bread and spicy vegetables drifted over the sand.

"Time to get down," said Humphrey. "Hold on tight."`}},{id:`p14`,text:{"en-US":`He knelt, one leg after another, with another long, rumbling sigh. Momo slid off carefully, with Dad's hand on her back.

"Thank you, Humphrey. That was the best ride ever."

"My pleasure," said Humphrey. "Remember, little Momo. A hump is fat. Eyelashes are for sand. And big feet are for big adventures."

"I'll remember."

She patted his neck, very gently, after asking first. His fur was warm and a bit scratchy.`}},{id:`p15`,text:{"en-US":`At the camp, Momo sat on a soft rug with a bowl of warm bread and vegetable stew. The sky turned deep purple, and the first star came out, small and bright above the dunes.

Momo ate slowly. Across the sand, the camels lay in a row, with their legs folded under them and their long necks curved.

"Mom," she said, "do you know what's in a camel's hump?"

"Water?" said Mom.

Momo grinned. "Everybody thinks that."`}},{id:`p16`,text:{"en-US":`Today I Learned

1. A camel's hump is made of fat, not water. The camel uses the fat for energy when there is no food. The hump gets smaller when the camel is hungry, and plumps up again after eating.

2. Camels have special tricks for sand. Their long, thick eyelashes keep sand out of their eyes, and they can close their nostrils when the wind blows.

3. Camels have wide, padded feet. The feet spread out on the sand so the camel doesn't sink, and the thick pads protect against hot ground.`}},{id:`p17`,text:{"en-US":`Safety note: on a camel ride, wait for the guide, hold on with both hands, never walk behind a camel, and always ask before touching.`}}],activityIds:[`desert_camel_q1`,`desert_camel_q2`,`desert_camel_q3`]},{id:`treehouse_baby_bibi`,title:{"en-US":`Momo and Baby Bibi`},worldId:`treehouse`,friendIds:[`baby_bibi`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-baby-bibi.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Sunday afternoon, the doorbell rang. Ding-dong!

"They're here!" said Mom.

Aunt Rina walked in carrying something small and wrapped in a soft yellow blanket. Out of the top of the blanket peeked a tiny face with a tuft of black hair.

"Momo," said Aunt Rina, "this is your baby cousin, Bibi. She is only two months old."`}},{id:`p02`,text:{"en-US":`Momo came closer. Bibi had a round face, little fists, and eyes that looked in two slightly different directions.

"She's so small," whispered Momo. "Can she play?"

"Not yet," said Aunt Rina. "But she can do lots of other things."

Momo thought Bibi sounded a bit boring. A baby that couldn't play? She wasn't sure what they were going to do all afternoon.`}},{id:`p03`,text:{"en-US":`Aunt Rina sat on the sofa, and Mom gave Momo a cushion to sit on beside her.

"Would you like to say hello?"

Momo leaned in close and waved. "Hi, Bibi. I'm Momo."

Bibi blinked. She didn't wave back.

Momo moved her hand to the left. Bibi didn't look. Momo held her hand up high. Bibi still didn't look.

"She doesn't like me," said Momo, a little sadly.`}},{id:`p04`,text:{"en-US":`"Try this," said Aunt Rina. "Move your face closer. About as far as my hand to my face."

Momo leaned in until her nose was close to Bibi's. Bibi's eyes opened wide, and she stared right at Momo.

"Oh!" said Momo. "She sees me!"`}},{id:`p05`,text:{"en-US":`"Newborn babies can only see things clearly when they are very close," said Aunt Rina. "Everything farther away is a blur. And the thing they like to look at most is a face."

Momo wiggled her eyebrows. Bibi stared at her, very seriously, and then her mouth twitched.

"She's smiling!" squealed Momo.

"Maybe," said Aunt Rina with a smile. "Her smiles are just starting."`}},{id:`p06`,text:{"en-US":`Everything was lovely for ten minutes. Then Bibi's face scrunched up.

Waaaaaah!

Momo jumped back. "What did I do?"

"Nothing," said Aunt Rina, standing up and swaying Bibi gently. "She's just telling us something."

"But she's crying!"`}},{id:`p07`,text:{"en-US":`"Crying is how babies talk," said Aunt Rina. "She can't say words yet, so she cries. It might mean 'I'm hungry', or 'I'm sleepy', or 'I need a clean diaper', or 'I want a cuddle.'"

Momo thought about it. She had been so sure that Bibi was upset with her. She had been wrong.

"What is she saying now?"`}},{id:`p08`,text:{"en-US":`"Let's find out," said Aunt Rina. She checked Bibi's diaper. It was fine. She rocked her. Bibi cried harder.

"I think she's hungry," said Aunt Rina. "Momo, can you pass me the bottle in my bag?"

Momo found it. Aunt Rina fed Bibi, and the crying stopped. Bibi gave a happy little sigh.

"She said 'hungry'," whispered Momo. "And now she's quiet."

"Good listening," said Aunt Rina.`}},{id:`p09`,text:{"en-US":`When Bibi finished, she was sleepy. Aunt Rina laid her on a blanket on the floor.

Momo lay down beside her. Their faces were side by side.

Something furry brushed Momo's arm. It was Pickles, the family cat, who sat down on the other side and began to purr.

"She's tiny," said Pickles softly, so that only Momo could hear.

Momo gasped, then whispered back, "Pickles! You're talking!"`}},{id:`p10`,text:{"en-US":`"Only when the house is quiet," said Pickles. "Cat rules."

Momo looked at Bibi's little hand. "Pickles, why are babies so small and wobbly?"`}},{id:`p11`,text:{"en-US":`"Ah," said Pickles. "They are small, but they have more bones than you and your mum. A newborn has around three hundred bones. Lots of them are soft and bendy, and as babies grow, some of the bones join together. A grown-up ends up with two hundred and six."

"Three hundred!" said Momo. "Do I have that many too?"`}},{id:`p12`,text:{"en-US":`"A few less than Bibi, and yours are still joining up as you grow," said Pickles. "That's why Bibi is so bendy. She can put her toes in her mouth."

Momo looked at Bibi's toes. They were tiny, like little peas.

"I used to be that small, didn't I?"

"You were," said Pickles. "And you cried, too. Everyone does."

Momo smiled. She had never thought about that.`}},{id:`p13`,text:{"en-US":`Bibi stirred in her sleep. Her little hand opened and closed, and then it wrapped around Momo's finger.

Momo froze. She didn't want to wake her.

"Look," she whispered. "She's holding my finger!"

"She likes you," said Pickles.

"Even though I can't play with her?"

"You're already playing," said Pickles. "You're keeping her company."`}},{id:`p14`,text:{"en-US":`Momo lay still with her finger in Bibi's tiny hand. Bibi's breathing was soft and slow. Pickles purred. The afternoon light was warm on the floor.

Soon, Momo felt her own eyes closing. Aunt Rina smiled at Mom and put a light blanket over both girls.

And so two cousins, one very small and one a bit bigger, fell asleep side by side, while the cat kept watch.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Newborn babies see best when things are close. Faces are what they like to look at most. Things far away look blurry to them at first.

2. Crying is how babies talk. A baby cries to say "I'm hungry," "I'm sleepy," "I need a clean diaper," or "I want a cuddle." Listening helps us find out which one.

3. Babies have more bones than grown-ups. A newborn has around 300 soft, bendy bones. As the baby grows, some join together, so a grown-up has 206.`}}],activityIds:[`treehouse_baby_bibi_q1`,`treehouse_baby_bibi_q2`,`treehouse_baby_bibi_q3`]},{id:`jungle_bango`,title:{"en-US":`Momo and Bango the Stork`},worldId:`jungle`,friendIds:[`bango`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-bango-the-stork.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Dad took Momo for a walk on a long wooden path that went right over the water, through a forest of mangrove trees.

The trees stood on tall twisty roots, like legs. Little crabs ran up and down them. The water underneath was shallow and brown and still.

"Walk in the middle," said Dad. "And don't lean over the rail."`}},{id:`p02`,text:{"en-US":`Momo walked in the middle. Clop, clop, clop on the wooden boards.

Then, around a corner, she stopped.

In the shallow water stood a very tall white bird. Long neck, long beak, and very long legs.

Well — one very long leg.

Momo gasped and grabbed Dad's hand. "Dad! That bird only has ONE LEG! Something bit it off!"

"Look again," said Dad. "Look underneath."

Momo looked hard.`}},{id:`p03`,text:{"en-US":`The bird shifted a little, and the feathers on its belly moved. And there, tucked up tight against its body, folded neatly, was the other leg.

"Oh," said Momo. "It's hiding a leg."

"I'm not hiding it," said the bird. "I'm keeping it warm. My name is Bango."

"Warm?" said Momo. "But it's hot today."`}},{id:`p04`,text:{"en-US":`"The water is cool," said Bango. "And my legs have no feathers. Heat escapes out of them. If I stand on one leg and tuck the other one into my feathers, I only lose half as much. Like putting one hand in your pocket."

Momo thought about that. Then she let go of Dad's hand, lifted one foot, and tried to stand on the other.`}},{id:`p05`,text:{"en-US":`She wobbled. She wobbled more. She grabbed the rail.

"How do you not fall over?"

"Practice," said Bango. "And I can sleep like this."

"You SLEEP on one leg?"

"Every night," said Bango, completely still. "I have never fallen in yet."`}},{id:`p06`,text:{"en-US":`Momo sat on the boards to watch him. She wanted to hear him sing.

She waited. And waited.

Bango said nothing more. He just stood.

"Dad, when will he make his bird noise?"

Just then, another tall white bird flew in and landed nearby. Bango turned his head toward it, lifted his long beak high, and—

Tok-tok-tok-tok-tok-tok-tok!

A loud rattling, like somebody knocking very fast on a wooden door.`}},{id:`p07`,text:{"en-US":`Momo spun around and looked behind her. "Who's hammering?"

"Nobody," laughed Dad. "That's the stork."

Bango lowered his beak. "That was me."

"But that's not a bird sound!" said Momo. "Birds go tweet. Or chirp. Or caw."`}},{id:`p08`,text:{"en-US":`"I don't have much of a voice," said Bango. "Hardly any. So instead of singing, I clatter the two halves of my beak together. That is how we say hello. And how we say this is my place."

"So your beak is your voice," said Momo.

"My beak is my voice," said Bango, and did it again. Tok-tok-tok-tok.

The other stork clattered back.

Momo clapped her own hands together fast. Clap-clap-clap-clap.

Bango tilted his head. "Not bad."`}},{id:`p09`,text:{"en-US":`Further along the path, Dad pointed up into a tall tree.

At the very top was an enormous nest. It was huge — wider than a car wheel and deep, made of hundreds of sticks woven together.

"Whose house is that?"`}},{id:`p10`,text:{"en-US":`"A stork's," said Dad. "And here's the amazing thing. Some storks fly very far away for part of the year. Across seas. Across countries. And then they fly all the way back — to the very same nest."

"The same one?" said Momo.`}},{id:`p11`,text:{"en-US":`"The same one," said Bango, who had followed them along the water. "And every year we come back, we add more sticks. So the nest gets bigger and bigger. Some are older than your grandpa."

Momo looked up at the huge pile of sticks.

"It's like adding a new room to your house every year," she said.

"Exactly like that," said Bango.`}},{id:`p12`,text:{"en-US":`At home that night, Momo brushed her teeth standing on one leg.

She wobbled. She held the sink. She switched legs. She wobbled more.

"What are you doing?" asked Mom from the door.

"Being a stork," said Momo through foam. "It's much harder than it looks."

Then she climbed into bed, and before she pulled up the blanket, she tucked one foot up behind her other knee, close and warm.`}},{id:`p13`,text:{"en-US":`"Mom," she said, "I'm keeping this one warm."

"Good idea," said Mom, and pulled the blanket over both.

Momo closed her eyes. She thought about a tall white bird standing still in the cool water, one leg tucked up in its feathers, asleep and not falling over.

Tok-tok-tok, she whispered to herself.

And fell asleep.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Storks stand on one leg to stay warm. Their legs have no feathers, so tucking one leg up into their body means they lose less heat. They can even sleep this way.

2. Storks have almost no voice. Instead of singing, they clatter the two halves of their beak together to talk to each other.

3. Many storks return to the very same nest every year, even after flying very far away, and they add more sticks each time — so the nest keeps getting bigger.`}}],activityIds:[`jungle_bango_q1`,`jungle_bango_q2`,`jungle_bango_q3`]},{id:`treehouse_bimo`,title:{"en-US":`Momo and Bimo the Bus`},worldId:`treehouse`,friendIds:[`bimo`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-bimo-the-bus.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`One morning, Dad came in from outside looking a bit annoyed.

"The car won't start," he said. "It has to go to the workshop."

Momo looked up from her cereal. "Then how do we get to Grandma's house?"

Mom smiled. "We take the bus."

Momo stopped chewing. She had seen buses before. Big ones. Loud ones. But she had never been inside one.`}},{id:`p02`,text:{"en-US":`At the bus stop, Momo stood behind the yellow line and held Mom's hand.

Then it came around the corner. It was long and blue and much, much bigger up close than it looked from the car.

It rolled to a stop right in front of them.

Then it made a sound.

PSSSSHHHHHH.

Momo jumped behind Mom's legs. "It's angry!"`}},{id:`p03`,text:{"en-US":`The bus door folded open. Behind the wheel, the driver laughed kindly. His name badge said Pak Budi.

"Not angry," he said. "That is just air."

"Air?" said Momo, peeking out.

"My doors don't open with a handle," said a deep, friendly voice.

Momo looked around. The voice was coming from the bus itself.`}},{id:`p04`,text:{"en-US":`"My name is Bimo," said the bus. "I use air to push my doors open and closed. That is the sound you hear. Pssshhh. It means 'come in', not 'go away'."

Momo let go of Mom's leg. "Say it again."

Bimo shut the door and opened it again. Psssshhh.

Momo giggled.`}},{id:`p05`,text:{"en-US":`Then something else happened. The whole front of the bus sank down, slowly, until the step was much closer to the ground.

Momo gasped. "Mom! It's sinking! It's broken!"

"I am kneeling," said Bimo, sounding a little proud.

"Kneeling?"

"I can lower myself down at the door," said Bimo. "So that people with short legs, or old legs, or wheels on their chair, can get in easily. Watch."`}},{id:`p06`,text:{"en-US":`An old lady with a walking stick stepped up easily behind them. She did not have to climb at all.

Momo watched her go past. "So you bend down to help people."

"Every single stop," said Bimo.

Momo climbed up the low step all by herself and found a seat by the window. Mom sat next to her.

Then Bimo started to move.`}},{id:`p07`,text:{"en-US":`Momo, who had stood up to look at something, wobbled sideways and bumped into Mom.

"Hold the yellow bar," said Mom. "Always hold on when the bus is moving. Even when you're sitting."

Momo held the bar tightly with both hands, like she was riding a horse.`}},{id:`p08`,text:{"en-US":`The bus rumbled along. Momo looked around inside. Nearly every seat was full. There were people with bags, a man in a work shirt, two students, a mother with a baby.

Momo started counting heads. "One, two, three, four..." She got to twelve and lost track.

"Mom, there are so many people in here."`}},{id:`p09`,text:{"en-US":`"Think about that," said Mom. "If all these people drove their own cars, how many cars would there be on the road right now?"

Momo thought about it. She imagined a very long line of cars.

"A lot," she said.

"That's why buses help," said Mom. "One bus takes the place of many cars. Less traffic. Cleaner air."

"I'm helping right now," said Momo, sitting up straight. "By sitting down."`}},{id:`p10`,text:{"en-US":`Bimo made a low chuckling sound in his engine.

When Grandma's street was coming up, Mom said, "Momo, do you want to do the important job?"

"What job?"

Mom pointed at a red button on the pole. "Press that. It tells Pak Budi to stop."

Momo's eyes went wide. She reached up and pressed it with her thumb.

Ding!`}},{id:`p11`,text:{"en-US":`A light came on at the front. Pak Budi lifted his hand to show he heard it.

Momo turned to Mom with the biggest face of pride Mom had ever seen.

"I stopped the whole bus," she whispered.

PSSSHHH. The doors opened. The bus knelt down again. Momo stepped off.

"Bye, Bimo!"

"Bye, Momo. Hold Mom's hand near the road."`}},{id:`p12`,text:{"en-US":`That evening they rode home in the dark. Momo sat by the window and watched the street lights slide past, one after another, in a slow steady line.

Her head grew heavy and slid onto Mom's shoulder.

"Mom," she said sleepily, "when the car is fixed... can we still take the bus sometimes?"

"Of course," said Mom.`}},{id:`p13`,text:{"en-US":`Momo closed her eyes. She could feel the gentle rumble of the engine under her seat.

Pssshhh, went the doors at the next stop.

And Momo was already asleep.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Bus doors are pushed open by air. That is what makes the loud "pssshhh" sound when a bus stops.

2. Many buses can kneel. The bus lowers itself at the door so that children, older people, and people using wheelchairs can get in easily.

3. One bus can carry many people at once, which means fewer cars on the road, less traffic, and cleaner air.`}}],activityIds:[`treehouse_bimo_q1`,`treehouse_bimo_q2`,`treehouse_bimo_q3`]},{id:`mountain_bobble`,title:{"en-US":`Momo and Bobble the Snowman`},worldId:`mountain`,friendIds:[`bobble`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-bobble-the-snowman.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo had never seen snow before. In Indonesia, it is warm all year round.

But this winter, her family took a trip to Hokkaido, a snowy island in Japan. When Momo stepped outside the hotel, her boots went crunch. Everything was white. The trees were white. The roofs were white. Even the air looked white.

"Snow!" she shouted, and she fell backwards into it with her arms out. Flump.

"Brrr," she giggled. "It's cold! It's fluffy!"

"And it's perfect for building a snowman," said Dad.`}},{id:`p02`,text:{"en-US":`Momo wore a puffy jacket, mittens, a woolly hat, and boots so big that she walked like a penguin.

Dad rolled a big ball of snow for the body. Mom rolled a medium one for the middle. Momo patted a small one for the head.

"Why does the snow stick?" she asked.`}},{id:`p03`,text:{"en-US":`"When the snow is a little bit wet, the flakes stick together," said Mom. "Squeeze it and it holds."

They stacked the three balls. Momo found two stones for eyes, a twig for a mouth, and a carrot from the hotel kitchen for the nose. Mom gave him her red scarf, and Momo put her bobble hat on top.

"His name is Bobble," said Momo.

"Perfect," said Dad.

By then, the sky was turning pink. They went inside for hot chocolate, leaving Bobble in the garden.`}},{id:`p04`,text:{"en-US":`After dinner, Momo looked out of the window. Bobble was standing in the light from the lamp post, with snowflakes falling softly on his hat.

"Can I say goodnight?" she asked.

Mom put on Momo's coat, and they stepped outside for one minute.

Momo whispered, "Goodnight, Bobble."

"Goodnight, Momo," said a soft, crunchy voice.

Momo gasped. Mom was already back inside, holding the door.

"Bobble! You can talk!"

"Only when the snow is falling," said Bobble. "It's snowman rules. I like your hat."

Momo giggled. "It's your hat now."`}},{id:`p05`,text:{"en-US":`"Bobble, where does the snow come from?"

"Look up," said Bobble.

Momo held out her mitten. A snowflake landed on it. She held it close to her nose and looked.

It was tiny and perfect, like a little star with six points.`}},{id:`p06`,text:{"en-US":`"Every snowflake has six sides," said Bobble. "Always six. They form high up in the clouds, from tiny bits of ice, and grow as they fall. No two look exactly the same."

"Six points," said Momo. She counted. "One, two, three, four, five, six! You're right!"

"Of course I'm right," said Bobble. "I'm made of the stuff."`}},{id:`p07`,text:{"en-US":`Momo looked at the garden. The grass poked up in some places, and the little animals' footprints went across the snow.

"Bobble, don't animals get cold in the snow?"

"Good question," said Bobble. "Snow is like a blanket. It has lots of tiny air pockets, and the air keeps warmth in. Under the snow, mice and other little animals stay warmer than they would in the open air."`}},{id:`p08`,text:{"en-US":`"So snow keeps them warm?"

"It makes a cosy roof," said Bobble. "That's why the animals tunnel underneath."

Momo thought about how funny it was. Snow was cold, but it also kept things warm.`}},{id:`p09`,text:{"en-US":`But then Momo had a worry. She looked at the sky.

"Bobble, tomorrow the sun will come out. You'll melt. Aren't you sad?"

"Sad?" said Bobble, and his twig mouth wobbled. "Why would I be sad?"

"Because you'll be gone."`}},{id:`p10`,text:{"en-US":`"Momo, I'm not gone. I'm just changing. When the snow melts, it turns into water. The water runs into the river and out to the sea. And the sun warms the water and lifts it up into the sky as tiny drops. Then it makes clouds, and the clouds make rain or snow again."

"So you'll come back?"`}},{id:`p11`,text:{"en-US":`"Maybe as rain. Maybe as snow. Maybe as a cloud over Indonesia. I'm a traveller!"

Momo grinned. She had been so sure that Bobble would be sad. She was wrong, and she felt much lighter.

"Then I'll wave at the clouds," she said.

"Please do," said Bobble.`}},{id:`p12`,text:{"en-US":`The next morning, the sun shone bright and gold. Bobble was smaller, with a drip running off his carrot. By lunchtime, there was just a puddle with a red scarf, a bobble hat, two stones, and a carrot.

Momo picked up the carrot. "Thank you, Bobble."

A drop of water trickled across the snow, down the hill, and away.`}},{id:`p13`,text:{"en-US":`That night, back at the hotel, snow was falling again. Momo watched it from her bed, wrapped in a thick blanket.

"Hello, snowflake," she whispered. "Are you Bobble?"

She counted six points on one on the window, and smiled.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Every snowflake has six sides. Snowflakes form in clouds from tiny bits of ice. They grow as they fall, and they always have six points or arms.

2. Snow works like a blanket. It traps tiny pockets of air, which helps keep warmth in. That's why small animals can stay warmer under the snow than above it.

3. When snow melts, it becomes water, and the water keeps travelling. It runs to rivers and the sea, rises into the sky as tiny drops, and comes back as clouds, rain, or snow.`}}],activityIds:[`mountain_bobble_q1`,`mountain_bobble_q2`,`mountain_bobble_q3`]},{id:`jungle_bongo`,title:{"en-US":`Momo and Bongo the Baby Gorilla`},worldId:`jungle`,friendIds:[`bongo`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-bongo-the-baby-gorilla.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Friday morning, the whole class climbed onto a big yellow bus.

"Today we're going to the zoo!" said Bu Sari, counting heads. "One, two, three... where's Nina?"

"Here!" said Nina, from the back seat. She was waving a bag of crackers.`}},{id:`p02`,text:{"en-US":`Momo sat by the window with her backpack on her lap. Outside, the road was long and green. She was so excited that she hummed all the way there.

"Rule number one," said Bu Sari as they got off the bus. "Hold your buddy's hand. Momo, you're with Nina."

"Okay!" said Momo, and she took Nina's hand.`}},{id:`p03`,text:{"en-US":`The gorilla house was big and quiet. Behind a wide glass wall, there was a grassy hill, a pond, and lots of leafy branches.

On the hill sat a big, dark, furry gorilla, calmly chewing a handful of leaves. On her back clung something small and round.

"A baby!" whispered Nina.`}},{id:`p04`,text:{"en-US":`The baby gorilla had a tiny face with big, dark eyes. His arms were wrapped around his mum's fur, and his little feet gripped tightly. When he saw the class, he popped his head up and stared.

"Is that King Kong?" asked a boy in the class.`}},{id:`p05`,text:{"en-US":`"No," said Bu Sari kindly. "King Kong is a made-up story from a film. Real gorillas are gentle. Mostly they eat leaves and fruit."

Momo pressed her nose to the glass. The baby gorilla pressed his hand against it from the other side.

"Hello," said Momo.

"Hello!" said the baby gorilla, in a squeaky little voice. "I'm Bongo. Are you King Kong?"

Momo burst out laughing. "No! I'm Momo!"`}},{id:`p06`,text:{"en-US":`"Why are you on your mum's back?" asked Momo.

"Because I'm little," said Bongo, squeezing tighter. "When baby gorillas are very young, we ride on our mum's back, and hold on to her fur. She walks wherever she needs to go, and I come with her. It's the best seat in the whole zoo."

"Like a piggyback," said Nina.

"The best piggyback," said Bongo.`}},{id:`p07`,text:{"en-US":`Momo thought of her own mom carrying her on her hip at the market. She smiled.

"Where do you sleep?" she asked. "In a cave? Or in a bed the zookeepers made?"

"Neither," said Bongo. "I sleep in a nest."

"A nest, like a bird?"`}},{id:`p08`,text:{"en-US":`"Sort of," said Bongo. "Every evening, my mum bends branches and leaves into a cosy bowl on the ground, or in a tree. That's our nest. We sleep in it all night. And in the morning, we leave it behind."

"You leave it? You don't keep it?"

"Nope," said Bongo. "Every night, a brand-new nest. It's quick for her."`}},{id:`p09`,text:{"en-US":`Momo's mouth fell open. She had been so sure that gorillas lived in caves. She had been wrong, and it made her wonder what else she didn't know.`}},{id:`p10`,text:{"en-US":`Bongo's mum put down a handful of leaves and offered one to the baby. He sniffed and nibbled it.

"What do you drink?" asked Momo. "I don't see any water bowl."`}},{id:`p11`,text:{"en-US":`"There's a pond over there," said Bongo, "but we don't use it very much. Gorillas get most of the water we need from the plants we eat. Leaves and stems and fruit are full of water, so we hardly ever need to drink."

"That's like me eating a watermelon," said Nina.

"Exactly like a watermelon," said Bongo. "Juicy."

Momo looked at the leaf in Bongo's hand. It was big and green and shiny. She wondered if it was juicy, too.`}},{id:`p12`,text:{"en-US":`A zookeeper came to the glass and waved to the class. She had a bucket of fresh branches.

"Time for lunch," whispered Bongo. "Thanks for visiting, Momo."

"Thanks for telling me about the nest!" said Momo. "Can I visit again?"

"If you remember to bring leaves," said Bongo.

"I'll bring the biggest ones I can find."

"And don't forget," said Bongo. "I'm Bongo. Not King Kong."`}},{id:`p13`,text:{"en-US":`"I won't!" said Momo, giggling.

Bu Sari clapped her hands. "Line up, everyone! Back to the bus!"

Momo held Nina's hand. They waved to the baby gorilla, who waved back with one little arm, still on his mum's back.`}},{id:`p14`,text:{"en-US":`On the bus ride home, the sun was warm through the window. Nina yawned, and Momo yawned too. The crackers were all gone.

Momo leaned her head against the glass. She thought about nests, and leaves, and a little gorilla holding on tight.

"Nina," she said sleepily. "If we were gorillas, I'd build you a nest."

"I'd build you one," said Nina, with her eyes closed.

By the time the bus reached the school, both girls were fast asleep, still holding hands.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Baby gorillas ride on their mum's back. They hold on tightly to her fur while she walks around.

2. Gorillas build a new nest every night. They bend branches and leaves into a bowl to sleep in, and they leave it behind in the morning.

3. Gorillas get most of their water from plants. Leaves, stems, and fruit are full of water, so gorillas hardly ever need to drink.`}}],activityIds:[`jungle_bongo_q1`,`jungle_bongo_q2`,`jungle_bongo_q3`]},{id:`ocean_brooklyn`,title:{"en-US":`Momo and Brooklyn the Shark`},worldId:`ocean`,friendIds:[`brooklyn`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-brooklyn-the-shark.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`The water was so clear that Momo could see her own toes.

She was standing on a wooden jetty in Raja Ampat, a faraway part of Indonesia, where hundreds of green islands float in a turquoise sea. The sun was warm, the sky was blue, and Momo was wearing a bright pink life jacket, a little mask, and a snorkel that tickled her nose.`}},{id:`p02`,text:{"en-US":`"Remember," said Dad, "we stay together, we float, and we look. We don't touch anything, and we don't chase anything."

"Float, look, don't touch," said Momo.

"Excellent," said their guide, Pak Yance, with a big smile. "Today, I'll show you the reef. Ready?"

Momo nodded. She held Dad's hand tight, took a big breath, and slid into the water.`}},{id:`p03`,text:{"en-US":`Wow.

Under the surface, it was like another world. Colourful corals in orange, purple and yellow stretched out in every direction. Tiny blue fish flickered through the water like confetti. A striped clownfish peeked out of an anemone and wiggled.

Momo floated on her tummy with her face in the water, kicking gently. She had never seen so many colours in one place.`}},{id:`p04`,text:{"en-US":`Then something long and grey slid out from behind a rock.

It had a pointed nose, a tall fin on its back, and a black tip on the fin, as if it had dipped it in ink.

Momo froze. She grabbed Dad's hand even tighter. A shark!`}},{id:`p05`,text:{"en-US":`She lifted her head out of the water and pulled the snorkel out of her mouth.

"Dad," she whispered. "It's a shark. Sharks are scary. They bite."

"Let's watch," said Dad calmly. "Pak Yance says it's a reef shark. They are very shy. Stay still and keep floating."`}},{id:`p06`,text:{"en-US":`Momo put her face back into the water. The shark had stopped swimming, and it was staring at her with a nervous round eye. Its fin was trembling.

"Er... hello?" said the shark. Her voice was high and a little squeaky, and it came out in tiny bubbles. "Please don't splash. I don't like splashing."

Momo's mouth opened inside her snorkel. A talking shark!`}},{id:`p07`,text:{"en-US":`"I won't," she bubbled. "I'm Momo. Are you scared of me?"

"A bit," said the shark. "You're quite big. And loud. And you kick a lot."

"I'm sorry. I'm learning to float."

"You're doing very well," said the shark, relaxing. "I'm Brooklyn."

"Brooklyn?" said Momo. "That's a funny name for a shark."`}},{id:`p08`,text:{"en-US":`"My mummy shark found a postcard from a city called Brooklyn, in a faraway country," said Brooklyn proudly. "She thought it was the loveliest word she had ever seen. Now it's mine."`}},{id:`p09`,text:{"en-US":`Momo had been so sure that sharks were big, fierce and scary. She had been wrong. This shark was small, shy, and a bit worried about her.

"Brooklyn," she said, floating closer, "do you have bones? Sharks look so strong and hard."

"No bones at all," said Brooklyn.

"No bones? How do you stay stiff?"`}},{id:`p10`,text:{"en-US":`"I have something called cartilage," said Brooklyn. "It's the same bendy stuff in the tip of your nose and the top of your ear. Feel it."

Momo touched the end of her nose, under the mask. It was firm, but it bent a little.`}},{id:`p11`,text:{"en-US":`"It's lighter than bone," said Brooklyn. "That helps me glide and twist very fast, without getting tired. And I can curl around a rock to tickle a crab."

"A whole skeleton made of nose!" said Momo. She giggled, and a big bubble popped out of her snorkel.`}},{id:`p12`,text:{"en-US":`Brooklyn did a lazy turn, and her side brushed past a piece of coral. Momo noticed that her skin looked smooth and shiny.

"May I touch you?" asked Momo.

"Hmm," said Brooklyn. "Please don't. It's polite not to touch wild animals. But I'll tell you a secret."

"What?"`}},{id:`p13`,text:{"en-US":`"My skin is not smooth. It's covered in tiny, pointy scales, so small you can't see them. They all point the same way, towards my tail. If you rubbed your hand from tail to head, it would feel like sandpaper."

"Sandpaper!"

"They help water slide over me, so I can swim quickly and quietly," said Brooklyn. "It's like a very tiny, very clever coat."

"A sandpaper coat," said Momo. "That's much cooler than my swimsuit."`}},{id:`p14`,text:{"en-US":`A little fish darted into the sand, wiggled, and went still. Brooklyn's head turned, and she began to swim slowly towards it.

"What are you doing?" asked Momo.

"Hunting," said Brooklyn, in a whisper. "That little fish is hiding under the sand. You can't see it."

"I can't see it at all."`}},{id:`p15`,text:{"en-US":`"Neither can I," said Brooklyn. "But I can feel it. I have special tiny holes around my nose, full of jelly. They can sense the weak electricity that all living animals give off. Even a hiding fish. So I know exactly where it is."

"You can feel electricity?" said Momo.

"A tiny, tiny bit. It's like a secret sixth sense. Now, if you'll excuse me, it's snack time."

With a flick of her tail, Brooklyn glided away along the sand, and Momo watched her slide behind a coral.`}},{id:`p16`,text:{"en-US":`"Time to get out," said Dad, tapping Momo's shoulder.

Momo swam back to the boat, with Dad close beside her. Pak Yance helped her up the ladder, and she pulled off her mask. Her hair was dripping.

"Did you see the shark?" Dad asked.

"I did," said Momo. "She's called Brooklyn. She's shy. She's got a bendy skeleton. She feels electricity. And her skin is like sandpaper."`}},{id:`p17`,text:{"en-US":`"All that from one shark?" said Pak Yance, laughing.

"She told me," said Momo, as if it were obvious.

On the boat, Momo sat in a warm towel with a plate of fried banana and a cup of sweet tea. The islands shimmered in the sunshine, and somewhere deep below, a shy little shark was having a snack.

"Next time," Momo decided, "I'll float even more quietly."`}},{id:`p18`,text:{"en-US":`Today I Learned

1. A shark's skeleton is made of cartilage, not bone. Cartilage is the same bendy stuff in your nose and ears. It is lighter than bone, so sharks can glide and turn quickly.

2. Shark skin is covered in tiny, tooth-like scales. They point toward the tail, so the skin feels rough like sandpaper if you rub it the wrong way, and they help water flow smoothly past the shark.

3. Sharks can sense tiny amounts of electricity. All animals give off a little, and sharks have special jelly-filled pores around their noses that help them find hidden prey.`}},{id:`p19`,text:{"en-US":`Safety note: when snorkelling, stay with a grown-up and a guide, float calmly, wear a life jacket, and never touch, chase or feed wild animals.`}}],activityIds:[`ocean_brooklyn_q1`,`ocean_brooklyn_q2`,`ocean_brooklyn_q3`]},{id:`treehouse_captain_crumb`,title:{"en-US":`Momo and Captain Crumb the Ant`},worldId:`treehouse`,friendIds:[`captain_crumb`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-captain-crumb-the-ant.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`It was a rainy Thursday morning at daycare. Pitter-patter, pitter-patter went the rain on the window.

"No outside play today," said Miss Dewi. "But we have lots of fun things inside!"

Momo built a tall tower. Nina drew a purple cat. And Beni zoomed a toy car all over the floor. Vrooom! Vrooom!`}},{id:`p02`,text:{"en-US":`After a while, Miss Dewi clapped softly.

"Friends, it's tidy-up time! Blocks in the blue box, cars in the red box."

Momo put her blocks in the blue box. Clunk, clunk, clunk.

Beni kept zooming his car.

"Beni, it's tidy-up time," said Miss Dewi.

"No!" said Beni. He put his hands over his ears. "I'm still playing!"`}},{id:`p03`,text:{"en-US":`Momo sighed. Beni did this a lot. At snack time, he didn't wait. At story time, he wriggled and talked and poked.

Momo didn't know what to do. So she took the last block to the shelf by the window.`}},{id:`p04`,text:{"en-US":`That's where she saw it.

A tiny black dot was walking along the window sill. It carried a crumb of biscuit, much bigger than itself.

"Whoa," whispered Momo.

The dot stopped. "Good morning," it said in a very small, very proud voice. "I'm Captain Crumb. Please don't step on my biscuit."`}},{id:`p05`,text:{"en-US":`Momo giggled. "Hello, Captain Crumb. I won't. But that crumb is so big. You're so small. I think you need a grown-up to help."

"Ha!" said Captain Crumb. "I am a grown-up. And I am very strong. Ants can carry things that weigh many times more than we do. It's like you carrying a car!"

"A whole car?" said Momo.

"Well, a small one," said Captain Crumb. "Look."

He wiggled his crumb up the wall. He did not drop it once.`}},{id:`p06`,text:{"en-US":`"Where are you taking it?" asked Momo.

"Home. Follow me."

Momo leaned close. Behind Captain Crumb, a long line of ants was marching along the sill. Left, right, left, right. All in a neat row.

"How do they know where to go?"`}},{id:`p07`,text:{"en-US":`"We leave a smell trail," said Captain Crumb. "Ants smell with our feelers, these two on top of our heads. The first ant puts down a trail, and everyone else follows it. Nobody gets lost."

"Do you all just follow?"`}},{id:`p08`,text:{"en-US":`"No, no," said Captain Crumb. "Everyone has a job. Some ants find food. Some carry it. Some look after the babies. And when something needs doing, we all do our part, because a job done together is quick."

He looked over the sill at the floor, where Beni's cars and cubes lay everywhere.

"If you were ants," he said, "that mess would be gone in one minute."

Momo laughed so hard she snorted.`}},{id:`p09`,text:{"en-US":`"Pssst, Beni!" she whispered. "Come and see something."

Beni didn't want to. But he did want to know what Momo was whispering about. So he came, very slowly, with his car still in his hand.

"Look. Ants. They carry food together, and they all follow the same trail."

Beni watched. One ant. Two ants. Ten ants.

"Do they tidy up?" he asked.`}},{id:`p10`,text:{"en-US":`"Kind of," said Momo. "They all help, so it's quick."

Beni looked at his cars. He looked at the red box.

Then he said, very quietly, "I could put one car in."

Clunk.

"That was easy," said Beni. He put in another one. Clunk. Then another. Clunk, clunk, clunk.

Miss Dewi's eyes went wide, and then she smiled her biggest smile. She didn't say a word. She just gave Beni a thumbs-up.`}},{id:`p11`,text:{"en-US":`After tidy-up, Miss Dewi sat in the big chair with a book.

"Time for a story, friends!"

Beni sat down on the carpet, right next to Momo. He wiggled once. Twice.

Then he looked at the window, where a line of tiny ants was marching home in the rain, quiet and busy.

He folded his hands and listened.

The rain went pitter-patter. The story went on and on. And Captain Crumb carried his big, big biscuit all the way home.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Ants are very strong for their size. An ant can carry things that weigh many times more than its own body.

2. Ants follow smell trails. They use two feelers on their heads to smell, and they follow the trail the other ants left behind.

3. Ants work together, and everyone has a job. Some find food, some carry it, and some look after the babies. When everyone helps, the work gets done fast.`}}],activityIds:[`treehouse_captain_crumb_q1`,`treehouse_captain_crumb_q2`,`treehouse_captain_crumb_q3`]},{id:`treehouse_cari`,title:{"en-US":`Momo and Cari the Squirrel`},worldId:`treehouse`,friendIds:[`cari`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-cari-the-squirrel.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Grandpa took Momo to the big park after breakfast, with a small bag of peanuts in his pocket.

"Not to feed the pigeons," he said. "Today, somebody else."

They sat on a bench near a tall old tree. Grandpa put one peanut on the ground and waited.

A small grey animal came down the trunk headfirst, tail flicking, and stopped a little way off.`}},{id:`p02`,text:{"en-US":`Momo went very still. "Grandpa, it's coming down upside down. Is it stuck?"

"No," said Grandpa. "Squirrels can do that. Their back feet turn all the way around, so they can grip the bark going down just as well as going up."

The squirrel darted forward, grabbed the peanut, and sat back on its haunches to eat, holding it in two tiny paws.

"Hello," it said, cheeks already full. "My name is Cari."`}},{id:`p03`,text:{"en-US":`Grandpa put down a second peanut. Cari did not eat this one. She picked it up, looked around, and buried it quickly in the grass, patting the dirt flat with her nose.

Momo frowned. "Grandpa, she's throwing it away!"

"Watch a bit longer," said Grandpa.`}},{id:`p04`,text:{"en-US":`Cari scampered off, dug a small hole a little further away, and buried another peanut Grandpa had tossed her. Then another, in a different spot near the bench leg.

"She's hiding them all over!" said Momo. "She's going to forget where she put them!"

"Ask her," said Grandpa.

"Cari, won't you forget?" said Momo. "There's so many spots."`}},{id:`p05`,text:{"en-US":`"I won't forget most of them," said Cari, brushing dirt off her paws. "I remember where I bury things by using landmarks. That rock. That crack in the path. That low branch. I build a little map in my head."

"A map with no paper," said Momo.`}},{id:`p06`,text:{"en-US":`"Exactly," said Cari. "But I'll be honest — I don't find every single one. Sometimes I forget a spot, or another squirrel finds it first."

"Then all that hiding was for nothing?"

"Not for nothing," said Cari. "Look up."

Momo looked up. Around the tree, small green shoots were poking out of the ground here and there.`}},{id:`p07`,text:{"en-US":`"Those are baby trees," said Cari. "Growing from nuts I forgot. I don't remember planting a forest. But I did."

Momo looked at the little green shoots for a long moment.

"You're an accidental gardener," she said.

Cari seemed rather pleased with that.`}},{id:`p08`,text:{"en-US":`Then, without warning, Cari froze completely still, flattened against the ground, and her tail gave three quick flicks.

A dog barked somewhere across the park.

Momo grabbed Grandpa's sleeve. "Grandpa, is she scared? What's wrong with her tail?"

"She's talking," said Grandpa. "Watch."

Two other squirrels, higher up in nearby trees, had also frozen and were flicking their tails the same way.`}},{id:`p09`,text:{"en-US":`"My tail says things," said Cari, still watching the dog carefully. "A fast flick means danger, look around. A slow swish means everything is fine. And when it's cold, I wrap it around myself like a blanket."

"One tail does all of that?" said Momo.

"One tail," said Cari. "It's also handy for balance when I jump."

The dog moved off, and Cari's tail slowed into a calm, gentle swish.

"See?" she said. "All clear now."`}},{id:`p10`,text:{"en-US":`Grandpa scattered the last few peanuts in a wide circle. Cari collected them one by one, cheeks bulging bigger and bigger, and finally scurried off up the trunk, this time head first, easily, without slipping once.

"Bye, Cari!" called Momo.

From high in the branches, a tail gave one slow, friendly swish.`}},{id:`p11`,text:{"en-US":`That evening, Momo helped set the table. She lined up the forks carefully.

"Grandpa," she said, "if I hid my crayons all over the house, would I remember where?"

"Some places, maybe," said Grandpa. "Not all of them. You'd need very good landmarks."

Momo thought about that seriously. Then she decided against it and put her crayons back in the box, all in one place, the easy way.`}},{id:`p12`,text:{"en-US":`At bedtime, she lay under her blanket and wrapped the corner of it around her feet, just to see how it felt.

"I'm doing the tail blanket," she told Mom.

"Warm enough?" asked Mom.

"Warm enough," said Momo, and closed her eyes, thinking about a whole park full of hidden peanuts, quietly turning into trees nobody had planted on purpose.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Squirrels bury food in many different spots and remember most locations using landmarks, like rocks or branches nearby, building a kind of map in their memory.

2. Squirrels sometimes forget where they buried a nut, and it can grow into a new tree. This is one way forests get new trees without anyone planting them on purpose.

3. A squirrel's tail is used for talking, balance, and warmth. A fast flick can warn of danger, a slow swish means all is calm, and it can wrap around the body like a blanket.`}}],activityIds:[`treehouse_cari_q1`,`treehouse_cari_q2`,`treehouse_cari_q3`]},{id:`treehouse_cato`,title:{"en-US":`Momo and Cato the Caterpillar`},worldId:`treehouse`,friendIds:[`cato`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-cato-the-caterpillar.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`At school, Bu Sari took the whole class outside for a nature walk in the garden behind the classrooms.

"Find something small and quiet," she said. "Something you might normally walk right past."

Momo and Nina crouched down by the hibiscus bush. Nina found a snail shell, empty and dry. Momo kept looking.`}},{id:`p02`,text:{"en-US":`Then, on the underside of a leaf, she found something odd. A fat green creature, striped, with little black dots along its sides, chewing steadily along the edge of the leaf.

"Nina! Look! A worm with a pattern!"

The creature paused mid-bite.

"Not a worm," it said. "A caterpillar. My name is Cato."`}},{id:`p03`,text:{"en-US":`Momo leaned in close. "Why do you only eat leaves off this one plant? There's grass everywhere. And flowers."

"I can only eat this kind of leaf," said Cato. "Not grass. Not most flowers. Just this one plant, and maybe one or two others like it. If my mother had laid her egg on the wrong plant, I would have starved before I even started."`}},{id:`p04`,text:{"en-US":`"How did she know which plant was right?" asked Momo.

"She tasted it with her feet before she laid the egg," said Cato. "Mothers like mine are very careful about that."

Momo looked at her own school shoes and tried to imagine tasting the ground through them. It didn't work at all.`}},{id:`p05`,text:{"en-US":`Bu Sari came over with the rest of the class to look.

"This caterpillar only has one job right now," she told everyone. "Can anyone guess what it is?"

"Sleeping?" said a boy named Dedi.

"Eating," said Momo. "He told me. He just eats and eats."`}},{id:`p06`,text:{"en-US":`"That's exactly right," said Bu Sari. "A caterpillar's whole job, all day, is eating. It has to grow a lot, very fast, and it can only do that by eating almost all the time."

"Even now?" asked Nina.

Cato, who had already gone back to the leaf, gave a small nod without stopping.`}},{id:`p07`,text:{"en-US":`Momo noticed something odd next. Cato was moving in a strange way — arching the middle of his body up into a loop, then stretching the front half forward, then pulling the back half up to meet it. Loop, stretch, pull. Loop, stretch, pull.

"Why do you walk like that?" she asked. "It looks difficult."`}},{id:`p08`,text:{"en-US":`"I have a lot of legs to organise," said Cato. "More than you'd think. It's not the fastest way to travel, but it works."

"Could you race a snail?" asked Momo, thinking of Pelan.

"I don't know," said Cato. "Nobody has ever asked us to."

Bu Sari laughed when Momo told her that. "Maybe you two should organise one someday."`}},{id:`p09`,text:{"en-US":`Then Momo remembered something.

"Bu Sari, doesn't a caterpillar turn into a kepompong, and then a butterfly?"

"That's right," said Bu Sari. "Do you remember how that happens?"

Momo thought hard. She remembered a garden, and a kupu-kupu with an orange and black wing, and the word metamorfosis.

"He builds a little house and sleeps in it, and comes out with wings," said Momo.`}},{id:`p10`,text:{"en-US":`"You already know the whole story," said Bu Sari, impressed.

Momo turned back to Cato. "So one day you'll fly."

"One day," said Cato. "But not yet. First, a lot more eating."

"How long?" asked Momo.

"I don't really keep count," said Cato. "I just eat. The right time will come by itself."`}},{id:`p11`,text:{"en-US":`Bu Sari clapped her hands gently. "Time to leave him be, everyone. His work is important, and we shouldn't pick him up or move him."

Momo looked at Cato one more time. "Will you remember this leaf? So I can find you again?"

"I'm not going anywhere fast," said Cato. "Slow is rather my whole thing."

Momo smiled and carefully marked the spot in her mind: the hibiscus bush by the fence, second leaf from the bottom.`}},{id:`p12`,text:{"en-US":`At home, Momo drew a picture for her wall: a fat green striped caterpillar on a leaf, with an arrow pointing to a small empty space beside it, and a question mark.

"What's the question mark for?" asked Dad.

"That's where the wings go later," said Momo. "I'm not drawing them yet. He hasn't grown them yet."

Dad looked at the empty space for a long moment, then nodded slowly, as if that made perfect sense.`}},{id:`p13`,text:{"en-US":`That night, Momo lay in bed thinking about small, patient things: a caterpillar with only one job, eating leaf after leaf, never in a hurry, never skipping ahead.

She thought about the empty space on her drawing, waiting to be filled in — not today, not tomorrow, but eventually.

"Goodnight, Cato," she whispered. "Keep eating."

And, in no hurry herself, Momo drifted off to sleep.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Most caterpillars can only eat one particular kind of plant. A mother butterfly or moth tastes the leaf with her feet before laying an egg, to make sure it is the right one.

2. A caterpillar's main job is eating. It eats almost constantly so it can grow quickly before its next stage.

3. A caterpillar walks by looping its body, arching the middle up and stretching forward, one small step at a time.`}}],activityIds:[`treehouse_cato_q1`,`treehouse_cato_q2`,`treehouse_cato_q3`]},{id:`treehouse_cika`,title:{"en-US":`Momo and Cika the Gecko`},worldId:`treehouse`,friendIds:[`cika`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-cika-the-gecko.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`One night, Momo was brushing her teeth when she looked up at the ceiling.

There was a small grey lizard up there. It was standing upside down, right above her head.

Momo froze with her toothbrush in her mouth.

"Dad!" she shouted, with foam on her lips. "It's going to fall on me!"

Dad came in and looked up. "That's just a cicak. A house gecko. She won't fall."`}},{id:`p02`,text:{"en-US":`"But she's upside down!"

"Watch," said Dad.

The little gecko walked slowly across the ceiling. Step, step, step. She did not slip. She did not wobble. She did not fall.

Momo spat out her toothpaste and stared. "How?"

"Her feet," said Dad. "Come closer and look."

Momo climbed onto the stool. The gecko's toes were spread wide, and they looked soft and flat, like tiny fans.`}},{id:`p03`,text:{"en-US":`"On the bottom of her feet, there are millions of tiny, tiny hairs," said Dad. "So small you can't see them. They grip the ceiling. That's why she can walk upside down."

"Millions?" said Momo.

"Millions," said Dad.

The gecko turned her head and looked at Momo with round black eyes.

"Hello," she said. "My name is Cika. And yes, everyone always thinks I'm going to fall."`}},{id:`p04`,text:{"en-US":`Momo laughed. "Do you ever fall?"

"Almost never," said Cika. "But when I do, I land on my feet and pretend it never happened."

Momo giggled so hard she nearly fell off the stool herself.

Later, Momo was in her room. Cika had moved to the wall near the window.

Momo wanted a closer look. She stood on her bed and reached her hand up toward Cika.`}},{id:`p05`,text:{"en-US":`"I just want to say goodnight—"

Cika saw the big hand coming and darted away fast. And as she ran, something fell onto the bed.

It was her tail. And it was wiggling. All by itself.

Momo screamed and jumped back. "DAD! I BROKE HER! HER TAIL CAME OFF!"

Dad came running. Then he saw the wiggling tail and let out a breath.`}},{id:`p06`,text:{"en-US":`"You didn't break her, Momo. She did that on purpose."

Momo's eyes were full of tears. "On purpose?"

"Look at her," said Dad.

Cika was up on the wall, safe, watching them calmly.`}},{id:`p07`,text:{"en-US":`"When a gecko gets frightened," said Dad, "she can let her tail come off. The tail keeps wiggling. So if a cat or a big bird is chasing her, they look at the wiggling tail — and she runs away."

Momo looked at the tail. It was still moving. Then, slowly, it stopped.

"Does it hurt her?" she asked in a small voice.`}},{id:`p08`,text:{"en-US":`"It doesn't hurt her the way you think," said Dad. "But it costs her a lot. That tail was where she kept her extra food, like a little backpack. Now she has to grow a new one, and that takes a long time and a lot of energy."

Momo wiped her eyes and looked up at Cika. "I'm sorry, Cika. I only wanted to see you."`}},{id:`p09`,text:{"en-US":`"I know," said Cika. "But I am small, and you are very big. When a big hand comes at me, my body decides before I do."

Momo nodded slowly. "Then I won't reach for you. I'll just look."

"That works fine for me," said Cika.

Then Cika did something strange. She stuck out her tongue and licked her own eyeball. Slurp.`}},{id:`p10`,text:{"en-US":`Momo forgot to be sad. "Ew! You licked your EYE!"

"I have no eyelids," said Cika. "I can't blink. So when my eyes get dusty, my tongue is the wiper."

Momo tried to lick her own eye. Her tongue was nowhere close.

"You're lucky," she said.

"I know," said Cika.`}},{id:`p11`,text:{"en-US":`That night, Momo lay in bed and looked at the wall. Cika was still there, short and stumpy where her long tail used to be.

"Dad," said Momo, "when will her tail grow back?"

"A few weeks," said Dad. "Maybe more."

"Then I'm going to check every night."

And she did.`}},{id:`p12`,text:{"en-US":`She checked the next night, and the next, and the next. At first there was only a small round bump. Then it got a little longer. Then a little longer still.

And a few weeks later, Cika had a tail again — a bit shorter and a bit fatter than the old one, but hers.

Momo did not reach for her. Not once.

She just said, from her pillow, "Goodnight, Cika."

And went to sleep.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Geckos can walk upside down because the bottoms of their feet are covered in millions of tiny hairs that grip the wall or ceiling.

2. A frightened gecko can let its tail fall off to escape. The tail keeps wiggling to distract the danger, and a new tail slowly grows back — but it costs the gecko a lot of energy, so we should never chase or grab them.

3. Geckos have no eyelids and cannot blink. They use their tongue to lick their eyes clean.`}}],activityIds:[`treehouse_cika_q1`,`treehouse_cika_q2`,`treehouse_cika_q3`]},{id:`ocean_clack`,title:{"en-US":`Momo and Clack the Deep-Diving Whale`},worldId:`ocean`,friendIds:[`clack`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-clack-the-sperm-whale.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`The sea was flat and shiny, like a big blue mirror.

Momo sat on the deck of a small research boat in the Savu Sea, in the far east of Indonesia. The sun was high and hot. The engine had been switched off, and the boat rocked softly on the water.

"Why have we stopped?" asked Momo.`}},{id:`p02`,text:{"en-US":`"Because we are listening," said Ibu Dewi, a scientist with a wide straw hat and a notebook full of drawings of whales. "Shh. Put these on."

She handed Momo a pair of big headphones. They were connected to a long cable that ran over the side of the boat and down into the water.

"That's called a hydrophone," whispered Ibu Dewi. "It's a microphone for underwater sounds."`}},{id:`p03`,text:{"en-US":`Momo put on the headphones. At first, she could hear only a gentle shhhhh, like a seashell held to her ear. Then, far away:

Click. Click. Click-click-click.

Momo's eyes went wide.`}},{id:`p04`,text:{"en-US":`"What's that?" she whispered.

"That," said Ibu Dewi, smiling, "is a whale, a long way down. It's making clicks to find its dinner in the dark."

Dad squeezed Momo's shoulder. "Stay in your life jacket and stay with us," he whispered. "The whales may come up."

Momo listened, and listened. The clicks got louder. Click, click, clack, click-clack.`}},{id:`p05`,text:{"en-US":`Then, not far from the boat, a big, dark shape rose out of the water, quietly, like a submarine coming up for air. It was long and wrinkly, nearly black, with a huge, square head. It breathed out with a loud, slanting pfffffff, and a puff of misty spray floated across the water.

"A sperm whale," said Ibu Dewi softly. "A big one."`}},{id:`p06`,text:{"en-US":`The whale stopped. It didn't dive. It just floated there, still and quiet, with a bit of its back above the surface, like a floating log.

Momo took off her headphones. "Is it asleep?"

"Let's wait and see," said Ibu Dewi.

The whale slowly turned, and then, to Momo's surprise, it lifted its head and looked right at her. Its eye was small and dark and very, very kind.`}},{id:`p07`,text:{"en-US":`"Hello," said the whale, in a deep, clicky, rumbly voice. "I'm Clack. I wasn't asleep. Just resting."

Momo gasped and slapped both hands over her mouth. A talking whale! Dad and Ibu Dewi hadn't noticed, because they were busy writing in the notebook.

"I'm Momo," she whispered. "I thought you were a log."

"Ha!" rumbled Clack. "Many people do. But I'm not a log. I'm a whale. And I'm very, very good at holding my breath."`}},{id:`p08`,text:{"en-US":`"How long can you hold your breath?" asked Momo.

"More than an hour," said Clack proudly. "I take a big breath at the surface, and then I dive down, down, down, into the dark. I go so deep that no light can reach me. Deeper than a thousand metres."

"A thousand metres! That's taller than the tallest building!"`}},{id:`p09`,text:{"en-US":`"Much taller," said Clack. "It's very dark down there, and very cold. That's where the giant squid live. I hunt them with my clicks. I send out a click, it bounces off my dinner, and the echo tells me exactly where it is."

"That's what I heard in the headphones!"

"Exactly. Those are my cousins, clicking down below."`}},{id:`p10`,text:{"en-US":`Momo held her breath, as hard as she could. She counted to eight.

Pffff. She gasped for air.

"Eight," said Momo.

"Very good," said Clack kindly. "You can try again in a few minutes."`}},{id:`p11`,text:{"en-US":`"Clack," she said, "you must be very clever. How else can you find squid in the dark?"

"I have a very big brain," said Clack. He sounded a little shy about it. "It's the biggest brain of any animal in the world. About five times bigger than yours."

"Five times!"`}},{id:`p12`,text:{"en-US":`"I use it to think about clicks, and about my family, and about where to find dinner. A family of whales talks together, with special patterns of clicks. Like a secret code."

Momo felt her own head with both hands. It seemed very small.

"I have a small brain, but I like it," she said.

"It's a very good one," said Clack. "It's the right size for you."`}},{id:`p13`,text:{"en-US":`"But Clack, if you were only resting, how do you sleep?" asked Momo. "Do you lie down?"

"Never," said Clack. "I sleep standing up."

"Standing up? In the water?"`}},{id:`p14`,text:{"en-US":`"Floating. I hang in the water like a cork, with my head pointing up and my tail pointing down. My family sleeps in a circle, all of us upright, like a group of tall floating logs. We only nap for a short time, about ten or fifteen minutes. Then we wake up, and breathe, and carry on."

"That's why I thought you were a log!"`}},{id:`p15`,text:{"en-US":`"Exactly. Now you know. Whales sleep upright, and you can tell the difference."

Momo laughed. She had been so sure that a log in the water was just a log. She had been wrong, and it had been a lovely surprise.`}},{id:`p16`,text:{"en-US":`Pfffff. Clack let out a long breath, and spray puffed out over the waves.

"Time for my dive," he said. "Lunch is waiting, a thousand metres down."

"Goodbye, Clack."

"Goodbye, Momo. Listen carefully. I'll click hello."`}},{id:`p17`,text:{"en-US":`He lifted his huge, wide tail high out of the water. It dripped with silver drops, and it shone in the sun. Then, slowly, it slid below the surface, and the sea was a flat blue mirror again.

Momo put her headphones back on. She heard only shhhh, and then, very far away:

Click-click... clack.

"He's saying hello," whispered Momo.

"Who?" asked Dad.

"The whale. He said goodbye."

Ibu Dewi smiled. "Maybe he did."`}},{id:`p18`,text:{"en-US":`On the way back, the crew handed round plates of fried rice with a fried egg, and sweet tea in plastic cups. Momo ate hungrily with the sea breeze in her hair.

"Dad," she said, between mouthfuls, "whales can hold their breath for more than an hour."

"Is that so?" said Dad.

"And they have the biggest brain. And they sleep standing up, like logs."`}},{id:`p19`,text:{"en-US":`"I learned a lot from you today," said Dad.

Momo took another bite, and under her breath, she practised her own whale clicks: click, click, clack.`}},{id:`p20`,text:{"en-US":`Today I Learned

1. A sperm whale can hold its breath for more than an hour. It dives deeper than a thousand metres, into the cold, dark water, to hunt for squid.

2. A sperm whale has the biggest brain of any animal. It is about five times bigger than a human brain, and whales use clicks to find food and to talk to their families.

3. Sperm whales sleep upright. They float in the water with their heads up and their tails down, in short naps of ten to fifteen minutes.`}},{id:`p21`,text:{"en-US":`Safety note: when watching whales, stay in your life jacket, stay with a grown-up, stay seated while the boat is moving, and keep a safe distance. Boats never chase whales.`}}],activityIds:[`ocean_clack_q1`,`ocean_clack_q2`,`ocean_clack_q3`]},{id:`jungle_dilly`,title:{"en-US":`Momo and Dilly the Dragonfly`},worldId:`jungle`,friendIds:[`dilly`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-dilly-the-dragonfly.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`It rained all night at Grandma's house in the village. Pitter-patter, drip-drop, pitter-patter.

In the morning, the rain had stopped. The sky was washed clean and blue, and the garden smelled fresh and green.

"Grandma, can I go outside?"

"Put on your boots first," said Grandma. "The grass is wet."

Momo pulled on her yellow boots and ran into the garden. Splish, splosh.

Then she stopped.

In the middle of the lawn was a perfect circle of little white mushrooms.`}},{id:`p02`,text:{"en-US":`"Grandma!" Momo called. "Come and look!"

Grandma came over with her tea. "Ah, a fairy ring."

"A fairy ring?" Momo whispered. "Do fairies live here?"

"Some people say fairies dance in circles like this, at night when nobody's looking," said Grandma. "Isn't that a lovely story?"

Momo looked at the ring. It was so round and so neat. Surely fairies had made it.

"Can I touch them?"`}},{id:`p03`,text:{"en-US":`"No, sweetheart," said Grandma. "We don't touch or eat wild mushrooms. Some of them can make people very sick. We look with our eyes only."

"Okay," said Momo, and she tucked her hands behind her back. She sat down on a stone near the ring and watched, hoping a fairy would come out.`}},{id:`p04`,text:{"en-US":`Zzzzzzt.

Something tiny and shimmering zoomed over the ring and stopped in mid-air. It had a long, thin body the colour of a blue gemstone, and four clear wings that glittered in the sun.

Momo's eyes grew as big as plates.

"A fairy!" she gasped.

"Ha!" said a bright, buzzy voice. The creature landed on a blade of grass. "That happens a lot. I'm Dilly, and I'm a dragonfly."`}},{id:`p05`,text:{"en-US":`"You look like a fairy."

"I know," said Dilly, spreading her wings proudly. "People think so because of my wings. But I'm a real insect. I have six legs, two big eyes, and four wings. Two on each side."

"Four?" said Momo. She counted the shimmery wings. "One, two, three, four. A fairy with four wings."

"A dragonfly," Dilly corrected, politely.`}},{id:`p06`,text:{"en-US":`"Dilly, do you know who made the circle?" asked Momo. "I think fairies danced on the grass last night."

"Hmm," said Dilly, tilting her head. "I'll tell you a secret. It isn't fairies. It's the mushrooms."

"The mushrooms made themselves into a circle?"`}},{id:`p07`,text:{"en-US":`"Sort of," said Dilly. "Mushrooms aren't plants. They're called fungi. Under the grass, there are tiny threads, thinner than hair, spreading through the soil. They start from one spot and grow outward in all directions, like a ripple in a pond."

Momo held her hands out wide. "Like this?"`}},{id:`p08`,text:{"en-US":`"Just like that. The threads grow bigger each year. And when it rains, mushrooms pop up from the edge of the circle. That's the ring you see."

Momo looked at the circle again. It was still beautiful. But now she knew why it was round.

"So I was wrong about the fairies," she said slowly.`}},{id:`p09`,text:{"en-US":`"Maybe," said Dilly, with a wink. "But I don't know everything. Perhaps the fairies like to dance there anyway, since it's a nice, round dance floor."

Momo giggled. She liked that answer very much.`}},{id:`p10`,text:{"en-US":`"Dilly, can you really fly like a fairy?"

"Better," said Dilly. "Watch."

She zipped up, hovered in the air, then zoomed backwards, then sideways, and finally stopped dead above Momo's nose.

"Whoa!" said Momo. "You can fly backwards!"

"I can hover, too. Each of my four wings moves on its own, so I can turn and stop whenever I want."

Momo clapped.`}},{id:`p11`,text:{"en-US":`"Where did you live when you were a baby?" she asked.`}},{id:`p12`,text:{"en-US":`"In the pond by the rice field," said Dilly. "Baby dragonflies live under the water. They look like little brown bugs with no wings, and they crawl along the pond bottom. Then one day, they climb up a plant, and the skin splits open, and out comes a dragonfly with wet, crumpled wings. The wings dry in the sun, and then we fly."

"You came out of the water?"

"I did," said Dilly. "Every dragonfly starts out as a water baby."`}},{id:`p13`,text:{"en-US":`The sun climbed higher. The mushrooms in the ring began to droop in the warm air.

"I must go," said Dilly. "There are mosquitoes to catch. I eat lots of them."

"Thank you, Dilly!" said Momo. "You're the nicest fairy I've ever met."

"Dragonfly," said Dilly, but she was smiling as she zoomed away.`}},{id:`p14`,text:{"en-US":`Momo ran to Grandma and told her everything. Grandma listened, and when Momo was done, she said, "So the ring has fungus threads, and maybe fairies, too."

"Maybe," said Momo, with a grin.

That evening, Momo stood at the window in her pyjamas. Down in the garden, the little circle glowed pale in the dusk. Something shimmery zipped across the sky, blue and quick.

"Goodnight, Dilly," she whispered. "Goodnight, fairies."

And she fell asleep, curled up in Grandma's soft quilt, with the sound of crickets outside.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. A fairy ring is made by a fungus. Under the ground, tiny threads spread outward from one spot in a circle. When it rains, mushrooms pop up along the edge. We never touch or eat wild mushrooms.

2. Dragonflies have four wings that work on their own. That lets them hover, turn quickly, and even fly backwards.

3. Baby dragonflies live in water. They crawl along the bottom of a pond. When they are ready, they climb a plant, shed their skin, and fly away as dragonflies.`}}],activityIds:[`jungle_dilly_q1`,`jungle_dilly_q2`,`jungle_dilly_q3`]},{id:`mountain_domi`,title:{"en-US":`Momo and Domi the Sheep`},worldId:`mountain`,friendIds:[`domi`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-domi-the-sheep.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo went with Mom to a farm up in the hills where the air was cold enough to see your breath.

"Today is a special day here," said Mom. "It's shearing day."

"What's shearing?" asked Momo.

"You'll see."`}},{id:`p02`,text:{"en-US":`In the barn, a farmer named Bu Tina sat a big woolly sheep down gently on its bottom, leaning against her knees. Then she picked up a buzzing tool and began to run it along the sheep's side.

The thick white wool peeled away in one big piece, like taking off a coat.

Momo grabbed Mom's sleeve. "Stop! She's cutting her! Mom, tell her to stop!"`}},{id:`p03`,text:{"en-US":`Bu Tina looked up, and then she stopped the buzzing tool. She held it out toward Momo.

"Feel this," she said. "Touch the blade. Go on."

Momo touched it very carefully with one finger.

It was not sharp at all. It was flat and rounded.

"It cuts the wool, not the skin," said Bu Tina. "It's a haircut. Does it hurt when Mom cuts your hair?"`}},{id:`p04`,text:{"en-US":`Momo shook her head slowly.

"Now feel this," said Bu Tina, and handed her the piece of wool that had just come off.

Momo took it with both hands and nearly dropped it.

"It's heavy!"`}},{id:`p05`,text:{"en-US":`"That sheep has been carrying that around all year," said Bu Tina. "Wool never stops growing. If nobody cuts it, it gets so heavy and so hot that the sheep can hardly walk. We must cut it. It's part of looking after them."

Momo looked at the sheep. She was chewing calmly, with her eyes half closed, not the least bit worried.

"Are you okay?" Momo asked her.`}},{id:`p06`,text:{"en-US":`"I feel wonderful," said the sheep. "My name is Domi. Imagine wearing ten sweaters all year, and then taking them off."

Momo giggled.

When Bu Tina finished, Domi stood up and shook herself.

Momo stared. She was half the size. Skinny, white, and clean, with long legs.

"That's not the same sheep!"

"It is," said Domi. "Everyone says that."`}},{id:`p07`,text:{"en-US":`Later, out in the field, Momo noticed something odd about Domi's eyes.

She leaned in close. "Your eyes aren't round."

"No," said Domi. "The dark part in the middle is a long rectangle, lying sideways."

"Why?"

"So I can see nearly all the way around me," said Domi. "I can see in front, and to the sides, and almost all the way behind — without turning my head at all."`}},{id:`p08`,text:{"en-US":`Momo did not believe that.

So she had a plan.

She walked very, very slowly around Domi. Past her shoulder. Past her side. All the way behind her tail. She did not make a single sound. She held her breath.

Then, from in front, Domi said calmly:

"Hello, Momo."

Momo shrieked and fell over laughing.

"How did you know?"

"I told you," said Domi. "I never stopped seeing you."

"So nobody can sneak up on you."

"Almost nobody," said Domi. "That is rather the point."`}},{id:`p09`,text:{"en-US":`While they walked back, Bu Tina said something else surprising.

"Domi knows me by my face," she said. "Not by my clothes or my voice. Sheep can remember faces for years. Many faces. Other sheep, and people too."

"Will she remember me?" asked Momo.

"Come back next year," said Bu Tina, "and we'll find out."`}},{id:`p10`,text:{"en-US":`Momo looked at Domi very seriously and held her own face still, so it would be easy to remember.

Domi chewed and looked back at her.

"I'll remember," she said.`}},{id:`p11`,text:{"en-US":`Before they left, Bu Tina put a small piece of soft wool into Momo's hands.

"For you."

Momo held it to her cheek all the way home. It was warm and a little bit oily and smelled of grass and rain.`}},{id:`p12`,text:{"en-US":`That night, Momo climbed into bed. Mom pulled the blanket over her.

Momo stopped. She rubbed the corner of the blanket between her fingers. Then she rubbed the little piece of wool from her pocket.

They felt the same.

She sat straight up.

"Mom. Is my blanket a sheep?"

Mom laughed and sat down. "It's made from wool, yes. From sheep like Domi."`}},{id:`p13`,text:{"en-US":`Momo lay back down very slowly, thinking about that.

"So a sheep grew this," she said. "And then someone gave it a haircut. And then it came here."

"That's exactly right."

Momo pulled the blanket up to her chin and held her little piece of wool in her fist.

"Thank you, Domi," she whispered.

And she was warm all night.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Wool never stops growing, so sheep need to be sheared. Shearing is like a haircut — it does not hurt, and it keeps the sheep from getting too hot and heavy.

2. Sheep have rectangular pupils, which let them see almost all the way around themselves without turning their heads.

3. Sheep can remember faces for years, including the faces of other sheep and of people.`}}],activityIds:[`mountain_domi_q1`,`mountain_domi_q2`,`mountain_domi_q3`]},{id:`ocean_duyu`,title:{"en-US":`Momo and Duyu the Sea Cow`},worldId:`ocean`,friendIds:[`duyu`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-duyu-the-sea-cow.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo was staying in a small village by the sea with Mom and Dad.

In the evening, the fishermen sat by the boats. An old fisherman named Pak Jaya told stories.

"Long ago," he said, "sailors said they saw a mermaid. A lady in the water, holding her baby. Half woman, half fish."

Momo's eyes went wide. "A real mermaid? Here?"`}},{id:`p02`,text:{"en-US":`Pak Jaya smiled. "Come with me tomorrow morning. Very early. And we will see."

Momo could hardly sleep.

The next morning, before the sun was fully up, they went out on a small boat. The water was flat and quiet. The sky was pink.

Momo leaned over the side and watched. She waited and waited.

"Pak Jaya," she whispered, "where is she?"

"Shhh. Look there."`}},{id:`p03`,text:{"en-US":`Something moved under the water. Then, slowly, a head came up.

Momo held her breath.

But it was not a lady with long hair. It was a big, round, grey animal with a wide face and a small mouth. It took a big breath — phoooo — then went back down.

Momo's shoulders dropped. "Oh. It's not a mermaid."`}},{id:`p04`,text:{"en-US":`"No," said Pak Jaya. "That is a dugong. But listen. That animal is the mermaid."

Momo turned around. "What?"`}},{id:`p05`,text:{"en-US":`"Long ago, sailors saw this animal come up to breathe," he said. "They saw its tail, shaped like a fish tail. And they saw mother dugongs holding their babies while they came up for air. From far away, it looked like a lady holding a child. So they told stories about mermaids."

Momo looked back at the water. "So the mermaid story started because of her?"`}},{id:`p06`,text:{"en-US":`"Yes," said Pak Jaya. "In our language we call her duyung. And that is why mermaid is called putri duyung."

The dugong came up again, closer this time.

"Hello," she said. "My name is Duyu. I heard someone calling me a mermaid."

Momo laughed out loud. "Are you one?"

"I am something better," said Duyu. "I am real."

Momo grinned.

"Duyu, why do you keep coming up like that?"`}},{id:`p07`,text:{"en-US":`"Because I have to breathe air, just like you," said Duyu. "I am not a fish. I am a mammal. I have lungs. So I must come up, take a breath, and go down again."

"Like me when I swim!" said Momo.

"Yes. And when I was a baby, I drank my mother's milk," said Duyu. "Fish do not do that. But you and I do."`}},{id:`p08`,text:{"en-US":`Momo touched her own chest. "We are the same kind, then."

"A little bit," said Duyu kindly.

Then Duyu went down again. Momo looked over the side and saw her moving slowly along the bottom of the sea, where green plants grew like a lawn.

"What is she doing?" asked Momo.`}},{id:`p09`,text:{"en-US":`"Eating breakfast," said Pak Jaya. "That green field is seagrass. Dugongs eat it all day. That is why people call them sea cows. They graze, just like cows in a field."

Momo watched. Behind Duyu was a long clean line in the green, where she had eaten.

"She's mowing the grass!" said Momo.

Pak Jaya laughed. "Exactly."`}},{id:`p10`,text:{"en-US":`They stayed a little longer. Then Duyu came up one more time, took a breath, and slipped away into the deeper water.

"Bye, Duyu," said Momo softly.

On the way back, the sun was up and the water shone.

"Pak Jaya," said Momo, "at first I was sad it wasn't a mermaid."

"And now?"`}},{id:`p11`,text:{"en-US":`Momo thought about it. "Now I think it is better. A mermaid is a story. But Duyu is really down there. Right now. Eating grass."

Pak Jaya nodded slowly. "That is a good way to see it."

That night, Momo sat on the porch with Dad and told him everything.

"So the mermaid is real," she said. "Just not the way people said."

Dad smiled. "You found the true story."`}},{id:`p12`,text:{"en-US":`Later, in bed, Momo listened to the waves outside. Shhh. Shhh.

She thought about the dark, quiet sea, and a slow grey animal moving along a green field at the bottom, eating her breakfast.

And Momo fell fast asleep.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Dugongs are the real animals behind mermaid stories. Long ago, sailors saw them come up to breathe while holding their babies and thought they were half-human. In Indonesian they are called duyung.

2. A dugong is a mammal, not a fish. It breathes air with lungs and must come to the surface, and baby dugongs drink their mother's milk.

3. Dugongs eat seagrass growing on the sea floor, which is why they are also called sea cows. They leave a clear trail behind them as they graze.`}}],activityIds:[`ocean_duyu_q1`,`ocean_duyu_q2`,`ocean_duyu_q3`]},{id:`jungle_flipsy`,title:{"en-US":`Momo and Flipsy the Bat`},worldId:`jungle`,friendIds:[`flipsy`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-flipsy-the-bat.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo was staying at Grandpa's house in the village. After dinner, Grandpa picked up a torch and a basket.

"Come with me," he said. "I want to show you something. But we must be quiet."

Momo put on her sandals and her little jacket. She took Grandpa's hand, and they walked out into the dark.`}},{id:`p02`,text:{"en-US":`The night was full of sounds. Crickets went cree-cree-cree. A frog went gwok. Somewhere, a gecko went tok-kay.

They stopped at the edge of Grandpa's orchard.

"Look up," whispered Grandpa. "Those are my durian trees."`}},{id:`p03`,text:{"en-US":`Momo looked up. The trees were tall and dark. Among the leaves, she could see big, pale flowers, opening in the night.

"Flowers at night?" said Momo. "Flowers are for the daytime."

"Not these ones," said Grandpa. "Durian flowers only open when the sun goes down."

Whoosh.

Something swooped over their heads. It was dark and quick and soft.

"A bird!" said Momo.`}},{id:`p04`,text:{"en-US":`"Hm," said Grandpa, with a little smile. "Is it?"

Whoosh. It came back. It landed on a branch, hung itself upside down, and looked straight at Momo.

It had a furry face, a pointy nose, and big round ears. It also had a cheeky grin.

"Good evening!" it squeaked. "I'm Flipsy. I'm a bat. Mind if I hang around?"

Momo burst out laughing. "Hello, Flipsy. You're upside down!"

"You're the one who's upside down, from here," said Flipsy.`}},{id:`p05`,text:{"en-US":`Momo thought about it. She tilted her head all the way to one side. Then she giggled again.

"Flipsy, you aren't a bird. You've got fur!"

"Right!" said Flipsy, pleased. "I'm a mammal, like you and your grandpa. My mum fed me milk when I was a baby. And I'm the only mammal in the whole world that can really fly, with wings!"`}},{id:`p06`,text:{"en-US":`He spread his wings wide. They were thin and stretchy, like skin between long fingers.

"Wow," said Momo. "But it's so dark. You must be blind, because everybody says bats can't see."

"Ha!" said Flipsy. "I can see just fine. Everybody gets that wrong. I have eyes, and I use them."

"Then how do you fly in the dark without bumping into things?"`}},{id:`p07`,text:{"en-US":`"I have a secret trick," said Flipsy. "I make tiny squeaks, too high for you to hear. The squeaks bounce off things and come back to my ears. That tells me where the tree is, and the branch, and the fruit. It's called an echo."

Momo shouted a quiet "Hello!" at the trees. After a moment, she thought she could hear it come back.

"An echo!" she whispered.

"Just like that," said Flipsy. "Only mine is much smarter."`}},{id:`p08`,text:{"en-US":`"Why are you in Grandpa's orchard?" asked Momo.

"Dinner," said Flipsy. "These flowers are full of sweet nectar. I drink it. And while I'm busy drinking, yellow dust from the flower sticks to my fur. When I fly to the next flower, some of it falls off. That's how the flowers make fruit."

Grandpa nodded. "That's true, Momo. Bats help my durian trees. Without bats, there might be no durian."`}},{id:`p09`,text:{"en-US":`Momo's eyes went wide. "Flipsy, you're helping Grandpa!"

"Of course," said Flipsy, grinning. "I'm a night worker. It's a good job."

Momo grinned back. "Thank you, Flipsy."

"You're welcome. But now I must go. Lots of flowers to visit tonight!"

Whoosh. Off he went into the dark.`}},{id:`p10`,text:{"en-US":`On the way home, Momo wanted to say hello to every bat in the sky.

"Should we try to touch them?" she asked.

"No," said Grandpa. "Bats are wild animals. We say hello from far away and let them get on with their work."

"Okay," said Momo. She waved at the sky. "Bye, Flipsy! Bye, all bats!"`}},{id:`p11`,text:{"en-US":`Back at the house, Momo washed her hands and put on her pyjamas. Grandpa tucked her in.

Through the open window, she heard crickets, frogs, and sometimes a soft whoosh of wings.

"I used to think nights were just for sleeping," she mumbled.

"Some people sleep," said Grandpa. "And some work."

Momo smiled. Outside, the bats flew from flower to flower under the stars, and Momo fell asleep to the sound of the village night.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Bats are the only mammals that can really fly. They have fur, they feed their babies milk, and their wings are made of thin, stretchy skin stretched between long fingers.

2. Bats are not blind. They can see, and many bats also make high squeaks and listen for the echoes, which helps them find their way in the dark.

3. Some bats help flowers make fruit. Fruit bats drink nectar from night flowers, like durian flowers. Pollen sticks to their fur and travels to the next flower.`}}],activityIds:[`jungle_flipsy_q1`,`jungle_flipsy_q2`,`jungle_flipsy_q3`]},{id:`jungle_gogo`,title:{"en-US":`Momo and Gogo the Gorilla`},worldId:`jungle`,friendIds:[`gogo`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-gogo-the-gorilla.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday, Momo went to the zoo with Grandma.

At the gate, there was a big poster. On it was a huge ape with a wide open mouth, standing on a tall building.

Momo stopped walking. She held Grandma's hand tight.

"Grandma," she whispered, "is that here? Is that animal in the zoo?"`}},{id:`p02`,text:{"en-US":`Grandma looked at the poster and smiled. "That one is from a movie. It is not real. Someone made it up. But real gorillas do live here."

"Are real ones like that?" asked Momo.

"Let's go and see," said Grandma.`}},{id:`p03`,text:{"en-US":`They walked to a big green area with trees, grass, and thick glass. And there, sitting quietly on the grass, was a huge gorilla. His arms were big. His back was grey, like silver.

He was eating leaves. Chew. Chew. Chew.

"Hello," said the gorilla. "My name is Gogo."

Momo stayed close to Grandma. "Are you... King Kong?"`}},{id:`p04`,text:{"en-US":`Gogo laughed a low, soft laugh. "No. That one is a story. I am a real gorilla. And real gorillas eat leaves, stems and fruit. No buildings. No shouting. Just leaves."

Momo looked at the pile of green leaves next to him. She let go of Grandma's hand a little.

"Why is your back grey?" she asked.`}},{id:`p05`,text:{"en-US":`"Because I am a grown-up," said Gogo. "When a boy gorilla grows up, the hair on his back turns silver. So people call me a silverback. It is like grandpa's grey hair."

Grandma touched her own grey hair and laughed. "Then I am a silverback too."

Momo giggled.`}},{id:`p06`,text:{"en-US":`Then, behind Gogo, a small gorilla climbed onto its mother's back and held on tight. The mother walked, and the baby rode along.

"That's like a piggyback ride!" said Momo.

"That is how our babies travel," said Gogo. "It is safe up there."

Then something happened.

Gogo stood up tall. He lifted his hands. And he began to beat his chest.

Pok! Pok! Pok! Pok!`}},{id:`p07`,text:{"en-US":`The sound was loud. Momo jumped back and hid behind Grandma's legs.

"He's angry! He wants to fight!" she cried.

A zookeeper named Miss Wina was nearby. She crouched down next to Momo.

"Watch what happens next," she said gently.

Momo peeked out. Another gorilla had come close. But he did not fight. He heard the sound, looked at Gogo, then turned and walked away calmly.

Nothing happened at all.`}},{id:`p08`,text:{"en-US":`"See?" said Miss Wina. "Beating the chest is not fighting. It is talking. Gogo is saying, 'I am big, this is my spot.' The other gorilla heard him and said okay. So now nobody has to fight."

Momo came out from behind Grandma. "So the loud noise... stops fighting?"

"Yes," said Gogo. "It saves everyone a lot of trouble."`}},{id:`p09`,text:{"en-US":`Momo laughed. "I thought you were the scariest animal here. But you are just talking loudly."

Then Miss Wina said, "Momo, would you like to know how I tell the gorillas apart?"

"By their faces?" asked Momo.

"By their noses," said Miss Wina.

She showed Momo a photo card. On it were close-up pictures of gorilla noses. Each one had different little lines and wrinkles.`}},{id:`p10`,text:{"en-US":`"Every gorilla has its own nose pattern," she said. "No two are the same. Just like your fingerprints."

Momo held up her hand and looked at her fingertips. She saw tiny curved lines.

"Mine are different from everybody's?" she asked.

"From everybody in the whole world," said Grandma.

Momo stared at her own fingers for a long time.`}},{id:`p11`,text:{"en-US":`Before they left, Momo waved. "Bye, Gogo! Sorry I was scared of you."

Gogo lifted one big hand. "That is alright. Now you know me."

At home that evening, Momo pressed her finger onto an ink pad and made a fingerprint on paper. Then she drew a gorilla nose next to it.`}},{id:`p12`,text:{"en-US":`She showed it to Grandma. "This is me. And this is Gogo. Both are only one in the world."

Grandma put the paper on the fridge.

At bedtime, Momo lay under her blanket and looked at her fingertips one more time in the dark.

"Grandma," she whispered, "the movie one was scary. But the real one was nice."

"Real animals often are," said Grandma.

And Momo fell asleep, still holding her own hand.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Gorillas eat plants. They mostly eat leaves, stems, and fruit, and they are much gentler than movies make them look.

2. Beating the chest is a message, not a fight. The loud sound tells other gorillas "I am here," so they can walk away instead of fighting.

3. Every gorilla has its own nose pattern, with lines that no other gorilla has — just like human fingerprints.`}}],activityIds:[`jungle_gogo_q1`,`jungle_gogo_q2`,`jungle_gogo_q3`]},{id:`treehouse_gurgle`,title:{"en-US":`Momo and Gurgle the Tummy`},worldId:`treehouse`,friendIds:[`gurgle`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-gurgle-the-tummy.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Sunday, Momo did not feel well.

Her forehead was warm. Her tummy felt wobbly, like jelly on a plate. She lay on the sofa, wrapped in her softest blanket, with her teddy tucked under her chin.

"Mom," she said in a small voice, "I'm hungry. Can I have a snack?"`}},{id:`p02`,text:{"en-US":`Mom sat down next to her and stroked her hair. "Not yet, sweetheart. Your tummy isn't feeling well, and it needs a little rest first. Let's wait and see how you feel in a while. But you can have a tiny sip of water."

Momo took a sip from her cup with the straw. It was cool and clean.`}},{id:`p03`,text:{"en-US":`"But I want my crackers," she sighed. "They are right there in the cupboard."

"They'll still be there," said Mom, with a gentle smile. "They aren't going anywhere."`}},{id:`p04`,text:{"en-US":`Momo lay very still. The house was quiet. The clock went tick, tick, tick.

Then, from somewhere under her blanket, came a sound.

Grrrrgle... bloop.

Momo lifted her blanket and looked at her tummy.

"Was that you?"

Grrrrgle, said her tummy. "Yes. Hello. It's me, Gurgle."

Momo gasped. "My tummy can talk!"`}},{id:`p05`,text:{"en-US":`"Only when I'm tired," said Gurgle, in a bubbly, sleepy voice. "I'm very tired today. I've been working extra hard."

"Working? You're just a tummy."

"Just a tummy?" said Gurgle, sounding a bit offended. "I'm a very busy tummy. Every day, I help turn your food into energy. And today, I need a break."`}},{id:`p06`,text:{"en-US":`"But I'm hungry, Gurgle," said Momo. "I want a snack. You should let me have one."

"I know you're hungry," said Gurgle kindly. "But if I have to work too soon, I'll get cross. We have to be patient. A tired tummy likes quiet and small sips, and then a little bit of simple food when it's ready. Not a whole party."

"How long will it take?"`}},{id:`p07`,text:{"en-US":`"Not very long, if we rest. Resting is the best medicine for me."

Momo sighed. She had been so sure that a snack would make her feel better. She had been wrong. A snack could wait, and a rest could help.

"Okay," she said. "I'll rest."`}},{id:`p08`,text:{"en-US":`"Gurgle," she said, after a while. "Why is my head so warm?"

"Ah," said Gurgle. "That's because your body is busy. It's fighting some tiny germs."

"Germs!" said Momo, wrinkling her nose.`}},{id:`p09`,text:{"en-US":`"Don't worry. You have a team of helpers inside you. They are called white blood cells. They're tiny, much too tiny to see. They travel all around your body, and when they find germs, they tell them to go away."

"A team of tiny helpers!"`}},{id:`p10`,text:{"en-US":`"Exactly. And sometimes, when they are working very hard, your body gets a bit warm. That's one way a body fights. So when your head is warm, grown-ups can tell that your helpers are at work. That's why Mom checks with the thermometer."

Momo closed her eyes. She imagined a team of very small helpers, wearing very small helmets, marching all around inside her.

"Thank you, little helpers," she whispered.`}},{id:`p11`,text:{"en-US":`The afternoon went by slowly. Momo drank a few more sips of water. She closed her eyes and listened to the rain starting up outside, pit, pat, pit, pat.

"Gurgle," she mumbled, getting sleepy, "why do I feel so tired?"`}},{id:`p12`,text:{"en-US":`"Because your body is using all its energy to get better," said Gurgle. "That's why sleeping helps. When you rest, your body can use its energy for healing. It's like when Mom turns off the TV so the washing machine can finish."

"Hmm," said Momo.

"Sleep well, Momo. I'll be quiet now."

Grrrgle, whispered the tummy, and then it was still.`}},{id:`p13`,text:{"en-US":`When Momo woke up, the room was golden. Her forehead felt cooler, and her tummy felt calmer. It no longer felt like jelly on a plate. It felt a little bit like a normal tummy.

"Mom," she said. "I think I'm better."

Mom touched her forehead and smiled. "You are much cooler. Let's see how your tummy feels. Would you like a little bit of plain rice porridge?"`}},{id:`p14`,text:{"en-US":`Momo thought about it. She put her hand on her tummy and waited.

Grrrgle, said Gurgle, very softly, which meant, "Yes. A small bowl is fine."

"Yes, please," said Momo.

Mom brought a small bowl of warm porridge, and Momo ate it slowly. One spoon, then a little rest. Another spoon, then a little rest.

"Mom, I'm not having my crackers yet, am I?"`}},{id:`p15`,text:{"en-US":`"Not today. But maybe tomorrow, if your tummy says yes."

"Okay," said Momo. "They'll wait for me."

She took a crayon and a piece of paper, and she drew a picture of her crackers, with a smiley face on each one. At the top, she wrote, in wobbly letters: SNACK PARTY. WHEN GURGLE SAYS YES.

Then she tucked the picture under her pillow, and fell asleep again.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. Your body has tiny helpers called white blood cells. They are too small to see, and they travel around your body to fight germs.

2. A warm forehead can mean your body is working hard. Grown-ups use a thermometer to check how warm you are.

3. Rest helps your body heal. When you're sick, sleeping and resting give your body energy to get better, and a tired tummy likes small sips and gentle food, a little at a time.

A note for grown-ups: this is a story, not medical advice. For what your child can eat or drink, and when, please follow your doctor's guidance. If there is a high fever, vomiting that keeps going, very little drinking or peeing, or you are worried, please call your doctor.`}}],activityIds:[`treehouse_gurgle_q1`,`treehouse_gurgle_q2`,`treehouse_gurgle_q3`]},{id:`ocean_hermie`,title:{"en-US":`Momo and Hermie the Hermit Crab`},worldId:`ocean`,friendIds:[`hermie`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-hermie-the-hermit-crab.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Sunday morning, the tide was low, and the beach was huge.

"The sea has gone away!" said Momo. She stood at the edge of a long, flat stretch of wet sand, with her bucket and her little spade. "Where did it go?"`}},{id:`p02`,text:{"en-US":`"It's only out for a while," said Dad. "The sea comes in and goes out twice a day. It's called the tide. When it goes out, we can see all sorts of things on the sand."

"What kind of things?"

"Shells. Starfish. Tiny creatures in the rock pools. But we only look. We leave everything where it is."

Momo nodded. "Look with eyes, not with hands."

"Good girl," said Mom, smearing a bit of sunscreen on Momo's nose.`}},{id:`p03`,text:{"en-US":`Momo wandered along the water's edge, her feet leaving little prints. The sun was warm. The sand was cool and wet. Waves went shhh... shhh... far off.

Then she saw it. A shiny shell, spiral and cream-coloured, with tiny brown spots. It was the prettiest thing she had ever seen.

"A shell!" said Momo. She picked it up. "I'll take it home and keep it on my shelf."`}},{id:`p04`,text:{"en-US":`The shell wiggled.

Momo nearly dropped it. She held it up to her eye.

A tiny pair of eyes on little stalks peeked out of the opening. Then two small claws. Then six legs, kicking in the air.

"Put me down!" cried a squeaky voice. "I'm moving house!"`}},{id:`p05`,text:{"en-US":`Momo gasped and carefully put the shell back on the sand, in exactly the same spot. "I'm sorry! I didn't know anybody lived inside."

The creature stopped wiggling. A little crab, with a soft orange body, peeped out.

"Thank you," he said, a bit out of breath. "I'm Hermie. I'm a hermit crab. And you almost took my home."

"I thought it was an empty shell. I'm sorry, Hermie."`}},{id:`p06`,text:{"en-US":`"Happens all the time," said Hermie, waving a claw. "People see the shell and don't see me."

Momo crouched down. "But... how come you live in a shell? Did you grow it, like a snail?"

"Ha!" said Hermie. "Everybody thinks that. No. A snail makes its own shell. I don't. I find an empty one, and I move in."

"You don't grow your own?"`}},{id:`p07`,text:{"en-US":`"Never," said Hermie. "That's what a hermit crab does. We borrow shells."

Momo's mouth fell open. She had been so sure the shell was part of him. She had been wrong, and she loved the surprise.`}},{id:`p08`,text:{"en-US":`"Why do you need a shell?" she asked. "Aren't you a crab? Crabs are hard."

"Most crabs are hard all over," said Hermie. "But a hermit crab has a soft tummy. The back part of my body is curled up and squishy, like a little roll. Without a shell, I'd get hurt very easily. So I carry my home on my back, and tuck my soft bits inside."`}},{id:`p09`,text:{"en-US":`Hermie shuffled out a little way. Momo saw the curl of his soft orange tummy before he popped back in.

"It's like wearing a coat," said Momo.

"A coat, a house, and a blanket, all in one," said Hermie happily.

"But what happens when you grow?"`}},{id:`p10`,text:{"en-US":`"Good question!" said Hermie. "That's the tricky bit. When I get bigger, my shell gets too tight. I have to find a bigger one. That's why I was moving house today."

"Did you find one?"

Hermie pointed a claw. A little way off was a larger shell, grey and spiral, lying on its side.

"There it is. I'm going to check it. Wait here!"`}},{id:`p11`,text:{"en-US":`Hermie scuttled over to the big shell. He tapped it with a claw, peeked in, and walked around it twice. He stepped back to look at it.

"Seems fine," he called. "A little dusty."

Then, quick as a flash, he slipped out of his old shell and into the new one. Pop! In an instant, he was back, carrying the big grey shell on his back.`}},{id:`p12`,text:{"en-US":`"It fits!" he shouted. "It's a perfect fit!"

"Wow!" said Momo. "You did it so fast."

"Do you know what happens next?" said Hermie, with a twinkle. "Somebody smaller will come along and find my old shell. They'll try it on. Maybe it'll fit them. Hermit crabs sometimes line up, and swap shells one after another, each moving into a bigger one."

"A line of crabs, all swapping houses?"

"Exactly. It's a very polite beach."

Momo laughed. She pictured a whole queue of crabs, each one wearing a different shell.`}},{id:`p13`,text:{"en-US":`"I must go," said Hermie. "The tide is coming back, and I have to find a good spot for the evening."

"Goodbye, Hermie."

"Goodbye, Momo. And thank you for putting me down gently. Most people don't."

Momo watched the little grey shell scuttle across the sand until it disappeared behind a rock.

She picked up her bucket and walked back to her parents. She told them everything.`}},{id:`p14`,text:{"en-US":`"Hermit crabs don't grow shells," she said. "They borrow them. And they swap!"

"I didn't know that," said Dad.

"Neither did I," said Mom.

"That's why we leave shells where they are," said Momo importantly. "Someone might be using them."

Dad squeezed her shoulder. "Best lesson of the day."`}},{id:`p15`,text:{"en-US":`Back on the beach, the sea was creeping in again, quietly, one wave at a time. Momo sat on the sand between her parents and watched the water cover her footprints. Somewhere under the rocks, a small crab in a grey shell was settling into his new house.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. Hermit crabs borrow their shells. They don't grow their own. They find empty shells and move in.

2. A hermit crab has a soft tummy. The back part of its body is soft and curled, so it needs a shell to protect it.

3. Hermit crabs move to bigger shells as they grow. Sometimes many crabs line up and swap shells, one after another. And that's why we leave shells where we find them.`}}],activityIds:[`ocean_hermie_q1`,`ocean_hermie_q2`,`ocean_hermie_q3`]},{id:`desert_hettie`,title:{"en-US":`Momo and Hettie the Hyena`},worldId:`desert`,friendIds:[`hettie`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-hettie-the-hyena.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Tuesday morning, Grandma took Momo to the zoo. They packed a picnic basket with rice balls, sliced cucumber, and two bananas.

"Where first?" asked Grandma.

"The monkeys!" said Momo. "No, the elephants! No, the..."

She stopped. From across the path came a strange sound.

Hee-hee-hee-hee-HAAA! Hoo-hoo-hoo!

Momo froze. "Who is laughing?"

"I don't know," said Grandma. "Let's go and look."`}},{id:`p02`,text:{"en-US":`They followed the sound to a fenced field with tall golden grass. Inside, a group of animals was resting in the shade. They had round ears, spotted fur, and thick necks. One of them was lying with her head up, looking straight at Momo.

Hee-hee-hee! Hoo-hoo-hoo!

Momo's face went hot. She stepped behind Grandma.

"She's laughing at me," Momo whispered. "She thinks I look silly."`}},{id:`p03`,text:{"en-US":`"Let's find out," said Grandma. "Hyenas are very good at saying hello. Why don't you say hello back?"

Momo took a deep breath. "H-hello?"

The animal got up, walked over to the fence, and tilted her head.

"Hello!" she said, in a gravelly, giggly voice. "I'm Hettie. Pleased to meet you!"`}},{id:`p04`,text:{"en-US":`"You can talk?" said Momo.

"To people who say hello nicely," said Hettie. "Hee-hee!"

"There! You're laughing again."

"Oh, that." Hettie waved a paw. "Everyone thinks I'm laughing at them. I'm not! It's how hyenas talk to each other. Sometimes it means 'hello'. Sometimes it means 'I'm excited'. Sometimes it means 'I'm a bit nervous'. When I saw you, I got a tiny bit nervous. You're new."`}},{id:`p05`,text:{"en-US":`Momo blinked. "You were nervous?"

"Of course!" said Hettie. "New people are exciting. And when I'm excited or shy, the giggles come out all by themselves. Hee-hee!"

Momo started to laugh too. "I was nervous too! I hid behind Grandma."

"See?" said Hettie. "We're the same. Giggles and hiding. Same thing."

Momo thought about that. She had been so sure that Hettie was laughing at her. She was wrong, and she felt a lot better.`}},{id:`p06`,text:{"en-US":`"Who are all the others?" asked Momo.

"My clan," said Hettie proudly. "That's our big family. We stay together. And in a hyena clan, the girls are in charge. The mums and aunties are bigger and stronger than the boys, and the boss of the whole clan is a female."

"Are you the boss?"`}},{id:`p07`,text:{"en-US":`"Not me," said Hettie. "My auntie, Big Hoo. She's over there, snoring. But I'm second boss, which means I get to make all the decisions that Big Hoo doesn't care about. Like where to nap."

Momo giggled. "You look a bit like a dog."

"Everyone says that!" said Hettie. "But guess what? Hyenas aren't really dogs. We're actually more like cousins of cats and mongooses. Surprise!"`}},{id:`p08`,text:{"en-US":`Momo's mouth fell open. "Cats! You don't look like a cat."

"Not on the outside," said Hettie, with a grin. "But on the inside, family is family."`}},{id:`p09`,text:{"en-US":`A zookeeper came to the field with a bucket. All the hyenas perked up.

"Lunchtime for us," said Hettie. "Meat today. It's what we eat. We hunt in the wild, too, working together. People think we only eat leftovers, but that's not true. Anyway, enjoy your picnic. Thanks for saying hello, Momo."

"Thank you, Hettie. I'm glad I said hello."

Hee-hee-hee! Hoo-hoo! said Hettie, and then she giggled all the way back to her clan.

This time, Momo giggled back.`}},{id:`p10`,text:{"en-US":`Grandma and Momo sat on a bench under a big tree and unpacked the picnic basket. The sun was warm and the grass was soft. Momo ate her rice ball and thought for a while.

"Grandma, if somebody laughs, it doesn't mean they're laughing at me."

"That's right," said Grandma. "Sometimes it's a hello. Sometimes it's nerves. Asking is always a good idea."`}},{id:`p11`,text:{"en-US":`Momo nodded and took a big bite of banana.

From across the zoo came a faraway sound.

Hee-hee-hee! Hoo-hoo!

"That's Hettie," said Momo happily. "She's saying hello to the whole zoo."`}},{id:`p12`,text:{"en-US":`Today I Learned

1. A hyena's laugh is how it talks. Hyenas make laughing sounds to say hello, to show they're excited, or when they feel nervous. It doesn't mean they're laughing at someone.

2. Hyena clans are led by females. The females are bigger and stronger than the males, and the boss of the clan is a female.

3. Hyenas are not dogs. They look a bit like dogs, but they are more closely related to cats and mongooses. They also hunt in the wild, not just eat leftovers.`}}],activityIds:[`desert_hettie_q1`,`desert_hettie_q2`,`desert_hettie_q3`]},{id:`treehouse_hikari`,title:{"en-US":`Momo and Hikari the Bullet Train`},worldId:`treehouse`,friendIds:[`hikari`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-hikari-the-bullet-train.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo was standing on a platform in Japan, holding Dad's hand.

Everything was very quiet and very neat. A voice said something gentle over the speakers. People stood in tidy lines behind marks painted on the floor.

"Which line is ours?" asked Momo.

"This one," said Dad. "Stand here. The door will open exactly here."`}},{id:`p02`,text:{"en-US":`Momo looked down at the mark, then up at the empty track. "How do they know where the door will be?"

"Because the train stops in exactly the same spot every time," said Dad.

Momo did not quite believe that.

Then, far down the track, something appeared.

It came fast. Very fast. Long and white and blue, with a nose that stretched out long and low, like a beak.`}},{id:`p03`,text:{"en-US":`It slid to a stop — and the door opened right in front of Momo's shoes.

Momo stared at the mark on the floor. Then at the door. Then at Dad.

"It worked," she whispered.

But Momo was still looking at the front of the train. She walked a few steps to see it better.

"Dad," she said slowly, "that nose looks like a bird."`}},{id:`p04`,text:{"en-US":`Dad raised his eyebrows. "Which bird?"

Momo thought hard. "The blue one that catches fish. The one with the long pointy beak."

"A kingfisher," said Dad.

"Yes! That one."

And then a voice came from the train itself.

"You are exactly right."

Momo spun around. "Who said that?"

"My name is Hikari," said the train. "And you just guessed my biggest secret. Most people never notice."`}},{id:`p05`,text:{"en-US":`Momo's mouth fell open. "I was RIGHT?"

"Long ago," said Hikari, "trains like me had round noses. And when we rushed into a tunnel, we pushed the air so hard that it came out the other end with a huge BOOM. It was terribly loud for the people who lived nearby."

"So what happened?" asked Momo.`}},{id:`p06`,text:{"en-US":`"One of the engineers loved watching birds," said Hikari. "He watched a kingfisher dive from the air into the water. Two different things — air and water — and yet the bird made almost no splash. He looked at its long, sharp beak and thought: what if a train had a nose like that?"

Momo looked at the long pointed nose again.

"They copied a bird," she said.`}},{id:`p07`,text:{"en-US":`"They copied a bird," said Hikari. "And the boom went away."

Momo was so proud of herself she could barely walk straight getting on board.

Inside, it was bright and clean and quiet. Momo found their seats and sat down.

Then she frowned. "Dad, we're facing the wrong way. We're going backwards."`}},{id:`p08`,text:{"en-US":`Before Dad could answer, a staff member came down the aisle. She pressed something with her foot, and the whole row of seats slowly turned around until it faced the other way.

Momo grabbed the armrests. "The chairs are turning!"

"So that everyone can face forward," said Hikari. "At the end of the line, they spin all my seats around before the next trip."`}},{id:`p09`,text:{"en-US":`Momo turned her head to look at every seat in the carriage. All of them now faced the same direction, like a class facing the teacher.

Then the train began to move. There was almost no sound.

Momo looked out the window. A house went past. Then a field. Then a bridge. Then another field.`}},{id:`p10`,text:{"en-US":`She tried to look at a single tree, but it was gone before her eyes could find it.

"Dad, everything is running away."

"That's because we're going very fast," said Dad. "Faster than cars on the highway. Much faster."

Momo pressed her nose to the glass and watched the fields blur into stripes of green.`}},{id:`p11`,text:{"en-US":`Later, at a big station, the train stopped and everybody got off. Momo watched through the window as a team of workers in bright uniforms rushed in with bags and cloths.

They bowed. Then they worked. They flipped seats, wiped tables, swept floors, straightened headrests. They moved fast but never bumped into each other.

Then they were done. They came out, lined up, and bowed again.

Momo looked up at the big clock. "That was so quick."

"About seven minutes," said Dad. "They do it after every single trip."`}},{id:`p12`,text:{"en-US":`That evening, Momo sat by the window again as the sky turned orange. The train hummed softly under her. It hardly rocked at all.

She thought about the kingfisher — a small blue bird diving into a river somewhere, making no splash at all.

And about how somebody looked at that bird and built this.

Her eyes started to close.`}},{id:`p13`,text:{"en-US":`"Dad," she mumbled, "I want to look at birds when I grow up."

"Then look at them," said Dad quietly.

And Momo fell asleep with her forehead against the cool glass, going three hundred kilometres an hour, without spilling a single drop of her juice.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. The bullet train's long nose was copied from a kingfisher's beak. The bird dives into water without a splash, and that shape stopped the loud boom the train used to make coming out of tunnels.

2. The seats on a bullet train can be rotated, so that every passenger faces the direction the train is travelling.

3. A team cleans the whole train in about seven minutes between trips, working together so the train can leave again on time.`}}],activityIds:[`treehouse_hikari_q1`,`treehouse_hikari_q2`,`treehouse_hikari_q3`]},{id:`mountain_hoofie`,title:{"en-US":`Momo and Hoofie the Horse at Bromo`},worldId:`mountain`,friendIds:[`hoofie`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-hoofie-the-horse-at-bromo.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Brrr. It was four o'clock in the morning, and it was still dark.

Momo sat in the back of a jeep, wrapped in a thick jacket, a scarf, and a woolly hat that Mom had pulled right down over her ears. Only her nose stuck out.

"Why are we going somewhere so early?" yawned Momo.`}},{id:`p02`,text:{"en-US":`"To see the sun come up from a mountain," said Dad. "We're going to Mount Bromo. It's a volcano!"

Momo sat up. "A volcano? Like in the picture book? With the lava?"

"Yes," said Mom. "But Bromo is calm, and we'll watch from a safe spot with lots of other families. Rangers are there to look after everyone."`}},{id:`p03`,text:{"en-US":`Momo thought about it. She decided that she was a little bit scared and a little bit excited, and that the two feelings fitted together quite well.`}},{id:`p04`,text:{"en-US":`The jeep bumped up a hill. At the top, the sky was black and full of stars. Everybody stood together on a wide viewpoint, stamping their feet to keep warm.

Then the sky began to change. First it turned dark blue, then purple, then pink, then orange.`}},{id:`p05`,text:{"en-US":`Far below, a wide grey plain appeared, and out of it rose three round mountains. The middle one had a thin trail of white smoke drifting from its top.

"There it is," whispered Dad.

"It's smoking," said Momo. "Is it cross?"`}},{id:`p06`,text:{"en-US":`After sunrise, they drove down onto the plain. Momo couldn't believe it. It was a sea of sand, wide and flat and grey, and the volcano stood right in the middle.

Waiting at the bottom was a small brown horse with a white nose and a bright red saddle blanket.`}},{id:`p07`,text:{"en-US":`"Good morning!" said the horse. "I'm Hoofie. I take visitors to the foot of the volcano. Hop up! I won't gallop. Promise."

Momo gasped. Dad was holding her, so she wasn't afraid. "You can talk!"

"Only to people who ask nicely," said Hoofie. "Walk on, please, Pak Wayan."

Pak Wayan, the horse's owner, smiled and led them across the sand. Clip-clop. Clip-clop.`}},{id:`p08`,text:{"en-US":`"Hoofie," said Momo, "the volcano is smoking. Is it cross?"

"Cross?" Hoofie laughed, and it sounded like a trumpet. "Bromo isn't cross. A volcano is a mountain with a hole at the top. Deep, deep underground, the rock is so hot that it melts. That melted rock is called magma. Sometimes it pushes up through the hole. Once it comes out, it's called lava."

"Is that the smoke?"`}},{id:`p09`,text:{"en-US":`"The white smoke is mostly steam and gas, escaping from the hole. It's like the lid of a pot, when the water is boiling."

Momo thought about Mom's soup pot. "So it's just breathing?"

"Just breathing," said Hoofie. "The rangers watch it every day, to make sure everyone stays safe. That's why we keep our distance."

"Are there lots of volcanoes?"`}},{id:`p10`,text:{"en-US":`"Oh yes," said Hoofie. "Indonesia has more volcanoes than any other country in the world. Over a hundred of them are active."

"A hundred!" said Momo. "That's more than I can count."

"Then you'll be counting for a long time," said Hoofie.`}},{id:`p11`,text:{"en-US":`At the bottom of the volcano, they got off the horse and looked up. A long staircase went up the side to the crater edge, but Dad said that was far enough for today.

Then Momo noticed something.

Across the hills, there were green patches of cabbages, carrots, and potatoes, all growing on the steep slopes.

"Hoofie! How can vegetables grow on a volcano?"`}},{id:`p12`,text:{"en-US":`"Ah, good question," said Hoofie. "That's one more thing volcanoes do. Over many, many years, the ash from volcanoes turns into soil that's full of goodness for plants. People who live nearby grow lots of vegetables in it. Some of those vegetables might be on your plate tonight."

Momo looked at the green slopes. "So the volcano isn't only hot and puffing. It helps feed people, too."

"Exactly," said Hoofie. "Even a mountain with a hot head can be a good neighbour."`}},{id:`p13`,text:{"en-US":`On the way back, the sun was high and the sand was warm. Momo patted Hoofie's neck.

"Thank you for the ride, Hoofie."

"My pleasure. Come back one day," said Hoofie. "And tell your friends the volcano is not cross."

"I will," said Momo.

That night, in a small cosy hotel, Momo had a big bowl of hot vegetable soup. It tasted extra good.`}},{id:`p14`,text:{"en-US":`"This came from the mountain, didn't it?" she said.

"Maybe," smiled Mom.

Momo snuggled into bed, still in her woolly hat, and was asleep before her head touched the pillow. She dreamed about a sea of sand and a small brown horse, clip-clop, clip-clop, all the way home.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. A volcano is a mountain with a hole at the top. Deep underground, rock melts into hot magma. When it comes out of the volcano, it is called lava.

2. Indonesia has more volcanoes than any other country. Over a hundred of them are active. Rangers watch them every day to keep people safe.

3. Volcano ash makes rich soil. Over many years, it helps plants grow well. That is why farmers near volcanoes can grow lots of vegetables.`}}],activityIds:[`mountain_hoofie_q1`,`mountain_hoofie_q2`,`mountain_hoofie_q3`]},{id:`mountain_hooky`,title:{"en-US":`Momo and Hooky the Reindeer with Blue Eyes`},worldId:`mountain`,friendIds:[`hooky`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-hooky-the-reindeer-with-blue-eyes.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`It was the winter holiday, and Momo was far, far from home. She was in Finland, in a snowy place called Lapland, where the trees wore white coats and the sky was pale pink and blue at midday.

"Brrr," said Momo. She wore a puffy suit, two pairs of socks, a fuzzy hat, and boots so big she walked like a penguin.

"Ready for the reindeer farm?" asked Dad.`}},{id:`p02`,text:{"en-US":`"Ready!" said Momo, with her breath coming out in little clouds.

A farmer in a thick red jacket met them at the gate. His name was Pekka. He had a big smile and a beard with icicles in it.

"Welcome," he said. "Come and meet the herd. But please walk slowly and use quiet voices."`}},{id:`p03`,text:{"en-US":`The reindeer stood in a snowy field, a whole herd of them, with thick, fluffy coats and big, soft noses. Their breath made clouds in the cold air. Some had antlers. Some didn't.

One of them walked over to the fence and stopped, right in front of Momo.

Momo looked up into its face. Then she gasped.

"Dad! Its eyes are blue!"

"So they are," said Dad, surprised.`}},{id:`p04`,text:{"en-US":`The reindeer blinked slowly. His eyes were a deep, shiny blue, like a patch of sky.

"Good morning," he said, in a gentle voice. "I'm Hooky."

Momo clapped her mittens together. "You can talk!"

"Only in winter," said Hooky. "When it's cold, I feel chatty."`}},{id:`p05`,text:{"en-US":`"Why are your eyes blue?" asked Momo. "I thought reindeer had brown eyes. Like deer in books."

"They are brown in some seasons," said Hooky. "In summer, my eyes are golden. In winter, they turn blue. My eyes change colour with the seasons."

"That's the same as the sky!"`}},{id:`p06`,text:{"en-US":`"Exactly. In winter, there is very little light here. A blue eye can catch the little light there is, and helps me see in the dark. In summer, there's lots of light, so my eyes go golden."

Momo stared. "Your eyes change colour like a chameleon?"

"Not quite as fast as a chameleon," said Hooky, a little proudly. "But yes. Slowly. Over the seasons."

"I was wrong," said Momo. "I thought they were always brown."

"Most people do. That's why I like to say hello."`}},{id:`p07`,text:{"en-US":`Hooky lowered his head and started pawing at the snow with one front hoof. Scrape, scrape, scrape. He dug a little hole, pushed his nose inside, and came up chewing.

"What are you eating?" asked Momo.

"Lichen," said Hooky. "It looks like a grey, crunchy moss. It grows under the snow. It's one of my favourite lunches."

"You dig for your lunch!"`}},{id:`p08`,text:{"en-US":`"With my hooves," said Hooky. "Look at them. Do you see how wide they are?"

Momo looked. Hooky's hooves were big and round, almost as wide as a dinner plate.

"They're enormous!"

"They work like snowshoes," said Hooky. "They spread out, so I don't sink into deep snow. And they're sharp around the edges, so I can scrape the snow aside to get to my lunch."

"Like a built-in spade," said Momo.

"Exactly!" said Hooky.`}},{id:`p09`,text:{"en-US":`Pekka brought a wooden sleigh to the fence. "Who wants a ride?" he asked.

Momo wriggled in. Dad climbed in beside her. A warm reindeer skin covered their laps, and a pair of reindeer stood ready to pull.

"Is Hooky pulling?" asked Momo.

"Not today," said Hooky. "I'm on my break. But I'll walk next to you."`}},{id:`p10`,text:{"en-US":`With a gentle jingle, the sleigh slid across the snow. Pale blue shadows stretched across the white field, and the sky was glowing pink at the edges. The runners made a soft shhhh on the snow.`}},{id:`p11`,text:{"en-US":`Hooky trotted next to them. "Here is another secret," he called. "Reindeer walk a long, long way every year. In some places, herds travel hundreds of kilometres, from winter places to summer places, and back again. It's the longest trip of any land animal."

"Even longer than a car trip?" asked Momo.

"As long as a very long car trip," said Hooky. "But on four feet."`}},{id:`p12`,text:{"en-US":`Momo's mouth fell open. She tried to imagine walking all the way from her home to a faraway city, and back again.

"That's a very big walk," she said.

"We take our time," said Hooky.`}},{id:`p13`,text:{"en-US":`When the ride was over, Pekka led them to a little wooden hut with a fire inside. Momo took off her wet mittens and held a cup of warm berry juice with both hands.

"Dad, did you know that reindeer eyes change colour?"

"I didn't," said Dad. "I learned that today."

"And their hooves are snowshoes."

"I know that now, too."

"And they walk really, really far."`}},{id:`p14`,text:{"en-US":`Dad smiled and tucked her hat down over her ears. "You've learned a lot, Momo."

Through the window, Momo could see Hooky standing in the field with the snow falling softly around him, his blue eyes shining. He lifted a hoof and waved.`}},{id:`p15`,text:{"en-US":`Momo waved back. Her fingers were warm, and the fire crackled. Outside, the sky turned from pink to deep blue, and the stars began to come out, one at a time.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. A reindeer's eyes change colour with the seasons. In summer they are golden, and in winter they turn blue. The blue helps reindeer see in the dim winter light.

2. Reindeer have wide hooves that work like snowshoes. The hooves spread out so reindeer don't sink in the snow, and they can scrape snow aside to find lichen to eat.

3. Reindeer travel very far. Some herds walk hundreds of kilometres each year, which is one of the longest trips of any land animal.`}}],activityIds:[`mountain_hooky_q1`,`mountain_hooky_q2`,`mountain_hooky_q3`]},{id:`treehouse_jacko`,title:{"en-US":`Momo and Jacko the Pumpkin Lantern`},worldId:`treehouse`,friendIds:[`jacko`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-jacko-the-pumpkin-lantern.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday evening, the whole neighbourhood was having a costume party. Strings of little lights hung over the street, and children ran around dressed as bees, astronauts, and dragons.

Momo wore a soft orange pumpkin costume with a green hat shaped like a stem. Mom had sewn it herself.

"Do I look like a pumpkin?" asked Momo, spinning.

"The best pumpkin I've ever seen," said Dad.

"Why do we dress up at Halloween?" asked Momo. "Is it because it's scary?"

"Good question," said Dad. "Let's find out."`}},{id:`p02`,text:{"en-US":`At the end of the street, a big carved pumpkin sat on the wall of Pak Hasan's gate. It had a wide, crooked grin and two triangle eyes. A little candle glowed inside.

It wasn't scary at all. It looked like it was laughing at a joke.

"Hello, Pumpkin," said Momo.`}},{id:`p03`,text:{"en-US":`"Hello, Pumpkin yourself!" said the carved face, in a warm, crackly voice. "I'm Jacko. I'm a jack-o'-lantern. That's a lantern made from a pumpkin."

Momo giggled. "You can talk!"

"Only on Halloween night," said Jacko. "It's my one night off from being a vegetable."

"A fruit," said Momo proudly. "Pumpkins are fruits. Tomtom told me."

"Quite right!" said Jacko. "Who's Tomtom?"

"A tomato."

"Excellent source."`}},{id:`p04`,text:{"en-US":`"Jacko, is Halloween scary?" asked Momo. "Everybody says it is."

"It sounds scary," said Jacko. "But it started as something much cosier. Sit down, and I'll tell you the story."

Momo sat on the wall. Dad sat next to her.`}},{id:`p05`,text:{"en-US":`"A very long time ago, more than two thousand years, there were people called the Celts. They lived in cold, green lands like Ireland. When summer ended, the harvest was gathered, the barns were full, and the days got shorter and darker."

"That sounds like a sad time," said Momo.`}},{id:`p06`,text:{"en-US":`"Not at all! They had a big festival to say thank you for the harvest and goodbye to summer. It was called Samhain, and you say it 'SOW-in'. They lit giant bonfires, cooked lots of food, and sat together to keep each other warm."

"Like a big family dinner," said Momo.

"Exactly like that," said Jacko.`}},{id:`p07`,text:{"en-US":`"And the costumes?"

"Well, people believed that on that night, wandering spirits might come by. So they wore costumes, so that any spirit would think they were one of them and move on."

Momo's eyes widened.`}},{id:`p08`,text:{"en-US":`"But that was a long, long time ago," said Jacko gently. "Nobody has met a spirit that way. Today, we dress up because it's fun. We're pretending, and so is everyone. Pretending is a lovely game."

Momo looked at her orange costume. "So I'm only pretending to be a pumpkin?"

"Yes," said Jacko. "But a very good one."

"What about you? Why do you have a light inside?"`}},{id:`p09`,text:{"en-US":`"Aha," said Jacko, and his crooked grin got wider. "That's the best part. Long ago in Ireland, people carved faces into turnips."

"Turnips? Not pumpkins?"

"Turnips! Hard little round roots. They put a glowing coal inside to make a lantern. A very tiring job. Then, when many Irish families moved far away to America, they found big, orange, soft pumpkins everywhere. Much easier to carve. So pumpkins became the lanterns."

"I thought it was always pumpkins," said Momo. "I was wrong."

"Most people think so," said Jacko. "Now you know the secret."`}},{id:`p10`,text:{"en-US":`Down the street, children were knocking on doors. Momo could hear the laughing.

"What are they doing?" she asked.

"That's trick-or-treating," said Jacko. "Children dress up and visit their neighbours, and the neighbours give them small treats. It comes from a very old custom of sharing food. It's mostly about being kind to the people who live near you."

"Can I go?"`}},{id:`p11`,text:{"en-US":`"You may," said Dad. "Let's go together and hold hands."

Momo turned to say goodbye.

"Thank you for the story, Jacko."

"Thank you for listening. Take a good look at my light before you go. Some people say it's the nicest bit of Halloween."

Momo looked at the little flame flickering inside the pumpkin. It made warm orange patterns on the wall. It was the cosiest thing she'd ever seen.`}},{id:`p12`,text:{"en-US":`Momo and Dad walked down the street together. At each door, Momo said "Happy Halloween!" and the neighbours smiled. Pak Hasan gave her a mandarin orange. Bu Rina gave her two biscuits. Nina's mum gave her a hug.

Back at home, Momo sat on the sofa in her pumpkin costume and shared her biscuits with Mom and Dad.`}},{id:`p13`,text:{"en-US":`"So, Halloween isn't scary," said Momo. "It's about the harvest, and lights, and being kind to your neighbours."

"That's the best way to say it," said Mom.

Momo looked out the window. Far down the street, Jacko's light glowed like a small, friendly star.

"Goodnight, Jacko," she whispered.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Halloween comes from a very old festival. More than two thousand years ago, the Celts celebrated the end of the harvest with bonfires, food, and togetherness. The festival was called Samhain.

2. The first jack-o'-lanterns were made from turnips. People in Ireland carved turnips. Later, people in America used pumpkins, because they were bigger and easier to carve.

3. Trick-or-treating is about sharing. It comes from old customs of visiting neighbours and sharing food, and now children dress up for fun.`}}],activityIds:[`treehouse_jacko_q1`,`treehouse_jacko_q2`,`treehouse_jacko_q3`]},{id:`jungle_kabo`,title:{"en-US":`Momo and Kabo the Buffalo`},worldId:`jungle`,friendIds:[`kabo`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-kabo-the-buffalo.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo travelled with Mom and Dad to a village in West Sumatra.

When they arrived, Momo stopped in the middle of the road and looked up.

The houses were not shaped like any house she had seen. Their roofs curved upward at both ends, sweeping up into sharp points, like something reaching for the sky.

"Mom, why are the roofs pointy like that?"`}},{id:`p02`,text:{"en-US":`"That's a Rumah Gadang," said Mom. "A big house. The shape means something."

"What does it mean?"

Mom smiled. "Tomorrow morning we'll go for a walk. Then you tell me."

Momo did not like waiting. But she waited.`}},{id:`p03`,text:{"en-US":`Early the next morning, they walked out past the houses to the rice fields. The air was cool and smelled like wet earth.

And there, standing in the mud, were huge grey animals with wide bodies and thick necks.

Momo stopped walking.

Because on their heads were two enormous horns, curving up and back, wide and sweeping.

She looked at the horns.`}},{id:`p04`,text:{"en-US":`Then she turned all the way around and looked back at the roof of the nearest house.

Then at the horns again.

"MOM!" she shouted. "THE ROOF IS THE HORNS!"

Mom laughed. "You found it."

"The houses are wearing buffalo horns!"`}},{id:`p05`,text:{"en-US":`"The people here have lived with buffalo for hundreds of years," said Mom. "The buffalo helped them work, and fed them, and so they built the horns into their houses."

Momo walked closer to the fence, still amazed.

One of the buffalo turned his big slow head toward her.

"Good morning," he said. "My name is Kabo."

"Your horns are on the houses," Momo told him, in case he didn't know.

"I have heard," said Kabo. "It is quite an honour."`}},{id:`p06`,text:{"en-US":`Then a farmer came and led Kabo out into the rice field, where the mud was deep and wet and soft.

Momo gasped. "He's going to sink!"

Kabo stepped in. The mud came up past his feet. But he did not sink. He walked forward steadily, step after step, pulling the plough behind him.`}},{id:`p07`,text:{"en-US":`Momo looked at Mom. "Why doesn't he go down? I went into mud once and I got stuck and lost my sandal."

"Look at his feet when he lifts one," said Mom.

Momo watched closely. When Kabo raised a foot out of the mud, his hoof opened wide — the two halves spread apart like a hand opening.

"It got bigger!" said Momo.`}},{id:`p08`,text:{"en-US":`"My hooves spread out when I put weight on them," said Kabo. "A wide foot doesn't sink. A narrow foot does. That is why I can work here and a horse cannot."

Momo pressed her own foot flat on the ground and spread her toes as wide as she could.

"I'm a buffalo," she announced.`}},{id:`p09`,text:{"en-US":`Later, Kabo rested in the shallow water at the edge of the field.

And then Momo saw something that made her frown.

Two white birds landed right on Kabo's back. They walked around on him. One pecked at his shoulder.

Momo was outraged. "Hey! Get off him! That's not your chair!"

Kabo did not move at all.

"Leave them," he said calmly. "They are helping me."

"They're standing on you!"`}},{id:`p10`,text:{"en-US":`"There are biting flies on my back," said Kabo. "I cannot reach them. My tail only goes so far. Those birds eat the flies. They get breakfast, and I stop itching."

One of the white birds looked up at Momo, then went back to work.

"So you help each other," said Momo.

"Every single day," said Kabo.`}},{id:`p11`,text:{"en-US":`Momo watched the birds walking up and down his broad grey back like it was a field of their own.

"That's a good deal," she said.`}},{id:`p12`,text:{"en-US":`In the evening, the buffalo came home along the road, walking slowly in a line, with mud drying on their legs. The sky was orange behind them, and their big horns made dark shapes against it.

Momo sat on the steps of the house with a pencil and paper.

She drew a buffalo. Then above it, she drew the roof of the house.`}},{id:`p13`,text:{"en-US":`Then she held the paper up so both shapes lined up.

"Mom," she said. "Look. Same."

Mom looked at it for a long time.

"Keep that one," she said.`}},{id:`p14`,text:{"en-US":`That night, Momo lay on a mat with the window open. Frogs sang outside. Somewhere in the dark, the buffalo were sleeping in their pens.

Momo thought about wide feet that open up so you don't sink, and birds who eat your flies for you, and a whole village of houses shaped like the animal that helped build it.

And then she was asleep.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. A buffalo's hooves spread wide apart when it steps down. A wide foot does not sink, which is why buffalo can work in deep, wet mud where other animals cannot.

2. White birds ride on buffalo and eat the biting flies on their backs. The bird gets food, and the buffalo stops itching, so both are helped.

3. The curved roofs of Rumah Gadang houses in West Sumatra are shaped like buffalo horns, because buffalo have worked alongside the people there for hundreds of years.`}}],activityIds:[`jungle_kabo_q1`,`jungle_kabo_q2`,`jungle_kabo_q3`]},{id:`jungle_kapi`,title:{"en-US":`Momo and Kapi the Capybara`},worldId:`jungle`,friendIds:[`kapi`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-kapi-the-capybara.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`At the wildlife park, Momo and Kiko ran ahead of Aunt Rina toward a big pond with grass all around it.

And there, lying in the mud at the edge of the water, was the strangest pile of animals Momo had ever seen.`}},{id:`p02`,text:{"en-US":`A huge brown animal, shaped a bit like a giant guinea pig, was lying flat on its side. On its back sat a bird, calmly preening its feathers. Next to its head, a small turtle was resting against its leg. And curled up against its round belly was a rabbit, fast asleep.

Momo stopped so fast that Kiko bumped into her.`}},{id:`p03`,text:{"en-US":`"Aunty," she whispered. "Is that a zoo mistake? Did all the animals escape into the wrong cage?"

Aunt Rina laughed. "No mistake. That's exactly where they want to be."

The big brown animal opened one eye, looked at them without any hurry at all, and closed it again.

"Hello," it said, in the slowest, calmest voice Momo had ever heard. "My name is Kapi."

"Why is everyone sitting on you?" asked Momo.

"They like it here," said Kapi. "I don't mind."`}},{id:`p04`,text:{"en-US":`Momo crept a little closer, careful not to wake the sleeping rabbit.

"But you're so big," she said. "Aren't you scared of them? Or annoyed?"

"Why would I be?" said Kapi.

"Because at my house, if a bird landed on the cat, the cat would run away," said Momo. "And you're bigger than a cat, and much bigger than a bird."`}},{id:`p05`,text:{"en-US":`"I'm not scared of much," said Kapi. "I'm big, but I'm gentle. And animals can feel that. So they come and sit near me, and I let them."

The bird on Kapi's back hopped down onto the mud and began pulling something small and wriggling out of the wet ground.`}},{id:`p06`,text:{"en-US":`"That's a good arrangement, by the way," said Kapi, still lying flat. "She eats the little insects that bite me. I don't have to move an inch, and my skin stops itching. Everyone wins."`}},{id:`p07`,text:{"en-US":`Then Kapi stood up — slowly, like getting up from a very comfortable nap — and walked toward the water.

Momo followed along the edge, staying on the grass.

Kapi stepped in and just kept walking, deeper and deeper, until only his nose, eyes, and the tips of his ears were above the water. The rest of him disappeared completely.

"He's sinking!" said Kiko.`}},{id:`p08`,text:{"en-US":`But Kapi did not sink further. He floated there calmly, blinking slowly, like a very content log.

"Why did your ears go up on top like that?" Momo called out.

"So I don't miss anything," said Kapi, his voice bubbling slightly. "My eyes, ears, and nose are all near the top of my head. I can hide almost my whole body underwater and still see, hear, and breathe perfectly well."`}},{id:`p09`,text:{"en-US":`Momo tried it in her head — imagining being almost completely underwater but still able to look around.

"That's like a submarine," she said.

"I've never driven one," said Kapi, "but I imagine it's similar."`}},{id:`p10`,text:{"en-US":`A little further along, Momo saw two other capybaras standing close together, one gently resting its chin on the other's back.

"Kapi, why do you all squash together like that? There's so much space here."

"We like being close," said Kapi. "We live in big families, and it feels safer and nicer together. If one of us hears something worrying, everybody knows about it straight away."`}},{id:`p11`,text:{"en-US":`Momo thought about her own family, all sitting close on the sofa at home in the evenings.

"We do that too," she said. "Except nobody sits on Dad's back."

"Give it time," said Kapi.`}},{id:`p12`,text:{"en-US":`Before they left, the little rabbit that had been sleeping on Kapi's belly woke up, stretched, and hopped away into the grass without a fuss. Kapi didn't seem to mind that either.

"You're very patient," said Momo.

"It doesn't cost me anything to be calm," said Kapi. "And it makes everyone's day a little nicer. Yours included, I think."

Momo smiled. "Mine included."`}},{id:`p13`,text:{"en-US":`That night, back at home, Momo lay very still in her bed, arms by her sides, trying to be as calm as Kapi.

Her little stuffed rabbit sat on her chest, right where a real rabbit might sit on a real capybara.

"I'm being a capybara," she told Mom.

"You're very good at it," said Mom, tucking the blanket around both of them.`}},{id:`p14`,text:{"en-US":`Momo breathed slowly, imagining warm mud, a gentle pond, and a whole pile of different animals all resting together because nobody felt like being afraid.

And, calm all the way through, she fell asleep.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Capybaras are known for being very calm, and many other animals — birds, turtles, even rabbits — feel safe resting near them or on top of them.

2. A capybara's eyes, ears, and nose are near the top of its head, so it can hide almost its whole body underwater while still seeing, hearing, and breathing.

3. Capybaras live in large family groups and like staying close together, which helps them feel safe and know quickly if something is wrong.`}}],activityIds:[`jungle_kapi_q1`,`jungle_kapi_q2`,`jungle_kapi_q3`]},{id:`jungle_kemi`,title:{"en-US":`Momo and Kemi the Chameleon`},worldId:`jungle`,friendIds:[`kemi`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-kemi-the-chameleon.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Dad took Momo to a reptile park on a warm afternoon. Glass tanks lined the walls, each one with a little paper sign.

They stopped at a tank with a small green lizard sitting very still on a branch. It had a tail curled up like a snail shell, and its skin looked bumpy, almost like it was covered in tiny leaves.

Momo leaned close to the glass.`}},{id:`p02`,text:{"en-US":`The lizard's left eye swiveled around and looked straight at her.

At the exact same moment, its right eye swiveled the other way, toward the back of the tank.

Momo jumped back. "Dad! Its eyes broke! They're pointing in TWO different directions!"

A keeper nearby, Pak Deni, laughed kindly. "Nothing's broken. That's exactly how a chameleon is supposed to look."`}},{id:`p03`,text:{"en-US":`"My name is Kemi," said the lizard, both eyes still pointed two different ways. "And yes, I know it looks strange. I can move each eye completely by itself. Right now I'm watching you with one eye, and watching a fly with the other."

Momo tried it. She looked at Dad with one eye and tried to look at the ceiling with the other.`}},{id:`p04`,text:{"en-US":`Her eyes just crossed and she went a bit dizzy.

"I can't do it at all," she said.

"Most things can't," said Kemi. "That's rather the point. I can check for danger behind me and look for lunch in front of me, both at the same time. Two eyes, two different jobs."`}},{id:`p05`,text:{"en-US":`Momo kept watching. Then, with no warning, something shot out of Kemi's mouth — a long pink blur — and snapped back in half a second later.

Momo blinked. "What was THAT?"

"My tongue," said Kemi, chewing. "There was a cricket on that leaf. There isn't anymore."

"But I didn't even see it happen!"`}},{id:`p06`,text:{"en-US":`"Nobody does," said Pak Deni. "A chameleon's tongue can shoot out faster than you can blink. And it can be longer than the chameleon's whole body."

"Longer than your WHOLE body?" said Momo.

"The tip is sticky, like glue," said Kemi. "It grabs the cricket, and I pull it straight back in. The whole thing is over before you finish saying 'cricket'."

Momo said "cricket" slowly out loud, trying to imagine it. It still felt impossible.`}},{id:`p07`,text:{"en-US":`Then Momo noticed something else. Kemi's green skin was slowly turning a deeper, darker shade, with a few orange patches appearing near his throat.

"Dad, look! He's hiding! He's turning the color of the branch so nothing can see him!"

"Try asking him," said Pak Deni, smiling, like he already knew the answer.

"Is that it, Kemi?" asked Momo. "Are you hiding?"`}},{id:`p08`,text:{"en-US":`"Not really," said Kemi. "People think that a lot. But mostly, I change color to show how I'm feeling, or because I'm warming up, or cooling down. Darker colors soak up more heat from the sun. And these orange patches mean I'm a little annoyed that you keep tapping the glass."

Momo pulled her hand back from the glass, surprised. "I didn't know I was bothering you!"`}},{id:`p09`,text:{"en-US":`"Now you do," said Kemi, and the orange patches slowly faded as he calmed back down.

"So the colors are like your face," said Momo. "Telling us how you feel."

"Exactly like that," said Kemi. "Just with more orange than most faces."`}},{id:`p10`,text:{"en-US":`Before they left, Momo watched Kemi for a long while. His body stayed almost perfectly still, but his eyes kept swiveling, one way and then the other, always watching, always checking.

"He's not lazy," Momo told Dad. "He's just watching two things at once."`}},{id:`p11`,text:{"en-US":`On the way home in the car, Momo tried the eye trick one more time, looking at the window with one eye and the car ceiling with the other. She just ended up squinting and laughing at herself in the mirror.

"I give up," she said. "I'll leave that one to Kemi."`}},{id:`p12`,text:{"en-US":`That night, lying in bed, Momo closed one eye, then the other, then both.

"Dad," she said sleepily, "if I was annoyed, would I turn orange?"

"No," said Dad, tucking the blanket around her. "You'd just tell me. That works too."

"That's slower than Kemi," said Momo.

"A little," said Dad. "But it still works."

Momo smiled, closed both eyes at the same time like a normal person, and drifted off to sleep.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. A chameleon can move each eye independently, looking in two different directions at the same time, which helps it watch for danger and food at once.

2. A chameleon's tongue can shoot out faster than a blink and can be longer than its own body, with a sticky tip that grabs insects instantly.

3. Chameleons mostly change color to show mood or to warm up and cool down, not just to hide. The color can be like a message about how they're feeling.`}}],activityIds:[`jungle_kemi_q1`,`jungle_kemi_q2`,`jungle_kemi_q3`]},{id:`treehouse_kong_at_the_museum`,title:{"en-US":`Momo and Kong at the Museum`},worldId:`treehouse`,friendIds:[],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-kong-at-the-museum.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Sunday afternoon, Dad had a surprise.

"We're going to the Movie Museum," he said. "And guess who lives there?"

Momo thought hard. "A princess?"

"Nope."

"A dinosaur?"

"Not this time," said Dad, smiling. "A giant gorilla. His name is Kong. People call him King Kong."

Momo's eyes grew as big as saucers. "A giant gorilla? Is he scary?"

"Let's go and find out," said Dad. "I'll hold your hand the whole way."`}},{id:`p02`,text:{"en-US":`The museum had a big glass door and a red carpet. Inside, it was dim and cool, and old movie posters covered the walls.

A guide in a bright blue vest came to meet them. "Welcome! I'm Pak Rio. Are you here to see Kong?"

"Yes," said Momo, very quietly.

"Follow me."`}},{id:`p03`,text:{"en-US":`They walked down a long hall. Momo held Dad's hand tightly. At the end of the hall, the ceiling went up and up, and in the middle of the room stood something enormous.

It was a gorilla as tall as a house, with dark fur and huge hands. Its head was bent down, as if it was looking right at Momo.

Momo took one step backwards. Then she stopped.`}},{id:`p04`,text:{"en-US":`The gorilla's eyes were brown and kind. It looked a bit sleepy, and a bit shy.

"Hello," said a deep, slow voice. "I'm Kong. Please don't be scared. I'm only a statue."`}},{id:`p05`,text:{"en-US":`Momo blinked. "You can talk?"

"Only to people who ask politely," said Kong. "And only after Pak Rio has gone to get his coffee."

Pak Rio winked and tiptoed off.

Momo took a step closer. "Are you really as big as a house?"`}},{id:`p06`,text:{"en-US":`"In the movie, I'm very big," said Kong. "That's what makes it exciting. But I'm made up, so I can be any size the film-makers want. Real gorillas are much smaller."

"How small?"

"A big gorilla stands about as tall as a grown-up person, and is a lot stronger. They are the biggest of all the apes. But nowhere near as big as a house."`}},{id:`p07`,text:{"en-US":`"I thought all gorillas were giants," said Momo. "I was wrong."

"Lots of people think so," said Kong. "That's a good thing about museums. You can find out."`}},{id:`p08`,text:{"en-US":`Momo looked around. Beside Kong's big foot was a glass case with a tiny model inside. It was a little gorilla made of rubber and fur, about as tall as a teddy bear.

"Who's that?"

"That's me," said Kong. "My first body."

"You're tiny!"`}},{id:`p09`,text:{"en-US":`"In the very first Kong movie, a long time ago, there were no computers. So the film-makers made a small model of me, with a metal skeleton inside. Then they did something clever."

"What?"

"They moved me a tiny bit. Then took a photo. Moved me a tiny bit more. Took another photo. They did it thousands and thousands of times."

Momo's mouth fell open. "Why?"`}},{id:`p10`,text:{"en-US":`"Because a movie is a lot of pictures, one after another, played very fast," said Kong. "When you play them quickly, I look like I'm moving all by myself. It's called stop-motion."

"Can I try?" asked Momo.`}},{id:`p11`,text:{"en-US":`Pak Rio came back, holding a tray. On the tray was a little clay bear, a camera, and a stack of cards.

"Want to make your own movie?" he asked.

Momo nodded so hard that her hair bounced.

She put the clay bear on the table. She moved it one little step, and Pak Rio clicked the camera. She moved it another step. Click. Another step. Click.`}},{id:`p12`,text:{"en-US":`After ten steps, Pak Rio showed her the pictures one after another, quickly. And there, on the little screen, was the bear, walking!

"It's walking!" shouted Momo. "I made it walk!"

"You made a movie," said Pak Rio.

"Well done," rumbled Kong, from high above. "You're a film-maker."

Dad took a picture of Momo grinning next to the clay bear.`}},{id:`p13`,text:{"en-US":`When it was time to leave, Momo walked up to Kong's enormous foot and put her small hand on it.

"Thank you, Kong. You're not scary at all."

"I never was," said Kong, with a smile in his voice. "I'm only big in movies. I'm gentle on the inside."

"I know," said Momo. "Me too."`}},{id:`p14`,text:{"en-US":`Outside, the sun was setting behind the buildings. Dad bought her a small ice cream, and they ate it on the steps of the museum.

"Dad," said Momo. "Do you know how the Kong movie works?"

"Tell me."

"A lot of tiny pictures, played very fast. And they moved him just a little bit every time."

Dad laughed. "I think you know more than me."`}},{id:`p15`,text:{"en-US":`"I know a lot," said Momo happily.

She finished her ice cream, and they walked home with the evening wind in their hair, past the lights coming on one by one.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. Real gorillas are not as big as a house. A big gorilla stands about as tall as a grown-up person. Gorillas are the biggest of all the apes, but King Kong is made up for the movies.

2. A movie is a lot of pictures played fast. When pictures are shown one after another very quickly, things on the screen seem to move.

3. Stop-motion makes models move. Film-makers move a small model a tiny bit, take a photo, and repeat thousands of times. That's how the first King Kong film made a model gorilla seem alive.`}}],activityIds:[`treehouse_kong_at_the_museum_q1`,`treehouse_kong_at_the_museum_q2`,`treehouse_kong_at_the_museum_q3`]},{id:`jungle_kuna`,title:{"en-US":`Momo and Kuna the Firefly`},worldId:`jungle`,friendIds:[`kuna`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-kuna-the-firefly.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo was staying at Grandma's house in the village.

After dinner, Momo was drawing at the table. The lamp above her was bright and warm.

Then — click — everything went dark.

The lamp went out. The whole house went out. The whole village went out.

"Grandma!" Momo grabbed the edge of the table. "I can't see anything!"`}},{id:`p02`,text:{"en-US":`"It is alright," said Grandma calmly. "The power went out. It happens here."

Grandma lit a small candle. The little flame made shadows dance on the wall.

Momo did not like it. "When will the light come back?"

"I don't know," said Grandma. "But come outside with me. I want to show you something. You can only see it when it is dark like this."`}},{id:`p03`,text:{"en-US":`Momo held Grandma's hand tightly and stepped outside.

At first she saw nothing. Only black shapes of trees.

Then she saw one.

A tiny green light, floating in the air.

Then another. And another. And then dozens of them, blinking on and off above the grass near the bushes.

Momo forgot to be scared. "Grandma! Little lights!"

"Kunang-kunang," said Grandma. "Fireflies."`}},{id:`p04`,text:{"en-US":`One of the lights came closer. It floated down and landed on the back of Momo's hand.

Momo froze. "Grandma, it will burn me! Lights are hot! The lamp is hot!"

"Feel it," said Grandma gently.

Momo did not move for a moment. Then, very carefully, she looked at the little glowing bug sitting on her hand.`}},{id:`p05`,text:{"en-US":`There was no heat at all. None. Just a soft green glow, cool as the night air.

"It's... cold," Momo whispered.

"Hello," said a small voice. "My name is Kuna."

Momo held very still. "You don't get hot?"`}},{id:`p06`,text:{"en-US":`"No," said Kuna. "My light is made inside my belly. It is a special kind of light with almost no heat. If my light were hot like a lamp, I would burn myself."

"That's the best light in the world," said Momo.

Kuna blinked twice, slowly. Then twice again.

"Why do you do that?" asked Momo. "On, off, on, off."

"I am talking," said Kuna.

"Talking?"`}},{id:`p07`,text:{"en-US":`"Fireflies talk with light," said Kuna. "Each kind of firefly has its own pattern. Some blink fast. Some blink slow. Some do two, then wait. When I blink my pattern, other fireflies like me know it's me. It's how we find each other in the dark."

Momo looked out at the field. Now she could see it: some lights blinked quickly, some slowly, some in little pairs.`}},{id:`p08`,text:{"en-US":`"They're all talking at once," she said.

"It is quite noisy out here," said Kuna. "You just can't hear it."

Momo laughed.

Then she looked closer at Kuna. "Are you a fly?"

"Everyone thinks so," said Kuna. "But no. I am a beetle."

"A beetle?" Momo tilted her head. "Like the hard shiny ones?"`}},{id:`p09`,text:{"en-US":`"Exactly like those," said Kuna. "I have hard wing covers, just like them. I am a beetle who carries a lantern."

Momo giggled. "A beetle with a lantern."

Kuna blinked once more, lifted off her hand, and floated back up into the dark to join the others.`}},{id:`p10`,text:{"en-US":`Momo and Grandma sat on the step and watched. Nobody talked for a long time. The night was warm. Frogs sang somewhere near the water.

Then, suddenly — click — every lamp in the house came on at once. Bright yellow light spilled onto the grass.

The little green lights disappeared from view.

"Ah, the power is back," said Grandma, standing up.`}},{id:`p11`,text:{"en-US":`"Grandma, wait," said Momo quickly. "Can we turn the lights off again? Just for a little while?"

Grandma looked at her, surprised. Then she smiled and went inside and switched them off.

The dark came back. And one by one, the tiny lights returned.

They watched together until Momo's eyes grew heavy.`}},{id:`p12`,text:{"en-US":`Later, in bed, Momo lay under the thin blanket with the window open. Outside, in the bushes, a few small green lights were still blinking.

On. Off. On. Off.

"Goodnight, Kuna," Momo whispered.

Somewhere out in the grass, a tiny light blinked twice.

And Momo fell asleep.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. A firefly's light is not hot. It is made inside the firefly's belly and gives off almost no heat, unlike a lamp.

2. Fireflies blink to talk to each other. Each kind has its own blinking pattern, so they can find each other in the dark.

3. Fireflies are beetles, not flies. They have hard wing covers like other beetles.`}}],activityIds:[`jungle_kuna_q1`,`jungle_kuna_q2`,`jungle_kuna_q3`]},{id:`treehouse_kuromi`,title:{"en-US":`Momo and Kuromi the Bunny`},worldId:`treehouse`,friendIds:[`kuromi`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-kuromi-the-bunny.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday afternoon, Momo went to Nina's birthday party. There were balloons, a big cake, and party hats in every colour.

"Happy birthday, Nina!" said Momo, giving her a present wrapped in yellow paper.

"Thank you!" said Nina. "Come and play."

But as Momo stepped inside, something under the sofa went rustle.

She peeked down.`}},{id:`p02`,text:{"en-US":`Two long ears were sticking out. They were white at the tips and black at the bottom. They twitched left. Then right. Then one went left, and the other went right, at the same time.

"Hello?" said Momo.

A small face popped out. It was a white bunny wearing a little black hood with a pink skull on the front.

"Hmph," said the bunny. She crossed her arms and tried to look tough. "I'm Kuromi. And I'm not scary. I just look like it."`}},{id:`p03`,text:{"en-US":`Momo had never seen a bunny with a skull on her hood before. For a moment, she felt a little nervous.

Then she remembered Hettie the hyena. Sometimes things look scary on the outside and are quite friendly on the inside. She decided to ask.

"Are you scary?"`}},{id:`p04`,text:{"en-US":`"No!" said Kuromi at once. Her ears flopped. "Well... a bit. When I'm in the mood. I'm a naughty bunny, you know. I like to play tricks."

"What kind of tricks?"

"Tiny ones," said Kuromi, and her eyes sparkled. "Like hiding a sock."

Momo giggled. "That's not very naughty."

"It's quite naughty," said Kuromi, offended. "Nobody can find their sock for ages."`}},{id:`p05`,text:{"en-US":`Just then, Nina called from the kitchen. "Momo, come and help with the party hats!"

Momo stepped away from the sofa. Behind her, Kuromi did a sneaky little hop.

When Momo looked back, the whole pile of party hats had vanished.

"Kuromi!" she said. "Where did the hats go?"

"Don't know," said Kuromi, in a very innocent voice. Her hood was full of lumps.

"Kuromi."`}},{id:`p06`,text:{"en-US":`"Fine," said Kuromi, and out of her hood tumbled one yellow hat, one pink hat, one blue hat, and three green ones. "I was only borrowing them."

Momo burst out laughing. "You can't just take other people's party hats. Nina is waiting."

Kuromi's ears drooped. "I know. I just wanted to join in. Nobody asks me to parties."`}},{id:`p07`,text:{"en-US":`Momo thought for a moment. She felt sorry for Kuromi.

"Tell you what," she said. "Say sorry to Nina, put the hats back, and I'll ask if you can come to the party."

"Really?"

"Really."

Kuromi took a breath. She hopped into the kitchen, put the hats on the table, and said in a tiny voice, "Sorry, Nina. I took your hats. I was being naughty."`}},{id:`p08`,text:{"en-US":`Nina looked at the bunny. Then she smiled. "Thank you for saying sorry. Would you like a hat?"

Kuromi's face lit up. "Yes, please!"

She picked a purple one and put it on top of her hood. It looked very good with the skull.`}},{id:`p09`,text:{"en-US":`At the party, everyone played pass-the-parcel. Kuromi sat by the door and listened with her big ears. They turned this way and that, like two little satellite dishes.

"Your ears move by themselves," said Momo.

"Of course," said Kuromi proudly. "Bunnies can turn each ear in a different direction, so we can listen to lots of places at once. It helps us hear if something's coming."`}},{id:`p10`,text:{"en-US":`"Is that why you heard the party hats?"

"I heard everything," said Kuromi. "And I can see almost all the way around me without turning my head. My eyes sit on the sides, so I just saw Nina's mum behind you, carrying the cake."

Momo spun around. Nina's mum was standing there, holding a chocolate cake.

"Wow," said Momo. "You really are a spy."

"A spy and a trickster," said Kuromi, very pleased.`}},{id:`p11`,text:{"en-US":`When the music started, everyone danced. Kuromi was too shy at first. Then, in the middle of the floor, she jumped straight up in the air, twisted, and kicked her feet.

"Wow!" said Nina. "What was that?"

"A binky," said Kuromi, a bit out of breath. "It's what happy bunnies do. When we're really, really happy, we leap and twist in the air."

"Do another one!"

Kuromi did. Then everybody tried to do a binky. Momo jumped so hard that her party hat fell off.`}},{id:`p12`,text:{"en-US":`At the end of the afternoon, Kuromi waved her paw. "Thank you for inviting me. I'm not sure I'll stop playing tricks. But I'll ask next time."

"That's a good start," said Momo.

"And Momo?"

"Yes?"

Kuromi hopped closer and whispered. "Check your left shoe."

Momo took off her shoe. Inside was a tiny sock, folded up neatly.

She laughed all the way home, with a slice of chocolate cake in a box and a very happy day behind her.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Bunnies can move each ear on its own. They can point their ears in different directions to listen to many places at once.

2. A happy bunny does a "binky". When a bunny is very happy, it leaps into the air and twists or kicks its feet.

3. Bunnies can see almost all around them. Their eyes are on the sides of their heads, so they can notice things coming from nearly every direction.`}}],activityIds:[`treehouse_kuromi_q1`,`treehouse_kuromi_q2`,`treehouse_kuromi_q3`]},{id:`jungle_lebi`,title:{"en-US":`Momo and Lebi the Honeybee`},worldId:`jungle`,friendIds:[`lebi`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-lebi-the-honeybee.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Grandma took Momo to visit her old friend Pak Harun, who kept bees.

His garden was full of flowers, and at the end of it stood rows of wooden boxes. Momo could hear them from the gate. A low, busy hum.

Mmmmmmmmmmm.

Momo stopped. "Grandma, bees sting."

"They can," said Grandma. "That's why Pak Harun has something for you."`}},{id:`p02`,text:{"en-US":`Pak Harun gave Momo a hat with a net that hung all the way down over her face, and a pair of soft gloves.

"Bees don't want to sting you," he said. "Stinging is the last thing they want to do. So we stay calm, and we move slowly, and we don't wave our arms. Can you do that?"

Momo nodded inside her net. "Slowly. No waving."`}},{id:`p03`,text:{"en-US":`Pak Harun lifted the lid of one box very gently. Then he pulled out a wooden frame, covered on both sides with bees.

Thousands of them. Walking, climbing, buzzing.

Momo held very still.

A single bee flew down and landed on the back of her glove.

"Hello," it said in a tiny, buzzy voice. "My name is Lebi."

Momo held her breath. "Please don't sting me."

"I'm far too busy for that," said Lebi.`}},{id:`p04`,text:{"en-US":`Momo looked closely at the frame. Most of the bees were working. But one of them was doing something odd.

It was walking in a straight line and wiggling its bottom from side to side as fast as it could. Then it looped around to the start. Then it did it again. Straight line, wiggle wiggle wiggle, loop back. Over and over.

"That one's broken," said Momo sadly. "It's dizzy."`}},{id:`p05`,text:{"en-US":`"That one," said Lebi, "is giving directions."

"Directions?"

"She found good flowers far away," said Lebi. "Now she's telling everybody how to get there. The way she points her wiggle shows which direction to fly. And the longer she wiggles, the further away the flowers are."

Momo watched. Other bees had crowded around the dancing one, touching her with their feelers.

"They're listening," said Momo.`}},{id:`p06`,text:{"en-US":`"Then they'll fly straight there," said Lebi. "Without anyone showing them the way."

"Bees can dance a map," Momo whispered to Grandma.

"Bees can dance a map," Grandma agreed.`}},{id:`p07`,text:{"en-US":`Then Pak Harun cut a small piece from the edge of the comb and held it out on a spoon. It was gold and dripping.

Momo lifted her net and tasted it.

It was the sweetest thing she had ever eaten. Warm and flowery.

"How much honey does one bee make?" she asked. "A whole jar?"`}},{id:`p08`,text:{"en-US":`Pak Harun smiled a little sadly and held up the tip of his little finger.

"About this much," he said. "One small drop. In its whole life."

Momo looked at the honey on the spoon. Then at the tiny tip of his finger.

"The whole life?"`}},{id:`p09`,text:{"en-US":`"The whole life," said Lebi, still sitting on her glove. "A jar of honey is the work of hundreds and hundreds of us. Flying and flying. Every single spoonful is a lot of bees."

Momo stopped eating. She looked at the spoon for a long time.

Then she ate the rest of it very, very slowly.`}},{id:`p10`,text:{"en-US":`As they walked back through the garden, Lebi flew beside Momo's net.

"Why do you pick those flowers?" asked Momo, pointing to a patch of yellow ones. "The red ones are prettier."

"You can't see what I see," said Lebi. "Those yellow flowers have lines on them. Like arrows. Pointing right to the middle, to where the sweet part is."`}},{id:`p11`,text:{"en-US":`Momo bent down and looked at the yellow flower. It was just plain yellow.

"There's nothing there."

"Not for your eyes," said Lebi. "Bees see a kind of light that people can't. To us, lots of flowers have hidden patterns that say land here."`}},{id:`p12`,text:{"en-US":`Pak Harun pulled out his phone and showed Momo a picture of the same kind of flower, taken with a special camera. In the photo, the middle of the flower was dark, like a bullseye.

"It's a target," said Momo. "The flower has a secret target."

"Only bees get to see it," said Pak Harun.`}},{id:`p13`,text:{"en-US":`That night, Grandma made Momo a warm cup of milk, and added a small spoonful of honey from the jar Pak Harun had given them.

Momo stirred it round and round.

She did not drink it quickly like she usually did. She held the cup in both hands and looked into it.

"Grandma," she said, "how many bees are in this cup?"`}},{id:`p14`,text:{"en-US":`Grandma thought about it. "A lot. More than you could count."

Momo sipped it slowly, thinking about a bee dancing a map in the dark hive, and another one flying all day to bring back one single drop.

When the cup was empty, she said, very quietly, "Thank you, bees."

Then she went to bed, warm and sweet all the way through, and fell asleep.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Bees dance to tell each other where the flowers are. The direction of the wiggle points the way, and the length of the wiggle shows how far to fly.

2. One honeybee makes only about one small drop of honey in its whole life, so a single jar of honey is the work of hundreds and hundreds of bees.

3. Bees can see a kind of light that people cannot. Many flowers have hidden patterns, like targets, that show bees where to land.`}}],activityIds:[`jungle_lebi_q1`,`jungle_lebi_q2`,`jungle_lebi_q3`]},{id:`space_luna`,title:{"en-US":`Momo and Luna the Moon`},worldId:`space`,friendIds:[`luna`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-luna-the-moon.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday night, Grandpa took Momo up a long, dark hill.

At the top stood a round white building with a silver roof. A tall man in a woolly hat waved them inside.

"Welcome," he said. "I'm Pak Bima. Tonight you get to look through the big telescope."

Momo stared up at it. It was as long as a tree trunk.`}},{id:`p02`,text:{"en-US":`"But first, a question," said Pak Bima. "Where does moonlight come from?"

Momo thought hard. "The Moon makes it. It's a big lamp in the sky."

"Hmm," said Pak Bima, smiling. "Go and look."`}},{id:`p03`,text:{"en-US":`He lifted Momo onto a stool and she pressed her eye to the telescope.

Then she gasped.

The Moon was right there. Big and grey and bumpy, glowing like a pearl. It was covered in round holes, hundreds of them, big and small.

"It's covered in bowls!" said Momo.

"Hello, Momo," said a soft, sleepy voice from the eyepiece. "I'm Luna."`}},{id:`p04`,text:{"en-US":`Momo jumped back. Then she leaned in again, very slowly. "You can talk?"

"Only when someone looks closely," said Luna.

"Luna, you're so bright. You must be the biggest lamp in the world."

Luna gave a gentle laugh. "I don't make any light at all. I'm a mirror."

"A mirror?"

"The Sun shines on me, and I bounce some of its light back to you. That's the glow you see."

Momo frowned. "I don't believe it. You look like a lamp."

"Then test it," said Luna.`}},{id:`p05`,text:{"en-US":`Pak Bima turned off the room light. It went completely dark.

He held up a plain white ball and shone a torch on it from one side.

One half of the ball glowed. The other half stayed dark.

"The ball has no light inside it," said Pak Bima. "It only shines where the torch hits it."

Momo looked at the ball for a long time.`}},{id:`p06`,text:{"en-US":`"So you're the ball," she said to Luna. "And the Sun is the torch."

"Exactly," said Luna. "I only shine where the Sun reaches me."

Momo grinned. "I was wrong. That's okay. Now I know."`}},{id:`p07`,text:{"en-US":`Momo looked through the telescope again.

"Why do you have so many holes?"

"They're called craters," said Luna. "Long ago, rocks flew through space and crashed into me. Each one left a hole."

"Does it hurt?"

"Not anymore," said Luna. "But here's the funny part. The holes never go away."

"Why not?"`}},{id:`p08`,text:{"en-US":`"On Earth, rain and wind smooth everything out. A footprint in the sand disappears in one night. But I have no air. No wind, no rain, nothing to wipe anything away. So every mark stays, for a very, very long time."

Momo thought about the beach, and her footprints, and how the waves always took them.

"Wait," she said. "Did people go to the Moon?"`}},{id:`p09`,text:{"en-US":`"A few did," said Luna. "They walked on me in big white suits."

"Then are their footprints still there?"

"Right where they left them," said Luna.

Momo was quiet. Somewhere far away, up on the Moon, there were footprints that nobody could wash off.

"That's the best thing I've ever heard," she whispered.`}},{id:`p10`,text:{"en-US":`When it was time to go home, Momo was nearly asleep on her feet. Grandpa carried her to the car.

As they drove down the hill, Momo looked out the window. The Moon was right there, bright and round.

She looked at the road. The trees rushed by. The houses rushed by. The Moon stayed exactly where it was.

"Grandpa," she mumbled, "the Moon is following us."`}},{id:`p11`,text:{"en-US":`"Is it?" said Grandpa.

Luna's sleepy voice floated down from the sky.

"I'm not following," she said. "I'm just very, very far away. So no matter how far you drive, I look about the same size, in the same place."

"Oh," said Momo. "So you stay."

"I stay," said Luna.

Momo smiled and rested her head against the cool glass.`}},{id:`p12`,text:{"en-US":`She watched the round, silver Moon sliding quietly along beside the car all the way home. A mirror in the sky, holding a little of the Sun's light for her.

And before they reached the gate, she was fast asleep.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. The Moon makes no light of its own. It shines because it reflects sunlight, like a mirror. Only the half facing the Sun is lit.

2. The Moon has no air, wind, or rain, so marks never wear away. Craters from space rocks, and even footprints left by astronauts, stay there for a very, very long time.

3. The Moon seems to follow you because it is so far away. It stays about the same size and in the same place in the sky, even when you travel in a car.`}}],activityIds:[`space_luna_q1`,`space_luna_q2`,`space_luna_q3`]},{id:`ocean_mr_wobble`,title:{"en-US":`Momo and Mr. Wobble the Seahorse`},worldId:`ocean`,friendIds:[`mr_wobble`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-mr-wobble-the-seahorse.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday morning, Dad woke Momo up with a big smile.

"Today we're going snorkelling!"

Momo sat up. "In the sea?"

"In the shallow part, right near the beach," said Dad. "The water is calm and clear. I'll hold your hand the whole time."`}},{id:`p02`,text:{"en-US":`Momo put on her swimsuit, her bright orange life jacket, and her little mask with a snorkel. She looked at herself in the mirror. Her eyes looked enormous.

"I look like a fish," she said.

"A very brave fish," said Dad.`}},{id:`p03`,text:{"en-US":`The beach was quiet, and the sea was as flat as a mirror. Momo and Dad waded in. The water was warm, up to her tummy, and then her chest.

Dad held her hand. "Put your face in the water and breathe through the tube. Slowly."

Momo put her face in and looked down.`}},{id:`p04`,text:{"en-US":`Below her was a green meadow. Long ribbons of seagrass swayed in the water. Little fish zipped between them. A tiny crab walked sideways across the sand.

"Wow," she said into her snorkel. It came out as "Wooo."

Dad squeezed her hand. Good job.`}},{id:`p05`,text:{"en-US":`They floated slowly along. Momo spotted a starfish, then a blue fish with yellow stripes, then something else that made her stop.

Among the seagrass was a small, strange shape. It was upright and curvy. It had a head like a horse, a long snout, and a tail curled around a blade of grass.

Dad pointed. Momo nodded so hard that her mask wobbled.

A seahorse!`}},{id:`p06`,text:{"en-US":`She lifted her head out of the water. "Dad! It's a seahorse!"

"Shh," whispered Dad. "Look with your eyes. Never touch."

She put her face back in. The seahorse turned slowly towards her.

"Good morning," said a gentle, bubbly voice. "I'm Mr. Wobble."`}},{id:`p07`,text:{"en-US":`Momo nearly gulped a mouthful of sea. A talking seahorse!

Mr. Wobble was the size of her finger. His body was orangey-gold with little bumps, and he had two big round eyes that looked in different directions.

"Why do you wobble?" she asked, in bubbles.`}},{id:`p08`,text:{"en-US":`"I swim standing up," said Mr. Wobble. "And I only have a tiny fin on my back, which flutters very fast. I'm not good at going fast. So I wobble."

"Standing up?" said Momo. "Fish swim sideways."

"Most do," said Mr. Wobble proudly. "I don't."

He fluttered over to a new blade of seagrass and wrapped his tail around it.

"Why do you hold on?" said Momo.`}},{id:`p09`,text:{"en-US":`"The water moves," said Mr. Wobble. "If I don't hold on, a wave might carry me away. My tail is like a hand. I grip the seagrass, and then I stay safe."`}},{id:`p10`,text:{"en-US":`Momo noticed a tiny swarm of shrimp floating past. Mr. Wobble leaned forward, and slurp! One tiny shrimp vanished.

"You ate it!"

"I did. I haven't got any teeth," said Mr. Wobble. "I suck food up through my snout, like a straw."

Momo giggled. Bubbles shot out of her snorkel.

Then she noticed something else. Mr. Wobble's tummy looked round and puffed out.`}},{id:`p11`,text:{"en-US":`"Mr. Wobble, you've got a big tummy. Are you a mummy seahorse? Are there babies in there?"

Mr. Wobble laughed so hard that he wobbled even more.

"I'm not a mummy," he said. "I'm a daddy!"

Momo thought she had misheard. "A daddy?"`}},{id:`p12`,text:{"en-US":`"A daddy. In seahorses, it's the dad who carries the babies. I have a special pocket on my tummy called a pouch. The mummy puts her eggs in my pouch, and I look after them until they're ready."

"Dads can carry babies?"`}},{id:`p13`,text:{"en-US":`"In seahorses, they do," said Mr. Wobble, puffing out his chest. "And when the babies are ready, I give birth to them, lots of tiny seahorses, all at once."

Momo was so surprised that she forgot to breathe through her snorkel and had to cough.

She had been so sure. She had been wrong, and it was wonderful.`}},{id:`p14`,text:{"en-US":`Dad tapped her shoulder. Time to go back.

Momo looked at Mr. Wobble one last time. "Thank you for showing me your pouch."

"Any time," said Mr. Wobble, wobbling. "Take care of the seagrass. It's our home."

Momo waved, and Mr. Wobble waved his fin.

On the beach, Momo took off her mask. Her cheeks were pink and her hair was salty.

"Dad," she said, "seahorse dads carry the babies."`}},{id:`p15`,text:{"en-US":`"I know," said Dad, smiling. "I read about it. I'd like to be that good a dad."

"You are," said Momo. "You held my hand all the way."

Dad's face went soft. He picked her up and swung her around. Then they walked back along the beach in the warm sun, all the way to breakfast.`}},{id:`p16`,text:{"en-US":`That night, Momo lay in bed with the sound of the waves in her head. She imagined a green meadow under the water, and a little gold seahorse holding on tight, safe in the swaying seagrass.`}},{id:`p17`,text:{"en-US":`Today I Learned

1. Seahorse dads carry the babies. The mum puts her eggs in a pouch on the dad's tummy. He looks after them, and then he gives birth to the baby seahorses.

2. Seahorses hold on with their tails. They wrap their tails around seagrass or coral so the moving water doesn't carry them away.

3. Seahorses have no teeth. They eat tiny shrimp by sucking them up through their long snouts, like a straw.`}}],activityIds:[`ocean_mr_wobble_q1`,`ocean_mr_wobble_q2`,`ocean_mr_wobble_q3`]},{id:`jungle_nappy`,title:{"en-US":`Momo and Nappy the Koala`},worldId:`jungle`,friendIds:[`nappy`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-nappy-the-koala.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`"Shhhh," whispered Momo, with one finger on her lips. "He's sleeping."

She was standing very still on a wooden path in a wildlife sanctuary in Australia, with Mom and Dad on either side of her. The sun was bright, the air smelled like mint and lemon, and above her head, in the fork of a tall gum tree, sat a small grey ball of fluff.`}},{id:`p02`,text:{"en-US":`"That's a koala," whispered Dad. "Isn't he cute?"

"He looks like a teddy bear," said Momo.

"Look at his ears," said Mom. "Big and fluffy. And that big, black, shiny nose."

The koala didn't move. His eyes were closed, his arms were wrapped around the branch, and his chin rested on his chest. A tiny snore came from his tummy. Hmmm-fff. Hmmm-fff.

Momo giggled behind her hand.`}},{id:`p03`,text:{"en-US":`A keeper in a green shirt came along the path, carrying a bucket of fresh leaves.

"Good afternoon," she said quietly. "I'm Jess. That's Nappy. He's one of our favourites."

"Nappy!" said Momo. "That's the funniest name."

"He earned it," said Jess, with a smile. "He naps all day. And we don't touch the koalas here, only the keepers do. But you can look as long as you like."`}},{id:`p04`,text:{"en-US":`Momo nodded. She had learned the rule at the zoo. Look with eyes, not hands.

Nappy opened one eye, a small, round, dark one. He looked down at Momo. Then he gave a long, slow yawn that showed his pink tongue.

"Hmmm," he said, in a very sleepy, very slow voice. "Is it lunchtime?"`}},{id:`p05`,text:{"en-US":`Momo clapped both hands over her mouth. Mom and Dad hadn't heard, because they were busy reading a sign about gum trees.

"You can talk!" whispered Momo.

"Only when I'm half asleep," said Nappy. "It's the best time. I'm Nappy."

"I'm Momo. I thought you were a teddy bear."`}},{id:`p06`,text:{"en-US":`"A bear?" said Nappy, with a rumble that was nearly a laugh. "Oh, no, no, no. Everybody says that. I'm not a bear at all."

Momo blinked. She had been so sure. He looked like a bear, he had a bear's round ears, and everyone called koalas koala bears.

"Then what are you?"

"I'm a marsupial," said Nappy proudly.`}},{id:`p07`,text:{"en-US":`"A marsupial?" Momo had never heard that word. She said it slowly. "Mar-soo-pee-al."

"Like a kangaroo," said Nappy. "Marsupials have a pouch on the tummy for their babies. A baby koala is called a joey. When it's born, it's no bigger than a jellybean. It crawls into its mummy's pouch, and it stays there for months, growing big and strong."

"Like a pocket!"`}},{id:`p08`,text:{"en-US":`"A warm, cosy pocket," said Nappy. "Then, when it's bigger, the joey rides on its mummy's back. That's the best seat in the world."

Momo had been wrong, and it made her feel curious, not cross. She loved learning a new word.`}},{id:`p09`,text:{"en-US":`"Nappy," she said, "why do you sleep all day? Are you lazy?"

Nappy opened both eyes, and looked hurt.

"Lazy? Certainly not. I'm very busy. I just have a special lunch."

"What do you eat?"

"Gum leaves," said Nappy, pointing at the tree. "Eucalyptus. It's almost all I eat."

"I like the smell."`}},{id:`p10`,text:{"en-US":`"I like the taste," said Nappy. "But here's the funny thing. Those leaves are tough, and they don't give me very much energy. And some of the things inside them aren't good for most animals. So my body has to work very hard to digest them. That makes me very, very tired."

"Is that why you sleep?"`}},{id:`p11`,text:{"en-US":`"Eighteen to twenty-two hours every day," said Nappy, with a huge yawn. "That's nearly the whole day. I use up all my energy on lunch, and I save the rest. Napping is my job."

Momo laughed. "I'd love that job."

"Everybody does," said Nappy.`}},{id:`p12`,text:{"en-US":`Nappy reached out one hand, with long grey fingers, and held on to a leaf. Momo noticed something odd. His fingertips were wrinkly, with tiny curly lines.

"Your fingertips look like mine," she whispered.

"They are," said Nappy. "Look closer. We koalas have fingerprints. They're so much like human fingerprints that even scientists have a hard time telling them apart."`}},{id:`p13`,text:{"en-US":`Momo looked at her own fingertip. She could see little loops and swirls.

"Mine are the same!"

"Same, same," said Nappy happily. "Except I have grumpier sleeping habits."`}},{id:`p14`,text:{"en-US":`Jess came back with the bucket, and Nappy's eyes drooped.

"Time for my afternoon nap," he murmured. "My second one. Or maybe my fifth. Goodbye, Momo. Remember. A koala is not a bear. A koala is a marsupial. And a koala's fingerprints are special."

"Goodbye, Nappy. Sleep well."

"Hmmm-fff," said Nappy, and he was snoring before she had even waved.`}},{id:`p15`,text:{"en-US":`Momo took Dad's hand and they walked slowly down the path, with the sun sinking behind the gum trees. At the gate, there was a little stall selling fruit smoothies. Dad bought one for each of them, and they sat on a bench in the shade.

Momo held her smoothie in one hand and studied the fingertip of the other.`}},{id:`p16`,text:{"en-US":`"Dad," she said. "Did you know that a koala isn't a bear?"

"Is that so?" said Dad.

"It's a marsupial. It has a pocket for its baby. And it has fingerprints, just like me."

"Well, I never," said Dad.

"And it sleeps for twenty hours a day."

"Twenty hours!" said Mom. "I wish I could."

"You can't," said Momo seriously. "You don't eat gum leaves."`}},{id:`p17`,text:{"en-US":`Today I Learned

1. A koala is not a bear. It is a marsupial. A baby koala, called a joey, is tiny when it is born, and it grows for months in its mother's pouch.

2. Koalas sleep about eighteen to twenty-two hours a day. Eucalyptus leaves give little energy and are hard to digest, so koalas save their energy by resting.

3. Koalas have fingerprints that look like human fingerprints. Even scientists have trouble telling them apart.`}},{id:`p18`,text:{"en-US":`Safety note: at a sanctuary, we only look. We don't touch koalas or feed them, and we follow the keepers' rules.`}}],activityIds:[`jungle_nappy_q1`,`jungle_nappy_q2`,`jungle_nappy_q3`]},{id:`ocean_okta`,title:{"en-US":`Momo and Okta the Octopus`},worldId:`ocean`,friendIds:[`okta`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-okta-the-octopus.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Very early in the morning, when the tide was far out, Momo and Mom walked across the wet rocks with buckets.

The sea had left little pools behind, sitting in hollows in the rock. Each one was like a tiny world.

Momo crouched at the first pool. There was a small crab. It scuttled sideways under a stone.

The next pool had a sea snail and some green weed.`}},{id:`p02`,text:{"en-US":`The third pool had an old glass bottle lying on its side, half buried in sand.

"Somebody threw rubbish in the sea," said Momo, annoyed. "I'll take it out."

She reached in for the bottle.

And an arm came out of it.

Momo shot backwards and sat down hard in a puddle.

"MOM!"

Mom crouched beside her. "Look. Slowly."`}},{id:`p03`,text:{"en-US":`Out of the neck of the bottle came one arm. Then another. Then another. They kept coming — long, soft, curling arms, covered underneath with little round suckers.

And then the whole animal poured itself out of the bottle like thick syrup and sat on the sand.

It was far, far bigger than the bottle.

Momo's mouth hung open. "How did all of that fit in there?"`}},{id:`p04`,text:{"en-US":`"Easily," said the octopus. "My name is Okta."

"But you're huge!"

"I have no bones," said Okta. "Not one. My whole body is soft. The only hard part of me is my beak, right here in the middle, and it is about the size of your fingernail."

"So..." Momo's brain worked hard. "If your beak fits through a hole..."

"Then all of me fits through the hole," said Okta.

Momo looked at the bottle. Then at Okta. Then at the bottle again.

"That's the best trick in the world," she said.`}},{id:`p05`,text:{"en-US":`Okta moved across the bottom of the pool toward a patch of red seaweed.

And as he moved, he changed.

His smooth grey skin turned reddish-brown. Then little bumps rose up all over him, rough and spiky like the weed around him.

Momo blinked hard. "Mom, where did he go?"

Mom pointed. "He's right there."

Momo leaned closer. She could only just see the outline. Okta had become the seaweed.`}},{id:`p06`,text:{"en-US":`Then he moved onto pale sand, and in less than a second he went smooth and sandy-coloured.

"He changed his bumps!" said Momo. "Not just his colour. His BUMPS!"

"That's the part most people miss," said Mom. "He changes how his skin feels, not only how it looks. Smooth, bumpy, spiky — whatever is around him."

Okta rippled once more, showing off.

"Do it again," said Momo.

He did it again.

She made him do it five more times.`}},{id:`p07`,text:{"en-US":`Then Momo put one finger into the water, very gently, and held it still.

An arm came over and touched her fingertip. The little suckers held on softly, then let go.

"Can you see me from there?" asked Momo.

"I'm not looking at you," said Okta. "I'm tasting you."

Momo pulled her finger out fast. "You TASTED me?"`}},{id:`p08`,text:{"en-US":`"With my arm," said Okta. "All of my suckers can taste. So when I feel inside a dark hole, I already know if there's a crab in there or just a stone. I don't have to look."

Momo licked her own finger, then touched a rock, then looked at her hand, deeply unsatisfied.

"Mine doesn't work," she said.

"Also," said Okta, quite casually, "I have three hearts."`}},{id:`p09`,text:{"en-US":`Momo sat down again. "THREE?"

"Three."

"What do you need three for?"

"Two push blood to my gills, and one pushes it round the rest of me," said Okta. "It's a lot of arms to look after."`}},{id:`p10`,text:{"en-US":`The water in the pool was getting warmer, and the tide was beginning to turn.

"We should go," said Mom, "and leave him in peace."

Momo picked up the glass bottle very carefully — then stopped.

She looked at Okta. Then she put the bottle gently back down in the sand, exactly where it had been, with the opening facing out.

"It's his house," she said.`}},{id:`p11`,text:{"en-US":`They walked back across the rocks. When Momo looked over her shoulder one last time, the pool looked empty. Just sand and weed and an old bottle.

But she knew.`}},{id:`p12`,text:{"en-US":`At home that night, Momo tried to squeeze into the laundry basket. She got one leg in and got completely stuck.

"What are you doing?" said Mom, lifting her out.

"Bones," said Momo bitterly. "I have too many bones."

In bed, she lay still and put her hand flat on her chest until she found the thump, thump, thump.

One heart.`}},{id:`p13`,text:{"en-US":`She thought about a soft grey animal in a pool by the sea, folded up inside an old bottle in the dark, with three hearts beating all at once.

And she fell asleep.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. An octopus has no bones. The only hard part is its small beak, so it can squeeze through any hole that its beak will fit through.

2. An octopus can change both the colour and the texture of its skin in less than a second, becoming smooth, bumpy, or spiky to match what is around it.

3. An octopus tastes with its arms. The suckers can taste what they touch, so it can tell what is inside a dark hole without looking. It also has three hearts.`}}],activityIds:[`ocean_okta_q1`,`ocean_okta_q2`,`ocean_okta_q3`]},{id:`desert_ozi`,title:{"en-US":`Momo and Ozi the Ostrich`},worldId:`desert`,friendIds:[`ozi`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-ozi-the-ostrich.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`At school, a boy named Rafi told Momo something amazing.

"When an ostrich gets scared," he said, "it sticks its head in the sand. Like this." And he put his face down on the table.

Momo thought about it all week.

So when Dad said they were going to an ostrich farm on Sunday, Momo had one plan only.

"I want to see the head in the sand," she said.`}},{id:`p02`,text:{"en-US":`At the farm, a man named Pak Yon met them at the gate. Behind him was a wide dusty field with a fence.

And then Momo saw them.

She had to tip her head all the way back.

"Dad," she whispered. "They're taller than you."`}},{id:`p03`,text:{"en-US":`A huge bird walked over on two long pink legs. Its neck was long and bare. Its body was a great ball of feathers. Its eyes were enormous and dark, with long lashes.

"Hello," it said. "My name is Ozi."

Momo stared up at him. "You're the biggest bird in the whole world, aren't you?"`}},{id:`p04`,text:{"en-US":`"I am," said Ozi. "And before you ask — no, I cannot fly. Not even a little bit."

"Then what are your wings for?"

"Steering," said Ozi. "Watch this."

He turned and ran.`}},{id:`p05`,text:{"en-US":`Momo had never seen anything so big move so fast. His legs blurred. He opened his wings wide, leaned, and swung around a corner of the fence like a race car, then slowed and walked back, not even breathing hard.

"He's faster than a bicycle," said Momo.

"Faster than most things," said Pak Yon. "An ostrich can outrun a horse."

Momo watched Ozi's enormous eyes blink slowly.`}},{id:`p06`,text:{"en-US":`"Your eyes are so big," she said.

"They are the biggest eyes of any animal that walks on land," said Ozi. "Bigger than my own brain, actually."

Momo blinked. "Your eye is bigger than your brain?"

"It is," said Ozi cheerfully. "I would rather see very well than think very hard."

Dad laughed out loud.`}},{id:`p07`,text:{"en-US":`Then Momo remembered why she came.

"Pak Yon," she said, "when do they put their heads in the sand?"

Pak Yon smiled the smile of a man who has been asked this many times.

"Keep watching," he said.`}},{id:`p08`,text:{"en-US":`They walked along the fence to where a big hollow was scooped out in the ground. A female ostrich was standing over it. She lowered her long neck all the way down until her head disappeared into the hollow.

Momo grabbed Dad's arm. "THERE! She's doing it! Her head is in the sand!"`}},{id:`p09`,text:{"en-US":`"Now come and look from over here," said Pak Yon, and walked her a few steps to the side.

From this angle, Momo could see straight into the hollow.

It was full of eggs. Great big cream-coloured eggs. And the ostrich was carefully rolling one over with her beak.

Her head was not buried at all.

Momo went very quiet.`}},{id:`p10`,text:{"en-US":`"That's the whole story," said Pak Yon. "From far away, it looks like the head is in the sand. But she is turning her eggs, or picking up food. Ostriches never bury their heads. They would not be able to breathe."

"So Rafi was wrong," said Momo slowly.`}},{id:`p11`,text:{"en-US":`"Rafi heard it from somebody who heard it from somebody," said Dad. "People have been saying it for a very long time. It just isn't true."

Momo folded her arms. "I'm telling him on Monday."`}},{id:`p12`,text:{"en-US":`Before they left, Pak Yon brought out something in both hands.

An egg. One single egg. It was bigger than Momo's head.

"Hold out your arms," he said.

He set it into Momo's arms and she nearly sat down from the weight.

"It's so HEAVY!"

"That one egg," said Pak Yon, "is about the same as two dozen chicken eggs."

Momo hugged it carefully, like a baby.`}},{id:`p13`,text:{"en-US":`"How long do you boil it?" asked Dad.

"Over an hour," said Pak Yon.

Momo imagined waiting an hour for one boiled egg, and started giggling so much she had to give it back.`}},{id:`p14`,text:{"en-US":`That night, Momo lay in bed with her arms out, remembering how heavy the egg was.

She thought about a bird taller than Dad, running faster than a bicycle, with eyes bigger than its brain.

And about a hollow in the ground, full of enormous eggs, with a careful mother turning them over one by one.

"Dad," she called out, "ostriches never hide."

"No," Dad called back from the hall. "They just run."

Momo smiled, put her arms down, and went to sleep.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Ostriches do not bury their heads in the sand. That is only a story. They lower their heads to turn their eggs or to eat, which looks like burying from far away.

2. An ostrich has the biggest eyes of any land animal — even bigger than its own brain.

3. Ostriches are the biggest birds in the world and cannot fly, but they can run faster than a horse, using their wings to steer. They also lay the biggest eggs of any bird.`}}],activityIds:[`desert_ozi_q1`,`desert_ozi_q2`,`desert_ozi_q3`]},{id:`treehouse_pickles`,title:{"en-US":`Momo and Pickles the Cat`},worldId:`treehouse`,friendIds:[`pickles`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-pickles-the-cat.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday evening, a big storm rolled over the city. The rain went drum-drum-drum on the roof.

Momo was building a block castle on the living room floor. Dad was reading. Mom was stirring soup in the kitchen.

Flick.

The lights went out.

"Oh!" said Momo. The whole house was dark. The fridge stopped humming. The fan stopped turning.`}},{id:`p02`,text:{"en-US":`"Power cut," said Dad calmly. "It happens when there's a big storm. Nothing to worry about. Mom, can you get the torch?"

"Got it!" said Mom, and a round yellow light bobbed in from the kitchen.`}},{id:`p03`,text:{"en-US":`Dad put the torch on the coffee table, pointing at the wall. A bright circle of light glowed on the paint.

"Now," said Dad, "watch this."

He held up his hand in front of the light. On the wall appeared a shadow. Then he wiggled his fingers.

"A rabbit!" gasped Momo. The shadow rabbit wiggled its ears.

"Your turn!"`}},{id:`p04`,text:{"en-US":`Momo held up her hand. She wiggled her fingers. A shadow bird flapped on the wall. She laughed so hard she fell over.

"Why does the shadow come?" she asked.

"A shadow is the dark patch you get when something blocks the light," said Dad. "The light can't go through your hand, so it can't reach the wall behind it."

"Like a hand umbrella," said Momo.

"Exactly like a hand umbrella."`}},{id:`p05`,text:{"en-US":`Just then, something soft and warm brushed past Momo's leg.

It was Pickles, the family cat. He was grey with white socks and a very serious face. He sat down right between the torch and the wall.

On the wall appeared the biggest shadow Momo had ever seen. It was a huge cat with a big round head and pointy ears.

"WOW," whispered Momo. "Pickles, you're enormous!"`}},{id:`p06`,text:{"en-US":`Mmrrow, said Pickles, in a voice that rumbled like a small motorbike.

"No, I'm not," said Pickles, because in that moment he decided to talk. "Come and look."

Momo blinked. "You can talk!"

"Only in the dark," said Pickles. "It's cat rules."`}},{id:`p07`,text:{"en-US":`Pickles hopped off the table. The shadow on the wall shrank until it was only a small cat.

"There you go," he said. "Same cat. Different shadow."

"How did you do that?"

"The closer I am to the torch, the bigger my shadow gets," said Pickles. "The further away I go, the smaller it gets. Try it with your hand."`}},{id:`p08`,text:{"en-US":`Momo held her hand close to the torch. Her shadow was huge, as big as the whole wall. She pulled her hand back. The shadow shrank.

"It's magic!"

"It's not magic," said Pickles. "It's just light. But it's very good fun."

Momo thought about it. "I was wrong. I thought you got bigger. But the shadow was big, and you were just near the light."

"That's the way to find out," said Pickles. "Test it."`}},{id:`p09`,text:{"en-US":`Momo swung the torch around the room. The beam swept over the sofa, the shelf, and the stairs. And then it caught something that glowed.

Two round green lights were shining in the dark.

Momo nearly dropped the torch. Then she saw that the lights were Pickles's eyes.

"Your eyes are glowing!"`}},{id:`p10`,text:{"en-US":`"Everybody's surprised by that," said Pickles. "At the back of my eyes, I have a shiny layer that bounces light back. It means I can see in the dark much better than you. A little bit of light goes a long way. But I can't make my own light. It only works when the torch shines at me."

"Do all cats have it?"

"Every single one."

Momo giggled. "Pickles, you're like a cat with built-in reflectors, like on a bike."

"Hmm, I'll take that as a compliment," said Pickles.`}},{id:`p11`,text:{"en-US":`The rain slowed. The soup was ready. Mom ladled it into three bowls and put a small saucer of fish on the floor for Pickles.

They ate by torchlight, with the shadows dancing on the wall.

Flick. The lights came back on.

"Oh!" said Momo. "It's too bright now!"

Dad switched the big light off again. "Let's keep the torch on a bit longer. It's cosy."`}},{id:`p12`,text:{"en-US":`So they did. Dad made shadow puppets. Mom made a shadow butterfly. And Momo made her very best shadow rabbit, and Pickles sat in the middle, purring like a small motorbike.

Soon Momo's eyes got heavy. Dad carried her upstairs with the torch. Pickles followed, tail up.

Momo fell asleep with a cat at her feet and a little yellow circle of light on the ceiling.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. A shadow is made when something blocks light. The light can't pass through the object, so the dark shape of it falls on the wall or floor behind.

2. The closer something is to the light, the bigger its shadow. If you move it away from the light, the shadow gets smaller.

3. Cats have a shiny layer at the back of their eyes. It bounces light back and helps cats see in dim places. That's why a cat's eyes seem to glow when a light shines on them.`}}],activityIds:[`treehouse_pickles_q1`,`treehouse_pickles_q2`,`treehouse_pickles_q3`]},{id:`ocean_pinkle`,title:{"en-US":`Momo and Pinkle the Flamingo`},worldId:`ocean`,friendIds:[`pinkle`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-pinkle-the-flamingo.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Friday morning, Momo's whole class climbed onto a big yellow bus.

"Everybody sit down and hold hands with your bus buddy," said Bu Sari. "Today we're going to the bird park!"`}},{id:`p02`,text:{"en-US":`Momo's buddy was Nina. They sat by the window, swinging their legs and singing the wheels-on-the-bus song, even though it was a very different kind of bus. By the time they reached the park, they had sung it eleven times, and Bu Sari's ears looked a little tired.`}},{id:`p03`,text:{"en-US":`"Bus buddies stay together," said Bu Sari at the gate. "No running, no loud shouting, and no feeding the birds. We only watch."

"Only watch!" said the whole class.`}},{id:`p04`,text:{"en-US":`The bird park was full of colours. Parrots shouted from the trees. A peacock walked slowly down the path like a king. A tiny green bird zipped from flower to flower, too fast to see.

Then they came to a wide, shallow pond. Standing in the water, in a long, wobbly line, was a flock of tall pink birds.

"Flamingos!" said Bu Sari.`}},{id:`p05`,text:{"en-US":`"They look like strawberry ice cream with legs," whispered Nina.

Momo giggled. "Strawberry ice cream with really skinny legs."

One of the flamingos lifted its head and looked right at them. It had a bent beak, a long curved neck, and feathers the colour of sunset. It tilted its head to one side.

"Strawberry ice cream?" said the flamingo, in a flutey voice. "How rude. And how accurate. I'm Pinkle."`}},{id:`p06`,text:{"en-US":`Nina grabbed Momo's hand. "Did that flamingo talk?"

"Only to bus buddies," said Pinkle. "It's a very strict rule. I made it up this morning."

Momo laughed so hard she had to hold her tummy.

"Pinkle," she said, "were you born pink? Like a pink balloon?"

"Ha!" said Pinkle. "No. Not at all. When I hatched, I was grey and fluffy. A little scruffy, too."`}},{id:`p07`,text:{"en-US":`"Grey?" said Momo. She had been so sure that flamingos were born pink. She had been wrong, and she loved it.

"Grey, with a straight beak. Pink came later."

"How? Did you get painted?"

"Better," said Pinkle. "I eat my colour."`}},{id:`p08`,text:{"en-US":`"You eat your colour?" said Nina.

"My lunch is full of tiny things," said Pinkle. "Little shrimps and tiny green plants called algae. They're full of something orange and red. When I eat them, the colour goes into my feathers. A little more every day. The more I eat, the pinker I get."

"So if you didn't eat shrimp, you'd be grey?" asked Momo.`}},{id:`p09`,text:{"en-US":`"Probably pale," said Pinkle. "A flamingo is what a flamingo eats."

Nina looked at her sandwich. "What happens if I eat too many carrots?"

"You'll just be a very healthy girl," said Pinkle, "with very good eyes."`}},{id:`p10`,text:{"en-US":`Momo watched Pinkle lower his head into the water. Then he did something odd. He turned his head upside down, so his beak was pointing backwards, and swished it back and forth in the water.

"Pinkle, why is your head upside down?"`}},{id:`p11`,text:{"en-US":`"Because that's how I eat," said Pinkle, with a mouthful of water. "My beak has tiny, hairy combs inside. I scoop up water, push it out, and the little shrimps stay behind. Like a sieve."

"Like Mom's strainer, when she drains the noodles!"

"Exactly," said Pinkle. "But with more style."`}},{id:`p12`,text:{"en-US":`Nina tried to eat her sandwich upside down. She leaned her head all the way back and dropped a bit of cucumber on her nose. Bu Sari raised an eyebrow, and Nina sat up straight again.`}},{id:`p13`,text:{"en-US":`"Pinkle, why do you stand on one leg?" asked Momo.

Pinkle had pulled one leg up under his feathers. Now he stood like a pink candy cane.

"It's a flamingo thing," he said. "Standing in water can be cold. Tucking one leg up keeps it warm. It also helps me rest. I can even snooze like this!"

"Is it hard?"

"Not for me. Why don't you try?"`}},{id:`p14`,text:{"en-US":`Momo lifted her left leg. She wobbled. She put it down. Nina tried, wobbled the other way, and bumped into Momo. They both fell over onto the grass, laughing.

"One leg isn't easy," said Momo.

"I've had lots of practice," said Pinkle kindly. "Starting from when I was grey and fluffy."`}},{id:`p15`,text:{"en-US":`"Time to go, bus buddies!" called Bu Sari. "Lunch is waiting."

"Goodbye, Pinkle!"

"Goodbye, Momo and Nina. Remember. You are what you eat. So eat something colourful."

The flamingos shifted slowly, one pink leg after another.`}},{id:`p16`,text:{"en-US":`On the bus ride home, Momo and Nina sat with their foreheads against the window, still giggling. Nina had fallen asleep with her mouth open, and a few crumbs of sandwich on her chin. Momo whispered to herself, "Grey babies. Pink grown-ups. Upside-down lunch."`}},{id:`p17`,text:{"en-US":`The bus bumped gently along the road. And because it was a Friday, and because they had done so much, Bu Sari let everybody have extra playtime when they got back.

Momo spent hers standing on one leg in the playground. She lasted five whole seconds.`}},{id:`p18`,text:{"en-US":`Today I Learned

1. Flamingos are born grey and turn pink. Their colour comes from the tiny shrimps and algae they eat, which are full of an orange-red colour that goes into their feathers.

2. Flamingos eat with their heads upside down. The inside of their beaks has tiny comb-like hairs that work like a sieve, keeping the food and letting the water out.

3. Flamingos often stand on one leg. Tucking a leg up helps keep it warm, and it helps the bird rest.`}}],activityIds:[`ocean_pinkle_q1`,`ocean_pinkle_q2`,`ocean_pinkle_q3`]},{id:`treehouse_professor_puff`,title:{"en-US":`Momo and Professor Puff the Yeast`},worldId:`treehouse`,friendIds:[`professor_puff`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-professor-puff-the-yeast.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Sunday morning, the house smelled like nothing at all. That's because nobody had cooked yet.

"Today," said Dad, tying on his apron, "we're making bread!"

Momo got her own little apron. It had a yellow duck on it.

"What do we need?" she asked.

"Flour, water, a pinch of salt, a spoon of sugar," said Dad. He opened a small packet. "And this."

Inside were tiny, pale grains, like sand.

"That's just sand," said Momo.

"Nope," said Dad. "That's yeast. Watch."`}},{id:`p02`,text:{"en-US":`Dad stirred the yeast into a cup of warm water with a spoonful of sugar. Then he put the cup on the kitchen counter.

"Now we wait. Let's go and water the plants."

Momo watered the plants. She counted six pots, then seven, then she forgot and started over.

When they came back, Momo gasped.

The cup was full of foam! Tiny bubbles were popping on top: pop, pop, pop.`}},{id:`p03`,text:{"en-US":`"Who did that?" said Momo.

"Good morning!" said a tiny, fizzy voice. "I did! Well, all of us did."

Momo looked closer. She couldn't see anyone, but a very small voice was coming from the foam.

"I'm Professor Puff," it said. "I'm yeast. Pleased to meet you!"`}},{id:`p04`,text:{"en-US":`Momo giggled. "You're sand."

"Not sand," said Professor Puff, quite offended. "I'm alive! There are lots of us in every grain. We're so tiny you can't see us. We're a kind of fungus, like a mushroom's tiny cousin."

"But you were sleeping in the packet."

"Exactly. We were asleep. Warm water and sugar woke us up. And now we're having breakfast!"

"What do you eat?"`}},{id:`p05`,text:{"en-US":`"Sugar! Yum. And when we eat sugar, we make a gas. It makes the bubbles. That's the pop-pop you hear."

Momo put her ear next to the cup. Pop, pop, pop.

"Hee hee," she said. "You're burping!"

"Very politely," said Professor Puff.`}},{id:`p06`,text:{"en-US":`Dad poured the foamy water into a big bowl of flour. Momo squished it with her hands. It felt like cold, sticky playdough.

"This is fun!" said Momo.

Dad rolled the dough into a ball and put it in a bowl. He covered it with a cloth.

"Now it rests in a warm spot," he said. "In an hour, it'll be much bigger."`}},{id:`p07`,text:{"en-US":`Momo shook her head. "No, it won't. It's just flour and water. It can't get bigger on its own."

"Let's see," said Dad.

So Momo played with her toy cars. She read a book. She had a little snack. And then it was time.

Dad lifted the cloth.

The dough had puffed up like a fat, round pillow. It was twice as big!

"WHAT?" said Momo. "It grew!"`}},{id:`p08`,text:{"en-US":`"We did it!" said Professor Puff, from somewhere deep inside. "All those bubbles of gas got trapped inside the stretchy dough. Billions of tiny pockets, all pushing it up!"

Momo poked the dough. It was soft and springy. "I was wrong. Dough can get bigger."

"Not on its own," said Professor Puff. "With help from us."`}},{id:`p09`,text:{"en-US":`Dad shaped the dough into a loaf. Then he opened the oven and slid it in. Momo stayed back by the table, because the oven was hot and that job was only for grown-ups.

"What happens to Professor Puff in there?" asked Momo.

"Hmm," said Dad. "Ask him."

Momo whispered towards the oven. "Professor Puff?"`}},{id:`p10`,text:{"en-US":`"It gets very hot," said the voice, quieter now. "First, our bubbles puff up bigger. Then the bread turns firm and golden around us. And then we stop, because it's too hot for us. But our job is done. You can't make bread without us."

"Thank you, Professor," said Momo.

"My pleasure. Enjoy the bread. It's the best part."`}},{id:`p11`,text:{"en-US":`The kitchen began to smell wonderful. Warm and toasty and sweet.

When the bread came out, it was golden brown. It sat on the counter to cool. Momo wanted to touch it, but Mom said, "Wait. It's hot."

So Momo waited. It was very hard.

At last, in the evening, they all sat around the table. Mom spread a little butter on a thick slice and gave it to Momo.`}},{id:`p12`,text:{"en-US":`She took a bite. It was soft and warm and tasted like Sunday.

"Mmmm," said Momo.

Inside, she could see little holes in the bread. Tiny tunnels where the bubbles had been.

"Thank you, Professor Puff," she whispered.

Outside, the evening grew dark and quiet. The house smelled of bread. And Momo went to bed full, warm, and happy.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Yeast is alive. It's a tiny fungus, too small to see. In a packet it sleeps. Warm water and sugar wake it up.

2. Yeast makes bubbles of gas when it eats sugar. The gas gets trapped inside the stretchy dough and makes it rise and grow bigger.

3. Heat from the oven finishes the bread. The bubbles puff up, the bread turns firm and golden, and the little holes you see inside are where the bubbles were.`}}],activityIds:[`treehouse_professor_puff_q1`,`treehouse_professor_puff_q2`,`treehouse_professor_puff_q3`]},{id:`ocean_pudding`,title:{"en-US":`Momo and Pudding the Jellyfish`},worldId:`ocean`,friendIds:[`pudding`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-pudding-the-jellyfish.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday afternoon, it rained so hard that the garden turned into a pond.

"We can't go to the park," said Momo, with her nose pressed against the window.

"No," said Aunt Rina, who had come to visit with Momo's cousin Kiko. "But I know a place that's dry, and full of water at the same time."

Kiko's eyes lit up. "The aquarium!"

Momo and Kiko cheered so loudly that Aunt Rina covered her ears.`}},{id:`p02`,text:{"en-US":`Inside the aquarium, it was cool and dim and blue. Big fish swam in big tanks. A turtle floated past like a slow, green cloud. Momo and Kiko pressed their faces against the glass and counted everything they saw.

"Remember the rules," said Aunt Rina. "We hold hands in the dark. We don't tap on the glass. And we look with our eyes, not our fingers."`}},{id:`p03`,text:{"en-US":`"Eyes, not fingers!" said Momo and Kiko.

At the end of a long hallway, there was a round tank with a soft purple light. Something pale and glowing drifted slowly inside.

"What's that?" whispered Kiko.

Momo stepped closer. It looked like a floating umbrella, see-through and shimmery, with long, wavy strings dangling underneath.

"It's a jellyfish," she said. "A fish made of jelly."`}},{id:`p04`,text:{"en-US":`"A fish made of jelly?" said a soft, wobbly voice. "How delicious. But no."

The jellyfish drifted towards the glass. It opened and closed slowly, like a breathing umbrella.

"I'm Pudding," said the jellyfish.

Kiko grabbed Momo's arm. "It talked!"

"Only in dim light," said Pudding. "Bright lights make me shy."`}},{id:`p05`,text:{"en-US":`Aunt Rina was reading a sign at the other end of the hall. Momo and Kiko whispered, so as not to bother her.

"Pudding, are you a fish?" asked Momo.

"No," said Pudding. "Not a fish at all. Fish have bones and backbones and gills. I have none of those. I'm just a jellyfish."`}},{id:`p06`,text:{"en-US":`Momo blinked. She had been so sure that anything with fish in its name was a fish. She had been wrong, and the wobbly surprise made her smile.

"Then what are you?"

"A jellyfish is a jellyfish," said Pudding. "We're our own family. A very old, very wobbly family."`}},{id:`p07`,text:{"en-US":`"You don't have bones?" said Kiko. "What holds you up?"

"The water," said Pudding. "My body is nearly all water. Almost ninety-five parts out of every hundred. I'm like a tiny, floaty bag of sea."

"Wow," said Momo. "So you're nearly all water?"

"Mostly. And I don't have a heart, either."

"No heart?"

"And no brain."

Kiko gasped. "No brain? How do you think?"`}},{id:`p08`,text:{"en-US":`"I don't," said Pudding cheerfully. "I have little threads called nerves, all over my body. They tell me when something touches me, or when the light changes. That's enough for me. I don't have to remember my homework."

Momo and Kiko giggled so hard they had to cover their mouths.

"I wish I had no homework," said Kiko.

"You're a bit young for homework," said Momo.`}},{id:`p09`,text:{"en-US":`Pudding drifted slowly around the tank, opening and closing like a soft purple heartbeat.

"Watch how I swim," she said. "I squeeze my body together, and push water out behind me. Whoosh. Then I open again. Whoosh. That's how I move."

"Like a tiny jet," said Kiko.

"Or a very slow bus," said Pudding.

"What are those strings?" asked Momo, pointing at the long, wavy threads.`}},{id:`p10`,text:{"en-US":`"Tentacles. They're covered in tiny stinging cells. That's how I catch my dinner. Little floating things in the sea. But the stings can hurt people, so please never touch a jellyfish. Even a washed-up one on the beach."

"We only look," said Momo.

"Good children," said Pudding. "That's the best way to love a jellyfish."`}},{id:`p11`,text:{"en-US":`Pudding floated a little closer to the glass.

"Do you know the most amazing thing about me?" she asked. "I'm older than the dinosaurs."

"Older than dinosaurs?" said Momo and Kiko together.

"Much older. Jellyfish have been floating in the sea for hundreds of millions of years. Long before there were any dinosaurs, before there were any trees, there were jellyfish. And we're still here."

"Without a brain!" said Kiko.

"Without a brain," said Pudding proudly. "It turns out you don't need one to be very, very successful."`}},{id:`p12`,text:{"en-US":`"Momo! Kiko! Time for ice cream!" called Aunt Rina.

"Goodbye, Pudding!"

"Goodbye, little ones. Keep wobbling."

On the way out, Momo looked back. The purple light glowed softly, and the pale jellyfish drifted in it like a floating umbrella in a dream.

At the cafe, Aunt Rina bought three scoops of ice cream and a small cup of wobbly, colourful jelly dessert for Momo.`}},{id:`p13`,text:{"en-US":`She stared at it for a long moment.

"Aunt Rina," she said. "I can't eat this."

"Why not?"

"It reminds me of Pudding."

Aunt Rina looked puzzled. Kiko explained everything, very seriously, with his mouth full of ice cream. In the end, Momo tapped the jelly gently with her spoon, and watched it wobble.

"Hello," she whispered. "Don't worry. I'll eat the ice cream instead."

Outside, the rain was finally easing. A rainbow had begun to curve across the wet grey sky.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. A jellyfish is not a fish. It has no bones, no backbone, no heart and no brain. Its body is nearly all water, about ninety-five parts out of a hundred.

2. Jellyfish are older than the dinosaurs. They have floated in the sea for hundreds of millions of years.

3. Jellyfish swim by squeezing and releasing their bodies. Their tentacles have stinging cells, so we look at jellyfish but never touch them, even on the beach.`}}],activityIds:[`ocean_pudding_q1`,`ocean_pudding_q2`,`ocean_pudding_q3`]},{id:`ocean_pufi`,title:{"en-US":`Momo and Pufi the Pufferfish`},worldId:`ocean`,friendIds:[`pufi`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-pufi-the-pufferfish.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo and Dad went snorkeling off a quiet beach, where the water was warm and clear and full of colour.

Momo wore her mask and her orange pool noodle, and floated on top of the water, looking down.

Fish swam below her in little schools, flicking left and right together. Momo pointed at everything. A striped one. A yellow one. A see-through shrimp.`}},{id:`p02`,text:{"en-US":`Then she spotted something small, round, and spotty, moving slowly near a rock. It looked a bit like a tiny balloon with fins.

She kicked a little closer to look.

The fish noticed her and stopped completely still.`}},{id:`p03`,text:{"en-US":`And then — in less than a second — it swelled up. Bigger, and bigger, and bigger, until it was round as a soccer ball, with little spikes sticking straight out all over it.

Momo yanked her head up out of the water so fast her mask filled with water. She spat out her snorkel.

"DAD! It exploded! The fish exploded!"

Dad swam over quickly. "Where? Show me."`}},{id:`p04`,text:{"en-US":`Momo pointed a shaky finger down at the round, spiky ball floating near the rock.

Dad looked, then started laughing so hard he had to tread water extra hard to stay up.

"That's not an explosion," he said. "That's a pufferfish. Come look again, slowly this time. From a little further back."

Momo put her mask back on, nervous, and looked from a safe distance.`}},{id:`p05`,text:{"en-US":`The spiky ball just floated there, not moving at all.

"Hello," said a small, round, slightly annoyed voice. "You scared me half to death, you know."

Momo nearly swallowed water in surprise. "I scared YOU?"

"You swam straight at me," said the pufferfish. "My name is Pufi. And when something swims straight at me fast, I do the only thing I know how to do."`}},{id:`p06`,text:{"en-US":`Momo floated very still, watching Pufi from a few arm-lengths away.

"How did you get so big so fast?" she asked. "You were tiny!"

"I gulp water," said Pufi. "Fast. My stomach stretches like a balloon, and all that water fills me up in a second or two. I go from small and easy to eat, to huge and covered in spikes, almost instantly."`}},{id:`p07`,text:{"en-US":`"So it's not really you that's bigger," said Momo slowly. "It's just... water inside you."

"Mostly water," said Pufi. "A little bit of air too, if I'm out of the sea. But yes — underneath all this puffiness, I'm still the same small fish."

Momo tilted her head. "So it's a trick."`}},{id:`p08`,text:{"en-US":`"A very good trick," said Pufi, sounding rather proud despite himself. "A bigger, spikier fish is much harder to swallow. Most hungry fish take one look at me like this and swim off to find an easier lunch."

Slowly, over about a minute, Pufi let the water back out, and shrank back down to his normal small round size.

"See?" he said. "Same fish."`}},{id:`p09`,text:{"en-US":`Dad floated closer, staying well back from Pufi out of respect.

"Momo, there's something important Pufi can tell you too," he said.

"My skin, and parts inside me, carry a poison," said Pufi matter-of-factly. "It's very strong. Strong enough that if a person ate me without knowing exactly what they were doing, it could make them very sick."

Momo's eyes went wide. "Should I swim away?"`}},{id:`p10`,text:{"en-US":`"You don't need to eat me," said Pufi, "so you have nothing to worry about. Just like you wouldn't lick a stove even though it's hot. I'm not dangerous to look at, or to swim near calmly. I'm dangerous to eat without great care — and only specially trained chefs in a few places are even allowed to cook me, after years and years of training."

"Years?" said Momo.`}},{id:`p11`,text:{"en-US":`"Years," said Pufi. "One tiny mistake with me is extremely serious. So, mostly, people just admire me from a little way off. Like you're doing now."

"That's what I'll do," said Momo. "Admire you from a little way off."

"A wise fish," said Pufi.`}},{id:`p12`,text:{"en-US":`Momo and Dad floated near the rock a while longer, watching Pufi drift slowly through the water, in no hurry at all now that the scare was over.

"Dad," said Momo, "I thought I did something terrible. But he was just scared, like me."

"Scared things sometimes look scary," said Dad. "Even when all they want is to be left alone."

Momo thought about that the whole swim back to shore.`}},{id:`p13`,text:{"en-US":`That evening, wrapped in a towel on the sand, Momo drew a picture in her notebook: a small round fish, and next to it, the same fish puffed up huge and spiky.

Underneath, she wrote one wobbly sentence, sounding out each word with Dad's help: Same fish. Just scared.

At bedtime, salty-haired and sun-tired, Momo lay under her blanket.`}},{id:`p14`,text:{"en-US":`"Dad," she murmured, "if I ever feel like puffing up and being spiky... does that mean I'm just scared too?"

Dad sat on the edge of the bed for a moment, thinking about that.

"Probably," he said gently. "And it's good to notice that about yourself."

Momo nodded slowly, filed that thought away somewhere safe, and closed her eyes.

And, calm as a pufferfish floating small and round, she fell asleep.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. A pufferfish inflates by gulping water very quickly, swelling up into a large, spiky ball to look too big and difficult for a hungry fish to swallow. It is mostly a bluff — underneath, it's still the same small fish.

2. Many pufferfish carry a strong poison in their skin and body, which is why they should only ever be looked at and admired, never touched or eaten, except by chefs with many years of special training.

3. A frightened animal that looks scary is often just trying to protect itself, not trying to attack. Staying calm and keeping a little distance is usually the safest and kindest choice.`}}],activityIds:[`ocean_pufi_q1`,`ocean_pufi_q2`,`ocean_pufi_q3`]},{id:`jungle_rama`,title:{"en-US":`Momo and Rama the Peacock`},worldId:`jungle`,friendIds:[`rama`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-rama-the-peacock.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Grandpa took Momo to a big old garden where birds walked around freely.

They walked along a path under tall trees. Then Momo stopped.

"Grandpa. Look."

Ahead of them were two big birds. One was plain brown, walking calmly and pecking at the grass. The other was blue and green and shining, with an enormous bundle of long feathers trailing behind him like a wedding dress.`}},{id:`p02`,text:{"en-US":`Momo pointed at the shiny one. "That's the mom."

Grandpa smiled. "Why do you say that?"

"Because she's dressed up nicely," said Momo. "Like Mom at a wedding."

"Ah," said Grandpa. "Now watch."

The shiny bird lifted his head and made a very loud noise.

"AAAY-OW! AAAY-OW!"

Momo covered her ears. "That's not a mom voice!"`}},{id:`p03`,text:{"en-US":`"That," said the shiny bird, "is my voice. I am a boy. My name is Rama."

Momo's mouth opened. "You're the DAD?"

"I am," said Rama. "In our family, it is the boys who wear all this. The girls wear brown."

Momo looked at the plain brown bird again, walking quietly through the grass.

"But brown is boring," said Momo.`}},{id:`p04`,text:{"en-US":`"Brown is clever," said Rama. "When she sits on her eggs in the grass, nobody can see her. She disappears. Could I hide in this?"

He turned, and the long feathers dragged behind him like a heavy blanket.

Momo giggled. "No. Everyone can see you from far away."

"Exactly," said Rama.

Momo sat down on the grass to watch. She waited and waited for him to open his feathers.`}},{id:`p05`,text:{"en-US":`He pecked at the ground. He walked a little. He scratched his neck with his foot.

"Grandpa, when will he do the fan?"

"Nobody can make him," said Grandpa. "You just have to be lucky."

So Momo waited. She was very still. Very patient.

And then, without any warning, Rama shook himself — and lifted everything up at once.`}},{id:`p06`,text:{"en-US":`The feathers rose behind him into a giant fan, taller than Momo, wider than a door. Hundreds of round patterns looked out from it like eyes.

Momo forgot to breathe.

Then Rama shivered all his feathers at the same time and they made a sound like rustling paper.

"That's the biggest thing I've ever seen," Momo whispered.`}},{id:`p07`,text:{"en-US":`She stood up and walked slowly to the side to see it from another angle.

And as she walked, the colours changed.

From here, deep blue. From there, green. Another step, and it was almost gold.

Momo stopped. "Grandpa, he's changing colour! Is he doing it on purpose?"

"No," said Grandpa. "That's the strangest part. Those feathers aren't painted with blue and green at all."`}},{id:`p08`,text:{"en-US":`"But I can see the blue!"

"Look at this," said Grandpa. He took out a small bottle of soap solution from his bag, dipped the little ring, and blew a bubble.

The bubble floated between them, swirling with pink, green, blue, gold.

"Is the bubble painted?" asked Grandpa.

Momo thought about it. "No. It's just... water."`}},{id:`p09`,text:{"en-US":`"Right. The colours come from the way the light bends inside it," said Grandpa. "Rama's feathers work the same way. They have tiny, tiny shapes inside them that bend the light. So when you move, the colour moves too."

Momo looked at the bubble. Then at the peacock. Then at the bubble again.

"So the colour is really light," she said slowly.

"The colour is really light," said Grandpa.

The bubble popped.`}},{id:`p10`,text:{"en-US":`A little later, Momo found something on the path.

A long feather, lying in the dirt. One of Rama's.

She picked it up carefully and ran back. "Grandpa! One fell out! Is he hurt?"

"He's fine," said Rama, who was strolling past. "Every year, when the season is over, all of these fall out. Every single one."

Momo held the feather against her chest. "All of them?"`}},{id:`p11`,text:{"en-US":`"All of them. Then I am plain for a while. And then they grow back, longer than before."

"So you lose all your beautiful feathers," said Momo, "and you're not sad?"

Rama looked at her with one round eye.

"I know they come back," he said.`}},{id:`p12`,text:{"en-US":`At bedtime, Momo put the feather on her pillow.

She held it up under the lamp and turned it slowly in her fingers.

Blue. Green. Blue again. Gold.

"It's not paint," she whispered to herself. "It's light."

She turned it one more time, watching the colours slide across it.

Then she laid it gently on the table beside her bed, where she could see it in the morning, and closed her eyes.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Only male peacocks have the huge colourful feathers. Female peafowl are brown, which helps them stay hidden while sitting on their eggs.

2. The colours in a peacock's feather are not paint. Tiny shapes inside the feather bend the light, like a soap bubble, so the colour changes when you move.

3. A peacock's long feathers fall out every year and grow back, longer than before.`}}],activityIds:[`jungle_rama_q1`,`jungle_rama_q2`,`jungle_rama_q3`]},{id:`mountain_rena`,title:{"en-US":`Momo and Rena the Reindeer`},worldId:`mountain`,friendIds:[`rena`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-rena-the-reindeer.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`One December, Momo went far, far north with her family. It was a place where snow fell every day.

"Today we ride a sleigh," said Dad.

"Who pulls it?" asked Momo.

"Reindeer," said Dad.

Momo jumped so high her woolly hat almost fell off.

At the farm, a herder named Mr. Aki said hello. Behind him stood big reindeer with thick fur and antlers shaped like tree branches.`}},{id:`p02`,text:{"en-US":`Momo pointed at the one with the biggest antlers.

"That one is a boy! He is the strongest!" said Momo.

Mr. Aki smiled. "Try again."

"But only boys have antlers," said Momo.

"Other deer, yes," said Mr. Aki. "But reindeer are different. Reindeer girls have antlers too."

"My name is Rena," said the reindeer. "And I am a girl."

Momo's mouth fell open. "But your antlers are so big!"`}},{id:`p03`,text:{"en-US":`"Here is the funny part," said Rena. "In winter, the boys drop their antlers. They fall off! New ones grow later. But we girls keep our antlers until spring."

Mr. Aki laughed. "So the reindeer that pull Santa's sleigh at Christmas? The ones with big antlers? They are all girls."

Momo covered her mouth with both hands. "Santa's reindeer are moms?"`}},{id:`p04`,text:{"en-US":`Everyone laughed. Even Mom laughed until her eyes were wet.

"I must tell Nina," said Momo.

Then they climbed onto the sleigh. Rena and another reindeer began to pull.

The sleigh slid softly over the snow. Pine trees stood still, wearing white snow hats.

Then Momo heard something.

Click. Click. Click. Click.

Momo looked at Dad. "The sleigh is broken! I hear clicking! The wheels will fall off!"`}},{id:`p05`,text:{"en-US":`Mr. Aki turned around. "The sleigh is fine. Listen again. Where is the sound coming from?"

Momo tipped her head and listened.

Click. Click. Click.

The sound came every time Rena took a step.

"From your feet?" asked Momo.`}},{id:`p06`,text:{"en-US":`"Yes," said Rena. "Inside my legs, something clicks when I walk. All reindeer do it. So when we walk together in thick fog or deep snow, we can hear where our friends are."

"So the click is like calling out?"

"Something like that," said Rena. "So nobody gets lost."

Momo listened all the way. Now the clicking sounded friendly, not scary.`}},{id:`p07`,text:{"en-US":`When the sleigh stopped, Momo walked up close to Rena. She looked at her big, furry nose.

"Rena, your nose is so big. It has fur all the way down."

"My nose is very important," said Rena. "It is so cold here. If cold air went straight inside me, I would get sick. So my nose warms the air first."

"Like a heater?" asked Momo.`}},{id:`p08`,text:{"en-US":`"Yes," said Rena. "Inside my nose are many tiny blood tubes. They warm the air. That is why a reindeer nose can look pink and red."

Momo went quiet. Then her eyes went wide.

"Dad! That's why one reindeer in the Christmas story has a red nose!"

Dad laughed. "So that story has some truth in it after all."`}},{id:`p09`,text:{"en-US":`That evening the sky went dark early. They went into a warm wooden cabin with a fire.

Momo sat by the window with hot chocolate and watched the snow fall.

At bedtime, Momo lay under a thick blanket. The cabin was warm. She could smell the wood fire.

Then, from outside, very soft:

Click. Click. Click.

Momo smiled and closed her eyes.

"Mom," she whispered, "that's Rena taking a walk."`}},{id:`p10`,text:{"en-US":`Mom stroked her hair. "Yes. She is telling her friends she is okay."

The clicking got softer. And softer. Until it disappeared into the falling snow.

And Momo fell fast asleep on the coldest night — and the warmest one — of her whole life.`}},{id:`p11`,text:{"en-US":`Today I Learned

1. Girl reindeer have antlers too. In winter, the boys drop their antlers, but the girls keep theirs until spring.

2. Reindeer legs make a clicking sound when they walk. This helps them know where their friends are in fog or deep snow.

3. A reindeer's nose warms up cold air before it goes inside its body. Tiny blood tubes inside the nose do the warming, which can make the nose look pink or red.`}}],activityIds:[`mountain_rena_q1`,`mountain_rena_q2`,`mountain_rena_q3`]},{id:`jungle_ringo`,title:{"en-US":`Momo and Ringo the Lemur`},worldId:`jungle`,friendIds:[`ringo`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-ringo-the-lemur.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`The zoo had just opened. It was early, and the air was cool.

"Let's go to the lemur walk-through first," said Grandpa, holding Momo's hand. "In the morning, they do something funny."

"What do they do?" asked Momo.

"You'll see," said Grandma, with a smile.

The path wound between big trees. A zookeeper in a green shirt stood at the gate.`}},{id:`p02`,text:{"en-US":`"Welcome," she said. "Please stay on the path. Look with your eyes, and don't touch or feed the animals. They'll come to say hello if they feel like it."

Momo nodded. She held Grandpa's hand tight, and they stepped inside.`}},{id:`p03`,text:{"en-US":`At first, Momo saw nothing. Then she looked up.

On a big flat rock in the sun sat six furry grey animals in a row. Each one had a white face, big orange eyes, and a long, stripy tail. They were sitting up straight with their arms out wide and their tummies facing the sun.

They looked like a row of tiny, furry yoga teachers.`}},{id:`p04`,text:{"en-US":`Momo burst into giggles. "What are they doing?"

"Sunbathing," said Grandpa.

Momo copied them. She sat on the grass, leaned back, put her arms out, and turned her tummy to the sun. Grandma took a picture.

One of the lemurs opened an eye, saw Momo, and gave a little chuckle.

"Nice pose," it said, in a husky voice. "A bit wobbly, but nice."`}},{id:`p05`,text:{"en-US":`Momo jumped. "You can talk!"

"Only to people who sit in the sun with us," said the lemur. "I'm Ringo."

"I'm Momo. Are you a monkey?"

"No, no, no," said Ringo, looking mildly offended. "I'm a lemur. I look like a monkey, but I'm not one. Lemurs are an older kind of animal. Our family was around a very, very long time ago."`}},{id:`p06`,text:{"en-US":`"I thought you were a monkey," said Momo. "I was wrong."

"Don't worry. Everybody does."

"Where do lemurs come from? Are there lemurs in Indonesia?"

"Not wild ones," said Ringo. "Lemurs only live in one place in the whole world. A big island called Madagascar, far across the sea, near Africa."

"Only one island?"

"Just that one," said Ringo proudly. "Nowhere else. That makes us very special."`}},{id:`p07`,text:{"en-US":`Grandpa showed Momo a map on his phone. Madagascar was a big island shaped like a foot.

"That's a long way from home," said Momo.

"It certainly is," said Ringo. "But my family has lived there for a very long time."`}},{id:`p08`,text:{"en-US":`"Why are you sitting like that in the sun?" asked Momo.

"I'm warming up," said Ringo. "When the sun comes up, it's cool. I don't have a cosy blanket. So I sit with my arms out and my tummy to the sun, where my fur is thinner. It warms me up very fast."

"Like a solar panel," said Grandpa.

"Exactly!" said Ringo. "Good word."`}},{id:`p09`,text:{"en-US":`Momo noticed his tail. It was long and fluffy, with stripy black and white rings.

"Your tail is beautiful."

"Thank you. It has thirteen rings," said Ringo. "Count them."

Momo counted. "One, two, three... twelve, thirteen!"

"Told you."

"What is your tail for?"`}},{id:`p10`,text:{"en-US":`"Lots of things. It helps me balance when I run along branches. And when my troop walks through tall grass, I hold my tail high like a flag. Everyone follows the flag, so we don't get separated."

Ringo stood up and held his tail straight up in the air. All the other lemurs stood up and did the same. A row of striped flags waved above the rock.

"Whoa," said Momo.`}},{id:`p11`,text:{"en-US":`The lemurs hopped down from the rock and went off to find breakfast. They bounded across the grass on all fours with their tails held high.

Momo walked behind them, holding Grandpa's hand. She stayed on the path.

"Ringo!" she called.

"Yes?"

"Thank you for showing me how to sunbathe."`}},{id:`p12`,text:{"en-US":`"Any time," said Ringo, with a flick of his tail. "Just remember: arms out, tummy to the sun. It's the best way to start the morning."

Momo waved, and walked back to Grandma. Grandma was holding out a banana.

"Banana break?"

"Yes, please," said Momo.`}},{id:`p13`,text:{"en-US":`They sat on a bench in the warm sun. Momo put her arms out, tummy to the sun. Grandma and Grandpa looked at each other, laughed, and did the same.

The three of them sat in a row, warm and happy, like a family of lemurs.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Lemurs live naturally in only one place. They come from the island of Madagascar, near Africa. Lemurs are not monkeys. They belong to an older family of animals.

2. Ring-tailed lemurs sunbathe to warm up. In the morning they sit with their arms out and their tummies to the sun, where their fur is thinner.

3. A lemur's tail helps in many ways. It helps with balance on branches, and the lemurs hold their tails high like flags so the troop can follow each other.`}}],activityIds:[`jungle_ringo_q1`,`jungle_ringo_q2`,`jungle_ringo_q3`]},{id:`treehouse_rumble`,title:{"en-US":`Momo and Rumble the Thunder`},worldId:`treehouse`,friendIds:[`rumble`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-rumble-the-thunder.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`It was Friday evening, and the sky outside the window had turned dark purple.

"It's going to rain," said Dad, looking up from the sofa.

"It's going to do more than rain," said Mom, drawing the curtains. "Listen."

Far away, something went rrrrrrrumble.

Momo looked up from her colouring. "What was that?"

"Thunder," said Mom. "A storm is coming. Don't worry. We're inside, and we're safe."

Momo gave a small nod. But she hugged her teddy a little tighter, and she moved a bit closer to Dad.`}},{id:`p02`,text:{"en-US":`The rain started with a few drops on the roof. Tap. Tap. Tap. Then it came faster, pat-pat-pat-pat, and then it was pouring so hard it sounded like someone had emptied a giant bucket of beans over the house.

Then the whole room went white for a split second.

Momo jumped. "What was that?"

"That was lightning," said Dad. "Count with me. One, two, three..."

BOOOOM.`}},{id:`p03`,text:{"en-US":`The windows rattled. Momo hid her face in Dad's shirt.

"The sky is angry," she whispered. "It's shouting."

"It's not angry," said Dad gently. "It's a storm. It's loud, but it's not cross with anyone."

"Are you sure?"

"I'm sure. Why don't you peek through the gap in the curtain? From right here, where it's safe."`}},{id:`p04`,text:{"en-US":`Momo took a deep breath and slid off the sofa. She pulled the curtain aside just a tiny bit.

The sky was dark grey, with silver rain falling in long lines. In the distance, a bright white crack lit up the clouds like a crooked line of fireworks.

Momo counted, as Dad had said. "One... two... three..."

Rrrrrumble.`}},{id:`p05`,text:{"en-US":`And this time, she heard something else. A deep, slow, grumbly voice, coming from somewhere high above the roof.

"Ahem. Sorry about the noise. I'm Rumble."

Momo nearly jumped out of her slippers. "The thunder can talk?"

"Only if someone is brave enough to listen," said Rumble. "Most people hide under a blanket."

"I was hiding a little bit," admitted Momo.

"That's allowed," said Rumble kindly. "I'm a very loud fellow. I don't do it on purpose."`}},{id:`p06`,text:{"en-US":`"Rumble, why are you so loud?" asked Momo. "Are you cross with the sky?"

"Cross?" said Rumble. "Not at all. Do you think I'm angry?"

"Everybody says thunder is the sky being cross."

"Well, everybody is wrong," said Rumble, with a rumbly chuckle. "I'll tell you a secret. I'm just the sound of the lightning."

Momo tilted her head. "The lightning makes you?"`}},{id:`p07`,text:{"en-US":`"Yes. Lightning is a huge, huge spark of electricity, like the tiny spark you sometimes feel when you touch a doorknob after walking on the carpet. But much, much, much bigger. It heats the air around it to a super-hot temperature, in a blink. And when air gets hot that fast, it spreads out so quickly that it goes BOOM. And that's me."`}},{id:`p08`,text:{"en-US":`"So the thunder is the sound of the air going boom?"

"Exactly. I'm a sound. I can't hurt you. I just can't help being loud."

Momo had been so sure the thunder was the sky shouting. She had been wrong, and it made her feel much braver.`}},{id:`p09`,text:{"en-US":`Flash! Another crackle of white light lit up the sky.

"One, two, three, four..." counted Momo.

Rrrrumble.

"That one was farther away," she said. "I counted to four."

"Well done!" said Rumble. "Do you know why that works?"

"No."`}},{id:`p10`,text:{"en-US":`"Light travels much, much faster than sound. When lightning flashes, you see it almost at once. But the sound takes longer to reach you. The farther away the lightning is, the more time it takes for the sound to come. So if you count the seconds between the flash and the boom, you can tell if the storm is close, or going away."`}},{id:`p11`,text:{"en-US":`"The more seconds, the farther away!" said Momo.

"You've got it," said Rumble. "And you know what? Each time we count, the number is getting bigger. I'm moving on."`}},{id:`p12`,text:{"en-US":`Momo kept counting. The next flash was five, then eight, then twelve. The thunder grew softer each time, like a big, slow drum going away down a long road.

"I'll miss you," said Momo.

"I'll be back," said Rumble. "Next time it rains. But I'll try to be a bit quieter."

"You don't have to," said Momo. "I like your voice. It's just a bit loud."`}},{id:`p13`,text:{"en-US":`"Thank you," said Rumble. "Goodnight, Momo. Stay inside until I'm well and truly gone. Grown-ups know to wait about half an hour after the last rumble before going outside."

"Goodnight, Rumble."`}},{id:`p14`,text:{"en-US":`The rain slowed to a gentle drizzle. Mom brought warm milk in two mugs, and Momo cuddled up between her parents under a big blanket.

"Mom," said Momo. "Thunder isn't cross. It's just the sound of lightning making the air go boom."

"I didn't know that," said Mom. "Where did you learn it?"

"From Rumble."

Dad looked at Mom, and Mom looked at Dad. Then they both smiled.`}},{id:`p15`,text:{"en-US":`"Tell us more," said Dad.

So Momo told them everything, counting the seconds on her fingers, while outside, far away, the last sleepy rrrrrumble rolled across the sky and faded to nothing. The frogs began to sing in the garden, as if to say it was all over.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. Lightning is a huge spark of electricity. It heats the air around it very fast, and that sudden spreading of air makes the boom we call thunder.

2. Light travels faster than sound. That's why we see lightning first and hear thunder afterwards.

3. You can count the seconds between the flash and the boom. The more seconds, the farther away the storm is.`}},{id:`p17`,text:{"en-US":`Safety note for grown-ups: during a thunderstorm, stay indoors and away from windows, and wait about 30 minutes after the last thunder before going back outside.`}}],activityIds:[`treehouse_rumble_q1`,`treehouse_rumble_q2`,`treehouse_rumble_q3`]},{id:`ocean_selo`,title:{"en-US":`Momo and Selo the Seal`},worldId:`ocean`,friendIds:[`selo`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-selo-the-seal.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo and Dad walked along a rocky beach in the cold morning air.

A guide named Pak Ardi walked with them. He stopped and put a finger to his lips.

"Quiet now. And we stay here — we don't go closer. They rest here and we let them rest."

Momo crouched down and looked.`}},{id:`p02`,text:{"en-US":`On the flat rocks near the water were grey shapes with round heads and huge dark eyes. Seals.

One of them wanted to move.

Momo watched as it lifted its head, wriggled its whole body forward, humped its back, and flopped down again. Then again. Wriggle, hump, flop. It looked like a giant caterpillar in a grey sack.

Momo's face fell. "Dad, that one is hurt. It can't walk."`}},{id:`p03`,text:{"en-US":`"It isn't hurt," said Pak Ardi. "That's how seals move on land. This kind of seal can't walk at all."

"Can't walk?" said Momo. "At all?"

"Look at the back flippers," said Pak Ardi. "They point backwards, and they don't turn forward. So a seal can't stand on them. On land, all it can do is wriggle."`}},{id:`p04`,text:{"en-US":`"Then how do other ones walk?" said Momo. "I've seen a picture of one walking. It was balancing a ball."

"Ah — that's a sea lion," said Pak Ardi. "Different animal. A sea lion can turn its back flippers forward and walk on all four, almost like a dog. And a sea lion has little ears sticking out on the sides of its head. A seal has just a hole."`}},{id:`p05`,text:{"en-US":`Momo looked hard at the seal's head. No ears. Just smooth grey.

"So no ears means it can't walk," she said.

"That's a good way to remember it," said Pak Ardi, impressed.`}},{id:`p06`,text:{"en-US":`Then the nearest seal opened one eye and looked right at Momo.

"I can hear perfectly well, by the way," it said. "No ears needed. My name is Selo."

"Sorry," said Momo quickly.

"It's alright," said Selo. "Everyone thinks I'm broken until they know better."

Then Selo humped his way to the edge of the rock and got ready to slide into the sea.`}},{id:`p07`,text:{"en-US":`Momo jumped up. "Wait! I want to see how long you can stay under. I'll do it too."

She sucked in the biggest breath she could and held it, with her cheeks puffed out like balloons.

But Selo did something strange.

He blew all his air out. A long whooosh. Then he slipped into the water and disappeared.`}},{id:`p08`,text:{"en-US":`Momo let her breath out in surprise. "He did it wrong! He let all his air out!"

Pak Ardi shook his head. "He did it right. Seals breathe out before they dive."

"But then he has nothing left!"`}},{id:`p09`,text:{"en-US":`"He keeps the oxygen in his blood and his muscles, not in his chest," said Pak Ardi. "Full lungs would make him float like a balloon, and he wants to sink. So he empties them first."

Momo stared at the water. "Opposite of me."

"Completely opposite of you," said Pak Ardi.

She counted while she waited. She got tired of counting long before Selo came back up.`}},{id:`p10`,text:{"en-US":`A while later, Momo saw something that made her grab Dad's arm.

Out in the calm water, a seal was floating straight up and down, like a bottle in the sea. Only the tip of its nose was above the surface. It was not moving at all.

"Dad. Dad! That one's stuck! Or drowning!"

Pak Ardi smiled. "That one is asleep."

"Asleep? Standing up? In the water?"`}},{id:`p11`,text:{"en-US":`"They call it bottling," he said. "The seal floats upright with just its nose out, and sleeps. It breathes when it needs to, without waking up properly."

Momo watched the nose bobbing gently in the grey water.

"That's the strangest bed I've ever seen," she said.`}},{id:`p12`,text:{"en-US":`Later that evening, back at the guesthouse, Momo lay down on her bed and pulled her blanket right up over her whole head, leaving only her nose sticking out.

She lay completely still.

Dad came in and stopped in the doorway.

"Momo? Are you alright under there?"

"I'm bottling," said a small voice from under the blanket.

Dad sat down on the edge of the bed and laughed quietly.`}},{id:`p13`,text:{"en-US":`"Don't wobble the sea," said Momo.

So Dad sat very still.

And after a while, the little nose sticking out of the blanket was breathing slowly and evenly, in and out, in and out — fast asleep in the middle of the ocean.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Seals cannot walk on land. Their back flippers point backwards, so they wriggle along on their bellies. Sea lions are different — they can turn their flippers forward and walk, and they have small ears on the outside of their head.

2. Seals breathe out before they dive, not in. Empty lungs help them sink instead of float, and they store the air they need in their blood and muscles.

3. Seals can sleep floating upright in the water with just the tip of the nose above the surface. This is called bottling.`}}],activityIds:[`ocean_selo_q1`,`ocean_selo_q2`,`ocean_selo_q3`]},{id:`mountain_sigo`,title:{"en-US":`Momo and Sigo the Wolf`},worldId:`mountain`,friendIds:[`sigo`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-sigo-the-wolf.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`At the campsite that night, Momo was zipped into her sleeping bag, almost asleep.

Then, far off in the hills, a long sound rose up.

"Owwwooooooooo..."

Momo sat straight up. "Dad! Something's calling!"

Dad listened for a second. "That's a wolf. A real one, out in the hills. Don't worry, they stay far from camp."

Momo did not sleep much that night.`}},{id:`p02`,text:{"en-US":`The next day, Dad had a surprise. "There's a place nearby that looks after wolves. Want to go?"

Momo was not sure. But she went.

At the centre, a keeper named Bu Nadia met them by a tall fence. Beyond it was a big grassy space with trees and rocks.

"These wolves were hurt, or born here and can't live wild," said Bu Nadia. "We look after them."`}},{id:`p03`,text:{"en-US":`A grey wolf trotted up to the fence and sat down, watching Momo with yellow eyes.

Momo stepped half behind Dad's leg.

"Hello," said the wolf. "You're the one who heard me last night, aren't you?"

Momo blinked. "That was you? All the way from here?"

"My name is Sigo," said the wolf. "And yes. My howl carries a very long way. Miles and miles."`}},{id:`p04`,text:{"en-US":`"It sounded scary," said Momo honestly.

"I know," said Sigo. "But I wasn't trying to scare anyone. I was talking to my family."

"Talking how?"

"A howl means different things," said Sigo. "Sometimes it means this is our land. Sometimes it means where is everyone? Come home. Sometimes we just howl together because it feels good, like singing."

Momo tilted her head. "You were singing?"

"Maybe," said Sigo. "Try it."`}},{id:`p05`,text:{"en-US":`Momo looked at Dad. Dad shrugged and nodded.

So Momo lifted her chin a little and went, "Owww... oooo..."

It came out wobbly and much too short, and she started giggling halfway through.

"Not bad for a beginner," said Sigo.`}},{id:`p06`,text:{"en-US":`Then Bu Nadia pointed across the grass. "Watch them for a bit."

There were six wolves altogether, resting, walking, play-fighting gently with their mouths open and no biting. But Momo noticed something. One of the wolves — a big one with grey fur around his face — never seemed to run around like the others. He mostly walked at the front, checked things, and the others followed.`}},{id:`p07`,text:{"en-US":`"Is that one the boss?" asked Momo.

"He's the one everyone listens to," said Bu Nadia. "But it's not because he's the strongest fighter. It's because he's experienced. He knows where the water is, where it's safe, when to move. The whole family follows him because they trust him."

Momo watched the big wolf stop and sniff the air. Two younger wolves stopped exactly when he stopped.

"He's not pushing them," said Momo. "They just... follow."

"That's the difference," said Bu Nadia.`}},{id:`p08`,text:{"en-US":`Later, a smaller, thinner wolf came close to the fence, more nervous than the others, staying low.

"That one is shy," said Bu Nadia gently. "She came to us hurt, a long time ago. She still doesn't trust new people easily."

Momo watched her. The shy wolf did not come as close as Sigo had. She stayed near the back, glancing at Momo, then looking away.`}},{id:`p09`,text:{"en-US":`Momo did not reach out. She did not call to her. She just crouched quietly and let her be.

After a while, the shy wolf took a few slow steps closer. Then a few more. She never came all the way. But she stopped looking away.

"You didn't rush her," said Bu Nadia, surprised. "Most children want to run right up."

"She looked like she needed space," said Momo simply.

Sigo, still sitting nearby, said quietly, "That was well done."`}},{id:`p10`,text:{"en-US":`Before they left, Momo asked one more question.

"Sigo, if I hear howling again tonight... should I be scared?"

Sigo thought about it. "What if, instead, you think: somebody is calling their family home. And somewhere, that family is howling back, saying we're coming."

Momo turned that over in her mind.`}},{id:`p11`,text:{"en-US":`That night, back at the tent, Momo lay in her sleeping bag with the flap open a little, looking out at the dark hills.

She waited.

And it came again, far off: "Owwwooooooooo..."

Momo did not sit up this time. She lay still and listened all the way to the end.

Then, from somewhere else on the hillside, a second howl answered.

"They found each other," Momo whispered to Dad.`}},{id:`p12`,text:{"en-US":`"Sounds like it," said Dad.

Momo pulled her sleeping bag up to her chin, closed her eyes, and listened to the family calling to each other across the dark hills.

And fell asleep before the howling stopped.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. A wolf's howl can travel for miles. Wolves howl to say where their land is, to call their family together, or simply to howl as a group.

2. The leader of a wolf family is not always the strongest fighter. The others follow because he is experienced and knows where it's safe.

3. A shy or frightened wolf needs space, not to be rushed. Staying calm and quiet lets it choose to come closer on its own.`}}],activityIds:[`mountain_sigo_q1`,`mountain_sigo_q2`,`mountain_sigo_q3`]},{id:`treehouse_sir_chomp`,title:{"en-US":`Momo and Sir Chomp the Shark`},worldId:`treehouse`,friendIds:[`sir_chomp`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-sir-chomp-the-shark.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday morning, Mom said, "Today we're going to see the tooth doctor."

Momo stopped. She put her hand over her mouth.

"Will it hurt?"

"Dr. Lina just counts your teeth and takes a look," said Mom. "And after that, we have a surprise. We're going to the aquarium!"

Momo thought about it. A tooth doctor, and then fish.

"Okay," she said. "But I'm bringing Bunny."`}},{id:`p02`,text:{"en-US":`The tooth doctor's room was bright and quiet. In the middle sat a big chair that went up and down.

"Whee!" said Momo. The chair tilted back, and a round light shone on the ceiling.

"Hello, Momo," said Dr. Lina. "I'm going to count your teeth with this tiny mirror. Open wide, like a hippo."

"Aaaaah," said Momo.`}},{id:`p03`,text:{"en-US":`"One, two, three..." Dr. Lina counted all the way to twenty. "Twenty teeth. All clean, all strong. Well done."

Momo had thought it would be scary. But all she felt was a cool little mirror and a tickle.

"That's it?" she said.

"That's it," smiled Dr. Lina. "Brush every morning and night, and your teeth will stay shiny."

Momo got a sticker. It was a smiling tooth.`}},{id:`p04`,text:{"en-US":`After that, they went to the aquarium. It was dim and blue inside, with fish everywhere.

There was a long glass tunnel. Momo walked through it with her head tipped back. Above her swam a huge grey shape.

It was a shark.

Momo held Bunny a little tighter. The shark swam closer and closer, and then it smiled. Rows and rows of pointy teeth.`}},{id:`p05`,text:{"en-US":`"Good morning," said the shark in a deep, slow voice. "I am Sir Chomp. Don't worry. I only eat fish, and only at lunchtime."

Momo giggled. "Hello, Sir Chomp. You have so many teeth!"

"I do," said Sir Chomp proudly. "Look closely. They are in rows, and there are more rows behind them."

Momo pressed her nose to the glass. "Why do you need extra teeth?"`}},{id:`p06`,text:{"en-US":`"Because sharks lose teeth all the time," said Sir Chomp. "Crunch a fish, and a tooth might fall out. No problem. The next tooth from the row behind moves forward to take its place, like a moving belt. Over a lifetime, a shark can go through thousands of teeth."

"Thousands!" said Momo.

"Thousands," said Sir Chomp. "What about you? Do you get a new tooth every time one falls out?"`}},{id:`p07`,text:{"en-US":`Momo thought. "My teeth are going to fall out when I'm bigger. Mom said."

"I thought so," said Sir Chomp. "But it's different for you, isn't it?"

"I think so," said Momo.

"Then ask your mom."

Momo ran to Mom. "Mom! Do I get lots of new teeth, like Sir Chomp?"`}},{id:`p08`,text:{"en-US":`Mom smiled. "No, sweetheart. You'll get two sets in your life. The twenty you have now are your baby teeth. When you're about six, they'll start to wiggle and fall out. Then your grown-up teeth come in. And those have to last you your whole life."

Momo's eyes went wide. She ran back to the glass.

"Sir Chomp! I only get one more set. I have to be careful!"`}},{id:`p09`,text:{"en-US":`"That's the right idea," said Sir Chomp, nodding slowly. "I get thousands, so I can be careless. You get one set. That makes yours very special."`}},{id:`p10`,text:{"en-US":`"What should I do?" asked Momo.

"Brush in the morning and at night," said Sir Chomp. "Count to a hundred and twenty, or sing your favourite song. Your teeth are covered with a hard shiny layer called enamel. It is the hardest part of your whole body. But sugar and germs can wear it down. Brushing keeps it strong."

Momo grinned. "Enamel. I like that word."`}},{id:`p11`,text:{"en-US":`"Everybody does," said Sir Chomp. "Now, off you go. I have a very important lunch to be late for."

He gave a big, toothy smile and swam away into the blue.`}},{id:`p12`,text:{"en-US":`That night, Momo stood on her little stool in the bathroom.

She brushed the front. She brushed the back. She brushed the top and the bottom. She sang her favourite song twice, with her mouth full of foam.

"Good job," said Mom.

Momo looked at her shiny smile in the mirror.

"These are my special teeth," she whispered. "I'll take care of them, Sir Chomp."

She snuggled into bed with Bunny and her smiling-tooth sticker.

And she fell asleep, dreaming of a shark swimming slowly through the blue.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Sharks grow new teeth all the time. Their teeth are in rows, and when one falls out, the next one moves forward to take its place. A shark can use thousands of teeth in its life.

2. People get two sets of teeth. Children have twenty baby teeth. Around age six they start to fall out, and grown-up teeth grow in. Those have to last a whole lifetime.

3. Enamel is the hardest part of your body. It covers and protects your teeth. Brushing in the morning and at night helps keep it strong.`}}],activityIds:[`treehouse_sir_chomp_q1`,`treehouse_sir_chomp_q2`,`treehouse_sir_chomp_q3`]},{id:`treehouse_snuffle`,title:{"en-US":`Momo and Snuffle the Hedgehog`},worldId:`treehouse`,friendIds:[`snuffle`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-snuffle-the-hedgehog.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`It was a chilly November evening at Grandma and Grandpa's house, and the garden was covered in leaves.

Orange ones. Brown ones. Yellow ones. They lay in great crunchy piles all over the lawn.

"Time for a big job," said Grandpa, handing Momo a small rake. "We're going to build a leaf pile in the quiet corner of the garden, behind the shed."

"Why?" asked Momo.`}},{id:`p02`,text:{"en-US":`"You'll see," said Grandpa, with a twinkle.

Momo raked and raked until her cheeks were pink and her woolly hat was full of leaves. Grandpa piled them up, together with some twigs and a few old logs. When they were done, it looked like a big, messy, crunchy bed.

"There," said Grandpa. "A very special house."

"For who?"

"Shh," said Grandma, coming out with three mugs of hot chocolate. "Wait until it's dark."`}},{id:`p03`,text:{"en-US":`When the stars came out, they all sat quietly on the back step with a little torch.

Momo wriggled. "What are we waiting for?"

"Be still," whispered Grandpa. "Listen."

Snuffle, snuffle, snuffle.

Something small was moving across the grass. It was round and brown and bristly, with a pointy nose and tiny black eyes. It was walking with the little, quick steps of someone in a hurry.`}},{id:`p04`,text:{"en-US":`"A hedgehog!" whispered Momo.

"Don't shine the torch right at him," said Grandma softly. "Just watch."

The hedgehog trundled up to the new leaf pile and stopped. He sniffed it. He walked around it. Then he looked up and spotted Momo, sitting very still on the step.`}},{id:`p05`,text:{"en-US":`"Evening," said the hedgehog, in a sleepy, snuffly voice. "I'm Snuffle. Is this a new pile?"

Momo's mouth fell open. "You can talk!"

"Only when I'm very sleepy," said Snuffle, with a huge yawn. "I'm nearly ready for my winter nap. Excuse me. Yaaawn."

"Do you take a nap in the winter?"

"Oh, a very long one," said Snuffle. "Months and months. It's called hibernation."`}},{id:`p06`,text:{"en-US":`Momo thought she understood. "Like a nap, but longer. Like when I have my sleep at night."

"Hee, hee," said Snuffle. "No, no. Much, much deeper."

Momo had been so sure it was just a long nap. She had been wrong, and she loved it.

"Deeper how?" she asked.`}},{id:`p07`,text:{"en-US":`"When you sleep, your heart goes thump-thump-thump-thump, not too fast and not too slow," said Snuffle. "Put your hand on your chest."

Momo put her hand on her chest. Thump, thump, thump.

"Normally, my heart goes like that, only much faster. It beats about a hundred and ninety times in a minute."

"Wow! That's fast!"`}},{id:`p08`,text:{"en-US":`"But when I hibernate, it slows down. Down, down, down, until it beats only about twenty times a minute. Thump." He waited. "Thump."

"That's so slow!" said Momo.

"And that's not all. My body gets cold, too. Almost as cold as the air outside. If you picked me up, I'd feel chilly, and I wouldn't move."

"But you wouldn't be hurt?"`}},{id:`p09`,text:{"en-US":`"Not at all. It saves energy. I don't need much food when my body is quiet. That's how I last the whole winter."

Momo looked at her mug of hot chocolate. "I'd be very cold."

"You'd wear a coat," said Snuffle. "I wear spines."`}},{id:`p10`,text:{"en-US":`"Why do you need the leaf pile?"

"It's my bedroom," said Snuffle, gazing at the heap with affection. "A hedgehog makes a nest out of leaves and twigs, tucked away somewhere safe and quiet. The leaves keep me snug, like a duvet. I climb in, curl up in a ball, and sleep until spring."

"Did Grandpa make you a bedroom?"`}},{id:`p11`,text:{"en-US":`"He did, and it's very comfy. Hedgehogs don't have many safe places these days. Thank you, Grandpa."

"You're welcome, Snuffle," said Grandpa, who had been listening with a very big smile.`}},{id:`p12`,text:{"en-US":`"I have one request," said Snuffle. "Please don't poke my nest, and don't wake me up. It's very hard for a hedgehog to wake up and go back to sleep in the middle of winter. It's best to let me snore."

"I promise," said Momo. "We'll leave it alone."

Snuffle gave one more enormous yawn. "Goodnight, then. See you in spring."

He wriggled into the leaf pile, rustle, rustle, rustle, until all that was left was a small, spiky bump. Then everything was still.`}},{id:`p13`,text:{"en-US":`Months went by.

Momo went back to school. The cold weather went away. One sunny morning in April, when the grass was soft and green and the daffodils had come up, Momo came back to Grandma's garden for the Easter holiday.

"Can we check the leaf pile?" she asked.

"Only from a distance," said Grandma. "We don't poke it."`}},{id:`p14`,text:{"en-US":`They crept up to the quiet corner behind the shed, and they stood very still.

The leaves moved. Something rustled inside. Then out of the pile came a small, round, bristly head with a pointy nose.

Snuffle, snuffle.

"Is it spring?" asked a very sleepy voice. "I'm starving."

"Snuffle!" whispered Momo.

"Hello, Momo," said Snuffle, blinking in the sunlight. "You've grown. Is there any breakfast?"`}},{id:`p15`,text:{"en-US":`Grandma had put out a shallow dish of fresh water. Snuffle slurped it up, wobbled across the grass, and vanished under the hedge, hunting for his first meal in months.

Momo watched him go, with her hands clasped tight under her chin.

"Snuffle's awake," she whispered. "The spring is here."`}},{id:`p16`,text:{"en-US":`Today I Learned

1. A hibernating hedgehog's heart beats very, very slowly. An awake hedgehog's heart beats about 190 times a minute, but during hibernation it slows to about 20 beats a minute.

2. A hibernating hedgehog's body gets cold. It cools down to nearly the same temperature as the air around it, which saves energy through the winter.

3. Hedgehogs make a nest of leaves and twigs for winter. They curl up inside it, and it is best to leave the nest alone so they aren't woken up.`}},{id:`p17`,text:{"en-US":`Safety note: never touch or poke a wild hedgehog or its nest. If you see a hedgehog out in the daytime or in the cold of winter, tell a grown-up, who can call a local wildlife rescue.`}}],activityIds:[`treehouse_snuffle_q1`,`treehouse_snuffle_q2`,`treehouse_snuffle_q3`]},{id:`treehouse_spindle`,title:{"en-US":`Momo and Spindle the Spider`},worldId:`treehouse`,friendIds:[`spindle`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-spindle-the-spider.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`It had rained all afternoon at Grandma's house, and Momo was bored.

She had drawn three pictures. She had built a tower out of cushions. She had counted the raindrops on the window until she lost count at forty-one.

"When will the rain stop?" she sighed.

"Soon," said Grandma, putting down her knitting. "Listen."

Momo listened. The pat, pat, pat on the roof had slowed down. Then it stopped.

"Let's sit on the veranda," said Grandma. "After rain, the garden smells wonderful."`}},{id:`p02`,text:{"en-US":`They sat on the little wooden bench. The air smelled of wet earth and jasmine flowers. Every leaf in the garden sparkled, and drops fell from the roof, plip, plop, into a puddle.

Momo walked to the end of the veranda and stopped.

"Grandma! Come and see!"`}},{id:`p03`,text:{"en-US":`Between the pillar and the jasmine bush hung something that looked like a tiny, silver bicycle wheel. It was covered in raindrops, and every drop shone like a little bead.

"It's a spider web," said Grandma. "A beautiful one."

Momo looked closer. Then she saw something else. In the middle of the web, a bit torn at one side, sat a small brown spider with striped legs.`}},{id:`p04`,text:{"en-US":`Momo took a step back. "Grandma, there's a bug in the middle."

"Stay and look," said Grandma gently. "We don't touch spiders or webs. But looking is always allowed."`}},{id:`p05`,text:{"en-US":`"I'm not a bug, dear," said the spider, in a very small, very polite voice. "I'm Spindle."

Momo's eyes grew round. "You can talk!"

"Only after the rain," said Spindle. "Everything is quiet, and people finally have time to listen."

"Sorry, Spindle. I thought spiders were insects."

"Everyone does," said Spindle, straightening a leg. "But I'm not an insect. Count my legs."`}},{id:`p06`,text:{"en-US":`Momo counted carefully. "One, two, three, four, five, six, seven, eight. Eight legs!"

"Eight," said Spindle. "Insects have six legs. Spiders have eight. And insects have three parts to their bodies, while I have only two. So I'm an arachnid, which is a different family."

"An ara... arachnid," said Momo slowly. "Like a long, tricky word for a small animal."

"Exactly," said Spindle, delighted.

Momo had been so sure. She had been wrong, and it made her curious instead of cross.`}},{id:`p07`,text:{"en-US":`"Your web has a hole in it," said Momo, pointing.

Spindle sighed. "The rain knocked it. A big drop fell right through."

"Oh no! Shall I fix it? Grandma has tape, and a stick, and..."

"Please don't," said Spindle quickly. "It's very kind of you, but I'll do it myself. It's my job."

"How do you make a web?"`}},{id:`p08`,text:{"en-US":`"With silk," said Spindle. "I make it inside my own body, and it comes out of tiny spinners at the back of my tummy. It starts out as a liquid, and it turns into a thread as soon as it touches the air."

"A thread from your tummy!"`}},{id:`p09`,text:{"en-US":`"And here's a secret," said Spindle. "My silk is incredibly strong. Thin as it is, if you made a thread of silk as thick as a pencil, it would be stronger than a steel rope of the same size."

Momo looked at the thin silver wheel. It trembled in the wind, but it did not break.

"That's amazing," she said. "It looks like it could break if I sneezed."

"Please don't sneeze," said Spindle.

Momo giggled and covered her nose with both hands.`}},{id:`p10`,text:{"en-US":`Spindle climbed to the torn edge. She worked quickly, her eight legs moving in turn. A new thread appeared, stuck to one spoke, and joined it to the next.

"How long does it take?" asked Momo.

"A web like this takes me about an hour," said Spindle. "And when a web gets old or dirty, I eat it up."

"You eat your web?" said Momo, wrinkling her nose.`}},{id:`p11`,text:{"en-US":`"Mmm-hmm. Then I use the silk to make a brand-new one. Nothing gets wasted."

"That's like Grandma. She saves the rice and makes fried rice the next day."

"Your grandma is very wise," said Spindle.

"I heard that," called Grandma from the bench, smiling.`}},{id:`p12`,text:{"en-US":`The sun peeked through the clouds. A beam of light touched the web, and all the raindrops lit up like tiny lamps.

"Oh," whispered Momo.

"It's the best time of day," said Spindle. "When the sun comes out, everything shines."

She tucked her legs close and settled in the middle of the web. "Now I must wait. Dinner usually flies by, if I'm patient. Goodbye, Momo."

"Goodbye, Spindle. I won't touch your web. I promise."

"Thank you. A spider needs good neighbours."`}},{id:`p13`,text:{"en-US":`Momo went back to the bench and leaned against Grandma's arm. The garden was quiet and golden. Far away, a bird began to sing.

"Grandma," she said, "spiders aren't insects. They have eight legs. And their silk is stronger than steel."

"I think I knew the first part," said Grandma. "But not the second."

"And they eat their own webs."`}},{id:`p14`,text:{"en-US":`"Well!" said Grandma. "I didn't know that either. I learned something today."

Momo didn't feel bored anymore. She watched the silver wheel shine in the evening light, and she whispered, so softly that only the garden could hear:

"Good luck with your new web, Spindle."`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Spiders are not insects. Spiders have eight legs and two body parts, while insects have six legs and three body parts. Spiders belong to a family called arachnids.

2. Spider silk is very strong. A spider makes silk inside its body, and it turns into a thread when it touches the air. Thread for thread, spider silk can be stronger than steel.

3. Spiders recycle their webs. An old web can be eaten, and the spider uses the silk to make a new one.`}},{id:`p16`,text:{"en-US":`Safety note for grown-ups: we look at spiders but never touch them. If a spider is inside the house, ask an adult to help.`}}],activityIds:[`treehouse_spindle_q1`,`treehouse_spindle_q2`,`treehouse_spindle_q3`]},{id:`ocean_splashy`,title:{"en-US":`Momo and Splashy the Sea Otter`},worldId:`ocean`,friendIds:[`splashy`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-splashy-the-sea-otter.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Sunday morning, Momo and her parents went to the aquarium.

Dad's phone kept buzzing, and Mom was checking her messages. It had been a busy week, and they both had a lot to finish.

"Just five more minutes," said Dad.

"Look, there's the otter pool," said Mom, pointing. "Go and see, Momo. We'll be right behind you."`}},{id:`p02`,text:{"en-US":`Momo walked up to the big glass window. On the other side, the water was clear and blue, and three sea otters were floating on their backs.`}},{id:`p03`,text:{"en-US":`Two of the otters were napping. But a small one was swimming in circles at the edge of the pool, watching a big otter fiddle with a clam.

The big otter was Mum. She was holding a clam on her tummy and banging it with a stone. Tap, tap, tap.

The small otter swam close. Splash! He flicked water at her.

Mum didn't look up. Tap, tap, tap.`}},{id:`p04`,text:{"en-US":`Splash! Splash! He flicked more water, right in her face.

"Not now, Splashy," said Mum, wiping her eyes.

Splashy pulled a piece of seaweed off the rocks and dropped it on her head. Mum sighed.

He tugged her tail. He grabbed her stone and hid it behind his back.

"SPLASHY!" said Mum. "Give that back."`}},{id:`p05`,text:{"en-US":`Splashy gave a tiny, naughty smile and swam off with the stone, but his smile didn't last. He floated to the corner by the glass, and his shoulders drooped.

Momo pressed her nose to the window.`}},{id:`p06`,text:{"en-US":`"Hello," she said, quietly.

Splashy turned. His eyes got big and round. He swam up to the glass.

"You can see me?"

"Of course," said Momo. "I'm Momo. Why are you splashing your mum? She's busy."

"I know she's busy," mumbled Splashy. "She's always busy. She's cracking clams for lunch, or finding food, or cleaning her fur. I just want her to look at me."`}},{id:`p07`,text:{"en-US":`"But she got cross," said Momo.

"I know. That's okay," said Splashy. "At least she looked."

Momo thought about this carefully. Dad had said "five more minutes" three times, and her tummy felt a bit flat.

"Splashy," she said slowly, "I think you wanted attention. But when you do naughty things, your mum gets cross and you both feel bad."

"Yes," said Splashy, his voice small. "But I don't know any other way."`}},{id:`p08`,text:{"en-US":`"What if you just asked?"

"Asked?" said Splashy. "Mum is so busy."

"You could say, 'Mum, will you play with me when you're done?' Then she'd know what you wanted. She can't guess if you splash."

Splashy looked at his Mum, tapping away at the clam. He took a deep breath.

He swam over and tugged very gently. "Mum? Can you play with me when you've finished your clam?"`}},{id:`p09`,text:{"en-US":`Mum put down her stone. She looked at his face. Her eyes went soft.

"Oh, Splashy," she said. "Is that what the splashing was about? Of course I will. Let me finish this one, and then we'll play. I'm sorry I was so busy."

Splashy's whole body wiggled with happiness.

Through the glass, Momo clapped.`}},{id:`p10`,text:{"en-US":`When Mum finished, the two otters floated side by side on their backs. Momo watched.

"Splashy's mum is teaching him to float," said a zookeeper at the window.

"Why does she have to teach him?" asked Momo. "Can't he float already?"`}},{id:`p11`,text:{"en-US":`"Otter pups are born with fur so fluffy that it traps tiny bubbles of air," said the keeper. "That helps them bob like corks. But they still have to learn to swim and dive from their mums."

"He is bobbing like a cork," said Momo.

"And look," said the keeper. "When sea otters sleep, they sometimes hold hands. It keeps them from drifting apart."`}},{id:`p12`,text:{"en-US":`Momo watched. Mum reached out and took Splashy's paw in hers, and they floated together, round and cosy, with their eyes half closed.

"That's the nicest thing I've ever seen," whispered Momo.`}},{id:`p13`,text:{"en-US":`Behind her, two sets of footsteps hurried up.

"Sorry, sorry!" said Dad. His phone was in his pocket. "All done. What did we miss?"

Momo turned around. For a second she felt like saying, "It's okay," like always. But she remembered Splashy.

"I wanted to show you the otters," she said. "And I wanted you to hold my hand."`}},{id:`p14`,text:{"en-US":`Dad's face changed. He crouched down. "Of course, sweetheart. Thank you for telling me."

Mom knelt too. "We were so busy that we didn't see. We're here now."

They each took one of Momo's hands and stood together at the glass. Momo felt warm all the way down to her toes.

On the other side, two sea otters floated hand in hand, and one small otter smiled.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Sea otters use tools. They hold a stone on their tummy and use it to crack open shellfish like clams.

2. Baby otters float, but they have to be taught to swim. Their fluffy fur traps air, which helps them bob like corks. Their mums teach them to swim and dive.

3. Sea otters sometimes hold hands while they sleep. This helps them stay together and not drift apart in the water.`}}],activityIds:[`ocean_splashy_q1`,`ocean_splashy_q2`,`ocean_splashy_q3`]},{id:`desert_stretch`,title:{"en-US":`Momo and Stretch the Giraffe`},worldId:`desert`,friendIds:[`stretch`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-stretch-the-giraffe.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday morning, the whole family squeezed into the car with a big bag of snacks.

"Where are we going?" asked Momo.

"To a safari park," said Dad. "A place where we drive through, and the animals walk around us."

Momo sat up straight. "Real animals? Outside the car?"

"Real animals," said Mom. "And we'll keep the windows up, unless the rangers say it's okay."`}},{id:`p02`,text:{"en-US":`Momo pressed her nose to the window and counted every cow, goat, and chicken they passed. By the time they reached the park gate, she had counted forty-two.`}},{id:`p03`,text:{"en-US":`At the gate, a ranger in a green uniform handed Dad a leaflet.

"Drive slowly," she said. "Keep the windows closed, and don't get out of the car. And the giraffes may come to say hello. If they do, you can feed them carrots from the basket."

"Yay!" said Momo.

They drove past zebras with black-and-white stripes, and past a lazy herd of deer. Then Dad stopped the car.`}},{id:`p04`,text:{"en-US":`"Look up," he whispered.

Momo looked up. And up. And up.

A pair of long, spotted legs stood beside the car. Above them was a body. Above that was a neck. And right at the top, a long, gentle face with big brown eyes and two little horns covered in fur, was peering down through the sunroof.`}},{id:`p05`,text:{"en-US":`"Hello," said the giraffe, in a slow, deep voice. "I'm Stretch."

Momo gasped. "You talked!"

"Only to people who say please," said Stretch. "It's the giraffe way."

"Please can I give you a carrot?" asked Momo.

"Yes, please," said Stretch.

The ranger had said the window could open a little for feeding. Dad opened it a tiny bit, and Momo held out a carrot.`}},{id:`p06`,text:{"en-US":`A long, dark purple tongue came down and curled around it, very gently. Slurp! The carrot vanished.

"Your tongue is purple!" said Momo.

"Yes," said Stretch proudly. "And it's very long. Nearly as long as your arm. Dark colour helps protect it from the sun, because I use it to pull leaves from thorny trees all day."

"Doesn't it get sunburnt?"

"The dark skin helps. A giraffe doesn't wear sunscreen."

Momo giggled so hard that she nearly dropped the carrots.`}},{id:`p07`,text:{"en-US":`"Stretch," she said, "your neck is so long. It must have a hundred bones."

"A hundred?" said Stretch. "Ha! Guess again."

"A thousand?"

"Seven."

Momo blinked. "Seven? That's all?"

"Seven," said Stretch. "The very same number as you."

"I haven't got a long neck."

"Feel it."

Momo put her hand on the back of her neck. She felt little bumps in a row, one after another.`}},{id:`p08`,text:{"en-US":`"My neck has little bumps."

"Those are your neck bones. You've got seven. I have seven. Mine are just much, much longer. Each one is as long as your forearm."

Momo thought about it. She had been so sure that a long neck needed lots of bones. She had been wrong, and she loved it.

"Dad," she said. "Giraffes and I have the same number of neck bones!"

"Do we?" said Dad, with a big smile. "Seven, I think."

"Seven!"`}},{id:`p09`,text:{"en-US":`Stretch lowered his head until his nose was just outside the car window. "Would you like to hear a secret?"

"Yes, please."

"When a baby giraffe is born, it's born standing up. It drops down from its mother onto the ground. And within an hour, it's up and walking."

"An hour!" said Momo. "That's quick."

"We have to be," said Stretch. "The grass is no place to stay lying down."`}},{id:`p10`,text:{"en-US":`"Does it hurt?"

"It's a bit of a bump," said Stretch. "But the mummy giraffe is right there. Giraffe mummies are very good at keeping babies safe."

"My mummy is good at that too," said Momo. Mom, in the front seat, smiled over her shoulder.`}},{id:`p11`,text:{"en-US":`Stretch looked up at the sky. "I should go. There are acacia trees waiting for me."

"Thank you for the carrots, Stretch," said Momo.

"Thank you for saying please," said Stretch. "It's rare these days."

He lifted his head. Slowly, slowly, he walked away across the field, with long, swinging steps. His spots glowed gold in the sun.`}},{id:`p12`,text:{"en-US":`Dad started the car, and they drove on. Momo turned in her seat to watch the tall, graceful shape grow smaller.

At lunchtime, they sat on a bench under a tree, eating rice and fried chicken from the picnic bag.

Momo kept touching her neck. "One, two, three, four, five, six, seven," she counted, as she found each little bump.

"What are you doing?" asked Mom.

"I'm counting my giraffe bones," said Momo.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. A giraffe has seven neck bones, just like you. A giraffe's neck bones are very, very long, but a human neck has the same number: seven.

2. A giraffe's tongue is long and dark purple. The dark colour helps protect it from the sun while the giraffe pulls leaves from thorny trees.

3. A baby giraffe is born standing up. It drops to the ground, and within about an hour it can stand and walk.`}}],activityIds:[`desert_stretch_q1`,`desert_stretch_q2`,`desert_stretch_q3`]},{id:`desert_suri`,title:{"en-US":`Momo and Suri the Meerkat`},worldId:`desert`,friendIds:[`suri`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-suri-the-meerkat.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo and her cousin Kiko went to a wildlife park with Aunt Rina.

They stopped at a wide sandy area with rocks and little holes in the ground.

"Meerkats," said Aunt Rina.

They were small and brown, with pointy faces and long tails. Some were digging. Some were scratching in the sand. Some were eating.

But one of them was doing nothing at all.`}},{id:`p02`,text:{"en-US":`He stood on top of a rock, straight up on his back legs, with his front paws hanging down. He did not dig. He did not eat. He just stood there, turning his head slowly, left and right.

Momo felt sorry for him.

"Aunty," she said, "that one is left out. Nobody is playing with him."

"Hmm," said Aunt Rina. "Let's watch him a bit longer."`}},{id:`p03`,text:{"en-US":`The meerkat kept standing. Left. Right. Left. Right.

"Or maybe he's lazy," said Kiko. "Everyone else is working."

Then a voice came from the rock.

"Lazy?" said the meerkat. "I am doing the most important job here."

Momo stepped closer to the fence. "You're just standing."`}},{id:`p04`,text:{"en-US":`"I am the lookout," said the meerkat. "My name is Suri. While the others dig for food, they cannot look up. Their faces are in the sand. So somebody has to watch the sky and the grass for danger."

Momo looked at the digging meerkats. It was true — their heads were all down.

"So they can eat because you are watching?"

"Exactly," said Suri.`}},{id:`p05`,text:{"en-US":`"But then you never get to eat," said Momo, worried again.

"Watch," said Suri.

A few minutes later, another meerkat trotted over to the rock. Suri climbed down, and the other one climbed up and stood tall in exactly the same way.

Then Suri went and started digging happily in the sand.

Momo turned to Aunt Rina with wide eyes. "They swap!"`}},{id:`p06`,text:{"en-US":`"They take turns," said Aunt Rina. "Nobody has to do it all day. Everyone gets a turn to watch, and everyone gets a turn to eat."

Momo watched the new lookout standing tall on the rock.

Then she noticed something.

"Aunty, why do they have dark patches around their eyes? Are they tired?"

"They are not tired," said Suri from the sand. "Those dark patches are like sunglasses."

"Sunglasses?"`}},{id:`p07`,text:{"en-US":`"I have to look up at the bright sky all day, watching for birds," said Suri. "The sun is very strong. The dark fur around my eyes soaks up the bright light, so I am not blinded. That way I can keep looking up."

Momo pretended to put on sunglasses and looked up at the sky. "Now I'm a lookout."`}},{id:`p08`,text:{"en-US":`Then, suddenly, the lookout on the rock made a sharp sound.

Every single meerkat vanished. In one second. Into the holes in the ground. Gone.

Momo jumped. "Where did they go?"

Aunt Rina pointed up. A large bird was passing high overhead.`}},{id:`p09`,text:{"en-US":`"That call means 'danger from the sky'," said Suri's voice from somewhere underground. "We have different calls for different dangers. A sky call means dive into the hole right now. A ground call, like for a snake, means something else — stand together and look at it."

"You have different words?" said Momo.

"We do," said Suri.`}},{id:`p10`,text:{"en-US":`The bird flew away. The lookout made a softer sound. And one by one, little pointy faces popped back out of the holes.

Momo laughed out loud. "They're back!"`}},{id:`p11`,text:{"en-US":`On the way out, Momo and Kiko invented a game.

Kiko stood on a bench with his paws — his hands — hanging down, turning his head left and right. Momo pretended to dig in the grass.

Then they swapped. Momo stood tall on the bench and Kiko dug.

"Sky danger!" shouted Kiko, and they both dropped down giggling.

They played it all the way to the car.`}},{id:`p12`,text:{"en-US":`At home that evening, Momo stood on a chair during dinner with her hands hanging down.

"Momo, sit and eat," said Mom.

"I can't," said Momo seriously. "I'm the lookout. You eat first. Then we swap."

Dad laughed so hard he had to put his fork down.

Later, in bed, Momo was quiet for a while, thinking.`}},{id:`p13`,text:{"en-US":`"Mom," she said, "when everybody in this house is asleep... who is the lookout?"

Mom sat on the edge of the bed.

"Dad and I are," she said. "We take turns. Just like the meerkats."

Momo pulled her blanket up to her chin.

"So somebody is always watching," she said.

"Always," said Mom.

Momo smiled and closed her eyes.

And she slept the whole night through, deeply and safely, because somebody was standing tall.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Meerkats take turns being the lookout. While the others dig for food with their heads down, one stands tall and watches for danger, and then they swap.

2. The dark patches around a meerkat's eyes work like sunglasses, soaking up bright light so it can keep looking up at the sky.

3. Meerkats have different alarm calls for different dangers. One call means danger from the sky, and a different call means danger on the ground.`}}],activityIds:[`desert_suri_q1`,`desert_suri_q2`,`desert_suri_q3`]},{id:`treehouse_barong`,title:{"en-US":`Momo and the Barong`},worldId:`treehouse`,friendIds:[`barong`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-the-barong.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`In Bali, Dad said they were going to see a dance in the evening.

"What kind of dance?" asked Momo.

"A Barong dance," said Dad. "Very old. Very important here."`}},{id:`p02`,text:{"en-US":`They sat down on a bench with lots of other people. In front of them was a stage with a stone gate at the back, and a split gateway decorated with cloth. Men in white shirts and headcloths sat to one side with instruments made of metal.

Then the music started.

Ting-ting-ting-ting. TONG. Ting-ting-ting.`}},{id:`p03`,text:{"en-US":`It was loud and bright and fast, like rain made of bells. Momo sat up very straight. She had never heard anything like it.

"That's the gamelan," said Dad.

And then, through the gate, something came out.`}},{id:`p04`,text:{"en-US":`It was big. It was covered in thick golden fur that shook when it moved. It had huge round eyes, a great red face, and a mouth full of teeth. Bits of mirror on its body flashed in the light.

And its jaw went CLACK. CLACK. CLACK.

Momo pressed herself into Dad's side and put her hands over her eyes.

"I don't like it," she whispered.`}},{id:`p05`,text:{"en-US":`"Just watch a little," said Dad. "Look at its feet."

Momo opened her fingers a tiny bit and looked down.

Under the golden fur, at the front, she saw two human feet. Bare feet, with anklets.

And at the back — two more human feet.

Momo sat up.

"Dad," she said slowly. "There are four feet."

"Yes."

"Four feet means..." She counted on her fingers. "Two people!"`}},{id:`p06`,text:{"en-US":`"Two dancers," said Dad. "One at the front, holding up the head and making the jaw clack. One at the back, being the body and the tail. They have to move together perfectly, or the Barong looks silly."

Momo watched properly now. The Barong pranced and turned and shivered its fur, and the two sets of feet stepped in time, like one animal.

"They're a team," she said.

Momo was not scared anymore. She was interested.`}},{id:`p07`,text:{"en-US":`The Barong moved around the stage, shaking his fur, snapping his jaw, looking this way and that.

"Is he the bad one?" asked Momo.

"No," said Dad. "He is the good one. The protector. In the story, the Barong stands in the way of bad things and keeps people safe."

Momo looked at the big round eyes and the clacking teeth again.`}},{id:`p08`,text:{"en-US":`"So he only looks scary," she said, "but he's on our side."

"That's right."

Momo thought about that. "Like a big dog that barks at strangers."

Dad laughed. "Something like that."`}},{id:`p09`,text:{"en-US":`When the dance finished, people clapped. The two dancers came out from under the costume, wiping their faces. The front one was an older man. The back one was younger.

Dad said hello, and the older man came over. His name was Pak Wayan.

"Were you frightened?" he asked Momo kindly.

Momo nodded honestly. "At the beginning."`}},{id:`p10`,text:{"en-US":`"That is alright," said Pak Wayan. "He has a strong face. That is on purpose."

"Is it heavy?" asked Momo.

"Very heavy," said Pak Wayan, rubbing his shoulders. "I have done this since I was a boy. My teacher taught me, and I am teaching him." He nodded at the younger dancer, who smiled.

Then Pak Wayan said something Momo did not expect.`}},{id:`p11`,text:{"en-US":`"We do not leave the Barong lying around. He is not a toy. When we are not dancing, he stays in the temple, and we look after him properly. People bring offerings to him."

Momo looked at the golden costume resting on its stand. It did look like it was resting, not like it was folded up.

"So he lives here," she said.

"He belongs here," said Pak Wayan.`}},{id:`p12`,text:{"en-US":`Back at the hotel, Momo had an idea.

She got a blanket and put it over her head. Then she made Dad crouch behind her and hold her waist.

"You're the back," she said. "I'm the head. Now walk when I walk."

They tried. Dad went left when Momo went right and they both fell over onto the bed.

"You're a terrible back!" said Momo, laughing.`}},{id:`p13`,text:{"en-US":`"This is much harder than it looks," said Dad, out of breath.

They tried six more times. On the seventh, they crossed the whole room together without falling.

"We did it!" shouted Momo. "We're one animal!"`}},{id:`p14`,text:{"en-US":`In bed later, Momo could still hear the gamelan in her head. Ting-ting-ting. TONG.

She thought about the big golden face with the strong eyes, standing in the doorway, keeping the bad things out.

"Dad," she said sleepily, "I liked him in the end."

"I thought you might," said Dad.

And Momo fell asleep, feeling very well protected.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. A Barong is danced by two people at once — one at the front holding the head and clacking the jaw, and one at the back as the body. They must move together as one.

2. The Barong is a protector. In the story he stands against bad things and keeps people safe, even though his face looks fierce.

3. The Barong is treated with respect, not like a toy. When there is no performance, he is kept properly in the temple, and people bring him offerings.`}}],activityIds:[`treehouse_barong_q1`,`treehouse_barong_q2`,`treehouse_barong_q3`]},{id:`treehouse_tomtom`,title:{"en-US":`Momo and Tomtom the Tomato`},worldId:`treehouse`,friendIds:[`tomtom`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-tomtom-the-tomato.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday morning, the sun wasn't even up yet.

"Wake up, sleepyhead," whispered Mom. "We're going to the market!"

Momo rubbed her eyes. "Now?"

"The best things go early," said Mom. She handed Momo a little woven basket. "This one is yours."

Momo hugged her basket and hopped out of bed.`}},{id:`p02`,text:{"en-US":`The market was already awake. It was loud and busy and full of smells. Fried banana, fresh bread, spices, and wet leaves.

Voices called from every side. "Spinach, ten thousand!" "Fresh fish, fresh fish!" "Sweet oranges, come and try!"

Momo's eyes went wide. She had never seen so many people.`}},{id:`p03`,text:{"en-US":`"Momo," said Mom, "it's very crowded here. You hold my hand, or you hold my basket handle. Not one second without. Okay?"

"Okay!" said Momo. She took the handle of Mom's basket with one hand, and her own basket with the other. Now they were joined, like two ducklings.`}},{id:`p04`,text:{"en-US":`First, they stopped at a stall piled high with vegetables. Behind it sat a lady with a big smile and a flowered scarf.

"Good morning, Bu Ani," said Mom. "Do you have carrots?"

"Always, for you," said Bu Ani. She held up a bunch. The carrots were orange and long, with feathery green tops.

"Where do carrots grow?" asked Momo. "On a tree, like apples?"`}},{id:`p05`,text:{"en-US":`Bu Ani laughed. "Not on a tree, little one!"

"Under the ground," said Mom. "The orange part is a root. It grows down in the soil, and only the green tops stick out."

Momo stared. "Under the ground? Like a secret?"

"Just like a secret," said Bu Ani, winking.`}},{id:`p06`,text:{"en-US":`Momo thought she had been so sure. She had been wrong, and she decided that she liked being wrong when the answer was this good.`}},{id:`p07`,text:{"en-US":`Mom moved on to look at the fish. Momo, still holding the handle, turned around and noticed a big pile of round red things.

"Mom! What are these?"

"Tomatoes," said Mom. "Pick some for the soup, please."

Momo chose the reddest, roundest tomato she could find. She held it in her hands. It was warm from the sun.

"Hello, tomato," she said.

"Hello!" said a small voice.`}},{id:`p08`,text:{"en-US":`Momo nearly dropped it. The tomato had two shiny spots like eyes. "You talked!"

"Only at the market," said the tomato. "I'm Tomtom. I'm a very popular tomato."`}},{id:`p09`,text:{"en-US":`"Tomtom, are you a vegetable?" asked Momo. "Carrots are vegetables."

"Ha!" said Tomtom. He rolled a little on her hand. "Everybody thinks so. But I'm a fruit."

"A fruit! Like a banana?"

"Sort of," said Tomtom proudly. "A fruit is the part of a plant that grows from a flower and has seeds inside. Cut me open, and you'll see lots of tiny seeds. That makes me a fruit."`}},{id:`p10`,text:{"en-US":`"Like an apple?"

"Just like an apple."

"But we put you in soup!" said Momo.

"We cook with fruits and vegetables," said Tomtom. "A cook doesn't mind what a plant calls me."

Momo giggled. She turned him over in her hand and thought about the seeds hiding inside.`}},{id:`p11`,text:{"en-US":`"What are the other things?" she asked. "The green ones?"

"Those are leaves," said Tomtom. "Spinach and water spinach. We eat the leaves of those plants. Carrots, we eat the roots. Rice, we eat the seeds. Tomatoes, we eat the fruit. Plants have lots of different parts."

"So when I eat soup, I might eat roots and leaves and fruit all at once?"`}},{id:`p12`,text:{"en-US":`"You might," said Tomtom. "Your soup is a whole plant party."

Momo laughed so loudly that Bu Ani looked over.

"Who is she talking to?" asked Bu Ani.

"A tomato," said Mom, smiling, without turning around.`}},{id:`p13`,text:{"en-US":`They bought tomatoes, carrots, spinach, eggs, and a little bag of rambutans. Momo carried her small basket, with Tomtom sitting on top like a king.

"Thank you for the lesson," she whispered.

"My pleasure," said Tomtom. "Now put me in the soup, and I'll tell you if it's good."`}},{id:`p14`,text:{"en-US":`At home, the sun was up and the kitchen was bright. Mom cut a tomato in half, and Momo saw the tiny seeds inside, just like Tomtom had said.

"Look, Mom! Seeds!"

"So there are," said Mom.

For breakfast, they had warm rice, an egg, and a bowl of tomato and spinach soup. Momo slurped every drop.

"It's good," she announced. "Tomtom said so."`}},{id:`p15`,text:{"en-US":`Mom smiled. She had been up since five, and her feet hurt. But she took a long, happy look at her daughter's red cheeks.

"Thank you for being such a good market helper," she said. "You held on tight."

"I did," said Momo, proud. "I was like a duckling."`}},{id:`p16`,text:{"en-US":`That night, Momo went to bed early. Her feet were tired and her hands still smelled of tomatoes. She thought about the carrots, asleep under their blanket of soil, and she smiled all the way to sleep.`}},{id:`p17`,text:{"en-US":`Today I Learned

1. A tomato is a fruit. A fruit grows from a flower and has seeds inside. That is why a tomato is a fruit, even though we cook it like a vegetable.

2. A carrot is a root. It grows under the ground, and only the green tops stick out above the soil.

3. We eat different parts of plants. We eat roots (carrots), leaves (spinach), seeds (rice), and fruits (tomatoes).`}}],activityIds:[`treehouse_tomtom_q1`,`treehouse_tomtom_q2`,`treehouse_tomtom_q3`]},{id:`treehouse_tori`,title:{"en-US":`Momo and Tori the Triceratops`},worldId:`treehouse`,friendIds:[`tori`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-tori-the-triceratops.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`Momo and Dad went to a sleepover at the big museum.

There were sleeping bags all over the floor. Momo's sleeping bag was right in front of the biggest skeleton in the hall.

It was taller than Dad. Its head was as big as a car door, with a wide bony collar behind it, and three long horns pointing forward. Two over its eyes. One on its nose.`}},{id:`p02`,text:{"en-US":`Momo pulled her sleeping bag up to her chin.

"Dad," she whispered, "that one looks angry."

"Let's ask the guide," said Dad.

A scientist named Bu Dewi came over with a flashlight. "That's a Triceratops," she said. "The name means 'three-horned face'. Can you count the horns?"

Momo counted with one finger. "One, two, three."

"Very good. Now tell me: what do you think it ate?"

Momo looked at the horns again. "Other dinosaurs. It pokes them."

Bu Dewi smiled. "Keep thinking. I'll be back."`}},{id:`p03`,text:{"en-US":`The lights went low. Everyone got quiet.

Momo could not sleep. She kept looking at the big skull.

Then something went creak.

Momo sat up. The skull was tilting, just a little, toward her.

"Hello," said a slow, deep voice. "You've been staring at me for an hour."

Momo held her sleeping bag tight. "Are you angry?"

"Angry?" said the voice. "Why would I be angry?"

"You have three horns."`}},{id:`p04`,text:{"en-US":`The skeleton made a sound like a laugh. "My name is Tori. And I never ate a single animal in my whole life."

Momo's mouth fell open. "Never?"

"Not once. I ate plants. Ferns and leaves and tough green branches. I was a plant eater, just like a cow."

"Then what are the horns for?"`}},{id:`p05`,text:{"en-US":`"Mostly for staying safe," said Tori. "If something bigger came near, I lowered my head and pointed all three at it. Usually it decided to leave. I did not want to fight anyone. I wanted to eat my ferns in peace."

Momo let out a long breath. "So the horns are like a fence."

"A very good fence," said Tori.`}},{id:`p06`,text:{"en-US":`Momo crept closer to Tori's face. He had a hard, curved beak at the front, like a parrot's.

"What's that for?"

"Snipping," said Tori. "I snip off branches with my beak. But then I have to chew them, and plants are tough."

He opened his jaw a little. Inside were rows and rows of small teeth, packed tightly together like the pages of a book.

"Count them," said Tori.`}},{id:`p07`,text:{"en-US":`Momo started counting. She got to fifteen and lost track. She started again. She got to nineteen and lost track again.

"There are too many!"

"Hundreds," said Tori. "When one tooth wore down, another one moved up to take its place. I always had fresh teeth for chewing. That's how I could eat all those tough plants every day."

Momo touched her own front tooth, which was wobbly.

"When mine falls out, a big one will come," she said. "But only once."

"Lucky for your dentist," said Tori.`}},{id:`p08`,text:{"en-US":`Momo looked up at the big bony collar behind his head.

"Tori, what's the collar for?"

"That's my frill," said Tori. "Scientists think it helped us recognize each other. Everyone's frill was a little different. And it made us look even bigger."

"So it's like a name tag," said Momo.

"A very large name tag," said Tori.

Momo yawned. She lay down again and pulled up her sleeping bag.`}},{id:`p09`,text:{"en-US":`Then she thought of something else.

"Tori? Where are you now? I mean... really?"

The skull was quiet for a moment.`}},{id:`p10`,text:{"en-US":`"A very long time ago," said Tori, "I lived, and then I lay down in the mud. Slowly, over millions of years, my bones turned into stone. That's what a fossil is. And one day, scientists dug me up and put me together, so people like you could meet me."

"You turned into stone?"

"My bones did. That's how we know I was here."`}},{id:`p11`,text:{"en-US":`Momo looked at the skeleton for a long time. It didn't look angry anymore. It looked patient.

"Thank you for telling me," she whispered.

"Thank you for asking," said Tori. "Most people only take photos."`}},{id:`p12`,text:{"en-US":`In the morning, Bu Dewi came around with a tray of muffins.

"Well, Momo? Did you work out what it ate?"

"Plants," said Momo, sitting up. "Ferns and leaves. He snips them with his beak and chews them with hundreds of teeth. The horns are a fence."

Bu Dewi stared at her. "Who told you that?"

Momo looked at the skull. It stood perfectly still, the way a skeleton should.

"I worked it out," said Momo, and took a muffin.

Dad grinned all the way through breakfast.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Triceratops means "three-horned face," and it only ate plants. Its horns were used for staying safe from bigger animals, not for hunting.

2. A Triceratops had hundreds of teeth in tightly packed rows. When one wore down, another moved up to replace it, so it could always chew tough plants.

3. Fossils are bones that turned to stone over millions of years. Scientists dig them up and build skeletons so we can learn about animals that lived long ago.`}}],activityIds:[`treehouse_tori_q1`,`treehouse_tori_q2`,`treehouse_tori_q3`]},{id:`ocean_walu`,title:{"en-US":`Momo and Walu the Walrus`},worldId:`ocean`,friendIds:[`walu`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-walu-the-walrus.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`A few days after the reindeer, Momo's family went out on a boat in the cold northern sea.

Momo wore two jackets, a hat, and thick gloves. She could only just bend her arms.

The guide was a woman named Miss Kari. She handed Momo a small pair of binoculars.

"Watch the rocks," she said.

Momo watched. The rocks were brown and lumpy and piled on top of each other.`}},{id:`p02`,text:{"en-US":`Then one of the rocks moved.

Momo nearly dropped the binoculars. "Dad! The rocks are alive!"

"Those aren't rocks," said Miss Kari. "Those are walruses."

Now that Momo knew, she could see them properly: enormous brown animals lying against each other, so close together that it was hard to tell where one ended and the next began. Some had long white tusks hanging down.`}},{id:`p03`,text:{"en-US":`"Why are they all squashed together?" asked Momo. "There's lots of space."

"They like it that way," said Miss Kari. "It keeps them warm, and they feel safe."`}},{id:`p04`,text:{"en-US":`Then Momo noticed something strange.

"Miss Kari," she said, worried. "That one is pink. Really pink. Is he sunburned?"

She pointed at a large walrus lying near the top of the rocks, who was a rosy pink all over.

"And that one," she said, pointing at another that had just climbed out of the sea, "is almost white. Is he sick?"`}},{id:`p05`,text:{"en-US":`Miss Kari laughed. "Neither. Watch the white one for a while."

Momo watched. The pale walrus lay still, resting in the wind.

And slowly — so slowly Momo almost missed it — he began to turn pink too.

Momo lowered the binoculars. "He's changing colour!"`}},{id:`p06`,text:{"en-US":`"When a walrus is in the freezing water, the blood pulls away from the skin to keep his insides warm," said Miss Kari. "That makes him look pale. When he comes out and warms up, the blood comes back to his skin, and he turns pink."

"So pink means warm," said Momo.

"Pink means warm and comfortable," said Miss Kari.

Momo pulled off one glove and looked at her own fingers, which were going a bit pink too.

"I'm a walrus," she announced.`}},{id:`p07`,text:{"en-US":`Then one of the walruses in the water decided to come out.

He swam up to the edge of the ice. Then he lifted his head high and drove both tusks down into the ice with a crunch.

Momo gasped. "He's hurting himself!"

"Watch what happens," said Dad.`}},{id:`p08`,text:{"en-US":`The walrus pulled. Using his tusks like two hooks, he heaved his huge body up out of the water and onto the ice, and then flopped forward.

"He climbed with his teeth," said Momo slowly.

"That's exactly what they are," said Miss Kari. "Tusks are teeth. Very long ones. And walruses use them as climbing tools to pull themselves out of the water."`}},{id:`p09`,text:{"en-US":`From the ice, the walrus turned his big whiskery face toward the boat.

"Hello," he said. "My name is Walu. And yes, my dentist is very proud of me."

Momo laughed so hard she fogged up the binoculars.`}},{id:`p10`,text:{"en-US":`Momo looked at Walu's face. It was covered in hundreds of thick whiskers, like a very messy brush.

"Why do you have so many whiskers?"

"Because it's dark down there," said Walu.

"Down where?"`}},{id:`p11`,text:{"en-US":`"At the bottom of the sea, where my food is," said Walu. "Clams. They hide in the mud. It is dark and cloudy, and my eyes are not much use. So I feel for them with my whiskers. My whiskers can tell a stone from a clam without looking."

Momo touched her own cheek where whiskers would be.

"Then what?"`}},{id:`p12`,text:{"en-US":`"Then I put my mouth over the shell," said Walu, "and I suck the clam right out of it. Like a straw."

"That's the best thing I've ever heard," said Momo.`}},{id:`p13`,text:{"en-US":`On the way back, the boat rocked gently and the sea was grey and calm. Momo sat close to Dad and watched the rocks get smaller.

At the hotel that night, Momo had an idea.

She asked Mom to turn off the light. Then she reached out into the dark toward the little table beside her bed, with her fingers spread wide.`}},{id:`p14`,text:{"en-US":`She felt a cup. Then a book. Then, right at the edge — her small wooden reindeer.

"Found it," she said. "Without looking."

"What are you doing?" asked Mom.

"Being a walrus," said Momo, holding it against her chest.

She thought about the dark, cold water far away, and a huge whiskery face moving slowly along the bottom of the sea, feeling for dinner.

And she fell asleep, warm and pink all over.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. A walrus's tusks are very long teeth, and it uses them like hooks to pull its heavy body out of the water and onto the ice.

2. Walruses find food in the dark using their whiskers. At the bottom of the sea it is too dark to see, so they feel for clams in the mud.

3. A walrus changes colour. It looks pale in freezing water, because the blood moves away from the skin to keep the body warm, and turns pink again once it warms up.`}}],activityIds:[`ocean_walu_q1`,`ocean_walu_q2`,`ocean_walu_q3`]},{id:`treehouse_wiggy`,title:{"en-US":`Momo and Wiggy the Worm`},worldId:`treehouse`,friendIds:[`wiggy`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-wiggy-the-worm.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`It rained all morning. When it stopped, Grandpa said, "Good. Now the garden will be easy to dig. Get your boots."

Momo pulled on her rubber boots and followed him outside. The ground was dark and soft and smelled like rain.

Grandpa pushed his spade into the wet soil and turned it over.

And there, wriggling in the fresh dirt, was a long thin pink-brown creature.`}},{id:`p02`,text:{"en-US":`Momo jumped back a step. "Grandpa! Get it away! It's gross!"

"Careful now," said Grandpa, and gently moved the spade aside so the little creature was safe. "That's just an earthworm. And she's a very good friend to this garden."

"A friend?" said Momo, staying well back. "It doesn't even have a face."`}},{id:`p03`,text:{"en-US":`"Hello," said a small, calm voice from the dirt. "You're right, actually. I don't have eyes. Or ears. My name is Wiggy."

Momo peered a little closer, still keeping her distance. "No eyes? Then how do you know where to go?"

"I don't need to see," said Wiggy. "I feel light on my skin, and I feel if the ground shakes. That's enough for me."`}},{id:`p04`,text:{"en-US":`Momo noticed something on the path. Lots of worms, lying still on the wet concrete.

"Grandpa, why do so many come out after it rains? Are they trying to escape the wet mud?"

"It's almost the opposite," said Grandpa. "Come here. I'll show you something."

He crouched down and pointed to Wiggy in the soil.

"Try to find her nose," he said.`}},{id:`p05`,text:{"en-US":`Momo looked. There was no nose. No mouth she could see clearly either. Just smooth pink skin.

"She hasn't got one that you can see," said Grandpa. "Worms breathe through their skin. Air has to pass right through it, into their body."

"Through their SKIN?" said Momo, looking at her own arm.`}},{id:`p06`,text:{"en-US":`"That's why their skin always has to stay wet," said Wiggy. "If I dry out, I can't breathe at all. Dry skin doesn't work for breathing."

"So after it rains..." said Momo slowly.`}},{id:`p07`,text:{"en-US":`"The soil fills up completely with water," said Wiggy. "Every little gap gets full. And down there, I can't get enough air moving through my skin. So I come up to the surface, where the wet air is easier to breathe, until the ground can breathe again too."

Momo looked at the worms on the path with new eyes. "You're not running away. You're coming up for air."

"Exactly," said Wiggy.

Momo crouched down properly now, close to Grandpa.`}},{id:`p08`,text:{"en-US":`Grandpa turned over another patch of soil with his spade. It was dark, crumbly, and rich, and smelled earthy and good.

"Feel this dirt," he said.

Momo pressed her fingers into it. It was soft, like chocolate cake crumbs.

"This is good soil," said Grandpa. "And Wiggy and her family helped make it."

"How?" asked Momo.`}},{id:`p09`,text:{"en-US":`"I eat old dead leaves, and bits of plants, and dirt," said Wiggy. "It goes in one end of me, and comes out the other end, all broken down small. That's the best food a plant can have."

Momo made a face. "So the dirt goes through you?"`}},{id:`p10`,text:{"en-US":`"All day," said Wiggy, sounding proud rather than embarrassed. "And while I'm doing it, I'm also digging tunnels. Long, thin tunnels through the soil."

Grandpa pointed at the freshly dug earth. Momo could see tiny tunnels running through it, like thin straws.`}},{id:`p11`,text:{"en-US":`"Those tunnels let air and water get down to the plant roots," said Grandpa. "Without worms, soil gets hard and packed tight, and roots can't breathe or drink properly."

Momo stared at the vegetable patch, full of tomato plants and beans.

"So our tomatoes need you," she said.

"We work well together," said Wiggy.`}},{id:`p12`,text:{"en-US":`Grandpa handed Momo a small trowel. "Want to help me dig the new row? Gently, though."

Momo knelt down in the wet soil and dug carefully, watching for any sign of pink.

She found two more worms. Both times, she stopped digging and moved her hand to the side instead of pushing through.

"I'm not hurting you," she told them each time.`}},{id:`p13`,text:{"en-US":`By the time the sun came out properly, Momo's knees were covered in mud, and so were her hands, and she didn't mind at all.`}},{id:`p14`,text:{"en-US":`That evening, in the bath, Momo watched the dirt swirl off her hands and down the drain.

"Grandpa says worms don't have eyes," she told Mom, scrubbing between her fingers. "But they still know everything they need to know."

"That's a nice thought," said Mom.`}},{id:`p15`,text:{"en-US":`In bed, Momo lay with her arms out flat on top of the blanket, thinking about breathing through skin. She tried to imagine air going in through her arm instead of her nose. It felt impossible and wonderful at the same time.

"Goodnight, Wiggy," she whispered to the dark window. "Thank you for the tomatoes."

And with dirt still under two of her fingernails, Momo fell asleep.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. Earthworms breathe through their skin, so their skin must always stay damp. After rain, worms come to the surface not to escape the wet, but to find enough air, since the soil underground has filled up with water.

2. Earthworms eat old leaves and soil, and what comes out the other end is rich, healthy soil that helps plants grow.

3. Earthworm tunnels let air and water reach plant roots. Without worms, soil packs together too tightly for roots to breathe or drink well.`}}],activityIds:[`treehouse_wiggy_q1`,`treehouse_wiggy_q2`,`treehouse_wiggy_q3`]},{id:`treehouse_zoom`,title:{"en-US":`Momo and Zoom the Swallow`},worldId:`treehouse`,friendIds:[`zoom`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-zoom-the-swallow.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Sunday afternoon, Grandpa came to the door holding something flat, long, and colourful.

"What is it?" asked Momo.

"A kite," said Grandpa. "I made it myself. Want to fly it?"

Momo jumped up and down. "Yes! Yes! Yes!"

The kite was bright red, with a blue stripe down the middle and a long tail of knotted ribbons. Momo held it in both arms like a baby.`}},{id:`p02`,text:{"en-US":`They walked to the big field at the end of the village. It was wide and green, with a line of coconut trees on one side and rice paddies on the other.`}},{id:`p03`,text:{"en-US":`At the middle of the field, Grandpa held out the string reel.

"Hold it tight," he said. "I'll lift the kite. You run!"

Momo ran as fast as she could. Her feet pounded on the grass. She looked back.

The kite was dragging along the ground, bumping behind her.

"It's not flying!" she called.

"Run faster!" said Grandpa.`}},{id:`p04`,text:{"en-US":`Momo ran faster. Her cheeks were red and her breath was loud. The kite still bumped along the grass.

She stopped, panting. "Grandpa, I'm running as fast as I can. I think the kite is broken."

"It isn't," said Grandpa. He licked his finger and held it up. "Hmm. No wind."`}},{id:`p05`,text:{"en-US":`Just then, something small and dark swooped over Momo's head.

Zip!

It was a bird with a shiny blue back, a creamy tummy, and a long forked tail like a pair of scissors. It zoomed past, turned in mid-air, and landed on the string of the kite.

"Excuse me," said the bird. "I couldn't help noticing. You're doing it wrong."

Momo's mouth fell open. "You can talk!"`}},{id:`p06`,text:{"en-US":`"Only to kite-flyers," said the bird. "I'm Zoom. I'm a swallow."

"I'm Momo. Am I really doing it wrong?"

"A little," said Zoom. "You think the kite flies because you run fast. But that isn't what makes it fly."`}},{id:`p07`,text:{"en-US":`"What does?" asked Momo.

"Wind," said Zoom. "Wind is just air that is moving. You can't see it, but you can feel it on your face. Look at the leaves."

Momo looked at the coconut palms. Their long leaves were still.`}},{id:`p08`,text:{"en-US":`"Today there's hardly any wind," said Zoom. "So the kite can't go up. When the wind blows, it pushes under the kite and lifts it, like a hand under a paper plane. Your running can help a little, but without wind, a kite can't fly for long."

"So I need to wait?"

"Wait, and watch the leaves," said Zoom. "In the meantime, I'll show you what wind does for me."`}},{id:`p09`,text:{"en-US":`Zoom took off and circled the field. He soared up high, then down low, then straight at Momo's nose, and swerved away at the last second.

"Wow!" said Momo. "You're so fast!"

"Swallows are made for flying," said Zoom, landing again. "We have long, pointed wings and a forked tail. That helps us turn very quickly. We catch our dinner in the air. Little insects! Zip, snap, gone."`}},{id:`p10`,text:{"en-US":`"You eat bugs while you fly?" said Momo.

"Every day," said Zoom. "Yummy ones."

"What's your favourite?"

"Mosquitoes," said Zoom. "Please tell everybody."

Momo laughed. "I'll tell everyone."`}},{id:`p11`,text:{"en-US":`Then Momo noticed something. A coconut leaf had started to wave. Then another. Then all of them, nodding together.

"Zoom!" she called. "The leaves are moving!"

"Now!" said Zoom. "Hold the string and stand still. Don't run. Let the wind do the work."

Grandpa lifted the kite. Momo held the string with both hands and stood still.`}},{id:`p12`,text:{"en-US":`The kite shivered. It lifted. Higher, higher, and then, whoosh, up it went into the sky.

"It's flying!" screamed Momo. "I'm not even running!"

"That's how you do it," said Zoom. "Wind does the lifting, you do the holding."

The red kite swung in the blue sky, with its ribbon tail wiggling behind it.

"What does the tail do?" asked Momo.`}},{id:`p13`,text:{"en-US":`"It keeps the kite steady," said Zoom. "Without it, the kite would spin and tumble. A tail is like a good friend. It keeps you from wobbling."`}},{id:`p14`,text:{"en-US":`The sun sank low. The sky turned gold, and Zoom fluttered up beside the kite.

"Do you know something funny?" he called down. "In Indonesian, a kite and a swallow have the same name."

"Layang-layang!" said Grandpa, laughing. "That's true. We call both of them layang-layang."

"So the kite is named after me!" said Zoom. "Or I'm named after the kite. I can't decide."

Momo giggled. "Then you're twins."`}},{id:`p15`,text:{"en-US":`"Twins," said Zoom proudly. "But I'm the one that eats mosquitoes."

When it was time to go home, Grandpa helped Momo reel in the kite. It came down slowly, like a tired bird. Zoom did one last loop around her head.

"Goodbye, Momo. Remember. Wind, not running."

"Goodbye, Zoom!"`}},{id:`p16`,text:{"en-US":`Momo held the kite in her arms. She and Grandpa walked home through the golden field, with a cool breeze behind them, gently pushing them along.`}},{id:`p17`,text:{"en-US":`Today I Learned

1. Wind is moving air. You can't see it, but you can feel it, and you can see the leaves move. A kite flies when the wind pushes under it and lifts it up.

2. Swallows catch insects while they fly. They have long, pointed wings and a forked tail, which helps them turn quickly in the air.

3. A kite's tail keeps it steady. Without a tail, many kites would spin and tumble. In Indonesian, both a kite and a swallow are called "layang-layang".`}}],activityIds:[`treehouse_zoom_q1`,`treehouse_zoom_q2`,`treehouse_zoom_q3`]},{id:`treehouse_falls_asleep_at_school`,title:{"en-US":`Momo Falls Asleep at School`},worldId:`treehouse`,friendIds:[],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-falls-asleep-at-school.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Tuesday night, Momo did not want to sleep.

She was building a tall tower out of blocks. It was almost as tall as her knee.

"Momo, it's bedtime," said Mom.

"Five more minutes!" said Momo.

Mom gave her five more minutes. Then five more. Then Mom turned off the light and said, "Now it really is bedtime."`}},{id:`p02`,text:{"en-US":`But Momo was not finished. When Mom left, Momo sat up in the dark and kept building. Click. Click. Click.

She looked at the clock. She could not read it yet, but she knew it was very late, because outside everything was quiet. Even the dogs had stopped barking.

Finally she lay down. Her eyes closed all by themselves.`}},{id:`p03`,text:{"en-US":`In the morning, Mom called her three times.

"Momo. Momo. Momo, wake up."

Momo's arms felt heavy. Her legs felt heavy. Even her hair felt heavy.

"I'm not tired," said Momo, with her eyes still closed.

She did not want breakfast. She dropped her shoe twice. On the way to school, she did not talk at all.

At school, Bu Sari clapped her hands and everyone sat down.`}},{id:`p04`,text:{"en-US":`"Children, I have wonderful news," said Bu Sari. "Today, after quiet time, we are going to play the drums! A real big drum. Everyone gets a turn."

The whole class cheered. Nina bounced up and down. Momo cheered too.

Drums! Momo loved loud things.

Then came quiet time. Everyone lay down on the mats with the fan humming softly above them.`}},{id:`p05`,text:{"en-US":`Momo lay down on her mat. She was thinking about the drum. Boom, boom, boom.

Her eyes felt warm.

She would just close them for one second.

Just one second...`}},{id:`p06`,text:{"en-US":`"Momo. Momo?"

Momo opened her eyes. Everyone was standing up and putting on their shoes. Bags were being packed. The room was noisy.

Nina was next to her, holding her bag. "Momo, you slept the WHOLE time."

Momo sat up fast. "Where is the drum?"

"We already did it," said Nina. "It was so loud! Bu Sari let me hit it four times. Everyone got a turn."`}},{id:`p07`,text:{"en-US":`Momo looked around the room. The big drum was already back in the corner, with a cloth over it.

Her chin started to wobble.

"I missed it," she said.

Bu Sari came and sat down next to her on the mat.

"You were very deeply asleep," she said kindly. "Even the drum did not wake you. Do you know why?"

Momo shook her head.`}},{id:`p08`,text:{"en-US":`"Because your body needed sleep, and it took it," said Bu Sari. "When we don't sleep enough at night, our body just takes the sleep later. It doesn't ask us first."

Momo rubbed her eyes. "But I wanted to be awake."`}},{id:`p09`,text:{"en-US":`"I know," said Bu Sari. "Here is something interesting. Do you know that you grow while you are sleeping? Not while you're running. Not while you're eating. While you're sleeping."

Momo looked at her own arms. "I grow at night?"`}},{id:`p10`,text:{"en-US":`"You do. And there's more," said Bu Sari. "Everything you learned today — every song, every word, every new thing — your brain packs it away and saves it while you sleep. So sleeping is how you keep what you learned."

Momo thought about that for a long moment.

"Bu Sari," she said quietly, "will we ever do the drum again?"

"Next week," said Bu Sari. "The drum is not going anywhere."

Momo let out a big breath.`}},{id:`p11`,text:{"en-US":`That evening, something new happened.

Momo was playing with her blocks. The tower was getting tall. Mom looked at the clock and opened her mouth to say something.

But before Mom could speak, Momo put the blocks down.

"I'm going to bed," said Momo.

Mom blinked. "Are you feeling okay?"

"Next week there is a drum," said Momo seriously. "And I am going to be awake."`}},{id:`p12`,text:{"en-US":`Mom laughed and picked her up.

Momo brushed her teeth. She got under her blanket. The room was dark and warm.

"Mom," she whispered, "am I growing right now?"

"Not yet," said Mom, smiling. "First you have to fall asleep."

So Momo closed her eyes and stayed very still, waiting to grow.

And that is exactly what she did.`}},{id:`p13`,text:{"en-US":`The next Tuesday, Momo hit the drum eleven times.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Our bodies grow while we sleep. Most growing happens at night, not during the day.

2. Sleep helps us keep what we learned. While we sleep, our brain saves the songs, words, and new things we learned that day.

3. If we don't sleep enough at night, our body takes the sleep later — sometimes at the wrong time, like in the middle of something fun.`}}],activityIds:[`treehouse_falls_asleep_at_school_q1`,`treehouse_falls_asleep_at_school_q2`,`treehouse_falls_asleep_at_school_q3`]},{id:`treehouse_gets_lost_at_the_mall`,title:{"en-US":`Momo Gets Lost at the Mall`},worldId:`treehouse`,friendIds:[],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-gets-lost-at-the-mall.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`On Saturday, Momo went to the big mall with Mom to buy new shoes.

Before they went in, Mom crouched down to Momo's level.

"Momo, let's practice our rule," she said. "What do you do if you can't find me?"

Momo had heard this before. She said it in a sing-song voice. "Stop. Stay where I am. Find a helper."

"And who is a helper?"`}},{id:`p02`,text:{"en-US":`"Someone wearing a uniform," said Momo. "Or a mom with kids."

"And what do you never do?"

"Never go outside with anyone. Never leave the building."

"Good girl," said Mom. "We probably won't need it today. But it's good to know, just in case."

They went inside.`}},{id:`p03`,text:{"en-US":`The mall was busy and bright. There were lights, music, and a hundred legs walking in every direction.

Momo stopped at a window to look at a toy dinosaur. She looked at its long neck, its tiny front legs, its spiky back.

"Mom, look at this one—"

She turned around.`}},{id:`p04`,text:{"en-US":`The lady standing where Mom had been was not Mom. It was somebody else, in a red jacket, looking at her phone.

Momo's chest went tight. "Mom?"

She looked left. People. She looked right. More people. No Mom anywhere.

For one second, Momo wanted to run. Her legs wanted to go find Mom right now, push through the crowd, call out loudly.`}},{id:`p05`,text:{"en-US":`But then she remembered the sing-song voice from outside.

Stop. Stay where I am. Find a helper.

Momo planted both feet exactly where she was standing, right in front of the toy shop window.

Her heart was beating fast. Her eyes filled up a little. But she did not move her feet.

"I'm staying right here," she whispered to herself. "Mom is looking for me too."`}},{id:`p06`,text:{"en-US":`She looked around, slowly this time, the way Mom had taught her. Not at everyone. Just for a uniform.

Near the escalator, a woman in a blue mall uniform with a name badge was helping an old man find a shop on a map.

Momo looked at her for a long moment. Her legs felt wobbly. Walking up to a stranger felt like the hardest thing in the world.`}},{id:`p07`,text:{"en-US":`But Mom's voice was in her head. A helper is safe to ask.

Momo walked over, slowly, and stood next to the woman until she finished helping the old man.

"Hello," said Momo, in a small voice. "I can't find my mom."

The woman in blue crouched down right away. "Okay. You're safe. My name is Bu Rika. I work here. What's your name?"

"Momo."`}},{id:`p08`,text:{"en-US":`"Good, Momo. You did exactly the right thing, staying in one place and asking me. Now, do you know your mom's name? Or her phone number?"

Momo had practiced this one too. "Mom's name is Sinta. Her phone number is zero eight one..." She said all the numbers slowly, counting on her fingers the way she'd practiced at home.`}},{id:`p09`,text:{"en-US":`Bu Rika wrote it down and picked up a radio on her shoulder. "I've got a Momo here, by the toy shop, looking for her mom, Sinta."

A voice crackled back. "Copy that. We'll check the cameras and make an announcement."

A few seconds later, a calm voice came over the speakers all through the mall.`}},{id:`p10`,text:{"en-US":`"Would Sinta, mother of Momo, please come to the information desk near the toy shop."

Momo looked up at the ceiling, amazed. "They said my name on the speaker!"

"The whole mall is helping now," said Bu Rika, smiling.`}},{id:`p11`,text:{"en-US":`Momo stood with Bu Rika for what felt like a very long time, but was really only about two minutes.

Then, through the crowd, she saw Mom — walking fast, then almost running, scanning every face.

"MOM!"

Mom dropped down and wrapped both arms around her so tight Momo nearly lost her breath.

"I turned around for ONE second," said Mom, her voice shaking a little. "I am so sorry."`}},{id:`p12`,text:{"en-US":`"I stayed in one place," said Momo into Mom's shoulder. "Like you said. And I found a helper. Her name is Bu Rika."

Mom looked up at Bu Rika with her eyes full of tears. "Thank you. Thank you so much."

"She did all the hard work herself," said Bu Rika. "She stayed calm and she remembered what to do. That's rare, even for grown-ups."`}},{id:`p13`,text:{"en-US":`They still bought the new shoes. But on the way home, Momo was quieter than usual, holding Mom's hand extra tight, even in the car park where there weren't many people at all.

"Mom," she said, "I was scared."

"I know," said Mom. "It's okay to be scared. You were brave anyway. That's what mattered."

"Being brave doesn't mean not scared?"

"No," said Mom. "Being brave means doing the right thing even when you ARE scared. And you did."`}},{id:`p14`,text:{"en-US":`That night, Momo lay in bed with her new shoes still in their box on the floor, waiting to be worn tomorrow.

"Mom," she said sleepily, "can we practice the rule again sometime? Just so I don't forget?"

"Every single time we go somewhere busy," said Mom. "I promise."

Mom kissed her forehead and turned off the light.`}},{id:`p15`,text:{"en-US":`Momo thought about the moment her feet had planted themselves still, even though her whole body wanted to run. She thought about Bu Rika's kind, calm face, and her own voice saying her mom's phone number out loud, one number at a time.

She had done it. All by herself, for two whole minutes, and it had worked.

And with that thought keeping her warm, Momo fell asleep.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. If you get separated from a parent, stop and stay exactly where you are. Moving around to search makes it harder for your parent to find you.

2. A helper is someone wearing a uniform, like a staff member, security guard, or police officer — or a mom with kids nearby. It is safe to ask a helper for help, but never go outside or leave the building with anyone.

3. Knowing a parent's full name and phone number is a superpower. Saying it clearly, one number at a time, helps a helper find your family quickly.`}}],activityIds:[`treehouse_gets_lost_at_the_mall_q1`,`treehouse_gets_lost_at_the_mall_q2`,`treehouse_gets_lost_at_the_mall_q3`]},{id:`space_awan`,title:{"en-US":`Momo and Awan the Little Cloud`},worldId:`space`,friendIds:[`awan`],status:`published`,provenance:`Owner-supplied English story source-stories/story-momo-and-awan-the-cloud.md, imported word for word on 4 Dec 2026 (Buboz).`,pages:[{id:`p01`,text:{"en-US":`After lunch, Momo lay down in the grass and looked up at the sky.

One cloud looked exactly like a bunny, with two soft round ears.

"That's not a bunny," said a small voice. "That's me."

Momo sat up fast. "You can talk?"`}},{id:`p02`,text:{"en-US":`"My name is Awan," said the cloud. "And I'm not made of cotton, like you might think. I'm made of millions and millions of tiny, tiny drops of water, floating together, high up in the sky."

"Can I touch you?" asked Momo.

"You could fly right through me," said Awan. "I'm just water and air."

"Awan, why are some clouds white and some are gray?" asked Momo.`}},{id:`p03`,text:{"en-US":`"It depends how much water I'm carrying," said Awan. "A little water, and I stay light and white. A lot of water, and I turn heavy and gray — and that means rain is coming soon."

Awan puffed up a little. "Actually... I'm feeling rather heavy right now."

Plip. Plop. Plip, plop, plop!

The rain fell softly over the grass. Momo watched from under a big leaf.`}},{id:`p04`,text:{"en-US":`When the rain stopped, the sun came back out — and a bright rainbow curved across the sky.

"The sunlight passes right through my raindrops," said Awan, "and it splits into all those colors. It's not magic. It's just light, bending."

That evening, Momo watched the clouds turn pink and orange outside her window.

"Goodnight, Awan," she whispered.

Far away, a soft, puffy voice drifted back: "Goodnight, Momo. Sleep soft — like a cloud."

And Momo did.`}},{id:`p05`,text:{"en-US":`Today I Learned

Clouds are made of millions of tiny water droplets floating in the air — not cotton.

A cloud with a little water looks white and light. A cloud with a lot of water looks gray and heavy, which often means rain is coming.

A rainbow appears when sunlight passes through raindrops and splits into many colors.`}}],activityIds:[`space_awan_q1`,`space_awan_q2`,`space_awan_q3`]},{id:`jungle_badu`,title:{"en-US":`Momo and Badu the Rhino`},worldId:`jungle`,friendIds:[`badu`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-badu-the-rhino.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`Very early in the morning, Grandpa woke Momo up.

"Momo, time to get up. Today I want to take you somewhere special."

Momo sat straight up. "Where, Grandpa?"

"To Ujung Kulon," said Grandpa with a smile. "I used to work there as a forest ranger. A very rare animal lives there. It's called the Javan rhino. In the whole world, Javan rhinos live only there."`}},{id:`p02`,text:{"en-US":`"Only in Indonesia?" Momo's eyes went round. "Let's go, Grandpa!"

They took a small boat across the calm sea. The morning breeze was cool, and birds flew low over the water.

When they reached the forest, Grandpa and Momo walked slowly along a damp path. Momo looked left and right, searching.

One hour went by. No rhino.

Two hours went by. Still no rhino.`}},{id:`p03`,text:{"en-US":`Momo began to droop. "Grandpa, there aren't any rhinos. Maybe they've moved away."

Grandpa crouched down beside Momo and pointed at the ground. "Look at this."

In the muddy ground was a big footprint with three toes.

"That's a rhino footprint!" whispered Grandpa. "Rhinos are shy, Momo. They don't like to show themselves straight away. If we're patient and go slowly, maybe we'll be lucky."`}},{id:`p04`,text:{"en-US":`Momo nodded. They followed the footprints, slowly and without a sound.

Then they heard something. Brrsss... splosh... squelch, squelch!

Momo peeked out from behind a bush. And there, in a mud wallow, was a big rhino, covered all over in brown mud!

Momo gasped. "Grandpa! The rhino is so dirty! Did he fall in? We have to help him!"`}},{id:`p05`,text:{"en-US":`Suddenly, the rhino turned his head and laughed. "Hee hee, I didn't fall in! My name is Badu. I'm having a mud bath on purpose!"

"On purpose?" Momo was puzzled. "But you're so dirty, Badu."`}},{id:`p06`,text:{"en-US":`"That's my secret," said Badu proudly, and he rolled over once more. Splosh! "This mud is like a cream that protects me. When the sun is hot, the mud keeps my skin cool. And when bugs want to bite me, they can't get through the mud. So for me, a mud bath keeps me healthy!"`}},{id:`p07`,text:{"en-US":`Momo laughed and laughed. "I thought you needed a bath, but you've already had one! A mud bath, not a water bath!"

Grandpa laughed too. "There you go, Momo. Now you've learned something new."

Momo crept slowly closer. She looked at the horn on Badu's nose.

"Badu, your horn looks very hard. Is it made of bone?"

"No," said Badu. "Look at your own nails."`}},{id:`p08`,text:{"en-US":`Momo looked at her fingernails. "My nails?"

"Yes!" said Badu. "My horn is made of the same stuff as your nails and your hair. So my horn is like a giant fingernail growing on my nose!"

"A fingernail on your nose!" Momo giggled until she couldn't stop. "That's so funny!"`}},{id:`p09`,text:{"en-US":`Then Badu lifted his head and sniffed and sniffed. He looked towards Grandpa and asked, "By the way, Momo, why is the tree next to you wearing a hat?"

"That's not a tree, Badu! That's my grandpa!" said Momo, laughing.`}},{id:`p10`,text:{"en-US":`"Oh, sorry, sorry!" said Badu, embarrassed. "My eyes aren't very good. Rhinos can't see very clearly. But don't worry, my nose and ears are excellent. I knew you were coming a long time ago, because I could smell you from far away!"

"So you knew we were here all along?" Momo was amazed.`}},{id:`p11`,text:{"en-US":`"Of course," said Badu with a wink. "I was just waiting to see if you were patient enough. And you were. So I came out."

Grandpa smiled proudly. "You see, Momo? Your patience paid off."

Before they said goodbye, Momo made a promise. "Badu, I'll help look after your forest. I'll tell my friends that Indonesia has a very special rhino."`}},{id:`p12`,text:{"en-US":`"Thank you, Momo," said Badu warmly. "Come back again one day. I'll be here."

On the way home, the boat rocked gently on the waves. The sun was low, and the sky was golden.

Momo leaned her head on Grandpa's shoulder. Her eyes felt heavy.

"Grandpa," she whispered, "today was so much fun."`}},{id:`p13`,text:{"en-US":`Grandpa stroked Momo's hair. "Go to sleep, my little one. I'll look after you until we get home."

The boat rocked gently. The waves whispered softly. And Momo fell fast asleep on Grandpa's shoulder, with a little smile on her face.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. The Javan rhino lives only in Indonesia, in Ujung Kulon. It is very rare, so we all need to help protect it.

2. A rhino's horn is made of the same stuff as our nails and hair, not bone.

3. Rhinos like to wallow in mud to stay healthy. The mud keeps their skin cool when it is hot and protects them from biting insects. Rhinos can't see very well, but their sense of smell and their hearing are very good.`}}],activityIds:[`jungle_badu_q1`,`jungle_badu_q2`,`jungle_badu_q3`]},{id:`jungle_bao`,title:{"en-US":`Momo and Bao the Panda`},worldId:`jungle`,friendIds:[`bao`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-bao-the-panda.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That winter, Momo went to China with her big family: Dad, Mom, Grandpa, Grandma, Aunt Rina, and her cousin Kiko.

The air there was very cold. Momo wore a thick jacket, a scarf, and gloves, until her body felt round and puffy.

"Today we're going to see the pandas," said Dad.

"Real pandas?" cried Momo and Kiko together.`}},{id:`p02`,text:{"en-US":`When they got there, they walked along a path between tall clumps of bamboo. Then they heard a sound in the distance.

"Maaa... maaa..."

Momo stopped and turned to Grandpa. "Grandpa, why is there a goat at the panda place?"

Grandpa laughed. "Let's find out where the sound is coming from."`}},{id:`p03`,text:{"en-US":`They walked closer. And behind the fence, there was no goat at all. There was a big panda, sitting and chewing bamboo.

"Maaa," said the panda again.

Momo's mouth dropped open. "That... that was the panda?"

"Yes, me," said the panda, waving a paw. "My name is Bao. Welcome."

"But you sound like a goat!" said Kiko.`}},{id:`p04`,text:{"en-US":`"I do," said Bao calmly. "Lots of people think I can roar loudly like a bear. But my voice sounds like this. Maaa."

Momo and Kiko laughed so hard that their breath puffed out in the cold air.

"So you're not a bear, then?" asked Momo.

"Actually, I am part of the bear family," said Bao. "My voice just isn't like my cousins' voices."`}},{id:`p05`,text:{"en-US":`Momo remembered something. "Bao, if you're part of the bear family, shouldn't you be having a long sleep now? It's winter. Grandpa says bears sleep all winter long."`}},{id:`p06`,text:{"en-US":`"Ah, good question," said Bao. "Other bears do have a long sleep, because in winter their food is hard to find. But my food is bamboo, and there is bamboo all year round. So I don't need a long sleep. I stay awake and eat as usual."

"Lucky you," said Momo. "You don't have to miss the winter."`}},{id:`p07`,text:{"en-US":`After that, they walked to another area. And Momo saw something that made her panic.

High up on a tree branch, a panda was lying in a very strange position. Its head was hanging down, one leg was dangling, and its body looked folded over the branch.

"Dad! Dad!" cried Momo. "That panda is stuck! It fell out of the tree and got stuck! Call a keeper!"`}},{id:`p08`,text:{"en-US":`A keeper walking past smiled and gently shook her head.

"Listen carefully, Momo," said Dad.

Momo listened hard. And from up in the tree came a soft sound.

"Grook... grook... grook..."

"Is it... snoring?" Momo couldn't believe it.`}},{id:`p09`,text:{"en-US":`"Yes," said Bao from below. "He's having an afternoon nap. We pandas like to sleep in all sorts of funny positions. On a branch, upside down, folded over, anything. As long as it's comfy."

Momo laughed with relief. "I thought he was hurt! But he's fast asleep."`}},{id:`p10`,text:{"en-US":`"We're very good at climbing," said Bao. "Even though our bodies are big, we can climb up to high branches. Once we're up there, we can't be bothered to come down. So we just sleep up there."

Kiko pressed his face against the fence. "I want to sleep in a tree too."

Aunt Rina laughed. "At home, please."`}},{id:`p11`,text:{"en-US":`Around midday, they reached the last area. There was a small grassy hill, and some young pandas were playing.

Then one of the young pandas climbed to the top of the hill, sat for a moment... and rolled down. Roll, roll, roll, all the way to the bottom.

Momo gasped. "It fell!"

But the young panda got up, shook itself, and climbed back up the hill. And rolled down again.`}},{id:`p12`,text:{"en-US":`Roll, roll, roll.

Momo and Kiko were quiet for a moment, then they both burst out laughing.

"It didn't fall," said Momo. "It's playing slides!"

"That's right," said Bao, chuckling. "Pandas love rolling. It's fun, and it's a pretty quick way to get to the bottom."

In the afternoon, in the garden of the guesthouse, the sky was cloudy and the air was getting colder.`}},{id:`p13`,text:{"en-US":`Then Grandma pointed up. "Momo, look."

Little white flakes were drifting slowly down from the sky, one by one, then more and more.

"Snow!" cried Momo. She held out her hand, and a snowflake landed on her glove.

Momo and Kiko ran around the garden, looking up and laughing. Then they lay down on the grass, which was starting to turn white.

"Kiko!" said Momo suddenly. "Let's roll like pandas!"`}},{id:`p14`,text:{"en-US":`The two of them rolled slowly over the snowy grass, roll, roll, laughing and laughing, until Mom called them inside because they were getting cold.

That night, Momo lay in the warm hotel bed. Outside the window, snow was still falling softly under the street lights.

"Mom," whispered Momo with a yawn, "will Bao still eat bamboo tomorrow? Even though it's so cold?"`}},{id:`p15`,text:{"en-US":`"Yes," said Mom, tucking the blanket around her. "He doesn't need a long sleep. He enjoys his winter."

Momo looked at the window one more time, imagining Bao sitting among the bamboo, chewing slowly while the snow fell.

Crunch... crunch... crunch...

And Momo fell fast asleep, on the first night she had ever seen snow.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. Pandas belong to the bear family, but they don't have a long winter sleep. Their food, bamboo, is there all year round, so pandas stay active.

2. A panda's voice is not like a bear's roar. Pandas can make a bleating sound that is a lot like a goat.

3. Pandas are good climbers and often sleep on branches in funny positions. Pandas also love rolling down hills.`}}],activityIds:[`jungle_bao_q1`,`jungle_bao_q2`,`jungle_bao_q3`]},{id:`treehouse_bebi`,title:{"en-US":`Momo and Bebi the Duck`},worldId:`treehouse`,friendIds:[`bebi`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-bebi-the-duck.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`Very early one morning in the village, Momo heard a lot of noise from the road outside Grandpa's house.

"Quack, quack, quack! Quack, quack, quack!"

Momo ran to the door. On the road was something she had never seen before: dozens of ducks walking in a long line, led by a man with a long stick.`}},{id:`p02`,text:{"en-US":`"That's Pak Ude, the duck herder," said Grandpa. "Every morning he takes his ducks to the rice field. Do you want to come?"

"Yes!" cried Momo.

They walked behind the ducks. The ducks squeezed close together and waddled from side to side.

"Grandpa, why do ducks wobble like that when they walk?" asked Momo, copying them and wobbling too.`}},{id:`p03`,text:{"en-US":`Grandpa laughed. "Because their legs are short and set a little towards the back. So when they walk on land, their bodies wobble. But wait until they get into the water."

When they reached the rice field, the ducks went straight into the water. Splash!

And Momo stared. In the water, the ducks that had been walking so funnily became quick and nimble!`}},{id:`p04`,text:{"en-US":`A brown duck swam over. "Hello! My name is Bebi. Well? I'm cooler in the water, aren't I?"

"Hello, Bebi! Yes, you're so fast!" said Momo. "How do you do it?"

"Look at my feet," said Bebi, lifting one foot. Between her toes was a wide flap of skin.

"Your feet have skin in between!" said Momo, amazed.`}},{id:`p05`,text:{"en-US":`"These are called webbed feet," said Bebi. "They're like paddles. When I push the water, the webs make my push strong. So I can swim fast. But on land, these feet make me waddle. Hee hee."

Momo laughed. "So you're brilliant in the water, but funny on land!"

When she had finished swimming, Bebi climbed up onto the little bank between the fields. Momo watched her and noticed something strange.`}},{id:`p06`,text:{"en-US":`"Bebi, you've just been swimming, but your feathers are... dry?"

Momo gently touched the feathers on Bebi's back. It was true. They were dry!

"Grandpa! Bebi isn't wet!" cried Momo. "But when I get caught in a little bit of rain, I get soaking wet straight away!"

Grandpa and Pak Ude laughed.`}},{id:`p07`,text:{"en-US":`"That's my secret," said Bebi proudly. "I have special oil near my tail. Every day I take some of that oil with my beak and spread it all over my feathers. That makes my feathers waterproof. When water lands on them, it slides straight off. Plip!"

"Wow, you're wearing a raincoat that sticks to your body!" said Momo.`}},{id:`p08`,text:{"en-US":`At lunchtime, Momo sat in the little hut in the rice field with Grandpa, eating their packed lunch. Suddenly, she heard a tiny sound behind her.

"Peep, peep, peep."

Momo turned around. Five yellow ducklings were standing in a neat line behind her.

Momo stood up. The ducklings stood up too.

Momo walked three steps. The ducklings walked three steps too.`}},{id:`p09`,text:{"en-US":`Momo panicked. "Grandpa! The ducklings keep following me! Oh no, maybe they're lost! Or... did I steal Pak Ude's ducklings by accident?"

Pak Ude came over, laughing loudly. "It's all right, Momo. Ducklings are like that. When they have just hatched, they follow whoever they see moving first. Usually it's their mother. But if you walk past, they might follow you."

"So they think I'm their mom?" asked Momo.`}},{id:`p10`,text:{"en-US":`"Something like that," said Pak Ude with a smile. "Try walking slowly over to their mother over there."

Momo walked slowly, looking back every now and then. The five ducklings marched in a line behind her, peep, peep, peep.

When they got close to the mother duck, the ducklings ran happily to her.

Momo laughed with relief. "It worked! I took them home!"`}},{id:`p11`,text:{"en-US":`"You've been a little duck herder today," said Pak Ude, patting Momo on the shoulder.

In the afternoon, before they went home, Pak Ude called Momo over. He was holding a greenish duck egg.`}},{id:`p12`,text:{"en-US":`"This isn't for eating," said Pak Ude. "A mother duck is sitting on this egg to keep it warm. In about ten days, it will hatch. If you come back to the village, you can see it."

Momo's eyes sparkled. "Really, Pak? I can see a duckling that has just hatched?"

"Really. But there is one rule," said Pak Ude. "You have to wait patiently."`}},{id:`p13`,text:{"en-US":`Momo nodded firmly. "I can be patient!"

That night, Momo lay in her room, counting on her fingers.

"Grandpa," she said, "how long is ten days?"

"Ten sleeps," answered Grandpa from his chair.

Momo closed her eyes and smiled. "Then I have to start sleeping now. So it comes quicker."

Grandpa laughed softly and turned off the light.

And in Pak Ude's duck shed, inside a warm egg, a little duckling was slowly growing, waiting for its day to come.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Ducks have webbed feet like paddles, so they can swim fast. On land, their feet make them waddle.

2. Duck feathers are waterproof. Ducks spread special oil from near their tail all over their feathers, so water slides off and they don't get soaking wet.

3. Ducklings follow the first creature they see moving, usually their mother. That is why ducklings are often seen walking in a neat line behind their mother.`}}],activityIds:[`treehouse_bebi_q1`,`treehouse_bebi_q2`,`treehouse_bebi_q3`]},{id:`mountain_beru`,title:{"en-US":`Momo and Beru the Bear`},worldId:`mountain`,friendIds:[`beru`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-beru-the-bear.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One day, in her dream, Momo went for a walk in a cool forest. Brown and orange leaves were falling slowly from the trees. The air felt cold and fresh.

Near a big tree, Momo saw a big brown bear with thick fur. The bear was busy eating berries, munch, munch, munch.`}},{id:`p02`,text:{"en-US":`"Hello," said the bear in a big but friendly voice, waving a paw. "My name is Beru. I'm a bear. Don't be scared, okay? I'm busy eating, but I'm happy to make a new friend."

Momo smiled. "Hello, Beru! You're eating so much. Are you hungry?"`}},{id:`p03`,text:{"en-US":`"Yes, I have to eat a looot right now," said Beru, chewing. "Because winter is coming soon. And when winter comes, I'm going to sleep for a looong time."

"A long time?" asked Momo curiously. "How long?"`}},{id:`p04`,text:{"en-US":`"All winter!" said Beru. "We bears have a long sleep when the air is very cold and food is hard to find. This long sleep is called hibernation. So now I'm eating lots and lots first, so I have enough energy to sleep soundly all through the winter."`}},{id:`p05`,text:{"en-US":`"Wow, you sleep for months?" Momo was amazed. "When I have a nap, it's only a short one. You're the champion of sleeping, Beru!"

Beru laughed so hard that his tummy wobbled. "Ha ha ha! Maybe I am. But a long sleep is important, so I stay healthy until spring comes."

Then Beru lifted his nose into the air and sniffed. Sniff, sniff, sniff.`}},{id:`p06`,text:{"en-US":`"Hmm... I can smell something sweet," said Beru. "There's honey near here!"

"How do you know?" asked Momo. "I can't smell anything."

"My nose is amazing," said Beru proudly. "A bear's nose is very sharp. It can smell food from very, very far away. I can smell fruit, honey and berries, even when they're hidden. Come on, follow me quietly."`}},{id:`p07`,text:{"en-US":`Beru followed the smell of honey and found a bees' nest in a tree. He dipped his paw in carefully and licked a little honey. "Mmm, so sweet!"

"Yummy, isn't it?" said Momo, laughing. "But be careful, or the bees will tickle your nose!"

"Hee hee, yes," said Beru, rubbing his nose. "Sometimes the bees buzz around my nose. But I ask first, and I only take a little."`}},{id:`p08`,text:{"en-US":`Momo giggled, watching Beru happily lick his paw.

They sat together under the tree. The leaves kept falling slowly. The sun began to go down, and the sky turned orange and purple. The air grew cooler.

"Momo," said Beru with a big yawn, "yaaawn... my tummy is full, and it's getting dark. I think I'm getting sleepy. Soon I'll go into my warm cave for my long sleep."`}},{id:`p09`,text:{"en-US":`"Yes, Beru," said Momo, yawning too. "Yaaawn. I'm sleepy too."

"My cave is warm and soft, full of dry leaves," said Beru gently. "In there I'll sleep soundly until spring comes, when the flowers bloom again."

"That sounds so cosy," said Momo. "Have a good long sleep, Beru."

"Goodnight, Momo," said Beru, walking slowly to his cave. "Thank you for keeping me company today. See you in the spring."`}},{id:`p10`,text:{"en-US":`Beru went into his warm cave, curled up on the dry leaves, and slowly closed his eyes.

Momo woke gently from her dream, then had a warm bath and put on her pyjamas. She climbed into her soft bed and pulled the blanket up to her chin.

She imagined Beru curled up warm inside his cave, sleeping soundly all through the winter, waiting for the flowers to bloom in spring.`}},{id:`p11`,text:{"en-US":`The night wind blew softly. Momo's blanket felt warm, as warm as Beru's cave.

Slowly, Momo's eyes closed. The night became quiet and peaceful.

And Momo fell fast asleep, like a bear in its warm cave.

Goodnight, sweetheart. Sweet dreams with Beru the bear.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Bears have a long sleep all through the winter. This long sleep is called hibernation, and it helps bears stay healthy when the air is very cold and food is hard to find.

2. Before winter, bears eat a lot to store up energy so they can sleep soundly until spring comes.

3. A bear's nose is very sharp. Bears can smell food like honey, fruit and berries from very far away.`}}],activityIds:[`mountain_beru_q1`,`mountain_beru_q2`,`mountain_beru_q3`]},{id:`space_bintra`,title:{"en-US":`Momo and Bintra the Little Star`},worldId:`space`,friendIds:[`bintra`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-bintra-the-little-star.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That night, the sky was very clear. Momo sat by her bedroom window, looking up at a sky full of twinkling stars. Twinkle... twinkle... twinkle...

"So pretty," whispered Momo. "I wish I could talk to a star."

Suddenly, one of the stars twinkled brighter than the others. And from far away came a small, cheerful voice.`}},{id:`p02`,text:{"en-US":`"Hello down there!" said the voice. "My name is Bintra. I'm a little star. I heard you wanted to talk to me!"

Momo was surprised and delighted. "Hello, Bintra! You really can talk! Why do you twinkle like that? Are you winking?"`}},{id:`p03`,text:{"en-US":`Bintra gave a small, sparkly laugh. "Hee hee, I'm not winking. I twinkle because my light has to travel a looong way to reach your eyes. All along the way, my light passes through wobbly air, so it looks like it's twinkling. Twinkle, twinkle!"

"Oh, so you're not winking on purpose," said Momo, laughing. "Your light is just dancing through the air!"`}},{id:`p04`,text:{"en-US":`"Exactly!" said Bintra. "And do you know what? I'm really a huuuge ball that is hot and glowing. I make my own light. I don't borrow it from anyone. I shine brightly in the sky."

"Wow, you're big?" Momo was puzzled. "But you look so small from here, like a sparkly dot."`}},{id:`p05`,text:{"en-US":`"I look small because I'm very, very far away," said Bintra. "If you were close to me, you'd see that I'm huuuge. But because I'm so far away, I look like a tiny dot. Like the lights of a car far away. They look small, but really they're big."

Momo nodded and nodded. "That's clever. I'm learning so much from you, Bintra."`}},{id:`p06`,text:{"en-US":`"There's one more exciting secret," said Bintra. "You know the Sun, don't you? The one that shines brightly in the daytime?"

"Of course!" said Momo. "The Sun is big and warm."`}},{id:`p07`,text:{"en-US":`"Well," said Bintra, sparkling proudly, "the Sun is a star too, just like me! The Sun is the star that is closest to your home. Because it's close, it looks big and bright. If the Sun were as far away as I am, it would look like a little dot in the night sky too."`}},{id:`p08`,text:{"en-US":`"Wow!" Momo's eyes went round. "So the Sun is a star too? That means a star says good morning to me every day!"

"That's right!" said Bintra happily. "And every night, my star friends and I take turns saying hello to you."

Momo smiled a big smile and waved at the sky. "Hello, star friends!"`}},{id:`p09`,text:{"en-US":`The stars in the sky seemed to twinkle brighter, as if they were waving back at Momo.

They chatted quietly. The night breeze blew softly, and the sky looked more and more beautiful, full of dots of light twinkling calmly.

"Momo," said Bintra in a soft voice, "it's getting late. Your eyes are getting heavy. Now it's time for you to sleep."`}},{id:`p10`,text:{"en-US":`"Yes, Bintra," said Momo with a yawn. "Yaaawn. But you'll stay there, won't you?"

"Of course," said Bintra warmly. "My star friends and I will keep shining in the sky, watching over you all night. If you wake up and look out of the window, I'll be here, twinkling for you."

"Thank you, Bintra," whispered Momo. "Goodnight, my little star."

"Sleep well, Momo," said Bintra, twinkling gently. "Sweet dreams."`}},{id:`p11`,text:{"en-US":`Momo climbed into her soft bed and pulled the blanket up to her chin. Through the window, starlight came softly in, gentle and calm.

She imagined Bintra and thousands of other stars shining far away in the sky, making their own light, twinkling quietly all night long.

The night breeze blew softly. The room felt warm and peaceful.`}},{id:`p12`,text:{"en-US":`Slowly, Momo's eyes closed. Outside the window, the stars kept twinkling gently, watching over her sleep.

And Momo fell fast asleep, under a blanket of sky full of stars.

Goodnight, sweetheart. Sweet dreams, with the stars twinkling in the sky.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. A star is a big, hot, glowing ball, and it makes its own light to shine in the sky.

2. Stars look small because they are very far away. Really, stars are very big; they only look like tiny dots because they are so far from us.

3. The Sun is a star too. The Sun is the star closest to Earth, so it looks big and bright compared with other stars.`}}],activityIds:[`space_bintra_q1`,`space_bintra_q2`,`space_bintra_q3`]},{id:`treehouse_bu_sami`,title:{"en-US":`Momo and Bu Sami the Mother Cow`},worldId:`treehouse`,friendIds:[`bu_sami`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-bu-sami-the-mother-cow.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`It was still dark when Momo woke up at Grandma's house in the village. The rooster hadn't crowed yet, but another sound had woken her.

"Moooo... moooo..."

The sound was long and loud, and it came again and again from the cow shed.

Momo got up and ran to Grandma's room. "Grandma! Grandma! A cow is crying! It sounds so sad. Maybe she's sick!"`}},{id:`p02`,text:{"en-US":`Grandma smiled as she tied up her hair. "Let's go and look together. Bring that torch, please."

They walked to the cow shed. The early morning air was cold and dewy. Inside the shed, a big brown and white cow was standing and calling, again and again.

"Moooo!"

"Mrs. Cow, why are you crying?" asked Momo, worried.`}},{id:`p03`,text:{"en-US":`The cow turned her head, then laughed. "Hee hee, I'm not crying, little one. My name is Bu Sami. I'm calling my naughty calf. Dedeeet! Where are you?"

Then, from behind a pile of hay, out popped the head of a little calf with big eyes and wide ears. He was calmly chewing hay.

"Yes, Mooom," said the calf innocently. "I've been here the whole time. I'm just having breakfast."`}},{id:`p04`,text:{"en-US":`Momo laughed and laughed. "I thought you were lost, Dedet! But you were only hiding and eating!"

Bu Sami shook her head. "That's what he's like. But I never lose him. I always know where he is."

"How do you know, Bu Sami?" asked Momo. "It's so dark in here."`}},{id:`p05`,text:{"en-US":`"Because I know my own calf's voice and smell," said Bu Sami proudly. "Even if there were a hundred calves here, I could still find Dedet. A mother always knows her child."

Momo turned to Grandma and smiled. "Just like you always know when I take a cake without asking."

Grandma laughed. "There you go."`}},{id:`p06`,text:{"en-US":`After the sun came up, Grandma sat Momo down next to Bu Sami with a clean bucket.

"Momo, do you want to try milking?"

"Yes!" cried Momo excitedly.

Grandma showed her how, slowly and gently. Then Momo tried. Swoosh! White milk squirted into the bucket.

Momo touched the bucket, then got a surprise. "Grandma! The milk is... warm!"`}},{id:`p07`,text:{"en-US":`"Of course," said Grandma with a smile. "Fresh milk comes out warm, because it comes from inside Bu Sami's body. Cold milk is milk that has been kept in the fridge."

"I thought milk was always cold," said Momo, amazed. "But really it starts out warm!"`}},{id:`p08`,text:{"en-US":`"This milk is really for Dedet," said Bu Sami softly. "All animal mothers who feed milk make it for their babies. If there's some left over, then it can be shared with people."

Momo nodded. "Thank you, Bu Sami. I'll only drink a little."

At lunchtime, Momo sat under a tree, watching Bu Sami lying down and relaxing. Bu Sami's mouth kept moving, chewing, chewing and chewing.`}},{id:`p09`,text:{"en-US":`Momo narrowed her eyes. That was strange. There was no grass in front of Bu Sami at all.

"Bu Sami," said Momo suspiciously, "are you secretly chewing gum?"`}},{id:`p10`,text:{"en-US":`Bu Sami laughed until her body wobbled. "Ha ha ha! No, Momo. This is called chewing the cud. I swallowed the grass I ate earlier. Then, when I'm relaxing like this, I bring the grass back up into my mouth to chew it again until it's soft. So I eat the same grass twice!"

"You eat the same grass twice?" Momo giggled and giggled. "That's not wasting anything!"`}},{id:`p11`,text:{"en-US":`"That's right," said Bu Sami, still chewing. "Crunch, crunch, crunch. It's tasty, you know."

In the afternoon, Momo helped Grandma give fresh hay to Bu Sami and Dedet. Dedet jumped about so happily that he nearly fell over, then got up again, swishing his tail.`}},{id:`p12`,text:{"en-US":`That night, Momo and Grandma sat on the veranda. The village sky was full of stars, and the crickets were singing softly. Grandma gave Momo a glass of warm milk.

"This is the milk from this morning. I've boiled it," said Grandma.

Momo drank it slowly. It was warm and sweet.

From the cow shed came a soft sound. "Mooo..." Then a smaller voice answered, "Mooo..."`}},{id:`p13`,text:{"en-US":`"That's Bu Sami and Dedet saying goodnight," whispered Grandma.

Momo smiled and leaned her head on Grandma's arm. Her eyes felt heavy.

"Grandma," she whispered, "let's go to the cow shed again tomorrow."

"Yes, darling," said Grandma, stroking Momo's hair. "Early tomorrow morning, Bu Sami will call us again."`}},{id:`p14`,text:{"en-US":`The night breeze was cool. The crickets sang softly. And Momo fell asleep on the veranda, in Grandma's arms, with the taste of warm milk still sweet in her mouth.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. A mother cow knows her calf by its voice and its smell. Even when there are lots of calves, a mother can always find her own.

2. Fresh milk comes out warm, not cold. Milk gets cold because it is kept in the fridge. A mother cow makes milk for her calf.

3. Cows chew the cud. Grass that has been swallowed is brought back up into the mouth to be chewed again until it is soft, so cows seem to be chewing all the time, even when they are not eating.`}}],activityIds:[`treehouse_bu_sami_q1`,`treehouse_bu_sami_q2`,`treehouse_bu_sami_q3`]},{id:`jungle_buya`,title:{"en-US":`Momo and Buya the Crocodile`},worldId:`jungle`,friendIds:[`buya`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-buya-the-crocodile.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`On Sunday morning, Dad took Momo to a crocodile breeding centre. Uncle Deni, Dad's best friend, worked there looking after the crocodiles.

"Uncle Deni will look after us," said Dad. "We watch from behind the fence, okay? Crocodiles are wild animals, so we must never go close without care."

"Okay, Dad!" said Momo.`}},{id:`p02`,text:{"en-US":`Uncle Deni took them to the edge of a big pond with brown water. Along the edge, logs lay in a row under the sun.

Momo looked all around. "Uncle, where are the crocodiles? There's only wood."

Uncle Deni smiled. "Look carefully at the log at the very end, Momo."

Momo squinted. Then... the log blinked!

"Aaah! The log is alive!" cried Momo, jumping back.`}},{id:`p03`,text:{"en-US":`Everyone laughed. The "log" was really a big crocodile, calmly sunbathing.

"Hello," said the crocodile in a friendly voice. "My name is Buya. Sorry, people often think I'm a log. My skin really does look like a tree trunk."

"Hello, Buya," said Momo shyly from behind the fence. "You're good at hiding!"

Then Momo watched Buya for a longer time. Buya's mouth was wide open, and it stayed open.`}},{id:`p04`,text:{"en-US":`Momo turned to Uncle Deni, worried. "Uncle! Buya's mouth keeps staying open. Is something stuck in his teeth? Poor thing, he can't close his mouth!"

Uncle Deni laughed. "Ask Buya yourself."`}},{id:`p05`,text:{"en-US":`"Hee hee, nothing's stuck," said Buya. "I'm keeping my mouth open on purpose. My body can't sweat like yours. So when I get too hot, I open my mouth wide to let the heat out of my body. This is how I cool down!"

"So your mouth is like a window you open to make it cool?" asked Momo.

"Exactly!" said Buya happily. "You're clever."`}},{id:`p06`,text:{"en-US":`Momo laughed with relief. "I thought you were giving me a really big smile."

"Then let's say I'm smiling," said Buya with a wink.

Then Momo looked at Buya's many pointy teeth. But something was odd: in one place, a tooth was smaller than the others.

"Buya, one of your teeth is smaller than the rest. Did a tooth fall out, like a baby tooth?"`}},{id:`p07`,text:{"en-US":`"Not the usual way," said Buya proudly. "My teeth keep growing all my life. If a tooth comes out, a new tooth soon grows in its place. So I never have gaps."

"Lucky you!" said Momo. "When my tooth falls out, I have to wait a looong time for a new one to grow."`}},{id:`p08`,text:{"en-US":`After that, Uncle Deni took them to another part of the pond, which was quieter and shadier.

"Now, here is Bu Bu, a mother crocodile who has just had babies," said Uncle Deni quietly. "Let's just watch without a sound, okay?"

Momo peeked. At the edge of the pond was a big mother crocodile, with some tiny baby crocodiles swimming around her.`}},{id:`p09`,text:{"en-US":`Suddenly, the mother crocodile opened her mouth and put one of her babies inside it!

Momo gasped and covered her mouth with both hands. "Dad! Uncle! She's eating the baby!"

"Be patient, Momo," whispered Uncle Deni. "Watch carefully."

The mother crocodile walked slowly into the water, then opened her mouth. The little baby crocodile swam out happily. Splish! Healthy and safe.

Momo stared. "What? She didn't eat it?"`}},{id:`p10`,text:{"en-US":`"Of course not," said Bu Bu with a smile. "I carry my babies in my mouth. I don't have arms to carry them, so my mouth is like a baby basket. I close my teeth very carefully so my baby doesn't get hurt. That way, I can take it to the water safely."`}},{id:`p11`,text:{"en-US":`Momo let out a breath of relief, then laughed. "I got such a fright! So that's how a crocodile mom carries her babies."

"Crocodile mothers are loving, aren't they?" said Uncle Deni with a smile. "Lots of people think crocodiles are fierce. But crocodile mothers take great care of their babies."`}},{id:`p12`,text:{"en-US":`Before they went home, Uncle Deni gave Momo a card with a picture of a crocodile. "This is for you, future animal keeper."

Momo hugged the card tight. "Thank you, Uncle!"

That night at home, Momo told Mom all about it, showing her the card.`}},{id:`p13`,text:{"en-US":`"Mom, crocodiles aren't as scary as I thought. Buya just opens his mouth to stay cool. And the crocodile mom carries her babies in her mouth, really gently."

Mom smiled and tucked Momo in. "You learned a lot today, sweetheart."

Momo looked at her crocodile card one more time, then put it on the table beside her bed.

"Tomorrow I'm going to tell Grandpa," she whispered with a yawn.`}},{id:`p14`,text:{"en-US":`The bedroom light was dimmed. Momo closed her eyes, imagining little baby crocodiles swimming happily in a calm pond, with their mother watching over them.

And Momo fell fast asleep, with a little smile on her face.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Crocodiles open their mouths wide to cool down. Crocodiles can't sweat, so opening their mouths helps heat leave their bodies.

2. A mother crocodile carries her babies in her mouth. She closes her teeth very carefully so her babies are safe while she takes them to the water.

3. A crocodile's teeth keep growing all its life. If a tooth comes out, a new one grows to take its place.`}}],activityIds:[`jungle_buya_q1`,`jungle_buya_q2`,`jungle_buya_q3`]},{id:`desert_cita`,title:{"en-US":`Momo and Cita the Cheetah`},worldId:`desert`,friendIds:[`cita`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-cita-the-cheetah.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That day, Momo went to a safari park with Aunt Rina and her cousin Kiko.

"I want to see the fastest one!" said Kiko, jumping up and down.

"The cheetah," said Aunt Rina. "It's the fastest runner in the world."`}},{id:`p02`,text:{"en-US":`When they reached a big, wide enclosure, Momo and Kiko pressed themselves against the safety glass. Inside, a cheetah with yellow fur and black spots was lying lazily on the grass.

Momo stared at it. Then her face turned sad.

"Aunty," whispered Momo, "the cheetah is crying. Look, there are black tear lines on its cheeks. It must be very sad."`}},{id:`p03`,text:{"en-US":`The cheetah lifted its head. "Hee hee, I'm not crying."

Momo jumped. "You can talk!"

"My name is Cita," she said, stretching. "These black lines on my face aren't tears. They're actually a helper."

"A helper?" asked Kiko curiously.

"Yes," said Cita. "These black lines soak up the dazzling sunlight, so my eyes aren't dazzled on bright days. I can see my prey clearly from far away."`}},{id:`p04`,text:{"en-US":`Aunt Rina added, "Just like football players who put black lines under their eyes so the sun doesn't dazzle them."

"Ooh," said Momo, relieved. "So you're not sad, you're wearing natural sunglasses!"

Cita laughed. "Exactly."

Then Momo and Kiko waited. They wanted to hear Cita roar, like a lion.

"Come on, Cita, roar!" said Kiko.

Cita opened her mouth. Momo and Kiko held their breath.`}},{id:`p05`,text:{"en-US":`And out came a sound... "Cheep! Cheep! Chirp, chirp!"

Momo and Kiko looked at each other, then laughed until they couldn't stop.

"That's a bird sound!" said Kiko, looking up into the tree. "Where's the bird?"

"There's no bird," said Cita shyly. "That was my voice."

"Your voice?!" Momo could hardly believe it. "But you're a big cat. Why do you sound like a little bird?"`}},{id:`p06`,text:{"en-US":`"Because I can't roar," said Cita. "Lions and tigers can roar, but I can't. I can only make sounds like this, and sometimes I purr like a house cat. So even though I'm big and fast, my voice is tiny."

Momo laughed until her tummy hurt. "You're the fastest animal in the world, but you go cheep-cheep-chirp!"`}},{id:`p07`,text:{"en-US":`After that, the safari park keeper gave a signal. "Children, watch carefully. Cita is going to run for a little while."

Cita stood up and got ready. And suddenly...

Whoosh!

Cita shot off so fast that Momo could hardly follow her with her eyes. Her body curved and stretched, and her tail swung left and right as she made sharp turns.

"Her tail is moving!" cried Kiko.`}},{id:`p08`,text:{"en-US":`"That's for balance," said Aunt Rina. "A cheetah's tail is like a steering wheel. When she turns fast, her tail helps her not to fall over."

A few seconds later, Cita stopped. She walked slowly back to the shade and lay down, panting.

Momo was confused. "What? That was over so fast. Are you tired, Cita? You only ran for a little bit."`}},{id:`p09`,text:{"en-US":`"Ah, this is my last secret," said Cita, catching her breath. "I really am the fastest in the world, but only for a very short time. After running fast, my body gets hot quickly and my energy runs out. So I have to rest straight away."

"So you're fast, but you can't keep going for long?" asked Momo.`}},{id:`p10`,text:{"en-US":`"That's right," said Cita. "I can't run far like a wolf or a horse. Every animal has its own special strength. Mine is being fast, but only for a little while."

Momo nodded and nodded, thinking.

After that, at the playground near the exit, Kiko challenged Momo.

"Momo, let's have a running race! I'm going to win!"`}},{id:`p11`,text:{"en-US":`They ran as fast as they could across the grass. Whoosh! Momo ran as fast as she could. But after a few seconds, she was out of breath and stopped, holding her knees.

"Huff... huff... huff..."

Kiko stopped too, just as tired.

Momo laughed between breaths. "Kiko! We're like Cita! Fast for a little bit, then tired!"

Kiko laughed too. "Yes! Let's rest like cheetahs."`}},{id:`p12`,text:{"en-US":`The two of them sat on the grass, drinking water and laughing.

On the way home, the car drove slowly along the dark road. Kiko was already asleep in the seat next to her.

Momo looked out of the window, half asleep.

"Aunty," she whispered, "next time I race, I want to run like Cita. Fast for a little bit, then rest."`}},{id:`p13`,text:{"en-US":`Aunt Rina smiled in the mirror. "You can. But for now, rest, okay?"

Momo leaned her head against the window. The street lights flickered past one by one, slow and steady.

And before the car got home, Momo was fast asleep.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. A cheetah has black lines on its face to cut down the glare of the sun, so it can see clearly in the daytime. The lines are not tears.

2. Cheetahs can't roar. They make a sound like a bird chirping, and they can purr like a house cat.

3. The cheetah is the fastest runner in the world, but only for a short time. After running fast, it gets tired quickly and has to rest. Its tail helps it balance when it turns.`}}],activityIds:[`desert_cita_q1`,`desert_cita_q2`,`desert_cita_q3`]},{id:`treehouse_dino`,title:{"en-US":`Momo and Dino the Dinosaur`},worldId:`treehouse`,friendIds:[`dino`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-dino-the-dinosaur.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That night, Momo hugged her toy dinosaur before she went to sleep. Slowly her eyes closed, and she drifted into a magical dream.

In her dream, Momo was standing in a wide green valley. There were very tall trees, taller than a house. The air felt fresh and warm.

Suddenly, the ground shook gently. Doom... doom... doom... Something big was coming!`}},{id:`p02`,text:{"en-US":`From behind a tree appeared a small head at the end of a looong neck. The neck stretched up high, all the way to the top of the tree.

"Hello down there!" said a friendly voice from above. "My name is Dino. I'm a long-necked dinosaur. Don't be scared. I only eat leaves, not little children."`}},{id:`p03`,text:{"en-US":`Momo giggled. "Hello, Dino! Your neck is so long. Can you see the whole world from up there?"

"Almost!" said Dino, laughing. "This long neck is for reaching the leaves on tall trees. Other dinosaurs can't reach up here, but I can. Chomp! Delicious."

Dino bit off a mouthful of green leaves from the top of the tree. Crunch, crunch, crunch.

"Wow, so you don't eat animals?" asked Momo.`}},{id:`p04`,text:{"en-US":`"No, no," said Dino. "I'm a plant eater. I like leaves, young twigs and green plants. My tummy is big, so I eat a lot all day long. If I went to a restaurant, I might order a hundred plates of vegetables!"

Momo laughed until she couldn't stop, imagining Dino wearing an apron and sitting in a restaurant.`}},{id:`p05`,text:{"en-US":`Then Momo saw something on the ground. Big round shapes in a nest.

"Dino, what's that? It looks like giant balls," said Momo.

"Oh, those are dinosaur eggs!" said Dino proudly. "Baby dinosaurs hatch from eggs, you know. Just like chickens and birds. Slowly, the egg cracks, and out comes a tiny baby dinosaur."

"Tiny?" Momo was surprised. "But you're so big!"`}},{id:`p06`,text:{"en-US":`"Hee hee, I was small once too," said Dino. "But because I ate lots of leaves, I grew huuuge. Now my body is longer than lots of cars in a row!"

Momo looked at Dino from tail to head. "One... two... three... oh dear, I can't count all the way!"

Dino laughed gently. "That's all right. What matters is that we're friends."`}},{id:`p07`,text:{"en-US":`They walked slowly through the valley. Dino lowered his head so he could chat with Momo. Butterflies fluttered around them, and a little dragonfly landed on Momo's nose.

"Dino, do dinosaurs like sleeping?" asked Momo with a small yawn.

"Of course," answered Dino. "After a whole day of eating and walking, dinosaurs need to rest too. We lie down slowly on the soft grass, and then we close our eyes."`}},{id:`p08`,text:{"en-US":`The sky over the valley began to turn orange. The sun slowly went down behind the tall trees. The first star twinkled in the sky.

"I think it's time for us to sleep, Momo," said Dino in a soft, gentle voice.

"Yes, Dino," whispered Momo. "I was so happy today. Thank you for being my friend."`}},{id:`p09`,text:{"en-US":`"You're welcome, my little friend," said Dino. Slowly he lay his big body down on the grass. "Goodnight, Momo."

Momo leaned against Dino's warm side. "Goodnight, Dino."

The night breeze blew softly through the trees. The leaves swayed gently, as if they were waving goodnight. Dino closed his eyes, and his breathing became slow and calm.`}},{id:`p10`,text:{"en-US":`Slowly, Momo's dream became warmer and cosier. The green valley was quiet and peaceful, with only the sound of the wind and the twinkling of the stars.

And Momo fell fast asleep, still hugging her toy dinosaur, with a little smile on her face.

Goodnight, sweetheart. Sweet dreams with Dino the dinosaur.`}},{id:`p11`,text:{"en-US":`Today I Learned

1. Some dinosaurs ate plants. Long-necked dinosaurs ate leaves, young twigs and green plants, not other animals.

2. A dinosaur's long neck helped it reach leaves on tall trees that other animals couldn't reach.

3. Baby dinosaurs hatched from eggs, just like chickens and birds. The egg cracked slowly, and out came a tiny baby dinosaur.`}}],activityIds:[`treehouse_dino_q1`,`treehouse_dino_q2`,`treehouse_dino_q3`]},{id:`treehouse_fina`,title:{"en-US":`Momo and Fina the Elf Wizard`},worldId:`treehouse`,friendIds:[`fina`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-fina-the-elf-wizard.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One night, in her dream, Momo was in a little village at the foot of a hill. But something was strange: the night sky had no stars at all. Everything was dark and quiet.

"Oh, where have all the stars gone?" asked Momo.

Suddenly, from behind a tree, out stepped a fairy with long ears, a blue cloak, and a magic staff that sparkled softly.`}},{id:`p02`,text:{"en-US":`"Hello," she said with a calm smile. "My name is Fina. I'm an elf wizard. I have lived for a looong time, so I know lots of things. You must be Momo."

"Hello, Fina!" said Momo. "Why have all the stars disappeared?"

"The stars haven't disappeared," said Fina gently. "They're only covered up. If you're brave, will you help me bring back the starry sky for this village?"`}},{id:`p03`,text:{"en-US":`Momo took a deep breath. "I'm brave! Let's go!"

They walked towards the hill. But halfway there, a thick white fog covered the path. Momo couldn't see ahead.

"Wow, the fog is so thick," said Momo. "Is this bad magic, Fina?"`}},{id:`p04`,text:{"en-US":`"No," said Fina with a little laugh. "Fog isn't anything scary. Fog is really lots of very tiny drops of water, floating in the air near the ground. So fog is... a cloud that has come down to play!"

"Hee hee, a cloud playing on the path!" giggled Momo.`}},{id:`p05`,text:{"en-US":`"Let's walk through it slowly, holding hands," said Fina. And sure enough, after walking slowly, the fog got thinner and they could see the path again.

"We did it!" cried Momo. "It wasn't scary at all."

They carried on. But ahead of them was a little river, and the wooden bridge was broken in the middle.

"Oh no, how will we get across?" asked Momo.`}},{id:`p06`,text:{"en-US":`Fina lifted her staff, but then she stopped. "Wait. Think about it first, Momo. Sometimes we don't need magic. We just need to use our heads."

Momo looked all around. Then she saw a big log by the river. "Fina! What if we put that log over the broken part, to make a little bridge?"

"Very clever!" said Fina proudly.`}},{id:`p07`,text:{"en-US":`They pushed the log together. Push... push... then, clunk! The log fitted perfectly over the broken part.

"Hooray, it worked!" said Momo, clapping her hands.

At last they reached the top of the hill. And there, Momo saw why the stars had gone: big, thick rain clouds were covering the whole sky.`}},{id:`p08`,text:{"en-US":`"So this is why," said Fina. "Rain clouds. Clouds are really lots of little drops of water gathered together in the sky. When there is a lot of water, the cloud becomes thick and dark, and then rain falls."

"So clouds are made of water?" asked Momo, amazed.

"That's right," said Fina. "And rain isn't a bad thing. Rain gives water to the trees, the flowers and the rivers."`}},{id:`p09`,text:{"en-US":`Just then, rain began to fall gently. Pit... pit... pit... Fina opened her magic umbrella, and the two of them sat underneath it, listening to the soft sound of the rain.

"Now we just have to wait patiently," said Fina. "After the rain has finished, the clouds will get thinner and go away."

They waited, humming softly. The rain stopped. And slowly, the thick clouds moved away...`}},{id:`p10`,text:{"en-US":`Then, one by one, the stars came back. Twinkle... twinkle... twinkle... The sky was full of stars again!

"The stars are back!" cried Momo happily. "We did it, Fina!"

"You did it," said Fina gently. "You were brave enough to walk through the fog, and you were clever enough to fix the bridge. I only kept you company."`}},{id:`p11`,text:{"en-US":`Momo smiled proudly. Down below, the people of the village came out of their houses and looked up at the starry sky, smiling.

"Now," said Fina, stroking Momo's head, "the adventure is over. It's time for this brave girl to sleep."

"Yes," said Momo with a yawn. "Yaaawn."

"Goodnight, Momo," whispered Fina.

Momo woke gently in her own room. Through the window, the stars were twinkling calmly.`}},{id:`p12`,text:{"en-US":`She pulled the blanket up to her chin, smiled a little smile, and closed her eyes.

And Momo fell fast asleep, under a calm sky full of stars.

Goodnight, brave girl. Sweet dreams.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Fog is lots of very tiny drops of water in the air near the ground. Fog is like a cloud that has come down low, and it is nothing to be scared of.

2. Clouds are made of lots of little drops of water in the sky. When there is a lot of water, the cloud becomes thick and dark, and then it rains.

3. Rain is good for nature. Rain gives water to trees, flowers and rivers. After the rain stops, the clouds get thinner and the stars can be seen again.`}}],activityIds:[`treehouse_fina_q1`,`treehouse_fina_q2`,`treehouse_fina_q3`]},{id:`jungle_gaga`,title:{"en-US":`Momo and Gaga the Elephant`},worldId:`jungle`,friendIds:[`gaga`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-gaga-the-elephant.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One day, in her dream, Momo went for a walk across a wide green grassland. Far away, she saw something huuuge and grey, with wide ears and a long, dangling nose.

The big animal walked slowly towards her, then waved its long nose in a friendly way.`}},{id:`p02`,text:{"en-US":`"Hello," it said in a big but gentle voice. "My name is Gaga. I'm an elephant. Don't be scared, okay? I'm big, but my heart is very gentle."

Momo smiled a big smile. "Hello, Gaga! Your nose is so long! What's it for?"`}},{id:`p03`,text:{"en-US":`"Oh, this isn't an ordinary nose," said Gaga proudly. "It's called a trunk. And this trunk is like a magic hand. I can use it for lots of things!"

"Lots of things? Like what?" asked Momo curiously.

"Watch this," said Gaga. He stretched his trunk into a pond, sucked up some water, then brought it to his mouth. "I can drink with my trunk. Slurrrp!"`}},{id:`p04`,text:{"en-US":`Then Gaga picked a leaf from a tree with the tip of his trunk. "I can pick up food too. Chomp!"

And suddenly... sploosh! Gaga sprayed water from his trunk all over his own body, like having a shower.

"And I can give myself a bath! So refreshing!" said Gaga.`}},{id:`p05`,text:{"en-US":`Momo laughed and laughed. "Wow, your trunk can do everything! It can be a cup, a hand and a shower, all at once!"

"Exactly!" said Gaga happily. "Do you want a little splash? Only a little one."

"Yes!" said Momo. Gaga sprayed a little gentle water, and Momo giggled and squealed.

Then Momo noticed Gaga's wide ears, flapping back and forth.`}},{id:`p06`,text:{"en-US":`"Gaga, why are you flapping your ears like that?" asked Momo.

"Oh, this is how I cool down," said Gaga. "When it's hot, I flap my wide ears like a fan. Flap... flap... and then I feel cool. Big ears are useful, aren't they?"

"Ear fans!" said Momo, laughing. "You have so many tools on your body, Gaga!"`}},{id:`p07`,text:{"en-US":`Then, from far away, more elephants came: a big elephant, and a tiny baby elephant walking beside its mother.

"Momo, meet my family," said Gaga. "We elephants always live together in one big family. We look after each other, especially this little one. Her name is Gigi."

Baby Gigi lifted her little trunk and tried to copy Gaga, but she sprayed her own face instead. Splish! "Oops!" she said.`}},{id:`p08`,text:{"en-US":`Momo and Gaga laughed fondly. "That's all right, Gigi. You're still learning," said Gaga gently. "I was like that once too."

"Elephant families stick together," said Momo. "You look after each other."

"Yes," said Gaga. "We're always together. We walk side by side, and we look after the little ones so they stay safe. Family is important."`}},{id:`p09`,text:{"en-US":`They walked slowly together across the grassland. The sun began to go down, and the sky turned golden orange.

"Momo," said Gaga quietly, "it's getting late. Little Gigi is getting sleepy. Soon we'll all rest, gathered close together to keep warm."

Baby Gigi had already leaned her head against her mother's leg, her eyes half closed.

"Yes, Gaga," said Momo with a yawn. "Yaaawn. I'm sleepy too."`}},{id:`p10`,text:{"en-US":`"Goodnight, Momo," said Gaga, gently stroking Momo's head with the tip of his trunk. "Thank you for being our friend today."

"Goodnight, Gaga. Goodnight, Gigi," whispered Momo.

Momo woke slowly from her dream, then had a warm bath and put on her pyjamas. She climbed into her soft bed and pulled the blanket up to her chin.`}},{id:`p11`,text:{"en-US":`She imagined the big, gentle elephant family, gathered close together, sleeping peacefully on the grassland under the stars.

The night breeze blew softly. The room felt warm and cosy.

Slowly, Momo's eyes closed. The night became quiet and peaceful.

And Momo fell fast asleep, as warm as an elephant family hug.

Goodnight, sweetheart. Sweet dreams with Gaga the elephant.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Elephants use their trunks for lots of things. A trunk can be used to drink, to pick up food, and even to spray water like a shower.

2. Elephants flap their wide ears to cool down, like a fan, when it is hot.

3. Elephants live in big families and look after each other. They walk side by side and protect the baby elephants to keep them safe.`}}],activityIds:[`jungle_gaga_q1`,`jungle_gaga_q2`,`jungle_gaga_q3`]},{id:`jungle_garu`,title:{"en-US":`Momo and Garu the Javan Hawk-Eagle`},worldId:`jungle`,friendIds:[`garu`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-garu-the-javan-hawk-eagle.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That morning, Momo and Dad drove up into the mountains. The air got cooler, and the trees grew closer together.

"We're going to an eagle rescue centre," said Dad. "They look after eagles there."

"Why do they need looking after, Dad?" asked Momo.`}},{id:`p02`,text:{"en-US":`"Some hurt their wings once, and some used to be kept as pets by people, even though they should live free," said Dad. "When they are better and strong, they are set free in the forest again."

When they arrived, a keeper called Kak Rio welcomed them.

"Come on in, but let's talk quietly, okay?" said Kak Rio. "The eagles here are learning to be wild again."`}},{id:`p03`,text:{"en-US":`They walked to a very big, very tall enclosure. Inside, perched an eagle with brown feathers, a crest on its head, and sharp, shining eyes.

Momo looked at it for a long time, then her face turned sad.

"Kak," whispered Momo, "poor thing. Why is the eagle shut in? It should be flying."`}},{id:`p04`,text:{"en-US":`Kak Rio crouched down beside Momo. "Good question. This enclosure isn't a prison, Momo. It's a training place. His name is Garu. His wing was hurt, and he can't fly far yet. In this tall enclosure he practises flying every day until he is strong again."

"So it's like a place for exercises to get better?" asked Dad.

"Exactly," said Kak Rio.`}},{id:`p05`,text:{"en-US":`Momo let out a breath of relief. "Phew. I thought he was shut in forever."

"I'm nearly better, you know," said Garu suddenly from his branch.

Momo jumped. "You can talk!"

"A little," said Garu, raising his crest. "And by the way, I saw you coming a long time ago."

"A long time ago?" Momo was confused. "But our car was still far, far down the hill."`}},{id:`p06`,text:{"en-US":`"That's the point," said Garu. "My eyes are very sharp. I can see small things from a looong way away. When you see a tiny dot far away, I can already see its shape clearly."

Kak Rio nodded. "Eagles can see much more sharply than we can."

Momo squinted, trying to see a tree on the other side of the valley. "Oh dear, it's all blurry."`}},{id:`p07`,text:{"en-US":`"Hee hee," said Garu. "That's all right. You have hands that can hold a pencil. I don't."

After that, Kak Rio pointed at the sky above the valley.

"Momo, look up. That's a wild eagle we set free last year."

Momo looked up. High above, an eagle was gliding round and round with its wings spread wide.

Momo watched for a very long time. Then she turned around, worried.`}},{id:`p08`,text:{"en-US":`"Kak, the eagle isn't flapping its wings at all! Is it tired? It's going to fall!"

Kak Rio smiled. "That's its special skill. Look carefully. It's actually going higher and higher, isn't it?"

Momo watched again. It was true. The eagle kept circling and rising, even though its wings stayed still.`}},{id:`p09`,text:{"en-US":`"Where the sun heats the ground, the warm air rises up," said Kak Rio. "The eagle finds the rising air, spreads its wings, and gets carried up with it. So it can fly high without getting tired."

"Like riding an escalator!" said Momo.

Kak Rio laughed. "Now that's a good way to put it."`}},{id:`p10`,text:{"en-US":`Close to midday, Kak Rio said, "Momo, you came on the right day. Today another eagle has been declared well again. It's going to be set free this afternoon."

Everyone walked to an open space at the edge of a cliff. Kak Rio carried a big box with holes in it.

"Momo, do you want to help with the countdown?"

Momo's eyes sparkled. "Yes!"

"Three... two... one!"`}},{id:`p11`,text:{"en-US":`The door of the box was opened.

The eagle stepped out, stopped for a moment, and looked at the sky. Then it spread its wide wings and leapt into the air.

One flap. Two flaps. Then it found the rising air and began to circle up, higher and higher, until it was only a tiny dot in the blue sky.

Everyone clapped. Momo clapped the loudest.`}},{id:`p12`,text:{"en-US":`"He's going home, Dad," said Momo quietly.

Dad nodded, putting his arm around Momo's shoulders. "Yes. He's going home."

Before they said goodbye, Kak Rio said, "Momo, did you know that the Javan hawk-eagle, like Garu, is the bird that inspired our country's symbol?"

"Garuda?" asked Momo.`}},{id:`p13`,text:{"en-US":`"That's right," said Kak Rio. "But there are very few Javan hawk-eagles now. That's why we look after them and set them free again."

On the way home, Momo pressed her face to the car window, still looking at the sky.

That night at home, Momo suddenly climbed out of bed and got her school book. On the back cover was a picture of the Garuda symbol.`}},{id:`p14`,text:{"en-US":`She looked at the picture for a long time.

"Dad," she said, "this is Garu."

Dad smiled from the bedroom door. "Yes. Now every time you see that symbol, you'll know what the real bird looks like."

Momo put her book on the table beside her bed, then lay down.

"Tomorrow I'm going to tell Nina," she whispered with a yawn.`}},{id:`p15`,text:{"en-US":`The light was dimmed. And before she fell asleep, Momo imagined an eagle circling higher and higher in the wide sky, without needing to flap its wings at all.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. Eagles can see very sharply, much better than people, so an eagle can see small things from very far away.

2. Eagles can fly high without flapping their wings. They spread their wings and ride on air that rises because of the sun's heat, so they don't get tired quickly.

3. The Javan hawk-eagle is a bird from Indonesia that inspired the national symbol, Garuda. There are only a few of them left now, so they need to be looked after and protected.`}}],activityIds:[`jungle_garu_q1`,`jungle_garu_q2`,`jungle_garu_q3`]},{id:`treehouse_guguk`,title:{"en-US":`Momo and Guguk the Dog`},worldId:`treehouse`,friendIds:[`guguk`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-guguk-the-dog.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One sunny morning, there was a soft scratching at Momo's front door. Scritch, scratch. Momo opened the door, and there sat a little brown dog with funny ears and a tail wagging very fast.

"Woof! Hello!" said the dog cheerfully. "My name is Guguk. My tail is wagging because I'm so happy to meet you!"

Momo laughed. "Hello, Guguk! Why does your tail keep wagging?"`}},{id:`p02`,text:{"en-US":`"Oh, that's how I show my feelings," said Guguk. "When I'm happy, my tail wags fast, like this, swish swish swish! Dogs like to talk with their tails. So if you see a dog wagging its tail happily, it means it's feeling glad."

"That's so funny!" said Momo. "When I'm happy, I can only smile. I don't have a tail to wag."`}},{id:`p03`,text:{"en-US":`Guguk chuckled. "Hee hee, that's all right. Your smile is enough."

Then Guguk sniffed the air. His nose twitched, sniff, sniff, sniff.

"Momo, did you just have bread with strawberry jam?" asked Guguk suddenly.

Momo was surprised. "How did you know? I didn't tell you!"`}},{id:`p04`,text:{"en-US":`"My nose is amazing," said Guguk proudly. "A dog's nose is much, much sharper than a person's nose. I can smell things that you can't smell. I can even tell who walked past, what they ate and where they went, just by sniffing. For me, the world is full of exciting smells!"

"Wow, so you 'see' with your nose?" asked Momo, impressed.

"Exactly!" said Guguk.`}},{id:`p05`,text:{"en-US":`Then they played in the garden. Momo threw a ball, and Guguk ran after it. Run, run, run, then back again with the ball in his mouth. After a few times, Guguk began to pant. His tongue hung out, and he was breathing fast. Huff, huff, huff.

"Guguk, are you too hot? Your tongue is hanging out," said Momo.`}},{id:`p06`,text:{"en-US":`"Yes," said Guguk, panting. "Dogs don't sweat like people do. So when I get too hot, I hang my tongue out and breathe fast to cool my body down. This is how I switch on my own fan. Huff huff huff!"

Momo laughed and laughed. "A tongue fan! That's so funny!"`}},{id:`p07`,text:{"en-US":`Then Momo gave Guguk a bowl of water. Guguk drank it up hungrily, then lay down on the grass to rest.

"Guguk, you're a lovely dog," said Momo, stroking his head. "You're loyal and funny."

"Dogs are people's loyal friends," said Guguk, half closing his eyes. "We like to keep you company, to play, and to look after you. When you're happy, I'm happy too."`}},{id:`p08`,text:{"en-US":`The day turned into the afternoon. The sky turned a soft orange. After playing all day, Momo and Guguk were both getting sleepy.

"Momo," said Guguk softly with a yawn, "yaaawn... today was so much fun. But now I'm tired and sleepy. Dogs love sleeping too, you know, especially after playing all day."

"Yes, Guguk," said Momo, rubbing her eyes. "I'm sleepy too."`}},{id:`p09`,text:{"en-US":`"Goodnight, Momo," said Guguk, curling up comfortably in his soft dog basket. "I'll sleep here, close to you."

"Goodnight, Guguk," whispered Momo, putting a blanket over the little dog.

Momo went inside, had a warm bath, and put on her pyjamas. From her bedroom window, she could see Guguk already fast asleep, curled up like a small furry ball.`}},{id:`p10`,text:{"en-US":`Momo climbed into her soft bed and pulled the blanket up to her chin. She felt warm and happy, because she had a new, loyal friend.

The night breeze blew softly. The house felt calm and peaceful. Outside, Guguk snored gently, grook... grook...

Slowly, Momo's eyes closed. She imagined playing with Guguk again tomorrow morning.

And Momo fell fast asleep, with her loyal furry friend nearby.

Goodnight, sweetheart. Sweet dreams with Guguk the dog.`}},{id:`p11`,text:{"en-US":`Today I Learned

1. Dogs wag their tails to show their feelings. When the tail wags fast and happily, the dog is usually feeling glad.

2. A dog's nose is much sharper than a person's nose. Dogs can smell lots of things that we can't, and they almost "see" the world through their sense of smell.

3. Dogs hang out their tongues and breathe fast to cool down. Dogs don't sweat like people, so this is how they let heat out when they are too hot.`}}],activityIds:[`treehouse_guguk_q1`,`treehouse_guguk_q2`,`treehouse_guguk_q3`]},{id:`treehouse_hami`,title:{"en-US":`Momo and Hami the Hamster`},worldId:`treehouse`,friendIds:[`hami`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-hami-the-hamster.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`On Saturday, Mom took Momo to play at the house of Nina, her school friend.

"Momo, come and see!" said Nina as soon as Momo arrived. "I've got a new pet!"

Nina took Momo to her room. On the table was a glass cage with wood shavings, an exercise wheel and a little house.

"His name is Hami," said Nina proudly. "He's a hamster."`}},{id:`p02`,text:{"en-US":`Momo peeked inside. In the corner of the little house, Hami was curled up into a round, furry ball, his eyes shut tight.

Momo waited. One minute. Two minutes. Hami didn't move at all.

"Nina," whispered Momo, worried, "your hamster keeps sleeping. Is he sick? Or... is he lazy?"

Suddenly, Hami's round ears twitched. He opened one eye.`}},{id:`p03`,text:{"en-US":`"I heard that," he said with a big yawn. "I'm not sick, and I'm not lazy!"

Momo jumped in surprise, then laughed. "You can talk!"

"My name is Hami," he said, stretching. "I sleep in the daytime because I'm a night animal. My playtime is at night, when all of you are asleep. So when you say I'm lazy, right now is actually my night-time!"`}},{id:`p04`,text:{"en-US":`"Ooh," said Momo. "So we're the wrong way round! When I'm awake, you're asleep. When I'm asleep, you're awake."

"That's right," said Hami. "At night, I run on my wheel. Whizz, whizz, whizz! A looong way. If you added it up, I can run for kilometres and kilometres in one night."

Nina nodded. "Yes, Momo. Sometimes at night I hear the wheel turning. Creak, creak, creak."`}},{id:`p05`,text:{"en-US":`Momo was amazed. "So you're actually really busy, Hami! I got it wrong."

Then Nina gave him some sunflower seeds through a gap in the cage. Hami ran straight over.

Momo watched. Hami picked up one seed... then another... then another... but he didn't swallow a single one. And suddenly, both his cheeks puffed up really big, until his face was a funny round shape!`}},{id:`p06`,text:{"en-US":`Momo covered her mouth, panicking. "Nina! Nina! Hami's cheeks are swollen! He's got toothache! Quick, call the vet!"

But Nina laughed until she couldn't stop. "He's not sick, Momo! Ask Hami."

Hami lifted his head with his puffy cheeks and spoke slowly, because his mouth was full. "These are... my cheek pouches..."`}},{id:`p07`,text:{"en-US":`He ran to his little house, and then... plop, plop, plop! All the sunflower seeds came out again, in a neat little pile.

Momo stared. "What? They all came out again?"`}},{id:`p08`,text:{"en-US":`"Yes," said Hami, tidying his seeds. "My cheeks are like a shopping bag. I can put lots of food into my cheeks, carry it home, then take it out in my house to keep it. That way I don't have to go back and forth."

Momo laughed with relief and giggles. "Shopping-bag cheeks! If I had cheeks like that, I could carry lots of cakes at once!"`}},{id:`p09`,text:{"en-US":`"Be careful," said Hami with a wink. "You might forget to take them out, and then the cake gets stuck when you talk."

Momo and Nina laughed together.

Then Momo saw Hami's pile of food in the corner of his little house. There was quite a lot.

"Hami, you keep so much food," said Momo. "Are you greedy? Don't you want to share?"`}},{id:`p10`,text:{"en-US":`"I'm not greedy," said Hami calmly. "Keeping food is a natural habit for us. In the wild, hamsters can't always find food every day. So we keep some spare food to be safe. It isn't greedy, it's getting ready."

Nina nodded. "My dad says we mustn't take his food store, because Hami might get worried if his food disappears."`}},{id:`p11`,text:{"en-US":`"Sorry, Hami," said Momo. "I got it wrong again. You're not lazy, you're not sick, and you're not greedy."

Hami gave a little laugh. "That's all right. Now you know, don't you?"

Before going home, Momo and Nina drew pictures together. Momo drew Hami with puffy cheeks, and Nina drew the wheel.

"This picture is for you, Nina," said Momo.`}},{id:`p12`,text:{"en-US":`"Thank you! I'll stick it up next to Hami's cage," said Nina happily.

That night at home, Momo lay in her bed, looking up at the ceiling.

"Mom," she said, "Hami must be awake right now."

Mom smiled as she straightened Momo's blanket. "Yes. Maybe he's running on his wheel."`}},{id:`p13`,text:{"en-US":`Momo closed her eyes and imagined Hami running on his wheel, whizz, whizz, whizz, with his cheeks full of sunflower seeds, in Nina's dark, quiet room.

She smiled a little smile, then fell asleep.

And at Nina's house, the little wheel really did start to turn slowly. Creak... creak... creak...`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Hamsters are night animals. They sleep in the daytime and play at night, so a hamster that seems to sleep all day isn't being lazy.

2. Hamsters have pouches in both cheeks for carrying food. They put food into their cheeks, carry it home, then take it out and store it in their nest.

3. Hamsters keep a store of spare food. It is a natural habit that keeps them safe if food is ever hard to find.`}}],activityIds:[`treehouse_hami_q1`,`treehouse_hami_q2`,`treehouse_hami_q3`]},{id:`jungle_hantu`,title:{"en-US":`Momo and Hantu the Owl`},worldId:`jungle`,friendIds:[`hantu`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-hantu-the-owl.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That night, Momo went camping with Dad and Mom at the foot of a mountain. The tent was up, the campfire was burning warmly, and the sky was full of stars.

Momo sat on a folding chair, eating grilled corn. Everything felt lovely.

Then a sound came from the dark trees.

"Hoooo... hoooo..."

Momo clung straight to Dad's arm. "Dad! What's that sound? It's spooky!"`}},{id:`p02`,text:{"en-US":`Dad hugged Momo. "It's all right. That's not a ghost. It's a bird."

"A bird?" Momo peeked out from behind Dad's arm. "But why does it sound like that?"

"It's an owl," said Mom with a smile. "In Indonesian we call it burung hantu, the ghost bird, because of its voice. But it isn't a ghost at all. It's an ordinary bird that looks for food at night."`}},{id:`p03`,text:{"en-US":`Dad slowly shone his torch towards a branch of the tree.

And there sat a bird with a round face, spotty brown feathers, and a pair of big, very round eyes.

"Hello," said the bird. "Sorry if my voice gave you a fright. My name is Hantu. But don't worry, I'm not spooky at all. I'm just a bird."

Momo bravely stepped out of Dad's hug. "Hello... I'm Momo."`}},{id:`p04`,text:{"en-US":`"Your eyes are so big," said Momo. "Like two marbles."

"My eyes are big so I can see in the dark," said Hantu proudly. "But there is one problem."

"What problem?" asked Momo.

"My eyes can't move," said Hantu. "My eyes are fixed tight in their places. I can't glance left or right like you can."`}},{id:`p05`,text:{"en-US":`Momo tried glancing to the side without turning her head. "I can do it. Look, like this!"

"Well, I can't," said Hantu. "So when I want to look to the side, I have to turn my whole head. Like this."

And suddenly, Hantu's head turned a looong way round, until his face was looking at his own back.`}},{id:`p06`,text:{"en-US":`"Aaah!" Momo jumped back. "Dad! His head came off! His head is spinning!"

Dad and Mom laughed and laughed.

"It didn't come off," said Hantu, turning his head back to the front. "My neck can turn a very long way. Because my eyes can't move, my neck does the work. Handy, isn't it?"`}},{id:`p07`,text:{"en-US":`Momo held her own neck and tried to turn her head as far as she could. "Ouch, my neck only goes this far. It hurts!"

"Don't push it," said Mom, laughing. "People's necks don't work like that."

Momo laughed. "You're amazing, Hantu! Not spooky. Cool!"

After that, Momo sat back down by the campfire. She kept watching Hantu on the branch.`}},{id:`p08`,text:{"en-US":`"Dad," whispered Momo, "I want to hear Hantu fly. It must make a loud flap-flap sound."

Momo listened hard. She waited... and waited.

Then Dad tapped her gently on the shoulder. "Momo, look at the rock on your right."

Momo turned. And on top of the rock, Hantu was standing calmly!

Momo jumped. "What?! When did you move? I didn't hear anything!"`}},{id:`p09`,text:{"en-US":`"Of course not," said Hantu. "I fly without a sound."

"Without a sound?" Momo couldn't believe it. "But other birds are noisy. Flap, flap, flap."

"My wing feathers are special," said Hantu. "The edges of my feathers are soft and fringed, so the air flows smoothly and doesn't make a sound. I can fly close without being heard at all."

"Wow!" said Momo, amazed. "It's like you're flying in slippers!"`}},{id:`p10`,text:{"en-US":`Everyone laughed at that.

"Do it again, Hantu," begged Momo.

Hantu lifted his wings and flew back to the branch. Momo watched carefully and held her breath.

It was true. There was no sound at all. Just a shadow passing slowly in front of the moon.

"So quiet," whispered Momo, amazed.

It got later and later. The campfire got smaller, and the air felt cold.`}},{id:`p11`,text:{"en-US":`"Into the tent, Momo," said Mom.

Momo got into her warm sleeping bag. Dad zipped the tent partly shut, leaving a small gap to see the sky.

Then the sound came again from outside.

"Hoooo... hoooo..."

But this time Momo wasn't scared at all. She smiled.

"Dad," she whispered, "that's Hantu saying goodnight."

Dad smiled and stroked Momo's head. "Yes. Now go to sleep."`}},{id:`p12`,text:{"en-US":`Momo looked through the gap in the tent. Outside, the sky was full of stars, and on a dark branch somewhere, a bird with big eyes was calmly keeping watch.

"Hoooo... hoooo..."

Slowly, the sound began to sound like a song.

And Momo fell fast asleep in the warm tent.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. An owl's eyes can't move left or right. That is why owls turn their heads a very long way round to look about.

2. Owls can fly without making a sound, because the edges of their wing feathers are soft and fringed, so the air flows smoothly.

3. Owls are ordinary birds that are busy at night, not spooky creatures. Their big eyes help them see well in the dark.`}}],activityIds:[`jungle_hantu_q1`,`jungle_hantu_q2`,`jungle_hantu_q3`]},{id:`jungle_kaka`,title:{"en-US":`Momo and Kaka the Cockatoo`},worldId:`jungle`,friendIds:[`kaka`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-kaka-the-cockatoo.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That afternoon, Mom made cakes, and she asked Momo to help take a plate of them to Bu Lina, the neighbour next door.

Momo had only just reached the gate when she heard a voice.

"Hellooo! Good afternoon!"

Momo looked left and right. There was nobody there.

"Mom, somebody said hello," whispered Momo, confused. "But I can't see anyone."

"Hellooo! Good afternoon!" came the voice again.`}},{id:`p02`,text:{"en-US":`Bu Lina came out, laughing. "That's not a person, Momo. That's Kaka. Come on in."

On the back porch was a big cage. And inside it perched a white bird with a yellow crest standing straight up on its head.

"His name is Kaka," said Bu Lina. "He's a cockatoo. He's been with me for twenty years."

"Twenty years?" Momo was surprised. "So Kaka is older than me!"`}},{id:`p03`,text:{"en-US":`"Much older," said Bu Lina. "Birds like Kaka can live for many, many years."

Momo walked slowly closer. "Hello, Kaka."

"Hellooo!" answered Kaka.

Momo's eyes sparkled. "Bu! Kaka answered! He understands me!"`}},{id:`p04`,text:{"en-US":`Momo sat straight down in front of the cage and started telling him a long story. "Kaka, at school today I drew a mountain. And Nina drew a cat. And then we played with blocks. Do you like playing with blocks?"

Kaka tilted his head, then answered, "Good afternoon!"

Momo frowned. "What? Why did he say that?"`}},{id:`p05`,text:{"en-US":`Bu Lina sat down next to Momo. "Kaka is very good at copying sounds, Momo. But he doesn't understand what all the words mean, like we do. What he does is copy the sounds he hears a lot."

"So he doesn't understand my story?" asked Momo, a bit disappointed.`}},{id:`p06`,text:{"en-US":`"He understands your tone of voice, and he knows you're talking to him," said Bu Lina. "That's why he answers. But he copies the words. He doesn't make them up himself."

"How can Kaka copy sounds? He doesn't have lips like me," said Momo, pushing her lips out.`}},{id:`p07`,text:{"en-US":`"Kaka has a special part inside his throat for making sounds," said Bu Lina. "So he doesn't need lips or teeth. His voice comes from in there."

Momo held her own neck. "That's clever."

Then Kaka started to move. He climbed up the bars of the cage. But he did it in a strange way: he grabbed a bar with his beak first, and only then lifted his foot.`}},{id:`p08`,text:{"en-US":`Momo was worried straight away. "Bu Lina! Does Kaka's foot hurt? He has to hold on with his mouth!"

Bu Lina laughed. "His feet are fine. Watch again."

Kaka climbed again. Grab with his beak, lift a foot, grab again, lift a foot again. Up and up he went to the top, easily.

"My beak is like a third hand," said Kaka suddenly.

Momo jumped. "You can answer that one?"`}},{id:`p09`,text:{"en-US":`Bu Lina smiled. "That just happens to be something I say a lot, so Kaka knows it by heart."

Momo laughed and laughed. "Kaka is so good at tricking people!"

After that, Bu Lina gave Kaka a peanut.`}},{id:`p10`,text:{"en-US":`And Momo saw something that made her mouth drop open. Kaka lifted one foot, held the peanut in his toes, and raised it to his beak, just like a person holding a biscuit.

"Bu!" cried Momo. "Kaka is holding his food with his foot! Like a hand!"`}},{id:`p11`,text:{"en-US":`"Yes," said Bu Lina. "Kaka's feet are special. Two toes face forwards, and two face backwards. So he can grip tightly and hold his food. Other birds, like chickens or pigeons, can't do that."

Momo tried to copy him with her own foot, lifting it up and trying to hold a pebble with her toes. The pebble kept falling.

"Oh dear, that's hard," said Momo, laughing.`}},{id:`p12`,text:{"en-US":`When it was time to go home, Momo waved. "Bye, Kaka! My name is Momo. Mo-mo."

"Mo-mo," repeated Kaka.

Momo was surprised and delighted. "Mooom! Kaka can say my name!"

All the way home, which was only a few steps, Momo kept saying, "Kaka can say my name, Mom. Kaka can say my name."`}},{id:`p13`,text:{"en-US":`That night, Momo was lying in bed. Her bedroom window was open a little, and the night breeze drifted in softly.

Then, faintly, from the house next door, came a voice.

"Mo-mo... Mo-mo..."

Momo opened her eyes and smiled a big smile.

"Mom," she whispered, "Kaka still remembers my name."

Mom kissed Momo's forehead. "Tomorrow we'll take some more cakes over, okay?"`}},{id:`p14`,text:{"en-US":`Momo closed her eyes, smiling. Outside, the voice came once more, softer and softer.

"Mo-mo..."

And Momo fell asleep with her own name drifting in from far away.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Cockatoos copy sounds; they don't understand what all the words mean. They make sounds with a special part inside their throat, not with lips like people.

2. A cockatoo's foot can hold food like a hand. Two toes face forwards and two face backwards, so its grip is strong.

3. Cockatoos use their beaks to climb, like a third hand. Cockatoos can also live a very long time, even for many, many years.`}}],activityIds:[`jungle_kaka_q1`,`jungle_kaka_q2`,`jungle_kaka_q3`]},{id:`mountain_kambi`,title:{"en-US":`Momo and Kambi the Goat`},worldId:`mountain`,friendIds:[`kambi`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-kambi-the-goat.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That day, Momo woke up earlier than usual. Today her school was going on a trip to a goat farm at the foot of a hill!

On the bus, Momo sat next to Nina. Bu Sari sat at the front, counting the children.

"I want to see goats jump!" said Nina excitedly.

"I want to feed them!" said Momo, hugging her bag.`}},{id:`p02`,text:{"en-US":`When they got there, the air felt cool. On the rocky hillside were lots of white, brown and black goats.

Pak Har, the farmer, welcomed them. "Welcome, children. Have a good look around, but no running, please."

Momo went up to the fence. A brown goat walked over to her.

"Hello," said the goat. "My name is Kambi. Have you brought any food?"`}},{id:`p03`,text:{"en-US":`"Hello, Kambi!" said Momo happily. "Yes, Pak Har is going to give out some grass soon."

While they waited, Kambi sniffed Momo's bag. Then she started nibbling the strap of the bag with her lips.

"Oh no!" Momo panicked. "Kambi is eating my bag! Bu Sari, help!"

Pak Har came over, laughing. "Don't worry, Momo. Look carefully. Your bag isn't any smaller, is it?"`}},{id:`p04`,text:{"en-US":`Momo checked her bag. It was true. The bag was all there, just a little bit wet.

"I wasn't eating it," said Kambi shyly. "My lips are like hands. When I'm curious about something, I check it with my lips first. I just wanted to know what your bag was."

"Oh," said Momo, relieved. "So you weren't eating it, you were getting to know my bag!"`}},{id:`p05`,text:{"en-US":`Nina giggled and giggled. "Kambi is nosy!"

Then Pak Har gave them a bunch of grass. Momo held it out, and Kambi chewed it up hungrily. Crunch, crunch, crunch.

Momo watched Kambi's mouth up close. Then she got a surprise.

"Kambi! You haven't got any top teeth! You've lost them!" said Momo, worried. "Did all your teeth fall out?"`}},{id:`p06`,text:{"en-US":`Kambi stopped chewing and laughed. "Hee hee, I haven't lost them. That's just how a goat's mouth is."

Pak Har crouched down beside Momo. "Look, at the top at the front, goats don't have teeth. Instead there's a hard, flat pad. Goats grip the grass between their bottom teeth and that pad, then they pull it. That's how they eat."

"So the pad is like natural false teeth?" asked Momo.`}},{id:`p07`,text:{"en-US":`"Something like that," said Pak Har with a smile.

After that, the children walked a little way up the hillside. There, Momo saw something that made her mouth drop open.

Some goats were standing on big, tall, sloping rocks. One of them was even standing on a very narrow rock, with all four feet squeezed close together.`}},{id:`p08`,text:{"en-US":`"Bu Sari! That goat is in danger! It's going to fall!" cried Momo, worried.

"Just watch first," said Bu Sari calmly.

Instead, the goat jumped lightly onto the next rock. Tap! Then tap again. So smoothly, without a single wobble.

"Wow!" Momo and Nina clapped.`}},{id:`p09`,text:{"en-US":`"We're very good at climbing," said Kambi proudly from below. "Our legs are strong, and our hooves can grip the rocks. We like high places because there are fresh leaves up there that other animals can't reach."

"You're like a mountain climber!" said Momo, amazed.

Close to midday, Pak Har called all the children. "Children, there's a surprise. Come with me."`}},{id:`p10`,text:{"en-US":`They went into a shadier shed. In the straw was a mother goat and... a very small baby goat, still wet, with wobbly legs.

"This one was born this morning," whispered Pak Har. "Slowly, okay? No noise."

The children held their breath. The baby goat tried to stand up. Once... it fell. Twice... it fell again.

Momo held Nina's hand tight.`}},{id:`p11`,text:{"en-US":`Then, on the third try, the baby goat managed to stand on its wobbly legs, and walked a few steps towards its mother.

All the children clapped softly.

"Amazing!" whispered Momo. "It was only born this morning, but it can already stand!"

"That's right," said Pak Har. "Baby goats can stand and walk just a few hours after they're born."`}},{id:`p12`,text:{"en-US":`On the way home, the bus rocked gently. Nina had already fallen asleep on Momo's shoulder. But Momo was still awake, looking out of the window and hugging the picture she had drawn.

That night, Momo stuck her picture on her bedroom wall: a picture of a little baby goat learning to stand.`}},{id:`p13`,text:{"en-US":`"Mom," said Momo, lying down, "today a baby goat fell down twice. But it got up again, and then it did it."

Mom smiled and kissed Momo's forehead. "Just like you when you learned to ride a bike."

Momo smiled a big smile, then closed her eyes.`}},{id:`p14`,text:{"en-US":`At the foot of the faraway hill, in a warm shed, the little baby goat curled up beside its mother, sleeping for the very first time in the world.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Goats check things with their lips. A goat isn't eating the thing; it is getting to know something it is curious about.

2. Goats have no front teeth in their top jaw. Instead they have a hard pad, so they grip and pull grass with their bottom teeth.

3. Goats are very good at climbing and balancing in high places. Baby goats can stand and walk just a few hours after they are born.`}}],activityIds:[`mountain_kambi_q1`,`mountain_kambi_q2`,`mountain_kambi_q3`]},{id:`desert_kangi`,title:{"en-US":`Momo and Kangi the Kangaroo`},worldId:`desert`,friendIds:[`kangi`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-kangi-the-kangaroo.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That day Momo was very excited. She was going on holiday to Australia with Dad and Mom!

They went on a big aeroplane. Momo sat by the window and looked at the white clouds, which were like cotton wool.

"Mom, we're flying above the clouds!" cried Momo.`}},{id:`p02`,text:{"en-US":`"Yes, sweetheart," said Mom with a smile. "Australia is far away, so it's a long flight. Have a little sleep, and soon we'll be there."

After a long journey, they finally arrived. The air in Australia felt fresh. Dad took Momo to a big park with green grass, where animals lived freely.`}},{id:`p03`,text:{"en-US":`And there, Momo saw an animal she had never seen in real life: it had big back legs, a long thick tail, and ears that stood up straight.

The animal hopped closer. Hop! Hop! Then it stopped in front of Momo.

"Hello," it said in a friendly voice. "My name is Kangi. I'm a kangaroo. Welcome to Australia!"`}},{id:`p04`,text:{"en-US":`Momo jumped for joy. "Hello, Kangi! You can talk! Dad, Mom, look, a kangaroo!"

Dad and Mom smiled and sat down on a park bench, letting Momo chat with her new friend.

"Kangi, why do you hop about? Can't you walk normally?" asked Momo.`}},{id:`p05`,text:{"en-US":`"Hee hee, that's just how I move," said Kangi. "My back legs are big and very strong, so hopping is actually easier and uses less energy than walking. I can hop a looong way, one hop can be as long as a car!"

"Wow, amazing!" said Momo. "Let me try... hop!" Momo did a little hop. "Oh dear, my hop is so short."`}},{id:`p06`,text:{"en-US":`Kangi laughed. "That's all right. But you can do something I can't: you can walk backwards. I can't go backwards, you know! I can only go forwards."

"You can't go backwards?" Momo giggled. "So if you go the wrong way, you have to turn round first?"

"That's right!" said Kangi, turning her body round. "Like this, turn round first. What a fuss, isn't it? Hee hee."

Momo laughed and laughed.`}},{id:`p07`,text:{"en-US":`Then Momo noticed Kangi's tummy. There was a sort of pocket there, and out of the pocket... a little head peeked out!

"Oh! There's a baby in your tummy!" cried Momo, amazed.`}},{id:`p08`,text:{"en-US":`"Yes," said Kangi proudly. "This is my baby. His name is Joey. Kangaroos have a pouch on their tummy to carry their babies. Baby kangaroos are born very tiny, so they stay in their mother's pouch to keep warm and safe until they're big enough."

Baby Joey peeked out shyly, then hid back inside the pouch.`}},{id:`p09`,text:{"en-US":`"So cute!" said Momo. "So your pouch is like a bed that you carry everywhere!"

"That's right," said Kangi gently. "I can hop anywhere, and Joey stays safe and comes with me."

Momo looked at Kangi's long, thick tail. "Kangi, your tail is so big. What's it for?"`}},{id:`p10`,text:{"en-US":`"My tail is like a third leg," said Kangi. "I use it to keep my balance when I hop, so I don't fall over. And when I'm standing and relaxing, I can lean on it, like sitting on a little chair. Look!"

Kangi leaned back on her tail and sat comfortably. Momo laughed. "You carry a chair everywhere!"`}},{id:`p11`,text:{"en-US":`Evening came. The Australian sky turned golden orange. Dad called, "Momo, it's time to go back to where we're staying."

"Coming, Dad!" answered Momo. Then she turned to Kangi. "Thank you, Kangi. Today was so much fun."

"You're welcome, Momo," said Kangi. "It was lovely to meet you. Now I'm going to rest with Joey."

"Goodnight, Kangi. Goodnight, Joey," whispered Momo, waving.`}},{id:`p12`,text:{"en-US":`Kangi hopped slowly away, hop... hop... hop... until she disappeared behind the tall grass.

Back where they were staying, Momo had a warm bath and put on her pyjamas. Mom tucked the blanket up to her chin, and Dad kissed her forehead.

"How was today, sweetheart?" asked Mom.

"So much fun, Mom," said Momo with a yawn. "Yaaawn. I met a kangaroo, and her baby lives in a pouch."`}},{id:`p13`,text:{"en-US":`"Wow, how amazing," said Dad gently. "Now go to sleep, and tomorrow we'll go exploring again."

Momo closed her eyes. Outside the window, the Australian sky was full of calmly twinkling stars.

She imagined Kangi sleeping comfortably in the grassland, with little Joey curled up warm inside her pouch.

The night breeze blew coolly. The room felt warm, and Dad and Mom were close by.`}},{id:`p14`,text:{"en-US":`Slowly, Momo's eyes got heavier and heavier.

And Momo fell fast asleep, as warm as a baby kangaroo in its mother's pouch.

Goodnight, sweetheart. Sweet dreams with Kangi the kangaroo.`}},{id:`p15`,text:{"en-US":`Today I Learned

1. Kangaroos move by hopping. Their back legs are big and strong, so hopping is easier and uses less energy than walking. Kangaroos also can't walk backwards.

2. Kangaroos have a pouch on their tummy to carry their babies. A baby kangaroo is called a joey, and it lives in its mother's pouch to stay warm and safe until it is big enough.

3. A kangaroo's long, thick tail helps it keep its balance when it hops, and it can lean on its tail when it is standing and relaxing.`}}],activityIds:[`desert_kangi_q1`,`desert_kangi_q2`,`desert_kangi_q3`]},{id:`treehouse_keco`,title:{"en-US":`Momo and Keco the Cockroach`},worldId:`treehouse`,friendIds:[`keco`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-keco-the-cockroach.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One night, Momo couldn't get to sleep. She went quietly down to the kitchen for a drink of water. When she switched on the light, she saw a small, shiny brown insect with two long feelers waving about.

Momo was a bit startled, but the insect waved politely.`}},{id:`p02`,text:{"en-US":`"Hello," said the little insect. "Sorry if I gave you a fright. My name is Keco. I'm a cockroach. I don't bite. I'm just looking for crumbs."

Momo bravely went a little closer. "Hello, Keco. Your feelers are so long. What are they for?"`}},{id:`p03`,text:{"en-US":`"Oh, these are feelers, or antennae," said Keco, waving them. "They're for feeling and smelling in the dark. My eyes aren't very good at night, so I 'see' with these feelers. Like this: feel... feel... found it!" Keco pointed to a breadcrumb on the floor.

Momo looked down. There were lots of little crumbs on the kitchen floor: breadcrumbs, grains of rice, and a bit of spilled sugar.`}},{id:`p04`,text:{"en-US":`"Wow, why are there so many crumbs here?" asked Momo.

"Well, that's just it," said Keco quietly. "I'll be honest with you, Momo. We cockroaches like coming into houses where lots of food gets dropped and it isn't cleaned up much. For us, little crumbs are like a dinner party. If the floor is dirty and there are puddles of water, we feel right at home."`}},{id:`p05`,text:{"en-US":`Momo nodded and nodded. "So you come because there's food lying around?"

"Exactly," said Keco. "Really, our proper home is outside, in the garden. There, we help nature by eating fallen leaves. But when there are lots of crumbs inside the house, we can't resist coming in. Hee hee."

Momo thought for a moment. "So if the kitchen is clean and there are no crumbs, you won't come inside?"`}},{id:`p06`,text:{"en-US":`"Clever!" said Keco. "If your house is clean and tidy, we'll be happy to stay outside, in the garden. Then everyone is comfy. You have a clean house, and we have a lovely green garden."

"Then I need to clear up crumbs and not drop food everywhere," said Momo firmly.`}},{id:`p07`,text:{"en-US":`"Yes," said Keco. "And here's one more secret: we cockroaches can run veeery fast! So when your mom sweeps, whoosh, we're off straight away. That's why it's better for the kitchen to be clean from the start, so we don't have to play chase."

Momo laughed, imagining Keco running off as fast as he could, carrying a breadcrumb in his hands.`}},{id:`p08`,text:{"en-US":`"Keco, you're funny and honest," said Momo. "Thank you for telling me."

"You're welcome, Momo," said Keco. "I'm happy if you keep things clean. A clean house is nice for everyone. Now, it's late. I'm going to say goodbye and go back to the garden."

Momo got a small cloth, wiped up the crumbs on the floor, and threw them in the bin. The kitchen was clean and tidy.`}},{id:`p09`,text:{"en-US":`"All clean!" said Momo proudly.

"Wonderful!" said Keco from near the door. "Now your kitchen is comfy. Goodnight, Momo. Sweet dreams."

"Goodnight, Keco," said Momo, waving. "Get home safely to the garden."

Keco walked slowly out through the gap under the door, back to the garden where he lived among the leaves.`}},{id:`p10`,text:{"en-US":`Momo drank her water, then went back up to her room. She felt happy because she had helped keep the house clean. She imagined the tidy kitchen and the lovely green garden outside.

Momo climbed into her soft bed and pulled the blanket up to her chin. Slowly, her eyes felt heavy.`}},{id:`p11`,text:{"en-US":`The night breeze blew softly. The house felt calm, clean and comfy. And in the garden, Keco the little cockroach was happily eating fallen leaves.

Slowly, Momo's eyes closed. The night became quiet and peaceful.

And Momo fell fast asleep, in a clean, warm house.

Goodnight, sweetheart. Sweet dreams, and don't forget to keep things clean.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Cockroaches like coming into houses where lots of food crumbs get dropped and are not cleaned up. If we clean up and don't leave food lying around, cockroaches will stay outside and the house will be comfy.

2. Cockroaches have long feelers (antennae) for feeling and smelling in the dark. The feelers help cockroaches "see" their way at night.

3. Cockroaches can run very fast. That's why they are hard to catch, so it's better to keep the house clean from the start.`}}],activityIds:[`treehouse_keco_q1`,`treehouse_keco_q2`,`treehouse_keco_q3`]},{id:`treehouse_keli`,title:{"en-US":`Momo and Keli the Rabbit`},worldId:`treehouse`,friendIds:[`keli`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-keli-the-rabbit.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One morning, Momo was playing in a garden full of green grass and flowers. Suddenly, she saw something cute hopping between the bushes: a white rabbit with long ears and a twitchy nose.

The rabbit stopped in front of Momo and wiggled its nose. Twitch, twitch, twitch.`}},{id:`p02`,text:{"en-US":`"Hello," said the rabbit in a tiny voice. "My name is Keli. I'm a rabbit. Sorry, my nose keeps moving. That's just how I am, hee hee."

Momo laughed fondly. "Hello, Keli! Why does your nose keep twitching?"`}},{id:`p03`,text:{"en-US":`"Oh, I'm smelling everything around me," said Keli. "We rabbits like to twitch our noses to smell things. I can tell there's a carrot near here just by sniffing. Twitch, twitch... yes, there's a carrot in your garden!"

Momo giggled. "Your nose is so clever, Keli!"

Then Momo noticed Keli's looong ears, standing straight up.

"Keli, your ears are so long. What are they for?" asked Momo.`}},{id:`p04`,text:{"en-US":`"These long ears are special," said Keli, moving her ears. "I can hear very quiet sounds, even from far away. If there's a sound behind me, I just turn my ears towards it. Like this, shh... I can hear you breathing, I can hear the birds singing, I can hear the leaves rustling!"

"Wow, your hearing is amazing!" said Momo, impressed. "Your ears are like radar!"`}},{id:`p05`,text:{"en-US":`"That's right!" said Keli proudly. "Long ears also help me keep cool when it's hot. So these ears are very useful."

Then Keli picked up a carrot and started to chew it. Crunch, crunch, crunch. So fast!

"Keli, you're eating so hungrily," said Momo, laughing.`}},{id:`p06`,text:{"en-US":`"Yes, because I have to chew a lot," said Keli. "Did you know, a rabbit's front teeth keep growing and never stop. So I have to bite and chew a lot so my teeth don't get too long. Crunch, crunch! Luckily carrots are tasty."

"Your teeth keep growing?" Momo was surprised. "My teeth grow once and then stop. If yours keep growing, wow, that must be tricky!"`}},{id:`p07`,text:{"en-US":`"Hee hee, it's not tricky if you chew a lot," said Keli. "It's actually a reason to keep eating carrots. Yummy, isn't it?"

Momo laughed and laughed.

Then Keli jumped high into the air. Hop! Then hop again, a long way!

"Wow, you jump so high!" cried Momo.`}},{id:`p08`,text:{"en-US":`"That's because my back legs are strong," said Keli. "A rabbit's back legs are big and strong, so we can jump high and far. When I want to go fast, I just jump. Hop, hop, hop!"

"Teach me to jump, Keli!" said Momo.

So they hopped about together in the garden. Momo hopped and laughed, and Keli hopped beside her. The flowers swayed, and butterflies fluttered all around them.`}},{id:`p09`,text:{"en-US":`When they had finished playing, they sat down to rest under a tree. The sun began to go down, and the sky turned a soft orange.

"Momo," said Keli with a little yawn, "it's getting late. I have to go home. Rabbits live in holes in the ground, warm and safe. I'm going to rest in there."

"Yes, Keli," said Momo, yawning too. "Yaaawn. I'm sleepy too."`}},{id:`p10`,text:{"en-US":`"Goodnight, Momo," said Keli, wiggling her ears. "Thank you for playing with me today."

"Goodnight, Keli," whispered Momo. "Sleep well in your warm hole."

Keli hopped slowly home, into her warm hole under the ground.

Momo went home, had a warm bath, and put on her pyjamas. From her bedroom window, she could see the quiet garden in the moonlight.`}},{id:`p11`,text:{"en-US":`Momo climbed into her soft bed and pulled the blanket up to her chin. She imagined Keli curled up cosily in her hole, with her long ears folded down gently.

The night breeze blew softly. The room felt warm and cosy.

Slowly, Momo's eyes closed. The night became quiet and peaceful.

And Momo fell fast asleep, with a smile on her face.

Goodnight, sweetheart. Sweet dreams with Keli the rabbit.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Rabbits have long ears to hear very well. Rabbits can turn their ears towards a sound, and their long ears also help them stay cool when it is hot.

2. A rabbit's front teeth keep growing all the time. That is why rabbits have to chew a lot, for example carrots and grass, so their teeth don't get too long.

3. Rabbits have strong back legs for jumping. With their big back legs, rabbits can jump high and far, very quickly.`}}],activityIds:[`treehouse_keli_q1`,`treehouse_keli_q2`,`treehouse_keli_q3`]},{id:`jungle_koko`,title:{"en-US":`Momo and Koko the Frog`},worldId:`jungle`,friendIds:[`koko`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-koko-the-frog.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That afternoon, the rain had just stopped. The grass was still wet, and the little pond in the garden was sparkling. Momo put on her yellow boots and walked to the edge of the pond.

Suddenly, from on top of a lily pad, came a sound. "Croak... croak... croak!"

Momo turned and saw a little green frog with big round eyes, sitting comfortably on the leaf.`}},{id:`p02`,text:{"en-US":`"Hello," said the frog with a big smile. "My name is Koko. I'm a frog. Sorry if my voice is loud. I love singing after the rain."

Momo laughed. "Hello, Koko! Your voice is so funny. Croak, croak, croak!"

"Hee hee, you're good at copying," said Koko happily. "We frogs love singing all together, especially at night and after rain. When we sing together, it sounds like a choir."`}},{id:`p03`,text:{"en-US":`"Ooh, I want to hear it!" said Momo.

Then Momo looked into the pond. In the water were lots of little black creatures swimming quickly, with round bodies and long tails.

"Koko, what kind of fish are those? Little black ones," asked Momo.

Koko laughed proudly. "Those aren't fish, Momo. Those are tadpoles. They're... my children!"`}},{id:`p04`,text:{"en-US":`"Your children?" Momo was puzzled. "But they don't look like you at all! You have legs, and they have tails!"`}},{id:`p05`,text:{"en-US":`"Ah, this is the magic part," said Koko. "I used to be like them too. When I was little, I was a tadpole swimming in the water with a long tail. Then slowly, my legs grew: one, two, three, four. And slowly my tail disappeared. After that, I became a frog like I am now!"

"Wow!" Momo's eyes went round. "So tadpoles turn into frogs? Like caterpillars turning into butterflies!"`}},{id:`p06`,text:{"en-US":`"Exactly!" said Koko. "You're very clever to think of that."

Momo waved at the little tadpoles in the water. "Hello, little tadpoles! One day you'll be amazing frogs like Daddy Koko!"

Then Koko hopped onto another lily pad. Hop! He sat still for a moment, and then... thwip! His tongue shot out super fast, caught a little mosquito, and went back into his mouth.`}},{id:`p07`,text:{"en-US":`Momo was surprised and delighted. "Wow, that was so fast! What was that?"

"That was my tongue," said Koko. "A frog's tongue is long and sticky. When a bug flies past, thwip! It sticks straight to my tongue. I like eating mosquitoes, so there won't be many mosquitoes in your garden while I'm here."`}},{id:`p08`,text:{"en-US":`"Thank you, Koko! You're the garden guard!" said Momo. "But... does your tongue ever get stuck on a leaf?"

Koko laughed and laughed. "Hee hee, sometimes! Once I licked a leaf because I thought it was a butterfly. Oh, how embarrassing!"

Momo giggled until she couldn't stop, imagining Koko with his tongue stuck to a leaf.`}},{id:`p09`,text:{"en-US":`Then Momo looked at Koko's wet, shiny skin. "Koko, your skin is always wet. Don't you get cold?"

"No, this is very important," said Koko. "A frog's skin always has to be damp, because I can breathe through my skin! As well as my nose, my skin helps me take in air. That's why I like living near water."`}},{id:`p10`,text:{"en-US":`"Breathe through your skin?" Momo was amazed. "That's brilliant! I can only breathe through my nose."

The sky began to get dark, and the stars came out one by one. The air felt cool and fresh after the rain.

"Momo," said Koko gently, "it's night-time. It's time for you to go home and sleep. But before you sleep, listen to this."`}},{id:`p11`,text:{"en-US":`Koko took a breath and sang. "Croak... croak... croak..." Then the other frogs in the pond joined in. Croak, croak, croak... It sounded sweet and steady, like a song.

"That's beautiful!" whispered Momo. "Like a lullaby."

"We'll sing for you all night long," said Koko. "Goodnight, Momo."

"Goodnight, Koko," whispered Momo, waving.`}},{id:`p12`,text:{"en-US":`Momo went home, had a warm bath, and put on her pyjamas. She climbed into her soft bed and pulled the blanket up to her chin.

From the window came the sound of the frogs singing softly in the pond. Croak... croak... croak... It sounded gentle and soothing.`}},{id:`p13`,text:{"en-US":`The night breeze was cool. Momo closed her eyes, imagining the little tadpoles swimming calmly in the pond, waiting for the day they would become frogs.

Slowly, Momo's eyes got heavier and heavier.

And Momo fell fast asleep, with the frogs' soft song to keep her company.

Goodnight, sweetheart. Sweet dreams with Koko the frog.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Frogs start out as tadpoles. Tadpoles swim in the water with long tails, then they grow legs and their tails disappear, until at last they become frogs.

2. Frogs have long, sticky tongues for catching insects like mosquitoes very quickly.

3. Frogs can breathe through their skin. That is why a frog's skin always has to be damp, and frogs like living near water.`}}],activityIds:[`jungle_koko_q1`,`jungle_koko_q2`,`jungle_koko_q3`]},{id:`jungle_komo`,title:{"en-US":`Momo and Komo the Komodo Dragon`},worldId:`jungle`,friendIds:[`komo`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-komo-the-komodo-dragon.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One day, in her dream, Momo was on a beautiful island. The beaches were sandy, the hills were covered in golden-brown grass, and the sun was shining warmly. This was Komodo Island, in Indonesia.

As Momo walked along a path, she saw a big four-legged animal with scaly skin, a long tail, and calm footsteps. It looked like a lizard, but it was huuuge.`}},{id:`p02`,text:{"en-US":`The animal turned its head and smiled kindly. "Hello," it said in a slow, calm voice. "My name is Komo. I'm a komodo. Welcome to my island!"

Momo was a little amazed, but Komo's smile made her feel calm. "Hello, Komo! You're so big! You're like... a real dragon!"`}},{id:`p03`,text:{"en-US":`Komo laughed softly. "Hee hee, lots of people call us 'dragons', you know. We're called Komodo dragons. But don't worry, I can't fly, and I don't breathe fire. I'm just a komodo who likes sunbathing."

"You're a friendly dragon!" said Momo happily. "Where do you live, Komo?"`}},{id:`p04`,text:{"en-US":`"I live here, in Indonesia," said Komo proudly. "And do you know what? Komodo dragons live only in Indonesia, and nowhere else in the whole world! We only live on a few small islands. So you're very lucky to meet me."

"Wow!" Momo's eyes went round. "So you're Indonesia's special animal! I'm so proud!"`}},{id:`p05`,text:{"en-US":`"That's right," said Komo with a smile. "And I'm the biggest lizard in the whole world. No other lizard is as big as me."

Momo looked at Komo from head to tail. "You're so long! I have to walk a few steps to get to your tail!"`}},{id:`p06`,text:{"en-US":`Then Komo stuck out his tongue. It was long and forked at the end, and he flicked it in and out. Flick, flick, flick.

"Komo, why does your tongue go in and out like that?" asked Momo. "Are you hungry?"`}},{id:`p07`,text:{"en-US":`"No," said Komo. "I'm smelling. I don't smell with my nose like you do. I smell with my tongue! My tongue catches smells in the air, and then I can tell what's around me. Flick, flick... hmm, I can smell flowers and the sea."

"Wow, smelling with your tongue!" said Momo, laughing. "So when you eat ice cream, you know how it tastes and how it smells all at once!"`}},{id:`p08`,text:{"en-US":`Komo laughed and laughed. "Hee hee, maybe! My tongue can do all sorts of things."

Then Komo walked over to a big rock in the sunshine and lay down on it comfortably.

"Komo, why are you sunbathing?" asked Momo.`}},{id:`p09`,text:{"en-US":`"It's important for me," said Komo. "A komodo's body can't warm itself up like yours can. So in the morning, I lie in the sun so my body gets warm and full of energy. Once I'm warm, then I'm ready to go for a walk. The sun is like a warm 'breakfast' for me!"

"It's lovely sunbathing in the sun," said Momo, sitting down near Komo.`}},{id:`p10`,text:{"en-US":`They chatted quietly on the hill, looking out at the sparkling blue sea. The sea breeze was cool, and birds were flying far away.

Then the afternoon came. The sky over Komodo Island turned golden orange, shining beautifully on the sea.

"Momo," said Komo quietly, "the sun is about to set. I've had enough warm sunshine today. Now I'm going to rest, and it's time for you to sleep too."`}},{id:`p11`,text:{"en-US":`"Yes, Komo," said Momo with a yawn. "Yaaawn. Thank you for being my friend. Indonesia's dragon is really friendly."

"You're welcome, Momo," said Komo gently. "I'm happy that you're proud of Indonesia's animals. Goodnight."

"Goodnight, Komo," whispered Momo.

Momo woke gently from her dream, then had a warm bath and put on her pyjamas. She climbed into her soft bed and pulled the blanket up to her chin.`}},{id:`p12`,text:{"en-US":`She imagined Komo lying peacefully on his island, under a sky full of stars, with the soft sound of the waves far away.

The night breeze blew softly. The room felt warm and peaceful.

Slowly, Momo's eyes closed. She felt proud to have a special "dragon" in her own country.

And Momo fell fast asleep, with a smile on her face.

Goodnight, sweetheart. Sweet dreams with Komo the Komodo dragon, Indonesia's very own dragon.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. The Komodo dragon is the biggest lizard in the world, and it lives only in Indonesia. That is why it is called the Komodo dragon, Indonesia's dragon, and it is a very special animal.

2. Komodo dragons smell with their long, forked tongues. They flick their tongues out to catch smells in the air, instead of smelling with their noses like we do.

3. Komodo dragons like to sunbathe. Their bodies can't warm themselves up, so they lie in the sun to get warm and full of energy.`}}],activityIds:[`jungle_komo_q1`,`jungle_komo_q2`,`jungle_komo_q3`]},{id:`jungle_kungki`,title:{"en-US":`Momo and Kungki the Sloth`},worldId:`jungle`,friendIds:[`kungki`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-kungki-the-sloth.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One afternoon, Momo was playing in the garden near a big tree. When she looked up, she saw something strange: a furry animal hanging upside down from a branch, with its head at the bottom and its feet at the top.

"Hello down there," said the animal in a slow, relaxed voice. "My name is... Kungki. I'm a... sloth. Sorry, I talk slowly. I just... like slow."`}},{id:`p02`,text:{"en-US":`Momo giggled. "Hello, Kungki! Why are you hanging upside down like that? You'll get dizzy!"

"I don't get dizzy," said Kungki, smiling slowly. "This is... my favourite position. We sloths like hanging upside down in trees. Our feet have long, curved claws, so we can hold on tight to the branches. I don't even fall off when I'm asleep!"

"Wow, amazing!" said Momo. "You can sleep hanging upside down?"`}},{id:`p03`,text:{"en-US":`"I can," said Kungki proudly. "And I... love sleeping. We sloths sleep for a looong time every day. Sleeping is... lovely. Yaaawn."

Momo laughed, watching Kungki yawn slowly.

Then Kungki began to move, reaching his hand to the next branch. But he moved verrry slowly. One... hand... then... the... other... hand. So slowly, like a slow-motion dance.

"Kungki, why are you moving so slowly?" asked Momo.`}},{id:`p04`,text:{"en-US":`"Because I'm the slowest animal," said Kungki calmly. "I don't like rushing. For me, slow is nice. If I want to move from one tree to another, it can take a looong time. But that's all right. I'm not in a hurry to go anywhere."

Momo smiled. "If we had a running race, I'd win, wouldn't I?"`}},{id:`p05`,text:{"en-US":`"Definitely," said Kungki, laughing slowly. "But if we had a relaxing race, I'd be the champion. Hee hee."

Momo laughed and laughed.

Then Momo looked at Kungki's fur. It had a faint green colour.

"Kungki, why is your fur a bit green?" asked Momo.`}},{id:`p06`,text:{"en-US":`"Oh, that's my funny secret," said Kungki. "Because I move so slowly and never rush to have a bath, very tiny plants grow in my fur. They're called algae. They're green. So my fur is like a little garden! And the green colour helps me hide among the leaves, so I stay safe."

"You've got a garden on your back!" said Momo, amazed. "That's so funny!"`}},{id:`p07`,text:{"en-US":`They chatted slowly under the tree. A gentle breeze blew, and the leaves swayed softly. Everything was calm and peaceful.

Slowly, the sun began to go down. The sky turned golden orange. Kungki yawned again, even wider this time.

"Momo," said Kungki in a sleepy voice, "yaaawn... it's getting late. I think I'm... getting... sleepy again."

"But you only just woke up, Kungki," said Momo, smiling and giggling.`}},{id:`p08`,text:{"en-US":`"Yes," said Kungki calmly. "But sleeping is... always nice. You're sleepy too, aren't you?"

Momo nodded with a yawn. "Yaaawn. Yes, I'm sleepy too."

"Then... goodnight, Momo," said Kungki, and he hugged the branch tight with his claws and slowly closed his eyes. "See you again... nice and slowly."

"Goodnight, Kungki," whispered Momo. "Sleep well in your tree."`}},{id:`p09`,text:{"en-US":`Momo went home, had a warm bath, and put on her pyjamas. From her bedroom window, she could see the big tree where Kungki was sleeping comfortably, hanging calmly from the branch.

Momo climbed into her soft bed and pulled the blanket up to her chin. She imagined Kungki dangling lazily in the tree, sleeping peacefully under the stars.

"Nice and slowly," whispered Momo to herself, smiling.`}},{id:`p10`,text:{"en-US":`The night breeze blew softly. The room felt warm and cosy. Everything felt calm, as calm as Kungki sleeping in his tree.

Slowly, Momo's eyes closed. The night became quiet and peaceful.

And Momo fell fast asleep, as relaxed as Kungki the sloth.

Goodnight, sweetheart. Sweet dreams, and sleep as soundly as a sloth in its tree.`}},{id:`p11`,text:{"en-US":`Today I Learned

1. Sloths move very slowly. The sloth is one of the slowest animals in the world, and it doesn't like to rush.

2. Sloths hang upside down in trees using their long, curved claws. The claws help them hold on tight, so they don't fall even when they are asleep.

3. Tiny green plants called algae can grow in a sloth's fur. The green colour helps the sloth hide among the leaves to stay safe.`}}],activityIds:[`jungle_kungki_q1`,`jungle_kungki_q2`,`jungle_kungki_q3`]},{id:`jungle_kupi`,title:{"en-US":`Momo and Kupi the Butterfly`},worldId:`jungle`,friendIds:[`kupi`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-kupi-the-butterfly.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One sunny morning, Momo was playing in the flower garden. The flowers were blooming in lots of colours: red, yellow, purple and pink. Butterflies were fluttering here and there.

One orange butterfly with black spots landed gently on Momo's hand.

"Hello," said the butterfly in a tiny voice. "My name is Kupi. Thank you for giving me such a comfy hand to land on!"`}},{id:`p02`,text:{"en-US":`Momo was surprised and delighted. "Hello, Kupi! Your wings are so beautiful, like a painting!"

"Thank you," said Kupi, moving her wings gently. "But do you know what? I didn't always look like this."

"You didn't look like this? What did you look like before?" asked Momo curiously.`}},{id:`p03`,text:{"en-US":`"I used to be a little caterpillar," said Kupi. "A chubby caterpillar crawling slowly over the leaves. All I did was eat leaves, eat, and eat again. Munch, munch, munch!"

Momo laughed. "You? A caterpillar? But now you're beautiful and you can fly!"`}},{id:`p04`,text:{"en-US":`"Ah, that's the magic part," said Kupi. "When I was big enough, I made a little house called a cocoon. I slept inside it for a few days. Then, when I came out... crack, crack... I had changed into a butterfly with beautiful wings! Magic, isn't it?"

"Wow!" Momo's eyes went very round. "So caterpillars turn into butterflies? Like a magic trick!"`}},{id:`p05`,text:{"en-US":`"That's right!" said Kupi proudly. "That change is called metamorphosis. From a caterpillar, to a cocoon, to a butterfly."

Momo clapped happily. Then she saw Kupi fly to a flower and put her long mouth into the middle of it.

"Kupi, what are you doing?" asked Momo.`}},{id:`p06`,text:{"en-US":`"I'm having a drink," said Kupi. "I drink a sweet juice from flowers called nectar. My mouth is long like a straw, and it can roll up. Look, when I'm not using it, I roll it up like this, and when I want a drink, I stretch it out. Slurrrp!"`}},{id:`p07`,text:{"en-US":`Momo giggled. "A straw mouth that rolls up! That's so funny. I drink my milk with a straw too, but my straw can't roll itself up."

Kupi gave a little laugh. "And there's one more funny secret, Momo. I can taste sweet things with my feet!"

"With your feet?!" Momo laughed and laughed. "So if you step on a cake, you know straight away that it's sweet?"`}},{id:`p08`,text:{"en-US":`"Hee hee, exactly!" said Kupi. "My feet can taste. So when I land on a flower, I know straight away if it's sweet or not. Handy, isn't it?"

Momo laughed happily. She was learning so many fun things from Kupi.

They played together all afternoon. Kupi flew round and round, and Momo chased her slowly, laughing. The flowers swayed gently in the breeze.`}},{id:`p09`,text:{"en-US":`Slowly, the sun began to go down. The sky turned soft orange and purple. The other butterflies began to look for places to rest.

"Momo," said Kupi in a quiet voice, "it's getting late. Butterflies need to rest too, you know. We cling quietly under a leaf, fold our wings, and rest until the morning."

"Yes, Kupi," said Momo with a little yawn. "Yaaawn. I'm getting sleepy too."`}},{id:`p10`,text:{"en-US":`"Rest well, Momo," said Kupi, flying slowly to a leaf. "Thank you for a lovely day."

"Goodnight, Kupi," whispered Momo. "Sweet dreams under your leaf."

Momo went home, had a warm bath, and put on her pyjamas. From her bedroom window, she could see the quiet flower garden in the moonlight.`}},{id:`p11`,text:{"en-US":`Momo climbed into her soft bed and pulled the blanket up to her chin. She imagined Kupi sleeping comfortably under a leaf, with her wings folded neatly.

The night breeze blew softly, bringing the smell of flowers from the garden. The room felt warm and cosy.

Slowly, Momo's eyes closed. She imagined a little caterpillar that would one day turn into a beautiful butterfly, just like Kupi.

And Momo fell fast asleep, with a smile on her face.

Goodnight, sweetheart. Sweet dreams with Kupi the butterfly.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Butterflies start out as caterpillars. A caterpillar turns into a cocoon, then comes out as a butterfly. This change is called metamorphosis.

2. Butterflies drink flower nectar with a long mouth like a straw that can roll up. When they aren't using it, it is rolled up; when they drink, they stretch it out.

3. Butterflies can taste with their feet. When a butterfly lands on a flower, it knows straight away whether the flower is sweet, just by touching it with its feet.`}}],activityIds:[`jungle_kupi_q1`,`jungle_kupi_q2`,`jungle_kupi_q3`]},{id:`treehouse_kura`,title:{"en-US":`Momo and Kura the Old Tortoise`},worldId:`treehouse`,friendIds:[`kura`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-kura-the-old-tortoise.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One afternoon, Grandpa took Momo to visit his friend.

"We're going to Pak Broto's house," said Grandpa. "He's been my friend since we were little. Someone has been living at his house for a very long time."

"Who, Grandpa?" asked Momo.

"You'll see for yourself," said Grandpa with a mysterious smile.`}},{id:`p02`,text:{"en-US":`When they got there, Pak Broto took them to the back garden, full of grass and rambutan trees. And under a tree, a big tortoise with a beautifully patterned brown shell was walking slowly along.

"His name is Kura," said Pak Broto.

Momo crouched down. "Hello, Kura! Are you still little? I'm still little too. I'm four years old."`}},{id:`p03`,text:{"en-US":`Kura stopped and lifted his head slowly. "Hee hee. I'm... not little, child. Guess how old I am."

Momo thought hard. "Ten years old?"

"More," said Kura.

"Twenty?"

"Even more."

Momo turned to Grandpa, confused. Grandpa crouched down beside her and said quietly, "Kura has been at this house since I was a child, Momo. When I was your age, I used to play with Kura."`}},{id:`p04`,text:{"en-US":`Momo stared. She looked at Grandpa, whose hair was already white, and then she looked at Kura.

"So... Kura is older than Grandpa?"

"That's right," said Kura calmly. "We tortoises can live for a very long time. Some live for more than a hundred years. We move slowly, and we live slowly. No rushing."`}},{id:`p05`,text:{"en-US":`Momo couldn't say anything for a while. It was the most amazing thing she had ever heard.

Then Momo looked at Kura's hard, patterned shell.

"Kura, your shell is so pretty. Can I see you without your shell? I want to know what you really look like."

Pak Broto and Grandpa laughed.`}},{id:`p06`,text:{"en-US":`"Oh dear, I can't," said Kura. "This shell isn't clothes that I can take off. This shell is joined to my backbone and my ribs. So this shell is part of my own body."

"Joined on?" Momo was surprised. "So if you come out of your shell..."`}},{id:`p07`,text:{"en-US":`"I can't come out at all," said Kura. "In cartoons, sometimes a tortoise climbs out of its shell. But that's only a story. All I can do is pull my head and legs inside, like this."

Kura slowly pulled his head in. Shhhp. Then out again.

Momo clapped. "Wow! Like a house that's always stuck on!"

"Like Pelan the snail that I told you about?" Momo asked Grandpa.`}},{id:`p08`,text:{"en-US":`"A bit like that, but not the same," said Grandpa. "A snail's shell and a tortoise's shell are different."

After that, Pak Broto brought a bucket of water to water the plants. Momo had an idea straight away.

"Pak, can I put Kura in the bucket? So he can swim! I once heard a story about a sea turtle who was really good at swimming."`}},{id:`p09`,text:{"en-US":`"Oops, no!" said Pak Broto quickly, gently holding Momo's hand back.

Momo was startled. "Why, Pak? Don't tortoises like water?"

Pak Broto crouched down. "Kura is a land tortoise, Momo. Look at his feet."

Momo looked at Kura's feet. They were thick, short and round, like a little elephant's feet.`}},{id:`p10`,text:{"en-US":`"Kura's feet are for walking on land," said Pak Broto. "But sea turtles have flat feet like paddles, so they're great at swimming. If you put a land tortoise in deep water, it could sink."

Momo covered her mouth. "Good thing you stopped me. Sorry, Kura. I didn't know."`}},{id:`p11`,text:{"en-US":`"That's all right," said Kura gently. "You asked before you did it. That's good. Lots of people think all tortoises and turtles are the same, but they're all different."

That afternoon, Momo sat on the grass, keeping Kura company as he walked slowly around the garden. Momo walked slowly beside him too, one step at a time.`}},{id:`p12`,text:{"en-US":`"Kura walks so slowly, but he still gets where he's going," Momo said to Grandpa.

Grandpa nodded. "That's a good lesson, my little one."

When it was nearly time to go home, Momo whispered to Grandpa, "Grandpa, when I'm grown up, will Kura still be here?"

Grandpa was quiet for a moment, then smiled. "Very likely, yes. Maybe when you're a grown-up, you can still come here and see Kura."`}},{id:`p13`,text:{"en-US":`Momo looked at Kura one more time. "Then see you again, Kura. When I'm grown up, I'll come back."

Kura slowly lifted his head. "I'll wait. I'm good at waiting."

On the way home, Momo held Grandpa's hand tight and walked slowly.

"Grandpa, let's walk slowly, like Kura."

Grandpa laughed. "All right. I can't go fast any more anyway."

And the two of them walked home slowly, under the calm afternoon sky.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Tortoises can live a very long time, some for more than a hundred years, so they can be older than grown-up people.

2. A tortoise's shell is joined to its backbone and ribs. A tortoise can't come out of its shell; it can only pull its head and legs inside.

3. Land tortoises are different from sea turtles. Land tortoises have thick feet for walking, while sea turtles have flat feet like paddles for swimming.`}}],activityIds:[`treehouse_kura_q1`,`treehouse_kura_q2`,`treehouse_kura_q3`]},{id:`jungle_moni`,title:{"en-US":`Momo and Moni the Monkey`},worldId:`jungle`,friendIds:[`moni`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-moni-the-monkey.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`This holiday, Momo went to Bali with Dad and Mom. That morning they visited the monkey forest in Ubud.

Before they went in, a ranger told them, "There are three rules, okay? Don't carry food in your hands, don't wear shiny things, and don't stare into a monkey's eyes for a long time."

Momo nodded firmly. "Okay, Pak!"`}},{id:`p02`,text:{"en-US":`Inside the forest, the trees were tall and shady. And there were monkeys everywhere: on the ground, on the branches, on the stone walls.

A little monkey jumped onto a rock near Momo and looked at her with round eyes.

"Hello," it said. "My name is Moni. Are you a tourist?"

"Hello, Moni!" said Momo happily. "I'm Momo. I'm on holiday."

Momo looked at Moni's long, dangling tail.`}},{id:`p03`,text:{"en-US":`"Moni, hang from a branch by your tail! Like in the cartoons!" said Momo.

Moni shook her head. "Oh dear, I can't."

"Why not? You're a monkey," said Momo, confused.`}},{id:`p04`,text:{"en-US":`"My tail is for balance, not for holding on," said Moni. "When I jump on wobbly branches, my tail helps me not to fall. But my tail can't grip like a hand. The monkeys that can hang by their tails are certain monkeys on another continent, not me."

"Ooh," said Momo. "So your tail is like a steering wheel, not a hand."`}},{id:`p05`,text:{"en-US":`"That's right," said Moni. "But by the way, I do have a tail. Do you remember the orangutan?"

"I remember! His name is Utan!" said Momo.

"Well, orangutans don't have tails," said Moni. "That's the difference between monkeys and apes. Monkeys like me have tails. Apes like orangutans don't have tails."

Momo's eyes went wide. "I didn't know that!"`}},{id:`p06`,text:{"en-US":`Then Momo saw something that worried her. Under a tree, two grown-up monkeys were sitting close together. One was combing through the other one's fur with its fingers, and every now and then it put something in its mouth.

"Mom! Mom!" whispered Momo, panicking. "The monkeys are fighting! One is pulling out its friend's fur!"

Mom laughed softly. "Look at their faces, sweetheart. Do they look angry?"`}},{id:`p07`,text:{"en-US":`Momo looked again. Both monkeys looked relaxed. The one being combed even had its eyes closed comfortably.

"They're not fighting," said Moni. "That's called grooming. We clean each other's fur of dirt and lice. As well as making us clean, it's how we show we care. Like when your mom gives you a hug."

"Ooh," said Momo, relieved. "So they're playing hairdressers!"

Dad laughed. "Something like that."`}},{id:`p08`,text:{"en-US":`Then Momo walked towards a big tree. But she had forgotten one thing: her shiny hair clip.

Suddenly, whoosh! A monkey jumped down from a branch, grabbed Momo's hair clip, and climbed back up the tree.

"Aaah! My hair clip!" cried Momo.

Tears began to fill her eyes. "That monkey is bad! It stole it!"

The forest ranger came over, carrying a piece of fruit.`}},{id:`p09`,text:{"en-US":`"It's all right, Momo," he said. "He didn't take it because he's bad. Monkeys are very curious. When there's something shiny, they want to know what it is. He thought it might be food."

The ranger held the fruit up towards the monkey in the tree. The monkey looked at the fruit, then at the hair clip, and thought for a moment.`}},{id:`p10`,text:{"en-US":`Plop! The hair clip dropped down, and the monkey climbed down to take the fruit.

Momo picked up her hair clip and laughed with relief.

"He was only curious, not bad," said Momo. "And he'd rather have fruit than my hair clip."

"Now you understand why there are rules," said Dad.

Momo nodded and put her hair clip straight into her pocket. "I'll keep it in here for now."`}},{id:`p11`,text:{"en-US":`Before they left, Momo waved to Moni, who was sitting on the stone wall.

"Bye, Moni! Thank you for teaching me."

"Bye, Momo," said Moni. "Remember: tails are for balance, and combing fur means we care."

That afternoon at the guesthouse, Momo sat on the veranda with Mom, looking out at the green rice fields.`}},{id:`p12`,text:{"en-US":`"Mom," said Momo, "today I got it wrong twice. I thought the monkeys were fighting, but they were being kind. I thought the monkey was bad, but it was only curious."

Mom stroked Momo's hair. "You learned something important today, sweetheart. Sometimes we need to know the whole story before we decide."`}},{id:`p13`,text:{"en-US":`Momo leaned on Mom's shoulder. The afternoon breeze blew gently, and from far away came the sound of monkeys calling to each other in the forest.

"Mom," whispered Momo with a yawn, "tomorrow let's go to the beach."

"Yes, sweetheart," said Mom.

And Momo fell asleep in the veranda chair, still holding her hair clip tightly in her hand.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Monkeys have tails, but apes like orangutans don't. That is one of the main differences between monkeys and apes.

2. A monkey's tail helps it keep its balance, not hang from branches. Only certain kinds of monkeys have tails that can grip.

3. Monkeys comb each other's fur to keep clean and to show they care. It isn't fighting; it shows they are close.`}}],activityIds:[`jungle_moni_q1`,`jungle_moni_q2`,`jungle_moni_q3`]},{id:`jungle_pan`,title:{"en-US":`Momo and Pan the Panda`},worldId:`jungle`,friendIds:[`pan`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-pan-the-panda.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One morning, Momo had a very funny dream. In her dream, she was riding in a rainbow-coloured hot-air balloon. The balloon floated slowly past clouds as soft as cotton wool.

"Wow, I'm flying!" cried Momo happily.

The balloon came down gently in a cool green forest. There were lots of tall, thin trees. These trees were called bamboo.`}},{id:`p02`,text:{"en-US":`Under the bamboo sat a chubby black and white animal. It was busy chewing, crunch... crunch... crunch...

"Hello," said the animal, waving. "My name is Pan. I'm a panda. Do you want to eat some bamboo with me?"

Momo laughed. "Hello, Pan! A panda that can talk! But... do you only eat bamboo? Don't you get bored?"`}},{id:`p03`,text:{"en-US":`"Bored?" Pan raised his eyebrows. "I could never get bored! I eat bamboo nearly all day long. Bamboo in the morning, bamboo at lunchtime, and bamboo in the afternoon too. Sometimes I forget to stop because I'm enjoying it so much."

"All day long?" Momo's eyes went round. "So your tummy is full of bamboo, like a bag full of vegetables!"`}},{id:`p04`,text:{"en-US":`Pan laughed so hard that his tummy wobbled. "Ha ha ha! Exactly! I eat a lot because bamboo doesn't fill me up very much. So I have to eat a looot to stay strong."

Momo sat down next to Pan. She watched Pan's hands holding a stick of bamboo.

"Pan, your hands are amazing. You can hold bamboo like I hold a spoon."`}},{id:`p05`,text:{"en-US":`"Ah, this is my secret," said Pan proudly. He showed her his hand. "Look, I have a special 'thumb' on my hand. It's not a real thumb, it's a little bone that helps me hold the bamboo tight. So the bamboo doesn't fall."

"That's clever!" said Momo. "Sometimes I even drop my biscuit."

Suddenly, there was a tiny sound from behind a bush. "Squeak, squeak."`}},{id:`p06`,text:{"en-US":`Momo was a little startled. "What was that sound, Pan?"

Pan smiled a big smile. "Oh, that's my baby! Her name is Pipi. Do you want to see?"

They peeked in quietly. In a warm nest was a very... very small baby panda!

"What?" Momo was confused. "You're so big, Pan. But your baby is so small, like a tiny doll!"`}},{id:`p07`,text:{"en-US":`"Yes," said Pan gently. "When a baby panda is born, it's very small. It's pink and it has no fur yet. Slowly, it grows big, and its fur turns black and white like mine."

"Hello, Pipi," whispered Momo softly. "You're so cute."

Pipi opened her eyes a little, then yawned. "Yaaawn." Then she went back to sleep.

Momo and Pan laughed quietly so they wouldn't wake Pipi.`}},{id:`p08`,text:{"en-US":`"Pan, why are pandas black and white? Why not purple or green?" asked Momo.

"Hee hee, if I were purple, I'd look like a giant grape," joked Pan. "This black and white fur helps me hide among the snow and the shadows of the trees. So I stay safe."

Momo nodded and nodded. She was so happy to learn so many things from Pan.`}},{id:`p09`,text:{"en-US":`Slowly, the sky in Momo's dream began to get dark. The stars came out one by one over the bamboo forest.

"Momo," said Pan in a soft voice, "it's night-time now. Pipi is asleep. I'm going to sleep too. You too, okay?"

"Yes, Pan," answered Momo with a yawn. "Yaaawn."

"Goodnight, Momo," said Pan, cuddling tiny Pipi.

"Goodnight, Pan. Goodnight, Pipi," whispered Momo.`}},{id:`p10`,text:{"en-US":`The rainbow balloon came back and slowly carried Momo home. The soft clouds took her back to her bed.

In her room, Momo smiled in her sleep. She dreamed about the green bamboo forest, the chubby, kind panda, and the little baby panda with her funny yawn.

The night breeze blew softly. Momo's blanket felt warm. And the night became calm, as warm as a hug.

Goodnight, sweetheart. Sweet dreams with Pan the panda.`}},{id:`p11`,text:{"en-US":`Today I Learned

1. Pandas eat bamboo nearly all day long. Because bamboo doesn't fill them up very much, pandas have to eat a very large amount to stay strong.

2. Pandas have a special "thumb". An extra little bone in their hand helps pandas hold bamboo tightly so it doesn't fall.

3. Baby pandas are born very small and pink. Slowly they grow bigger, and their fur turns black and white.`}}],activityIds:[`jungle_pan_q1`,`jungle_pan_q2`,`jungle_pan_q3`]},{id:`jungle_pano`,title:{"en-US":`Momo and Pano the Black Panther`},worldId:`jungle`,friendIds:[`pano`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-pano-the-black-panther.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One night, in her dream, Momo went for a walk in a quiet forest. The moonlight shone softly on the trees. Everything looked silvery blue.

Suddenly, from a branch above, a pair of softly shining eyes appeared. Then, slowly and without a sound, a big cat with shiny black fur came down from the tree.`}},{id:`p02`,text:{"en-US":`"Hello," it said in a soft, calm voice. "My name is Pano. I'm a black panther. Don't be scared. I am big, but tonight I only want to be friends."

Momo was a little startled, but Pano's gentle smile made her feel calm. "Hello, Pano! Your fur is so black, shiny like the night."`}},{id:`p03`,text:{"en-US":`"Thank you," said Pano. "But look carefully when the moon shines on me. There's a secret in my fur."

Momo squinted. When the moonlight touched Pano's fur... she could faintly see a pattern of round shapes, like spots!

"What? You've got spots!" cried Momo. "But before, your fur looked plain black."`}},{id:`p04`,text:{"en-US":`"Hee hee, that's my secret," said Pano. "I'm really a kind of leopard, but my fur is very dark. If you look quickly, I look black. But when there's light, my spots slowly appear. Cool, isn't it?"

"So cool!" said Momo. "Like secret clothes, where the pattern only shows up in the light!"`}},{id:`p05`,text:{"en-US":`Pano laughed softly. Then he walked around Momo. But... his footsteps made no sound at all. Silence. Momo couldn't hear anything.

"Pano, why don't your footsteps make any sound?" asked Momo, puzzled.

"Oh, that's because my paws are soft and padded," said Pano. "So I can walk slowly without a sound, like walking on cotton wool. Shh... shh... you can't hear it, can you?"`}},{id:`p06`,text:{"en-US":`Momo tried tiptoeing slowly like Pano, but the forest floor still went crunch, crackle. "Oh dear, I'm still noisy!" said Momo, laughing.

"That's all right," said Pano gently. "I have special feet. You have a lovely laugh. We're both special."

Then Pano leapt gracefully up onto a branch, and came down again smoothly.

"Wow, you're good at climbing!" said Momo.`}},{id:`p07`,text:{"en-US":`"Yes," said Pano proudly. "Black panthers love climbing trees. I can go up to high branches to rest, look out over the forest, or sleep comfortably up there. The tree is like my bunk bed."

"It must be lovely sleeping in a tree, looking at the stars," said Momo.

"It is," said Pano. "And my eyes can see well in the dark, so the night feels cosy to me."`}},{id:`p08`,text:{"en-US":`They sat together under the tree, looking at the softly shining moon. The forest felt calm and peaceful. The crickets sang softly, cree... cree... cree...

"Momo," said Pano quietly, "it's getting very late. The stars are high in the sky. I think it's time for us to rest."

"Yes, Pano," said Momo with a yawn. "Yaaawn. I'm sleepy too."`}},{id:`p09`,text:{"en-US":`"I'll climb up to my branch and sleep up there," said Pano gently. "And you, sleep soundly in your warm bed."

"Goodnight, Pano," whispered Momo. "Thank you for being my friend tonight. Black panthers are gentle and kind after all."

"You're welcome, Momo," said Pano, leaping softly onto the branch. "Goodnight. Sweet dreams."

Pano curled up comfortably on the branch, his tail dangling gently, his eyes slowly closing.`}},{id:`p10`,text:{"en-US":`Momo woke gently from her dream, then had a warm bath and put on her pyjamas. She climbed into her soft bed and pulled the blanket up to her chin.

She imagined Pano sleeping calmly on the branch, with his shiny black fur and his secret spots glowing faintly in the moonlight.

The night breeze blew softly. The room felt warm and cosy. Everything felt calm and peaceful.`}},{id:`p11`,text:{"en-US":`Slowly, Momo's eyes closed.

And Momo fell fast asleep, as calm as the forest in the moonlight.

Goodnight, sweetheart. Sweet dreams with Pano the black panther.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. A black panther is really a kind of leopard with very dark fur. When there is light, its spots can be faintly seen.

2. Black panthers walk without a sound because their paws are soft and padded, like walking on cotton wool.

3. Black panthers are good at climbing trees. They can go up to high branches to rest and sleep comfortably, and their eyes can see well at night.`}}],activityIds:[`jungle_pano_q1`,`jungle_pano_q2`,`jungle_pano_q3`]},{id:`treehouse_pelan`,title:{"en-US":`Momo and Pelan the Snail`},worldId:`treehouse`,friendIds:[`pelan`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-pelan-the-snail.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That afternoon, the rain had just stopped. The leaves were still wet and shiny. Momo went out into the garden in her yellow boots. Squelch, squish, squelch, squish, they went on the wet ground.

"Wow, it's so fresh after the rain!" said Momo, breathing in the air.

On a leaf, Momo saw a little animal moving very slowly. It was carrying a round house on its back.`}},{id:`p02`,text:{"en-US":`"Hello," said the little animal in a soft voice. "My name is Pelan. I'm a snail. Sorry, I'm saying hello slowly, because I can't do anything fast."

Momo smiled a big smile. "Hello, Pelan! Your name is so funny. Why are you carrying a house on your back? Is it heavy?"`}},{id:`p03`,text:{"en-US":`"It isn't heavy," said Pelan. "This is my shell. Wherever I go, my house comes too. So I never get lost, and I never need to look for a bed. Handy, isn't it?"

Momo giggled. "Lucky you! If I carried my house everywhere, my arms would ache."`}},{id:`p04`,text:{"en-US":`"Hee hee," Pelan laughed a little laugh. "When I'm tired, or there's a big rainstorm, I just go inside my shell. It's safe and warm in here."

Momo watched Pelan moving. Slowly... verrry slowly. Behind him he left a trail that sparkled like silver.

"Pelan, why is there a shiny line behind you?" asked Momo.`}},{id:`p05`,text:{"en-US":`"Oh, that's my slime," said Pelan. "I make slippery slime so I can glide slowly over leaves, stones, and even walls. Without this slime, I can't move. So it's like my magic shoes!"

"Sparkly magic shoes!" said Momo, amazed. "But you're so slow. If you had a race with a tortoise, who would win?"`}},{id:`p06`,text:{"en-US":`Pelan thought for a moment. "Hmm... maybe we'd both reach the finish line tomorrow morning. Together. Ha ha ha!"

Momo laughed and laughed, imagining a snail and a tortoise having a slow race and stopping for tea in the middle of the road.

Then Momo looked at Pelan's head. There were two little horns on top of it, waving about.`}},{id:`p07`,text:{"en-US":`"Pelan, what are those things on your head? They look like aerials," asked Momo.

"Those are my feelers, for feeling what's around me," said Pelan. "And do you know what? My eyes are at the ends of these long feelers! So if I want to look up, I just lift my feelers. Like this, look!"

Pelan lifted his feelers up high. "Hello, Momo, I can see you from up here!"`}},{id:`p08`,text:{"en-US":`Momo waved. "Hello, snail eyes!"

They chatted slowly in the wet garden. The birds began to go home to their nests. The sky turned a soft purple.

"Momo," said Pelan in a sleepy voice, "the sun is going to bed. I'm going into my shell to rest too. It's cool and comfy in here."

"Yes, Pelan," said Momo with a yawn. "Yaaawn. I'm sleepy too."`}},{id:`p09`,text:{"en-US":`"Goodnight, Momo," said Pelan, slowly going inside his shell. "See you tomorrow, nice and slowly."

"Goodnight, Pelan," whispered Momo. "Sweet dreams in your little house."

Momo went inside, had a warm bath, and put on her pyjamas. From her bedroom window, she could see the quiet garden. The last drops of water dripped slowly from the leaves. Drip... drip... drip...`}},{id:`p10`,text:{"en-US":`Momo climbed into her soft bed and pulled the blanket up to her chin. She imagined Pelan sleeping comfortably inside his round shell, warm and safe.

"Nice and slowly," whispered Momo to herself, smiling.

The night became quiet and peaceful. The breeze blew softly. And Momo fell fast asleep, as calm as a little snail inside its house.

Goodnight, sweetheart. Sweet dreams with Pelan the snail.`}},{id:`p11`,text:{"en-US":`Today I Learned

1. Snails carry their shells everywhere. The shell is like a house that is always stuck to the snail's back, where it can hide to stay safe and damp.

2. Snails leave a shiny trail of slime. The slippery slime helps them glide slowly over leaves, stones and even walls.

3. A snail's eyes are at the ends of its feelers. A snail can lift its long feelers to look around.`}}],activityIds:[`treehouse_pelan_q1`,`treehouse_pelan_q2`,`treehouse_pelan_q3`]},{id:`ocean_pino`,title:{"en-US":`Momo and Pino the Penguin`},worldId:`ocean`,friendIds:[`pino`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-pino-the-penguin.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That day was Momo's birthday. And her present wasn't a toy, it was something even more exciting: tickets to a big aquarium!

Momo went with Dad, Mom, and her cousin Kiko.

After walking through a glass tunnel full of fish, they came to a cold area. Behind the glass were white rocks, a blue pool, and a group of black and white birds waddling about.`}},{id:`p02`,text:{"en-US":`"Penguins!" cried Momo and Kiko together.

Kiko pressed his nose to the glass. "Momo, penguins aren't birds, are they? They can't fly."

Momo was puzzled. "That's true. Mom, are penguins birds or not?"

Mom smiled. "Ask the keeper."

Kak Dita, the aquarium keeper, heard them and came over. "Penguins are birds. They have feathers, they lay eggs, and they have beaks. They just can't fly in the air."`}},{id:`p03`,text:{"en-US":`"But we can fly somewhere else," said one of the penguins, coming up to the glass.

Momo jumped. "You can talk!"

"My name is Pino," he said, wiggling his wings. "Watch this."

Pino jumped into the pool. Splash!

And Momo's mouth dropped open. In the water, Pino moved so fast and so smoothly, flapping his wings exactly like a bird flying. He spun, he glided, and he came up again.`}},{id:`p04`,text:{"en-US":`"Dad! He's flying in the water!" cried Momo.

"That's right," said Kak Dita. "Penguins' wings have changed shape to become like flippers. So they really do fly, but they fly in the water, not in the air."

After that, they went into a little cinema room. On the big screen was a film about emperor penguins, who live in the coldest place in the world.`}},{id:`p05`,text:{"en-US":`On the screen, hundreds of penguins were standing very close together, squashed in tight, in the snowy wind.

Momo watched, worried. "Kak, are they fighting for a place? Poor ones on the outside. They must be so cold."

"Watch carefully," said Kak Dita.`}},{id:`p06`,text:{"en-US":`Momo watched. The penguins that had been on the outside slowly walked into the middle, and the ones that had been in the middle moved to the outside.

"Oh! They're taking turns!" said Momo.

"That's right," said Kak Dita. "They squash together to keep each other warm, and they take turns. Nobody is always in the middle, and nobody is always on the outside. Everybody gets a warm turn."`}},{id:`p07`,text:{"en-US":`"Wow," said Kiko. "They're a great team."

Then the film carried on. One penguin was standing very still, not walking about. Its tummy was puffed out, and its feet looked like they were holding something.

Momo frowned. "Kak, what's wrong with that one? Has it got a tummy ache?"

"Look," said Kak Dita, pointing at the screen.`}},{id:`p08`,text:{"en-US":`The camera moved closer. And on top of the penguin's two feet, hidden under a warm fold of tummy skin, was an egg.

"An egg!" cried Momo. "It's keeping its egg on its feet!"`}},{id:`p09`,text:{"en-US":`"Yes," said Kak Dita. "Because if the egg were put on the ice, it could freeze. So the egg is kept on the feet, under the warm tummy. Standing like that, for days and days, hardly moving."

Momo looked at the screen in amazement. "The mommy penguin is amazing."`}},{id:`p10`,text:{"en-US":`Kak Dita smiled. "Now, here's the interesting part. The one looking after that egg isn't the mommy penguin. It's the daddy penguin."

Momo and Kiko looked at each other.

"The daddy penguin?" asked Momo.`}},{id:`p11`,text:{"en-US":`"That's right," said Kak Dita. "With emperor penguins, the dad looks after the egg on his feet, while the mom goes far away to find food. After a while, the mom comes back with food for their baby."

Momo was quiet for a moment. Then she turned to her dad.

Without saying anything, Momo hugged Dad's legs tight.

Dad laughed and stroked Momo's head. "What's that for, sweetheart?"`}},{id:`p12`,text:{"en-US":`"Nothing," said Momo, with a big smile.

Before they went home, they went back to the penguin window for a moment. Momo waved.

"Bye, Pino!"

Pino waved his wing, then lay down on his tummy and slid across the wet floor. Whoooosh! Like a slide.

Momo and Kiko laughed until they couldn't stop.`}},{id:`p13`,text:{"en-US":`"He didn't fall over," said Kak Dita quickly, before Momo could ask. "When they want to go fast, penguins slide on their tummies. It uses less energy than walking."

That night at home, Momo was sleepy. But before going to bed, she stood in front of Dad.

"Dad, I want to stand on your feet."

Dad laughed. "All right."`}},{id:`p14`,text:{"en-US":`Momo stood on top of Dad's feet and hugged his legs tight. Then Dad walked slowly to her bedroom, step by step, carrying Momo on his feet.

"I'm a penguin egg," said Momo, giggling.

"Then I have to be very careful," said Dad.

In her room, Dad gently put Momo down on the bed and tucked her in.`}},{id:`p15`,text:{"en-US":`Momo closed her eyes, smiling, imagining a daddy penguin standing tall in the cold wind, keeping his egg on his feet, patient and warm.

And Momo fell fast asleep on the night of her birthday.`}},{id:`p16`,text:{"en-US":`Today I Learned

1. Penguins are birds that can't fly in the air, but they "fly" in the water. Their wings are shaped like flippers for swimming fast.

2. Penguins squash together to keep each other warm, and they take turns, so everyone gets a turn in the warm middle.

3. Emperor penguin dads keep the egg on their feet, under a warm fold of tummy skin, so the egg doesn't freeze on the ice.`}}],activityIds:[`ocean_pino_q1`,`ocean_pino_q2`,`ocean_pino_q3`]},{id:`treehouse_rako`,title:{"en-US":`Momo and Rako the Raccoon`},worldId:`treehouse`,friendIds:[`rako`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-rako-the-raccoon.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That afternoon, the sun was slowly going down. The sky turned a soft orange. Momo sat on the porch of her house, looking out at the garden.

Suddenly, she saw something moving near a tree. It was a small grey furry animal, with a tail striped like rings, and a black pattern around its eyes, as if it were wearing a mask.`}},{id:`p02`,text:{"en-US":`"Hello," said the little animal, waving its tiny hand. "My name is Rako. I'm a raccoon. Ooh, is my mask on straight? Hee hee."

Momo laughed. "Hello, Rako! You look like you're wearing a black mask over your eyes. Are you going to a fancy-dress party?"`}},{id:`p03`,text:{"en-US":`"Hee hee, it isn't a real mask," said Rako. "It's a pattern of black fur around my eyes. All raccoons have it. They say it helps me see more clearly, especially at night. So I'm always ready, even when I'm not invited to a party!"

Momo giggled as Rako struck a pose.`}},{id:`p04`,text:{"en-US":`Then Rako came closer to a bowl of grapes that Momo had brought out. But before eating, Rako did something strange. He dipped a grape into a bowl of water and rubbed it with both of his tiny hands.

"Rako, why are you washing the grapes first?" asked Momo, puzzled.`}},{id:`p05`,text:{"en-US":`"Oh, it's something we raccoons do," said Rako. "We like to feel our food in the water with our hands. Our hands are very sensitive, so we can feel our food really well. Besides, clean grapes taste better!"

"Your hands are so clever," said Momo, amazed. "Like the hands of a tiny person!"`}},{id:`p06`,text:{"en-US":`"Yes," said Rako proudly, wiggling his fingers. "My hands can open lids, turn knobs, and even open food boxes. Sometimes Mom says I'm too good at opening cupboards. Hee hee."

Momo laughed and laughed, imagining Rako peeking inside the kitchen cupboard.

They chatted, sitting on the porch. The sky grew darker, and the stars began to twinkle one by one.`}},{id:`p07`,text:{"en-US":`"Rako," asked Momo with a yawn, "aren't you sleepy? It's night-time now, you know."

"It's the other way round, Momo," said Rako with a smile. "I'm a night animal. Raccoons sleep in the daytime and wake up at night. So when you start getting sleepy, I'm only just starting to play and look for food in the garden."`}},{id:`p08`,text:{"en-US":`"Wow, you're the opposite of me!" said Momo. "I sleep at night, and you wake up at night."

"That's right," said Rako gently. "But don't worry. I'll play quietly so I don't disturb your sleep. I'll explore the garden, smell the flowers, and count the stars."

Momo smiled when she heard that. It felt nice to imagine a little friend looking after the garden while she slept.`}},{id:`p09`,text:{"en-US":`"Now, Momo," said Rako in a soft voice, "it's time for you to go inside and sleep. It's late, and your eyes are getting heavy."

"Yes, Rako," said Momo. "Yaaawn. Thank you for keeping me company this afternoon. You're so funny."

"You're welcome, my little friend," said Rako. "Sleep tight. Tomorrow morning, if you see little footprints in the garden, that means I was out playing all night."`}},{id:`p10`,text:{"en-US":`Momo giggled. "I'll look for your footprints tomorrow morning!"

Momo went inside, had a warm bath, and put on her pyjamas. From her bedroom window, she could see Rako walking slowly through the garden, sniffing the flowers and looking up at the sky now and then.`}},{id:`p11`,text:{"en-US":`Momo climbed into her soft bed and pulled the blanket up to her chin. She imagined little Rako quietly exploring the garden under the moonlight.

The night breeze blew softly. The leaves swayed gently. And far away in the garden, Rako was quietly counting the stars, "one... two... three..."

Slowly, Momo's eyes closed. The night became quiet and peaceful.`}},{id:`p12`,text:{"en-US":`And Momo fell fast asleep, with a little masked friend looking after the garden all night long.

Goodnight, sweetheart. Sweet dreams with Rako the raccoon.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. Raccoons have a pattern of black fur around their eyes, like a mask. This pattern helps raccoons see more clearly, especially at night.

2. Raccoons like to feel their food in the water with their hands. Raccoons' hands are very sensitive and clever, and can open lids and hold things well.

3. Raccoons are night animals. Raccoons sleep in the daytime and wake up at night to play and look for food.`}}],activityIds:[`treehouse_rako_q1`,`treehouse_rako_q2`,`treehouse_rako_q3`]},{id:`jungle_rimau`,title:{"en-US":`Momo and Rimau the Tiger`},worldId:`jungle`,friendIds:[`rimau`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-rimau-the-tiger.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One day, in a dream, Momo went for a walk in a thick, green forest. It was a forest on the island of Sumatra, in the country of Indonesia. The trees were tall, and the air felt fresh and cool.

As Momo walked among the tall grass, she saw something beautiful: a big cat with orange fur and lovely black stripes. Its eyes were soft and calm.`}},{id:`p02`,text:{"en-US":`The big cat turned and gave her a friendly smile. "Hello," it said in a gentle voice. "My name is Rimau. I'm a tiger. Don't be scared. I'm big, but today I just want to make friends."

Momo was a little amazed, but Rimau's smile made her feel calm. "Hello, Rimau! Your stripes are so pretty, like a painting!"`}},{id:`p03`,text:{"en-US":`"Thank you," said Rimau, moving gracefully. "And do you know what? The stripes on my body are special. No two tigers have exactly the same stripes. My stripes belong only to me, and other tigers' stripes are different. Like a special name tag!"

"Wow, so your stripes are like your very own name!" said Momo, amazed. "What are the stripes for?"`}},{id:`p04`,text:{"en-US":`"These stripes help me hide among the tall grass and the shadows of the trees," said Rimau. "When I keep still in the grass, my stripes blend in with the shadows, so I'm hard to see. Handy, isn't it?"

"It's like you're wearing camouflage clothes!" said Momo.

Then Rimau stood up tall, and Momo could see how big the tiger was.

"Rimau, you're so big!" said Momo.`}},{id:`p05`,text:{"en-US":`"Yes," said Rimau proudly. "Tigers are the biggest cats in the whole world. I'm much bigger than a pet cat. But we're both in the cat family, you know. And I'm a Sumatran tiger, which only lives in Indonesia, and nowhere else!"

"Wow!" Momo's eyes went round. "So you're a special Indonesian animal too, just like the Komodo dragon!"`}},{id:`p06`,text:{"en-US":`"That's exactly right," said Rimau with a smile. "I'm proud to live in Indonesia's forests."

Then they walked together until they came to the edge of a clear river. Suddenly, Rimau jumped into the water! Splash! He swam along happily, then turned round and round in the water.

"What?!" Momo was surprised. "You like water? I thought cats didn't like getting wet!"`}},{id:`p07`,text:{"en-US":`"Hee hee, pet cats don't usually like water," said Rimau, swimming. "But I'm different. Tigers love swimming! The cool river water makes me feel fresh, especially when it's hot. I'm a good swimmer, you know. Look, I swim like this!"

Rimau swam in style, then spurted a little water from his mouth. Sploosh!

Momo laughed and laughed. "A tiger that loves swimming! That's so funny!"`}},{id:`p08`,text:{"en-US":`"Want a little splash?" asked Rimau cheekily, and splashed gently towards Momo.

Momo giggled. They played gently in the water at the edge of the river, laughing together.

When they had played enough, they sat down to rest on the riverbank. Rimau's wet fur shone in the sunlight. Evening began to come, and the sky turned golden orange.`}},{id:`p09`,text:{"en-US":`"Momo," said Rimau in a soft voice, "it's getting late. I've had lots of swimming and playing today. Now I want to rest, and it's time for you to sleep too."

"Yes, Rimau," said Momo with a yawn. "Yaaawn. Thank you. It turns out tigers are friendly and like to play."

"You're welcome, Momo," said Rimau gently. "I'm happy you're proud of Indonesia's animals. Goodnight."

"Goodnight, Rimau," whispered Momo.`}},{id:`p10`,text:{"en-US":`Rimau lay down in the soft grass, his stripes blending in with the evening shadows, and slowly closed his eyes.

Momo woke gently from her dream, had a warm bath, and put on her pyjamas. She climbed into her soft bed and pulled the blanket up to her chin.`}},{id:`p11`,text:{"en-US":`She imagined Rimau lying peacefully in the Sumatran forest, under a sky full of stars, with the quiet sound of the river far away.

The night breeze blew softly. The room felt warm and peaceful.

Slowly, Momo's eyes closed. She felt proud to have such a special tiger in her own country.

And Momo fell fast asleep, with a smile on her face.

Goodnight, sweetheart. Sweet dreams with Rimau the tiger.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Tigers are the biggest cats in the world. Sumatran tigers only live in Indonesia, which makes them very special animals that we need to look after.

2. Every tiger has different stripes, like a special name tag. The stripes also help tigers hide among the grass and the shadows.

3. Tigers like swimming and are good in the water. Unlike most cats, tigers enjoy soaking in rivers to cool down, especially when it's hot.`}}],activityIds:[`jungle_rimau_q1`,`jungle_rimau_q2`,`jungle_rimau_q3`]},{id:`jungle_rusi`,title:{"en-US":`Momo and Rusi the Deer`},worldId:`jungle`,friendIds:[`rusi`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-rusi-the-deer.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One cool morning, in a dream, Momo went for a walk in a quiet forest. Sunlight shone through the leaves, making little spots of light on the ground.

From behind the trees came an animal with long legs, soft brown fur, big gentle eyes, and a pair of antlers on its head that branched out like the twigs of a tree.`}},{id:`p02`,text:{"en-US":`"Hello," it said in a gentle voice. "My name is Rusi. I'm a deer. Welcome to my forest."

Momo smiled. "Hello, Rusi! Your antlers are so unusual, all branchy like twigs!"

"Thank you," said Rusi, moving his head proudly. "But do you know what? My antlers can come off."

"Come off?" Momo was surprised. "Oh no, does it hurt?"`}},{id:`p03`,text:{"en-US":`"It doesn't hurt at all," said Rusi calmly. "Every year, my antlers fall off by themselves. Then slowly new ones grow, and they're usually bigger and even more beautiful. So every year I get a new 'hat'!"

Momo giggled. "How lovely, getting a new hat every year without having to buy one!"`}},{id:`p04`,text:{"en-US":`Rusi laughed softly. "That's right. But when my antlers are growing, I have to be careful when I go through the bushes. Sometimes my antlers get caught on the twigs. Oh dear, how embarrassing if my friends see!"

Momo laughed so hard, imagining Rusi walking along with twigs stuck to his antlers.`}},{id:`p05`,text:{"en-US":`Then suddenly there was the sound of a twig snapping far away. Crack! Rusi stopped at once, his ears turned towards the sound, and his body went very still.

"Rusi, why have you gone so still?" whispered Momo.`}},{id:`p06`,text:{"en-US":`Rusi waited a moment, then relaxed again. "Oh, it's only a bird. We're safe. Sorry, I'm always on the lookout. A deer's ears can turn in every direction to hear sounds from anywhere. And my eyes are on the sides of my head, so I can see in front and to the side at the same time without turning round."`}},{id:`p07`,text:{"en-US":`"Wow, you can see to the side without turning your head?" Momo was amazed. She tried looking sideways. "I have to turn my head first!"

"Hee hee, that's because your eyes are at the front," said Rusi. "Every animal has the shape that suits it best."

Then Rusi ran for a moment between the trees, leaping lightly over a fallen log. Hop! It was a very graceful, smooth jump.`}},{id:`p08`,text:{"en-US":`"Wow, you jump so high!" cried Momo.

"Deer have long, strong legs," said Rusi, coming back. "We can run fast and jump high to get over little streams or tree trunks. That's how we keep ourselves safe."

Momo clapped her hands. "You're like a forest dancer!"`}},{id:`p09`,text:{"en-US":`They walked together through the forest. Rusi showed her his favourite places: a little meadow where he ate young leaves, and a clear stream where he drank.

"Rusi, what do you eat?" asked Momo.

"I eat leaves, grass, and young shoots," said Rusi. "Everything green and fresh. Yum, yum."

Then from behind a bush came a little fawn with white spots on its back, walking shyly behind Rusi.`}},{id:`p10`,text:{"en-US":`"Momo, meet my baby. This is Little Deer," said Rusi gently.

"Hello," whispered the fawn shyly, then hid behind its parent's legs.

"Hello, little one!" said Momo gently. "Your white spots are so cute."

"Those spots help it hide among the spots of sunlight on the forest floor," said Rusi. "So it's safe when it's resting."`}},{id:`p11`,text:{"en-US":`Evening came. The sky turned a soft orange, and the sunlight shone warmly through the trees.

"Momo," said Rusi quietly, "it's getting late. The little fawn is sleepy, and we're going to rest somewhere shady and safe."

The little fawn was already curled up in the grass, its eyes half closed.

"Yes, Rusi," said Momo with a yawn. "Yaaawn. I'm sleepy too."`}},{id:`p12`,text:{"en-US":`"Goodnight, Momo," said Rusi, gently bowing his head. "Thank you for visiting our forest."

"Goodnight, Rusi. Goodnight, little fawn," whispered Momo.

Momo woke gently from her dream, had a warm bath, and put on her pyjamas. She climbed into her soft bed and pulled the blanket up to her chin.

She imagined Rusi and his baby curled up warmly in the forest, sleeping peacefully in the soft grass.`}},{id:`p13`,text:{"en-US":`The night breeze blew coolly. The room felt warm and peaceful.

Slowly, Momo's eyes closed. The forest in her mind became quiet and still.

And Momo fell fast asleep, as calm as the forest at night.

Goodnight, sweetheart. Sweet dreams with Rusi the deer.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Deer antlers can fall off and grow back. Every year the old antlers fall off, and new ones grow that are usually bigger.

2. A deer's ears can turn in every direction, and its eyes are on the sides of its head. This lets a deer hear and see all around it without turning its head.

3. Baby deer have white spots on their backs. The spots help them hide among the spots of sunlight on the forest floor so they stay safe.`}}],activityIds:[`jungle_rusi_q1`,`jungle_rusi_q2`,`jungle_rusi_q3`]},{id:`desert_singgo`,title:{"en-US":`Momo and Singgo the Lion`},worldId:`desert`,friendIds:[`singgo`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-singgo-the-lion.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That night, Momo hugged her warm blanket. Slowly her eyes closed, and she drifted into an exciting dream.

In her dream, Momo was on a wide, golden grassland. The grass was tall and swayed gently in the wind. The afternoon sun was shining warmly.

Suddenly, from behind the grass, a big head appeared, with thick fur all around it, as if it were wearing a big puffy fur hat.`}},{id:`p02`,text:{"en-US":`"Hello," said a big but friendly voice. "My name is Singgo. I'm a lion. Don't be scared. I've only just woken up, so I'm still sleepy and not fierce at all."

Momo giggled. "Hello, Singgo! Your hair is so funny, all puffy around your head!"`}},{id:`p03`,text:{"en-US":`"Hee hee, this is called a mane," said Singgo proudly, shaking his head. "Only daddy lions have a mane like this. Mommy lions don't. My mane makes me look grand, even though sometimes it gets in my mouth when I'm eating. Bleurgh!"

Momo laughed and laughed, imagining Singgo chewing his own mane.

"Singgo, have you only just woken up? But it's the afternoon," asked Momo, puzzled.`}},{id:`p04`,text:{"en-US":`"Oh, that's our secret," said Singgo. "Lions love sleeping. We sleep almost all day, you know! Up to twenty hours. We lie under a shady tree, and then... snore... snore..." Singgo pretended to snore.

"Twenty hours?!" Momo's eyes went round. "Then you're the world sleeping champion, Singgo!"

"Ha ha ha, maybe I am," said Singgo. "Sleeping is lovely. Especially after playing with my family."`}},{id:`p05`,text:{"en-US":`Then from behind the grass came some other lions. There was a graceful lioness, and some adorable little lion cubs.

"Momo, meet my family," said Singgo. "We live together in one big group. A group of lions is called a 'pride'. We're always together, we eat together, and we sleep together."`}},{id:`p06`,text:{"en-US":`The little lion cubs ran about happily. One of them tumbled over, then got up again with a tiny mew. "Mew!"

Momo laughed. "So cute! The lion cubs still have little voices."

"Yes," said Singgo gently. "They can't roar loudly like me yet. Do you want to hear my roar? But just a quiet one, because it's nearly night-time."

Singgo took a breath, then gave a quiet roar. "Rooaarr..."`}},{id:`p07`,text:{"en-US":`"Wow, that's loud even when it's quiet!" said Momo.

"That's nothing," said Singgo. "When I roar for real, my voice can be heard a looong way away. That's how I talk to my family on the other side of the grassland. Like a telephone, but using my own voice!"

Momo clapped her hands. "Amazing! When I want to call Dad, I have to walk to his room first."`}},{id:`p08`,text:{"en-US":`They sat together on the warm grass. The sun slowly went down, and the sky turned golden orange, as bright as Singgo's mane.

"Momo," said Singgo in a soft voice, "look, the sun is going to bed. The lion cubs are getting sleepy too. Soon we'll all sleep close together, keeping each other warm."`}},{id:`p09`,text:{"en-US":`The little lion cubs were already curled up beside their mother, with their eyes closed. The grassland became calm and quiet.

"Yes, Singgo," said Momo with a yawn. "Yaaawn. I'm sleepy too."

"Goodnight, Momo," said Singgo gently, and he lay down and closed his eyes. "See you in the next dream."

"Goodnight, Singgo," whispered Momo. "Goodnight, lion cubs."`}},{id:`p10`,text:{"en-US":`The stars began to twinkle in the sky over the grassland. The night breeze blew softly through the gently swaying grass. The whole pride of lions slept close together, calm and warm.

Slowly, Momo's dream became cosier and cosier. The golden grassland was quiet and peaceful, with only the sound of the wind and the lions' soft snoring.

And Momo fell fast asleep, as warm as a pride of lions under the stars.

Goodnight, sweetheart. Sweet dreams with Singgo the lion.`}},{id:`p11`,text:{"en-US":`Today I Learned

1. Lions sleep almost all day. Lions can sleep for up to about twenty hours a day, usually resting somewhere shady.

2. Only male lions have a mane. A mane is the thick fur around a male lion's head. Female lions don't have one.

3. Lions live in groups called "prides". They live together as a big family, and a lion's roar can be heard from very far away to call its family.`}}],activityIds:[`desert_singgo_q1`,`desert_singgo_q2`,`desert_singgo_q3`]},{id:`ocean_hiyu`,title:{"en-US":`Momo and the Whale Shark Family`},worldId:`ocean`,friendIds:[`hiyu`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-the-whale-shark-family.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One day, Momo went to the beach with Dad. The sea was blue and calm. Momo wore her yellow armbands and her funny swimming goggles.

"Today I'm going to swim slowly in the shallow water," said Momo happily.

When she peeked into the clear water, Momo saw a very... very... VERY big fish! It was bluish-grey with white spots on its back, like a night sky full of stars.`}},{id:`p02`,text:{"en-US":`"Hello," said the big fish in a soft, friendly voice. "My name is Hiyu. I'm a whale shark. Don't be scared. I'm big, but my heart is gentle."

Momo was a little startled, then she smiled. "Hello, Hiyu! You're a shark? But I thought sharks were... um... fierce?"`}},{id:`p03`,text:{"en-US":`Hiyu laughed softly, until the water around him bubbled. "Hee hee, not all sharks are fierce. I'm a whale shark, the biggest shark in the world. But I only eat creatures that are very, very tiny. Look, here comes my favourite food."

Hiyu opened his wide mouth and sieved the water. In the water were tiny creatures floating about like sparkly dust.`}},{id:`p04`,text:{"en-US":`"That's called plankton," said Hiyu. "It's so small you can hardly see it. I sieve the seawater to eat it. So don't worry, I won't bite you. I don't even like eating big fish!"

"What a relief!" said Momo, laughing. "So you're a polite shark. You eat slowly and neatly."

"That's right!" said Hiyu proudly. "Although sometimes the plankton gets stuck in my teeth. Hee hee."`}},{id:`p05`,text:{"en-US":`Then two smaller whale sharks came along, swimming slowly beside Hiyu.

"Momo, meet my family," said Hiyu. "This is my little sister, Hia. And this is our little one, Hiyo."

"Hello, Momo!" said Hia and Hiyo together.

"Hello, everyone!" Momo waved. "That little shark is so cute."`}},{id:`p06`,text:{"en-US":`"A baby shark is called a 'pup', you know," said Hiyu. "Even though it isn't a puppy, hee hee. Hiyo is still small, so he swims close to us."

Hiyo swam round and round happily. "Look, Momo, I can spin! Whoooosh!"

Momo clapped. "Brilliant, Hiyo!"

"Hiyu," asked Momo, "you live in the water. How do you breathe?"`}},{id:`p07`,text:{"en-US":`"Good question," said Hiyu. "I'm a fish, so I breathe with gills, not lungs like you. Water goes in through my mouth, and then my gills take the air I need out of the water. So I can keep breathing all the time I'm swimming."

"Wow, that's clever!" said Momo. "When I'm in the water, I have to hold my breath. Hup!"`}},{id:`p08`,text:{"en-US":`The whale shark family laughed softly as Momo puffed out her cheeks.

They swam slowly together in the warm water. Little colourful fish danced all around them. The afternoon sun made the water sparkle like melted gold.

"Momo," said Hiyu gently, "the sun is nearly setting. Soon the sea will be dark and calm. It's time for you to go home and for us to rest."`}},{id:`p09`,text:{"en-US":`"Yes, Hiyu," said Momo with a yawn. "Yaaawn. Thank you for being my friend. Whale sharks are really kind."

"You're welcome, Momo," said Hiyu. "We're happy to be your friends too."

"Goodnight, Momo!" said Hia and Hiyo, waving their fins.

"Goodnight, everyone," whispered Momo.`}},{id:`p10`,text:{"en-US":`The whale shark family swam slowly out to deeper water, calmly side by side. Little Hiyo swam in the middle, with his big, gentle dad and aunt beside him.

Momo went back to the beach, then went home with Dad. At home, she had a warm bath and put on her pyjamas. Through the window, she could hear the soft sound of the waves. Shhh... shhh...`}},{id:`p11`,text:{"en-US":`Momo closed her eyes. She imagined the big, kind whale shark family, swimming slowly in the calm sea under the stars.

The night became quiet and peaceful. And Momo fell fast asleep, with a smile on her face.

Goodnight, sweetheart. Sweet dreams with the whale shark family.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. The whale shark is the biggest shark in the world, but it is very gentle. It only eats plankton, which are very tiny sea creatures, by sieving the seawater.

2. Sharks breathe with gills, not lungs. Water goes in through the mouth, and the gills take what they need to breathe out of the water, so sharks can breathe under the sea.

3. A baby shark is called a "pup". Little shark pups swim close to their family to stay safe.`}}],activityIds:[`ocean_hiyu_q1`,`ocean_hiyu_q2`,`ocean_hiyu_q3`]},{id:`treehouse_tiku`,title:{"en-US":`Momo and Tiku the Little Mouse`},worldId:`treehouse`,friendIds:[`tiku`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-tiku-the-little-mouse.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That night Momo was staying at Grandpa's house. When everything was quiet, Momo heard a strange noise from the kitchen.

Scritch... scritch... scritch...

Momo peeked out from under her blanket. "Grandpa! Grandpa! There's a noise in the kitchen!"

Grandpa got up and picked up a torch. "Let's go and see. But walk slowly, all right? Don't make a noise."

They tiptoed to the kitchen. Grandpa switched on the torch slowly.`}},{id:`p02`,text:{"en-US":`And up on the shelf, near a box of biscuits, was a little grey mouse with round ears and a long tail. It was sitting up, and its two tiny hands were moving quickly in front of its face.

Momo straight away felt sorry for it. "Grandpa, the mouse is shivering! It must be cold or scared. Poor thing!"`}},{id:`p03`,text:{"en-US":`The little mouse stopped and turned its head. "Hee hee, I'm not shivering."

"You can talk!" Momo was surprised.

"My name is Tiku," it said, waving its tiny hand. "I was just washing my face. We mice are very clean, you know. We often clean our bodies and faces with our hands, like this. Rub, rub, rub!"`}},{id:`p04`,text:{"en-US":`Momo laughed. "I thought you were shivering with fright! But you were washing your face, like I do before bed."

Then Momo noticed Tiku's long whiskers, which kept twitching.

"Tiku, your whiskers are nice. But why do they keep moving? Are they just for decoration?"

"They're not decoration," said Tiku proudly. "My whiskers are a measuring tool!"

"A measuring tool?" Momo was puzzled.`}},{id:`p05`,text:{"en-US":`"Yes. When I want to go through a little hole, I put my whiskers in first," said Tiku. "If my whiskers fit, my body will fit too. If my whiskers don't fit, I don't go through. So I never get stuck!"

"Wow, that's so clever!" said Momo, amazed. "Your whiskers are like a tape measure!"

Grandpa smiled. "Watch, Momo."`}},{id:`p06`,text:{"en-US":`Tiku jumped down and walked over to a little gap under the cupboard. He put his whiskers in first, and then... swish! His body slipped in smoothly and came out again on the other side.

Momo clapped quietly. "Amazing!"

Then the noise came again. Scritch... scritch... scritch...

Momo turned and saw Tiku nibbling the corner of a wooden box.`}},{id:`p07`,text:{"en-US":`"Tiku!" said Momo. "Please don't bite Grandpa's box. You'll break it. Are you cross?"

"Oh dear, sorry, sorry," said Tiku, covering his mouth. "I'm not cross. But I really do have to nibble things."

"Why do you have to?" asked Momo.`}},{id:`p08`,text:{"en-US":`"Because my front teeth keep growing and never stop," said Tiku. "If I don't nibble a lot, my teeth will get too long and it will be hard for me to eat. So nibbling is like cutting my nails."

"Teeth that keep growing," said Momo. "Just like Keli the rabbit!"`}},{id:`p09`,text:{"en-US":`Grandpa crouched down beside Momo. "Now, Momo, here's a question from Grandpa. If Tiku stays in the kitchen, what will happen?"

Momo thought. "Hmm... our food could get eaten, and Grandpa's boxes could get broken."

"That's right," said Grandpa. "But Tiku isn't a bad animal. He's just looking for food. So we won't hurt him. We just need to show him that this isn't his place."`}},{id:`p10`,text:{"en-US":`"Actually, I like the garden better," said Tiku quietly. "There are seeds and grass there. But I smelled the biscuits, so I couldn't help coming in."

Grandpa took out some jars. "In that case, let's put all the food in jars with tight lids. If there's no smell of food, Tiku won't be tempted to come in again."`}},{id:`p11`,text:{"en-US":`Momo helped Grandpa put the biscuits, sugar, and rice into the jars. Click, click, click! Everything was shut tight.

"There, now the kitchen is tidy," said Grandpa, pleased.

Then Momo took a handful of sunflower seeds from Grandpa's drawer. She put them down near the garden door.

"These are for you, Tiku," said Momo. "Not in the kitchen, but in the garden. This is your share."`}},{id:`p12`,text:{"en-US":`Tiku's eyes sparkled. "Thank you, Momo! You're so kind."

Tiku took a seed and walked slowly towards the garden. Before he disappeared into the grass, he turned and waved his tiny hand.

"Bye, Momo! If you go into the garden tomorrow morning, maybe we'll meet again."

Grandpa switched off the torch. The kitchen became dark and quiet.

"Time for bed, my grandchild," said Grandpa, holding Momo's hand.`}},{id:`p13`,text:{"en-US":`Momo walked back to her room, smiling. She lay down and pulled up her blanket.

"Grandpa," she whispered with a yawn, "tomorrow morning I want to look in the garden."

"Yes," said Grandpa. "Go to sleep first."

Outside the window, the night breeze blew gently, and in the dark garden, a little mouse was happily enjoying its sunflower seeds.`}},{id:`p14`,text:{"en-US":`Today I Learned

1. Mice like to keep clean. Mice often wash their faces and bodies using their two tiny hands.

2. A mouse's whiskers work like a measuring tool. Before going into a little hole, a mouse checks with its whiskers to find out whether its body will fit.

3. A mouse's front teeth never stop growing, so mice have to nibble things often so their teeth don't get too long. Keeping food in closed containers stops mice from being tempted to come into the house.`}}],activityIds:[`treehouse_tiku_q1`,`treehouse_tiku_q2`,`treehouse_tiku_q3`]},{id:`ocean_tutu`,title:{"en-US":`Momo and Tutu the Sea Turtle`},worldId:`ocean`,friendIds:[`tutu`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-tutu-the-sea-turtle.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`In a little house near the beach lived a girl called Momo. Momo was four years old. She loved asking questions. "Why is the sky blue? Why is sand soft? Why do the waves like chasing each other?"

One afternoon, Momo went for a walk on the beach with Dad. Suddenly, she saw something big and round near a rock. Slowly, Momo went closer.`}},{id:`p02`,text:{"en-US":`"Hello," said a small voice. "My name is Tutu. I'm a sea turtle."

Momo was surprised, then smiled a big smile. "Wow, a sea turtle that can talk! Hello, Tutu. I'm Momo!"

"Would you like to come and see the sea with me?" asked Tutu. "Don't worry, we'll only swim where it's shallow and safe. Your dad can wait and wave."`}},{id:`p03`,text:{"en-US":`Momo put on her yellow armbands, then swam slowly beside Tutu. The sea water was warm and clear. Little colourful fish swam past, like sweets that could move.

"Tutu, you live in the sea. So you breathe under the water like a fish, don't you?" asked Momo.`}},{id:`p04`,text:{"en-US":`Tutu gave a little laugh. "No, Momo. I breathe with lungs, just like you! So I have to come up to the top of the water to breathe in air. Look, like this..."

Tutu lifted his head above the water. "Haaah... lovely and fresh!"

Momo lifted her head too. "Haaah... lovely and fresh!" They both laughed.

Then a see-through jellyfish came wobbling past.`}},{id:`p05`,text:{"en-US":`"Hee hee hee," Momo giggled. "It looks like a jelly that's dancing!"

"Shhh," whispered Tutu. "Don't say that. It'll want to be invited to a birthday party."

Momo laughed so much that little bubbles came out of her nose. Blub, blub, blub!

They swam slowly past seaweed that waved and waved, as if it were saying, "Hello, Momo! Hello, Tutu!"

"Tutu, where is your home?" asked Momo.`}},{id:`p06`,text:{"en-US":`"The sea is my home," answered Tutu. "But do you know what? I was born on this very beach. My mother dug a hole in the sand and put her eggs in it. I hatched from an egg in the warm sand, then crawled with tiny steps down to the sea."

"Wow!" Momo's eyes went round. "So baby sea turtles are born in the sand, not in the water?"`}},{id:`p07`,text:{"en-US":`"That's exactly right," said Tutu proudly. "And here's another amazing thing. When I'm grown up, I'll swim a looong way away. But one day, I'll come back to this beach again. Sea turtles always remember the beach where they were born."

"You're so clever, Tutu. Sometimes I can't even remember where I put my shoes," said Momo.`}},{id:`p08`,text:{"en-US":`Tutu laughed. "If I find your shoes in the sea, I'll bring them home."

The sun began to go down. The sky turned orange and pink, like strawberry ice cream. Tutu took Momo back to the edge of the beach, where Dad was waiting with a smile.

"Thank you, Tutu. Today was so much fun," said Momo.`}},{id:`p09`,text:{"en-US":`"You're welcome, Momo. Now it's time for you to go home and sleep. I'm going to rest too. Sea turtles sleep as well, you know. We sleep while we float gently in calm water."

"Goodnight, Tutu," whispered Momo, waving.

"Goodnight, Momo," answered Tutu, and he dived slowly into the calm sea.`}},{id:`p10`,text:{"en-US":`At home, Momo had a warm bath, put on her pyjamas, and climbed into her soft bed. From the window, she could hear the gentle sound of the waves. Shhh... shhh... as if the sea were singing a lullaby.

Momo closed her eyes. She imagined Tutu floating in the calm water, with the stars in the sky to keep him company.`}},{id:`p11`,text:{"en-US":`The waves whispered softly. The night breeze blew gently. And Momo fell fast asleep, with a little smile on her face.

Goodnight, sweetheart. Sweet dreams with Tutu the sea turtle.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. Sea turtles breathe with lungs, not with gills like fish. So sea turtles have to come up to the top of the water to breathe in air.

2. Baby sea turtles hatch from eggs in the sand on the beach, then crawl down to the sea by themselves.

3. Sea turtles always remember the beach where they were born, and they come back to that beach again when they are grown up.`}}],activityIds:[`ocean_tutu_q1`,`ocean_tutu_q2`,`ocean_tutu_q3`]},{id:`jungle_utan`,title:{"en-US":`Momo and Utan the Orangutan`},worldId:`jungle`,friendIds:[`utan`],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-and-utan-the-orangutan.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`One day, in a dream, Momo was in a thick, green rainforest. It was a forest on the island of Borneo, which Indonesians call Kalimantan, in the country of Indonesia. The trees towered up high, and the wet leaves sparkled in the sunlight.

When Momo looked up, she saw something swinging between the branches: an animal with reddish-orange fur and looong arms, swinging nimbly from tree to tree.`}},{id:`p02`,text:{"en-US":`The animal climbed slowly down and smiled a friendly smile. "Hello," it said in a warm voice. "My name is Utan. I'm an orangutan. Welcome to my forest!"

Momo smiled a big smile. "Hello, Utan! Your name is funny. Why are you called an orangutan?"`}},{id:`p03`,text:{"en-US":`"Now, this is interesting," said Utan. "My name comes from two words in the Indonesian language: 'orang', which means person, and 'hutan', which means forest. So orangutan means 'the person who lives in the forest'. Because I'm clever and my hands can hold things like yours, people long ago called me that."

"Wow, so you really are a 'forest person'!" said Momo, amazed. "Where do you live, Utan?"`}},{id:`p04`,text:{"en-US":`"I live here, in Indonesia," said Utan proudly. "Orangutans only live on two islands: Sumatra and Borneo. Nowhere else in the world. So I'm a special Indonesian animal, just like the Komodo dragon and the Sumatran tiger!"

"Wow!" Momo's eyes went round. "Indonesia has lots of special animals!"`}},{id:`p05`,text:{"en-US":`Then suddenly it began to drizzle. Pitter... patter... pitter... Utan quickly picked a very, very wide leaf and put it on top of his head like an umbrella.

"Look, I've got an umbrella!" said Utan with a giggle.

Momo laughed and laughed. "You're so clever! A leaf for an umbrella!"`}},{id:`p06`,text:{"en-US":`"We orangutans are very clever," said Utan proudly. "We like to use the things around us. I can use a twig to get food that's hard to reach, and a big leaf as an umbrella or even to drink rainwater. We're good at thinking, just like you!"

"Teach me, Utan!" said Momo. She picked a leaf and put it on her head. "Wow, now I've got a leaf umbrella too!"`}},{id:`p07`,text:{"en-US":`They both laughed, sheltering under their leaves.

When the rain stopped, Utan showed Momo the tall trees. High up there was a pile of branches and leaves, neatly arranged like a big basket.

"Utan, what's that up in the tree?" asked Momo.`}},{id:`p08`,text:{"en-US":`"Oh, that's my bed!" said Utan. "We orangutans make a new nest to sleep in every night. We arrange branches and leaves into a soft bed, high up in the tree. It's so comfy, like a bed among the stars."

"Wow, you make a new bed every night?" said Momo, amazed. "You work so hard! Sometimes I don't even want to tidy my bed."`}},{id:`p09`,text:{"en-US":`Utan laughed. "Hee hee, that's all right. Making a nest is fun for me. And sleeping high up in a tree makes me feel safe and cosy."

Evening came. The sky above the forest turned golden orange, shining through the gaps between the leaves.`}},{id:`p10`,text:{"en-US":`"Momo," said Utan with a little yawn, "yaaawn... it's getting late. I'm going to climb up to my nest and rest. It's time for you to sleep too."

"Yes, Utan," said Momo with a yawn. "Yaaawn. Thank you. It turns out orangutans are clever and friendly."

"You're welcome, Momo," said Utan gently. "I'm happy you're proud of Indonesia's animals. Goodnight."

"Goodnight, Utan," whispered Momo.`}},{id:`p11`,text:{"en-US":`Utan climbed slowly up the tree, got into his soft leafy nest, and curled up comfortably.

Momo woke gently from her dream, had a warm bath, and put on her pyjamas. She climbed into her soft bed and pulled the blanket up to her chin.

She imagined Utan fast asleep in his leafy nest, high up in the tree, under a sky full of stars.`}},{id:`p12`,text:{"en-US":`The night breeze blew softly. The room felt warm and peaceful.

Slowly, Momo's eyes closed. She felt proud to have such a clever "forest person" in her own country.

And Momo fell fast asleep, as cosy as an orangutan in its leafy nest.

Goodnight, sweetheart. Sweet dreams with Utan the orangutan.`}},{id:`p13`,text:{"en-US":`Today I Learned

1. The name "orangutan" comes from the Indonesian words "orang" and "hutan", which mean "the person who lives in the forest". Orangutans only live on the islands of Sumatra and Borneo.

2. Orangutans are very clever and can use the things around them. They use twigs to get food and wide leaves as umbrellas when it rains.

3. Orangutans make a new nest to sleep in every night. They arrange branches and leaves into a soft bed, high up in a tree.`}}],activityIds:[`jungle_utan_q1`,`jungle_utan_q2`,`jungle_utan_q3`]},{id:`treehouse_first_day_at_school`,title:{"en-US":`Momo's First Day at School`},worldId:`treehouse`,friendIds:[],status:`published`,provenance:`English translation by Claude of Buboz's Indonesian story; source-stories/story-momo-first-day-at-school.md, approved by Buboz on 5 Dec 2026 and imported word for word.`,pages:[{id:`p01`,text:{"en-US":`That morning was special. Today Momo was going to school for the very first time! Mom had got Momo's favourite little yellow bag ready, with a water bottle and a packed lunch inside.

But... Momo's tummy felt a little bit fluttery. Her heart was thumping.

"Mom," said Momo quietly, "I'm... a little bit scared. What if I don't have any friends at school?"`}},{id:`p02`,text:{"en-US":`Mom gave Momo a warm hug. "It's all right to feel a little nervous, sweetheart. The first day always feels like that. I was nervous on my first day at school too. But you'll see, school is so much fun."`}},{id:`p03`,text:{"en-US":`By the door, Momo's little toy dog, Guguk, seemed to be smiling. "Woof, you can do it, Momo!" Momo whispered to her toy, and she put him in her bag. "You come with me, all right?"

Momo took a deep breath. "Okay, I'm brave!"

When they got to school, Momo saw a colourful building with rainbows painted on the walls. A friendly teacher was waiting at the door.`}},{id:`p04`,text:{"en-US":`"Good morning! You must be Momo," said the teacher with a gentle smile. "My name is Bu Sari. Come in, we're going to play and learn together."

Bu Sari's smile made Momo's heart feel calmer. Her tummy didn't feel fluttery any more.

In the classroom, there were lots of other children. Some were drawing, some were playing with blocks, and some were singing. It was so colourful!`}},{id:`p05`,text:{"en-US":`A girl came up to Momo. "Hello, I'm Nina. Do you want to play blocks with me?"

Momo smiled a big smile. "Yes please! Hello, Nina!"

It turned out that making friends wasn't as hard as Momo had thought. They piled the blocks up high into a tower. Then, crash! The tower fell down, and they both laughed together.

"Hee hee, let's build it again!" said Nina.`}},{id:`p06`,text:{"en-US":`Then Bu Sari asked all the children to sit in a circle. "Children, today we're learning about colours. Who knows what colour the sky is?"

"Blue!" called Momo quickly. She really loved answering questions.

"That's exactly right, Momo!" said Bu Sari.

Momo felt happy and proud. At school she could learn lots of new things, which was what she loved most.`}},{id:`p07`,text:{"en-US":`At break time, Momo and Nina ate their lunch together under a tree. Momo opened her bag and saw Guguk.

"Thank you for coming with me, Guguk," whispered Momo. "School is fun after all!"

They played on the swings, sang songs, and drew pictures of the sun. The day went by so quickly, full of laughter.`}},{id:`p08`,text:{"en-US":`In the afternoon, Mom came to pick Momo up at the school gate. Momo ran to give her a hug.

"Mom! Mom! It was so much fun!" said Momo excitedly. "I've got a new friend called Nina! And I learned about colours! And Bu Sari is so kind!"`}},{id:`p09`,text:{"en-US":`Mom smiled happily. "Oh, I'm so glad to hear that. This morning you were a little nervous, but look at you now, smiling a big smile!"

"Yes," said Momo. "It turns out being nervous is all right. Once you try, everything turns out fun."

That night, after a warm bath and putting on her pyjamas, Momo climbed into her soft bed. She hugged Guguk tight.`}},{id:`p10`,text:{"en-US":`"Guguk, we're going to school again tomorrow," whispered Momo with a smile. "I'm not scared any more."

Mom came and tucked the blanket up to Momo's chin, then kissed her forehead. "Goodnight, my brave girl. I'm so proud of you today."

"Goodnight, Mom," said Momo softly.`}},{id:`p11`,text:{"en-US":`Outside the window, the stars twinkled gently, as if they were happy about Momo's first day too. The night breeze blew softly, and the room felt warm and cosy.

Momo closed her eyes. She imagined playing with Nina again tomorrow, drawing, and learning new things with Bu Sari.

Slowly, a little smile appeared on her face. The night became calm and peaceful.

And Momo fell fast asleep, with a heart full of happiness.

Goodnight, sweetheart. Tomorrow is a happy new day.`}},{id:`p12`,text:{"en-US":`Today I Learned

1. It's normal to feel nervous on the first day. When we're brave enough to try, something that felt scary often turns out to be fun.

2. Making a new friend can start with a simple hello. Just saying "hello" and being happy to play together can give us a new friend.

3. School is an exciting place to learn and play. There we can meet kind teachers and new friends, and learn lots of interesting things every day.`}}],activityIds:[`treehouse_first_day_at_school_q1`,`treehouse_first_day_at_school_q2`,`treehouse_first_day_at_school_q3`]}],activities:[{id:`ocean_dolphin_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where was Momo when she met Pippa?`},choices:[`⛵ On a boat`,`🏔️ On a mountain`,`✈️ On a plane`],answer:`⛵ On a boat`},{id:`ocean_dolphin_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do dolphins call each other?`},choices:[`🎵 With a whistle`,`📞 With a phone`,`🥁 With a drum`],answer:`🎵 With a whistle`},{id:`ocean_dolphin_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo eat on the beach?`},choices:[`🍌 Fried bananas`,`🍕 Pizza`,`🍦 Ice cream`],answer:`🍌 Fried bananas`},{id:`ocean_whale_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Mudge is as long as a…`},choices:[`🚌 Bus`,`🐈 Cat`,`🐜 Ant`],answer:`🚌 Bus`},{id:`ocean_whale_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Mudge eat?`},choices:[`🦐 Tiny creatures from the mud`,`🐟 Big fish`,`🍕 Pizza`],answer:`🦐 Tiny creatures from the mud`},{id:`ocean_whale_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Grandma pour from a flask?`},choices:[`☕ Hot chocolate`,`🧃 Juice`,`🥛 Cold milk`],answer:`☕ Hot chocolate`},{id:`jungle_toucan_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo meet Tango?`},choices:[`🌉 On a hanging bridge`,`🚂 On a train`,`🏠 In a house`],answer:`🌉 On a hanging bridge`},{id:`jungle_toucan_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is inside Tango’s big beak?`},choices:[`🧽 Light foam`,`🦴 Heavy bone`,`💧 Water`],answer:`🧽 Light foam`},{id:`jungle_toucan_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Tango sleep?`},choices:[`⚽ Curled up like a ball`,`🦇 Upside down`,`🛏️ In a bed`],answer:`⚽ Curled up like a ball`},{id:`mountain_yak_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What sound does Yoyo make?`},choices:[`🐃 Hrrunk!`,`🐮 Moo!`,`🐶 Woof!`],answer:`🐃 Hrrunk!`},{id:`mountain_yak_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How many coats does Yoyo have?`},choices:[`2️⃣ Two`,`1️⃣ One`,`5️⃣ Five`],answer:`2️⃣ Two`},{id:`mountain_yak_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo eat at the tea house?`},choices:[`🍜 Noodle soup`,`🍔 A burger`,`🍉 Watermelon`],answer:`🍜 Noodle soup`},{id:`desert_camel_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is inside Humphrey’s hump?`},choices:[`🔋 Fat for energy`,`💧 Water`,`🧸 Toys`],answer:`🔋 Fat for energy`},{id:`desert_camel_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What keeps sand out of Humphrey’s eyes?`},choices:[`👁️ Long eyelashes`,`🕶️ Sunglasses`,`🧢 A hat`],answer:`👁️ Long eyelashes`},{id:`desert_camel_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo ride Humphrey?`},choices:[`🏜️ In the desert`,`🌊 In the sea`,`❄️ In the snow`],answer:`🏜️ In the desert`},{id:`ocean_brooklyn_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What kind of animal is Brooklyn?`},choices:[`🦈 A shark`,`🐬 A dolphin`,`🐢 A turtle`],answer:`🦈 A shark`},{id:`ocean_brooklyn_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Brooklyn not like?`},choices:[`💦 Splashing`,`🌞 Sunshine`,`🪸 Coral`],answer:`💦 Splashing`},{id:`ocean_brooklyn_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Brooklyn's skin feel like?`},choices:[`🪨 Rough like sandpaper`,`🪶 Soft like feathers`,`🧸 Fluffy like a teddy`],answer:`🪨 Rough like sandpaper`},{id:`ocean_clack_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How did Momo hear the whale clicks?`},choices:[`🎧 With big headphones`,`📻 On the radio`,`📱 On a phone`],answer:`🎧 With big headphones`},{id:`ocean_clack_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo think Clack was at first?`},choices:[`🪵 A log`,`⛵ A boat`,`🪨 A rock`],answer:`🪵 A log`},{id:`ocean_clack_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Clack sleep?`},choices:[`🧍 Standing up in the water`,`🛏️ In a bed`,`🏖️ On the beach`],answer:`🧍 Standing up in the water`},{id:`ocean_duyu_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo hope to see in the sea?`},choices:[`🧜‍♀️ A mermaid`,`🐉 A dragon`,`🦄 A unicorn`],answer:`🧜‍♀️ A mermaid`},{id:`ocean_duyu_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Duyu eat?`},choices:[`🌱 Seagrass`,`🍌 Bananas`,`🍞 Bread`],answer:`🌱 Seagrass`},{id:`ocean_duyu_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why does Duyu come up to the top of the water?`},choices:[`💨 To breathe air`,`👋 To wave hello`,`☀️ To get warm`],answer:`💨 To breathe air`},{id:`ocean_hermie_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where does Hermie live?`},choices:[`🐚 In a shell`,`🏠 In a house`,`🌳 In a tree`],answer:`🐚 In a shell`},{id:`ocean_hermie_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why was Hermie moving house?`},choices:[`📏 His shell was too tight`,`🌧️ It was raining`,`🦀 He was lost`],answer:`📏 His shell was too tight`},{id:`ocean_hermie_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What should we do with shells on the beach?`},choices:[`🐚 Leave them where they are`,`🎒 Take them all home`,`🔨 Break them`],answer:`🐚 Leave them where they are`},{id:`ocean_mr_wobble_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Mr. Wobble hold with his tail?`},choices:[`🌿 Seagrass`,`🎈 A balloon`,`🐠 A fish`],answer:`🌿 Seagrass`},{id:`ocean_mr_wobble_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who carries the baby seahorses?`},choices:[`👨 The daddy`,`👩 The mummy`,`👵 The grandma`],answer:`👨 The daddy`},{id:`ocean_mr_wobble_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Mr. Wobble swim?`},choices:[`🧍 Standing up`,`🙃 Upside down`,`🚀 Very fast`],answer:`🧍 Standing up`},{id:`ocean_okta_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where was Okta hiding?`},choices:[`🍾 In a glass bottle`,`👢 In a boot`,`📦 In a box`],answer:`🍾 In a glass bottle`},{id:`ocean_okta_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How many hearts does Okta have?`},choices:[`3️⃣ Three`,`1️⃣ One`,`2️⃣ Two`],answer:`3️⃣ Three`},{id:`ocean_okta_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Okta taste with?`},choices:[`🐙 His arms`,`👅 His tongue`,`👃 His nose`],answer:`🐙 His arms`},{id:`ocean_pudding_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo meet Pudding?`},choices:[`🐠 At the aquarium`,`🏖️ At the beach`,`🏫 At school`],answer:`🐠 At the aquarium`},{id:`ocean_pudding_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Pudding not have?`},choices:[`🧠 A brain`,`🌊 Water`,`🪢 Tentacles`],answer:`🧠 A brain`},{id:`ocean_pudding_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How should we love a jellyfish?`},choices:[`👀 Look, don't touch`,`🤲 Pick it up`,`🍮 Eat it`],answer:`👀 Look, don't touch`},{id:`ocean_pufi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Pufi do when he got scared?`},choices:[`🎈 He puffed up big`,`🏃 He ran away`,`😴 He fell asleep`],answer:`🎈 He puffed up big`},{id:`ocean_pufi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What makes Pufi big?`},choices:[`💧 Water inside him`,`🍰 Lots of cake`,`🎈 A balloon`],answer:`💧 Water inside him`},{id:`ocean_pufi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why did Pufi puff up?`},choices:[`😨 He was scared`,`😋 He was hungry`,`🥳 He was happy`],answer:`😨 He was scared`},{id:`ocean_selo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Selo move on land?`},choices:[`🐛 He wriggles and flops`,`🚶 He walks`,`🦘 He hops`],answer:`🐛 He wriggles and flops`},{id:`ocean_selo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Selo do before he dives?`},choices:[`💨 Breathes all his air out`,`🍽️ Eats lunch`,`😴 Has a nap`],answer:`💨 Breathes all his air out`},{id:`ocean_selo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does a seal sleep in the water?`},choices:[`🍾 Floating like a bottle`,`🛏️ In a bed`,`🪨 Under a rock`],answer:`🍾 Floating like a bottle`},{id:`ocean_splashy_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why was Splashy splashing his mum?`},choices:[`🤗 He wanted her to play`,`😋 He was hungry`,`🥶 He was cold`],answer:`🤗 He wanted her to play`},{id:`ocean_splashy_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo tell Splashy to do?`},choices:[`🗣️ Just ask`,`💦 Splash more`,`🏊 Swim away`],answer:`🗣️ Just ask`},{id:`ocean_splashy_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do sea otters do when they sleep?`},choices:[`🤝 Hold hands`,`🎶 Sing songs`,`🧦 Wear socks`],answer:`🤝 Hold hands`},{id:`ocean_walu_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo think the walruses were?`},choices:[`🪨 Rocks`,`⛵ Boats`,`🐻 Bears`],answer:`🪨 Rocks`},{id:`ocean_walu_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Walu use to climb onto the ice?`},choices:[`🦷 His tusks`,`🪜 A ladder`,`🪢 A rope`],answer:`🦷 His tusks`},{id:`ocean_walu_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does pink mean on a walrus?`},choices:[`🌡️ Warm`,`🤒 Sick`,`☀️ Sunburned`],answer:`🌡️ Warm`},{id:`ocean_pinkle_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo meet Pinkle?`},choices:[`🦜 At the bird park`,`🏖️ At the beach`,`🏠 At home`],answer:`🦜 At the bird park`},{id:`ocean_pinkle_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What colour was Pinkle when he hatched?`},choices:[`🩶 Grey`,`🩷 Pink`,`💙 Blue`],answer:`🩶 Grey`},{id:`ocean_pinkle_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Pinkle stand?`},choices:[`🦩 On one leg`,`🤸 On his head`,`🪑 On a chair`],answer:`🦩 On one leg`},{id:`space_awan_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Awan?`},choices:[`☁️ A cloud`,`🐰 A bunny`,`🌙 The moon`],answer:`☁️ A cloud`},{id:`space_awan_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Awan made of?`},choices:[`💧 Tiny drops of water`,`🧶 Cotton`,`🍦 Ice cream`],answer:`💧 Tiny drops of water`},{id:`space_awan_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What came out after the rain?`},choices:[`🌈 A rainbow`,`⛄ A snowman`,`🌙 The moon`],answer:`🌈 A rainbow`},{id:`space_luna_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo look through to see the Moon?`},choices:[`🔭 A big telescope`,`🪟 A window`,`🕶️ Sunglasses`],answer:`🔭 A big telescope`},{id:`space_luna_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where does moonlight come from?`},choices:[`☀️ The Sun`,`💡 A lamp`,`🔥 A fire`],answer:`☀️ The Sun`},{id:`space_luna_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What are the holes on the Moon called?`},choices:[`🕳️ Craters`,`🥣 Bowls`,`🪣 Buckets`],answer:`🕳️ Craters`},{id:`jungle_bango_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why does Bango stand on one leg?`},choices:[`🔥 To keep his leg warm`,`🤕 He hurt his leg`,`💃 He is dancing`],answer:`🔥 To keep his leg warm`},{id:`jungle_bango_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Bango talk to other storks?`},choices:[`🥢 He clatters his beak`,`🎵 He sings`,`📣 He shouts`],answer:`🥢 He clatters his beak`},{id:`jungle_bango_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do storks add to their nest every year?`},choices:[`🪵 More sticks`,`🧸 Toys`,`🪨 Stones`],answer:`🪵 More sticks`},{id:`jungle_bongo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where does baby Bongo ride?`},choices:[`🦍 On his mum's back`,`🚌 On a bus`,`🌳 In a tree`],answer:`🦍 On his mum's back`},{id:`jungle_bongo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where do gorillas sleep?`},choices:[`🪺 In a new nest every night`,`🕳️ In a cave`,`🛏️ In a bed`],answer:`🪺 In a new nest every night`},{id:`jungle_bongo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do gorillas get most of their water?`},choices:[`🥬 From the plants they eat`,`🚰 From a tap`,`🥤 From a cup`],answer:`🥬 From the plants they eat`},{id:`jungle_gogo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why is Gogo's back silver?`},choices:[`👴 He is a grown-up`,`🎨 Someone painted it`,`❄️ He is cold`],answer:`👴 He is a grown-up`},{id:`jungle_gogo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why does Gogo beat his chest?`},choices:[`🗣️ To talk, not to fight`,`🥁 To play music`,`😡 To start a fight`],answer:`🗣️ To talk, not to fight`},{id:`jungle_gogo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Miss Wina tell the gorillas apart?`},choices:[`👃 By their noses`,`👕 By their shirts`,`🏷️ By their name tags`],answer:`👃 By their noses`},{id:`jungle_kapi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What sat on Kapi's back?`},choices:[`🐦 A bird`,`🐈 A cat`,`🐒 A monkey`],answer:`🐦 A bird`},{id:`jungle_kapi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Kapi hide in the water?`},choices:[`👀 Only his eyes, ears and nose stick out`,`🫧 He blows bubbles`,`🪨 He sits under a rock`],answer:`👀 Only his eyes, ears and nose stick out`},{id:`jungle_kapi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Kapi like?`},choices:[`😌 Calm and gentle`,`😠 Grumpy`,`😱 Scared`],answer:`😌 Calm and gentle`},{id:`jungle_kemi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is strange about Kemi's eyes?`},choices:[`👀 They look two ways at once`,`🕶️ He wears glasses`,`😴 They are always shut`],answer:`👀 They look two ways at once`},{id:`jungle_kemi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Kemi catch a cricket?`},choices:[`👅 With his long sticky tongue`,`🖐️ With his hands`,`🥅 With a net`],answer:`👅 With his long sticky tongue`},{id:`jungle_kemi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why does Kemi change colour?`},choices:[`😠 To show how he feels`,`🎨 To paint pictures`,`🎉 For a party`],answer:`😠 To show how he feels`},{id:`jungle_nappy_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Nappy eat?`},choices:[`🍃 Gum leaves`,`🍕 Pizza`,`🐟 Fish`],answer:`🍃 Gum leaves`},{id:`jungle_nappy_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Is a koala a bear?`},choices:[`🦘 No, a marsupial like a kangaroo`,`🐻 Yes, a bear`,`🐒 No, a monkey`],answer:`🦘 No, a marsupial like a kangaroo`},{id:`jungle_nappy_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Nappy have that is just like ours?`},choices:[`☝️ Fingerprints`,`👓 Glasses`,`👟 Shoes`],answer:`☝️ Fingerprints`},{id:`jungle_ringo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What were the lemurs doing on the rock?`},choices:[`☀️ Sunbathing`,`🍌 Eating bananas`,`😴 Sleeping`],answer:`☀️ Sunbathing`},{id:`jungle_ringo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where do wild lemurs live?`},choices:[`🏝️ On the island of Madagascar`,`🇮🇩 In Indonesia`,`❄️ At the North Pole`],answer:`🏝️ On the island of Madagascar`},{id:`jungle_ringo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How many rings are on Ringo's tail?`},choices:[`1️⃣3️⃣ Thirteen`,`3️⃣ Three`,`🔟 Ten`],answer:`1️⃣3️⃣ Thirteen`},{id:`jungle_rama_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who has the shiny blue and green feathers?`},choices:[`👨 The boy peacock`,`👩 The girl peacock`,`🐣 The baby`],answer:`👨 The boy peacock`},{id:`jungle_rama_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Rama make with his feathers?`},choices:[`🪭 A giant fan`,`🏠 A house`,`🪺 A nest`],answer:`🪭 A giant fan`},{id:`jungle_rama_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where do Rama's colours come from?`},choices:[`💡 The light`,`🎨 Paint`,`🖍️ Crayons`],answer:`💡 The light`},{id:`jungle_dilly_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo find in the grass?`},choices:[`🍄 A ring of mushrooms`,`🧸 A teddy bear`,`🥚 An egg`],answer:`🍄 A ring of mushrooms`},{id:`jungle_dilly_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo think Dilly was?`},choices:[`🧚 A fairy`,`🐝 A bee`,`🦋 A butterfly`],answer:`🧚 A fairy`},{id:`jungle_dilly_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where do baby dragonflies live?`},choices:[`💧 Under the water`,`🌳 In a tree`,`🏠 In a house`],answer:`💧 Under the water`},{id:`jungle_flipsy_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Flipsy hang on the branch?`},choices:[`🙃 Upside down`,`🪑 Sitting up`,`🛌 Lying down`],answer:`🙃 Upside down`},{id:`jungle_flipsy_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Flipsy find his way in the dark?`},choices:[`🔊 With little squeaks`,`🔦 With a torch`,`🗺️ With a map`],answer:`🔊 With little squeaks`},{id:`jungle_flipsy_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do bats help Grandpa?`},choices:[`🌸 They help his durian trees`,`🧹 They sweep the house`,`🍳 They cook dinner`],answer:`🌸 They help his durian trees`},{id:`jungle_kuna_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why did the house go dark?`},choices:[`🔌 The power went out`,`🌙 Momo fell asleep`,`🙈 Momo closed her eyes`],answer:`🔌 The power went out`},{id:`jungle_kuna_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Kuna's light feel like?`},choices:[`❄️ Cool, not hot`,`🔥 Very hot`,`💧 Wet`],answer:`❄️ Cool, not hot`},{id:`jungle_kuna_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do fireflies talk?`},choices:[`💡 By blinking their lights`,`🗣️ By shouting`,`🥁 By drumming`],answer:`💡 By blinking their lights`},{id:`jungle_lebi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo wear to visit the bees?`},choices:[`👒 A hat with a net`,`🤿 A swimming mask`,`🎩 A top hat`],answer:`👒 A hat with a net`},{id:`jungle_lebi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why was one bee wiggling?`},choices:[`🗺️ To show the way to flowers`,`😵 It was dizzy`,`💃 It was at a party`],answer:`🗺️ To show the way to flowers`},{id:`jungle_lebi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How much honey does one bee make in its life?`},choices:[`💧 One small drop`,`🍯 A whole jar`,`🪣 A bucket`],answer:`💧 One small drop`},{id:`jungle_kabo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What shape are the house roofs?`},choices:[`🐃 Like buffalo horns`,`⭐ Like stars`,`🌙 Like the moon`],answer:`🐃 Like buffalo horns`},{id:`jungle_kabo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why doesn't Kabo sink in the mud?`},choices:[`🦶 His hooves spread wide`,`🛟 He wears a float`,`🪽 He has wings`],answer:`🦶 His hooves spread wide`},{id:`jungle_kabo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why do the white birds stand on Kabo?`},choices:[`🪰 To eat the biting flies`,`😴 To have a nap`,`🎶 To sing to him`],answer:`🪰 To eat the biting flies`},{id:`desert_hettie_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What sound does Hettie make?`},choices:[`😆 A giggle like laughing`,`🐶 A woof`,`🐮 A moo`],answer:`😆 A giggle like laughing`},{id:`desert_hettie_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who is in charge of a hyena clan?`},choices:[`👩 The girls`,`👦 The boys`,`👶 The babies`],answer:`👩 The girls`},{id:`desert_hettie_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo learn about laughing?`},choices:[`👋 It might just be a hello`,`😠 It is always mean`,`🤫 It is not allowed`],answer:`👋 It might just be a hello`},{id:`desert_ozi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Can Ozi fly?`},choices:[`🚫 No, but he runs fast`,`✈️ Yes, very high`,`🪁 Only on windy days`],answer:`🚫 No, but he runs fast`},{id:`desert_ozi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was the ostrich really doing with her head down?`},choices:[`🥚 Turning her eggs`,`🙈 Hiding`,`😴 Sleeping`],answer:`🥚 Turning her eggs`},{id:`desert_ozi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How big was the ostrich egg?`},choices:[`🥚 Bigger than Momo's head`,`🫘 As small as a bean`,`🍓 As small as a strawberry`],answer:`🥚 Bigger than Momo's head`},{id:`desert_stretch_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What colour is Stretch's tongue?`},choices:[`🟣 Dark purple`,`🩷 Pink`,`🟢 Green`],answer:`🟣 Dark purple`},{id:`desert_stretch_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How many bones are in Stretch's neck?`},choices:[`7️⃣ Seven`,`💯 A hundred`,`🔟 Ten`],answer:`7️⃣ Seven`},{id:`desert_stretch_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Stretch like people to say?`},choices:[`🙏 Please`,`🤫 Shhh`,`👋 Bye`],answer:`🙏 Please`},{id:`desert_suri_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What job was Suri doing on the rock?`},choices:[`👀 Being the lookout`,`😴 Sleeping`,`🍽️ Eating lunch`],answer:`👀 Being the lookout`},{id:`desert_suri_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do the meerkats do with the lookout job?`},choices:[`🔄 They take turns`,`🙅 Nobody does it`,`😠 They fight over it`],answer:`🔄 They take turns`},{id:`desert_suri_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do the dark patches around Suri's eyes work like?`},choices:[`🕶️ Sunglasses`,`🎭 A mask`,`😴 Tired eyes`],answer:`🕶️ Sunglasses`},{id:`mountain_bobble_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo use for Bobble's nose?`},choices:[`🥕 A carrot`,`🍌 A banana`,`🍓 A strawberry`],answer:`🥕 A carrot`},{id:`mountain_bobble_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How many points does every snowflake have?`},choices:[`6️⃣ Six`,`3️⃣ Three`,`🔟 Ten`],answer:`6️⃣ Six`},{id:`mountain_bobble_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What happens to Bobble when he melts?`},choices:[`💧 He turns into water and travels`,`😢 He is sad and gone`,`🎈 He floats away like a balloon`],answer:`💧 He turns into water and travels`},{id:`mountain_hooky_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What colour are Hooky's eyes in winter?`},choices:[`💙 Blue`,`🤎 Brown`,`💚 Green`],answer:`💙 Blue`},{id:`mountain_hooky_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Hooky dig up to eat?`},choices:[`🌿 Lichen under the snow`,`🥕 Carrots`,`🍪 Cookies`],answer:`🌿 Lichen under the snow`},{id:`mountain_hooky_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What are Hooky's big hooves like?`},choices:[`❄️ Snowshoes`,`⛸️ Ice skates`,`👠 High heels`],answer:`❄️ Snowshoes`},{id:`mountain_rena_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Is Rena a boy or a girl?`},choices:[`👩 A girl`,`👦 A boy`,`👶 A baby`],answer:`👩 A girl`},{id:`mountain_rena_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was the clicking sound?`},choices:[`🦵 Rena's legs when she walks`,`🛷 The sleigh breaking`,`⏰ A clock`],answer:`🦵 Rena's legs when she walks`},{id:`mountain_rena_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Rena's nose do?`},choices:[`🔥 Warms the cold air`,`🎵 Plays music`,`💡 Lights the way`],answer:`🔥 Warms the cold air`},{id:`mountain_hoofie_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo go with Hoofie?`},choices:[`🌋 To a volcano`,`🏖️ To the beach`,`🏙️ To the city`],answer:`🌋 To a volcano`},{id:`mountain_hoofie_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is the white smoke from the volcano?`},choices:[`💨 Mostly steam, like a pot`,`☁️ A cloud`,`🔥 A big fire`],answer:`💨 Mostly steam, like a pot`},{id:`mountain_hoofie_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What grows on the volcano's slopes?`},choices:[`🥬 Vegetables`,`🍭 Lollipops`,`🌴 Coconuts`],answer:`🥬 Vegetables`},{id:`mountain_domi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What happened to Domi on shearing day?`},choices:[`✂️ She got a haircut`,`🛁 She had a bath`,`🎂 She had a party`],answer:`✂️ She got a haircut`},{id:`mountain_domi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Could Momo sneak up behind Domi?`},choices:[`🚫 No, Domi saw her`,`✅ Yes, easily`,`😴 Domi was asleep`],answer:`🚫 No, Domi saw her`},{id:`mountain_domi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Momo's blanket made from?`},choices:[`🐑 Wool from sheep`,`🌿 Leaves`,`📄 Paper`],answer:`🐑 Wool from sheep`},{id:`mountain_sigo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What sound did Momo hear at the campsite?`},choices:[`🐺 A wolf howling`,`🐶 A dog barking`,`🦉 An owl hooting`],answer:`🐺 A wolf howling`},{id:`mountain_sigo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why does Sigo howl?`},choices:[`🏡 To talk to his family`,`😠 To scare people`,`🎂 To say happy birthday`],answer:`🏡 To talk to his family`},{id:`mountain_sigo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How did Momo help the shy wolf?`},choices:[`🤫 She stayed quiet and gave her space`,`🏃 She ran up to her`,`📣 She called her loudly`],answer:`🤫 She stayed quiet and gave her space`},{id:`treehouse_baby_bibi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who is Bibi?`},choices:[`👶 Momo's baby cousin`,`🐱 The cat`,`👧 Momo's friend`],answer:`👶 Momo's baby cousin`},{id:`treehouse_baby_bibi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why do babies cry?`},choices:[`🗣️ It is how they talk`,`😠 They are cross`,`🎵 They like singing`],answer:`🗣️ It is how they talk`},{id:`treehouse_baby_bibi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Bibi hold in her tiny hand?`},choices:[`☝️ Momo's finger`,`🧸 A teddy`,`🍼 A spoon`],answer:`☝️ Momo's finger`},{id:`treehouse_bimo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What made the bus go PSSSH?`},choices:[`💨 Air opening the doors`,`😠 The bus was angry`,`🐍 A snake`],answer:`💨 Air opening the doors`},{id:`treehouse_bimo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why does Bimo kneel down?`},choices:[`🤝 To help people get in easily`,`😴 To have a rest`,`🙏 To say sorry`],answer:`🤝 To help people get in easily`},{id:`treehouse_bimo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo press to stop the bus?`},choices:[`🔴 A red button`,`📯 A horn`,`🔔 A doorbell`],answer:`🔴 A red button`},{id:`treehouse_captain_crumb_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was Captain Crumb carrying?`},choices:[`🍪 A biscuit crumb`,`🍎 An apple`,`🪨 A stone`],answer:`🍪 A biscuit crumb`},{id:`treehouse_captain_crumb_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do ants know where to go?`},choices:[`👃 They follow a smell trail`,`🗺️ They read a map`,`🚦 They follow traffic lights`],answer:`👃 They follow a smell trail`},{id:`treehouse_captain_crumb_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Beni do after watching the ants?`},choices:[`🧹 He helped tidy up`,`🏃 He ran outside`,`😴 He went to sleep`],answer:`🧹 He helped tidy up`},{id:`treehouse_cari_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Cari do with the peanuts?`},choices:[`🕳️ She buried them`,`🎁 She gave them away`,`🗑️ She threw them away`],answer:`🕳️ She buried them`},{id:`treehouse_cari_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What grows from the nuts Cari forgets?`},choices:[`🌳 Baby trees`,`🍄 Mushrooms`,`🌸 Roses`],answer:`🌳 Baby trees`},{id:`treehouse_cari_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Cari's tail flick mean?`},choices:[`⚠️ Danger, look around`,`🍽️ Time for lunch`,`🎉 Party time`],answer:`⚠️ Danger, look around`},{id:`treehouse_cato_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo find Cato?`},choices:[`🌺 Under a leaf on a bush`,`🏠 In her bedroom`,`🎒 In her school bag`],answer:`🌺 Under a leaf on a bush`},{id:`treehouse_cato_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Cato's one job right now?`},choices:[`🍃 Eating leaves`,`😴 Sleeping`,`🎨 Painting`],answer:`🍃 Eating leaves`},{id:`treehouse_cato_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What will Cato become one day?`},choices:[`🦋 A butterfly`,`🐝 A bee`,`🐦 A bird`],answer:`🦋 A butterfly`},{id:`treehouse_cika_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where was Cika standing?`},choices:[`🙃 Upside down on the ceiling`,`🛁 In the bath`,`🛏️ On the pillow`],answer:`🙃 Upside down on the ceiling`},{id:`treehouse_cika_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What fell off when Cika got scared?`},choices:[`🦎 Her tail`,`👓 Her glasses`,`🎩 Her hat`],answer:`🦎 Her tail`},{id:`treehouse_cika_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Cika clean her eyes?`},choices:[`👅 She licks them`,`🧻 With a tissue`,`💧 With a tap`],answer:`👅 She licks them`},{id:`treehouse_gurgle_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who is Gurgle?`},choices:[`🫃 Momo's tummy`,`🐸 A frog`,`🧸 Momo's teddy`],answer:`🫃 Momo's tummy`},{id:`treehouse_gurgle_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Gurgle need to get better?`},choices:[`😴 Rest`,`🍪 Crackers`,`🍬 Sweets`],answer:`😴 Rest`},{id:`treehouse_gurgle_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who fights the germs inside Momo?`},choices:[`🦸 Tiny helpers called white blood cells`,`👮 Police officers`,`🐶 A puppy`],answer:`🦸 Tiny helpers called white blood cells`},{id:`treehouse_hikari_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Hikari's long nose look like?`},choices:[`🐦 A kingfisher's beak`,`🐘 An elephant's trunk`,`🥕 A carrot`],answer:`🐦 A kingfisher's beak`},{id:`treehouse_hikari_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What happened to the seats at the end of the line?`},choices:[`🔄 They turned around`,`🧺 They were washed`,`📦 They were packed away`],answer:`🔄 They turned around`},{id:`treehouse_hikari_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How fast is Hikari?`},choices:[`🚀 Faster than cars on the highway`,`🐢 As slow as a turtle`,`🚲 As slow as a bike`],answer:`🚀 Faster than cars on the highway`},{id:`treehouse_jacko_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Jacko?`},choices:[`🎃 A pumpkin lantern`,`👻 A ghost`,`🍊 An orange`],answer:`🎃 A pumpkin lantern`},{id:`treehouse_jacko_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did people carve lanterns from long ago?`},choices:[`🥔 Turnips`,`🍉 Watermelons`,`🥥 Coconuts`],answer:`🥔 Turnips`},{id:`treehouse_jacko_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo dress up as?`},choices:[`🎃 A pumpkin`,`🦇 A bat`,`🐱 A cat`],answer:`🎃 A pumpkin`},{id:`treehouse_kong_at_the_museum_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo meet Kong?`},choices:[`🏛️ At the Movie Museum`,`🦁 At the zoo`,`🌳 In the jungle`],answer:`🏛️ At the Movie Museum`},{id:`treehouse_kong_at_the_museum_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How big is a real gorilla?`},choices:[`🧍 About as tall as a grown-up`,`🏠 As big as a house`,`🐜 As small as an ant`],answer:`🧍 About as tall as a grown-up`},{id:`treehouse_kong_at_the_museum_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo make walk in her little movie?`},choices:[`🧸 A clay bear`,`🦍 A real gorilla`,`🚗 A toy car`],answer:`🧸 A clay bear`},{id:`treehouse_kuromi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo find Kuromi?`},choices:[`🛋️ Under the sofa`,`🌳 Up a tree`,`🎂 In the cake`],answer:`🛋️ Under the sofa`},{id:`treehouse_kuromi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Kuromi take?`},choices:[`🥳 The party hats`,`🎂 The birthday cake`,`🎈 The balloons`],answer:`🥳 The party hats`},{id:`treehouse_kuromi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is a binky?`},choices:[`🐰 A happy bunny jump`,`🍬 A sweet`,`🧦 A sock`],answer:`🐰 A happy bunny jump`},{id:`treehouse_pickles_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why did the lights go out?`},choices:[`⛈️ A big storm`,`🌙 It was bedtime`,`🐱 Pickles turned them off`],answer:`⛈️ A big storm`},{id:`treehouse_pickles_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`When is Pickles's shadow big?`},choices:[`🔦 When he is close to the torch`,`🍽️ When he eats a lot`,`😴 When he sleeps`],answer:`🔦 When he is close to the torch`},{id:`treehouse_pickles_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What shone in the dark?`},choices:[`👀 Pickles's eyes`,`⭐ A star`,`🕯️ A candle`],answer:`👀 Pickles's eyes`},{id:`treehouse_professor_puff_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo and Dad make?`},choices:[`🍞 Bread`,`🍰 A cake`,`🍪 Cookies`],answer:`🍞 Bread`},{id:`treehouse_professor_puff_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Professor Puff eat?`},choices:[`🍬 Sugar`,`🥕 Carrots`,`🐟 Fish`],answer:`🍬 Sugar`},{id:`treehouse_professor_puff_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What made the dough grow big?`},choices:[`🫧 Bubbles from the yeast`,`🎈 A balloon`,`🧙 Magic`],answer:`🫧 Bubbles from the yeast`},{id:`treehouse_rumble_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who is Rumble?`},choices:[`⛈️ The thunder`,`🐻 A bear`,`🥁 A drum`],answer:`⛈️ The thunder`},{id:`treehouse_rumble_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Is the sky cross when it thunders?`},choices:[`🙂 No, it's just the sound of lightning`,`😠 Yes, very cross`,`😢 No, it's sad`],answer:`🙂 No, it's just the sound of lightning`},{id:`treehouse_rumble_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo count to know how far the storm was?`},choices:[`🔢 Seconds`,`🐑 Sheep`,`⭐ Stars`],answer:`🔢 Seconds`},{id:`treehouse_sir_chomp_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo go before the aquarium?`},choices:[`🦷 To the tooth doctor`,`🏫 To school`,`🛒 To the shop`],answer:`🦷 To the tooth doctor`},{id:`treehouse_sir_chomp_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How many new teeth can a shark get?`},choices:[`♾️ Thousands`,`1️⃣ Just one`,`🚫 None`],answer:`♾️ Thousands`},{id:`treehouse_sir_chomp_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How can Momo look after her teeth?`},choices:[`🪥 Brush morning and night`,`🍬 Eat lots of sweets`,`🙅 Never brush`],answer:`🪥 Brush morning and night`},{id:`treehouse_snuffle_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Grandpa build for Snuffle?`},choices:[`🍂 A leaf pile`,`🏠 A doll's house`,`🛏️ A bed`],answer:`🍂 A leaf pile`},{id:`treehouse_snuffle_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Snuffle's long winter sleep called?`},choices:[`😴 Hibernation`,`🏖️ A holiday`,`🎉 A party`],answer:`😴 Hibernation`},{id:`treehouse_snuffle_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`When did Snuffle wake up?`},choices:[`🌸 In spring`,`🎄 At Christmas`,`🌙 That same night`],answer:`🌸 In spring`},{id:`treehouse_spindle_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How many legs does Spindle have?`},choices:[`8️⃣ Eight`,`6️⃣ Six`,`4️⃣ Four`],answer:`8️⃣ Eight`},{id:`treehouse_spindle_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What makes Spindle's web?`},choices:[`🕸️ Silk from her tummy`,`🧶 Wool`,`🩹 Tape`],answer:`🕸️ Silk from her tummy`},{id:`treehouse_spindle_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Spindle do with an old web?`},choices:[`😋 She eats it`,`🗑️ She throws it away`,`🎁 She gives it away`],answer:`😋 She eats it`},{id:`treehouse_barong_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What music played for the Barong dance?`},choices:[`🔔 The gamelan`,`🎸 A guitar`,`🎹 A piano`],answer:`🔔 The gamelan`},{id:`treehouse_barong_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How many people are inside the Barong?`},choices:[`2️⃣ Two dancers`,`1️⃣ One`,`🚫 Nobody`],answer:`2️⃣ Two dancers`},{id:`treehouse_barong_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Is the Barong good or bad?`},choices:[`🛡️ Good, a protector`,`😈 Bad`,`🤡 A clown`],answer:`🛡️ Good, a protector`},{id:`treehouse_tomtom_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where do carrots grow?`},choices:[`🟫 Under the ground`,`🌳 On a tree`,`☁️ In the sky`],answer:`🟫 Under the ground`},{id:`treehouse_tomtom_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Is Tomtom a fruit or a vegetable?`},choices:[`🍅 A fruit`,`🥦 A vegetable`,`🍞 A bread`],answer:`🍅 A fruit`},{id:`treehouse_tomtom_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is inside a tomato?`},choices:[`🌱 Seeds`,`🧸 A toy`,`🍬 Sweets`],answer:`🌱 Seeds`},{id:`treehouse_tori_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Tori eat?`},choices:[`🌿 Plants`,`🍖 Other dinosaurs`,`🐟 Fish`],answer:`🌿 Plants`},{id:`treehouse_tori_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What were Tori's horns for?`},choices:[`🛡️ Staying safe, like a fence`,`🍽️ Eating`,`🎵 Making music`],answer:`🛡️ Staying safe, like a fence`},{id:`treehouse_tori_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo sleep that night?`},choices:[`🏛️ At the museum`,`⛺ In a tent`,`🏨 At a hotel`],answer:`🏛️ At the museum`},{id:`treehouse_wiggy_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Wiggy breathe?`},choices:[`💧 Through her skin`,`👃 Through her nose`,`🤿 With a snorkel`],answer:`💧 Through her skin`},{id:`treehouse_wiggy_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why do worms come up after rain?`},choices:[`💨 To get air`,`🏃 To run away`,`☀️ To sunbathe`],answer:`💨 To get air`},{id:`treehouse_wiggy_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do worms help the garden?`},choices:[`🍅 They make good soil`,`💧 They water the plants`,`✂️ They cut the grass`],answer:`🍅 They make good soil`},{id:`treehouse_zoom_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo and Grandpa want to fly?`},choices:[`🪁 A kite`,`✈️ A plane`,`🎈 A balloon`],answer:`🪁 A kite`},{id:`treehouse_zoom_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What makes a kite fly?`},choices:[`🌬️ The wind`,`🏃 Running fast`,`🪄 Magic`],answer:`🌬️ The wind`},{id:`treehouse_zoom_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Zoom's favourite food?`},choices:[`🦟 Mosquitoes`,`🍕 Pizza`,`🍌 Bananas`],answer:`🦟 Mosquitoes`},{id:`treehouse_falls_asleep_at_school_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why was Momo so tired?`},choices:[`🧱 She stayed up late building blocks`,`🏃 She ran a race`,`🏊 She went swimming`],answer:`🧱 She stayed up late building blocks`},{id:`treehouse_falls_asleep_at_school_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo miss at school?`},choices:[`🥁 Playing the big drum`,`🎂 A birthday cake`,`🎨 Painting`],answer:`🥁 Playing the big drum`},{id:`treehouse_falls_asleep_at_school_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`When do children grow?`},choices:[`😴 While they sleep`,`🍦 While they eat ice cream`,`📺 While they watch TV`],answer:`😴 While they sleep`},{id:`treehouse_gets_lost_at_the_mall_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Momo do if she can't find Mom?`},choices:[`🛑 Stop and stay where she is`,`🏃 Run outside`,`🚗 Go home`],answer:`🛑 Stop and stay where she is`},{id:`treehouse_gets_lost_at_the_mall_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who is a good helper to ask?`},choices:[`👮 Someone in a uniform`,`🐶 A dog`,`🧸 A toy`],answer:`👮 Someone in a uniform`},{id:`treehouse_gets_lost_at_the_mall_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo want to buy at the mall?`},choices:[`👟 New shoes`,`🦖 A dinosaur`,`🎂 A cake`],answer:`👟 New shoes`},{id:`jungle_badu_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who woke Momo up very early?`},choices:[`👴 Grandpa`,`👩 Mom`,`🐓 A rooster`],answer:`👴 Grandpa`},{id:`jungle_badu_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is a rhino's horn made of?`},choices:[`💅 The same stuff as our nails`,`🪨 Stone`,`🪵 Wood`],answer:`💅 The same stuff as our nails`},{id:`jungle_badu_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do rhinos like to roll in?`},choices:[`🟤 Mud`,`❄️ Snow`,`🌸 Flowers`],answer:`🟤 Mud`},{id:`jungle_bao_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo go to see the pandas?`},choices:[`🇨🇳 China`,`🏝️ Bali`,`🇦🇺 Australia`],answer:`🇨🇳 China`},{id:`jungle_bao_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was the weather like?`},choices:[`🥶 Very cold`,`☀️ Very hot`,`🌧️ Very rainy`],answer:`🥶 Very cold`},{id:`jungle_bao_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where do pandas often sleep?`},choices:[`🌳 On branches`,`🛏️ In a bed`,`🌊 In the water`],answer:`🌳 On branches`},{id:`treehouse_bebi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo see walking on the road?`},choices:[`🦆 Lots of ducks in a line`,`🐄 Lots of cows`,`🐔 Lots of chickens`],answer:`🦆 Lots of ducks in a line`},{id:`treehouse_bebi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What are a duck's feet like?`},choices:[`🏊 Paddles`,`🦅 Claws`,`🧦 Socks`],answer:`🏊 Paddles`},{id:`treehouse_bebi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who do ducklings follow?`},choices:[`👀 The first creature they see moving`,`🌙 The moon`,`🚗 The cars`],answer:`👀 The first creature they see moving`},{id:`mountain_beru_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was Beru eating?`},choices:[`🫐 Berries`,`🍕 Pizza`,`🥕 Carrots`],answer:`🫐 Berries`},{id:`mountain_beru_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do bears do all through the winter?`},choices:[`😴 Sleep`,`🏊 Swim`,`🎈 Fly`],answer:`😴 Sleep`},{id:`mountain_beru_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does a bear do before winter?`},choices:[`🍽️ Eats a lot`,`✈️ Flies away`,`🧥 Buys a coat`],answer:`🍽️ Eats a lot`},{id:`space_bintra_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where was Momo when she looked at the stars?`},choices:[`🪟 By her bedroom window`,`🏖️ On the beach`,`🚌 On a bus`],answer:`🪟 By her bedroom window`},{id:`space_bintra_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why do stars look small?`},choices:[`🔭 They are very far away`,`🐜 They are tiny`,`😴 They are sleepy`],answer:`🔭 They are very far away`},{id:`space_bintra_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Which star do we see in the daytime?`},choices:[`☀️ The Sun`,`🌙 The Moon`,`☁️ A cloud`],answer:`☀️ The Sun`},{id:`treehouse_bu_sami_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Whose house was Momo staying at?`},choices:[`👵 Grandma's`,`🏫 Bu Sari's`,`🧒 Nina's`],answer:`👵 Grandma's`},{id:`treehouse_bu_sami_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What sound woke Momo up?`},choices:[`🐄 Moooo`,`🐓 Cock-a-doodle-doo`,`🐶 Woof`],answer:`🐄 Moooo`},{id:`treehouse_bu_sami_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does fresh milk come out of the cow?`},choices:[`♨️ Warm`,`🧊 Icy cold`,`🍫 Chocolate`],answer:`♨️ Warm`},{id:`jungle_buya_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who took Momo to see the crocodiles?`},choices:[`👨 Dad`,`👵 Grandma`,`👩‍🏫 Bu Sari`],answer:`👨 Dad`},{id:`jungle_buya_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why do crocodiles open their mouths wide?`},choices:[`🌬️ To cool down`,`🎤 To sing`,`😴 To yawn`],answer:`🌬️ To cool down`},{id:`jungle_buya_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does a mother crocodile carry her babies?`},choices:[`👄 In her mouth`,`🎒 In a bag`,`🐾 On her tail`],answer:`👄 In her mouth`},{id:`desert_cita_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who wanted to see the fastest animal?`},choices:[`👦 Kiko`,`👴 Grandpa`,`🐢 Kura`],answer:`👦 Kiko`},{id:`desert_cita_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What sound can a cheetah not make?`},choices:[`🦁 A roar`,`🐱 A purr`,`🔇 No sound`],answer:`🦁 A roar`},{id:`desert_cita_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How long can a cheetah run super fast?`},choices:[`⏱️ Only a short time`,`🌙 All night`,`📅 All week`],answer:`⏱️ Only a short time`},{id:`treehouse_dino_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo hug before she went to sleep?`},choices:[`🦕 A toy dinosaur`,`🧸 A teddy bear`,`🐶 A puppy`],answer:`🦕 A toy dinosaur`},{id:`treehouse_dino_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did a long neck help a dinosaur do?`},choices:[`🌳 Reach leaves on tall trees`,`🎶 Sing loudly`,`🏊 Swim fast`],answer:`🌳 Reach leaves on tall trees`},{id:`treehouse_dino_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did baby dinosaurs come from?`},choices:[`🥚 Eggs`,`🌱 Seeds`,`☁️ Clouds`],answer:`🥚 Eggs`},{id:`treehouse_fina_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was missing from the night sky?`},choices:[`⭐ The stars`,`🌙 The moon`,`✈️ The planes`],answer:`⭐ The stars`},{id:`treehouse_fina_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was Fina holding?`},choices:[`🪄 A magic staff`,`☂️ An umbrella`,`🎈 A balloon`],answer:`🪄 A magic staff`},{id:`treehouse_fina_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What are clouds made of?`},choices:[`💧 Little drops of water`,`🍬 Candy floss`,`🪶 Feathers`],answer:`💧 Little drops of water`},{id:`jungle_gaga_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What colour is Gaga?`},choices:[`🩶 Grey`,`💗 Pink`,`💚 Green`],answer:`🩶 Grey`},{id:`jungle_gaga_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why do elephants flap their ears?`},choices:[`🌬️ To cool down`,`👋 To wave`,`🦋 To fly`],answer:`🌬️ To cool down`},{id:`jungle_gaga_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do elephants live?`},choices:[`👨‍👩‍👧 In big families`,`🏠 All alone`,`🏙️ In a city`],answer:`👨‍👩‍👧 In big families`},{id:`jungle_garu_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo and Dad go?`},choices:[`🦅 An eagle rescue centre`,`🏊 A swimming pool`,`🛒 A shop`],answer:`🦅 An eagle rescue centre`},{id:`jungle_garu_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do eagles see?`},choices:[`👁️ Very sharply`,`😴 With their eyes closed`,`🕶️ With sunglasses`],answer:`👁️ Very sharply`},{id:`jungle_garu_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where does the Javan hawk-eagle come from?`},choices:[`🇮🇩 Indonesia`,`🇨🇳 China`,`🇦🇺 Australia`],answer:`🇮🇩 Indonesia`},{id:`treehouse_guguk_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Guguk come to?`},choices:[`🚪 Momo's front door`,`🏫 Momo's school`,`🌊 The beach`],answer:`🚪 Momo's front door`},{id:`treehouse_guguk_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why does Guguk wag his tail?`},choices:[`😊 He is happy`,`🥶 He is cold`,`😴 He is sleepy`],answer:`😊 He is happy`},{id:`treehouse_guguk_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do dogs cool down?`},choices:[`👅 Tongue out and fast breathing`,`🍦 Eating ice cream`,`🧊 Sitting on ice`],answer:`👅 Tongue out and fast breathing`},{id:`treehouse_hami_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Whose new pet was Hami?`},choices:[`👧 Nina's`,`👴 Grandpa's`,`👩‍🏫 Bu Sari's`],answer:`👧 Nina's`},{id:`treehouse_hami_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is in a hamster's cage?`},choices:[`🎡 An exercise wheel`,`🛝 A big slide`,`📺 A TV`],answer:`🎡 An exercise wheel`},{id:`treehouse_hami_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where does a hamster carry food?`},choices:[`😊 In its cheeks`,`🎒 In a backpack`,`🐾 On its tail`],answer:`😊 In its cheeks`},{id:`jungle_hantu_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where was Momo that night?`},choices:[`⛺ Camping`,`🏫 At school`,`🛒 At the shops`],answer:`⛺ Camping`},{id:`jungle_hantu_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was Momo eating?`},choices:[`🌽 Grilled corn`,`🍉 Watermelon`,`🍦 Ice cream`],answer:`🌽 Grilled corn`},{id:`jungle_hantu_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How do owls fly?`},choices:[`🤫 Without making a sound`,`📢 Very loudly`,`🎵 Singing a song`],answer:`🤫 Without making a sound`},{id:`jungle_kaka_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo take to the neighbour?`},choices:[`🧁 Cakes`,`🌸 Flowers`,`📚 Books`],answer:`🧁 Cakes`},{id:`jungle_kaka_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Kaka say to Momo?`},choices:[`👋 Hellooo! Good afternoon!`,`😴 Goodnight!`,`🎂 Happy birthday!`],answer:`👋 Hellooo! Good afternoon!`},{id:`jungle_kaka_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does a cockatoo use to climb?`},choices:[`🦜 Its beak`,`🪜 A ladder`,`🪢 A rope`],answer:`🦜 Its beak`},{id:`mountain_kambi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo's school go on a trip?`},choices:[`🐐 A goat farm`,`🌊 The beach`,`🚀 Space`],answer:`🐐 A goat farm`},{id:`mountain_kambi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who sat next to Momo on the bus?`},choices:[`👧 Nina`,`👴 Grandpa`,`🐶 Guguk`],answer:`👧 Nina`},{id:`mountain_kambi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What are goats good at?`},choices:[`🧗 Climbing and balancing`,`🏊 Swimming deep`,`🎈 Flying`],answer:`🧗 Climbing and balancing`},{id:`desert_kangi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo go on holiday?`},choices:[`🇦🇺 Australia`,`🇨🇳 China`,`🏝️ Bali`],answer:`🇦🇺 Australia`},{id:`desert_kangi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is the name of Kangi's baby?`},choices:[`🦘 Joey`,`🐼 Bao`,`🐶 Guguk`],answer:`🦘 Joey`},{id:`desert_kangi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What can a kangaroo not do?`},choices:[`⬅️ Walk backwards`,`⬆️ Hop`,`👀 See`],answer:`⬅️ Walk backwards`},{id:`treehouse_keco_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Why did Momo go to the kitchen?`},choices:[`🥛 For a drink of water`,`🍪 For a biscuit`,`🎮 To play`],answer:`🥛 For a drink of water`},{id:`treehouse_keco_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Keco looking for?`},choices:[`🍞 Crumbs`,`🧸 Toys`,`⭐ Stars`],answer:`🍞 Crumbs`},{id:`treehouse_keco_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does a cockroach use to feel in the dark?`},choices:[`📡 Long feelers`,`🔦 A torch`,`👓 Glasses`],answer:`📡 Long feelers`},{id:`treehouse_keli_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What colour is Keli?`},choices:[`🤍 White`,`🧡 Orange`,`🖤 Black`],answer:`🤍 White`},{id:`treehouse_keli_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do Keli's long ears help her do?`},choices:[`👂 Hear very well`,`🎈 Fly`,`🏊 Swim`],answer:`👂 Hear very well`},{id:`treehouse_keli_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What are a rabbit's strong back legs for?`},choices:[`🦘 Jumping`,`✍️ Writing`,`🧶 Knitting`],answer:`🦘 Jumping`},{id:`ocean_hiyu_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo wear to swim?`},choices:[`🟡 Yellow armbands`,`🧥 A big coat`,`👑 A crown`],answer:`🟡 Yellow armbands`},{id:`ocean_hiyu_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was on the whale shark's back?`},choices:[`✨ White spots`,`🌈 Rainbow stripes`,`🌸 Flowers`],answer:`✨ White spots`},{id:`ocean_hiyu_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is a baby shark called?`},choices:[`🐶 A pup`,`🐣 A chick`,`🐱 A kitten`],answer:`🐶 A pup`},{id:`jungle_koko_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where was Koko sitting?`},choices:[`🍃 On a lily pad`,`🌳 In a tree`,`🛏️ On a bed`],answer:`🍃 On a lily pad`},{id:`jungle_koko_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do frogs start out as?`},choices:[`🐸 Tadpoles`,`🐛 Caterpillars`,`🥚 Chicks`],answer:`🐸 Tadpoles`},{id:`jungle_koko_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is a frog's tongue like?`},choices:[`👅 Long and sticky`,`🧊 Cold and hard`,`🪶 Soft and fluffy`],answer:`👅 Long and sticky`},{id:`jungle_komo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where does Komo live?`},choices:[`🏝️ Komodo Island`,`❄️ The North Pole`,`🏙️ A big city`],answer:`🏝️ Komodo Island`},{id:`jungle_komo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does a komodo smell with?`},choices:[`👅 Its forked tongue`,`👃 Its big nose`,`👂 Its ears`],answer:`👅 Its forked tongue`},{id:`jungle_komo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do komodo dragons like to do?`},choices:[`☀️ Sunbathe`,`⛸️ Ice skate`,`🎻 Play music`],answer:`☀️ Sunbathe`},{id:`jungle_kungki_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How was Kungki hanging from the branch?`},choices:[`🙃 Upside down`,`🧍 Standing up`,`🪑 Sitting down`],answer:`🙃 Upside down`},{id:`jungle_kungki_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How does Kungki move?`},choices:[`🐌 Very slowly`,`🚀 Very fast`,`🦘 Hopping`],answer:`🐌 Very slowly`},{id:`jungle_kungki_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What can grow in a sloth's fur?`},choices:[`🟢 Tiny green algae`,`🌻 Sunflowers`,`🍎 Apples`],answer:`🟢 Tiny green algae`},{id:`jungle_kupi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Kupi land?`},choices:[`✋ On Momo's hand`,`🎩 On a hat`,`🚗 On a car`],answer:`✋ On Momo's hand`},{id:`jungle_kupi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do butterflies start out as?`},choices:[`🐛 Caterpillars`,`🐸 Tadpoles`,`🐣 Chicks`],answer:`🐛 Caterpillars`},{id:`jungle_kupi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What can butterflies taste with?`},choices:[`🦶 Their feet`,`👂 Their ears`,`🪽 Their wings`],answer:`🦶 Their feet`},{id:`treehouse_kura_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who took Momo to visit Pak Broto?`},choices:[`👴 Grandpa`,`👩 Mom`,`👧 Nina`],answer:`👴 Grandpa`},{id:`treehouse_kura_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How long can tortoises live?`},choices:[`⏳ A very long time`,`📅 One week`,`⏰ One day`],answer:`⏳ A very long time`},{id:`treehouse_kura_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is a tortoise's shell joined to?`},choices:[`🦴 Its backbone and ribs`,`🎒 A backpack`,`🪢 A string`],answer:`🦴 Its backbone and ribs`},{id:`jungle_moni_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where did Momo meet the monkeys?`},choices:[`🌴 A monkey forest in Bali`,`🏫 At school`,`🚀 In space`],answer:`🌴 A monkey forest in Bali`},{id:`jungle_moni_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What should you not carry in the monkey forest?`},choices:[`🍌 Food in your hands`,`👟 Shoes`,`🧢 A hat`],answer:`🍌 Food in your hands`},{id:`jungle_moni_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does a monkey's tail help it do?`},choices:[`⚖️ Keep its balance`,`✍️ Write`,`🍳 Cook`],answer:`⚖️ Keep its balance`},{id:`jungle_pan_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How did Momo travel in her dream?`},choices:[`🎈 In a hot-air balloon`,`🚂 On a train`,`🚲 On a bike`],answer:`🎈 In a hot-air balloon`},{id:`jungle_pan_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What do pandas eat nearly all day?`},choices:[`🎋 Bamboo`,`🍕 Pizza`,`🐟 Fish`],answer:`🎋 Bamboo`},{id:`jungle_pan_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What are baby pandas like?`},choices:[`🩷 Very small and pink`,`🐘 Very big and grey`,`💛 Yellow and spotty`],answer:`🩷 Very small and pink`},{id:`jungle_pano_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`When did Momo meet Pano?`},choices:[`🌙 At night`,`🌅 In the morning`,`🍽️ At lunch`],answer:`🌙 At night`},{id:`jungle_pano_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What colour is Pano's fur?`},choices:[`🖤 Shiny black`,`🧡 Orange`,`🤍 White`],answer:`🖤 Shiny black`},{id:`jungle_pano_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is Pano good at?`},choices:[`🌳 Climbing trees`,`🏊 Diving deep`,`🎨 Painting`],answer:`🌳 Climbing trees`},{id:`treehouse_pelan_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Pelan carry on his back?`},choices:[`🐚 His shell`,`🎒 A backpack`,`🍰 A cake`],answer:`🐚 His shell`},{id:`treehouse_pelan_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Pelan leave behind him?`},choices:[`✨ A shiny trail of slime`,`👣 Big footprints`,`🍂 Leaves`],answer:`✨ A shiny trail of slime`},{id:`treehouse_pelan_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where are a snail's eyes?`},choices:[`👀 At the ends of its feelers`,`🦶 On its feet`,`🐚 On its shell`],answer:`👀 At the ends of its feelers`},{id:`ocean_pino_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Whose birthday was it?`},choices:[`🎂 Momo's`,`👴 Grandpa's`,`🐧 Pino's`],answer:`🎂 Momo's`},{id:`ocean_pino_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where do penguins fly?`},choices:[`🌊 In the water`,`☁️ In the clouds`,`🌳 In the trees`],answer:`🌊 In the water`},{id:`ocean_pino_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who keeps the emperor penguin egg on his feet?`},choices:[`🐧 The daddy penguin`,`🐟 A fish`,`🦭 A seal`],answer:`🐧 The daddy penguin`},{id:`treehouse_rako_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Rako look like he is wearing?`},choices:[`🎭 A mask`,`👑 A crown`,`🧣 A scarf`],answer:`🎭 A mask`},{id:`treehouse_rako_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Rako do before eating his grapes?`},choices:[`💧 Washed them in water`,`🎨 Painted them`,`🧊 Froze them`],answer:`💧 Washed them in water`},{id:`treehouse_rako_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`When do raccoons wake up?`},choices:[`🌙 At night`,`🌅 In the morning`,`🍽️ At lunchtime`],answer:`🌙 At night`},{id:`jungle_rimau_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Which island does Rimau live on?`},choices:[`🌳 Sumatra`,`🧊 The North Pole`,`🏜️ A desert island`],answer:`🌳 Sumatra`},{id:`jungle_rimau_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Do any two tigers have the same stripes?`},choices:[`🙅 No, every tiger is different`,`✅ Yes, they are all the same`,`🎨 They have no stripes`],answer:`🙅 No, every tiger is different`},{id:`jungle_rimau_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Rimau love doing in the river?`},choices:[`🏊 Swimming`,`🎣 Fishing with a rod`,`⛵ Sailing a boat`],answer:`🏊 Swimming`},{id:`jungle_rusi_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What happens to Rusi's antlers every year?`},choices:[`🔄 They fall off and grow back`,`🎨 They change colour`,`🎁 They are wrapped up`],answer:`🔄 They fall off and grow back`},{id:`jungle_rusi_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where are a deer's eyes?`},choices:[`↔️ On the sides of its head`,`🦶 On its feet`,`🔝 On top of its antlers`],answer:`↔️ On the sides of its head`},{id:`jungle_rusi_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does the baby deer have on its back?`},choices:[`⚪ White spots`,`🌈 Rainbow stripes`,`🎒 A backpack`],answer:`⚪ White spots`},{id:`desert_singgo_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is the puffy fur around Singgo's head called?`},choices:[`🦁 A mane`,`🎩 A hat`,`🧣 A scarf`],answer:`🦁 A mane`},{id:`desert_singgo_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`How much do lions like to sleep?`},choices:[`😴 Almost all day`,`⏱️ Hardly ever`,`🙅 Never`],answer:`😴 Almost all day`},{id:`desert_singgo_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What is a group of lions called?`},choices:[`👑 A pride`,`🐝 A hive`,`🐟 A school`],answer:`👑 A pride`},{id:`treehouse_tiku_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Whose house was Momo staying at?`},choices:[`👴 Grandpa's`,`👧 Nina's`,`👩‍🏫 Bu Sari's`],answer:`👴 Grandpa's`},{id:`treehouse_tiku_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What was Tiku doing with his tiny hands?`},choices:[`🧼 Washing his face`,`👏 Clapping`,`✍️ Writing`],answer:`🧼 Washing his face`},{id:`treehouse_tiku_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo give Tiku in the garden?`},choices:[`🌻 Sunflower seeds`,`🍰 Cake`,`🧀 Cheese`],answer:`🌻 Sunflower seeds`},{id:`ocean_tutu_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Tutu breathe with?`},choices:[`🫁 Lungs, like Momo`,`🐟 Gills, like a fish`,`👂 His ears`],answer:`🫁 Lungs, like Momo`},{id:`ocean_tutu_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Where do baby sea turtles hatch?`},choices:[`🏖️ In the sand on the beach`,`🌳 In a tree`,`☁️ In the clouds`],answer:`🏖️ In the sand on the beach`},{id:`ocean_tutu_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Momo think the jellyfish looked like?`},choices:[`🍮 A dancing jelly`,`🎈 A balloon`,`🚗 A car`],answer:`🍮 A dancing jelly`},{id:`jungle_utan_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What did Utan use as an umbrella?`},choices:[`🍃 A big leaf`,`☂️ A real umbrella`,`🧢 A cap`],answer:`🍃 A big leaf`},{id:`jungle_utan_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does orangutan mean?`},choices:[`🌳 Person of the forest`,`🍊 Orange fruit`,`🏃 Fast runner`],answer:`🌳 Person of the forest`},{id:`jungle_utan_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What does Utan make every night?`},choices:[`🪺 A new nest to sleep in`,`🍰 A cake`,`🎨 A painting`],answer:`🪺 A new nest to sleep in`},{id:`treehouse_first_day_at_school_q1`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Which toy came to school in Momo's bag?`},choices:[`🐶 Guguk the toy dog`,`🦕 A toy dinosaur`,`🚗 A toy car`],answer:`🐶 Guguk the toy dog`},{id:`treehouse_first_day_at_school_q2`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`Who is Momo's new friend?`},choices:[`👧 Nina`,`👦 Kiko`,`👵 Grandma`],answer:`👧 Nina`},{id:`treehouse_first_day_at_school_q3`,module:`reading`,status:`published`,locale:`en-US`,prompt:{"en-US":`What colour is the sky, said Momo?`},choices:[`💙 Blue`,`💚 Green`,`💜 Purple`],answer:`💙 Blue`}],collectibles:[{characterId:`pippa`,unlockedBy:{storyId:`ocean_dolphin`}},{characterId:`mudge`,unlockedBy:{storyId:`ocean_whale`}},{characterId:`tango`,unlockedBy:{storyId:`jungle_toucan`}},{characterId:`yoyo`,unlockedBy:{storyId:`mountain_yak`}},{characterId:`humphrey`,unlockedBy:{storyId:`desert_camel`}},{characterId:`baby_bibi`,unlockedBy:{storyId:`treehouse_baby_bibi`}},{characterId:`bango`,unlockedBy:{storyId:`jungle_bango`}},{characterId:`bimo`,unlockedBy:{storyId:`treehouse_bimo`}},{characterId:`bobble`,unlockedBy:{storyId:`mountain_bobble`}},{characterId:`bongo`,unlockedBy:{storyId:`jungle_bongo`}},{characterId:`brooklyn`,unlockedBy:{storyId:`ocean_brooklyn`}},{characterId:`captain_crumb`,unlockedBy:{storyId:`treehouse_captain_crumb`}},{characterId:`cari`,unlockedBy:{storyId:`treehouse_cari`}},{characterId:`cato`,unlockedBy:{storyId:`treehouse_cato`}},{characterId:`cika`,unlockedBy:{storyId:`treehouse_cika`}},{characterId:`clack`,unlockedBy:{storyId:`ocean_clack`}},{characterId:`dilly`,unlockedBy:{storyId:`jungle_dilly`}},{characterId:`domi`,unlockedBy:{storyId:`mountain_domi`}},{characterId:`duyu`,unlockedBy:{storyId:`ocean_duyu`}},{characterId:`flipsy`,unlockedBy:{storyId:`jungle_flipsy`}},{characterId:`gogo`,unlockedBy:{storyId:`jungle_gogo`}},{characterId:`gurgle`,unlockedBy:{storyId:`treehouse_gurgle`}},{characterId:`hermie`,unlockedBy:{storyId:`ocean_hermie`}},{characterId:`hettie`,unlockedBy:{storyId:`desert_hettie`}},{characterId:`hikari`,unlockedBy:{storyId:`treehouse_hikari`}},{characterId:`hoofie`,unlockedBy:{storyId:`mountain_hoofie`}},{characterId:`hooky`,unlockedBy:{storyId:`mountain_hooky`}},{characterId:`jacko`,unlockedBy:{storyId:`treehouse_jacko`}},{characterId:`kabo`,unlockedBy:{storyId:`jungle_kabo`}},{characterId:`kapi`,unlockedBy:{storyId:`jungle_kapi`}},{characterId:`kemi`,unlockedBy:{storyId:`jungle_kemi`}},{characterId:`kuna`,unlockedBy:{storyId:`jungle_kuna`}},{characterId:`kuromi`,unlockedBy:{storyId:`treehouse_kuromi`}},{characterId:`lebi`,unlockedBy:{storyId:`jungle_lebi`}},{characterId:`luna`,unlockedBy:{storyId:`space_luna`}},{characterId:`mr_wobble`,unlockedBy:{storyId:`ocean_mr_wobble`}},{characterId:`nappy`,unlockedBy:{storyId:`jungle_nappy`}},{characterId:`okta`,unlockedBy:{storyId:`ocean_okta`}},{characterId:`ozi`,unlockedBy:{storyId:`desert_ozi`}},{characterId:`pickles`,unlockedBy:{storyId:`treehouse_pickles`}},{characterId:`pinkle`,unlockedBy:{storyId:`ocean_pinkle`}},{characterId:`professor_puff`,unlockedBy:{storyId:`treehouse_professor_puff`}},{characterId:`pudding`,unlockedBy:{storyId:`ocean_pudding`}},{characterId:`pufi`,unlockedBy:{storyId:`ocean_pufi`}},{characterId:`rama`,unlockedBy:{storyId:`jungle_rama`}},{characterId:`rena`,unlockedBy:{storyId:`mountain_rena`}},{characterId:`ringo`,unlockedBy:{storyId:`jungle_ringo`}},{characterId:`rumble`,unlockedBy:{storyId:`treehouse_rumble`}},{characterId:`selo`,unlockedBy:{storyId:`ocean_selo`}},{characterId:`sigo`,unlockedBy:{storyId:`mountain_sigo`}},{characterId:`sir_chomp`,unlockedBy:{storyId:`treehouse_sir_chomp`}},{characterId:`snuffle`,unlockedBy:{storyId:`treehouse_snuffle`}},{characterId:`spindle`,unlockedBy:{storyId:`treehouse_spindle`}},{characterId:`splashy`,unlockedBy:{storyId:`ocean_splashy`}},{characterId:`stretch`,unlockedBy:{storyId:`desert_stretch`}},{characterId:`suri`,unlockedBy:{storyId:`desert_suri`}},{characterId:`barong`,unlockedBy:{storyId:`treehouse_barong`}},{characterId:`tomtom`,unlockedBy:{storyId:`treehouse_tomtom`}},{characterId:`tori`,unlockedBy:{storyId:`treehouse_tori`}},{characterId:`walu`,unlockedBy:{storyId:`ocean_walu`}},{characterId:`wiggy`,unlockedBy:{storyId:`treehouse_wiggy`}},{characterId:`zoom`,unlockedBy:{storyId:`treehouse_zoom`}},{characterId:`awan`,unlockedBy:{storyId:`space_awan`}},{characterId:`badu`,unlockedBy:{storyId:`jungle_badu`}},{characterId:`bao`,unlockedBy:{storyId:`jungle_bao`}},{characterId:`bebi`,unlockedBy:{storyId:`treehouse_bebi`}},{characterId:`beru`,unlockedBy:{storyId:`mountain_beru`}},{characterId:`bintra`,unlockedBy:{storyId:`space_bintra`}},{characterId:`bu_sami`,unlockedBy:{storyId:`treehouse_bu_sami`}},{characterId:`buya`,unlockedBy:{storyId:`jungle_buya`}},{characterId:`cita`,unlockedBy:{storyId:`desert_cita`}},{characterId:`dino`,unlockedBy:{storyId:`treehouse_dino`}},{characterId:`fina`,unlockedBy:{storyId:`treehouse_fina`}},{characterId:`gaga`,unlockedBy:{storyId:`jungle_gaga`}},{characterId:`garu`,unlockedBy:{storyId:`jungle_garu`}},{characterId:`guguk`,unlockedBy:{storyId:`treehouse_guguk`}},{characterId:`hami`,unlockedBy:{storyId:`treehouse_hami`}},{characterId:`hantu`,unlockedBy:{storyId:`jungle_hantu`}},{characterId:`kaka`,unlockedBy:{storyId:`jungle_kaka`}},{characterId:`kambi`,unlockedBy:{storyId:`mountain_kambi`}},{characterId:`kangi`,unlockedBy:{storyId:`desert_kangi`}},{characterId:`keco`,unlockedBy:{storyId:`treehouse_keco`}},{characterId:`keli`,unlockedBy:{storyId:`treehouse_keli`}},{characterId:`koko`,unlockedBy:{storyId:`jungle_koko`}},{characterId:`komo`,unlockedBy:{storyId:`jungle_komo`}},{characterId:`kungki`,unlockedBy:{storyId:`jungle_kungki`}},{characterId:`kupi`,unlockedBy:{storyId:`jungle_kupi`}},{characterId:`kura`,unlockedBy:{storyId:`treehouse_kura`}},{characterId:`moni`,unlockedBy:{storyId:`jungle_moni`}},{characterId:`pan`,unlockedBy:{storyId:`jungle_pan`}},{characterId:`pano`,unlockedBy:{storyId:`jungle_pano`}},{characterId:`pelan`,unlockedBy:{storyId:`treehouse_pelan`}},{characterId:`pino`,unlockedBy:{storyId:`ocean_pino`}},{characterId:`rako`,unlockedBy:{storyId:`treehouse_rako`}},{characterId:`rimau`,unlockedBy:{storyId:`jungle_rimau`}},{characterId:`rusi`,unlockedBy:{storyId:`jungle_rusi`}},{characterId:`singgo`,unlockedBy:{storyId:`desert_singgo`}},{characterId:`hiyu`,unlockedBy:{storyId:`ocean_hiyu`}},{characterId:`tiku`,unlockedBy:{storyId:`treehouse_tiku`}},{characterId:`tutu`,unlockedBy:{storyId:`ocean_tutu`}},{characterId:`utan`,unlockedBy:{storyId:`jungle_utan`}}]},qn=[`en-US`,`id-ID`],Jn=`en-US`,Yn=[`drawing`,`math`,`writing`,`reading`],Xn=/^[a-z0-9]+(_[a-z0-9]+)*$/;function Zn(e){let t=[];Number.isInteger(e.schemaVersion)||t.push(`schemaVersion must be an integer`);let n=new Set,r=(e,r)=>{Xn.test(r)||t.push(`${e} id "${r}" must be lowercase snake_case`);let i=`${e}:${r}`;n.has(i)&&t.push(`duplicate ${e} id "${r}"`),n.add(i)},i=(e,n)=>{for(let r of Object.keys(n))qn.includes(r)||t.push(`${e}: unknown locale "${r}"`)};e.worlds.forEach(e=>{r(`world`,e.id),i(`world ${e.id}`,e.title)}),e.characters.forEach(e=>r(`character`,e.id)),e.activities.forEach(e=>{r(`activity`,e.id),i(`activity ${e.id}`,e.prompt),qn.includes(e.locale)||t.push(`activity ${e.id}: invalid locale "${e.locale}"`),Yn.includes(e.module)||t.push(`activity ${e.id}: unknown module "${e.module}"`),e.choices&&(new Set(e.choices).size!==e.choices.length&&t.push(`activity ${e.id}: duplicate choices`),e.answer!=null&&e.choices.includes(e.answer)||t.push(`activity ${e.id}: answer not in choices`))});let a=new Set(e.worlds.map(e=>e.id)),o=new Map(e.characters.map(e=>[e.id,e])),s=new Map(e.activities.map(e=>[e.id,e])),c=new Set;e.stories.forEach(e=>{r(`story`,e.id),c.add(e.id),i(`story ${e.id}`,e.title),a.has(e.worldId)||t.push(`story ${e.id}: unknown world "${e.worldId}"`),e.friendIds.forEach(n=>{o.has(n)||t.push(`story ${e.id}: unknown character "${n}"`)}),e.activityIds.forEach(n=>{s.has(n)||t.push(`story ${e.id}: unknown activity "${n}"`)});let n=new Set;e.pages.forEach(r=>{n.has(r.id)&&t.push(`story ${e.id}: duplicate page id "${r.id}"`),n.add(r.id),i(`story ${e.id} page ${r.id}`,r.text)}),e.status===`published`&&(e.title[`en-US`]||t.push(`story ${e.id}: published story needs an ${Jn} title`),e.pages.length===0&&t.push(`story ${e.id}: published story needs at least one page`),e.pages.forEach(n=>{n.text[`en-US`]?.trim()||t.push(`story ${e.id} page ${n.id}: missing ${Jn} text`)}),e.friendIds.forEach(n=>{let r=o.get(n);r&&r.status!==`approved`&&r.status!==`published`&&t.push(`story ${e.id}: character "${n}" is not approved`)}),e.activityIds.forEach(n=>{let r=s.get(n);r&&r.status!==`published`&&t.push(`story ${e.id}: activity "${n}" is not published`)}))}),e.collectibles.forEach(e=>{o.has(e.characterId)||t.push(`collectible: unknown character "${e.characterId}"`),e.unlockedBy.storyId&&!c.has(e.unlockedBy.storyId)&&t.push(`collectible ${e.characterId}: unknown story "${e.unlockedBy.storyId}"`),e.unlockedBy.activityId&&!s.has(e.unlockedBy.activityId)&&t.push(`collectible ${e.characterId}: unknown activity "${e.unlockedBy.activityId}"`)});let l=e.collectibles.map(e=>e.characterId);return new Set(l).size!==l.length&&t.push(`collectible: a character can only be unlocked once`),t}var Qn=Kn;function $n(e=Qn){return Zn(e).length>0?[]:e.stories.filter(e=>e.status===`published`)}function er(e,t=Qn){return $n(t).find(t=>t.id===e)}function tr(e,t=Qn){return t.collectibles.filter(t=>t.enabled!==!1&&t.unlockedBy.storyId===e).map(e=>e.characterId)}function nr(e,t=Qn){return e.activityIds.map(e=>t.activities.find(t=>t.id===e)).filter(e=>!!e&&e.status===`published`&&!!e.choices&&!!e.answer)}var rr=[{route:`drawing`,label:`Drawing`,spoken:`Let's draw!`},{route:`math`,label:`Numbers`,spoken:`Let's count!`},{route:`abc`,label:`ABC & 123`,spoken:`Let's write letters!`},{route:`reading`,label:`Reading`,spoken:`Let's read!`}],ir=[{route:`adventure`,label:`Adventure Map`,spoken:`Let's explore the map!`,art:`island`},{route:`stories`,label:`Stories`,spoken:`Let's read a story!`,art:`story-pippa-3`}];function ar({firstTime:e}){let{selected:t,select:n}=Vt(),r=$n().length>0;return q(`main`,{class:`screen explorer-screen`,children:q(`div`,{class:`explorer-shell`,children:[q(`header`,{class:`explorer-header`,children:[q(`div`,{class:`explorer-brand`,children:[`Little `,q(`strong`,{children:`Explorer`})]}),q(`div`,{class:`explorer-tools`,children:[q(un,{}),q(`button`,{class:`round-btn`,"aria-label":`Grown-ups`,onClick:()=>R(`parent`),children:q(ln,{})})]})]}),q(`div`,{class:`home-body`,children:[q(`section`,{class:`explorer-hero`,children:[q(`img`,{class:`explorer-landscape`,src:K(`island`),alt:``}),q(`div`,{class:`explorer-hero-copy`,children:[q(`h1`,{children:e?`Let’s explore!`:`Welcome back, explorer!`}),q(`p`,{children:`Count and play with ocean friends.`}),q(`div`,{class:`home-adventure-actions`,children:q(`button`,{class:`explorer-cta`,onClick:()=>{G(`tap`),R(`adventure`,`ocean-mission`)},children:[`Continue with Momo `,q(`span`,{"aria-hidden":`true`,children:`→`})]})})]}),q(tn,{pose:e?`wave`:`happy`})]}),q(`section`,{class:`explorer-games`,children:[q(`div`,{class:`games-group`,children:[q(`h2`,{children:`Learning games`}),q(`nav`,{class:`explorer-game-grid`,"aria-label":`Learning games`,children:rr.map(({route:e,label:r,spoken:i})=>q(`button`,{class:`explorer-game game-${e} learning-tile`,"data-module":e,"data-selected":t===e?`true`:void 0,"aria-label":r,onClick:()=>n(e,e,`prompts/open-${e}`,i),children:[q(`img`,{class:`learning-icon`,src:K(e),alt:``}),q(`span`,{children:r})]},e))})]}),q(`div`,{class:`games-group adventure-group`,children:[q(`h2`,{children:`Adventures`}),q(`nav`,{class:`explorer-game-grid explorer-adventure-grid`,"aria-label":`Adventures`,children:ir.filter(({route:e})=>e!==`stories`||r).map(({route:e,label:r,spoken:i,art:a})=>q(`button`,{class:`explorer-game game-${e} learning-tile adventure-tile`,"data-module":e,"data-selected":t===e?`true`:void 0,"aria-label":r,onClick:()=>n(e,e,`prompts/open-${e}`,i),children:[q(`img`,{class:`learning-icon`,src:K(a),alt:``}),q(`span`,{children:r})]},e))})]})]})]})]})})}var or=[`zero`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`];function sr(e=Math.random){let t=3+Math.floor(e()*7),n=3+Math.floor(e()*7);return{text:`What is ${or[t]} times ${or[n]}?`,answer:t*n}}function cr(e,t){return t.trim()!==``&&Number(t)===e.answer}var lr=[`progress`,`attempts`,`stars`,`badges`,`settings`,`storyProgress`,`collectibles`];async function ur(e){let t=new Uint8Array(await e.arrayBuffer()),n=``;for(let e=0;e<t.length;e++)n+=String.fromCharCode(t[e]);return`data:${e.type||`application/octet-stream`};base64,${btoa(n)}`}function dr(e){let[t,n]=e.split(`,`),r=/data:(.*?);base64/.exec(t)?.[1]??`application/octet-stream`,i=atob(n),a=new Uint8Array(i.length);for(let e=0;e<i.length;e++)a[e]=i.charCodeAt(e);return new Blob([a],{type:r})}async function fr(e=V){let t={};for(let n of lr)t[n]=await e.table(n).toArray();let n=await e.drawings.toArray();return t.drawings=await Promise.all(n.map(async e=>({...e,image:await ur(e.image),thumbnail:await ur(e.thumbnail)}))),{app:`little-explorer`,version:1,exportedAt:Date.now(),tables:t}}async function pr(e,t=V){if(e?.app!==`little-explorer`||e.version!==1)throw Error(`This is not a Little Explorer backup file.`);let n=[...lr,`drawings`];await t.transaction(`rw`,n,async()=>{for(let e of n)await t.table(e).clear();for(let n of lr)await t.table(n).bulkAdd(e.tables[n]??[]);let r=e.tables.drawings??[];await t.drawings.bulkAdd(r.map(e=>({...e,image:dr(e.image),thumbnail:dr(e.thumbnail)})))})}async function mr(e=V){await e.transaction(`rw`,[`progress`,`attempts`,`stars`,`badges`,`drawings`,`storyProgress`,`collectibles`],async()=>{await Promise.all([e.storyProgress.clear(),e.collectibles.clear(),e.progress.clear(),e.attempts.clear(),e.stars.clear(),e.badges.clear(),e.drawings.clear()])})}var hr=[{skill:`Alphabet recognition`,prefix:`abc-letter-`,total:26,unit:`letters`},{skill:`Letter tracing`,prefix:`trace-letter-`,total:26,unit:`letters`},{skill:`Missing letter`,prefix:`abc-missing-letter`,unit:`rounds`,attemptsId:`abc-missing-letter`},{skill:`Number recognition`,prefix:`math-meet-`,total:100,unit:`numbers`},{skill:`Counting`,prefix:`math-count`,unit:`rounds`,attemptsId:`math-count`},{skill:`Counting to 100`,prefix:`math-count100-row-`,total:10,unit:`rows of ten`},{skill:`Ocean addition`,prefix:`ocean-add-friends`,unit:`rounds`,attemptsId:`ocean-add-friends`},{skill:`Number order`,prefix:`math-train`,unit:`rounds`,attemptsId:`math-train`},{skill:`Number tracing`,prefix:`trace-number-`,total:10,unit:`numbers`},{skill:`Letter sounds`,prefix:`read-sound-`,total:26,unit:`sounds`},{skill:`Sounding out words`,prefix:`read-blend`,unit:`rounds`},{skill:`Word reading`,prefix:`read-match`,unit:`rounds`,attemptsId:`read-match`},{skill:`Drawing`,prefix:`drawing-`,unit:`pictures saved`}],gr=5,_r=.6;async function vr(){let e=await V.progress.where(`profileId`).equals(B).toArray(),t=await V.attempts.where(`profileId`).equals(B).toArray();return hr.map(n=>{let r=e.filter(e=>n.attemptsId?e.activityId===n.attemptsId:e.activityId.startsWith(n.prefix)),i=n.total?r.length:r.reduce((e,t)=>e+t.timesCompleted,0),a=null;if(n.attemptsId){let e=t.filter(e=>e.activityId===n.attemptsId);e.length>=gr&&(a=e.filter(e=>e.correct).length/e.length)}return{skill:n.skill,progress:n.total?`${i} of ${n.total} ${n.unit}`:`${i} ${n.unit}`,fraction:n.total?i/n.total:null,accuracy:a,needsPractice:a!=null&&a<_r}})}async function yr(e=7){let t=[];for(let n=0;n<e;n++){let e=new Date;e.setDate(e.getDate()-n),t.push({date:e,minutes:Math.round(await Et(e)/60)})}return t}var br=2e3;function xr({onPass:e}){let[t,n]=N(!1),[r,i]=N(()=>sr()),[a,o]=N(``),[s,c]=N(!1),l=F(null),u=F(void 0),d=()=>{l.current&&(l.current.style.transition=`transform ${br}ms linear`,l.current.style.transform=`scaleX(1)`),u.current=window.setTimeout(()=>n(!0),br)},f=()=>{window.clearTimeout(u.current),l.current&&(l.current.style.transition=`transform 150ms`,l.current.style.transform=`scaleX(0)`)},p=t=>{c(!1),t===`⌫`?o(e=>e.slice(0,-1)):t===`OK`?cr(r,a)?e():(c(!0),o(``),i(sr())):a.length<3&&o(e=>e+t)};return q(`div`,{class:`gate`,children:[q(`h1`,{children:`For grown-ups`}),t?q(E,{children:[q(`p`,{class:`question`,children:r.text}),q(`div`,{class:`answer-box`,"aria-live":`polite`,children:a||` `}),s&&q(`p`,{class:`muted`,children:`Not quite. Here's a new one.`}),q(`div`,{class:`keypad`,children:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`0`,`⌫`,`OK`].map(e=>q(`button`,{onClick:()=>p(e),style:e===`OK`?{gridColumn:`span 2`}:void 0,children:e},e))})]}):q(E,{children:[q(`p`,{class:`muted`,children:`Press and hold the button to continue.`}),q(`button`,{class:`hold-btn`,onPointerDown:d,onPointerUp:f,onPointerLeave:f,onPointerCancel:f,children:[q(`div`,{class:`fill`,ref:l}),q(`span`,{children:`Hold for 2 seconds`})]})]})]})}function Sr({on:e,onChange:t,label:n}){return q(`button`,{class:`toggle`,"aria-pressed":e,"aria-label":n,onClick:()=>t(!e),children:e?`On`:`Off`})}function Cr(){let e=wt(),[t,n]=N(()=>At());return P(()=>jt(()=>n(At())),[]),kt()?q(E,{children:[q(`div`,{class:`row`,children:[q(`span`,{children:[`Voice`,q(`small`,{children:t.length===0?`No English voice found on this device. Install one in the phone settings (Text-to-speech).`:`Voices marked "offline" also work without internet. Recorded clips, when added, replace this voice.`})]}),q(`select`,{"aria-label":`Voice`,value:e.voiceURI??``,onChange:e=>Ct({voiceURI:e.target.value||null}),children:[q(`option`,{value:``,children:`Automatic`}),t.map(e=>q(`option`,{value:e.uri,children:[e.name,` (`,e.lang,e.local?`, offline`:`, needs internet`,`)`]},e.uri))]})]}),q(`div`,{class:`row`,children:[q(`span`,{children:`Speaking speed`}),q(`span`,{style:{display:`flex`,gap:`8px`},children:[q(`select`,{"aria-label":`Speaking speed`,value:e.speechRate,onChange:e=>Ct({speechRate:Number(e.target.value)}),children:[q(`option`,{value:.75,children:`Slow`}),q(`option`,{value:.9,children:`Normal`}),q(`option`,{value:1.05,children:`Fast`})]}),q(`button`,{class:`pill-btn primary`,onClick:()=>Rt(`Hi! I'm Momo. Let's count: one, two, three!`),children:`Test voice`})]})]})]}):q(`div`,{class:`row`,children:q(`span`,{children:[`Voice`,q(`small`,{children:`This browser has no built-in voice. Recorded clips will still play.`})]})})}function wr(){let e=wt(),[t,n]=N(0),[r,i]=N([]),[a,o]=N([]),[s,c]=N(null),[l,u]=N(``),d=F(null),f=async()=>{n(await on()),i(await vr()),o(await yr(7)),c(navigator.storage?.persisted?await navigator.storage.persisted():!1)};P(()=>{f()},[]);let p=async()=>{let e=await fr(),t=new Blob([JSON.stringify(e)],{type:`application/json`}),n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=`little-explorer-backup-${new Date().toISOString().slice(0,10)}.json`,n.click(),URL.revokeObjectURL(n.href),u(`Backup saved to your downloads.`)},m=async e=>{try{await pr(JSON.parse(await e.text())),u(`Backup restored.`),await f()}catch(e){u(e instanceof Error?e.message:`Could not read that file.`)}};return q(E,{children:[q(`h1`,{children:`Grown-ups`}),q(`h2`,{children:`Play time`}),q(`div`,{class:`panel`,children:[q(`div`,{class:`row`,children:[q(`span`,{children:[`Today`,q(`small`,{children:[`Target: `,e.dailyTargetMinutes,` minutes (a guide only)`]})]}),q(`strong`,{children:[a[0]?.minutes??0,` min`]})]}),q(`div`,{class:`row week`,children:a.slice().reverse().map(t=>q(`span`,{class:`day`,children:[q(`span`,{class:`bar`,style:{height:`${Math.min(100,t.minutes/Math.max(1,e.dailyTargetMinutes)*100)}%`}}),q(`small`,{children:t.date.toLocaleDateString(void 0,{weekday:`short`})}),q(`small`,{children:t.minutes})]},t.date.toDateString()))})]}),q(`h2`,{children:`Progress`}),q(`div`,{class:`panel`,children:[q(`div`,{class:`row`,children:[q(`span`,{children:`Stars collected`}),q(`strong`,{children:t})]}),r.map(e=>q(`div`,{class:`row`,children:[q(`span`,{children:[e.skill,e.needsPractice&&q(`small`,{class:`practice`,children:`Could use more practice`})]}),q(`span`,{class:`skill-progress`,children:[e.fraction!=null&&q(`span`,{class:`meter`,"aria-hidden":`true`,children:q(`span`,{style:{width:`${Math.round(e.fraction*100)}%`}})}),q(`span`,{children:e.progress}),e.accuracy!=null&&q(`small`,{children:[Math.round(e.accuracy*100),`% right`]})]})]},e.skill))]}),q(`h2`,{children:`Settings`}),q(`div`,{class:`panel`,children:[q(`div`,{class:`row`,children:[q(`span`,{children:`Sounds and voice`}),q(Sr,{label:`Sounds and voice`,on:e.soundOn,onChange:e=>Ct({soundOn:e})})]}),q(Cr,{}),q(`div`,{class:`row`,children:[q(`span`,{children:[`Bedtime mode`,q(`small`,{children:`Calm colors, no motion, no confetti or party sounds`})]}),q(Sr,{label:`Bedtime mode`,on:e.bedtimeMode,onChange:e=>Ct({bedtimeMode:e})})]}),q(`div`,{class:`row`,children:[q(`span`,{children:[`Background music`,q(`small`,{children:`Music will be added later`})]}),q(Sr,{label:`Background music`,on:e.musicOn,onChange:e=>Ct({musicOn:e})})]}),q(`div`,{class:`row`,children:[q(`span`,{children:[`Daily play target`,q(`small`,{children:`A guide for you. Your child is never locked out.`})]}),q(`select`,{"aria-label":`Daily play target`,value:e.dailyTargetMinutes,onChange:e=>Ct({dailyTargetMinutes:Number(e.target.value)}),children:[10,15,20,30,45].map(e=>q(`option`,{value:e,children:[e,` minutes`]},e))})]})]}),q(`h2`,{children:`Keep progress safe`}),q(`div`,{class:`panel`,children:[q(`div`,{class:`row`,children:[q(`span`,{children:[`Protected storage`,q(`small`,{children:s?`On. The browser will not clear progress to save space.`:`Off. The browser may clear progress if the device runs low on space.`})]}),!s&&q(`button`,{class:`pill-btn primary`,onClick:async()=>c(await _t()),children:`Turn on`})]}),q(`div`,{class:`row`,children:[q(`span`,{children:[`Backup`,q(`small`,{children:`Clearing Chrome's data deletes progress. Save a backup file now and then.`})]}),q(`span`,{style:{display:`flex`,gap:`8px`},children:[q(`button`,{class:`pill-btn primary`,onClick:p,children:`Save backup`}),q(`button`,{class:`pill-btn`,onClick:()=>d.current?.click(),children:`Restore`}),q(`input`,{ref:d,type:`file`,accept:`application/json,.json`,hidden:!0,onChange:e=>{let t=e.target.files?.[0];t&&confirm(`Replace all current progress with this backup?`)&&m(t)}})]})]}),q(`div`,{class:`row`,children:[q(`span`,{children:[`Reset learning progress`,q(`small`,{children:`Deletes stars, progress and saved drawings. Settings are kept.`})]}),q(`button`,{class:`pill-btn danger`,onClick:async()=>{confirm(`Delete all stars, progress and drawings? This cannot be undone.`)&&(await mr(),u(`Progress reset.`),await f())},children:`Reset`})]})]}),l&&q(`p`,{class:`muted`,role:`status`,children:l})]})}function Tr(){let[e,t]=N(!1);return q(`div`,{class:`screen parent`,children:[q(`div`,{class:`topbar`,children:q(dn,{})}),e?q(wr,{}):q(xr,{onPass:()=>t(!0)})]})}var Er=[{emoji:`🍎`,one:`apple`,many:`apples`},{emoji:`🍌`,one:`banana`,many:`bananas`},{emoji:`🐟`,one:`fish`,many:`fish`},{emoji:`🐱`,one:`cat`,many:`cats`},{emoji:`⭐`,one:`star`,many:`stars`},{emoji:`🚗`,one:`car`,many:`cars`},{emoji:`🎈`,one:`balloon`,many:`balloons`},{emoji:`🐤`,one:`chick`,many:`chicks`},{emoji:`🌸`,one:`flower`,many:`flowers`},{emoji:`🦆`,one:`duck`,many:`ducks`}],Dr=[`zero`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`,`eleven`,`twelve`,`thirteen`,`fourteen`,`fifteen`,`sixteen`,`seventeen`,`eighteen`,`nineteen`,`twenty`],Or=[{word:`cat`,emoji:`🐱`},{word:`hat`,emoji:`🎩`},{word:`bat`,emoji:`🦇`},{word:`rat`,emoji:`🐀`},{word:`van`,emoji:`🚐`},{word:`pig`,emoji:`🐷`},{word:`dog`,emoji:`🐶`},{word:`fox`,emoji:`🦊`},{word:`box`,emoji:`📦`},{word:`sun`,emoji:`☀️`},{word:`bug`,emoji:`🐛`},{word:`cup`,emoji:`🥤`},{word:`hen`,emoji:`🐔`},{word:`pen`,emoji:`🖊️`},{word:`bed`,emoji:`🛏️`},{word:`web`,emoji:`🕸️`}],kr=[...Or,{word:`ball`,emoji:`⚽`},{word:`fish`,emoji:`🐟`},{word:`moon`,emoji:`🌙`},{word:`tree`,emoji:`🌳`},{word:`apple`,emoji:`🍎`},{word:`duck`,emoji:`🦆`},{word:`cake`,emoji:`🎂`},{word:`star`,emoji:`⭐`}],Ar=[{word:`cat`,emoji:`🐱`},{word:`hat`,emoji:`🎩`},{word:`bat`,emoji:`🦇`},{word:`rat`,emoji:`🐀`},{word:`van`,emoji:`🚐`},{word:`pan`,emoji:`🍳`},{word:`can`,emoji:`🥫`},{word:`pig`,emoji:`🐷`},{word:`dog`,emoji:`🐶`},{word:`fox`,emoji:`🦊`},{word:`box`,emoji:`📦`},{word:`sun`,emoji:`☀️`},{word:`bug`,emoji:`🐛`},{word:`cup`,emoji:`🥤`},{word:`bus`,emoji:`🚌`},{word:`hen`,emoji:`🐔`},{word:`pen`,emoji:`🖊️`},{word:`bed`,emoji:`🛏️`},{word:`web`,emoji:`🕸️`},{word:`net`,emoji:`🥅`},{word:`egg`,emoji:`🥚`},{word:`leg`,emoji:`🦵`},{word:`ant`,emoji:`🐜`},{word:`frog`,emoji:`🐸`},{word:`crab`,emoji:`🦀`},{word:`drum`,emoji:`🥁`},{word:`flag`,emoji:`🚩`},{word:`ship`,emoji:`🚢`},{word:`fish`,emoji:`🐟`},{word:`duck`,emoji:`🦆`},{word:`sock`,emoji:`🧦`},{word:`chick`,emoji:`🐥`},{word:`milk`,emoji:`🥛`},{word:`tent`,emoji:`⛺`},{word:`hand`,emoji:`✋`},{word:`bell`,emoji:`🔔`},{word:`star`,emoji:`⭐`},{word:`snail`,emoji:`🐌`},{word:`clock`,emoji:`🕰️`},{word:`lips`,emoji:`👄`},{word:`shell`,emoji:`🐚`}];function jr(e,t=Math.random){return e[Math.floor(t()*e.length)]}function Mr(e,t=Math.random){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}function Nr(e,t,n=Math.random){return e+Math.floor(n()*(t-e+1))}function Pr(e,t,n,r=Math.random){return Mr([e,...Mr(t.filter(t=>t!==e),r).slice(0,n-1)],r)}function Fr(e=10,t=Math.random,n=1){let r=Nr(n,e,t),i=[r-2,r-1,r+1,r+2].filter(t=>t>=n&&t<=e);return{n:r,thing:jr(Er,t),options:Pr(r,i,3,t)}}function Ir(e=10,t=5,n=Math.random){let r=Nr(1,e-t+1,n),i=Array.from({length:t},(e,t)=>r+t),a=Nr(1,t-1,n),o=i[a],s=[o-2,o-1,o+1,o+2].filter(t=>t>=1&&t<=e);return{cars:i.map((e,t)=>t===a?null:e),answer:o,options:Pr(o,s,3,n)}}var Lr=`abcdefghijklmnopqrstuvwxyz`.split(``);function Rr(e=Math.random){let t=jr(kr,e),n=Nr(0,t.word.length-1,e),r=t.word[n];return{word:t,index:n,answer:r,options:Mr([r,...Mr(Lr.filter(e=>!t.word.includes(e)),e).slice(0,2)],e)}}function zr(e,t){let n=0;e.slice(-2)===t.slice(-2)&&(n+=3),e[0]===t[0]&&(n+=2),e.length===t.length&&(n+=1);for(let r of new Set(e))t.includes(r)&&(n+=1);return n}function Br(e,t=Math.random){let n=[];return()=>(n.length===0&&(n=Mr(e,t)),n.pop())}var Vr=Br(Ar);function Hr(e=Math.random,t=Vr){let n=t();return{word:n,options:Mr([n,...Mr(Mr(Ar.filter(e=>e!==n),e).sort((e,t)=>zr(n.word,t.word)-zr(n.word,e.word)).slice(0,4),e).slice(0,2)],e)}}function Ur(e){if(e===100)return`one hundred`;if(Number.isInteger(e)&&e>20&&e<100){let t=[`twenty`,`thirty`,`forty`,`fifty`,`sixty`,`seventy`,`eighty`,`ninety`],n=e%10,r=t[Math.floor(e/10)-2];return n?`${r}-${Dr[n]}`:r}return Dr[e]??String(e)}var Wr=[{id:`drawing`,name:`Drawing`},{id:`math`,name:`Numbers`},{id:`abc`,name:`ABC`},{id:`reading`,name:`Reading`}];function Gr(){let[e,t]=N(null),[n,r]=N(null),[i,a]=N(null);if(P(()=>{kn().then(async()=>{let e=await V.badges.where(`profileId`).equals(B).toArray();t(new Set(e.map(e=>e.badgeId))),r(await Dn())}),U(`prompts/rewards`,`Here are your badges! Tap one to see it.`)},[]),!e||!n)return q(`div`,{class:`screen activity-theme theme-rewards rewards-screen`,children:q(fn,{})});let o=new Set(vn.map(e=>e.id)),s=t=>e.has(o.has(t.id)?bn(t.id):t.id),c=e=>s(e)?`got`:gn(e,n).almost?`almost`:`locked`,l=e=>{G(`tap`),a(e);let t=gn(e,n);s(e)?U(`prompts/badge-${e.id}`,`${e.name}! ${e.description}`):U(`prompts/badge-hint-${e.id}`,`${e.hint} ${Ur(t.need-t.done)} more to go!`)},u=(e,t,r,i)=>{let a=t.filter(s).length;return q(`section`,{class:`shelf ${r}`,"aria-label":e,children:[q(`div`,{class:`shelf-head`,children:[q(`h2`,{children:e}),q(`div`,{class:`shelf-count`,"aria-label":`${a} of ${t.length} badges collected`,children:[q(`span`,{class:`shelf-dots`,"aria-hidden":`true`,children:t.map(e=>q(`span`,{class:s(e)?`on`:``},e.id))}),q(`strong`,{"aria-hidden":`true`,children:[a,` / `,t.length]})]})]}),i&&q(`p`,{class:`shelf-note`,children:i}),q(`div`,{class:`badges`,children:t.map(e=>{let t=c(e);return q(`button`,{class:`badge ${t}`,"aria-label":`${e.name}. ${t===`got`?`Collected.`:t===`almost`?`Almost there!`:`Not yet.`}`,onClick:()=>l(e),children:[t===`got`&&q(`span`,{class:`badge-check`,"aria-hidden":`true`,children:`✓`}),t===`almost`&&q(`span`,{class:`badge-flag`,"aria-hidden":`true`,children:`Almost!`}),q(`span`,{class:`badge-medal`,"aria-hidden":`true`,children:q(`span`,{class:`badge-emoji`,children:e.emoji})}),q(`span`,{class:`badge-name`,children:e.name}),t!==`got`&&q(Kr,{badge:e,stats:n})]},e.id)})})]})};return q(`div`,{class:`screen activity-theme theme-rewards rewards-screen`,children:[q(fn,{}),q(`h1`,{class:`menu-title`,children:`My badges`}),q(`div`,{class:`shelf-scroll`,children:[u(`This week`,vn,`weekly`,`New challenges every Monday!`),u(`My collection`,hn,`forever`)]}),i&&q(qr,{badge:i,got:s(i),stats:n,onClose:()=>a(null)})]})}function Kr({badge:e,stats:t}){let{done:n,need:r}=gn(e,t);return e.id===`explorer`?q(`span`,{class:`badge-progress games`,"aria-label":`${n} of ${r} games played`,children:Wr.map(e=>q(`img`,{class:t.modulesPlayed.has(e.id)?`on`:``,src:K(e.id),alt:``,draggable:!1},e.id))}):r<=5?q(`span`,{class:`badge-progress pips`,"aria-label":`${n} of ${r}`,children:Array.from({length:r},(e,t)=>q(`span`,{class:t<n?`on`:``},t))}):q(`span`,{class:`badge-progress bar`,"aria-label":`${n} of ${r} stars`,children:[q(`span`,{class:`bar-track`,children:q(`span`,{class:`bar-fill`,style:{width:`${n/r*100}%`}})}),q(`span`,{class:`bar-text`,children:[n,` / `,r,` ⭐`]})]})}function qr({badge:e,got:t,stats:n,onClose:r}){let{done:i,need:a}=gn(e,n),o=a-i;return q(`div`,{class:`badge-detail`,role:`dialog`,"aria-label":e.name,onClick:r,children:q(`div`,{class:`badge-detail-card ${t?`got`:`locked`}`,onClick:e=>e.stopPropagation(),children:[q(`span`,{class:`badge-medal big`,"aria-hidden":`true`,children:q(`span`,{class:`badge-emoji`,children:e.emoji})}),q(`h2`,{children:e.name}),q(`p`,{children:t?e.description:e.hint}),!t&&q(Kr,{badge:e,stats:n}),q(`p`,{class:`badge-detail-left`,children:t?`You got it! 🎉`:`${o} more to go!`}),q(`button`,{class:`big-btn`,onClick:r,children:`👍 OK`})]})})}var Jr=[{hex:`#E53935`,name:`red`},{hex:`#FB8C00`,name:`orange`},{hex:`#FDD835`,name:`yellow`},{hex:`#7CB342`,name:`light green`},{hex:`#2E7D32`,name:`green`},{hex:`#26A69A`,name:`teal`},{hex:`#29B6F6`,name:`light blue`},{hex:`#1E40AF`,name:`blue`},{hex:`#8E24AA`,name:`purple`},{hex:`#B39DDB`,name:`lilac`},{hex:`#F06292`,name:`pink`},{hex:`#FFCCBC`,name:`peach`},{hex:`#D7B98E`,name:`tan`},{hex:`#795548`,name:`brown`},{hex:`#9E9E9E`,name:`grey`},{hex:`#212121`,name:`black`},{hex:`#FFFFFF`,name:`white`}];function Yr({color:e,onPick:t}){return q(`div`,{class:`palette`,role:`radiogroup`,"aria-label":`Colors`,children:Jr.map(n=>q(`button`,{role:`radio`,"aria-checked":e===n.hex,"aria-label":n.name,class:`swatch ${e===n.hex?`on`:``}`,style:{background:n.hex},onClick:()=>t(n.hex)},n.hex))})}function Xr(e,t=`image/png`,n){return new Promise((r,i)=>e.toBlob(e=>e?r(e):i(Error(`Could not save picture`)),t,n))}async function Zr(e){let t=document.createElement(`canvas`),n=240/Math.max(e.width,e.height);return t.width=Math.round(e.width*n),t.height=Math.round(e.height*n),t.getContext(`2d`).drawImage(e,0,0,t.width,t.height),Xr(t,`image/jpeg`,.8)}async function Qr(e,t){await V.drawings.add({profileId:B,source:t,image:await Xr(e),thumbnail:await Zr(e),createdAt:Date.now()});let n=`drawing-${t}`;await En(n,`drawing`),await Tn(n)}async function $r(e,t,n){let r=e.cloneNode(!0);r.setAttribute(`width`,String(t)),r.setAttribute(`height`,String(n)),r.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`);let i=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(r)],{type:`image/svg+xml`}));try{let e=new Image;e.src=i,await e.decode();let r=document.createElement(`canvas`);return r.width=t,r.height=n,r.getContext(`2d`).drawImage(e,0,0,t,n),r}finally{URL.revokeObjectURL(i)}}var ei=[{px:6,label:`Thin brush`},{px:16,label:`Medium brush`},{px:32,label:`Thick brush`}],ti=2.5,ni=50;function ri(e,t){if(e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.lineWidth=t.size,e.strokeStyle=t.erase?`#FFFFFF`:t.color,e.fillStyle=e.strokeStyle,t.pts.length===1)e.beginPath(),e.arc(t.pts[0][0],t.pts[0][1],t.size/2,0,Math.PI*2),e.fill();else{e.beginPath(),e.moveTo(t.pts[0][0],t.pts[0][1]);for(let n=1;n<t.pts.length;n++)e.lineTo(t.pts[n][0],t.pts[n][1]);e.stroke()}e.restore()}function ii(){let e=F(null),t=F(null),n=F([]),r=F([]),i=F(null),[a,o]=N(Jr[0].hex),[s,c]=N(ei[1].px),[l,u]=N(!1),[d,f]=N(!1),[p,m]=N(!1),[,h]=N(0),g=()=>e.current.getContext(`2d`),_=()=>{let r=e.current;if(!r)return;let i=g();i.setTransform(1,0,0,1,0,0),i.fillStyle=`#FFFFFF`,i.fillRect(0,0,r.width,r.height),t.current&&i.drawImage(t.current,0,0);let a=r.width/r.clientWidth;i.setTransform(a,0,0,a,0,0),n.current.forEach(e=>ri(i,e))};P(()=>{U(`prompts/free-draw`,`Draw anything you like!`);let n=e.current,r=()=>{if(!n.isConnected)return;let e=Math.min(window.devicePixelRatio||1,2),r=Math.round(n.clientWidth*e),i=Math.round(n.clientHeight*e);(n.width!==r||n.height!==i)&&(n.width=r,n.height=i,t.current=null,_())};r();let i=new ResizeObserver(r);return i.observe(n),()=>i.disconnect()},[]);let v=t=>{let n=e.current.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]},y=t=>{if(!t.isPrimary)return;e.current.setPointerCapture(t.pointerId),i.current={color:a,size:l?s*ti:s,erase:l,pts:[v(t)]};let n=e.current.width/e.current.clientWidth,r=g();r.setTransform(n,0,0,n,0,0),ri(r,i.current),m(!1)},b=e=>{let t=i.current;if(!t||!e.isPrimary)return;let n=g();for(let r of e.getCoalescedEvents?.()??[e]){let e=v(r),i=t.pts[t.pts.length-1];t.pts.push(e),n.save(),n.lineCap=`round`,n.lineWidth=t.size,n.strokeStyle=t.erase?`#FFFFFF`:t.color,n.beginPath(),n.moveTo(i[0],i[1]),n.lineTo(e[0],e[1]),n.stroke(),n.restore()}},x=()=>{let a=i.current;if(a){if(i.current=null,n.current.push(a),r.current=[],n.current.length>ni){let r=e.current;t.current||(t.current=document.createElement(`canvas`),t.current.width=r.width,t.current.height=r.height);let i=t.current.getContext(`2d`),a=r.width/r.clientWidth;i.setTransform(a,0,0,a,0,0),ri(i,n.current.shift())}h(e=>e+1)}},S=()=>{let e=n.current.pop();e&&(r.current.push(e),G(`tap`),_(),h(e=>e+1))},C=()=>{let e=r.current.pop();e&&(n.current.push(e),G(`tap`),_(),h(e=>e+1))},w=()=>{d?(f(!1),n.current=[],r.current=[],t.current=null,_(),h(e=>e+1)):(f(!0),U(`prompts/clear-sure`,`Tap again to start a new picture.`),setTimeout(()=>f(!1),3e3))},T=async()=>{p||(await Qr(e.current,`free`),m(!0),G(`star`),U(`prompts/saved`,`Your picture is saved!`))},ee=n.current.length===0&&!t.current;return q(Bn,{route:`drawing`,right:q(un,{}),class:`draw-screen`,children:[q(`div`,{class:`draw-layout`,children:[q(`div`,{class:`tool-col`,children:[ei.map(e=>q(`button`,{class:`tool ${s===e.px?`on`:``}`,"aria-label":l?e.label.replace(`brush`,`eraser`):e.label,"aria-pressed":s===e.px,onClick:()=>{c(e.px),G(`tap`)},children:q(`span`,{class:`dot ${l?`erase`:``}`,style:{width:`${e.px}px`,height:`${e.px}px`,background:l?`#fff`:a}})},e.px)),q(`button`,{class:`tool ${l?`on`:``}`,"aria-label":`Eraser`,"aria-pressed":l,onClick:()=>u(!0),children:q(Nn,{name:`eraser`})})]}),q(`canvas`,{ref:e,class:`draw-canvas`,onPointerDown:y,onPointerMove:b,onPointerUp:x,onPointerCancel:x,"aria-label":`Drawing paper`}),q(`div`,{class:`tool-col`,children:[q(`button`,{class:`tool`,"aria-label":`Undo`,disabled:n.current.length===0,onClick:S,children:q(Nn,{name:`undo`})}),q(`button`,{class:`tool`,"aria-label":`Redo`,disabled:r.current.length===0,onClick:C,children:q(Nn,{name:`redo`})}),q(`button`,{class:`tool ${d?`warn`:``}`,"aria-label":d?`Tap again to clear`:`New picture`,onClick:w,children:q(Nn,{name:`clear`})}),q(`button`,{class:`tool save ${p?`on`:``}`,"aria-label":p?`Saved`:`Save picture`,disabled:ee,onClick:()=>void T(),children:q(Nn,{name:p?`saved`:`save`})})]})]}),q(Yr,{color:l?``:a,onPick:e=>{o(e),u(!1),G(`tap`)}})]})}var ai={dolphin:{description:`Bottlenose dolphin: grey back and pale belly.`,colors:[`grey`,`white`]},whale:{description:`Humpback whale: dark grey back with a paler underside and flippers.`,colors:[`black`,`grey`,`white`]},octopus:{description:`Common octopus: rusty brown in this example. Octopuses can change color to blend in.`,colors:[`brown`,`orange`,`tan`]},toucan:{description:`Toco toucan: black feathers, white throat, and an orange bill with a black tip.`,colors:[`black`,`white`,`orange`]},yak:{description:`Domestic yak: dark brown to black shaggy hair and pale horns in this example.`,colors:[`brown`,`black`,`grey`]},camel:{description:`Bactrian camel: sandy tan coat, with darker hair on the two humps and neck.`,colors:[`tan`,`brown`]},fish:{description:`Ocellaris clownfish: orange with three white bands edged in black.`,colors:[`orange`,`white`,`black`]},butterfly:{description:`Monarch butterfly: orange wings with black veins and white spots along the edges.`,colors:[`orange`,`black`,`white`]}};function oi(e,t,n){let r=new Int16Array(t*n).fill(-1),i=new Int32Array(r.length),a=0;for(let n=0;n<r.length;n++){if(r[n]!==-1||e[n*4+3]>=105)continue;r[n]=a,i[0]=n;let o=1;for(let e=0;e<o;e++){let n=i[e];n%t>0&&s(n-1),n%t<t-1&&s(n+1),n>=t&&s(n-t),n<r.length-t&&s(n+t)}a++;function s(t){r[t]!==-1||e[t*4+3]>=105||(r[t]=a,i[o++]=t)}}return r}var si={dolphin:[[180,129,`back`],[173,164,`flipper`],[298,204,`tail`]],whale:[[207,133,`body`],[199,179,`flipper`],[297,96,`tail`]],octopus:[[222,91,`mantle`]],toucan:[[139,61,`bill`],[202,124,`throat`],[253,149,`wing`],[236,187,`foot`]],yak:[[209,148,`shaggy coat`],[147,146,`face`],[142,243,`hoof`]],camel:[[226,79,`hump`],[291,207,`leg`],[111,74,`head`]],fish:[[222,126,`body`],[165,155,`stripe`],[113,148,`tail`],[293,153,`head`]],house:[[193,200,`door`],[116,155,`wall`],[211,115,`window`]],flower:[[199,96,`flower`],[200,241,`pot`],[148,160,`leaf`]],car:[[212,162,`door`],[192,111,`window`],[194,192,`wheel`]],butterfly:[[134,113,`wing`],[261,112,`wing`],[173,191,`wing`]],rainbow:[[200,95,`rainbow stripe`],[200,109,`rainbow stripe`],[125,217,`cloud`]]};function Y(e,t){return{id:e,tag:`path`,attrs:{d:t}}}function X(e,t,n,r,i){return{id:e,tag:`ellipse`,attrs:{cx:t,cy:n,rx:r,ry:i}}}function ci(e,t,n){return{...X(e,t,n,5,7),fixed:`#5A4333`}}var li=Y(`waves`,`M8 241 Q50 220 97 241 T191 241 T285 241 T392 241 L392 280 Q392 292 377 292 H23 Q8 292 8 280 Z`),ui=Y(`land`,`M8 238 Q93 198 195 236 Q295 204 392 238 L392 280 Q392 292 377 292 H23 Q8 292 8 280 Z`);function di(e){let t=e=>Math.round(e*10)/10,n=124+e*21.7,r=122+68*Math.sqrt(1-((n-200)/96)**2)-3,i=(n-200)/76,a=n+i*46+(e%2==0?-6:6),o=236-Math.abs(i)*14,s=n+i*14+(e%2==0?9:-9),c=(e,t)=>{let n=Math.hypot(e,t);return[e/n,t/n]},[l,u]=c(s-n,206-r),[d,f]=c(a-s,o-206),p=[-u,l],m=[-f,d],h=c(p[0]+m[0],p[1]+m[1]),g=7.5,_=[n+p[0]*10,r+p[1]*10],v=[n-p[0]*10,r-p[1]*10],y=[a+m[0]*5,o+m[1]*5],b=[a-m[0]*5,o-m[1]*5],x=[s+h[0]*g,206+h[1]*g],S=[s-h[0]*g,206-h[1]*g];return Y(`arm-${e}`,`M${t(_[0])} ${t(_[1])} Q${t(x[0])} ${t(x[1])} ${t(y[0])} ${t(y[1])} A5 5 0 0 0 ${t(b[0])} ${t(b[1])} Q${t(S[0])} ${t(S[1])} ${t(v[0])} ${t(v[1])} Z`)}var fi=Array.from({length:8},(e,t)=>di(t)),pi=[{id:`whale`,name:`Mudge the whale`,emoji:`🐋`,regions:[li,Y(`tail`,`M285 151 Q307 109 357 108 Q362 137 330 157 Q355 158 368 184 Q319 198 282 177 Z`),X(`body`,184,153,110,68),Y(`belly`,`M78 170 Q155 208 293 166 Q277 216 192 221 Q105 221 78 170 Z`),Y(`flipper`,`M193 164 Q218 179 239 173 Q231 206 207 207 Q192 198 193 164 Z`),Y(`spray`,`M144 84 Q111 65 129 51 Q142 46 149 69 Q157 33 173 44 Q187 57 153 85 Z`),ci(`eye`,118,148),Y(`smile`,`M100 164 Q115 180 132 164`)]},{id:`octopus`,name:`Octopus`,emoji:`🐙`,regions:[li,...fi,X(`head`,200,122,96,68),ci(`left-eye`,172,124),ci(`right-eye`,228,124),X(`left-cheek`,149,144,12,7),X(`right-cheek`,251,144,12,7),Y(`smile`,`M186 145 Q200 163 214 145`),X(`bubble`,322,80,13,13),X(`small-bubble`,344,52,8,8)]},{id:`toucan`,name:`Tango the toucan`,emoji:`🐦`,regions:[Y(`branch`,`M21 222 Q136 211 284 210 L377 199 L381 223 Q251 247 25 247 Z`),Y(`tail`,`M235 148 Q280 151 330 187 Q314 209 268 196 L222 177 Z`),X(`body`,211,151,65,61),X(`wing`,232,159,35,30),X(`head`,172,99,56,52),Y(`beak`,`M137 84 Q36 60 32 127 Q86 148 142 121 Q159 105 137 84 Z`),Y(`beak-tip`,`M73 86 Q36 89 32 127 Q47 135 72 136 Q60 115 73 86 Z`),ci(`eye`,168,92),X(`left-foot`,173,213,16,8),X(`right-foot`,205,216,16,8),Y(`leaf`,`M321 211 Q329 171 369 169 Q367 204 321 211 Z`)]},{id:`yak`,name:`Yak`,emoji:`🐂`,regions:[ui,Y(`mountain`,`M235 181 L309 52 L377 189 Z`),Y(`snowcap`,`M286 92 L309 52 L334 102 L320 93 L310 103 L299 91 Z`),X(`hind-leg`,254,215,17,26),X(`front-leg`,149,219,17,24),X(`fluffy-coat`,211,163,86,58),Y(`left-horn`,`M112 109 Q57 110 54 66 Q74 93 115 88 Z`),Y(`right-horn`,`M151 91 Q184 92 199 64 Q201 103 166 112 Z`),X(`head`,132,133,55,52),Y(`fringe`,`M80 128 Q77 88 131 81 Q178 81 180 120 Q156 112 145 129 Q132 111 117 130 Q102 120 80 128 Z`),X(`muzzle`,130,157,30,19),ci(`left-eye`,109,136),ci(`right-eye`,150,136),Y(`smile`,`M120 157 Q130 167 141 157`)]},{id:`camel`,name:`Camel`,emoji:`🐪`,regions:[ui,X(`sun`,323,61,25,25),Y(`hind-leg`,`M243 162 L269 164 L259 225 Q254 240 236 235 L240 222 Z`),Y(`front-leg`,`M159 164 L183 164 L180 228 Q176 242 159 238 L155 230 Z`),Y(`body`,`M130 162 Q145 156 146 128 Q148 97 172 102 Q186 103 192 130 Q197 146 214 139 Q225 95 254 111 Q278 118 282 143 Q308 153 291 179 Q272 201 211 193 Q158 197 130 162 Z`),Y(`neck`,`M150 174 Q126 169 117 150 L103 103 L123 83 Q137 96 138 119 Q144 141 164 146 Z`),X(`ear`,124,76,9,16),X(`head`,105,95,34,22),X(`muzzle`,81,104,20,13),ci(`eye`,109,90),Y(`smile`,`M72 106 Q83 114 95 106`)]}],mi=(e=`bg`)=>({id:e,tag:`rect`,attrs:{x:2,y:2,width:396,height:296,rx:16}});function hi(e,t,n,r,i){let a=r-i;return{id:`band${e}`,tag:`path`,attrs:{d:`M ${t-r} ${n} A ${r} ${r} 0 0 1 ${t+r} ${n} L ${t+a} ${n} A ${a} ${a} 0 0 0 ${t-a} ${n} Z`}}}function gi(e,t,n){return{id:e,tag:`path`,attrs:{d:`M ${t} ${n} a 18 18 0 0 1 22 -22 a 24 24 0 0 1 44 0 a 18 18 0 0 1 22 22 Z`}}}var _i={id:`dolphin`,name:`Dolphin`,emoji:`🐬`,regions:[mi(`sea`),{id:`wave`,tag:`path`,attrs:{d:`M3 238 Q55 214 108 238 T213 238 T318 238 T397 238 L397 282 Q397 297 380 297 H20 Q3 297 3 282 Z`}},{id:`dolphin`,tag:`path`,attrs:{d:`M55 164 Q71 152 91 145 Q111 99 173 99 Q191 64 232 61 Q218 76 223 104 Q276 121 299 167 Q326 140 358 151 Q343 169 323 181 Q347 190 357 215 Q321 212 298 195 Q276 180 258 163 Q227 180 203 180 Q204 203 226 218 Q189 222 169 186 Q124 184 98 166 Q79 176 55 174 Z`}},{id:`eye`,tag:`circle`,attrs:{cx:119,cy:140,r:7},fixed:`#5A4333`},{id:`bubble1`,tag:`circle`,attrs:{cx:56,cy:122,r:10}},{id:`bubble2`,tag:`circle`,attrs:{cx:77,cy:101,r:6}}]},vi=[_i,...pi,{id:`fish`,name:`Clownfish`,emoji:`🐟`,regions:[mi(`sea`),{id:`sand`,tag:`path`,attrs:{d:`M2 250 Q100 230 200 250 T398 245 L398 282 Q398 298 382 298 L18 298 Q2 298 2 282 Z`}},{id:`tail`,tag:`polygon`,attrs:{points:`275,150 345,95 335,150 345,205`}},{id:`body`,tag:`ellipse`,attrs:{cx:190,cy:150,rx:100,ry:62}},{id:`fin-top`,tag:`path`,attrs:{d:`M160 92 Q190 45 235 98 Z`}},{id:`fin-side`,tag:`path`,attrs:{d:`M185 160 Q215 150 225 185 Q200 190 185 160 Z`}},{id:`stripe`,tag:`path`,attrs:{d:`M240 100 Q258 150 240 200 L222 205 Q240 150 222 96 Z`}},{id:`eye`,tag:`circle`,attrs:{cx:130,cy:135,r:16}},{id:`pupil`,tag:`circle`,attrs:{cx:126,cy:135,r:7},fixed:`#5A4333`},{id:`bubble1`,tag:`circle`,attrs:{cx:70,cy:90,r:12}},{id:`bubble2`,tag:`circle`,attrs:{cx:52,cy:55,r:8}},{id:`bubble3`,tag:`circle`,attrs:{cx:75,cy:30,r:6}},{id:`weed`,tag:`path`,attrs:{d:`M330 250 Q315 220 335 200 Q355 180 340 150 Q370 175 352 205 Q338 225 350 250 Z`}}]},{id:`house`,name:`House`,emoji:`🏠`,regions:[mi(`sky`),{id:`sun`,tag:`circle`,attrs:{cx:340,cy:60,r:32}},{id:`grass`,tag:`path`,attrs:{d:`M2 240 L398 240 L398 282 Q398 298 382 298 L18 298 Q2 298 2 282 Z`}},{id:`chimney`,tag:`rect`,attrs:{x:230,y:55,width:28,height:50}},{id:`roof`,tag:`polygon`,attrs:{points:`90,130 180,50 270,130`}},{id:`wall`,tag:`rect`,attrs:{x:105,y:130,width:150,height:110}},{id:`door`,tag:`rect`,attrs:{x:160,y:175,width:40,height:65,rx:4}},{id:`window1`,tag:`rect`,attrs:{x:118,y:150,width:32,height:32}},{id:`window2`,tag:`rect`,attrs:{x:210,y:150,width:32,height:32}},{id:`knob`,tag:`circle`,attrs:{cx:192,cy:210,r:3.5},fixed:`#5A4333`},{id:`path`,tag:`path`,attrs:{d:`M165 240 L195 240 L215 298 L145 298 Z`}},{id:`tree-top`,tag:`circle`,attrs:{cx:330,cy:175,r:38}},{id:`trunk`,tag:`rect`,attrs:{x:320,y:205,width:20,height:35}}]},{id:`flower`,name:`Sunflower`,emoji:`🌼`,regions:[mi(),{id:`pot`,tag:`path`,attrs:{d:`M150 225 L250 225 L238 292 L162 292 Z`}},{id:`pot-rim`,tag:`rect`,attrs:{x:140,y:212,width:120,height:18,rx:4}},{id:`stem`,tag:`rect`,attrs:{x:194,y:120,width:12,height:92}},{id:`leaf1`,tag:`path`,attrs:{d:`M194 180 Q150 150 140 175 Q160 195 194 185 Z`}},{id:`leaf2`,tag:`path`,attrs:{d:`M206 165 Q250 135 262 160 Q240 182 206 170 Z`}},...[0,60,120,180,240,300].map((e,t)=>({id:`petal${t}`,tag:`ellipse`,attrs:{cx:200,cy:52,rx:20,ry:34,transform:`rotate(${e} 200 90)`}})),{id:`center`,tag:`circle`,attrs:{cx:200,cy:90,r:24}},{id:`bee-body`,tag:`ellipse`,attrs:{cx:330,cy:70,rx:22,ry:15}},{id:`bee-wing`,tag:`ellipse`,attrs:{cx:332,cy:50,rx:12,ry:9}}]},{id:`car`,name:`Little car`,emoji:`🚗`,regions:[mi(`sky`),gi(`cloud`,60,70),{id:`road`,tag:`path`,attrs:{d:`M2 235 L398 235 L398 282 Q398 298 382 298 L18 298 Q2 298 2 282 Z`}},{id:`cabin`,tag:`path`,attrs:{d:`M120 140 L155 95 L250 95 L285 140 Z`}},{id:`body`,tag:`rect`,attrs:{x:70,y:140,width:270,height:60,rx:18}},{id:`window1`,tag:`path`,attrs:{d:`M140 138 L162 106 L198 106 L198 138 Z`}},{id:`window2`,tag:`path`,attrs:{d:`M208 138 L208 106 L244 106 L268 138 Z`}},{id:`light`,tag:`rect`,attrs:{x:322,y:155,width:16,height:14,rx:4}},{id:`wheel1`,tag:`circle`,attrs:{cx:130,cy:205,r:30}},{id:`wheel2`,tag:`circle`,attrs:{cx:285,cy:205,r:30}},{id:`hub1`,tag:`circle`,attrs:{cx:130,cy:205,r:12}},{id:`hub2`,tag:`circle`,attrs:{cx:285,cy:205,r:12}}]},{id:`butterfly`,name:`Butterfly`,emoji:`🦋`,regions:[mi(),{id:`wing-tl`,tag:`path`,attrs:{d:`M195 140 Q120 20 70 70 Q40 130 195 150 Z`}},{id:`wing-tr`,tag:`path`,attrs:{d:`M205 140 Q280 20 330 70 Q360 130 205 150 Z`}},{id:`wing-bl`,tag:`path`,attrs:{d:`M195 155 Q90 160 100 225 Q140 260 195 170 Z`}},{id:`wing-br`,tag:`path`,attrs:{d:`M205 155 Q310 160 300 225 Q260 260 205 170 Z`}},{id:`spot-tl`,tag:`circle`,attrs:{cx:120,cy:95,r:18}},{id:`spot-tr`,tag:`circle`,attrs:{cx:280,cy:95,r:18}},{id:`spot-bl`,tag:`circle`,attrs:{cx:140,cy:200,r:12}},{id:`spot-br`,tag:`circle`,attrs:{cx:260,cy:200,r:12}},{id:`body`,tag:`ellipse`,attrs:{cx:200,cy:160,rx:10,ry:70}},{id:`head`,tag:`circle`,attrs:{cx:200,cy:82,r:14}},{id:`antenna1`,tag:`path`,attrs:{d:`M195 70 Q180 40 168 38 L166 42 Q178 46 191 72 Z`}},{id:`antenna2`,tag:`path`,attrs:{d:`M205 70 Q220 40 232 38 L234 42 Q222 46 209 72 Z`}}]},{id:`rainbow`,name:`Rainbow`,emoji:`🌈`,regions:[mi(`sky`),hi(1,200,240,180,26),hi(2,200,240,154,26),hi(3,200,240,128,26),hi(4,200,240,102,26),hi(5,200,240,76,26),{id:`hill`,tag:`path`,attrs:{d:`M2 255 Q200 205 398 255 L398 282 Q398 298 382 298 L18 298 Q2 298 2 282 Z`}},gi(`cloud1`,15,250),gi(`cloud2`,300,250),{id:`sun`,tag:`circle`,attrs:{cx:50,cy:50,r:26}}]}],yi={bg:`background`,band:`rainbow stripe`,weed:`seaweed`,"pot-rim":`pot`,center:`middle`,"bee-body":`bee`,"bee-wing":`bee wing`,cabin:`car roof`,light:`headlight`,hub:`wheel`,"tree-top":`tree`,knob:`door knob`,"fluffy-coat":`fluffy coat`,muzzle:`nose`,fringe:`hair`,smile:`mouth`,snowcap:`snow`,spray:`water spray`,"beak-tip":`beak`,"small-bubble":`bubble`,"front-leg":`leg`,"hind-leg":`leg`,"fin-top":`fin`,"fin-side":`fin`,pupil:`eye`};function bi(e){let t=e.replace(/^(left|right)-/,``).replace(/-(tl|tr|bl|br)$/,``).replace(/-?\d+$/,``);return yi[t]??t.replace(/-/g,` `)}var xi=[{id:`crayon`,label:`Crayon`},{id:`glitter`,label:`Glitter`},{id:`stars`,label:`Stars`},{id:`dots`,label:`Dots`},{id:`eraser`,label:`Eraser`}],Si=[{px:22,dot:10,label:`Thin brush`},{px:36,dot:18,label:`Medium brush`},{px:60,dot:28,label:`Thick brush`}];function Ci(e,t=36){return e===`stars`?t*.95:e===`dots`?t*.85:Math.max(2,t*.12)}function wi(e,t,n,r){let i=t[0]-e[0],a=t[1]-e[1],o=Math.hypot(i,a),s=[],c=n-r;for(;c<=o;){let t=o===0?0:c/o;s.push([e[0]+i*t,e[1]+a*t]),c+=n}return{points:s,carry:o-(c-n)}}var Ti=e=>Number(e??0);function Ei(e){let t=e.attrs;switch(e.tag){case`path`:return String(t.d);case`rect`:{let e=Ti(t.x),n=Ti(t.y),r=Ti(t.width),i=Ti(t.height),a=Math.min(Ti(t.rx),r/2,i/2);return a?`M${e+a} ${n}H${e+r-a}A${a} ${a} 0 0 1 ${e+r} ${n+a}V${n+i-a}A${a} ${a} 0 0 1 ${e+r-a} ${n+i}H${e+a}A${a} ${a} 0 0 1 ${e} ${n+i-a}V${n+a}A${a} ${a} 0 0 1 ${e+a} ${n}Z`:`M${e} ${n}H${e+r}V${n+i}H${e}Z`}case`circle`:case`ellipse`:{let n=Ti(t.cx),r=Ti(t.cy),i=e.tag===`circle`?Ti(t.r):Ti(t.rx),a=e.tag===`circle`?Ti(t.r):Ti(t.ry);return`M${n-i} ${r}A${i} ${a} 0 1 0 ${n+i} ${r}A${i} ${a} 0 1 0 ${n-i} ${r}Z`}case`polygon`:{let e=String(t.points).trim().split(/[\s,]+/).map(Number),n=``;for(let t=0;t+1<e.length;t+=2)n+=`${t===0?`M`:`L`}${e[t]} ${e[t+1]}`;return`${n}Z`}}}function Di(e,t=.55){let n=parseInt(e.slice(1),16),r=e=>Math.round((n>>e&255)+(255-(n>>e&255))*t);return`rgb(${r(16)}, ${r(8)}, ${r(0)})`}function Oi(e,t,n,r,i){e.beginPath();for(let a=0;a<10;a++){let o=a%2==0?r:r*.45,s=i+a*Math.PI/5-Math.PI/2;e.lineTo(t+Math.cos(s)*o,n+Math.sin(s)*o)}e.closePath(),e.fill()}function ki(e,t,n,r,i,a,o=36,s=Math.random){let c=o/2;switch(e.fillStyle=n===`eraser`?`#000`:r,n){case`crayon`:case`eraser`:e.beginPath(),e.arc(i,a,c,0,Math.PI*2),e.fill();break;case`glitter`:e.beginPath(),e.arc(i,a,c,0,Math.PI*2),e.fill();for(let e=0;e<+(s()<.5);e++){let e=s()*Math.PI*2,n=s()*c,o=i+Math.cos(e)*n,l=a+Math.sin(e)*n,u=s();t.fillStyle=u<.35?`#FFFFFF`:u<.7?Di(r):`#FFE08A`,s()<.15?Oi(t,o,l,2.5+s()*3,s()*Math.PI):(t.beginPath(),t.arc(o,l,.8+s()*1.6,0,Math.PI*2),t.fill())}break;case`stars`:Oi(e,i,a,c*(.75+s()*.3),s()*Math.PI);break;case`dots`:e.beginPath(),e.arc(i,a,c*(.3+s()*.15),0,Math.PI*2),e.fill()}}var Ai=800,ji=600,Mi=Ai/400,Ni=15,Pi=()=>{let e=document.createElement(`canvas`);return e.width=Ai,e.height=ji,e};function Fi(e){let t=Pi().getContext(`2d`,{willReadFrequently:!0});t.setTransform(Mi,0,0,Mi,0,0);let n=e=>[(e*47+13)%256,(e*101+7)%256,(e*23+151)%256],r=new Map;e.regions.forEach((e,i)=>{let[a,o,s]=n(i);r.set(a<<16|o<<8|s,i),t.fillStyle=`rgb(${a}, ${o}, ${s})`,t.fill(new Path2D(Ei(e)))});let i=t.getImageData(0,0,Ai,ji).data,a=new Int16Array(Ai*ji).fill(-1);for(let e=0;e<Ai*ji;e++){if(i[e*4+3]!==255)continue;let t=i[e*4]<<16|i[e*4+1]<<8|i[e*4+2];a[e]=r.get(t)??-1}return a}function Ii(e,t,n){let r=Math.round(t),i=Math.round(n);for(let t=0;t<=12;t+=2)for(let n=-t;n<=t;n+=2)for(let a=-t;a<=t;a+=2){let t=r+a,o=i+n;if(t<0||o<0||t>=Ai||o>=ji)continue;let s=e[o*Ai+t];if(s>=0)return s}return-1}function Li({page:e,oceanAdventure:t=!1}){let n=F(null),r=F(null),i=F(null),a=F(null),[o,s]=N(),c=o?.id===e.id?o.image:null,l=o?.id===e.id,u=ai[e.id],[d,f]=N({w:0,h:0}),[p,m]=N(Jr[0].hex),[h,g]=N(`crayon`),[_,v]=N(Si[1].px),[y,b]=N(!1),[x,S]=N(null),C=F(new Set),[w,T]=N(!1),[ee,ne]=N(0),E=F(null),D=F([]),re=F(null),O=()=>E.current,ie=e=>{let{masks:t,owner:n}=O(),r=t.get(e);if(!r){r=Pi();let i=r.getContext(`2d`),a=i.createImageData(Ai,ji);for(let t=0;t<Ai*ji;t++)n[t]===e&&(a.data[t*4+3]=255);i.putImageData(a,0,0),t.set(e,r)}return r},ae=()=>{let e=r.current;if(!e||!E.current)return;let t=e.getContext(`2d`);t.globalCompositeOperation=`source-over`,t.fillStyle=`#FFFFFF`,t.fillRect(0,0,Ai,ji);let n=re.current;if(n&&h===`eraser`){let e=O().masked.getContext(`2d`);e.globalCompositeOperation=`source-over`,e.clearRect(0,0,Ai,ji),e.drawImage(O().paint,0,0),e.globalCompositeOperation=`destination-out`,e.drawImage(oe(n.region),0,0),t.drawImage(O().masked,0,0)}else t.drawImage(O().paint,0,0),n&&t.drawImage(oe(n.region),0,0)},oe=e=>{let{stroke:t,sparkle:n}=O(),r=se.current??=Pi(),i=r.getContext(`2d`);return i.globalCompositeOperation=`source-over`,i.clearRect(0,0,Ai,ji),i.drawImage(t,0,0),i.drawImage(n,0,0),e>=0&&(i.globalCompositeOperation=`destination-in`,i.drawImage(ie(e),0,0)),i.globalCompositeOperation=`source-over`,r},se=F(null);P(()=>{let t=!1;E.current=null,re.current=null;let n=new Image;n.src=K(`coloring-${e.id}`),n.decode().then(()=>r(n),()=>r(null));function r(n){if(t)return;let r,i=null;if(n){let t=Pi().getContext(`2d`,{willReadFrequently:!0});t.drawImage(n,0,0,Ai,ji),r=oi(t.getImageData(0,0,Ai,ji).data,Ai,ji),i=new Map([[r[0],`background`]]);for(let[t,n,a]of si[e.id]??[]){let e=r[n*Mi*Ai+t*Mi];e>=0&&e!==r[0]&&i.set(e,a)}}else r=Fi(e);E.current={paint:Pi(),stroke:Pi(),sparkle:Pi(),masked:Pi(),owner:r,words:i,masks:new Map},s({id:e.id,image:n}),ae()}return D.current=[],ne(0),T(!1),b(!1),S(null),C.current=new Set,U(`prompts/coloring-${e.id}`,`Let's color the ${e.name.toLowerCase()}! Pick a color and paint with your finger.`),()=>{t=!0}},[e.id]),P(()=>{let e=n.current,t=()=>{let t=Math.min(e.clientWidth,e.clientHeight*4/3);f({w:t,h:t*3/4})};t();let r=new ResizeObserver(t);return r.observe(e),()=>r.disconnect()},[]);let ce=e=>{let t=r.current.getBoundingClientRect();return[(e.clientX-t.left)/t.width*Ai,(e.clientY-t.top)/t.height*ji]},le=h===`eraser`?_*2:_,ue=(e,t)=>ki(O().stroke.getContext(`2d`),O().sparkle.getContext(`2d`),h,p,e,t,le),de=t=>{if(!t.isPrimary||!E.current)return;let n=ce(t),i=h===`eraser`,a=Ii(O().owner,n[0],n[1]);if(a<0&&!i)return;let o=i?-1:a;if(!i){let t=O().words,n=t?void 0:e.regions[o];if(n?.fixed)return;let r=n?bi(n.id):t?.get(o)??e.name;S(r),C.current.has(r)||(C.current.add(r),U(`words/${r.replace(/ /g,`-`)}`,r))}r.current.setPointerCapture(t.pointerId);for(let e of[O().stroke,O().sparkle])e.getContext(`2d`).clearRect(0,0,Ai,ji);re.current={region:o,last:n,carry:0},ue(n[0],n[1]),ae()},fe=e=>{let t=re.current;if(t&&e.isPrimary){for(let n of e.getCoalescedEvents?.()??[e]){let e=ce(n),{points:r,carry:i}=wi(t.last,e,Ci(h,le),t.carry);r.forEach(([e,t])=>ue(e,t)),t.last=e,t.carry=i}ae()}},pe=()=>{let e=re.current;if(!e)return;let t=O().paint.getContext(`2d`,{willReadFrequently:!0});D.current.push(t.getImageData(0,0,Ai,ji)),D.current.length>Ni&&D.current.shift(),t.globalCompositeOperation=h===`eraser`?`destination-out`:`source-over`,t.drawImage(oe(e.region),0,0),t.globalCompositeOperation=`source-over`,re.current=null,ne(D.current.length),T(!0),b(!1),ae()},me=()=>{let e=D.current.pop();e&&(O().paint.getContext(`2d`).putImageData(e,0,0),ne(D.current.length),b(!1),G(`tap`),ae())},he=async()=>{let e=document.createElement(`canvas`);e.width=1200,e.height=900;let t=e.getContext(`2d`);t.fillStyle=`#FFFFFF`,t.fillRect(0,0,1200,900),t.drawImage(O().paint,0,0,1200,900);let n=c??await $r(i.current,1200,900);t.drawImage(n,0,0,1200,900),await Qr(e,`coloring`),b(!0),G(`star`),U(`prompts/saved`,`Your picture is saved!`)},ge=e=>{g(e),G(`tap`)};return q(Bn,{route:t?`adventure`:`drawing`,backSub:t?`ocean`:void 0,right:q(un,{}),class:`draw-screen`,title:q(`div`,{class:`page-name`,children:[q(`button`,{class:`page-name-chip`,"aria-label":`${e.name}. Hear it.`,onClick:()=>void U(`words/page-${e.id}`,`${e.name}!`),children:[q(`span`,{"aria-hidden":`true`,children:e.emoji}),` `,e.name]}),x&&q(`span`,{class:`part-word`,role:`status`,children:x},x),u&&q(`button`,{class:`page-name-chip natural-colors`,onClick:()=>a.current?.showModal(),children:`Natural colors`})]}),children:[q(`div`,{class:`draw-layout`,children:[q(`div`,{class:`tool-col`,role:`radiogroup`,"aria-label":`Brushes`,children:xi.map(e=>q(`button`,{role:`radio`,"aria-checked":h===e.id,"aria-label":e.label,class:`tool ${h===e.id?`on`:``}`,onClick:()=>ge(e.id),children:q(Ri,{id:e.id,color:p})},e.id))}),q(`div`,{class:`coloring-wrap`,ref:n,children:q(`div`,{class:`coloring-board`,style:{width:`${d.w}px`,height:`${d.h}px`},children:[q(`canvas`,{ref:r,width:Ai,height:ji,class:`coloring-paint`,style:{visibility:l?`visible`:`hidden`},"aria-label":`${e.name} coloring page. Paint with your finger.`,onPointerDown:de,onPointerMove:fe,onPointerUp:pe,onPointerCancel:pe}),c?q(`img`,{class:`coloring-lines`,src:c.src,alt:``,draggable:!1}):q(`svg`,{ref:i,class:`coloring-lines`,viewBox:`0 0 400 300`,"aria-hidden":`true`,children:e.regions.map(e=>te(e.tag,{key:e.id,...e.attrs,fill:e.fixed??`none`,stroke:`#5A4333`,"stroke-width":3,"stroke-linejoin":`round`}))})]})}),q(`div`,{class:`tool-col`,children:[Si.map(e=>q(`button`,{class:`tool ${_===e.px?`on`:``}`,"aria-label":h===`eraser`?e.label.replace(`brush`,`eraser`):e.label,"aria-pressed":_===e.px,onClick:()=>{v(e.px),G(`tap`)},children:q(`span`,{class:`dot ${h===`eraser`?`erase`:``}`,style:{width:`${e.dot}px`,height:`${e.dot}px`,background:h===`eraser`?`#fff`:p}})},e.px)),q(`button`,{class:`tool`,"aria-label":`Undo`,disabled:ee===0,onClick:me,children:q(Nn,{name:`undo`})}),q(`button`,{class:`tool save ${y?`on`:``}`,"aria-label":y?`Saved`:`Save picture`,disabled:!w,onClick:()=>void he(),children:q(Nn,{name:y?`saved`:`save`})})]})]}),u&&q(`dialog`,{class:`animal-reference`,ref:a,"aria-label":`${e.name} natural colors`,children:[q(`h2`,{children:`Natural colors`}),q(`img`,{src:K(`reference-${e.id}`),alt:u.description}),q(`p`,{children:u.description}),q(`div`,{class:`animal-reference-swatches`,"aria-label":`Choose a reference color`,children:Jr.filter(({name:e})=>u.colors.includes(e)).map(({hex:e,name:t})=>q(`button`,{type:`button`,class:`swatch`,"aria-label":`Use ${t}`,style:{background:e},onClick:()=>{m(e),h===`eraser`&&g(`crayon`),a.current?.close()}},t))}),q(`button`,{type:`button`,class:`page-name-chip`,onClick:()=>a.current?.close(),children:`Back to coloring`})]}),q(Yr,{color:h===`eraser`?``:p,onPick:e=>{m(e),h===`eraser`&&g(`crayon`),G(`tap`)}})]})}function Ri({id:e,color:t}){let n=t.toUpperCase()===`#FFFFFF`?`#D8CBB8`:`none`;switch(e){case`crayon`:return q(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:q(`path`,{d:`M6 30 Q14 10 22 22 T36 12`,stroke:t,"stroke-width":`8`,fill:`none`,"stroke-linecap":`round`})});case`glitter`:return q(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:[q(`circle`,{cx:`20`,cy:`20`,r:`14`,fill:t,stroke:n}),q(`circle`,{cx:`14`,cy:`15`,r:`2`,fill:`#fff`}),q(`circle`,{cx:`25`,cy:`24`,r:`1.6`,fill:`#FFE08A`}),q(`path`,{d:`M26 10 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5z`,fill:`#fff`})]});case`stars`:return q(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:q(`path`,{d:`M20 4 l4.7 9.6 10.6 1.5 -7.7 7.5 1.8 10.5 -9.4 -5 -9.4 5 1.8 -10.5 -7.7 -7.5 10.6 -1.5z`,fill:t,stroke:n})});case`dots`:return q(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:[[10,12],[26,10],[18,22],[32,26],[10,30]].map(([e,r])=>q(`circle`,{cx:e,cy:r,r:`4.5`,fill:t,stroke:n},`${e}-${r}`))});case`eraser`:return q(Nn,{name:`eraser`})}}function zi(){return q(Bn,{route:`drawing`,right:q(un,{}),class:`coloring-picker`,children:[q(`h1`,{class:`menu-title`,children:`Coloring book`}),q(`div`,{class:`coloring-grid`,children:vi.map(e=>q(`button`,{class:`coloring-card`,"aria-label":e.name,onClick:()=>{G(`tap`),R(`drawing`,`coloring`,e.id)},children:[q(`img`,{class:`coloring-thumbnail`,src:K(`coloring-${e.id}`),alt:``,loading:`lazy`,draggable:!1}),q(`span`,{children:e.name})]},e.id))})]})}function Bi(){let[e,t]=N([]),[n,r]=N(null),[i,a]=N(!1);P(()=>{let e=[];return V.drawings.where(`profileId`).equals(B).reverse().sortBy(`createdAt`).then(n=>{let r=n.map(e=>({...e,thumbUrl:URL.createObjectURL(e.thumbnail)}));e=r.map(e=>e.thumbUrl),t(r)}),()=>e.forEach(e=>URL.revokeObjectURL(e))},[]);let o=e=>{G(`tap`),a(!1),r({id:e.id,url:URL.createObjectURL(e.image)})},s=()=>{n&&URL.revokeObjectURL(n.url),r(null),a(!1)},c=async()=>{if(!n)return;if(!i){G(`tap`),a(!0),U(`prompts/delete-confirm`,`Tap the bin again to throw this picture away.`);return}await V.drawings.delete(n.id);let r=e.find(e=>e.id===n.id);r&&URL.revokeObjectURL(r.thumbUrl),t(e.filter(e=>e.id!==n.id)),G(`tap`),s()};return q(Bn,{route:`drawing`,right:q(un,{}),children:[e.length===0?q(`div`,{class:`center`,children:[q(tn,{pose:`happy`}),q(`p`,{class:`subtitle`,children:`No pictures yet. Draw one and save it to keep it here!`})]}):q(`div`,{class:`gallery`,children:e.map(e=>q(`button`,{class:`gallery-item`,"aria-label":`Open picture`,onClick:()=>o(e),children:q(`img`,{src:e.thumbUrl,alt:``})},e.id))}),n&&q(`div`,{class:`lightbox`,role:`dialog`,"aria-label":`Picture`,onClick:s,children:[q(`img`,{src:n.url,alt:`Your picture`}),q(`div`,{class:`lightbox-actions`,onClick:e=>e.stopPropagation(),children:[q(`button`,{class:`tool ${i?`warn`:``}`,"aria-label":i?`Tap again to delete`:`Delete picture`,onClick:()=>void c(),children:q(`span`,{"aria-hidden":`true`,children:`🗑️`})}),i&&q(`span`,{class:`lightbox-hint`,children:`Tap again to delete`}),q(`button`,{class:`tool`,"aria-label":`Close picture`,onClick:s,children:q(jn,{e:`✖️`})})]})]})]})}var Vi=[{pieces:4,cols:2,rows:2},{pieces:6,cols:3,rows:2},{pieces:9,cols:3,rows:3},{pieces:12,cols:4,rows:3}];function Hi(e,t,n=Math.random){let r=()=>n()<.5?1:-1;return{cols:e,rows:t,horizontal:Array.from({length:t+1},()=>Array.from({length:e},r)),vertical:Array.from({length:t},()=>Array.from({length:e+1},r))}}var Ui=[[.37,0],[.42,0],[.4,.06],[.38,.1],[.33,.2],[.42,.26],[.5,.26],[.58,.26],[.67,.2],[.62,.1],[.6,.06],[.58,0],[.63,0]],Wi=.26,Gi=e=>Math.round(e*100)/100;function Ki(e,t,n,r){if(n===0)return`L${Gi(t[0])} ${Gi(t[1])}`;let i=t[0]-e[0],a=t[1]-e[1],o=Math.hypot(i,a),s=a/o,c=-i/o,l=([t,o])=>`${Gi(e[0]+i*t+s*o*r*n)} ${Gi(e[1]+a*t+c*o*r*n)}`,u=`L${l(Ui[0])}`;for(let e=1;e<Ui.length;e+=3)u+=`C${l(Ui[e])} ${l(Ui[e+1])} ${l(Ui[e+2])}`;return`${u}L${Gi(t[0])} ${Gi(t[1])}`}function qi(e,t,n,r,i){let a=Math.min(r,i),o=n===0?0:-e.horizontal[n][t],s=n===e.rows-1?0:e.horizontal[n+1][t],c=t===0?0:-e.vertical[n][t],l=t===e.cols-1?0:e.vertical[n][t+1];return`M0 0`+Ki([0,0],[r,0],o,a)+Ki([r,0],[r,i],l,a)+Ki([r,i],[0,i],s,a)+Ki([0,i],[0,0],c,a)+`Z`}function Ji(e,t,n,r){return Math.hypot(e[0]-t[0],e[1]-t[1])<=.3*Math.min(n,r)}function Yi(e,t,n,r,i=Math.random){let a=Wi*Math.min(n,r),o=Math.max(1,Math.round(Math.sqrt(e*t.w/t.h))),s=Math.ceil(e/o),c=t.w/o,l=t.h/s,u=Array.from({length:o*s},(e,t)=>t).sort(()=>i()-.5).slice(0,e),d=t.x+a,f=t.x+t.w-n-a,p=t.y+a,m=t.y+t.h-r-a,h=(e,t,n)=>n<t?(t+n)/2:Math.min(n,Math.max(t,e));return u.map(e=>{let a=t.x+(e%o+.5)*c+(i()-.5)*c*.25,s=t.y+(Math.floor(e/o)+.5)*l+(i()-.5)*l*.25;return[h(a-n/2,d,f),h(s-r/2,p,m)]})}function Xi(e){let t=Vi.findIndex(t=>!e.has(t.pieces));return t===-1?Vi.length-1:t}var Zi=[{id:`ocean`,name:`Ocean`},{id:`jungle`,name:`Jungle`},{id:`mountain`,name:`Mountain`},{id:`desert`,name:`Desert`},{id:`space`,name:`Space`},{id:`treehouse`,name:`Treehouse`}],Qi=600,$i=20,ea=580,ta=440,na=.62,ra=(e,t)=>`puzzle-${e}-${t}`;async function ia(e){let t=await An(`puzzle-${e}-`);return new Set(Vi.filter(n=>t.has(ra(e,n.pieces))).map(e=>e.pieces))}function aa(){let e=`(orientation: portrait)`,[t,n]=N(()=>matchMedia(e).matches);return P(()=>{let t=matchMedia(e),r=()=>n(t.matches);return t.addEventListener(`change`,r),()=>t.removeEventListener(`change`,r)},[]),t}function oa(){let[e,t]=N({});return P(()=>{(async()=>{let e={};for(let t of Zi)e[t.id]=Vi[Xi(await ia(t.id))].pieces;t(e)})()},[]),q(Bn,{route:`drawing`,right:q(un,{}),children:q(`div`,{class:`explore-grid puzzle-picker`,children:Zi.map(t=>q(`button`,{class:`explore-tile puzzle-tile`,"aria-label":`${t.name} puzzle`,onClick:()=>{G(`tap`),R(`drawing`,`puzzle`,t.id)},children:[q(`img`,{src:K(t.id),alt:``,draggable:!1}),e[t.id]&&q(`span`,{class:`puzzle-count`,"aria-hidden":`true`,children:[e[t.id],` 🧩`]})]},t.id))})})}function sa({picture:e,oceanAdventure:t=!1}){let[n,r]=N(null);P(()=>{ia(e).then(e=>r(Xi(e)))},[e]);let i=t?{route:`adventure`,sub:`ocean`}:{route:`drawing`,sub:`puzzle`};return q(Bn,{route:i.route,backSub:i.sub,right:q(un,{}),class:`puzzle-screen`,children:n!==null&&q(ca,{picture:e,levelIndex:n,onNext:()=>r(Math.min(n+1,Vi.length-1)),onDone:()=>R(i.route,i.sub)},`${e}-${n}`)})}function ca({picture:e,levelIndex:t,onNext:n,onDone:r}){let i=Vi[t],a=aa(),[o,s]=N(0),c=Qi/i.cols,l=Qi/i.rows,u={x:$i,y:$i},d=a?{x:$i,y:660,w:Qi,h:ta}:{x:660,y:$i,w:ea,h:Qi},f=a?640:1260,p=a?1120:640,m=I(()=>Hi(i.cols,i.rows),[i,o]),h=I(()=>Array.from({length:i.pieces},(e,t)=>[u.x+t%i.cols*c,u.y+Math.floor(t/i.cols)*l]),[i]),[g,_]=N(()=>Yi(i.pieces,d,c*na,l*na)),[v,y]=N(()=>Array(i.pieces).fill(!1)),[b,x]=N(()=>Array.from({length:i.pieces},(e,t)=>t)),[S,C]=N(!1),w=F(null),T=F(null),[ee,te]=N(null),ne=F(v);ne.current=v;let D=F(g);D.current=g;let re=F(!0);P(()=>{if(re.current){re.current=!1;return}let e=Yi(i.pieces,d,c*na,l*na);_(t=>t.map((t,n)=>ne.current[n]?t:e[n]))},[a]),P(()=>{U(`prompts/puzzle`,`Drag the pieces to make the picture! ${i.pieces} pieces.`)},[i]);let O=e=>{let t=w.current.getScreenCTM().inverse(),n=new DOMPoint(e.clientX,e.clientY).matrixTransform(t);return[n.x,n.y]},ie=e=>t=>{if(v[e]||S)return;t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=O(t),i=(n-g[e][0])/na,a=(r-g[e][1])/na;T.current={i:e,dx:i,dy:a},D.current=D.current.map((t,o)=>o===e?[n-i,r-a]:t),_(D.current),te(e),x(t=>[...t.filter(t=>t!==e),e])},ae=e=>{let t=T.current;if(!t)return;let[n,r]=O(e),i=Math.min(f-c*.5,Math.max(-c*.5,n-t.dx)),a=Math.min(p-l*.5,Math.max(-l*.5,r-t.dy));D.current=D.current.map((e,n)=>n===t.i?[i,a]:e),_(D.current)},oe=()=>{let t=T.current;if(!t)return;if(T.current=null,te(null),!Ji(D.current[t.i],h[t.i],c,l)){let[e,n]=D.current[t.i],r=e+c*.38/2,i=n+l*.38/2;D.current=D.current.map((e,n)=>n===t.i?[Math.min(f-c*na,Math.max(0,r)),Math.min(p-l*na,Math.max(0,i))]:e),_(D.current);return}let n=v.map((e,n)=>e||n===t.i);_(e=>e.map((e,n)=>n===t.i?h[t.i]:e)),y(n),x(e=>[t.i,...e.filter(e=>e!==t.i)]),n.every(Boolean)?(G(`star`),C(!0),(async()=>{await Tn(ra(e,i.pieces)),await En(ra(e,i.pieces),`drawing`,1)})()):G(`correct`)},se=()=>{s(e=>e+1),_(Yi(i.pieces,d,c*na,l*na)),y(Array(i.pieces).fill(!1)),C(!1)},ce=t<Vi.length-1,le=K(e),ue=v.filter(Boolean).length;return q(E,{children:[q(`div`,{class:`puzzle-wrap`,children:q(`svg`,{ref:w,class:`puzzle-board`,viewBox:`0 0 ${f} ${p}`,role:`img`,"aria-label":`${Zi.find(t=>t.id===e)?.name??``} puzzle, ${i.pieces} pieces, ${ue} in place`,onPointerMove:ae,onPointerUp:oe,onPointerCancel:oe,children:[q(`defs`,{children:h.map((e,t)=>q(`clipPath`,{id:`pz-${o}-${t}`,children:q(`path`,{d:qi(m,t%i.cols,Math.floor(t/i.cols),c,l)})},t))}),q(`rect`,{class:`puzzle-frame`,x:u.x-6,y:u.y-6,width:612,height:612,rx:`18`}),q(`image`,{href:le,x:u.x,y:u.y,width:Qi,height:Qi,opacity:S?1:.22,preserveAspectRatio:`none`}),!S&&h.map(([e,t],n)=>q(`path`,{class:`puzzle-hole`,transform:`translate(${e} ${t})`,d:qi(m,n%i.cols,Math.floor(n/i.cols),c,l)},`hole-${n}`)),b.map(e=>{let t=e%i.cols,n=Math.floor(e/i.cols);return q(`g`,{class:`puzzle-piece ${v[e]?`placed`:``}`,transform:`translate(${g[e][0]} ${g[e][1]})${v[e]||ee===e?``:` scale(${na})`}`,onPointerDown:ie(e),"data-piece":e,children:[q(`g`,{"clip-path":`url(#pz-${o}-${e})`,children:q(`image`,{href:le,x:-t*c,y:-n*l,width:Qi,height:Qi,preserveAspectRatio:`none`})}),!S&&q(`path`,{class:`puzzle-edge`,d:qi(m,t,n,c,l)})]},e)})]})}),S&&q(Hn,{onAgain:ce?n:se,onDone:r,again:ce?{text:`🧩 ${Vi[t+1].pieces} pieces`,aria:`Next level`}:void 0})]})}function la({sub:e,item:t}){if(e===`free`)return q(ii,{});if(e===`ocean-coloring`&&t===_i.id)return q(Li,{page:_i,oceanAdventure:!0});if(e===`coloring`){let e=vi.find(e=>e.id===t);return e?q(Li,{page:e}):q(zi,{})}if(e===`gallery`)return q(Bi,{});if(e===`puzzle`&&t===`dolphin`)return q(sa,{picture:`ocean`,oceanAdventure:!0});if(e===`puzzle`){let e=Zi.find(e=>e.id===t);return e?q(sa,{picture:e.id}):q(oa,{})}return q(zn,{route:`drawing`,title:`Drawing`,color:`var(--drawing)`,tiles:[{id:`free`,label:`Draw`,emoji:`🖍️`,icon:`activity-draw`,spoken:`Draw anything you like!`},{id:`coloring`,label:`Color`,emoji:`🎨`,icon:`activity-color`,spoken:`Pick a picture to color!`},{id:`puzzle`,label:`Puzzle`,emoji:`🧩`,icon:`activity-puzzle`,spoken:`Pick a picture for your puzzle!`},{id:`gallery`,label:`My pictures`,emoji:`🖼️`,icon:`activity-gallery`,spoken:`Here are your pictures!`}]})}function ua({module:e,activityId:t,make:n,firstQuestion:r,rounds:i=5,optionStyle:a=`number`,back:o={route:e},class:s}){let[c,l]=N(0),[u,d]=N(()=>r??n()),[f,p]=N(new Set),[m,h]=N(!1),[g,_]=N(!1),[v,y]=N(`wave`),b=F(Date.now()),x=F(!1),S=Wn(),C=e=>{for(let t=0;t<10;t++){let t=n();if(t.answer!==e.answer)return t}return n()};P(()=>{b.current=Date.now(),y(`wave`),U(`q/${t}`,u.prompt)},[u]);let w=async n=>{if(x.current||m||f.has(n))return;let r=n===u.answer;r&&(x.current=!0),wn(t,r,b.current),r?(h(!0),y(`cheer`),G(`correct`),S.show(`right`),U(`q/praise`,u.praise),await Tn(t),setTimeout(async()=>{c+1>=i?(await En(t,e),_(!0)):(l(c+1),d(C(u)),p(new Set),h(!1),x.current=!1)},1600)):(G(`tryAgain`),S.show(`wrong`),p(new Set(f).add(n)),y(`oops`),u.hint?U(`hint/${t}`,`Oops! ${u.hint}`):U(`prompts/try-again`,`Oops! Try again!`))};return q(Bn,{route:o.route,backSub:o.sub,right:q(un,{}),class:s,children:[q(`div`,{class:`round-dots`,"aria-label":`Question ${c+1} of ${i}`,children:Array.from({length:i},(e,t)=>q(`span`,{class:t<c||t===c&&m?`on`:``},t))}),q(`div`,{class:`question-area`,children:[q(`div`,{class:`guide`,"aria-hidden":`true`,children:q(tn,{pose:v})}),q(Fn,{onHear:()=>void U(`q/${t}`,u.prompt)}),q(`div`,{class:`question-display`,children:u.display})]}),q(`div`,{class:`options ${a}`,children:u.options.map(e=>q(`button`,{class:`option ${f.has(e.id)?`tried`:``} ${m&&e.id===u.answer?`right`:``}`,"aria-label":e.aria,disabled:f.has(e.id),onClick:()=>void w(e.id),children:e.content},e.id))}),S.node,g&&q(Hn,{onAgain:()=>{l(0),d(C(u)),p(new Set),h(!1),_(!1),x.current=!1},onDone:()=>R(o.route,o.sub)})]})}var da=[`zero`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`];function fa(e=Math.random){let t=3+Math.floor(e()*5),n=[t-1,t,t+1].sort(()=>e()-.5).map(String);return{prompt:`Let's count the dolphins!`,praise:`Yes! ${da[t][0].toUpperCase()}${da[t].slice(1)} dolphins!`,hint:`Point to each dolphin as you count.`,display:q(`div`,{class:`ocean-dolphins`,role:`img`,"aria-label":`Dolphins to count`,tabIndex:0,children:Array.from({length:t},(e,t)=>q(`img`,{class:`pic swimming-dolphin`,src:K(`dolphin`),alt:``},t))}),options:n.map(e=>({id:e,aria:e,content:q(`span`,{children:e})})),answer:String(t)}}function pa(){return{prompt:`Dolphin. Which letter is missing?`,praise:`Yes! O is for the missing letter in dolphin!`,hint:`Listen to the first part: dol.`,display:q(`div`,{class:`word-puzzle ocean-word`,children:[q(`img`,{class:`ocean-word-dolphin swimming-dolphin`,src:K(`dolphin`),alt:``}),q(`div`,{class:`word-slots`,"aria-label":`D, blank, L, P, H, I, N`,children:[...`D?LPHIN`].map((e,t)=>q(`span`,{class:`slot ${e===`?`?`gap`:``}`,children:e},t))})]}),options:[`A`,`O`,`U`].map(e=>({id:e,aria:e,content:q(`span`,{children:e})})),answer:`O`}}function ma({dolphins:e,octopuses:t}){let[n,r]=N([]),i=[...Array.from({length:e},()=>`dolphin`),...Array.from({length:t},()=>`octopus`)],a=e=>{if(n.includes(e))return;let t=[...n,e];r(t),G(`tap`),U(`numbers/${t.length}`,Ur(t.length))},o=(e,t,r)=>q(`div`,{class:`ocean-sum-group ${e}s`,children:Array.from({length:r},(r,i)=>{let o=t+i,s=n.indexOf(o);return q(`button`,{type:`button`,class:`count-animal ${s>=0?`counted`:``}`,"aria-label":s>=0?`${e} ${s+1}`:`Count this ${e}`,onClick:()=>a(o),children:[q(`img`,{src:K(e),alt:``,draggable:!1}),s>=0&&q(`span`,{class:`count-badge`,"aria-hidden":`true`,children:s+1})]},o)})});return q(`div`,{class:`ocean-addition`,"aria-label":`${e} dolphins and ${t} octopuses`,children:[o(`dolphin`,0,e),q(`span`,{class:`sum-plus`,"aria-hidden":`true`,children:`+`}),o(`octopus`,e,t),q(`span`,{class:`sr-only`,children:[i.length,` animals`]})]})}function ha(e,t){let n=e+t;return{prompt:`${Ur(e)} dolphins and ${Ur(t)} octopuses. Tap each animal and count. How many in all?`,praise:`Yes! ${Ur(n)} animals!`,hint:`Tap each animal and count with me.`,display:q(ma,{dolphins:e,octopuses:t},`${e}+${t}-${Math.random()}`),options:Pr(n,[n-2,n-1,n+1,n+2].filter(e=>e>=2&&e<=10),3).map(e=>({id:String(e),content:q(`span`,{children:e}),aria:String(e)})),answer:String(n)}}function ga(e=Math.random){let t=Nr(1,5,e);return ha(t,Nr(1,Math.min(5,10-t),e))}var _a=()=>ha(2,3);function va({kind:e}){if(e===`add`)return q(ua,{module:`math`,activityId:`ocean-add-friends`,make:ga,firstQuestion:_a(),rounds:3,class:`counting-game addition-game`,back:{route:`adventure`,sub:`ocean`}});let t=e===`count`;return q(ua,{module:t?`math`:`abc`,activityId:t?`ocean-count-dolphins`:`ocean-complete-dolphin`,make:t?fa:pa,rounds:1,class:t?`counting-game dolphin-counting`:void 0,optionStyle:t?`number`:`letter`,back:{route:`adventure`,sub:`ocean`}})}var ya=e=>`math-count100-row-${e}`;function ba(e){for(let t=0;t<10;t++)if(!e.has(ya(t)))return t;return 9}function xa(){let[e,t]=N(null),[n,r]=N(0);return P(()=>{An(`math-count100-row-`).then(e=>{t(e),r(ba(e))})},[]),q(Bn,{route:`math`,right:q(un,{}),class:`hundred-screen`,children:e&&q(Sa,{row:n,done:e,onFinished:()=>t(new Set(e).add(ya(n))),onNext:()=>r(Math.min(n+1,9))},n)})}function Sa({row:e,done:t,onFinished:n,onNext:r}){let i=e*10+1,[a,o]=N(0),[s,c]=N(`wave`),[l,u]=N(!1),d=i+a,f=()=>void U(`prompts/count100-${i}`,`Let's count from ${Ur(i)}! Tap the shiny number.`);P(f,[e]);let p=async t=>{if(l)return;if(t!==d){c(`thinking`),U(`numbers/${d}`,`Look for the shiny number. ${Ur(d)}!`);return}G(`tap`),c(`happy`),U(`numbers/${t}`,Ur(t));let r=a+1;o(r),r===10&&(c(`cheer`),u(!0),await Tn(`math-count-to-100`),await En(ya(e),`math`,1),n())},m=i+9;return q(E,{children:[q(`div`,{class:`hundred-map`,"aria-label":`Counted up to ${Math.max(...[...t].map(e=>(Number(e.split(`-`).pop())+1)*10),0)} so far`,children:Array.from({length:10},(n,r)=>q(`span`,{class:`${t.has(ya(r))?`filled`:``} ${r===e?`now`:``}`},r))}),q(`div`,{class:`hundred-area`,children:[q(`div`,{class:`guide`,"aria-hidden":`true`,children:q(tn,{pose:s})}),q(Fn,{onHear:f}),q(`div`,{class:`hundred-row`,role:`group`,"aria-label":`Numbers ${i} to ${m}`,children:Array.from({length:10},(e,t)=>{let n=i+t;return q(`button`,{class:`hundred-cell ${n<d?`said`:n===d?`glow`:`wait`}`,"aria-label":String(n),onClick:()=>void p(n),children:n},n)})})]}),l&&q(Hn,{message:`You counted to ${Ur(m)}!`,onAgain:e<9?r:()=>R(`math`),onDone:()=>R(`math`),again:e<9?{text:`➡️ ${m+1}`,aria:`Count the next ten`}:void 0})]})}function Ca({module:e,activityPrefix:t,items:n,columns:r,class:i}){let[a,o]=N(null),[s,c]=N(new Set);P(()=>{An(t).then(c)},[]);let l=async r=>{G(`tap`),o(r);let i=n[r];U(i.audioKey,i.speak);let a=`${t}${i.id}`;s.has(a)||(c(new Set(s).add(a)),await En(a,e),await Tn(a))},u=a==null?null:n[a];return q(Bn,{route:e,right:q(un,{}),class:i,children:u&&a!=null?q(`div`,{class:`explore-card`,children:[q(`button`,{class:`round-btn nav`,"aria-label":`Previous`,disabled:a===0,onClick:()=>void l(a-1),children:`◀`}),q(`div`,{class:`card-body`,children:[u.card,q(`div`,{class:`card-actions`,children:[q(Fn,{onHear:()=>void U(u.audioKey,u.speak)}),q(`button`,{class:`round-btn`,"aria-label":`All cards`,onClick:()=>o(null),children:`▦`})]})]}),q(`button`,{class:`round-btn nav`,"aria-label":`Next`,disabled:a===n.length-1,onClick:()=>void l(a+1),children:`▶`})]}):q(`div`,{class:`explore-grid`,style:{gridTemplateColumns:`repeat(${r}, 1fr)`},children:n.map((e,n)=>q(`button`,{class:`explore-tile ${s.has(`${t}${e.id}`)?`seen`:``}`,"aria-label":e.speak,onClick:()=>void l(n),children:e.tile},e.id))})})}function wa({emoji:e,n:t,size:n=`var(--count-picture-size, clamp(36px, 12vh, 72px))`}){return q(`div`,{class:`count-group`,"aria-hidden":`true`,children:(t<=5?[t]:[5,t-5]).map((t,r)=>q(`div`,{class:`count-row`,children:Array.from({length:t},(t,r)=>q(jn,{e,size:n},r))},r))})}var Ta=Array.from({length:100},(e,t)=>{let n=t+1,r=Er[t%Er.length];return{id:String(n),tile:q(`span`,{class:`big-glyph`,children:n}),card:q(`div`,{class:`number-card`,children:[q(`span`,{class:`huge-glyph`,children:n}),n<=10&&q(wa,{emoji:r.emoji,n})]}),speak:n<=10?`${Ur(n)}. ${Ur(n)} ${n===1?r.one:r.many}.`:`${Ur(n)}.`,audioKey:`numbers/${n}`}});function Ea(){let e=Fr();return{prompt:`How many ${e.thing.many}?`,praise:`Yes! ${Ur(e.n)} ${e.n===1?e.thing.one:e.thing.many}!`,display:q(wa,{emoji:e.thing.emoji,n:e.n}),options:e.options.map(e=>({id:String(e),content:q(`span`,{children:e}),aria:String(e)})),answer:String(e.n)}}function Da(){let e=Ir(100);return{prompt:`Which number is missing from the train?`,praise:`Yes! ${Ur(e.answer)}!`,display:q(`div`,{class:`train`,"aria-label":e.cars.map(e=>e??`blank`).join(`, `),children:[q(`span`,{class:`engine`,"aria-hidden":`true`,children:`🚂`}),e.cars.map((e,t)=>q(`span`,{class:`car ${e==null?`gap`:``}`,children:e??`?`},t))]}),options:e.options.map(e=>({id:String(e),content:q(`span`,{children:e}),aria:String(e)})),answer:String(e.answer)}}function Oa({sub:e}){return e===`count-dolphins`?q(va,{kind:`count`}):e===`add-ocean-friends`?q(va,{kind:`add`}):e===`meet`?q(Ca,{module:`math`,activityPrefix:`math-meet-`,items:Ta,columns:5,class:`number-library`}):e===`count`?q(ua,{module:`math`,activityId:`math-count`,make:Ea,class:`counting-game`}):e===`count-to-100`?q(xa,{}):e===`train`?q(ua,{module:`math`,activityId:`math-train`,make:Da}):q(zn,{route:`math`,title:`Numbers`,color:`var(--math)`,tiles:[{id:`meet`,label:`Meet numbers`,emoji:`🔢`,icon:`activity-meet-numbers`,spoken:`Tap a number to meet it!`},{id:`count`,label:`Count`,emoji:`🍎`,icon:`activity-count`,spoken:`Let's count!`},{id:`count-to-100`,label:`Count to 100`,emoji:`💯`,icon:`activity-count-to-100`,spoken:`Tap the numbers and count to one hundred!`},{id:`train`,label:`Number train`,emoji:`🚂`,icon:`activity-number-train`,spoken:`Find the missing number!`}]})}var ka=3;function Z(e,t,n,r){let i=Math.max(1,Math.ceil(Math.hypot(n-e,r-t)/ka));return Array.from({length:i+1},(a,o)=>[e+(n-e)*o/i,t+(r-t)*o/i])}function Q(e,t,n,r,i,a){let o=Math.abs(a-i)*Math.PI*(n+r)/360,s=Math.max(2,Math.ceil(o/ka));return Array.from({length:s+1},(o,c)=>{let l=(i+(a-i)*c/s)*Math.PI/180;return[e+n*Math.cos(l),t+r*Math.sin(l)]})}function $(...e){let t=[];for(let n of e)for(let e of n){let n=t[t.length-1];(!n||Math.hypot(n[0]-e[0],n[1]-e[1])>.5)&&t.push(e)}return t}var Aa=$(Z(20,10,55,10),Q(55,40,30,30,-90,90),Z(55,70,20,70)),ja=$(Q(50,70,38,60,-90,-450)),Ma={A:[$(Z(50,10,15,130)),$(Z(50,10,85,130)),$(Z(28,88,72,88))],B:[$(Z(20,10,20,130)),$(Z(20,10,55,10),Q(55,39,29,29,-90,90),Z(55,68,20,68)),$(Z(20,68,58,68),Q(58,99,31,31,-90,90),Z(58,130,20,130))],C:[$(Q(55,70,40,60,-40,-320))],D:[$(Z(20,10,20,130)),$(Z(20,10,45,10),Q(45,70,40,60,-90,90),Z(45,130,20,130))],E:[$(Z(25,10,25,130)),$(Z(25,10,80,10)),$(Z(25,70,70,70)),$(Z(25,130,80,130))],F:[$(Z(25,10,25,130)),$(Z(25,10,80,10)),$(Z(25,70,70,70))],G:[$(Q(55,70,40,60,-40,-360)),$(Z(95,75,60,75))],H:[$(Z(20,10,20,130)),$(Z(80,10,80,130)),$(Z(20,70,80,70))],I:[$(Z(50,10,50,130)),$(Z(25,10,75,10)),$(Z(25,130,75,130))],J:[$(Z(70,10,70,100),Q(45,100,25,30,0,180))],K:[$(Z(25,10,25,130)),$(Z(80,10,25,78)),$(Z(45,55,82,130))],L:[$(Z(25,10,25,130),Z(25,130,80,130))],M:[$(Z(15,10,15,130)),$(Z(15,10,50,85),Z(50,85,85,10),Z(85,10,85,130))],N:[$(Z(20,10,20,130)),$(Z(20,10,80,130),Z(80,130,80,10))],O:[ja],P:[$(Z(20,10,20,130)),Aa],Q:[ja,$(Z(58,100,88,135))],R:[$(Z(20,10,20,130)),Aa,$(Z(45,70,82,130))],S:[$(Q(50,40,32,30,-30,-270),Q(50,100,32,30,-90,150))],T:[$(Z(50,10,50,130)),$(Z(15,10,85,10))],U:[$(Z(20,10,20,90),Q(50,90,30,40,180,0),Z(80,90,80,10))],V:[$(Z(15,10,50,130),Z(50,130,85,10))],W:[$(Z(10,10,30,130),Z(30,130,50,40),Z(50,40,70,130),Z(70,130,90,10))],X:[$(Z(15,10,85,130)),$(Z(85,10,15,130))],Y:[$(Z(15,10,50,70)),$(Z(85,10,50,70),Z(50,70,50,130))],Z:[$(Z(15,10,85,10),Z(85,10,15,130),Z(15,130,85,130))]},Na={0:[$(Q(50,70,35,60,-90,-450))],1:[$(Z(50,10,50,130))],2:[$(Q(50,42,32,32,-160,40),Z(74.5,62.6,18,130),Z(18,130,85,130))],3:[$(Q(48,40,30,30,-150,90),Q(48,100,30,30,-90,150))],4:[$(Z(60,10,15,90),Z(15,90,85,90)),$(Z(65,40,65,130))],5:[$(Z(30,10,28,66),Q(50,92,34,34,-130,140)),$(Z(30,10,78,10))],6:[$(Q(70,80,50,68,-95,-180),Z(20,80,20,100),Q(50,100,30,30,180,-180))],7:[$(Z(15,10,85,10),Z(85,10,40,130))],8:[$(Q(50,40,28,30,-20,-270),Q(50,100,32,30,-90,270),Q(50,40,28,30,90,-20))],9:[$(Q(50,40,30,30,0,-360),Z(80,40,80,130))]};function Pa(e){return Ma[e]??Na[e]}function Fa(e){return e.map(([e,t],n)=>`${n?`L`:`M`}${e.toFixed(1)} ${t.toFixed(1)}`).join(` `)}var Ia={radius:16,spacing:8,lookahead:5};function La(e,t){let n=[e[0]],r=0;for(let i=1;i<e.length;i++)r+=Math.hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1]),r>=t&&(n.push(e[i]),r=0);let i=e[e.length-1],a=n[n.length-1];return(a[0]!==i[0]||a[1]!==i[1])&&n.push(i),n}var Ra=class{opts;strokes;strokeIndex=0;next=0;constructor(e,t=Ia){this.opts=t,this.strokes=e.map(e=>La(e,t.spacing))}get done(){return this.strokeIndex>=this.strokes.length}get strokeProgress(){return this.done?1:this.next/this.strokes[this.strokeIndex].length}move(e){if(this.done)return`none`;let t=this.strokes[this.strokeIndex],n=-1,r=Math.min(t.length,this.next+this.opts.lookahead);for(let i=this.next;i<r;i++)Math.hypot(t[i][0]-e[0],t[i][1]-e[1])<=this.opts.radius&&(n=i);return n<0?`none`:(this.next=n+1,this.next>=t.length?(this.strokeIndex++,this.next=0,`stroke`):`progress`)}reachedPoints(){return this.done?[]:this.strokes[this.strokeIndex].slice(0,this.next)}},za=[`#E57F92`,`#6FB4E0`,`#6CC7A1`,`#A891D9`,`#E8B93A`];function Ba({module:e,ch:t,activityId:n,spoken:r,sequence:i,sub:a}){let o=I(()=>Pa(t),[t]),s=F(new Ra(o)),c=F(null),[,l]=N(0),[u,d]=N([]),[f,p]=N(!1),m=F(!1);P(()=>{s.current=new Ra(o),d([]),p(!1),U(`trace/${t}`,`Let's trace ${r}. Start at the big dot.`)},[t]);let h=e=>{let t=c.current.getScreenCTM().inverse(),n=new DOMPoint(e.clientX,e.clientY).matrixTransform(t);return[n.x,n.y]},g=e=>{let t=s.current,n=t.move(e);n===`stroke`&&(G(t.done?`star`:`correct`),t.done&&_()),n!==`none`&&l(e=>e+1)},_=async()=>{setTimeout(()=>void U(`trace/done`,`Great tracing! That's ${r}!`),300),await En(n,e),await Tn(n),setTimeout(()=>p(!0),900)},v=e=>{if(!e.isPrimary||f)return;e.currentTarget.setPointerCapture(e.pointerId),m.current=!0;let t=h(e);d(e=>[...e,[t]]),g(t)},y=e=>{if(!m.current||!e.isPrimary)return;let t=(e.getCoalescedEvents?.()??[e]).map(h);d(e=>{let n=e.slice();return n[n.length-1]=[...n[n.length-1],...t],n}),t.forEach(g)},b=()=>{m.current=!1},x=s.current,S=x.done?null:o[x.strokeIndex],C=S?.[0],w=S?S[Math.min(S.length-1,8)]:null,T=S&&w?Math.atan2(w[1]-S[0][1],w[0]-S[0][0])*180/Math.PI:0,ee=x.reachedPoints(),te=i.indexOf(t),ne=()=>R(e,a,i[(te+1)%i.length]);return q(Bn,{route:e,right:q(un,{}),children:[q(`div`,{class:`trace-layout`,children:[q(`div`,{class:`trace-side`,children:[q(Fn,{onHear:()=>void U(`trace/${t}`,`Let's trace ${r}. Start at the big dot.`)}),q(`button`,{class:`round-btn`,"aria-label":`Start again`,onClick:()=>{s.current=new Ra(o),d([]),l(e=>e+1)},children:q(Nn,{name:`again`})})]}),q(`svg`,{ref:c,class:`trace-board`,viewBox:`-10 -5 120 150`,onPointerDown:v,onPointerMove:y,onPointerUp:b,onPointerCancel:b,role:`img`,"aria-label":`Trace ${r}`,children:[o.map((e,t)=>q(`path`,{d:Fa(e),class:`trace-road`},`r${t}`)),o.map((e,t)=>q(`path`,{d:Fa(e),class:`trace-guide ${t<x.strokeIndex?`done`:``}`,style:t<x.strokeIndex?{stroke:za[t%za.length]}:void 0},`g${t}`)),ee.length>1&&q(`path`,{d:Fa(ee),class:`trace-fill`,style:{stroke:za[x.strokeIndex%za.length]}}),u.map((e,t)=>q(`path`,{d:Fa(e),class:`trace-ink`},`i${t}`)),C&&!f&&q(E,{children:[q(`circle`,{cx:C[0],cy:C[1],r:`9`,class:`trace-start`}),q(`text`,{x:C[0],y:C[1]+3.5,class:`trace-num`,children:x.strokeIndex+1}),w&&q(`g`,{transform:`translate(${w[0]} ${w[1]}) rotate(${T})`,class:`trace-arrow`,children:q(`path`,{d:`M-4 -6 L6 0 L-4 6 Z`})})]})]}),q(`div`,{class:`trace-side`,children:q(`button`,{class:`round-btn`,"aria-label":`Next`,onClick:ne,children:`▶`})})]}),f&&q(Hn,{onAgain:()=>{s.current=new Ra(o),d([]),p(!1)},onDone:ne})]})}function Va({module:e,sub:t,chars:n,prefix:r,done:i}){return q(Bn,{route:e,right:q(un,{}),children:q(`div`,{class:`explore-grid`,style:{gridTemplateColumns:`repeat(${n.length>10?9:5}, 1fr)`},children:n.map(n=>q(`button`,{class:`explore-tile glyph ${i.has(r+n)?`seen`:``}`,"aria-label":`Trace ${n}`,onClick:()=>{G(`tap`),R(e,t,n)},children:n},n))})})}var Ha=[{letter:`A`,word:`apple`,emoji:`🍎`,sound:`ah`},{letter:`B`,word:`bee`,emoji:`🐝`,sound:`buh`},{letter:`C`,word:`cat`,emoji:`🐱`,sound:`kuh`},{letter:`D`,word:`dog`,emoji:`🐶`,sound:`duh`},{letter:`E`,word:`egg`,emoji:`🥚`,sound:`eh`},{letter:`F`,word:`fish`,emoji:`🐟`,sound:`fff`},{letter:`G`,word:`grapes`,emoji:`🍇`,sound:`guh`},{letter:`H`,word:`hat`,emoji:`🎩`,sound:`huh`},{letter:`I`,word:`insect`,emoji:`🐛`,sound:`ih`},{letter:`J`,word:`jeans`,emoji:`👖`,sound:`juh`},{letter:`K`,word:`key`,emoji:`🔑`,sound:`kuh`},{letter:`L`,word:`lion`,emoji:`🦁`,sound:`lll`},{letter:`M`,word:`moon`,emoji:`🌙`,sound:`mmm`},{letter:`N`,word:`nose`,emoji:`👃`,sound:`nnn`},{letter:`O`,word:`octopus`,emoji:`🐙`,sound:`oh`},{letter:`P`,word:`pig`,emoji:`🐷`,sound:`puh`},{letter:`Q`,word:`queen`,emoji:`👸`,sound:`kwuh`},{letter:`R`,word:`rabbit`,emoji:`🐰`,sound:`rrr`},{letter:`S`,word:`sun`,emoji:`☀️`,sound:`sss`},{letter:`T`,word:`tree`,emoji:`🌳`,sound:`tuh`},{letter:`U`,word:`umbrella`,emoji:`☂️`,sound:`uh`},{letter:`V`,word:`violin`,emoji:`🎻`,sound:`vvv`},{letter:`W`,word:`whale`,emoji:`🐳`,sound:`wuh`},{letter:`X`,word:`box`,emoji:`📦`,sound:`ks`,inside:!0},{letter:`Y`,word:`yarn`,emoji:`🧶`,sound:`yuh`},{letter:`Z`,word:`zebra`,emoji:`🦓`,sound:`zzz`}];function Ua(e){return Ha.find(t=>t.letter===e.toUpperCase())}function Wa(e){return e.inside?`${e.letter}. ${e.letter} is in ${e.word}.`:`${e.letter}. ${e.letter} is for ${e.word}.`}var Ga=Ha.map(e=>e.letter),Ka=`0123456789`.split(``),qa=Ha.map(e=>({id:e.letter,tile:q(`span`,{class:`big-glyph`,children:[e.letter,q(`small`,{children:e.letter.toLowerCase()})]}),card:q(`div`,{class:`letter-card`,children:[q(`span`,{class:`huge-glyph`,children:[e.letter,q(`small`,{children:e.letter.toLowerCase()})]}),q(`div`,{class:`letter-pic`,children:[q(jn,{e:e.emoji,size:`clamp(64px, 22vh, 140px)`}),q(`span`,{class:`word`,children:e.word})]})]}),speak:Wa(e),audioKey:`letters/${e.letter}`}));function Ja(){let e=Rr(),t=e.word.word.split(``).map((t,n)=>n===e.index?null:t);return{prompt:`${e.word.word}. Which letter is missing?`,praise:`Yes! ${e.answer.toUpperCase()}. ${e.word.word}!`,display:q(`div`,{class:`word-puzzle`,children:[q(jn,{e:e.word.emoji,size:`clamp(56px, 18vh, 120px)`,label:e.word.word}),q(`div`,{class:`word-slots`,children:t.map((e,t)=>q(`span`,{class:`slot ${e==null?`gap`:``}`,children:e==null?`?`:e.toUpperCase()},t))})]}),options:e.options.map(e=>({id:e,content:q(`span`,{children:e.toUpperCase()}),aria:e.toUpperCase()})),answer:e.answer}}function Ya({sub:e,item:t,chars:n,prefix:r,spoken:i}){let[a,o]=N(new Set);return P(()=>{An(r).then(o)},[t]),t&&n.includes(t)?q(Ba,{module:`abc`,sub:e,ch:t,activityId:r+t,spoken:i(t),sequence:n}):q(Va,{module:`abc`,sub:e,chars:n,prefix:r,done:a})}function Xa({sub:e,item:t}){return e===`complete-dolphin`?q(va,{kind:`letter`}):e===`letters`?q(Ca,{module:`abc`,activityPrefix:`abc-letter-`,items:qa,columns:9}):e===`trace-letters`?q(Ya,{sub:e,item:t,chars:Ga,prefix:`trace-letter-`,spoken:e=>`the letter ${e}`}):e===`trace-numbers`?q(Ya,{sub:e,item:t,chars:Ka,prefix:`trace-number-`,spoken:e=>`the number ${Ur(Number(e))}`}):e===`missing`?q(ua,{module:`abc`,activityId:`abc-missing-letter`,make:Ja,optionStyle:`letter`}):q(zn,{route:`abc`,title:`ABC & 123`,color:`var(--abc)`,tiles:[{id:`letters`,label:`Letters`,emoji:`🔤`,icon:`activity-letters`,spoken:`Tap a letter to meet it!`},{id:`trace-letters`,label:`Trace ABC`,emoji:`✏️`,icon:`activity-trace-abc`,spoken:`Pick a letter to trace!`},{id:`trace-numbers`,label:`Trace 123`,emoji:`✍️`,icon:`activity-trace-123`,spoken:`Pick a number to trace!`},{id:`missing`,label:`Missing letter`,emoji:`🧩`,icon:`activity-missing-letter`,spoken:`Find the missing letter!`}]})}var Za=5;function Qa(){let[e,t]=N(()=>Mr(Or).slice(0,Za)),[n,r]=N(0),[i,a]=N([]),o=F([]),[s,c]=N(!1),[l,u]=N(!1),d=e[n],f=d.word.split(``),p=()=>{a([]),o.current=[],c(!1)};P(()=>{U(`prompts/blend`,`Tap each letter to hear its sound.`)},[n,e]);let m=async e=>{if(s)return;let t=o.current.length;if(t>=f.length)return;if(e!==t){G(`tryAgain`),U(`prompts/blend-order`,`Start from the left!`);return}G(`tap`);let n=Ua(f[e]);U(`sounds/${n.letter}`,n.sound);let r=[...o.current,e];o.current=r,a(r),r.length===f.length&&(setTimeout(()=>{c(!0),G(`correct`),U(`words/${d.word}`,`${f.map(e=>Ua(e).sound).join(` `)}. ${d.word}!`)},700),await Tn(`read-blend-${d.word}`))},h=async()=>{n+1>=Za?(await En(`read-blend`,`reading`),u(!0)):(p(),r(n+1))};return q(Bn,{route:`reading`,right:q(un,{}),children:[q(`div`,{class:`round-dots`,children:Array.from({length:Za},(e,t)=>q(`span`,{class:t<n||t===n&&s?`on`:``},t))}),q(`div`,{class:`blend`,children:[q(`div`,{class:`blend-letters`,children:f.map((e,t)=>q(`button`,{class:`blend-letter ${i.includes(t)?`heard`:``} ${t===i.length&&!s?`next`:``}`,"aria-label":`Letter ${e.toUpperCase()}`,onClick:()=>void m(t),children:e},t))}),q(`div`,{class:`blend-reveal ${s?`show`:``}`,children:s?q(E,{children:[q(jn,{e:d.emoji,size:`clamp(64px, 22vh, 150px)`,label:d.word}),q(`span`,{class:`word`,children:d.word}),q(Fn,{onHear:()=>void U(`words/${d.word}`,d.word),label:`Hear ${d.word}`}),q(`button`,{class:`big-btn`,"aria-label":`Next word`,onClick:()=>void h(),children:`▶`})]}):q(`span`,{class:`mystery`,"aria-hidden":`true`,children:`❓`})})]}),l&&q(Hn,{onAgain:()=>{p(),t(Mr(Or).slice(0,Za)),r(0),u(!1)},onDone:()=>R(`reading`)})]})}var $a=Ha.map(e=>({id:e.letter,tile:q(`span`,{class:`big-glyph lower`,children:e.letter.toLowerCase()}),card:q(`div`,{class:`letter-card`,children:[q(`span`,{class:`huge-glyph lower`,children:e.letter.toLowerCase()}),q(`div`,{class:`letter-pic`,children:[q(jn,{e:e.emoji,size:`clamp(64px, 22vh, 140px)`}),q(`span`,{class:`word`,children:e.word})]})]}),speak:`${e.sound}. ${e.sound}. ${e.word}.`,audioKey:`sounds/${e.letter}`}));function eo(){let e=Hr();return{prompt:`Read the word. Which picture is it?`,hint:`Say each letter sound, then read the word again.`,praise:`Yes! ${e.word.word}!`,display:q(`span`,{class:`read-word`,children:e.word.word}),options:e.options.map(e=>({id:e.word,content:q(jn,{e:e.emoji}),aria:e.word})),answer:e.word.word}}function to({sub:e}){return e===`sounds`?q(Ca,{module:`reading`,activityPrefix:`read-sound-`,items:$a,columns:9}):e===`blend`?q(Qa,{}):e===`match`?q(ua,{module:`reading`,activityId:`read-match`,make:eo,optionStyle:`picture`}):q(zn,{route:`reading`,title:`Reading`,color:`var(--reading)`,tiles:[{id:`sounds`,label:`Letter sounds`,emoji:`🔊`,icon:`activity-letter-sounds`,spoken:`Tap a letter to hear its sound!`},{id:`blend`,label:`Sound it out`,emoji:`🐱`,icon:`activity-sound-it-out`,spoken:`Let's sound out words!`},{id:`match`,label:`Word match`,emoji:`🔎`,icon:`activity-word-match`,spoken:`Read the word and find the picture!`}]})}function no({animal:e,count:t}){return q(`div`,{class:`ocean-sum-group`,children:[q(`div`,{class:`ocean-add-animals`,"aria-hidden":`true`,children:Array.from({length:t},(t,n)=>q(`img`,{src:K(e),alt:``},n))}),q(`strong`,{"aria-label":`${t} ${e===`dolphin`?`dolphins`:`octopuses`}`,children:t})]})}var ro=`ocean-mission-step`,io=`ocean-mission`,ao={example:{title:`Ocean Mission`,instruction:`Watch Momo count. One dolphin!`},count:{title:`Count the dolphins`,instruction:`Tap each dolphin once to count it.`},add:{title:`Add ocean animals`,instruction:`Five dolphins plus ten octopuses. How many animals in all?`},finished:{title:`Mission complete!`,instruction:`You counted dolphins and added ocean friends. What would you like to do next?`}};function oo(){let[e,t]=N(null),[n,r]=N([]),i=F(new Map),[a,o]=N(!1),[s,c]=N(!1),l=F(!1),[u,d]=N(!1),f=e?ao[e]:null;P(()=>{let e=!0;return V.settings.get(ro).then(n=>{if(!e)return;let r=n?.value;t(r===`add`||r===`finished`?r:`example`)},()=>{e&&(d(!0),t(`example`))}),()=>{e=!1}},[]),P(()=>(e&&U(`mission/ocean/${e}`,ao[e].instruction),W),[e]);function p(e){if(i.current.has(e))return;let t=i.current.size+1;i.current.set(e,t),r([...i.current.keys()]),G(`tap`),U(`numbers/${t}`,Ur(t))}async function m(e){if(!l.current){l.current=!0,c(!0),d(!1);try{if(e===`add`||e===`finished`){let n=await V.transaction(`rw`,[V.settings,V.progress,V.stars,V.badges,V.drawings],async()=>(await V.settings.get(ro))?.value===`finished`?`finished`:(e===`finished`&&(await En(io,`math`),await Tn(io)),await V.settings.put({key:ro,value:e}),e));t(n)}else t(e)}catch{d(!0),t(e)}finally{c(!1),l.current=!1}}}function h(e){if(e===15){if(l.current)return;G(`correct`),m(`finished`)}else o(!0),U(`mission/ocean/hint`,`Start with ten octopuses, then count five more dolphins.`)}return q(Bn,{route:`adventure`,backSub:`ocean`,right:q(un,{}),class:`ocean-mission`,children:f&&e&&q(`div`,{class:`mission-scene`,children:[q(`div`,{class:`mission-guide`,children:q(tn,{pose:e===`finished`?`cheer`:`wave`})}),q(`div`,{class:`mission-content`,children:[q(`h1`,{children:f.title}),q(`div`,{class:`mission-instruction`,children:[q(`p`,{children:f.instruction}),q(Fn,{onHear:()=>void U(`mission/ocean/${e}`,f.instruction)})]}),e===`example`&&q(E,{children:[q(`div`,{class:`mission-count example-count`,"aria-label":`One dolphin`,children:[q(`img`,{src:K(`dolphin`),alt:``}),q(`strong`,{"aria-hidden":`true`,children:`1`})]}),q(`button`,{class:`mission-action`,onClick:()=>void m(`count`),children:`Let’s count`})]}),e===`count`&&q(E,{children:[q(`div`,{class:`mission-animal-row`,children:Array.from({length:5},(e,t)=>q(`button`,{class:`mission-count`,"aria-label":`Dolphin ${t+1}`,"aria-pressed":n.includes(t),onClick:()=>p(t),children:[q(`img`,{src:K(`dolphin`),alt:``}),n.includes(t)&&q(`strong`,{"aria-hidden":`true`,children:i.current.get(t)})]},t))}),q(`p`,{class:`mission-tally`,role:`status`,children:[n.length,` of 5 counted`]}),n.length===5&&q(`button`,{class:`mission-action`,disabled:s,onClick:()=>void m(`add`),children:`Add ocean animals`})]}),e===`add`&&q(E,{children:[q(`div`,{class:`ocean-addition`,children:[q(no,{animal:`dolphin`,count:5}),q(`span`,{class:`sum-plus`,"aria-hidden":`true`,children:`+`}),q(no,{animal:`octopus`,count:10})]}),q(`div`,{class:`mission-answers`,"aria-label":`Choose the total`,children:[13,15,16].map(e=>q(`button`,{disabled:s,onClick:()=>h(e),children:e},e))}),a&&q(`p`,{class:`mission-hint`,role:`status`,children:`Start with 10. Count 5 more dolphins.`})]}),e===`finished`&&q(`div`,{class:`mission-next`,children:[q(`button`,{class:`mission-action`,onClick:()=>R(`drawing`,`ocean-coloring`,`dolphin`),children:`Color a dolphin`}),q(`button`,{class:`mission-action mission-secondary`,onClick:()=>R(`math`,`count-to-100`),children:`Keep counting`})]}),u&&q(`p`,{class:`mission-hint`,role:`status`,children:`Progress could not be saved. You can keep playing.`})]})]})})}async function so(e,t,n=B,r=V){let i=await r.storyProgress.get([n,e]);await r.storyProgress.put({profileId:n,storyId:e,pageIndex:t,completedAt:i?.completedAt??null})}async function co(e,t=Qn,n=B,r=V,i=Date.now()){return r.transaction(`rw`,r.storyProgress,r.collectibles,async()=>{let a=await r.storyProgress.get([n,e]);await r.storyProgress.put({profileId:n,storyId:e,pageIndex:0,completedAt:a?.completedAt??i});let o=[];for(let a of tr(e,t))await r.collectibles.get([n,a])||(await r.collectibles.add({profileId:n,characterId:a,unlockedAt:i}),o.push(a));return o})}async function lo(e=B,t=V){return(await t.collectibles.where(`profileId`).equals(e).sortBy(`unlockedAt`)).map(e=>e.characterId)}function uo({sub:e}){let t=Ht.find(({id:t})=>t===e),n=t?$n().filter(({worldId:e})=>t.id===`treehouse`||e===t.id):[],[r,i]=N([]);P(()=>(t||lo().then(i),()=>W()),[t]);let a=Qn.characters.filter(({id:e,name:t})=>t&&r.includes(e));function o(e){G(`tap`),R(`adventure`,e)}return q(`main`,{class:`screen explorer-screen`,children:q(`div`,{class:`explorer-shell`,children:[q(`header`,{class:`explorer-header`,children:[q(`button`,{class:`round-btn`,"aria-label":t?`Back to adventure map`:`Back to home`,onClick:()=>{G(`tap`),R(t?`adventure`:`home`)},children:q(cn,{})}),q(un,{})]}),t?q(E,{children:[q(`section`,{class:`destination-banner world-${t.id}`,children:[q(`div`,{children:[q(`h1`,{children:t.name}),q(`p`,{children:t.theme})]}),t.id===`ocean`?q(`div`,{class:`ocean-scene`,"aria-hidden":`true`,children:[q(`img`,{class:`scene-dolphin swimming-dolphin`,src:K(`dolphin`),alt:``}),q(`img`,{class:`scene-octopus`,src:K(`octopus`),alt:``})]}):q(`img`,{src:K(t.id),alt:``})]}),q(`div`,{class:`destination-content`,children:[(t.activities.length>0||n.length>0)&&q(`section`,{children:[q(`h2`,{children:`Things to do`}),q(`div`,{class:`destination-actions`,children:[t.activities.map(({label:e,route:t,sub:n,item:r})=>q(`button`,{onClick:()=>{G(`tap`),R(t,n,r)},children:[e,q(`span`,{"aria-hidden":`true`,children:`→`})]},e)),n.map(e=>q(`button`,{class:`destination-story`,onClick:()=>{G(`tap`),R(`stories`,e.id)},children:[q(`span`,{children:[q(`span`,{"aria-hidden":`true`,children:`📖 `}),e.title[`en-US`]]}),q(`span`,{"aria-hidden":`true`,children:`→`})]},e.id))]})]}),q(`section`,{children:[q(`h2`,{children:`Discover`}),q(`div`,{class:`discovery-list`,children:t.discoveries.map(({name:e,fact:n,art:r},i)=>q(`article`,{children:[r&&q(`img`,{class:`discovery-animal`,src:K(r),alt:``}),q(`h3`,{children:e}),q(`p`,{children:n}),q(`button`,{class:`explorer-listen`,"aria-label":`Listen: ${e}`,onClick:()=>void U(`discovery/${t.id}/${i}`,n),children:`Listen`})]},e))})]})]})]}):q(E,{children:[q(`h1`,{class:`map-title`,children:`Adventure Map`}),q(`nav`,{class:`world-grid`,"aria-label":`Adventure worlds`,children:Ht.map(({id:e,name:t,theme:n})=>q(`button`,{class:`world-card world-${e}`,"aria-label":t,onClick:()=>o(e),children:[q(`img`,{src:K(e),alt:``}),q(`span`,{class:`world-caption`,children:[q(`strong`,{children:t}),q(`span`,{children:n})]}),q(`span`,{class:`explorer-arrow`,"aria-hidden":`true`,children:`→`})]},e))}),a.length>0&&q(`section`,{class:`explorer-games`,children:[q(`h2`,{children:`My Adventure Friends`}),q(`ul`,{class:`adventure-collection`,children:a.map(({id:e,name:t,species:n})=>q(`li`,{children:[q(`strong`,{children:t}),q(`span`,{children:n})]},e))})]})]})]})})}var fo={treehouse_baby_bibi:[{through:8,asset:`story-baby_bibi`,alt:``},{through:15,asset:`scene-treehouse-baby-bibi`,alt:`Baby Bibi rests on a soft yellow blanket on the floor, looking at a tiny white flower from Momo's hair.`}],jungle_bango:[{through:8,asset:`story-bango`,alt:``},{through:14,asset:`scene-jungle-bango`,alt:`A white stork stands beside a huge nest made of sticks high in a marsh tree.`}],treehouse_bimo:[{through:4,asset:`story-bimo`,alt:``},{through:14,asset:`scene-treehouse-bimo`,alt:`The blue city bus kneels at the curb with its door open and its entry step low.`}],mountain_bobble:[{through:4,asset:`story-bobble`,alt:``},{through:14,asset:`scene-mountain-bobble`,alt:`A six-pointed snowflake lands on a mitten near Bobble the snowman.`}],jungle_bongo:[{through:7,asset:`story-bongo`,alt:``},{through:15,asset:`scene-jungle-bongo`,alt:`Bongo the baby gorilla and his mother rest together in a leafy nest.`}],ocean_brooklyn:[{through:5,asset:`story-brooklyn`,alt:``},{through:19,asset:`scene-ocean-brooklyn`,alt:`A shy young reef shark pauses above bright corals in clear shallow water.`}],treehouse_captain_crumb:[{through:5,asset:`story-captain_crumb`,alt:``},{through:12,asset:`scene-treehouse-captain-crumb`,alt:`A line of garden ants follows Captain Crumb as he carries a big crumb along a windowsill.`}],treehouse_cari:[{through:6,asset:`story-cari`,alt:``},{through:13,asset:`scene-treehouse-cari`,alt:`Cari the red squirrel looks down at two green shoots growing beside buried nuts.`}],treehouse_cato:[{through:6,asset:`story-cato`,alt:``},{through:14,asset:`scene-treehouse-cato`,alt:`Cato the green caterpillar arches into a loop as he crawls along a leaf.`}],treehouse_cika:[{through:5,asset:`story-cika`,alt:``},{through:13,asset:`scene-treehouse-cika`,alt:`Cika the gecko watches safely from high on the bedroom wall, with curtains softly lit below.`}],ocean_clack:[{through:8,asset:`story-clack`,alt:``},{through:21,asset:`scene-ocean-clack`,alt:`Clack the sperm whale dives into cold deep water with a giant squid far below.`}],jungle_dilly:[{through:7,asset:`story-dilly`,alt:``},{through:15,asset:`scene-jungle-dilly`,alt:`Dilly the blue dragonfly hovers above a ring of mushrooms in wet grass.`}],mountain_domi:[{through:5,asset:`story-domi`,alt:``},{through:14,asset:`scene-mountain-domi`,alt:`Freshly shorn Domi stands beside a big pile of white fleece on the barn floor.`}],ocean_duyu:[{through:7,asset:`story-duyu`,alt:``},{through:13,asset:`scene-ocean-duyu`,alt:`Duyu the dugong grazes on a field of seagrass beneath the waves.`}],jungle_flipsy:[{through:7,asset:`story-flipsy`,alt:``},{through:12,asset:`scene-jungle-flipsy`,alt:`Flipsy the little brown bat drinks nectar from a pale blossom in the orchard at night.`}],jungle_gogo:[{through:7,asset:`story-gogo`,alt:``},{through:13,asset:`scene-jungle-gogo`,alt:`Gogo the silverback gorilla sits with both hands against his chest and another gorilla watches nearby.`}],treehouse_gurgle:[{through:7,asset:`story-gurgle`,alt:``},{through:16,asset:`scene-treehouse-gurgle`,alt:`Momo rests under a blanket on the sofa with a glass of water on a nearby table.`}],ocean_hermie:[{through:6,asset:`story-hermie`,alt:``},{through:16,asset:`scene-ocean-hermie`,alt:`Hermie the orange hermit crab examines two empty spiral shells on the wet sand.`}],desert_hettie:[{through:5,asset:`story-hettie`,alt:``},{through:12,asset:`scene-desert-hettie`,alt:`Hettie stands among her spotted hyena clan in tall golden grass.`}],treehouse_hikari:[{through:7,asset:`story-hikari`,alt:``},{through:14,asset:`scene-treehouse-hikari`,alt:`A row of blue train seats turns to face the wide window inside the white bullet train Hikari.`}],mountain_hoofie:[{through:7,asset:`story-hoofie`,alt:``},{through:15,asset:`scene-mountain-hoofie`,alt:`Hoofie the brown horse, with white nose and red saddle blanket, walks across Bromo's gray sea of sand below a distant plume of steam.`}],mountain_hooky:[{through:6,asset:`story-hooky`,alt:``},{through:16,asset:`scene-mountain-hooky`,alt:`Blue-eyed Hooky digs in the snow with his wide hoof to find plants underneath.`}],treehouse_jacko:[{through:8,asset:`story-jacko`,alt:``},{through:14,asset:`scene-treehouse-jacko`,alt:`A carved turnip lantern and Jacko the glowing pumpkin sit beside each other at dusk.`}],jungle_kabo:[{through:5,asset:`story-kabo`,alt:``},{through:15,asset:`scene-jungle-kabo`,alt:`Kabo the water buffalo wades through a muddy rice paddy with one wide hoof lifted.`}],jungle_kapi:[{through:7,asset:`story-kapi`,alt:``},{through:15,asset:`scene-jungle-kapi`,alt:`Kapi floats with only his capybara eyes, ears and nose above the river.`}],jungle_kemi:[{through:6,asset:`story-kemi`,alt:``},{through:13,asset:`scene-jungle-kemi`,alt:`Kemi the chameleon turns deep green with orange patches on a leafy branch.`}],treehouse_kong_at_the_museum:[{through:7,asset:`story-kong`,alt:``},{through:16,asset:`scene-treehouse-kong-at-the-museum`,alt:`A small clay gorilla model sits in a glass display case beside a larger original gorilla sculpture.`}],jungle_kuna:[{through:7,asset:`story-kuna`,alt:``},{through:13,asset:`scene-jungle-kuna`,alt:`Kuna and many fireflies exchange tiny green flashes across the garden at night.`}],treehouse_kuromi:[{through:8,asset:`story-kuromi`,alt:``},{through:13,asset:`scene-treehouse-kuromi`,alt:`The white rabbit with long ears sits by the door at the party, with colorful hats on a low table.`}],jungle_lebi:[{through:4,asset:`story-lebi`,alt:``},{through:15,asset:`scene-jungle-lebi`,alt:`Lebi the honeybee watches another bee dance on the golden honeycomb.`}],space_luna:[{through:4,asset:`story-luna`,alt:``},{through:13,asset:`scene-space-luna`,alt:`A flashlight shines on one side of a white ball in a dark observatory, showing a bright half and a shaded half.`}],ocean_mr_wobble:[{through:8,asset:`story-mr_wobble`,alt:``},{through:17,asset:`scene-ocean-mr-wobble`,alt:`Mr. Wobble, the orange seahorse, curls his tail around a swaying strand of seaweed.`}],jungle_nappy:[{through:7,asset:`story-nappy`,alt:``},{through:18,asset:`scene-jungle-nappy`,alt:`A sleepy gray koala carries her young joey on her back among eucalyptus leaves.`}],desert_ozi:[{through:7,asset:`story-ozi`,alt:``},{through:15,asset:`scene-desert-ozi`,alt:`An ostrich bends down to turn pale eggs in a shallow nest in the sandy ground.`}],treehouse_pickles:[{through:6,asset:`story-pickles`,alt:``},{through:13,asset:`scene-treehouse-pickles`,alt:`Pickles, the sleepy lavender-gray cat with a cream belly, jumps off a low table as his shadow shrinks on the wall.`}],ocean_pinkle:[{through:7,asset:`story-pinkle`,alt:``},{through:18,asset:`scene-ocean-pinkle`,alt:`Pinkle filters tiny food from shallow water with his pink head bent upside down.`}],treehouse_professor_puff:[{through:7,asset:`story-professor_puff`,alt:``},{through:13,asset:`scene-treehouse-professor-puff`,alt:`A clean bowl holds a soft mound of bread dough that has risen over its rim.`}],ocean_pudding:[{through:8,asset:`story-pudding`,alt:``},{through:14,asset:`scene-ocean-pudding`,alt:`Pudding the translucent violet jellyfish pulses gently through a deep blue aquarium.`}],ocean_pufi:[{through:4,asset:`story-pufi`,alt:``},{through:15,asset:`scene-ocean-pufi`,alt:`Pufi the round pufferfish floats above a reef with all his little spines showing.`}],jungle_rama:[{through:5,asset:`story-rama`,alt:``},{through:13,asset:`scene-jungle-rama`,alt:`Rama spreads his peacock tail into a huge shimmering fan in the garden.`}],mountain_rena:[{through:8,asset:`story-rena`,alt:``},{through:11,asset:`scene-mountain-rena`,alt:`A fire glows in a wooden cabin with Rena and her sleigh visible outside through the window.`}],jungle_ringo:[{through:7,asset:`story-ringo`,alt:``},{through:14,asset:`scene-jungle-ringo`,alt:`Several ring-tailed lemurs sit with their bellies facing the sun on a broad warm rock.`}],treehouse_rumble:[{through:8,asset:`story-rumble`,alt:``},{through:17,asset:`scene-treehouse-rumble`,alt:`A lightning flash lights up the purple night sky beyond a cosy living-room window.`}],ocean_selo:[{through:7,asset:`story-selo`,alt:``},{through:14,asset:`scene-ocean-selo`,alt:`Selo the gray harbor seal dives underwater and leaves a small stream of bubbles behind.`}],mountain_sigo:[{through:5,asset:`story-sigo`,alt:``},{through:13,asset:`scene-mountain-sigo`,alt:`A family of gray wolves watches from a clearing near the forest fence.`}],treehouse_sir_chomp:[{through:5,asset:`story-sir_chomp`,alt:``},{through:13,asset:`scene-treehouse-sir-chomp`,alt:`Sir Chomp, a friendly gray hammerhead shark, glides past a small school of fish under the aquarium's blue light.`}],treehouse_snuffle:[{through:7,asset:`story-snuffle`,alt:``},{through:17,asset:`scene-treehouse-snuffle`,alt:`Snuffle the hedgehog curls up under a warm nest of dry autumn leaves.`}],treehouse_spindle:[{through:6,asset:`story-spindle`,alt:``},{through:16,asset:`scene-treehouse-spindle`,alt:`Spindle the garden spider repairs a hole in a web beaded with rain.`}],ocean_splashy:[{through:8,asset:`story-splashy`,alt:``},{through:15,asset:`scene-ocean-splashy`,alt:`Splashy and his mother float together as she sets down a smooth stone.`}],desert_stretch:[{through:5,asset:`story-stretch`,alt:``},{through:13,asset:`scene-desert-stretch`,alt:`Stretch the giraffe uses his dark purple tongue to take a carrot.`}],desert_suri:[{through:7,asset:`story-suri`,alt:``},{through:14,asset:`scene-desert-suri`,alt:`One meerkat watches from a rock while the others disappear into their burrow.`}],treehouse_barong:[{through:6,asset:`story-barong`,alt:``},{through:15,asset:`scene-treehouse-barong`,alt:`A traditional Balinese Barong lion costume with a gold crown and long golden fur moves across a warmly lit dance stage.`}],treehouse_tomtom:[{through:7,asset:`story-tomtom`,alt:``},{through:17,asset:`scene-treehouse-tomtom`,alt:`Tomtom the red tomato with two shiny spots sits next to the green basket at a market stall.`}],treehouse_tori:[{through:7,asset:`story-tori`,alt:``},{through:13,asset:`scene-treehouse-tori`,alt:`Tori lowers his head to show the wide bony frill behind his three horns.`}],ocean_walu:[{through:7,asset:`story-walu`,alt:``},{through:15,asset:`scene-ocean-walu`,alt:`Walu plants his long tusks on the edge of the ice and lifts himself out of the sea.`}],treehouse_wiggy:[{through:7,asset:`story-wiggy`,alt:``},{through:16,asset:`scene-treehouse-wiggy`,alt:`Wiggy the pink earthworm tunnels through dark soil beneath roots and old leaves.`}],treehouse_zoom:[{through:8,asset:`story-zoom`,alt:``},{through:17,asset:`scene-treehouse-zoom`,alt:`Zoom the swallow sweeps low past a red kite with a blue stripe in a breezy field.`}],treehouse_falls_asleep_at_school:[{through:4,asset:`story-school-nap`,alt:``},{through:14,asset:`scene-treehouse-falls-asleep-at-school`,alt:`Momo sleeps on her classroom mat with a big covered drum in the corner.`}],treehouse_gets_lost_at_the_mall:[{through:7,asset:`story-mall`,alt:``},{through:16,asset:`scene-treehouse-gets-lost-at-the-mall`,alt:`Momo stands safely with a mall helper at a bright information desk.`}],space_awan:[{through:2,asset:`story-awan`,alt:``},{through:5,asset:`scene-space-awan`,alt:`Awan the fluffy white cloud grows heavy and gray with tiny drops of rain.`}],jungle_badu:[{through:5,asset:`story-badu`,alt:``},{through:14,asset:`scene-jungle-badu`,alt:`Badu the one-horned Javan rhino rolls happily in a muddy wallow.`}],jungle_bao:[{through:8,asset:`story-bao`,alt:``},{through:16,asset:`scene-jungle-bao`,alt:`A giant panda takes an afternoon nap across a snowy tree branch.`}],treehouse_bebi:[{through:8,asset:`story-bebi`,alt:``},{through:14,asset:`scene-treehouse-bebi`,alt:`Five yellow ducklings follow one another toward the little hut in the rice field.`}],mountain_beru:[{through:6,asset:`story-beru`,alt:``},{through:12,asset:`scene-mountain-beru`,alt:`Beru the brown bear happily licks honey off his paw beneath a tree.`}],space_bintra:[{through:6,asset:`story-bintra`,alt:``},{through:13,asset:`scene-space-bintra`,alt:`The little star Bintra shines in deep space with the warm golden Sun far in the background.`}],treehouse_bu_sami:[{through:5,asset:`story-bu_sami`,alt:``},{through:15,asset:`scene-treehouse-bu-sami`,alt:`A clean pail rests beside Bu Sami the brown and white cow in the barn at sunrise.`}],jungle_buya:[{through:8,asset:`story-buya`,alt:``},{through:15,asset:`scene-jungle-buya`,alt:`A mother crocodile carries one tiny hatchling carefully in her mouth beside the still pond.`}],desert_cita:[{through:6,asset:`story-cita`,alt:``},{through:14,asset:`scene-desert-cita`,alt:`Cita the slender spotted cheetah sprints across open grass with her long tail stretched out for balance.`}],treehouse_dino:[{through:4,asset:`story-dino`,alt:``},{through:11,asset:`scene-treehouse-dino`,alt:`Dino bends his very long neck over a nest of big eggs in a green valley.`}],treehouse_fina:[{through:6,asset:`story-fina`,alt:``},{through:13,asset:`scene-treehouse-fina`,alt:`Fina, an original long-eared fairy in a blue cloak, lays a fallen log over a stream with her glowing staff beside her.`}],jungle_gaga:[{through:6,asset:`story-gaga`,alt:``},{through:12,asset:`scene-jungle-gaga`,alt:`Gaga the elephant greets a tiny elephant calf walking alongside its mother across the grass.`}],jungle_garu:[{through:7,asset:`story-garu`,alt:``},{through:16,asset:`scene-jungle-garu`,alt:`Garu the brown crested Javan hawk-eagle soars above a green hillside on outstretched wings.`}],treehouse_guguk:[{through:4,asset:`story-guguk`,alt:``},{through:11,asset:`scene-treehouse-guguk`,alt:`Guguk, a small brown dog with one funny floppy ear, chases a ball across the garden.`}],treehouse_hami:[{through:6,asset:`story-hami`,alt:``},{through:14,asset:`scene-treehouse-hami`,alt:`Hami the golden hamster empties a little pile of sunflower seeds beside his wooden house.`}],jungle_hantu:[{through:7,asset:`story-hantu`,alt:``},{through:13,asset:`scene-jungle-hantu`,alt:`Hantu the spotty brown owl glides quietly between the trees at night.`}],jungle_kaka:[{through:7,asset:`story-kaka`,alt:``},{through:15,asset:`scene-jungle-kaka`,alt:`Kaka the white cockatoo with yellow crest holds the perch with his curved beak.`}],mountain_kambi:[{through:7,asset:`story-kambi`,alt:``},{through:15,asset:`scene-mountain-kambi`,alt:`Kambi the brown goat jumps from one rocky ledge to another.`}],desert_kangi:[{through:6,asset:`story-kangi`,alt:``},{through:15,asset:`scene-desert-kangi`,alt:`A little joey peeks from Kangi the kangaroo's pouch.`}],treehouse_keco:[{through:8,asset:`story-keco`,alt:``},{through:12,asset:`scene-treehouse-keco`,alt:`Keco the little brown cockroach stands by the garden door beside a freshly cleaned kitchen floor.`}],treehouse_keli:[{through:4,asset:`story-keli`,alt:``},{through:12,asset:`scene-treehouse-keli`,alt:`Keli the white rabbit nibbles a carrot in a sunny flower garden.`}],jungle_koko:[{through:4,asset:`story-koko`,alt:``},{through:14,asset:`scene-jungle-koko`,alt:`Koko the green frog watches tiny tadpoles swimming beneath the lily pads.`}],jungle_komo:[{through:7,asset:`story-komo`,alt:``},{through:13,asset:`scene-jungle-komo`,alt:`Komo the Komodo dragon warms himself on a sunlit rock above the coast.`}],jungle_kungki:[{through:6,asset:`story-kungki`,alt:``},{through:11,asset:`scene-jungle-kungki`,alt:`Kungki the sloth dozes among softly swaying leaves in the light of the setting sun.`}],jungle_kupi:[{through:5,asset:`story-kupi`,alt:``},{through:12,asset:`scene-jungle-kupi`,alt:`Kupi the orange and black butterfly drinks nectar through a thin curled proboscis.`}],treehouse_kura:[{through:6,asset:`story-kura`,alt:``},{through:14,asset:`scene-treehouse-kura`,alt:`Kura the old land tortoise draws his head into his large domed brown shell.`}],jungle_moni:[{through:5,asset:`story-moni`,alt:``},{through:14,asset:`scene-jungle-moni`,alt:`Two long-tailed monkeys calmly groom one another under a tree.`}],jungle_pan:[{through:5,asset:`story-pan`,alt:``},{through:11,asset:`scene-jungle-pan`,alt:`Pan the giant panda looks down into a protected bamboo hollow where tiny pink Pipi rests.`}],jungle_pano:[{through:8,asset:`story-pano`,alt:``},{through:12,asset:`scene-jungle-pano`,alt:`Pano the black panther curls up to sleep on a sturdy branch in the moonlight.`}],treehouse_pelan:[{through:6,asset:`story-pelan`,alt:``},{through:11,asset:`scene-treehouse-pelan`,alt:`Pelan the snail stretches his two eye stalks above a wet green leaf at dusk.`}],ocean_pino:[{through:7,asset:`story-pino`,alt:``},{through:16,asset:`scene-ocean-pino`,alt:`An emperor penguin keeps an egg on its feet under a fold of feathers on the ice.`}],treehouse_rako:[{through:4,asset:`story-rako`,alt:``},{through:13,asset:`scene-treehouse-rako`,alt:`Rako the raccoon feels for his food with both paws in shallow water.`}],jungle_rimau:[{through:6,asset:`story-rimau`,alt:``},{through:12,asset:`scene-jungle-rimau`,alt:`Rimau the orange Sumatran tiger swims across a cool forest river.`}],jungle_rusi:[{through:7,asset:`story-rusi`,alt:``},{through:14,asset:`scene-jungle-rusi`,alt:`Rusi the brown deer with branching antlers leaps over a narrow forest stream.`}],desert_singgo:[{through:4,asset:`story-singgo`,alt:``},{through:11,asset:`scene-desert-singgo`,alt:`Singgo the lion meets his lioness and playful cubs in the golden grass.`}],ocean_hiyu:[{through:7,asset:`story-hiyu`,alt:``},{through:12,asset:`scene-ocean-hiyu`,alt:`Hiyu and two smaller whale sharks swim through a warm sea full of little colorful fish.`}],treehouse_tiku:[{through:5,asset:`story-tiku`,alt:``},{through:14,asset:`scene-treehouse-tiku`,alt:`Tiku the gray mouse puts his whiskers into a gap under a wooden cupboard.`}],ocean_tutu:[{through:7,asset:`story-tutu`,alt:``},{through:12,asset:`scene-ocean-tutu`,alt:`Tutu the sea turtle floats by the surface as the sea turns pink at sunset.`}],jungle_utan:[{through:4,asset:`story-utan`,alt:``},{through:13,asset:`scene-jungle-utan`,alt:`Utan the orange orangutan holds a wide green leaf over his head in the rain.`}],treehouse_first_day_at_school:[{through:4,asset:`story-first_day_at_school`,alt:``},{through:12,asset:`scene-treehouse-first-day-at-school`,alt:`Momo and Nina build a little tower of bright blocks on their first school day.`}],ocean_dolphin:[{through:2,asset:`story-pippa-1`,alt:`Momo and her parents meet Pak Made by a wooden boat on a Bali beach before sunrise.`},{through:7,asset:`story-pippa-2`,alt:`In her orange life jacket, Momo watches dolphins from the boat with her parents.`},{through:14,asset:`story-pippa-3`,alt:`Pippa, a grey bottlenose dolphin, surfaces to breathe in the calm sea.`},{through:17,asset:`story-pippa-4`,alt:`Momo has breakfast on the beach in the morning sun.`}],ocean_okta:[{through:1,asset:`story-okta-1`,alt:`Okta the grey octopus in a rocky tide pool beside a glass bottle.`},{through:4,asset:`story-okta-2`,alt:`Okta squeezes out through the narrow neck of the bottle.`},{through:9,asset:`story-okta-3`,alt:`Okta turns reddish brown and bumpy to blend in with the red seaweed.`},{through:14,asset:`story-okta-4`,alt:`Sandy-coloured Okta rests by the bottle in the quiet tide pool.`}],ocean_whale:[{through:4,asset:`story-mudge-1`,alt:`Momo stands with Grandma and Grandpa behind the railing on the windy Oregon coast.`},{through:10,asset:`story-mudge-2`,alt:`Momo watches from behind the cliff railing as a grey whale surfaces.`},{through:17,asset:`story-mudge-3`,alt:`Mudge turns onto his side near the sea floor, where tiny animals live.`},{through:22,asset:`story-mudge-4`,alt:`Mudge’s tail rises above the water as Momo and her grandparents watch from behind the railing.`}],jungle_toucan:[{through:2,asset:`story-tango-1`,alt:`Momo and her parents cross a hanging bridge above Costa Rica’s misty rainforest.`},{through:6,asset:`story-tango-2`,alt:`Tango perches on a branch beside the bridge, his big colorful bill turned toward Momo.`},{through:14,asset:`story-tango-3`,alt:`Tango catches a berry with his large bill in the rainforest canopy.`},{through:19,asset:`story-tango-4`,alt:`Momo eats pineapple with her parents on the cabin veranda.`}],mountain_yak:[{through:2,asset:`story-yoyo-1`,alt:`Momo, Dad, and Pasang look up at the snowy peaks above a village in Nepal.`},{through:5,asset:`story-yoyo-2`,alt:`Momo and the adults wait next to the uphill rocks while loaded yaks pass.`},{through:12,asset:`story-yoyo-3`,alt:`Yoyo has curved horns and a thick, shaggy coat for the cold mountains.`},{through:17,asset:`story-yoyo-4`,alt:`Momo holds a cup of tea by a window, with grazing yaks outside.`}],desert_camel:[{through:3,asset:`story-humphrey-1`,alt:`Momo and her family meet Youssef and the camels among the golden dunes of Morocco.`},{through:6,asset:`story-humphrey-2`,alt:`Momo and Dad ride a camel, with Momo holding the saddle as Youssef guides them.`},{through:12,asset:`story-humphrey-3`,alt:`Humphrey shows his long lashes, long face, and single hump.`},{through:17,asset:`story-humphrey-4`,alt:`Momo has dinner in a desert camp while the camels rest under a purple sky.`}]};function po(e,t){let n=/^p(\d+)$/.exec(t),r=n?Number(n[1]):0;return r>0?fo[e]?.find(({through:e})=>r<=e):void 0}var mo={ocean_dolphin:`story-pippa-3`,ocean_whale:`story-mudge-3`,jungle_toucan:`story-tango-3`,mountain_yak:`story-yoyo-3`,desert_camel:`story-humphrey-3`};function ho(e,t){return mo[e]??(t?po(e,t)?.asset:void 0)}function go(e){let t=e.indexOf(` `);return t<0?{pic:``,text:e}:{pic:e.slice(0,t),text:e.slice(t+1)}}function _o({storyId:e,questions:t,onDone:n}){let[r,i]=N(0),[a,o]=N(new Set),[s,c]=N(!1),[l,u]=N(`wave`),d=t[r],f=d.prompt[`en-US`]??``,p=I(()=>Mr(d.choices??[]),[d.id]),m=()=>void U(`story/${e}/${d.id}`,r===0?`Let's remember the story! ${f}`:f);P(m,[d.id]);let h=l=>{if(s||a.has(l))return;let{text:f}=go(l);l===d.answer?(G(`correct`),u(`cheer`),c(!0),U(`q/praise`,`Yes! ${f}! Good listening!`),setTimeout(async()=>{r+1<t.length?(i(r+1),o(new Set),c(!1),u(`wave`)):(await Tn(`story-quiz-${e}`),n())},1500)):(G(`tryAgain`),u(`thinking`),o(new Set(a).add(l)),U(`prompts/try-again`,`Hmm, not ${f}. Try again!`))};return q(`div`,{class:`story-quiz`,children:[q(`div`,{class:`story-quiz-head`,children:[q(tn,{pose:l}),q(`div`,{children:[q(`p`,{class:`story-quiz-title`,children:`Let's remember!`}),q(`p`,{class:`story-quiz-prompt`,children:f})]}),q(Fn,{onHear:m})]}),q(`div`,{class:`story-quiz-choices`,role:`group`,"aria-label":f,children:p.map(e=>{let{pic:t,text:n}=go(e);return q(`button`,{class:`story-quiz-choice ${a.has(e)?`tried`:s&&e===d.answer?`right`:``}`,"aria-label":n,disabled:a.has(e),onClick:()=>h(e),children:[q(`span`,{class:`story-quiz-pic`,"aria-hidden":`true`,children:t}),q(`span`,{children:n})]},e)})}),q(`div`,{class:`story-quiz-foot`,children:[q(`span`,{class:`story-count`,"aria-label":`Question ${r+1} of ${t.length}`,children:[r+1,` / `,t.length]}),q(`button`,{class:`home-map-link`,onClick:()=>{G(`tap`),n()},children:`Skip`})]})]})}function vo({sub:e}){let t=e?er(e):void 0;if(t)return q(bo,{story:t},t.id);let n=$n();return q(Bn,{route:`home`,class:`story`,children:n.length===0?q(`div`,{class:`center`,children:[q(tn,{pose:`sleepy`}),q(`p`,{class:`title`,children:`Stories are coming soon!`})]}):q(E,{children:[q(`h1`,{class:`menu-title`,children:`Stories`}),q(`div`,{class:`story-shelves`,children:Ht.map(e=>{let t=n.filter(t=>t.worldId===e.id);return t.length?q(`section`,{class:`story-world`,"aria-label":e.name,children:[q(`h2`,{children:[e.name,` `,q(`span`,{children:t.length})]}),q(`nav`,{class:`story-shelf`,"aria-label":`${e.name} stories`,children:t.map(e=>q(`button`,{class:`story-card world-${e.worldId}`,"aria-label":e.title[Jn],onClick:()=>{G(`tap`),R(`stories`,e.id)},children:[q(`img`,{src:K(ho(e.id,e.pages[0]?.id)??e.worldId),alt:``,draggable:!1,loading:`lazy`}),q(`span`,{class:`story-card-title`,children:e.title[Jn]})]},e.id))})]},e.id):null})})]})})}function yo({art:e}){let[t,n]=N(!1);return t?null:q(`figure`,{class:`story-illustration`,children:q(`img`,{src:K(e.asset),alt:e.alt,draggable:!1,onError:()=>n(!0)})})}function bo({story:e}){let[t,n]=N(0),[r,i]=N(!1),a=nr(e),[o,s]=N(!1),[c,l]=N(!1),{bedtimeMode:u}=wt(),d=!u&&Ht.some(({id:t})=>t===e.worldId),f=e.pages.length-1,p=e.pages[t],m=p.text[`en-US`]??``,h=po(e.id,p.id);return P(()=>{W(),so(e.id,t)},[t]),P(()=>()=>W(),[]),q(Bn,{route:`stories`,class:`story`,title:e.title[Jn],children:r&&o?q(_o,{storyId:e.id,questions:a,onDone:()=>s(!1)}):r?q(`div`,{class:`center`,children:[q(tn,{pose:`sleepy`}),q(`p`,{class:`title`,children:`The end. Good night!`}),c&&!u&&q(`p`,{children:`You found an Adventure Friend!`}),q(`div`,{class:`celebration-actions`,children:[q(`button`,{class:`big-btn secondary`,"aria-label":`Read again`,onClick:()=>{i(!1),s(!1),l(!1),n(0)},children:`🔁 Again`}),d&&q(`button`,{class:`big-btn secondary`,onClick:()=>R(`adventure`,e.worldId),children:`Explore`}),q(`button`,{class:`big-btn`,"aria-label":`Done`,onClick:()=>R(`stories`),children:`✅ Done`})]})]}):q(E,{children:[q(`div`,{class:`story-page`,children:[h&&q(yo,{art:h},h.asset),q(`div`,{class:`story-text`,tabIndex:0,role:`region`,"aria-label":`Story text`,children:m.split(/\n\s*\n/).map((e,t)=>e===`Today I Learned`?q(`h2`,{class:`story-learned`,children:e},t):q(`p`,{children:e},t))},p.id)]}),q(`div`,{class:`story-nav`,children:[q(`button`,{class:`round-btn`,"aria-label":`Previous page`,disabled:t===0,onClick:()=>{G(`tap`),n(t-1)},children:`◀`}),q(Fn,{onHear:()=>void U(p.audioAssetId??`story/${e.id}/${p.id}`,m)}),q(`span`,{class:`story-count`,"aria-label":`Page ${t+1} of ${f+1}`,children:[t+1,` / `,f+1]}),q(`button`,{class:`round-btn`,"aria-label":t===f?`Finish story`:`Next page`,onClick:()=>{G(`tap`),t<f?n(t+1):(a.length&&s(!0),i(!0),co(e.id).then(e=>l(e.length>0)))},children:`▶`})]})]})})}function xo({onClose:e}){return P(()=>{U(`prompts/rest`,`You've played a lot today! Maybe time for a little rest?`)},[]),q(`div`,{class:`celebration`,role:`dialog`,"aria-label":`Time for a rest`,children:[q(tn,{pose:`sleepy`}),q(`p`,{class:`title`,children:`Time for a little rest?`}),q(`button`,{class:`big-btn`,"aria-label":`OK`,onClick:e,children:`👍 OK`})]})}function So(){let e=rt(),[t,n]=N(!1),[r,i]=N(!1),[a,o]=N(!1),[s,c]=N(!1),{bedtimeMode:l}=wt();if(P(()=>{document.body.classList.toggle(`bedtime`,l)},[l]),P(()=>(xt().then(e=>{o(!e.onboardingDone),n(!0)}),Ot(async e=>{let t=St().dailyTargetMinutes*60,n=`rest-shown-${H()}`;e>=t&&!await V.settings.get(n)&&(await V.settings.put({key:n,value:!0}),c(!0))})),[]),!t)return null;if(!r&&e.route!==`parent`)return q(Gn,{onStart:()=>{i(!0),a&&Ct({onboardingDone:!0})}});let u;switch(e.route){case`parent`:u=q(Tr,{});break;case`rewards`:u=q(Gr,{});break;case`drawing`:u=q(la,{sub:e.sub,item:e.item});break;case`math`:u=q(Oa,{sub:e.sub});break;case`abc`:u=q(Xa,{sub:e.sub,item:e.item});break;case`reading`:u=q(to,{sub:e.sub});break;case`adventure`:u=e.sub===`ocean-mission`?q(oo,{}):q(uo,{sub:e.sub});break;case`stories`:u=q(vo,{sub:e.sub});break;default:u=q(ar,{firstTime:a})}return q(E,{children:[u,q(Un,{}),s&&e.route!==`parent`&&q(xo,{onClose:()=>c(!1)})]})}var Co=`le-access-ok`,wo=`254258acbeaab396161948ae8ba51f06599e9eb490fa8aad8982548a010c191d`;function To(e){return e.replace(/[\s-]+/g,``).toUpperCase()}async function Eo(e){let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e));return[...new Uint8Array(t)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function Do(e,t=wo){return await Eo(To(e))===t}function Oo(e=wo){if(!e)return!1;try{return localStorage.getItem(Co)!==e}catch{return!0}}function ko(e=wo){try{localStorage.setItem(Co,e)}catch{}}function Ao({onOpen:e}){let[t,n]=N(``),[r,i]=N(!1);return q(`div`,{class:`screen access-gate`,children:q(`form`,{class:`gate`,onSubmit:async n=>{n.preventDefault(),await Do(t)?(ko(),e()):i(!0)},children:[q(`h1`,{class:`menu-title`,children:`Little Explorer`}),q(`p`,{class:`question`,children:`Grown-ups: please enter the access code.`}),q(`input`,{class:`access-input`,"aria-label":`Access code`,autocomplete:`off`,autocapitalize:`characters`,spellcheck:!1,value:t,onInput:e=>{n(e.target.value),i(!1)}}),r&&q(`p`,{class:`access-wrong`,role:`alert`,children:`That code doesn't match. Please try again.`}),q(`button`,{class:`big-btn`,type:`submit`,disabled:!t.trim(),children:`Open`})]})})}if(Me({immediate:!0,onRegisteredSW(e,t){if(!t)return;let n=()=>{navigator.onLine&&t.update().catch(()=>{})};document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&n()}),setInterval(n,36e5)}}),`serviceWorker`in navigator&&navigator.serviceWorker.controller){let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,window.location.reload())})}_t(),screen.orientation.lock?.(`landscape`).catch(()=>{});var jo=document.getElementById(`app`),Mo=()=>Se(q(So,{}),jo);Oo()?Se(q(Ao,{onOpen:Mo}),jo):Mo();