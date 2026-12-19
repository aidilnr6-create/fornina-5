var Kx=Object.defineProperty;var Qx=(o,e,i)=>e in o?Kx(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var Bt=(o,e,i)=>Qx(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Ad={exports:{}},Ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ev;function Jx(){if(Ev)return Ml;Ev=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return Ml.Fragment=e,Ml.jsx=i,Ml.jsxs=i,Ml}var Tv;function $x(){return Tv||(Tv=1,Ad.exports=Jx()),Ad.exports}var ue=$x(),Rd={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bv;function tE(){if(bv)return re;bv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(U){return U===null||typeof U!="object"?null:(U=S&&U[S]||U["@@iterator"],typeof U=="function"?U:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,M={};function O(U,j,pt){this.props=U,this.context=j,this.refs=M,this.updater=pt||T}O.prototype.isReactComponent={},O.prototype.setState=function(U,j){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,j,"setState")},O.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function P(){}P.prototype=O.prototype;function w(U,j,pt){this.props=U,this.context=j,this.refs=M,this.updater=pt||T}var F=w.prototype=new P;F.constructor=w,x(F,O.prototype),F.isPureReactComponent=!0;var N=Array.isArray;function L(){}var I={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function A(U,j,pt){var ut=pt.ref;return{$$typeof:o,type:U,key:j,ref:ut!==void 0?ut:null,props:pt}}function H(U,j){return A(U.type,j,U.props)}function tt(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function $(U){var j={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(pt){return j[pt]})}var rt=/\/+/g;function lt(U,j){return typeof U=="object"&&U!==null&&U.key!=null?$(""+U.key):j.toString(36)}function G(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(L,L):(U.status="pending",U.then(function(j){U.status==="pending"&&(U.status="fulfilled",U.value=j)},function(j){U.status==="pending"&&(U.status="rejected",U.reason=j)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function et(U,j,pt,ut,Tt){var kt=typeof U;(kt==="undefined"||kt==="boolean")&&(U=null);var Dt=!1;if(U===null)Dt=!0;else switch(kt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(U.$$typeof){case o:case e:Dt=!0;break;case _:return Dt=U._init,et(Dt(U._payload),j,pt,ut,Tt)}}if(Dt)return Tt=Tt(U),Dt=ut===""?"."+lt(U,0):ut,N(Tt)?(pt="",Dt!=null&&(pt=Dt.replace(rt,"$&/")+"/"),et(Tt,j,pt,"",function(oe){return oe})):Tt!=null&&(tt(Tt)&&(Tt=H(Tt,pt+(Tt.key==null||U&&U.key===Tt.key?"":(""+Tt.key).replace(rt,"$&/")+"/")+Dt)),j.push(Tt)),1;Dt=0;var Rt=ut===""?".":ut+":";if(N(U))for(var Ft=0;Ft<U.length;Ft++)ut=U[Ft],kt=Rt+lt(ut,Ft),Dt+=et(ut,j,pt,kt,Tt);else if(Ft=E(U),typeof Ft=="function")for(U=Ft.call(U),Ft=0;!(ut=U.next()).done;)ut=ut.value,kt=Rt+lt(ut,Ft++),Dt+=et(ut,j,pt,kt,Tt);else if(kt==="object"){if(typeof U.then=="function")return et(G(U),j,pt,ut,Tt);throw j=String(U),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function q(U,j,pt){if(U==null)return U;var ut=[],Tt=0;return et(U,ut,"","",function(kt){return j.call(pt,kt,Tt++)}),ut}function mt(U){if(U._status===-1){var j=U._result,pt=j();pt.then(function(ut){(U._status===0||U._status===-1)&&(U._status=1,U._result=ut,pt.status===void 0&&(pt.status="fulfilled",pt.value=ut))},function(ut){(U._status===0||U._status===-1)&&(U._status=2,U._result=ut,pt.status===void 0&&(pt.status="rejected",pt.reason=ut))}),U._status===-1&&(U._status=0,U._result=pt)}if(U._status===1)return U._result.default;throw U._result}var vt=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function Et(U){var j=I.T,pt={};pt.types=j!==null?j.types:null,I.T=pt;try{var ut=U(),Tt=I.S;Tt!==null&&Tt(pt,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(L,vt)}catch(kt){vt(kt)}finally{j!==null&&pt.types!==null&&(j.types=pt.types),I.T=j}}function Wt(U){var j=I.T;if(j!==null){var pt=j.types;pt===null?j.types=[U]:pt.indexOf(U)===-1&&pt.push(U)}else Et(Wt.bind(null,U))}var te={map:q,forEach:function(U,j,pt){q(U,function(){j.apply(this,arguments)},pt)},count:function(U){var j=0;return q(U,function(){j++}),j},toArray:function(U){return q(U,function(j){return j})||[]},only:function(U){if(!tt(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return re.Activity=m,re.Children=te,re.Component=O,re.Fragment=i,re.Profiler=l,re.PureComponent=w,re.StrictMode=s,re.Suspense=p,re.ViewTransition=v,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,re.__COMPILER_RUNTIME={__proto__:null,c:function(U){return I.H.useMemoCache(U)}},re.addTransitionType=Wt,re.cache=function(U){return function(){return U.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(U,j,pt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var ut=x({},U.props),Tt=U.key;if(j!=null)for(kt in j.key!==void 0&&(Tt=""+j.key),j)!C.call(j,kt)||kt==="key"||kt==="__self"||kt==="__source"||kt==="ref"&&j.ref===void 0||(ut[kt]=j[kt]);var kt=arguments.length-2;if(kt===1)ut.children=pt;else if(1<kt){for(var Dt=Array(kt),Rt=0;Rt<kt;Rt++)Dt[Rt]=arguments[Rt+2];ut.children=Dt}return A(U.type,Tt,ut)},re.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:f,_context:U},U},re.createElement=function(U,j,pt){var ut,Tt={},kt=null;if(j!=null)for(ut in j.key!==void 0&&(kt=""+j.key),j)C.call(j,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(Tt[ut]=j[ut]);var Dt=arguments.length-2;if(Dt===1)Tt.children=pt;else if(1<Dt){for(var Rt=Array(Dt),Ft=0;Ft<Dt;Ft++)Rt[Ft]=arguments[Ft+2];Tt.children=Rt}if(U&&U.defaultProps)for(ut in Dt=U.defaultProps,Dt)Tt[ut]===void 0&&(Tt[ut]=Dt[ut]);return A(U,kt,Tt)},re.createRef=function(){return{current:null}},re.forwardRef=function(U){return{$$typeof:d,render:U}},re.isValidElement=tt,re.lazy=function(U){return{$$typeof:_,_payload:{_status:-1,_result:U},_init:mt}},re.memo=function(U,j){return{$$typeof:g,type:U,compare:j===void 0?null:j}},re.startTransition=Et,re.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},re.use=function(U){return I.H.use(U)},re.useActionState=function(U,j,pt){return I.H.useActionState(U,j,pt)},re.useCallback=function(U,j){return I.H.useCallback(U,j)},re.useContext=function(U){return I.H.useContext(U)},re.useDebugValue=function(){},re.useDeferredValue=function(U,j){return I.H.useDeferredValue(U,j)},re.useEffect=function(U,j){return I.H.useEffect(U,j)},re.useEffectEvent=function(U){return I.H.useEffectEvent(U)},re.useId=function(){return I.H.useId()},re.useImperativeHandle=function(U,j,pt){return I.H.useImperativeHandle(U,j,pt)},re.useInsertionEffect=function(U,j){return I.H.useInsertionEffect(U,j)},re.useLayoutEffect=function(U,j){return I.H.useLayoutEffect(U,j)},re.useMemo=function(U,j){return I.H.useMemo(U,j)},re.useOptimistic=function(U,j){return I.H.useOptimistic(U,j)},re.useReducer=function(U,j,pt){return I.H.useReducer(U,j,pt)},re.useRef=function(U){return I.H.useRef(U)},re.useState=function(U){return I.H.useState(U)},re.useSyncExternalStore=function(U,j,pt){return I.H.useSyncExternalStore(U,j,pt)},re.useTransition=function(){return I.H.useTransition()},re.version="19.3.1",re}var Av;function sm(){return Av||(Av=1,Rd.exports=tE()),Rd.exports}var fn=sm(),Cd={exports:{}},yl={},wd={exports:{}},Dd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rv;function eE(){return Rv||(Rv=1,(function(o){function e(G,et){var q=G.length;G.push(et);t:for(;0<q;){var mt=q-1>>>1,vt=G[mt];if(0<l(vt,et))G[mt]=et,G[q]=vt,q=mt;else break t}}function i(G){return G.length===0?null:G[0]}function s(G){if(G.length===0)return null;var et=G[0],q=G.pop();if(q!==et){G[0]=q;t:for(var mt=0,vt=G.length,Et=vt>>>1;mt<Et;){var Wt=2*(mt+1)-1,te=G[Wt],U=Wt+1,j=G[U];if(0>l(te,q))U<vt&&0>l(j,te)?(G[mt]=j,G[U]=q,mt=U):(G[mt]=te,G[Wt]=q,mt=Wt);else if(U<vt&&0>l(j,q))G[mt]=j,G[U]=q,mt=U;else break t}}return et}function l(G,et){var q=G.sortIndex-et.sortIndex;return q!==0?q:G.id-et.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],_=1,m=null,v=3,S=!1,E=!1,T=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function w(G){for(var et=i(g);et!==null;){if(et.callback===null)s(g);else if(et.startTime<=G)s(g),et.sortIndex=et.expirationTime,e(p,et);else break;et=i(g)}}function F(G){if(T=!1,w(G),!E)if(i(p)!==null)E=!0,N||(N=!0,tt());else{var et=i(g);et!==null&&lt(F,et.startTime-G)}}var N=!1,L=-1,I=5,C=-1;function A(){return x?!0:!(o.unstable_now()-C<I)}function H(){if(x=!1,N){var G=o.unstable_now();C=G;var et=!0;try{t:{E=!1,T&&(T=!1,O(L),L=-1),S=!0;var q=v;try{e:{for(w(G),m=i(p);m!==null&&!(m.expirationTime>G&&A());){var mt=m.callback;if(typeof mt=="function"){m.callback=null,v=m.priorityLevel;var vt=mt(m.expirationTime<=G);if(G=o.unstable_now(),typeof vt=="function"){m.callback=vt,w(G),et=!0;break e}m===i(p)&&s(p),w(G)}else s(p);m=i(p)}if(m!==null)et=!0;else{var Et=i(g);Et!==null&&lt(F,Et.startTime-G),et=!1}}break t}finally{m=null,v=q,S=!1}et=void 0}}finally{et?tt():N=!1}}}var tt;if(typeof P=="function")tt=function(){P(H)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,rt=$.port2;$.port1.onmessage=H,tt=function(){rt.postMessage(null)}}else tt=function(){M(H,0)};function lt(G,et){L=M(function(){G(o.unstable_now())},et)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(G){G.callback=null},o.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<G?Math.floor(1e3/G):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(G){switch(v){case 1:case 2:case 3:var et=3;break;default:et=v}var q=v;v=et;try{return G()}finally{v=q}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(G,et){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var q=v;v=G;try{return et()}finally{v=q}},o.unstable_scheduleCallback=function(G,et,q){var mt=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?mt+q:mt):q=mt,G){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=q+vt,G={id:_++,callback:et,priorityLevel:G,startTime:q,expirationTime:vt,sortIndex:-1},q>mt?(G.sortIndex=q,e(g,G),i(p)===null&&G===i(g)&&(T?(O(L),L=-1):T=!0,lt(F,q-mt))):(G.sortIndex=vt,e(p,G),E||S||(E=!0,N||(N=!0,tt()))),G},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(G){var et=v;return function(){var q=v;v=et;try{return G.apply(this,arguments)}finally{v=q}}}})(Dd)),Dd}var Cv;function nE(){return Cv||(Cv=1,wd.exports=eE()),wd.exports}var Ud={exports:{}},Hn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wv;function iE(){if(wv)return Hn;wv=1;var o=sm();function e(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)m+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,m,v){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:_,containerInfo:m,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(_){return{$$typeof:f,_reason:_}},Hn.createPortal=function(_,m){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(_,m,null,v)},Hn.flushSync=function(_){var m=p.T,v=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=m,s.p=v,s.d.f()}},Hn.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(_,m))},Hn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Hn.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var v=m.as,S=g(v,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;v==="style"?s.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:T}):v==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Hn.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var v=g(m.as,m.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(_)},Hn.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var v=m.as,S=g(v,m.crossOrigin);s.d.L(_,v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Hn.preloadModule=function(_,m){if(typeof _=="string")if(m){var v=g(m.as,m.crossOrigin);s.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(_)},Hn.requestFormReset=function(_){s.d.r(_)},Hn.unstable_batchedUpdates=function(_,m){return _(m)},Hn.useFormState=function(_,m,v){return p.H.useFormState(_,m,v)},Hn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var Dv;function aE(){if(Dv)return Ud.exports;Dv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ud.exports=iE(),Ud.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function sE(){if(Uv)return yl;Uv=1;var o=nE(),e=sm(),i=aE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return p(c),t;if(u===r)return p(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var y=!1,b=c.child;b;){if(b===a){y=!0,a=c,r=u;break}if(b===r){y=!0,r=c,a=u;break}b=b.sibling}if(!y){for(b=u.child;b;){if(b===a){y=!0,a=u,r=c;break}if(b===r){y=!0,r=u,a=c;break}b=b.sibling}if(!y)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=v(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,O=null;function P(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function w(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(M=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function N(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,I=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),tt=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),rt=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),et=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),mt=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),Et=Symbol.for("react.activity"),Wt=Symbol.for("react.legacy_hidden"),te=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),pt=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=pt&&t[pt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function kt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case $:return"Profiler";case tt:return"StrictMode";case et:return"Suspense";case q:return"SuspenseList";case Et:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case lt:return t.displayName||"Context";case rt:return(t._context.displayName||"Context")+".Consumer";case G:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case mt:return n=t.displayName||null,n!==null?n:kt(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return kt(t(n))}catch{}}return null}var Dt=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ft=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},k=[],Mn=-1;function le(t){return{current:t}}function Jt(t){0>Mn||(t.current=k[Mn],k[Mn]=null,Mn--)}function Ct(t,n){Mn++,k[Mn]=t.current,t.current=n}var Ae=le(null),qt=le(null),z=le(null),R=le(null);function at(t,n){switch(Ct(z,n),Ct(qt,t),Ct(Ae,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?N_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=N_(n),t=L_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Ae),Ct(Ae,t)}function _t(){Jt(Ae),Jt(qt),Jt(z)}function yt(t){var n=t.memoizedState;n!==null&&(jr._currentValue=n.memoizedState,Ct(R,t)),n=Ae.current;var a=L_(n,t.type);n!==a&&(Ct(qt,t),Ct(Ae,a))}function gt(t){qt.current===t&&(Jt(Ae),Jt(qt)),R.current===t&&(Jt(R),jr._currentValue=oe)}var Yt,Ot;function Zt(t){if(Yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Ot=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+t+Ot}var ee=!1;function St(t,n){if(!t||ee)return"";ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var dt=function(){throw Error()};if(Object.defineProperty(dt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(dt,[])}catch(wt){var W=wt}Reflect.construct(t,[],dt)}else{try{dt.call()}catch(wt){W=wt}dt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),dt=!0,new t}finally{dt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){W=wt}(dt=t())&&typeof dt.catch=="function"&&dt.catch(function(){})}}catch(wt){if(wt&&W&&typeof wt.stack=="string")return[wt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),y=u[0],b=u[1];if(y&&b){var B=y.split(`
`),K=b.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<K.length&&!K[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===K.length)for(r=B.length-1,c=K.length-1;1<=r&&0<=c&&B[r]!==K[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==K[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==K[c]){var st=`
`+B[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=c);break}}}finally{ee=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Zt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Zt(t.type);case 16:return Zt("Lazy");case 13:return t.child!==n&&n!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return St(t.type,!1);case 11:return St(t.type.render,!1);case 1:return St(t.type,!0);case 31:return Zt("Activity");case 30:return Zt("ViewTransition");default:return""}}function ne(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,ye=o.unstable_cancelCallback,fe=o.unstable_shouldYield,Ve=o.unstable_requestPaint,Y=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,Mt=o.unstable_UserBlockingPriority,Pt=o.unstable_NormalPriority,It=o.unstable_LowPriority,ce=o.unstable_IdlePriority,en=o.log,bn=o.unstable_setDisableYieldValue,De=null,Je=null;function An(t){if(typeof en=="function"&&bn(t),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(De,t)}catch{}}var kn=Math.clz32?Math.clz32:Co,kl=Math.log,da=Math.LN2;function Co(t){return t>>>=0,t===0?32:31-(kl(t)/da|0)|0}var ws=256,Ds=262144,pa=4194304;function Qi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ma(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~u,r!==0?c=Qi(r):(y&=b,y!==0?c=Qi(y):a||(a=b&~t,a!==0&&(c=Qi(a))))):(b=r&~u,b!==0?c=Qi(b):y!==0?c=Qi(y):a||(a=r&~t,a!==0&&(c=Qi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Xa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function wo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-kn(a),c=1<<r;n|=t[r],a&=~c}return n}function $u(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xl(){var t=pa;return pa<<=1,(pa&62914560)===0&&(pa=4194304),t}function Do(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Us(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function tf(t,n,a,r,c,u){var y=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,B=t.expirationTimes,K=t.hiddenUpdates;for(a=y&~a;0<a;){var st=31-kn(a),dt=1<<st;b[st]=0,B[st]=-1;var W=K[st];if(W!==null)for(K[st]=null,st=0;st<W.length;st++){var it=W[st];it!==null&&(it.lane&=-536870913)}a&=~dt}r!==0&&Yl(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(y&~n))}function Yl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-kn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-kn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:ot(a),(a&(t.suspendedLanes|n))!==0?0:a}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ct(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=Ft.p;return t!==0?t:(t=window.event,t===void 0?32:gv(t.type))}function xt(t,n){var a=Ft.p;try{return Ft.p=t,n()}finally{Ft.p=a}}var At=Math.random().toString(36).slice(2),bt="__reactFiber$"+At,Ut="__reactProps$"+At,$t="__reactContainer$"+At,se="__reactEvents$"+At,Qt="__reactListeners$"+At,Ue="__reactHandles$"+At,Le="__reactResources$"+At,Ze="__reactMarker$"+At,qe="__reactLoad$"+At;function Ee(t){delete t[bt],delete t[Ut],delete t[Qt],delete t[Ue]}function jt(t){var n;if(n=t[bt])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[bt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=K_(t);t!==null;){if(a=t[bt])return a;t=K_(t)}return n}t=a,a=t.parentNode}return null}function nn(t){if(t=t[bt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Re(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Rn(t){var n=t[Le];return n||(n=t[Le]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function $e(t){t[Ze]=!0}function Xn(t){t[qe]=void 0}var Ya=new Set,We={};function dn(t,n){yn(t,n),yn(t+"Capture",n)}function yn(t,n){for(We[t]=n,t=0;t<n.length;t++)Ya.add(n[t])}var Ln=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),On={},fr={};function ga(t){return ae.call(fr,t)?!0:ae.call(On,t)?!1:Ln.test(t)?fr[t]=!0:(On[t]=!0,!1)}var Oe=!1;function vm(){var t=Oe;return Oe=!1,t}function ql(t,n,a){if(ga(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Wl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function _a(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function di(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Mm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function gy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(y){a=""+y,u.call(this,y)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ef(t){if(!t._valueTracker){var n=Mm(t)?"checked":"value";t._valueTracker=gy(t,n,""+t[n])}}function ym(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Mm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var _y=/[\n"\\]/g;function Ti(t){return t.replace(_y,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function nf(t,n,a,r,c,u,y,b){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+di(n)):t.value!==""+di(n)&&(t.value=""+di(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?y==="number"&&t.value==n?af(t,di(t.value)):af(t,di(n)):a!=null?af(t,di(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+di(b):t.removeAttribute("name")}function Sm(t,n,a,r,c,u,y,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){ef(t);return}a=a!=null?""+di(a):"",n=n!=null?""+di(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),ef(t)}function af(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function hr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+di(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function xm(t,n,a){if(n!=null&&(n=""+di(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+di(a):""}function Em(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Dt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=di(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),ef(t)}function dr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var vy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Tm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||vy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function bm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Oe=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Tm(t,c,r),Oe=!0)}else for(var u in n)n.hasOwnProperty(u)&&Tm(t,u,n[u])}function sf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var My=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jl(t){return yy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ji(){}var rf=null;function of(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var pr=null,mr=null;function Am(t){var n=nn(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(nf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ti(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Ut]||null;if(!c)throw Error(s(90));nf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&ym(r)}break t;case"textarea":xm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&hr(t,!!a.multiple,n,!1)}}}var lf=!1;function Rm(t,n,a){if(lf)return t(n,a);lf=!0;try{var r=t(n);return r}finally{if(lf=!1,(pr!==null||mr!==null)&&(jc(),pr&&(n=pr,t=mr,mr=pr=null,Am(n),t)))for(n=0;n<t.length;n++)Am(t[n])}}function Uo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ut]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),cf=!1;if(va)try{var No={};Object.defineProperty(No,"passive",{get:function(){cf=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{cf=!1}var qa=null,uf=null,Zl=null;function Cm(){if(Zl)return Zl;var t,n=uf,a=n.length,r,c="value"in qa?qa.value:qa.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var y=a-t;for(r=1;r<=y&&n[a-r]===c[u-r];r++);return Zl=c.slice(t,1<r?1-r:void 0)}function Kl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ql(){return!0}function wm(){return!1}function Zn(t){function n(a,r,c,u,y){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=y,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ql:wm,this.isPropagationStopped=wm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ql)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ql)},persist:function(){},isPersistent:Ql}),n}var Wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jl=Zn(Wa),Lo=L({},Wa,{view:0,detail:0}),Sy=Zn(Lo),ff,hf,Oo,$l=L({},Lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Oo&&(Oo&&t.type==="mousemove"?(ff=t.screenX-Oo.screenX,hf=t.screenY-Oo.screenY):hf=ff=0,Oo=t),ff)},movementY:function(t){return"movementY"in t?t.movementY:hf}}),Dm=Zn($l),xy=L({},$l,{dataTransfer:0}),Ey=Zn(xy),Ty=L({},Lo,{relatedTarget:0}),df=Zn(Ty),by=L({},Wa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ay=Zn(by),Ry=L({},Wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Cy=Zn(Ry),wy=L({},Wa,{data:0}),Um=Zn(wy),Dy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Uy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ly(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ny[t])?!!n[t]:!1}function pf(){return Ly}var Oy=L({},Lo,{key:function(t){if(t.key){var n=Dy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Uy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pf,charCode:function(t){return t.type==="keypress"?Kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Py=Zn(Oy),zy=L({},$l,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=Zn(zy),Iy=L({},Wa,{submitter:0}),By=Zn(Iy),Fy=L({},Lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pf}),Hy=Zn(Fy),Gy=L({},Wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vy=Zn(Gy),ky=L({},$l,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Xy=Zn(ky),Yy=L({},Wa,{newState:0,oldState:0,source:0}),qy=Zn(Yy),Wy=[9,13,27,32],mf=va&&"CompositionEvent"in window,Po=null;va&&"documentMode"in document&&(Po=document.documentMode);var jy=va&&"TextEvent"in window&&!Po,Lm=va&&(!mf||Po&&8<Po&&11>=Po),Om=" ",Pm=!1;function zm(t,n){switch(t){case"keyup":return Wy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Im(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var gr=!1;function Zy(t,n){switch(t){case"compositionend":return Im(n);case"keypress":return n.which!==32?null:(Pm=!0,Om);case"textInput":return t=n.data,t===Om&&Pm?null:t;default:return null}}function Ky(t,n){if(gr)return t==="compositionend"||!mf&&zm(t,n)?(t=Cm(),Zl=uf=qa=null,gr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Lm&&n.locale!=="ko"?null:n.data;default:return null}}var Qy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Qy[t.type]:n==="textarea"}function Fm(t,n,a,r){pr?mr?mr.push(r):mr=[r]:pr=r,n=tu(n,"onChange"),0<n.length&&(a=new Jl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var zo=null,Io=null;function Jy(t){A_(t,0)}function tc(t){var n=Re(t);if(ym(n))return t}function Hm(t,n){if(t==="change")return n}var Gm=!1;if(va){var gf;if(va){var _f="oninput"in document;if(!_f){var Vm=document.createElement("div");Vm.setAttribute("oninput","return;"),_f=typeof Vm.oninput=="function"}gf=_f}else gf=!1;Gm=gf&&(!document.documentMode||9<document.documentMode)}function km(){zo&&(zo.detachEvent("onpropertychange",Xm),Io=zo=null)}function Xm(t){if(t.propertyName==="value"&&tc(Io)){var n=[];Fm(n,Io,t,of(t)),Rm(Jy,n)}}function $y(t,n,a){t==="focusin"?(km(),zo=n,Io=a,zo.attachEvent("onpropertychange",Xm)):t==="focusout"&&km()}function tS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tc(Io)}function eS(t,n){if(t==="click")return tc(n)}function nS(t,n){if(t==="input"||t==="change")return tc(n)}function iS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var pi=typeof Object.is=="function"?Object.is:iS;function Bo(t,n){if(pi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ae.call(n,c)||!pi(t[c],n[c]))return!1}return!0}function vf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ym(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function qm(t,n){var a=Ym(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Ym(a)}}function Wm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Wm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function jm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=vf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=vf(t.document)}return n}function Mf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var aS=va&&"documentMode"in document&&11>=document.documentMode,_r=null,yf=null,Fo=null,Sf=!1;function Zm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Sf||_r==null||_r!==vf(r)||(r=_r,"selectionStart"in r&&Mf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Fo&&Bo(Fo,r)||(Fo=r,r=tu(yf,"onSelect"),0<r.length&&(n=new Jl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=_r)))}function Ns(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var vr={animationend:Ns("Animation","AnimationEnd"),animationiteration:Ns("Animation","AnimationIteration"),animationstart:Ns("Animation","AnimationStart"),transitionrun:Ns("Transition","TransitionRun"),transitionstart:Ns("Transition","TransitionStart"),transitioncancel:Ns("Transition","TransitionCancel"),transitionend:Ns("Transition","TransitionEnd")},xf={},Km={};va&&(Km=document.createElement("div").style,"AnimationEvent"in window||(delete vr.animationend.animation,delete vr.animationiteration.animation,delete vr.animationstart.animation),"TransitionEvent"in window||delete vr.transitionend.transition);function Ls(t){if(xf[t])return xf[t];if(!vr[t])return t;var n=vr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Km)return xf[t]=n[a];return t}var Qm=Ls("animationend"),Jm=Ls("animationiteration"),$m=Ls("animationstart"),sS=Ls("transitionrun"),rS=Ls("transitionstart"),oS=Ls("transitioncancel"),t0=Ls("transitionend"),e0=new Map,Ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ef.push("scrollEnd");function Bi(t,n){e0.set(t,n),dn(n,[t])}var lS=0;function Ma(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Vi.identifierPrefix;var a=lS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function n0(t){if(t==null||typeof t=="string")return t;var n=null,a=Br;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ya(t,n){return t=n0(t),n=n0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var ec=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},bi=[],Mr=0,Tf=0;function nc(){for(var t=Mr,n=Tf=Mr=0;n<t;){var a=bi[n];bi[n++]=null;var r=bi[n];bi[n++]=null;var c=bi[n];bi[n++]=null;var u=bi[n];if(bi[n++]=null,r!==null&&c!==null){var y=r.pending;y===null?c.next=c:(c.next=y.next,y.next=c),r.pending=c}u!==0&&i0(a,c,u)}}function ic(t,n,a,r){bi[Mr++]=t,bi[Mr++]=n,bi[Mr++]=a,bi[Mr++]=r,Tf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function bf(t,n,a,r){return ic(t,n,a,r),ac(t)}function Os(t,n){return ic(t,null,null,n),ac(t)}function i0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-kn(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function ac(t){if(50<ol)throw ol=0,Wc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var yr={};function cS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,n,a,r){return new cS(t,n,a,r)}function Af(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Sa(t,n){var a=t.alternate;return a===null?(a=ei(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function a0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function sc(t,n,a,r,c,u){var y=0;if(r=t,typeof r=="function")Af(r)&&(y=1);else if(typeof r=="string")y=Ix(t,a,Ae.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Et:return t=ei(31,a,n,c),t.elementType=Et,t.lanes=u,t;case H:return Ps(a.children,c,u,n);case tt:y=8,c|=24;break;case $:return t=ei(12,a,n,c|2),t.elementType=$,t.lanes=u,t;case et:return t=ei(13,a,n,c),t.elementType=et,t.lanes=u,t;case q:return t=ei(19,a,n,c),t.elementType=q,t.lanes=u,t;case Wt:case U:return t=c|32,t=ei(30,a,n,t),t.elementType=U,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case lt:y=10;break t;case rt:y=9;break t;case G:y=11;break t;case mt:y=14;break t;case vt:y=16,r=null;break t}y=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ei(y,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function Ps(t,n,a,r){return t=ei(7,t,r,n),t.lanes=a,t}function Rf(t,n,a){return t=ei(6,t,null,n),t.lanes=a,t}function s0(t){var n=ei(18,null,null,0);return n.stateNode=t,n}function Cf(t,n,a){return n=ei(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var r0=new WeakMap;function Ai(t,n){if(typeof t=="object"&&t!==null){var a=r0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ne(n)},r0.set(t,n),n)}return{value:t,source:n,stack:ne(n)}}var Sr=[],xr=0,rc=null,Ho=0,Ri=[],Ci=0,ja=null,$i=1,ta="";function xa(t,n){Sr[xr++]=Ho,Sr[xr++]=rc,rc=t,Ho=n}function o0(t,n,a){Ri[Ci++]=$i,Ri[Ci++]=ta,Ri[Ci++]=ja,ja=t;var r=$i;t=ta;var c=32-kn(r)-1;r&=~(1<<c),a+=1;var u=32-kn(n)+c;if(30<u){var y=c-c%5;u=(r&(1<<y)-1).toString(32),r>>=y,c-=y,$i=1<<32-kn(n)+c|a<<c|r,ta=u+t}else $i=1<<u|a<<c|r,ta=t}function oc(t){t.return!==null&&(xa(t,1),o0(t,1,0))}function wf(t){for(;t===rc;)rc=Sr[--xr],Sr[xr]=null,Ho=Sr[--xr],Sr[xr]=null;for(;t===ja;)ja=Ri[--Ci],Ri[Ci]=null,ta=Ri[--Ci],Ri[Ci]=null,$i=Ri[--Ci],Ri[Ci]=null}function l0(t,n){Ri[Ci++]=$i,Ri[Ci++]=ta,Ri[Ci++]=ja,$i=n.id,ta=n.overflow,ja=t}var Cn=null,Ke=null,ve=!1,Za=null,wi=!1,Df=Error(s(519));function Ka(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Go(Ai(n,t)),Df}function c0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[bt]=t,n[Ut]=r,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<cl.length;a++)be(cl[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),Sm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),Em(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||D_(n.textContent,a)?(r.popover!=null&&(be("beforetoggle",n),be("toggle",n)),r.onScroll!=null&&be("scroll",n),r.onScrollEnd!=null&&be("scrollend",n),r.onClick!=null&&(n.onclick=Ji),n=!0):n=!1,n||Ka(t,!0)}function lc(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:wi=!1;return;case 27:case 3:wi=!0;return;default:Cn=Cn.return}}function Er(t){if(t!==Cn)return!1;if(!ve)return lc(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||rd(t.type,t.memoizedProps)),a=!a),a&&Ke&&Ka(t),lc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Z_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Z_(t)}else n===27?(n=Ke,hs(t.type)?(t=md,md=null,Ke=t):Ke=n):Ke=Cn?Ui(t.stateNode.nextSibling):null;return!0}function zs(){Ke=Cn=null,ve=!1}function Uf(){var t=Za;return t!==null&&(ai===null?ai=t:ai.push.apply(ai,t),Za=null),t}function Go(t){Za===null?Za=[t]:Za.push(t)}var Nf=le(null),Is=null,Ea=null;function Qa(t,n,a){Ct(Nf,n._currentValue),n._currentValue=a}function Ta(t){t._currentValue=Nf.current,Jt(Nf)}function cc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Lf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var y=c.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=c;for(var B=0;B<n.length;B++)if(b.context===n[B]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),cc(u.return,a,t),r||(y=null);break t}u=b.next}}else if(c.tag===18){if(y=c.return,y===null)throw Error(s(341));y.lanes|=a,u=y.alternate,u!==null&&(u.lanes|=a),cc(y,a,t),y=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,y=c.alternate,y!==null&&(y.lanes|=a),cc(c.return,a,t),y=c.child,y=y!==null?y.sibling:null):y=c.child;if(y!==null)y.return=c;else for(y=c;y!==null;){if(y===t){y=null;break}if(c=y.sibling,c!==null){c.return=y.return,y=c;break}y=y.return}c=y}}function Bs(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var y=c.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var b=c.type;pi(c.pendingProps.value,y.value)||(t!==null?t.push(b):t=[b])}}else if(c===R.current){if(y=c.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(jr):t=[jr])}c=c.return}return t!==null&&Lf(n,t,a,r),n.flags|=262144,t!==null}function uc(t){for(t=t.firstContext;t!==null;){if(!pi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Fs(t){Is=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Pn(t){return u0(Is,t)}function fc(t,n){return Is===null&&Fs(t),u0(t,n)}function u0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(s(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var uS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},fS=o.unstable_scheduleCallback,hS=o.unstable_NormalPriority,pn={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Of(){return{controller:new uS,data:new Map,refCount:0}}function Vo(t){t.refCount--,t.refCount===0&&fS(hS,function(){t.controller.abort()})}function f0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var ko=null;function dS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Xo=null,Pf=0,Hs=0,Tr=null;function pS(t,n){if(Xo===null){var a=Xo=[];Pf=0,Hs=Qh(),Tr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Pf++,n.then(h0,h0),n}function h0(){if(--Pf===0&&(ko=null,Xo!==null)){Tr!==null&&(Tr.status="fulfilled");var t=Xo;Xo=null,Hs=0,Tr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function mS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var d0=Rt.S;Rt.S=function(t,n){if(s_=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&pS(t,n),ko!==null)for(var a=Vr;a!==null;)f0(a,ko),a=a.next;if(a=t.types,a!==null){for(var r=Vr;r!==null;)f0(r,a),r=r.next;if(Hs!==0){r=ko,r===null&&(r=ko=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}d0!==null&&d0(t,n)};var Gs=le(null);function zf(){var t=Gs.current;return t!==null?t:je.pooledCache}function hc(t,n){n===null?Ct(Gs,Gs.current):Ct(Gs,n.pool)}function p0(){var t=zf();return t===null?null:{parent:pn._currentValue,pool:t}}var br=Error(s(460)),If=Error(s(474)),dc=Error(s(542)),pc={then:function(){}};function m0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function g0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ji,Ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,v0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ji,Ji);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,v0(t),t}throw ks=n,br}}function Vs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ks=a,br):a}}var ks=null;function _0(){if(ks===null)throw Error(s(459));var t=ks;return ks=null,t}function v0(t){if(t===br||t===dc)throw Error(s(483))}var Ar=null,Yo=0;function mc(t){var n=Yo;return Yo+=1,Ar===null&&(Ar=[]),g0(Ar,t,n)}function Ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function gc(t,n){throw n.$$typeof===I?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function M0(t){function n(Z,V){if(t){var nt=Z.deletions;nt===null?(Z.deletions=[V],Z.flags|=16):nt.push(V)}}function a(Z,V){if(!t)return null;for(;V!==null;)n(Z,V),V=V.sibling;return null}function r(Z){for(var V=new Map;Z!==null;)Z.key===null?V.set(Z.index,Z):V.set(Z.key,Z),Z=Z.sibling;return V}function c(Z,V){return Z=Sa(Z,V),Z.index=0,Z.sibling=null,Z}function u(Z,V,nt){return Z.index=nt,t?(nt=Z.alternate,nt!==null?(nt=nt.index,nt<V?(Z.flags|=2,V):nt):(Z.flags|=134217730,V)):(Z.flags|=1048576,V)}function y(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function b(Z,V,nt,ht){return V===null||V.tag!==6?(V=Rf(nt,Z.mode,ht),V.return=Z,V):(V=c(V,nt),V.return=Z,V)}function B(Z,V,nt,ht){var Ht=nt.type;return Ht===H?(Z=st(Z,V,nt.props.children,ht,nt.key),Ja(Z,nt),Z):V!==null&&(V.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===vt&&Vs(Ht)===V.type)?(V=c(V,nt.props),Ja(V,nt),V.return=Z,V):(V=sc(nt.type,nt.key,nt.props,null,Z.mode,ht),Ja(V,nt),V.return=Z,V)}function K(Z,V,nt,ht){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=Cf(nt,Z.mode,ht),V.return=Z,V):(V=c(V,nt.children||[]),V.return=Z,V)}function st(Z,V,nt,ht,Ht){return V===null||V.tag!==7?(V=Ps(nt,Z.mode,ht,Ht),V.return=Z,V):(V=c(V,nt),V.return=Z,V)}function dt(Z,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Rf(""+V,Z.mode,nt),V.return=Z,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case C:return nt=sc(V.type,V.key,V.props,null,Z.mode,nt),Ja(nt,V),nt.return=Z,nt;case A:return V=Cf(V,Z.mode,nt),V.return=Z,V;case vt:return V=Vs(V),dt(Z,V,nt)}if(Dt(V)||ut(V))return V=Ps(V,Z.mode,nt,null),V.return=Z,V;if(typeof V.then=="function")return dt(Z,mc(V),nt);if(V.$$typeof===lt)return dt(Z,fc(Z,V),nt);gc(Z,V)}return null}function W(Z,V,nt,ht){var Ht=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Ht!==null?null:b(Z,V,""+nt,ht);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:return nt.key===Ht?B(Z,V,nt,ht):null;case A:return nt.key===Ht?K(Z,V,nt,ht):null;case vt:return nt=Vs(nt),W(Z,V,nt,ht)}if(Dt(nt)||ut(nt))return Ht!==null?null:st(Z,V,nt,ht,null);if(typeof nt.then=="function")return W(Z,V,mc(nt),ht);if(nt.$$typeof===lt)return W(Z,V,fc(Z,nt),ht);gc(Z,nt)}return null}function it(Z,V,nt,ht,Ht){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return Z=Z.get(nt)||null,b(V,Z,""+ht,Ht);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case C:return Z=Z.get(ht.key===null?nt:ht.key)||null,B(V,Z,ht,Ht);case A:return Z=Z.get(ht.key===null?nt:ht.key)||null,K(V,Z,ht,Ht);case vt:return ht=Vs(ht),it(Z,V,nt,ht,Ht)}if(Dt(ht)||ut(ht))return Z=Z.get(nt)||null,st(V,Z,ht,Ht,null);if(typeof ht.then=="function")return it(Z,V,nt,mc(ht),Ht);if(ht.$$typeof===lt)return it(Z,V,nt,fc(V,ht),Ht);gc(V,ht)}return null}function wt(Z,V,nt,ht){for(var Ht=null,we=null,Kt=V,ie=V=0,_n=null;Kt!==null&&ie<nt.length;ie++){Kt.index>ie?(_n=Kt,Kt=null):_n=Kt.sibling;var Ne=W(Z,Kt,nt[ie],ht);if(Ne===null){Kt===null&&(Kt=_n);break}t&&Kt&&Ne.alternate===null&&n(Z,Kt),V=u(Ne,V,ie),we===null?Ht=Ne:we.sibling=Ne,we=Ne,Kt=_n}if(ie===nt.length)return a(Z,Kt),ve&&xa(Z,ie),Ht;if(Kt===null){for(;ie<nt.length;ie++)Kt=dt(Z,nt[ie],ht),Kt!==null&&(V=u(Kt,V,ie),we===null?Ht=Kt:we.sibling=Kt,we=Kt);return ve&&xa(Z,ie),Ht}for(Kt=r(Kt);ie<nt.length;ie++)_n=it(Kt,Z,ie,nt[ie],ht),_n!==null&&(t&&(Ne=_n.alternate,Ne!==null&&Kt.delete(Ne.key===null?ie:Ne.key)),V=u(_n,V,ie),we===null?Ht=_n:we.sibling=_n,we=_n);return t&&Kt.forEach(function(_s){return n(Z,_s)}),ve&&xa(Z,ie),Ht}function Xt(Z,V,nt,ht){if(nt==null)throw Error(s(151));for(var Ht=null,we=null,Kt=V,ie=V=0,_n=null,Ne=nt.next();Kt!==null&&!Ne.done;ie++,Ne=nt.next()){Kt.index>ie?(_n=Kt,Kt=null):_n=Kt.sibling;var _s=W(Z,Kt,Ne.value,ht);if(_s===null){Kt===null&&(Kt=_n);break}t&&Kt&&_s.alternate===null&&n(Z,Kt),V=u(_s,V,ie),we===null?Ht=_s:we.sibling=_s,we=_s,Kt=_n}if(Ne.done)return a(Z,Kt),ve&&xa(Z,ie),Ht;if(Kt===null){for(;!Ne.done;ie++,Ne=nt.next())Ne=dt(Z,Ne.value,ht),Ne!==null&&(V=u(Ne,V,ie),we===null?Ht=Ne:we.sibling=Ne,we=Ne);return ve&&xa(Z,ie),Ht}for(Kt=r(Kt);!Ne.done;ie++,Ne=nt.next())Ne=it(Kt,Z,ie,Ne.value,ht),Ne!==null&&(t&&(_n=Ne.alternate,_n!==null&&Kt.delete(_n.key===null?ie:_n.key)),V=u(Ne,V,ie),we===null?Ht=Ne:we.sibling=Ne,we=Ne);return t&&Kt.forEach(function(Zx){return n(Z,Zx)}),ve&&xa(Z,ie),Ht}function de(Z,V,nt,ht){if(typeof nt=="object"&&nt!==null&&nt.type===H&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:t:{for(var Ht=nt.key;V!==null;){if(V.key===Ht){if(Ht=nt.type,Ht===H){if(V.tag===7){a(Z,V.sibling),ht=c(V,nt.props.children),Ja(ht,nt),ht.return=Z,Z=ht;break t}}else if(V.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===vt&&Vs(Ht)===V.type){a(Z,V.sibling),ht=c(V,nt.props),Ja(ht,nt),ht.return=Z,Z=ht;break t}a(Z,V);break}else n(Z,V);V=V.sibling}nt.type===H?(ht=Ps(nt.props.children,Z.mode,ht,nt.key),Ja(ht,nt),ht.return=Z,Z=ht):(ht=sc(nt.type,nt.key,nt.props,null,Z.mode,ht),Ja(ht,nt),ht.return=Z,Z=ht)}return y(Z);case A:t:{for(Ht=nt.key;V!==null;){if(V.key===Ht)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(Z,V.sibling),ht=c(V,nt.children||[]),ht.return=Z,Z=ht;break t}else{a(Z,V);break}else n(Z,V);V=V.sibling}ht=Cf(nt,Z.mode,ht),ht.return=Z,Z=ht}return y(Z);case vt:return nt=Vs(nt),de(Z,V,nt,ht)}if(Dt(nt))return wt(Z,V,nt,ht);if(ut(nt)){if(Ht=ut(nt),typeof Ht!="function")throw Error(s(150));return nt=Ht.call(nt),Xt(Z,V,nt,ht)}if(typeof nt.then=="function")return de(Z,V,mc(nt),ht);if(nt.$$typeof===lt)return de(Z,V,fc(Z,nt),ht);gc(Z,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(Z,V.sibling),ht=c(V,nt),ht.return=Z,Z=ht):(a(Z,V),ht=Rf(nt,Z.mode,ht),ht.return=Z,Z=ht),y(Z)):a(Z,V)}return function(Z,V,nt,ht){try{Yo=0;var Ht=de(Z,V,nt,ht);return Ar=null,Ht}catch(Kt){if(Kt===br||Kt===dc)throw Kt;var we=ei(29,Kt,null,Z.mode);return we.lanes=ht,we.return=Z,we}finally{}}}var Xs=M0(!0),y0=M0(!1),$a=!1;function Bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ff(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ts(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function es(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ze&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=ac(t),i0(t,null,a),n}return ic(t,r,n,a),ac(t)}function qo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}function Hf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=y:u=u.next=y,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Gf=!1;function Wo(){if(Gf){var t=Tr;if(t!==null)throw t}}function jo(t,n,a,r){Gf=!1;var c=t.updateQueue;$a=!1;var u=c.firstBaseUpdate,y=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var B=b,K=B.next;B.next=null,y===null?u=K:y.next=K,y=B;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==y&&(b===null?st.firstBaseUpdate=K:b.next=K,st.lastBaseUpdate=B))}if(u!==null){var dt=c.baseState;y=0,st=K=B=null,b=u;do{var W=b.lane&-536870913,it=W!==b.lane;if(it?(Ce&W)===W:(r&W)===W){W!==0&&W===Hs&&(Gf=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var wt=t,Xt=b;W=n;var de=a;switch(Xt.tag){case 1:if(wt=Xt.payload,typeof wt=="function"){dt=wt.call(de,dt,W);break t}dt=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=Xt.payload,W=typeof wt=="function"?wt.call(de,dt,W):wt,W==null)break t;dt=L({},dt,W);break t;case 2:$a=!0}}W=b.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=c.callbacks,it===null?c.callbacks=[W]:it.push(W))}else it={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(K=st=it,B=dt):st=st.next=it,y|=W;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;it=b,b=it.next,it.next=null,c.lastBaseUpdate=it,c.shared.pending=null}}while(!0);st===null&&(B=dt),c.baseState=B,c.firstBaseUpdate=K,c.lastBaseUpdate=st,u===null&&(c.shared.lanes=0),ls|=y,t.lanes=y,t.memoizedState=dt}}function S0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function x0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)S0(a[t],n)}var ns=le(null),_c=le(0);function E0(t,n){t=wa,Ct(_c,t),Ct(ns,n),wa=t|n.baseLanes}function Vf(){Ct(_c,wa),Ct(ns,ns.current)}function kf(){wa=_c.current,Jt(ns),Jt(_c)}var zn=le(null),Yn=null;function is(t){var n=t.alternate;Ct(In,In.current&1),Ct(zn,t),Yn===null&&(n===null||ns.current!==null||n.memoizedState!==null)&&(Yn=t)}function Xf(t){Ct(In,In.current),Ct(zn,t),Yn===null&&(Yn=t)}function T0(t){t.tag===22?(Ct(In,In.current),Ct(zn,t),Yn===null&&(Yn=t)):as()}function as(){Ct(In,In.current),Ct(zn,zn.current)}function mi(t){Jt(zn),Yn===t&&(Yn=null),Jt(In)}var In=le(0);function Zo(t,n){Ct(zn,zn.current),Ct(In,n)}function Yf(t){Jt(In),Jt(zn),Yn===t&&(Yn=null)}function vc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||dd(a)||pd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,he=null,ke=null,mn=null,Mc=!1,Rr=!1,Ys=!1,yc=0,Ko=0,Cr=null,gS=0;function rn(){throw Error(s(321))}function qf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!pi(t[a],n[a]))return!1;return!0}function Wf(t,n,a,r,c,u){return ba=u,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?og:lg,Ys=!1,u=a(r,c),Ys=!1,Rr&&(u=A0(n,a,r,c)),b0(t),u}function b0(t){Rt.H=Rc;var n=ke!==null&&ke.next!==null;if(ba=0,mn=ke=he=null,Mc=!1,Ko=0,Cr=null,n)throw Error(s(300));t===null||gn||(t=t.dependencies,t!==null&&uc(t)&&(gn=!0))}function A0(t,n,a,r){he=t;var c=0;do{if(Rr&&(Cr=null),Ko=0,Rr=!1,25<=c)throw Error(s(301));if(c+=1,mn=ke=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Rt.H=TS,u=n(a,r)}while(Rr);return u}function _S(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?Qo(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(he.flags|=1024),n}function jf(){var t=yc!==0;return yc=0,t}function Zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Kf(t){if(Mc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Mc=!1}ba=0,mn=ke=he=null,Rr=!1,Ko=yc=0,Cr=null}function Kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?he.memoizedState=mn=t:mn=mn.next=t,mn}function un(){if(ke===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=mn===null?he.memoizedState:mn.next;if(n!==null)mn=n,ke=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},mn===null?he.memoizedState=mn=t:mn=mn.next=t}return mn}function Sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qo(t){var n=Ko;return Ko+=1,Cr===null&&(Cr=[]),t=g0(Cr,t,n),n=he,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?og:lg),t}function xc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Qo(t);if(t.$$typeof===j)return;if(t.$$typeof===lt)return Pn(t)}throw Error(s(438,String(t)))}function Qf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Sc(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=te;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function Ec(t){var n=un();return Jf(n,ke,t)}function Jf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var y=c.next;c.next=u.next,u.next=y}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var b=y=null,B=null,K=n,st=!1;do{var dt=K.lane&-536870913;if(dt!==K.lane?(Ce&dt)===dt:(ba&dt)===dt){var W=K.revertLane;if(W===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),dt===Hs&&(st=!0);else if((ba&W)===W){K=K.next,W===Hs&&(st=!0);continue}else dt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},B===null?(b=B=dt,y=u):B=B.next=dt,he.lanes|=W,ls|=W;dt=K.action,Ys&&a(u,dt),u=K.hasEagerState?K.eagerState:a(u,dt)}else W={lane:dt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},B===null?(b=B=W,y=u):B=B.next=W,he.lanes|=dt,ls|=dt;K=K.next}while(K!==null&&K!==n);if(B===null?y=u:B.next=b,!pi(u,t.memoizedState)&&(gn=!0,st&&(a=Tr,a!==null)))throw a;t.memoizedState=u,t.baseState=y,t.baseQueue=B,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function $f(t){var n=un(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var y=c=c.next;do u=t(u,y.action),y=y.next;while(y!==c);pi(u,n.memoizedState)||(gn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function R0(t,n,a){var r=he,c=un(),u=ve;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var y=!pi((ke||c).memoizedState,a);if(y&&(c.memoizedState=a,gn=!0),c=c.queue,nh(D0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||y||mn!==null&&(mn.memoizedState.tag&1)!==0,wr(t?9:8,{destroy:void 0},w0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,je===null)throw Error(s(349));u||(ba&127)!==0||C0(r,n,a)}return a}function C0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=Sc(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function w0(t,n,a,r){n.value=a,n.getSnapshot=r,U0(n)&&N0(t)}function D0(t,n,a){return a(function(){U0(n)&&N0(t)})}function U0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!pi(t,a)}catch{return!0}}function N0(t){var n=Os(t,2);n!==null&&si(n,t,2)}function th(t){var n=Kn();if(typeof t=="function"){var a=t;if(t=a(),Ys){An(!0);try{a()}finally{An(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function L0(t,n,a,r){return t.baseState=a,Jf(t,ke,typeof r=="function"?r:Aa)}function vS(t,n,a,r,c){if(Ac(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){u.listeners.push(y)}};Rt.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,O0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function O0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=Rt.T,y={};y.types=u!==null?u.types:null,Rt.T=y;try{var b=a(c,r),B=Rt.S;B!==null&&B(y,b),P0(t,n,b)}catch(K){eh(t,n,K)}finally{u!==null&&y.types!==null&&(u.types=y.types),Rt.T=u}}else try{u=a(c,r),P0(t,n,u)}catch(K){eh(t,n,K)}}function P0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){z0(t,n,r)},function(r){return eh(t,n,r)}):z0(t,n,a)}function z0(t,n,a){n.status="fulfilled",n.value=a,I0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,O0(t,a)))}function eh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,I0(n),n=n.next;while(n!==r)}t.action=null}function I0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function B0(t,n){return n}function F0(t,n){if(ve){var a=je.formState;if(a!==null){t:{var r=he;if(ve){if(Ke){e:{for(var c=Ke,u=wi;c.nodeType!==8;){if(!u){c=null;break e}if(c=Ui(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Ke=Ui(c.nextSibling),r=c.data==="F!";break t}}Ka(r)}r=!1}r&&(n=a[0])}}return a=Kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:B0,lastRenderedState:n},a.queue=r,a=ag.bind(null,he,r),r.dispatch=a,r=th(!1),u=oh.bind(null,he,!1,r.queue),r=Kn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=vS.bind(null,he,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function H0(t){var n=un();return G0(n,ke,t)}function G0(t,n,a){if(n=Jf(t,n,B0)[0],t=Ec(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Qo(n)}catch(y){throw y===br?dc:y}else r=n;n=un();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(he.flags|=2048,wr(9,{destroy:void 0},MS.bind(null,c,a),null)),[r,u,t]}function MS(t,n){t.action=n}function V0(t){var n=un(),a=ke;if(a!==null)return G0(n,a,t);un(),n=n.memoizedState,a=un();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function wr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=he.updateQueue,n===null&&(n=Sc(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function k0(){return un().memoizedState}function Tc(t,n,a,r){var c=Kn();he.flags|=t,c.memoizedState=wr(1|n,{destroy:void 0},a,r===void 0?null:r)}function bc(t,n,a,r){var c=un();r=r===void 0?null:r;var u=c.memoizedState.inst;ke!==null&&r!==null&&qf(r,ke.memoizedState.deps)?c.memoizedState=wr(n,u,a,r):(he.flags|=t,c.memoizedState=wr(1|n,u,a,r))}function X0(t,n){Tc(8390656,8,t,n)}function nh(t,n){bc(2048,8,t,n)}function yS(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=Sc(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Y0(t){var n=un().memoizedState;return yS({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function q0(t,n){return bc(4,2,t,n)}function W0(t,n){return bc(4,4,t,n)}function j0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Z0(t,n,a){a=a!=null?a.concat([t]):null,bc(4,4,j0.bind(null,n,t),a)}function ih(){}function K0(t,n){var a=un();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&qf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Q0(t,n){var a=un();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&qf(n,r[1]))return r[0];if(r=t(),Ys){An(!0);try{t()}finally{An(!1)}}return a.memoizedState=[r,n],r}function ah(t,n,a){return a===void 0||(ba&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=o_(),he.lanes|=t,ls|=t,a)}function J0(t,n,a,r){return pi(a,n)?a:ns.current!==null?(t=ah(t,a,r),pi(t,n)||(gn=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(Ce&261930)===0?(gn=!0,t.memoizedState=a):(t=o_(),he.lanes|=t,ls|=t,n)}function $0(t,n,a,r,c){var u=Ft.p;Ft.p=u!==0&&8>u?u:8;var y=Rt.T,b={};b.types=y!==null?y.types:null,Rt.T=b,oh(t,!1,n,a);try{var B=c(),K=Rt.S;if(K!==null&&K(b,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var st=mS(B,r);Jo(t,n,st,Mi(t))}else Jo(t,n,r,Mi(t))}catch(dt){Jo(t,n,{then:function(){},status:"rejected",reason:dt},Mi())}finally{Ft.p=u,y!==null&&b.types!==null&&(y.types=b.types),Rt.T=y}}function SS(){}function sh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=tg(t).queue;$0(t,c,n,oe,a===null?SS:function(){return eg(t),a(r)})}function tg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function eg(t){var n=tg(t);n.next===null&&(n=t.alternate.memoizedState),Jo(t,n.next.queue,{},Mi())}function rh(){return Pn(jr)}function ng(){return un().memoizedState}function ig(){return un().memoizedState}function xS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Mi();t=ts(a);var r=es(n,t,a);r!==null&&(si(r,n,a),qo(r,n,a)),n={cache:Of()},t.payload=n;return}n=n.return}}function ES(t,n,a){var r=Mi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ac(t)?sg(n,a):(a=bf(t,n,a,r),a!==null&&(si(a,t,r),rg(a,n,r)))}function ag(t,n,a){var r=Mi();Jo(t,n,a,r)}function Jo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ac(t))sg(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var y=n.lastRenderedState,b=u(y,a);if(c.hasEagerState=!0,c.eagerState=b,pi(b,y))return ic(t,n,c,0),je===null&&nc(),!1}catch{}finally{}if(a=bf(t,n,c,r),a!==null)return si(a,t,r),rg(a,n,r),!0}return!1}function oh(t,n,a,r){if(r={lane:2,revertLane:Qh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ac(t)){if(n)throw Error(s(479))}else n=bf(t,a,r,2),n!==null&&si(n,t,2)}function Ac(t){var n=t.alternate;return t===he||n!==null&&n===he}function sg(t,n){Rr=Mc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function rg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}var Rc={readContext:Pn,use:xc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},og={readContext:Pn,use:xc,useCallback:function(t,n){return Kn().memoizedState=[t,n===void 0?null:n],t},useContext:Pn,useEffect:X0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Tc(4194308,4,j0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Tc(4194308,4,t,n)},useInsertionEffect:function(t,n){Tc(4,2,t,n)},useMemo:function(t,n){var a=Kn();n=n===void 0?null:n;var r=t();if(Ys){An(!0);try{t()}finally{An(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Kn();if(a!==void 0){var c=a(n);if(Ys){An(!0);try{a(n)}finally{An(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=ES.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var n=Kn();return t={current:t},n.memoizedState=t},useState:function(t){t=th(t);var n=t.queue,a=ag.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:ih,useDeferredValue:function(t,n){var a=Kn();return ah(a,t,n)},useTransition:function(){var t=th(!1);return t=$0.bind(null,he,t.queue,!0,!1),Kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=he,c=Kn();if(ve){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),je===null)throw Error(s(349));(Ce&127)!==0||C0(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,X0(D0.bind(null,r,u,t),[t]),r.flags|=2048,wr(9,{destroy:void 0},w0.bind(null,r,u,a,n),null),a},useId:function(){var t=Kn(),n=je.identifierPrefix;if(ve){var a=ta,r=$i;a=(r&~(1<<32-kn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=yc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=gS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:rh,useFormState:F0,useActionState:F0,useOptimistic:function(t){var n=Kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=oh.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:Qf,useCacheRefresh:function(){return Kn().memoizedState=xS.bind(null,he)},useEffectEvent:function(t){var n=Kn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},lg={readContext:Pn,use:xc,useCallback:K0,useContext:Pn,useEffect:nh,useImperativeHandle:Z0,useInsertionEffect:q0,useLayoutEffect:W0,useMemo:Q0,useReducer:Ec,useRef:k0,useState:function(){return Ec(Aa)},useDebugValue:ih,useDeferredValue:function(t,n){var a=un();return J0(a,ke.memoizedState,t,n)},useTransition:function(){var t=Ec(Aa)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Qo(t),n]},useSyncExternalStore:R0,useId:ng,useHostTransitionStatus:rh,useFormState:H0,useActionState:H0,useOptimistic:function(t,n){var a=un();return L0(a,ke,t,n)},useMemoCache:Qf,useCacheRefresh:ig,useEffectEvent:Y0},TS={readContext:Pn,use:xc,useCallback:K0,useContext:Pn,useEffect:nh,useImperativeHandle:Z0,useInsertionEffect:q0,useLayoutEffect:W0,useMemo:Q0,useReducer:$f,useRef:k0,useState:function(){return $f(Aa)},useDebugValue:ih,useDeferredValue:function(t,n){var a=un();return ke===null?ah(a,t,n):J0(a,ke.memoizedState,t,n)},useTransition:function(){var t=$f(Aa)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Qo(t),n]},useSyncExternalStore:R0,useId:ng,useHostTransitionStatus:rh,useFormState:V0,useActionState:V0,useOptimistic:function(t,n){var a=un();return ke!==null?L0(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Qf,useCacheRefresh:ig,useEffectEvent:Y0};function lh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ch={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=Mi(),c=ts(r);c.payload=n,a!=null&&(c.callback=a),n=es(t,c,r),n!==null&&(si(n,t,r),qo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=Mi(),c=ts(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=es(t,c,r),n!==null&&(si(n,t,r),qo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Mi(),r=ts(a);r.tag=2,n!=null&&(r.callback=n),n=es(t,r,a),n!==null&&(si(n,t,a),qo(n,t,a))}};function cg(t,n,a,r,c,u,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,y):n.prototype&&n.prototype.isPureReactComponent?!Bo(a,r)||!Bo(c,u):!0}function ug(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&ch.enqueueReplaceState(n,n.state,null)}function qs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function fg(t){ec(t)}function hg(t){console.error(t)}function dg(t){ec(t)}function Cc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function pg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function uh(t,n,a){return a=ts(a),a.tag=3,a.payload={element:null},a.callback=function(){Cc(t,n)},a}function mg(t){return t=ts(t),t.tag=3,t}function gg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){pg(n,a,r)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){pg(n,a,r),typeof c!="function"&&(cs===null?cs=new Set([this]):cs.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function bS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Bs(n,a,c,!0),a=zn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Yn===null?Zc():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===pc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),jh(t,r,c)),!1;case 22:return a.flags|=65536,r===pc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),jh(t,r,c)),!1}throw Error(s(435,a.tag))}return jh(t,r,c),Zc(),!1}if(ve)return n=zn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Df&&(t=Error(s(422),{cause:r}),Go(Ai(t,a)))):(r!==Df&&(n=Error(s(423),{cause:r}),Go(Ai(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Ai(r,a),c=uh(t.stateNode,r,c),Hf(t,c),on!==4&&(on=2)),!1;var u=Error(s(520),{cause:r});if(u=Ai(u,a),rl===null?rl=[u]:rl.push(u),on!==4&&(on=2),n===null)return!0;r=Ai(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=uh(a.stateNode,r,t),Hf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(cs===null||!cs.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=mg(c),gg(c,t,a,r),Hf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var fh=Error(s(461)),gn=!1;function Sn(t,n,a,r){n.child=t===null?y0(n,null,a,r):Xs(n,t.child,a,r)}function _g(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var y={};for(var b in r)b!=="ref"&&(y[b]=r[b])}else y=r;return Fs(n),r=Wf(t,n,a,y,u,c),b=jf(),t!==null&&!gn?(Zf(t,n,c),Ra(t,n,c)):(ve&&b&&oc(n),n.flags|=1,Sn(t,n,r,c),n.child)}function vg(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!Af(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,Mg(t,n,u,r,c)):(t=sc(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!Mh(t,c)){var y=u.memoizedProps;if(a=a.compare,a=a!==null?a:Bo,a(y,r)&&t.ref===n.ref)return Ra(t,n,c)}return n.flags|=1,t=Sa(u,r),t.ref=n.ref,t.return=n,n.child=t}function Mg(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(Bo(u,r)&&t.ref===n.ref)if(gn=!1,n.pendingProps=r=u,Mh(t,c))(t.flags&131072)!==0&&(gn=!0);else return n.lanes=t.lanes,Ra(t,n,c)}return hh(t,n,a,r,c)}function yg(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return Sg(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&hc(n,u!==null?u.cachePool:null),u!==null?E0(n,u):Vf(),T0(n);else return r=n.lanes=536870912,Sg(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(hc(n,u.cachePool),E0(n,u),as(),n.memoizedState=null):(t!==null&&hc(n,null),Vf(),as());return Sn(t,n,c,a),n.child}function $o(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Sg(t,n,a,r,c){var u=zf();return u=u===null?null:{parent:pn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&hc(n,null),Vf(),T0(n),t!==null&&Bs(t,n,r,!0),n.childLanes=c,null}function wc(t,n){return n=Dc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function xg(t,n,a){return Xs(n,t.child,null,a),t=wc(n,n.pendingProps),t.flags|=2,mi(n),n.memoizedState=null,t}function AS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=wc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},$o(null,t);if(Xf(n),(t=Ke)?(t=j_(t,wi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ja!==null?{id:$i,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=s0(t),a.return=n,n.child=a,Cn=n,Ke=null)):t=null,t===null)throw Ka(n);return n.lanes=536870912,null}return wc(n,r)}var u=t.memoizedState;if(u!==null){var y=u.dehydrated;if(Xf(n),c)if(n.flags&256)n.flags&=-257,n=xg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Bs(t,n,a,!1),c=(a&t.childLanes)!==0,gn||c){if(ns.current===null){if(r=je,r!==null&&(y=Q(r,a),y!==0&&y!==u.retryLane))throw u.retryLane=y,Os(t,y),si(r,t,y),fh;Zc()}n=xg(t,n,a)}else t=u.treeContext,Ke=Ui(y.nextSibling),Cn=n,ve=!0,Za=null,wi=!1,t!==null&&l0(n,t),n=wc(n,r),n.flags|=134221824;return n}return t=Sa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Dr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function hh(t,n,a,r,c){return Fs(n),a=Wf(t,n,a,r,void 0,c),r=jf(),t!==null&&!gn?(Zf(t,n,c),Ra(t,n,c)):(ve&&r&&oc(n),n.flags|=1,Sn(t,n,a,c),n.child)}function Eg(t,n,a,r,c,u){return Fs(n),n.updateQueue=null,a=A0(n,r,a,c),b0(t),r=jf(),t!==null&&!gn?(Zf(t,n,u),Ra(t,n,u)):(ve&&r&&oc(n),n.flags|=1,Sn(t,n,a,u),n.child)}function Tg(t,n,a,r,c){if(Fs(n),n.stateNode===null){var u=yr,y=a.contextType;typeof y=="object"&&y!==null&&(u=Pn(y)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=ch,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Bf(n),y=a.contextType,u.context=typeof y=="object"&&y!==null?Pn(y):yr,u.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(lh(n,a,y,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(y=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),y!==u.state&&ch.enqueueReplaceState(u,u.state,null),jo(n,r,u,c),Wo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,B=qs(a,b);u.props=B;var K=u.context,st=a.contextType;y=yr,typeof st=="object"&&st!==null&&(y=Pn(st));var dt=a.getDerivedStateFromProps;st=typeof dt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||K!==y)&&ug(n,u,r,y),$a=!1;var W=n.memoizedState;u.state=W,jo(n,r,u,c),Wo(),K=n.memoizedState,b||W!==K||$a?(typeof dt=="function"&&(lh(n,a,dt,r),K=n.memoizedState),(B=$a||cg(n,a,B,r,W,K,y))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=K),u.props=r,u.state=K,u.context=y,r=B):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Ff(t,n),y=n.memoizedProps,st=qs(a,y),u.props=st,dt=n.pendingProps,W=u.context,K=a.contextType,B=yr,typeof K=="object"&&K!==null&&(B=Pn(K)),b=a.getDerivedStateFromProps,(K=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(y!==dt||W!==B)&&ug(n,u,r,B),$a=!1,W=n.memoizedState,u.state=W,jo(n,r,u,c),Wo();var it=n.memoizedState;y!==dt||W!==it||$a||t!==null&&t.dependencies!==null&&uc(t.dependencies)?(typeof b=="function"&&(lh(n,a,b,r),it=n.memoizedState),(st=$a||cg(n,a,st,r,W,it,B)||t!==null&&t.dependencies!==null&&uc(t.dependencies))?(K||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,it,B),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,it,B)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),u.props=r,u.state=it,u.context=B,r=st):(typeof u.componentDidUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,Dr(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Xs(n,t.child,null,c),n.child=Xs(n,null,a,c)):Sn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=Ra(t,n,c),t}function bg(t,n,a,r){return zs(),n.flags|=256,Sn(t,n,a,r),n.child}var dh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ph(t){return{baseLanes:t,cachePool:p0()}}function mh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=vi),t}function Ag(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,y;if((y=u)||(y=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),y&&(c=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(c?is(n):as(),(t=Ke)?(t=j_(t,wi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ja!==null?{id:$i,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=s0(t),a.return=n,n.child=a,Cn=n,Ke=null)):t=null,t===null)throw Ka(n);return pd(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(as(),c=n.mode,u=Dc({mode:"hidden",children:u},c),r=Ps(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=ph(a),r.childLanes=mh(t,y,a),n.memoizedState=dh,$o(null,r)):(is(n),gh(n,u))}var b=t.memoizedState;if(b!==null){var B=b.dehydrated;if(B!==null)return RS(t,n,u,y,r,B,b,a)}return c?(as(),c=r.fallback,u=n.mode,b=t.child,B=b.sibling,r=Sa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,B!==null?c=Sa(B,c):(c=Ps(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,$o(null,r),r=n.child,c=t.child.memoizedState,c===null?c=ph(a):(u=c.cachePool,u!==null?(b=pn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=p0(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=mh(t,y,a),n.memoizedState=dh,$o(t.child,r)):(is(n),a=t.child,t=a.sibling,a=Sa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=a,n.memoizedState=null,a)}function gh(t,n){return n=Dc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Dc(t,n){return t=ei(22,t,null,n),t.lanes=0,t}function Uc(t,n,a){return Xs(n,t.child,null,a),t=gh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function RS(t,n,a,r,c,u,y,b){if(a)return n.flags&256?(is(n),n.flags&=-257,Uc(t,n,b)):n.memoizedState!==null?(as(),n.child=t.child,n.flags|=128,null):(as(),u=c.fallback,y=n.mode,c=Dc({mode:"visible",children:c.children},y),u=Ps(u,y,b,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Xs(n,t.child,null,b),c=n.child,c.memoizedState=ph(b),c.childLanes=mh(t,r,b),n.memoizedState=dh,$o(null,c));if(is(n),pd(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Go({value:c,source:null,stack:null})),Uc(t,n,b)}if(gn||Bs(t,n,b,!1),r=(b&t.childLanes)!==0,gn||r){if(ns.current!==null)return Uc(t,n,b);if(r=je,r!==null&&(c=Q(r,b),c!==0&&c!==y.retryLane))throw y.retryLane=c,Os(t,c),si(r,t,c),fh;return dd(u)||Zc(),Uc(t,n,b)}return dd(u)?(n.flags|=192,n.child=t.child,null):(t=y.treeContext,Ke=Ui(u.nextSibling),Cn=n,ve=!0,Za=null,wi=!1,t!==null&&l0(n,t),n=gh(n,c.children),n.flags|=134221824,n)}function Rg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),cc(t.return,n,a)}function Cg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&vc(a)===null&&(n=t),t=t.sibling}return n}function Nc(t,n,a,r,c,u){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=r,y.tail=a,y.tailMode=c,y.treeForkCount=u)}function _h(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function vh(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var y=In.current;if(n.flags&128)return Zo(n,y),null;var b=(y&2)!==0;if(b?(y=y&1|2,n.flags|=128):y&=1,Zo(n,y),c==="backwards"&&t!==null?(_h(t),Sn(t,n,r,a),_h(t)):Sn(t,n,r,a),r=ve?Ho:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Rg(t,a,n);else if(t.tag===19)Rg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Cg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,_h(n)),Nc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&vc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Nc(n,!0,a,null,u,r);break;case"together":Nc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Cg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Nc(n,!1,c,a,u,r)}return n.child}function wg(t,n,a){var r=n.pendingProps;return Qa(n,n.type,r.value),Sn(t,n,r.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ls|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Bs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Sa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Sa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Mh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&uc(t)))}function CS(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),Qa(n,pn,t.memoizedState.cache),zs();break;case 27:case 5:yt(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:Qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Xf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return is(n),n.flags|=128,null;r=Bs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Ag(t,n,a):(is(n),t=Ra(t,n,a),t!==null?t.sibling:null)}is(n);break;case 19:if(n.flags&128)return vh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Bs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return vh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Zo(n,In.current),r)break;return null;case 22:return n.lanes=0,yg(t,n,a,n.pendingProps);case 24:Qa(n,pn,t.memoizedState.cache)}return Ra(t,n,a)}function Dg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)gn=!0;else{if(!Mh(t,a)&&(n.flags&128)===0)return gn=!1,CS(t,n,a);gn=(t.flags&131072)!==0}else gn=!1,ve&&(n.flags&1048576)!==0&&o0(n,Ho,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Vs(n.elementType),n.type=t,typeof t=="function")Af(t)?(r=qs(t,r),n.tag=1,n=Tg(null,n,t,r,a)):(n.tag=0,n=hh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===G){n.tag=11,n=_g(null,n,t,r,a);break t}else if(c===mt){n.tag=14,n=vg(null,n,t,r,a);break t}else if(c===lt){n.tag=10,n.type=t,n=wg(null,n,a);break t}}throw n=kt(t)||t,Error(s(306,n,""))}}return n;case 0:return hh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=qs(r,n.pendingProps),Tg(t,n,r,c,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Ff(t,n),jo(n,r,null,a);var y=n.memoizedState;if(r=y.cache,Qa(n,pn,r),r!==u.cache&&Lf(n,[pn],a,!0),Wo(),r=y.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=bg(t,n,r,a);break t}else if(r!==c){c=Ai(Error(s(424)),n),Go(c),n=bg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ke=Ui(t.firstChild),Cn=n,ve=!0,Za=null,wi=!0,a=y0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(zs(),r===c){n=Ra(t,n,a);break t}Sn(t,n,r,a)}n=n.child}return n;case 26:return Dr(t,n),t===null?(a=ev(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=O_(n.type,n.pendingProps,z.current,n)):n.memoizedState=ev(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&ve&&(r=n.stateNode=Q_(n.type,n.pendingProps,z.current),Cn=n,wi=!0,c=Ke,hs(n.type)?(md=c,Ke=Ui(r.firstChild)):Ke=c),Sn(t,n,n.pendingProps.children,a),Dr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((c=r=Ke)&&(r=xx(r,n.type,n.pendingProps,wi),r!==null?(n.stateNode=r,Cn=n,Ke=Ui(r.firstChild),wi=!1,c=!0):c=!1),c||Ka(n)),yt(n),c=n.type,u=n.pendingProps,y=t!==null?t.memoizedProps:null,r=u.children,rd(c,u)?r=null:y!==null&&rd(c,y)&&(n.flags|=32),n.memoizedState!==null&&(c=Wf(t,n,_S,null,null,a),jr._currentValue=c),Dr(t,n),Sn(t,n,r,a),n.child;case 6:return t===null&&ve&&((t=a=Ke)&&(a=Ex(a,n.pendingProps,wi),a!==null?(n.stateNode=a,Cn=n,Ke=null,t=!0):t=!1),t||Ka(n)),null;case 13:return Ag(t,n,a);case 4:return at(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Xs(n,null,r,a):Sn(t,n,r,a),n.child;case 11:return _g(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Dr(t,n),Sn(t,n,r,a),n.child;case 8:return Sn(t,n,n.pendingProps.children,a),n.child;case 12:return Sn(t,n,n.pendingProps.children,a),n.child;case 10:return wg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Fs(n),c=Pn(c),r=r(c),n.flags|=1,Sn(t,n,r,a),n.child;case 14:return vg(t,n,n.type,n.pendingProps,a);case 15:return Mg(t,n,n.type,n.pendingProps,a);case 19:return vh(t,n,a);case 31:return AS(t,n,a);case 22:return yg(t,n,a,n.pendingProps);case 24:return Fs(n),r=Pn(pn),t===null?(c=zf(),c===null&&(c=je,u=Of(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Bf(n),Qa(n,pn,c)):((t.lanes&a)!==0&&(Ff(t,n),jo(n,null,null,a),Wo()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Qa(n,pn,r)):(r=u.cache,Qa(n,pn,r),r!==c.cache&&Lf(n,[pn],a,!0))),Sn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&oc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Dr(t,n),Sn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ca(t){t.flags|=4}function yh(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?sv(n,r):sv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(f_())t.flags|=8192;else throw ks=pc,If}else t.flags&=-16777217}function Ug(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!rv(n))if(f_())t.flags|=8192;else throw ks=pc,If}function Lc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Xl():536870912,t.lanes|=n,Pr|=n)}function tl(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function wS(t,n,a){var r=n.pendingProps;switch(wf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ta(pn),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Er(n)?Ca(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Uf())),Qe(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(Ca(n),u!==null?(Qe(n),Ug(n,u)):(Qe(n),yh(n,c,null,r,a))):u?u!==t.memoizedState?(Ca(n),Qe(n),Ug(n,u)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ca(n),Qe(n),yh(n,c,t,r,a)),null;case 27:if(gt(n),a=z.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Ae.current,Er(n)?c0(n):(t=Q_(c,r,a),n.stateNode=t,Ca(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(u=Ae.current,Er(n))c0(n);else{var y=fl(z.current);switch(u){case 1:u=y.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=y.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=y.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?y.createElement("select",{is:r.is}):y.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?y.createElement(c,{is:r.is}):y.createElement(c)}}u[bt]=n,u[Ut]=r;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)u.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=u;t:switch(Fn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ca(n)}}return Qe(n),n.subtreeFlags&=-33554433,yh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=z.current,Er(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Cn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[bt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||D_(t.nodeValue,a)),t||Ka(n,!0)}else t=fl(t).createTextNode(r),t[bt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Er(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[bt]=n}else zs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=Uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(mi(n),n):(mi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Er(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[bt]=n}else zs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),c=!1}else c=Uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(mi(n),n):(mi(n),null)}return mi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Lc(n,n.updateQueue),Qe(n),null);case 4:return _t(),t===null&&ed(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return Ta(n.type),Qe(n),null;case 19:if(Yf(n),r=n.memoizedState,r===null)return Qe(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)tl(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=vc(t),u!==null){for(n.flags|=128,tl(r,!1),t=u.updateQueue,n.updateQueue=t,Lc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)a0(a,t),a=a.sibling;return Zo(n,In.current&1|2),ve&&xa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Y()>Yc&&(n.flags|=128,c=!0,tl(r,!1),n.lanes=4194304)}else{if(!c)if(t=vc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Lc(n,t),tl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!ve)return Qe(n),null}else 2*Y()-r.renderingStartTime>Yc&&a!==536870912&&(n.flags|=128,c=!0,tl(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Y(),t.sibling=null,u=In.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ve?Zo(n,u):(a=u,Ct(zn,n),Ct(In,a),Yn===null&&(Yn=n)),ve&&xa(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return mi(n),kf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Lc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Jt(Gs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(pn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function DS(t,n){switch(wf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(pn),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(mi(n),n.alternate===null)throw Error(s(340));zs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(mi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));zs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Yf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return Ta(n.type),null;case 22:case 23:return mi(n),kf(),t!==null&&Jt(Gs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(pn),null;case 25:return null;default:return null}}function Ng(t,n){switch(wf(n),n.tag){case 3:Ta(pn),_t();break;case 26:case 27:case 5:gt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&mi(n);break;case 13:mi(n);break;case 19:Yf(n);break;case 10:Ta(n.type);break;case 22:case 23:mi(n),kf(),t!==null&&Jt(Gs);break;case 24:Ta(pn)}}function el(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,y=a.inst;r=u(),y.destroy=r}a=a.next}while(a!==c)}}catch(b){Fe(n,n.return,b)}}function ss(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var y=r.inst,b=y.destroy;if(b!==void 0){y.destroy=void 0,c=n;var B=a,K=b;try{K()}catch(st){Fe(c,B,st)}}}r=r.next}while(r!==u)}}catch(st){Fe(n,n.return,st)}}function Lg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{x0(n,a)}catch(r){Fe(t,t.return,r)}}}function Og(t,n,a){a.props=qs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Fe(t,n,r)}}function ea(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=Ma(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=G_(u)),r=c.ref;break;case 7:if(t.stateNode===null){var y=new yi(t);m(t.child,!1,yx,y,void 0,void 0),t.stateNode=y}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Fe(t,n,b)}}function Bn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Fe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Fe(t,n,c)}else a.current=null}function Oc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)W_(t.stateNode,n[a])}function Pg(t){for(var n=t.return;n!==null&&(xh(n)&&W_(t.stateNode,n.stateNode),!Sh(n));)n=n.return}function nl(t){for(var n=t.return;n!==null&&(xh(n)&&Sx(t.stateNode,n.stateNode),!Sh(n));)n=n.return}function Sh(t){return t.tag===5||t.tag===3||t.tag===27}function xh(t){return t&&t.tag===7&&t.stateNode!==null}function Eh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Fe(t,t.return,c)}}function Th(t,n,a){try{var r=t.stateNode;nx(r,t.type,a,n),r[Ut]=n}catch(c){Fe(t,t.return,c)}}function zg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&hs(t.type)||t.tag===4}function bh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||zg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&hs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ah(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ji)),Oc(t,r),Oe=!0;else if(c!==4&&(c===27&&(Oc(t,r),r=null,hs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Ah(t,n,a,r),t=t.sibling;t!==null;)Ah(t,n,a,r),t=t.sibling}function Pc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Oc(t,r),Oe=!0;else if(c!==4&&(c===27&&(Oc(t,r),r=null,hs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Pc(t,n,a,r),t=t.sibling;t!==null;)Pc(t,n,a,r),t=t.sibling}function Ig(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Fn(n,r,a),n[bt]=t,n[Ut]=a}catch(u){Fe(t,t.return,u)}}var zc=!1,gi=null;function Bg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(zc=!0)}var na=null;function Fg(){var t=na;return na=null,t}var ni=0;function Ur(t,n,a,r,c){return ni=0,Hg(t.child,n,a,r,c)}function Hg(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(r!==null){var b=cd(y);r.push(b),b.view&&(u=!0)}else u||cd(y).view&&(u=!0);zc=!0,F_(y,ni===0?n:n+"_"+ni,a),ni++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Hg(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function ia(t,n){for(;t!==null;)t.tag===5?H_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ia(t.child,n)),t=t.sibling}function Ic(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ic(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ya(n.default,n.share),n!=="none"&&(Ur(t,a,n,null,!1)||ia(t.child,!1))}t=t.sibling}}function Rh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=Ma(r,a),u=ya(r.default,a.paired?r.share:r.enter);u!=="none"?Ur(t,c,u,null,!1)?(Ic(t),a.paired||n||Fr(t,r.onEnter)):ia(t.child,!1):Ic(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rh(t,n),t=t.sibling;else Ic(t)}function Ch(t){if(gi!==null&&gi.size!==0){var n=gi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=ya(a.default,a.share);if(u!=="none"&&(Ur(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Fr(t,a.onShare)):ia(t.child,!1)),n.delete(r),n.size===0)break}}}Ch(t)}t=t.sibling}}}function wh(t){if(t.tag===30){var n=t.memoizedProps,a=Ma(n,t.stateNode),r=gi!==null?gi.get(a):void 0,c=ya(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Ur(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,gi.delete(a),Fr(t,n.onShare)):Fr(t,n.onExit):ia(t.child,!1)),gi!==null&&Ch(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wh(t),t=t.sibling;else gi!==null&&Ch(t)}function Gg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Ma(n,t.stateNode);n=ya(n.default,n.update),t.flags&=-5,n!=="none"&&Ur(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Gg(t);t=t.sibling}}function Dh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ia(t.child,!1))}Dh(t)}t=t.sibling}}function Bc(t){if(t.tag===30)t.stateNode.paired=null,ia(t.child,!1),Dh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Bc(t),t=t.sibling;else Dh(t)}function Vg(t){for(t=t.child;t!==null;)t.tag===30?ia(t.child,!1):(t.subtreeFlags&33554432)!==0&&Vg(t),t=t.sibling}function Uh(t,n,a,r,c,u,y){for(var b=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(u!==null&&ni<u.length){var K=u[ni],st=cd(B);(K.view||st.view)&&(b=!0);var dt;if(dt=(t.flags&4)===0)if(st.clip)dt=!0;else{dt=K.rect;var W=st.rect;dt=dt.y!==W.y||dt.x!==W.x||dt.height!==W.height||dt.width!==W.width}dt&&(t.flags|=4),st.abs?st=!K.abs:(K=K.rect,st=st.rect,st=K.height!==st.height||K.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&F_(B,ni===0?a:a+"_"+ni,c),b&&(t.flags&4)!==0||(na===null&&(na=[]),na.push(B,ni===0?r:r+"_"+ni,n.memoizedProps)),ni++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?t.flags|=n.flags&32:Uh(t,n.child,a,r,c,u,y)&&(b=!0));n=n.sibling}return b}function kg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=Ma(a,r),u=ya(a.default,a.update),y;y=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;ni=0,c=Uh(r,b,c,c,u,y,!1),(t.flags&4)!==0&&c&&Fr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&kg(t);t=t.sibling}}var wn=!1,Ie=!1,aa=!1,Nh=!1,Xg=typeof WeakSet=="function"?WeakSet:Set,Dn=null,sa=!1,il=!1,Fc=!1,Lh=!1;function US(t,n,a){if(t=t.containerInfo,ad=Zr,t=jm(t),Mf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{r.nodeType,y.nodeType}catch{r=null;break t}var b=0,B=-1,K=-1,st=0,dt=0,W=t,it=null;e:for(;;){for(var wt;W!==r||u!==0&&W.nodeType!==3||(B=b+u),W!==y||c!==0&&W.nodeType!==3||(K=b+c),W.nodeType===3&&(b+=W.nodeValue.length),(wt=W.firstChild)!==null;)it=W,W=wt;for(;;){if(W===t)break e;if(it===r&&++st===u&&(B=b),it===y&&++dt===c&&(K=b),(wt=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=wt}r=B===-1||K===-1?null:{start:B,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(sd={focusedElem:t,selectionRange:r},Zr=!1,a=(a&335544064)===a,Dn=n,n=a?9270:1024;Dn!==null;){if(t=Dn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&wh(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&Bg(t),Hc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&wh(r),Hc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Bg(t),Hc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Dn=r):(a&&Gg(t),Hc(a))}}gi=null}function Hc(t){for(;Dn!==null;){var n=Dn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var y=qs(n.type,c);a=u.getSnapshotBeforeUpdate(y,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Fe(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)hd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":hd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Ma(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ya(c.default,c.update),c!=="none"&&Ur(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Dn=r;break}Dn=n.return}}function Yg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ra(t,a),r&4&&el(5,a);break;case 1:if(ra(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(y){Fe(a,a.return,y)}else{var c=qs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){Fe(a,a.return,y)}}r&64&&Lg(a),r&512&&ea(a,a.return);break;case 3:if(ra(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{x0(t,n)}catch(y){Fe(a,a.return,y)}}break;case 27:n===null&&r&4&&Ig(a);case 26:case 5:ra(t,a),n===null&&r&4&&Eh(a),r&512&&ea(a,a.return);break;case 12:ra(t,a);break;case 31:ra(t,a),r&4&&Zg(t,a);break;case 13:ra(t,a),r&4&&Kg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=kS.bind(null,a),Tx(t,a))));break;case 22:if(r=a.memoizedState!==null||wn,!r){var u=n!==null&&n.memoizedState!==null||Ie;n=wn,c=Ie,wn=r,(Ie=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Gi(t,a,r)):ra(t,a),wn=n,Ie=c}break;case 30:ra(t,a),r&512&&ea(a,a.return);break;case 7:r&512&&ea(a,a.return);default:ra(t,a)}}function Oh(t,n){for(t=t.child;t!==null;)qg(t,n),t=t.sibling}function qg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,y=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(B){Fe(t,t.return,B)}Ph(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Oe=!0}catch(B){Fe(t,t.return,B)}break;case 18:try{var b=t.stateNode;n?B_(b,!0):B_(t.stateNode,!1)}catch(B){Fe(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Oh(t,n);break;default:Oh(t,n)}}function Ph(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:qg(a,r);break t;case 22:a.memoizedState===null&&Ph(a,r);break t;default:Ph(a,r)}}t=t.sibling}}function Wg(t){var n=t.alternate;n!==null&&(t.alternate=null,Wg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,ii=!1;function Fi(t,n,a){for(a=a.child;a!==null;)jg(t,n,a),a=a.sibling}function jg(t,n,a){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(De,a)}catch{}switch(a.tag){case 26:Ie||Bn(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Bn(a,n),nl(a);var r=an,c=ii;hs(a.type)&&(an=a.stateNode,ii=!1),Fi(t,n,a),J_(a.stateNode,a.type,a.memoizedProps),an=r,ii=c;break;case 5:Ie||Bn(a,n),nl(a);case 6:if(a.tag===6&&nl(a),r=an,c=ii,an=null,Fi(t,n,a),an=r,ii=c,an!==null)if(ii)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(a.stateNode),Oe=!0}catch(u){Fe(a,n,u)}else try{an.removeChild(a.stateNode),Oe=!0}catch(u){Fe(a,n,u)}break;case 18:an!==null&&(ii?(t=an,I_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Kr(t)):I_(an,a.stateNode));break;case 4:r=an,c=ii,an=a.stateNode.containerInfo,ii=!0,Fi(t,n,a),an=r,ii=c;break;case 0:case 11:case 14:case 15:ss(2,a,n),Ie||ss(4,a,n),Fi(t,n,a);break;case 1:Ie||(Bn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Og(a,n,r)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,Fi(t,n,a),Ie=r;break;case 30:Bn(a,n),Fi(t,n,a);break;case 7:Ie||Bn(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function Zg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Kr(t)}catch(a){Fe(n,n.return,a)}}}function Kg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Kr(t)}catch(a){Fe(n,n.return,a)}}function NS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Xg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Xg),n;default:throw Error(s(435,t.tag))}}function Gc(t,n){var a=NS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=XS.bind(null,t,r);r.then(c,c)}})}function Qn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],y=t,b=n,B=b;t:for(;B!==null;){switch(B.tag){case 27:if(hs(B.type)){an=B.stateNode,ii=!1;break t}break;case 5:an=B.stateNode,ii=!1;break t;case 3:case 4:an=B.stateNode.containerInfo,ii=!0;break t}B=B.return}if(an===null)throw Error(s(160));jg(y,b,u),an=null,ii=!1,y=u.alternate,y!==null&&(y.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Qg(n,t,a),n=n.sibling}var Hi=null;function Qg(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var y=r[u];y.ref.impl=y.nextImpl}Qn(n,t,a),Jn(t),c&4&&(ss(3,t,t.return),el(3,t),ss(5,t,t.return));break;case 1:Qn(n,t,a),Jn(t),c&512&&(Ie||r===null||Bn(r,r.return)),c&64&&wn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Hi,Qn(n,t,a),Jn(t),c&512&&(Ie||r===null||Bn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(wn)t.stateNode=O_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ze]||r[bt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Fn(r,n,a),r[bt]=t,$e(r),n=r;break t;case"link":if(u=av("link","href",c).get(n+(a.href||""))){for(y=0;y<u.length;y++)if(r=u[y],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(y,1);break e}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=av("meta","content",c).get(n+(a.content||""))){for(y=0;y<u.length;y++)if(r=u[y],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(y,1);break e}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[bt]=t,$e(r),n=r}t.stateNode=n}else wn||Md(u,t.type,t.stateNode);else t.stateNode=iv(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):c.count--,a===null?wn||Md(u,t.type,t.stateNode):iv(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Th(t,t.memoizedProps,r.memoizedProps);break;case 27:Qn(n,t,a),Jn(t),c&512&&(Ie||r===null||Bn(r,r.return)),r!==null&&c&4&&Th(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=aa,aa=!1,Qn(n,t,a),aa=u,Jn(t),c&512&&(Ie||r===null||Bn(r,r.return)),t.flags&32){n=t.stateNode;try{dr(n,""),Oe=!0}catch(st){Fe(t,t.return,st)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Th(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Nh=!0);break;case 6:if(Qn(n,t,a),Jn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Oe=!0}catch(st){Fe(t,t.return,st)}}break;case 3:if(Oe=!1,nu=null,u=Hi,Hi=hl(n.containerInfo),Qn(n,t,a),Hi=u,Jn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Kr(n.containerInfo)}catch(st){Fe(t,t.return,st)}Nh&&(Nh=!1,Jg(t)),Oe=!1;break;case 4:c=aa,aa=wn,r=vm(),u=Hi,Hi=hl(t.stateNode.containerInfo),Qn(n,t,a),Jn(t),Hi=u,Oe&&il&&(Fc=!0),Oe=r,aa=c;break;case 12:Qn(n,t,a),Jn(t);break;case 31:Qn(n,t,a),Jn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 13:Qn(n,t,a),Jn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Xc=Y()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 22:u=t.memoizedState!==null,y=r!==null&&r.memoizedState!==null;var b=wn,B=Ie,K=aa;wn=b||u,aa=K||u,Ie=B||y,Qn(n,t,a),Ie=B,aa=K,wn=b,Jn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||y||wn||Ie||(n=y||Ie,a=wn,r=Ie,wn=u||wn,Ie=n,rs(t,2),wn=a,Ie=r),!u&&aa||Oh(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gc(t,a))));break;case 19:Qn(n,t,a),Jn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 30:c&512&&(Ie||r===null||Bn(r,r.return)),c=vm(),u=il,y=(a&335544064)===a,b=t.memoizedProps,il=y&&ya(b.default,b.update)!=="none",Qn(n,t,a),Jn(t),y&&r!==null&&Oe&&(t.flags|=4),il=u,Oe=c;break;case 21:break;case 7:c&512&&(Ie||r===null||Bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Qn(n,t,a),Jn(t)}}function Jn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(zg(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(xh(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(Sh(c))break;c=c.return}var y=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,B=bh(t);Pc(t,B,b,y);break;case 5:var K=a.stateNode;a.flags&32&&(dr(K,""),a.flags&=-33);var st=bh(t);Pc(t,st,K,y);break;case 3:case 4:var dt=a.stateNode.containerInfo,W=bh(t);Ah(t,W,dt,y);break;default:throw Error(s(161))}}catch(it){Fe(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Jg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Jg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Zr=!0,n.reset(),Zr=!1),t=t.sibling}}function Nr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)$g(n,t),n=n.sibling;else kg(n)}function $g(t,n){var a=t.alternate;if(a===null)Rh(t,!1);else switch(t.tag){case 3:if(Lh=sa=!1,Fg(),Nr(n,t),!sa&&!Fc){if(t=na,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];H_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Lh=!0}na=null;break;case 5:Nr(n,t);break;case 4:r=sa,sa=!1,Nr(n,t),sa&&(Fc=!0),sa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Rh(t,!1):Nr(n,t));break;case 30:r=sa,c=Fg(),sa=!1,Nr(n,t),sa&&(t.flags|=4);var u=t.memoizedProps,y=t.stateNode;n=Ma(u,y),y=Ma(a.memoizedProps,y);var b=ya(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,ni=0,n=Uh(t,a,n,y,b,u,!0),ni!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Fr(t,t.memoizedProps.onUpdate),na=c):c!==null&&(c.push.apply(c,na),na=c),sa=(t.flags&32)!==0?!0:r;break;default:Nr(n,t)}}function ra(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Yg(t,n.alternate,n),n=n.sibling}function rs(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ss(4,a,a.return),rs(a,r);break;case 1:Bn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Og(a,a.return,c),rs(a,r);break;case 27:(r&2)!==0&&J_(a.stateNode,a.type,a.memoizedProps);case 5:Bn(a,a.return),a.tag!==5&&a.tag!==27||nl(a),rs(a,r);break;case 6:nl(a);break;case 26:Bn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ie||c.parentNode.removeChild(c),rs(a,r);break;case 22:a.memoizedState===null&&rs(a,r);break;case 30:Bn(a,a.return),rs(a,r);break;case 7:Bn(a,a.return);default:rs(a,r)}t=t.sibling}}function Gi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,y=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Gi(c,u,a),el(4,u);break;case 1:if(Gi(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(st){Fe(r,r.return,st)}if(r=u,c=r.updateQueue,c!==null){var B=r.stateNode;try{var K=c.shared.hiddenCallbacks;if(K!==null)for(c.shared.hiddenCallbacks=null,c=0;c<K.length;c++)S0(K[c],B)}catch(st){Fe(r,r.return,st)}}b&&y&64&&Lg(u),ea(u,u.return);break;case 27:(a&2)!==0&&Ig(u);case 5:u.tag!==5&&u.tag!==27||Pg(u),Gi(c,u,a),b&&r===null&&y&4&&Eh(u),ea(u,u.return);break;case 6:Pg(u);break;case 26:B=u.stateNode,u.memoizedState!==null||B===null||wn||Md(hl(B.ownerDocument),u.type,B),Gi(c,u,a),b&&r===null&&y&4&&Eh(u),ea(u,u.return);break;case 12:Gi(c,u,a);break;case 31:Gi(c,u,a),b&&y&4&&Zg(c,u);break;case 13:Gi(c,u,a),b&&y&4&&Kg(c,u);break;case 22:u.memoizedState===null&&Gi(c,u,a),ea(u,u.return);break;case 30:Gi(c,u,a),ea(u,u.return);break;case 7:ea(u,u.return);default:Gi(c,u,a)}n=n.sibling}}function zh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Vo(a))}function Ih(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Vo(t))}function Di(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)t_(t,n,a,r),n=n.sibling;else c&&Vg(n)}function t_(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Bc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Di(t,n,a,r),u&2048&&el(9,n);break;case 1:Di(t,n,a,r);break;case 3:Di(t,n,a,r),c&&Lh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Vo(u)));break;case 12:if(u&2048){Di(t,n,a,r),u=n.stateNode;try{var y=n.memoizedProps,b=y.id,B=y.onPostCommit;typeof B=="function"&&B(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(K){Fe(n,n.return,K)}}else Di(t,n,a,r);break;case 31:Di(t,n,a,r);break;case 13:Di(t,n,a,r);break;case 23:break;case 22:y=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&Bc(b),y._visibility&2?Di(t,n,a,r):al(t,n)):(c&&b!==null&&b.memoizedState!==null&&Bc(n),y._visibility&2?Di(t,n,a,r):(y._visibility|=2,Lr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&zh(b,n);break;case 24:Di(t,n,a,r),u&2048&&Ih(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(ia(u.child,!0),ia(n.child,!0))),Di(t,n,a,r);break;default:Di(t,n,a,r)}}function Lr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,y=n,b=a,B=r,K=y.flags;switch(y.tag){case 0:case 11:case 15:Lr(u,y,b,B,c),el(8,y);break;case 23:break;case 22:var st=y.stateNode;y.memoizedState!==null?st._visibility&2?Lr(u,y,b,B,c):al(u,y):(st._visibility|=2,Lr(u,y,b,B,c)),c&&K&2048&&zh(y.alternate,y);break;case 24:Lr(u,y,b,B,c),c&&K&2048&&Ih(y.alternate,y);break;default:Lr(u,y,b,B,c)}n=n.sibling}}function al(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:al(a,r),c&2048&&zh(r.alternate,r);break;case 24:al(a,r),c&2048&&Ih(r.alternate,r);break;default:al(a,r)}n=n.sibling}}var Ws=8192;function js(t,n,a){if(t.subtreeFlags&Ws)for(t=t.child;t!==null;)e_(t,n,a),t=t.sibling}function e_(t,n,a){switch(t.tag){case 26:js(t,n,a),t.flags&Ws&&(t.memoizedState!==null?Bx(a,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&lv(a,t)));break;case 5:js(t,n,a),t.flags&Ws&&(t=t.stateNode,(n&335544128)===n&&lv(a,t));break;case 3:case 4:var r=Hi;Hi=hl(t.stateNode.containerInfo),js(t,n,a),Hi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ws,Ws=16777216,js(t,n,a),Ws=r):js(t,n,a));break;case 30:if((t.flags&Ws)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,gi===null&&(gi=new Map),gi.set(r,c)}js(t,n,a);break;default:js(t,n,a)}}function n_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function sl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,a_(r,t)}n_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)i_(t),t=t.sibling}function i_(t){switch(t.tag){case 0:case 11:case 15:sl(t),t.flags&2048&&ss(9,t,t.return);break;case 3:sl(t);break;case 12:sl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Vc(t)):sl(t);break;default:sl(t)}}function Vc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,a_(r,t)}n_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ss(8,n,n.return),Vc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Vc(n));break;default:Vc(n)}t=t.sibling}}function a_(t,n){for(;Dn!==null;){var a=Dn;switch(a.tag){case 0:case 11:case 15:ss(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Vo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Dn=r;else t:for(a=t;Dn!==null;){r=Dn;var c=r.sibling,u=r.return;if(Wg(r),r===a){Dn=null;break t}if(c!==null){c.return=u,Dn=c;break t}Dn=u}}}var LS={getCacheForType:function(t){var n=Pn(pn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Pn(pn).controller.signal}},OS=typeof WeakMap=="function"?WeakMap:Map,ze=0,je=null,Te=null,Ce=0,Be=0,_i=null,os=!1,Or=!1,Bh=!1,wa=0,on=0,ls=0,Zs=0,kc=0,vi=0,Pr=0,rl=null,ai=null,Fh=!1,Xc=0,s_=0,Yc=1/0,qc=null,cs=null,sn=0,Vi=null,Ks=null,oa=0,Hh=0,Gh=null,r_=null,zr=null,Ir=null,Br=null,ol=0,Wc=null;function Mi(){return(ze&2)!==0&&Ce!==0?Ce&-Ce:Rt.T!==null?Qh():J()}function o_(){if(vi===0)if((Ce&536870912)===0||ve){var t=Ds;Ds<<=1,(Ds&3932160)===0&&(Ds=262144),vi=t}else vi=536870912;return t=zn.current,t!==null&&(t.flags|=32),vi}function Fr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=G_(Ma(t.memoizedProps,a))),Ir===null&&(Ir=[]),Ir.push(n.bind(null,r))}}function si(t,n,a){(t===je&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(Hr(t,0),us(t,Ce,vi,!1)),Us(t,a),((ze&2)===0||t!==je)&&(t===je&&((ze&2)===0&&(Zs|=a),on===4&&us(t,Ce,vi,!1)),la(t))}function l_(t,n,a){if((ze&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Xa(t,n),c=r?IS(t,n):kh(t,n,!0),u=r;do{if(c===0){Or&&!r&&us(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!PS(a)){c=kh(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var b=t;c=rl;var B=b.current.memoizedState.isDehydrated;if(B&&(Hr(b,y).flags|=256),y=kh(b,y,!1),y!==2&&y!==6){if(Bh&&!B){b.errorRecoveryDisabledLanes|=u,Zs|=u,c=4;break t}u=ai,ai=c,u!==null&&(ai===null?ai=u:ai.push.apply(ai,u))}c=y}if(u=!1,c!==2)continue}}if(c===1){Hr(t,0),us(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:us(r,n,vi,!os);break t;case 2:ai=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Xc+300-Y(),10<c)){if(us(r,n,vi,!os),ma(r,0,!0)!==0)break t;oa=n,r.timeoutHandle=ld(c_.bind(null,r,a,ai,qc,Fh,n,vi,Zs,Pr,os,u,"Throttled",-0,0),c);break t}c_(r,a,ai,qc,Fh,n,vi,Zs,Pr,os,u,null,-0,0)}}break}while(!0);la(t)}function c_(t,n,a,r,c,u,y,b,B,K,st,dt,W,it){t.timeoutHandle=-1;var wt=n.subtreeFlags,Xt=(u&335544064)===u;if(dt=null,(Xt||wt&8192||(wt&16785408)===16785408)&&(dt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ji},gi=null,e_(n,u,dt),Xt&&(wt=dt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=ml.bind(wt),Xt.finished.then(wt,wt))),wt=(u&62914560)===u?Xc-Y():(u&4194048)===u?s_-Y():0,wt=Fx(dt,wt),wt!==null)){oa=u,t.cancelPendingCommit=wt(__.bind(null,t,n,u,a,r,c,y,b,B,K,st,dt,null,W,it)),us(t,u,y,!K);return}__(t,n,u,a,r,c,y,b,B,K,st,dt)}function PS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!pi(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function us(t,n,a,r){n=wo(t,n),n&=~kc,n&=~Zs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-kn(c),y=1<<u;r[u]=-1,c&=~y}a!==0&&Yl(t,a,n)}function jc(){return(ze&6)===0?(ll(0),!1):!0}function Vh(){if(Te!==null){if(Be===0)var t=Te.return;else t=Te,Ea=Is=null,Kf(t),Ar=null,Yo=0,t=Te;for(;t!==null;)Ng(t.alternate,t),t=t.return;Te=null}}function Hr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,sx(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),oa=0,Vh(),je=t,Te=a=Sa(t.current,null),Ce=n,Be=0,_i=null,os=!1,Or=Xa(t,n),Bh=!1,Pr=vi=kc=Zs=ls=on=0,ai=rl=null,Fh=!1,wa=wo(t,n),nc(),a}function u_(t,n){he=null,Rt.H=Rc,n===br||n===dc?(n=_0(),Be=3):n===If?(n=_0(),Be=4):Be=n===fh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,_i=n,Te===null&&(on=1,Cc(t,Ai(n,t.current)))}function f_(){var t=zn.current;return t===null?!0:(Ce&4194048)===Ce?Yn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Yn:!1}function h_(){var t=Rt.H;return Rt.H=Rc,t===null?Rc:t}function d_(){var t=Rt.A;return Rt.A=LS,t}function Zc(){on=4,os||(Ce&4194048)!==Ce&&zn.current!==null||(Or=!0),(ls&134217727)===0&&(Zs&134217727)===0||je===null||us(je,Ce,vi,!1)}function kh(t,n,a){var r=ze;ze|=2;var c=h_(),u=d_();(je!==t||Ce!==n)&&(qc=null,Hr(t,n)),n=!1;var y=on;t:do try{if(Be!==0&&Te!==null){var b=Te,B=_i;switch(Be){case 8:Vh(),y=6;break t;case 3:case 2:case 9:case 6:zn.current===null&&(n=!0);var K=Be;if(Be=0,_i=null,Gr(t,b,B,K),a&&Or){y=0;break t}break;default:K=Be,Be=0,_i=null,Gr(t,b,B,K)}}zS(),y=on;break}catch(st){u_(t,st)}while(!0);return n&&t.shellSuspendCounter++,Ea=Is=null,ze=r,Rt.H=c,Rt.A=u,Te===null&&(je=null,Ce=0,nc()),y}function zS(){for(;Te!==null;)p_(Te)}function IS(t,n){var a=ze;ze|=2;var r=h_(),c=d_();je!==t||Ce!==n?(qc=null,Yc=Y()+500,Hr(t,n)):Or=Xa(t,n);t:do try{if(Be!==0&&Te!==null){n=Te;var u=_i;e:switch(Be){case 1:Be=0,_i=null,Gr(t,n,u,1);break;case 2:case 9:if(m0(u)){Be=0,_i=null,m_(n);break}n=function(){Be!==2&&Be!==9||je!==t||(Be=7),la(t)},u.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:m0(u)?(Be=0,_i=null,m_(n)):(Be=0,_i=null,Gr(t,n,u,7));break;case 5:var y=null;switch(Te.tag){case 26:y=Te.memoizedState;case 5:case 27:var b=Te;if(y?rv(y):b.stateNode.complete){Be=0,_i=null;var B=b.sibling;if(B!==null)Te=B;else{var K=b.return;K!==null?(Te=K,Kc(K)):Te=null}break e}}Be=0,_i=null,Gr(t,n,u,5);break;case 6:Be=0,_i=null,Gr(t,n,u,6);break;case 8:Vh(),on=6;break t;default:throw Error(s(462))}}BS();break}catch(st){u_(t,st)}while(!0);return Ea=Is=null,Rt.H=r,Rt.A=c,ze=a,Te!==null?0:(je=null,Ce=0,nc(),on)}function BS(){for(;Te!==null&&!fe();)p_(Te)}function p_(t){var n=Dg(t.alternate,t,wa);t.memoizedProps=t.pendingProps,n===null?Kc(t):Te=n}function m_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Eg(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=Eg(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:Kf(n);var r=n;r===Cn&&(ve?(lc(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(lc(r),ve=!0));default:Ng(a,n),n=Te=a0(n,wa),n=Dg(a,n,wa)}t.memoizedProps=t.pendingProps,n===null?Kc(t):Te=n}function Gr(t,n,a,r){Ea=Is=null,Kf(n),Ar=null,Yo=0;var c=n.return;try{if(bS(t,c,n,a,Ce)){on=1,Cc(t,Ai(a,t.current)),Te=null;return}}catch(u){if(c!==null)throw Te=c,u;on=1,Cc(t,Ai(a,t.current)),Te=null;return}n.flags&32768?(ve||r===1?t=!0:Or||(Ce&536870912)!==0?t=!1:(os=t=!0,(r===2||r===9||r===3||r===6)&&(r=zn.current,r!==null&&r.tag===13&&(r.flags|=16384))),g_(n,t)):Kc(n)}function Kc(t){var n=t;do{if((n.flags&32768)!==0){g_(n,os);return}t=n.return;var a=wS(n.alternate,n,wa);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);on===0&&(on=5)}function g_(t,n){do{var a=DS(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);on=6,Te=null}function __(t,n,a,r,c,u,y,b,B,K,st,dt){t.cancelPendingCommit=null;do Qc();while(sn!==0);if((ze&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===je&&(Te=je=null,Ce=0),Ks=n,Vi=t,oa=a,Gh=c,r_=r,FS(t,n,a,y,b,B,dt)}}function FS(t,n,a,r,c,u,y){var b=n.lanes|n.childLanes;if(Hh=b,b|=Tf,tf(t,a,b,r,c,u),Ir=null,(a&335544064)===a?(Br=dS(t),r=10262):(Br=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,YS(Pt,function(){return Wh(),null})):(t.callbackNode=null,t.callbackPriority=0),zc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,c=Ft.p,Ft.p=2,u=ze,ze|=4;try{US(t,n,a)}finally{ze=u,Ft.p=c,Rt.T=r}}sn=1,zc?zr=fx(y,t.containerInfo,Br,Xh,Yh,GS,qh,Wh,HS):(Xh(),Yh(),qh())}function HS(t){if(sn!==0){var n=Vi.onRecoverableError;n(t,{componentStack:null})}}function GS(){sn===3&&(sn=0,$g(Ks,Vi),sn=4)}function Xh(){if(sn===1){sn=0;var t=Vi,n=Ks,a=oa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var c=Ft.p;Ft.p=2;var u=ze;ze|=4;try{il=Fc=!1,Qg(n,t,a),a=sd;var y=jm(t.containerInfo),b=a.focusedElem,B=a.selectionRange;if(y!==b&&b&&b.ownerDocument&&Wm(b.ownerDocument.documentElement,b)){if(B!==null&&Mf(b)){var K=B.start,st=B.end;if(st===void 0&&(st=K),"selectionStart"in b)b.selectionStart=K,b.selectionEnd=Math.min(st,b.value.length);else{var dt=b.ownerDocument||document,W=dt&&dt.defaultView||window;if(W.getSelection){var it=W.getSelection(),wt=b.textContent.length,Xt=Math.min(B.start,wt),de=B.end===void 0?Xt:Math.min(B.end,wt);!it.extend&&Xt>de&&(y=de,de=Xt,Xt=y);var Z=qm(b,Xt),V=qm(b,de);if(Z&&V&&(it.rangeCount!==1||it.anchorNode!==Z.node||it.anchorOffset!==Z.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var nt=dt.createRange();nt.setStart(Z.node,Z.offset),it.removeAllRanges(),Xt>de?(it.addRange(nt),it.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),it.addRange(nt))}}}}for(dt=[],it=b;it=it.parentNode;)it.nodeType===1&&dt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<dt.length;b++){var ht=dt[b];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Zr=!!ad,sd=ad=null}finally{ze=u,Ft.p=c,Rt.T=r}}t.current=n,sn=2}}function Yh(){if(sn===2){sn=0;var t=Vi,n=Ks,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var r=Ft.p;Ft.p=2;var c=ze;ze|=4;try{Yg(t,n.alternate,n)}finally{ze=c,Ft.p=r,Rt.T=a}}sn=3}}function qh(){if(sn===4||sn===3){sn=0;var t=zr;zr=null,Ve();var n=Vi,a=Ks,r=oa,c=r_,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?sn=5:(sn=0,Ks=Vi=null,v_(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(cs=null),ct(r),a=a.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(De,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Rt.T,u=Ft.p,Ft.p=2,Rt.T=null;try{for(var y=n.onRecoverableError,b=0;b<c.length;b++){var B=c[b];y(B.value,{componentStack:B.stack})}}finally{Rt.T=a,Ft.p=u}}if(c=Ir,y=Br,Br=null,c!==null&&(Ir=null,y===null&&(y=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(y),a!==void 0&&t.finished.finally(a);(oa&3)!==0&&Qc(),la(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Wc?ol++:(ol=0,Wc=n):(ol=0,Wc=null),ll(0)}}function v_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Vo(n)))}function Qc(){return zr!==null&&(zr.skipTransition(),zr=null),Xh(),Yh(),qh(),Wh()}function Wh(){if(sn!==5)return!1;var t=Vi,n=Hh;Hh=0;var a=ct(oa),r=Rt.T,c=Ft.p;try{Ft.p=32>a?32:a,Rt.T=null,a=Gh,Gh=null;var u=Vi,y=oa;if(sn=0,Ks=Vi=null,oa=0,(ze&6)!==0)throw Error(s(331));var b=ze;if(ze|=4,i_(u.current),t_(u,u.current,y,a),ze=b,ll(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(De,u)}catch{}return!0}finally{Ft.p=c,Rt.T=r,v_(t,n)}}function M_(t,n,a){n=Ai(a,n),n=uh(t.stateNode,n,2),t=es(t,n,2),t!==null&&(Us(t,2),la(t))}function Fe(t,n,a){if(t.tag===3)M_(t,t,a);else for(;n!==null;){if(n.tag===3){M_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(cs===null||!cs.has(r))){t=Ai(a,t),a=mg(2),r=es(n,a,2),r!==null&&(gg(a,r,n,t),Us(r,2),la(r));break}}n=n.return}}function jh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new OS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Bh=!0,c.add(a),t=VS.bind(null,t,n,a),n.then(t,t))}function VS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(Ce&a)===a&&((on===4||on===3&&(Ce&62914560)===Ce&&300>Y()-Xc)&&(ze&2)===0?Hr(t,0):kc|=a,Pr===Ce&&(Pr=0)),la(t)}function y_(t,n){n===0&&(n=Xl()),t=Os(t,n),t!==null&&(Us(t,n),la(t))}function kS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),y_(t,a)}function XS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),y_(t,a)}function YS(t,n){return Gt(t,n)}var Vr=null,kr=null,Zh=!1,Jc=!1,Kh=!1,fs=0;function la(t){t!==kr&&t.next===null&&(kr===null?Vr=kr=t:kr=kr.next=t),Jc=!0,Zh||(Zh=!0,WS())}function ll(t,n){if(!Kh&&Jc){Kh=!0;do for(var a=!1,r=Vr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var y=r.suspendedLanes,b=r.pingedLanes;u=(1<<31-kn(42|t)+1)-1,u&=c&~(y&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,T_(r,u))}else u=Ce,u=ma(r,r===je?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Xa(r,u)||(a=!0,T_(r,u));r=r.next}while(a);Kh=!1}}function qS(){S_()}function S_(){Jc=Zh=!1;var t=0;fs!==0&&ax()&&(t=fs);for(var n=Y(),a=null,r=Vr;r!==null;){var c=r.next,u=x_(r,n);u===0?(r.next=null,a===null?Vr=c:a.next=c,c===null&&(kr=a)):(a=r,(t!==0||(u&3)!==0)&&(Jc=!0)),r=c}sn!==0&&sn!==5||ll(t),fs!==0&&(fs=0)}function x_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var y=31-kn(u),b=1<<y,B=c[y];B===-1?((b&a)===0||(b&r)!==0)&&(c[y]=$u(b,n)):B<=n&&(t.expiredLanes|=b),u&=~b}if(n=je,a=Ce,a=ma(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ye(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Xa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ye(r),ct(a)){case 2:case 8:a=Mt;break;case 32:a=Pt;break;case 268435456:a=ce;break;default:a=Pt}return r=E_.bind(null,t),a=Gt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ye(r),t.callbackPriority=2,t.callbackNode=null,2}function E_(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Qc()&&t.callbackNode!==a)return null;var r=Ce;return r=ma(t,t===je?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(l_(t,r,n),x_(t,Y()),t.callbackNode!=null&&t.callbackNode===a?E_.bind(null,t):null)}function T_(t,n){if(Qc())return null;l_(t,n,!0)}function WS(){rx(function(){(ze&6)!==0?Gt(ft,qS):S_()})}function Qh(){if(fs===0){var t=Hs;t===0&&(t=ws,ws<<=1,(ws&261888)===0&&(ws=256)),fs=t}return fs}function b_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:jl(t)}function jS(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=b_((c[Ut]||null).action),y=r.submitter;y&&(n=(n=y[Ut]||null)?b_(n.formAction):y.getAttribute("formAction"),n!==null&&(u=n,y=null));var b=new Jl("action","action",null,r,c);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(fs!==0){var B=new FormData(c,y);sh(a,{pending:!0,data:B,method:c.method,action:u},null,B)}}else typeof u=="function"&&(b.preventDefault(),B=new FormData(c,y),sh(a,{pending:!0,data:B,method:c.method,action:u},u,B))},currentTarget:c}]})}}for(var Jh=0;Jh<Ef.length;Jh++){var $h=Ef[Jh],ZS=$h.toLowerCase(),KS=$h[0].toUpperCase()+$h.slice(1);Bi(ZS,"on"+KS)}Bi(Qm,"onAnimationEnd"),Bi(Jm,"onAnimationIteration"),Bi($m,"onAnimationStart"),Bi("dblclick","onDoubleClick"),Bi("focusin","onFocus"),Bi("focusout","onBlur"),Bi(sS,"onTransitionRun"),Bi(rS,"onTransitionStart"),Bi(oS,"onTransitionCancel"),Bi(t0,"onTransitionEnd"),yn("onMouseEnter",["mouseout","mouseover"]),yn("onMouseLeave",["mouseout","mouseover"]),yn("onPointerEnter",["pointerout","pointerover"]),yn("onPointerLeave",["pointerout","pointerover"]),dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),QS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cl));function A_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var y=r.length-1;0<=y;y--){var b=r[y],B=b.instance,K=b.currentTarget;if(b=b.listener,B!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=K;try{u(c)}catch(st){ec(st)}c.currentTarget=null,u=B}else for(y=0;y<r.length;y++){if(b=r[y],B=b.instance,K=b.currentTarget,b=b.listener,B!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=K;try{u(c)}catch(st){ec(st)}c.currentTarget=null,u=B}}}}function be(t,n){var a=n[se];a===void 0&&(a=n[se]=new Set);var r=t+"__bubble";a.has(r)||(R_(n,t,2,!1),a.add(r))}function td(t,n,a){var r=0;n&&(r|=4),R_(a,t,r,n)}var $c="_reactListening"+Math.random().toString(36).slice(2);function ed(t){if(!t[$c]){t[$c]=!0,Ya.forEach(function(a){a!=="selectionchange"&&(QS.has(a)||td(a,!1,t),td(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[$c]||(n[$c]=!0,td("selectionchange",!1,n))}}function R_(t,n,a,r){switch(gv(n)){case 2:var c=kx;break;case 8:c=Xx;break;default:c=Sd}a=c.bind(null,n,a,t),c=void 0,!cf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function nd(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var y=r.tag;if(y===3||y===4){var b=r.stateNode.containerInfo;if(b===c)break;if(y===4)for(y=r.return;y!==null;){var B=y.tag;if((B===3||B===4)&&y.stateNode.containerInfo===c)return;y=y.return}for(;b!==null;){if(y=jt(b),y===null)return;if(B=y.tag,B===5||B===6||B===26||B===27){r=u=y;continue t}b=b.parentNode}}r=r.return}Rm(function(){var K=u,st=of(a),dt=[];t:{var W=e0.get(t);if(W!==void 0){var it=Jl,wt=t;switch(t){case"keypress":if(Kl(a)===0)break t;case"keydown":case"keyup":it=Py;break;case"focusin":wt="focus",it=df;break;case"focusout":wt="blur",it=df;break;case"beforeblur":case"afterblur":it=df;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Dm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=Ey;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=Hy;break;case Qm:case Jm:case $m:it=Ay;break;case t0:it=Vy;break;case"scroll":case"scrollend":it=Sy;break;case"wheel":it=Xy;break;case"copy":case"cut":case"paste":it=Cy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=Nm;break;case"submit":it=By;break;case"toggle":case"beforetoggle":it=qy}var Xt=(n&4)!==0,de=!Xt&&(t==="scroll"||t==="scrollend"),Z=Xt?W!==null?W+"Capture":null:W;Xt=[];for(var V=K,nt;V!==null;){var ht=V;if(nt=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||nt===null||Z===null||(ht=Uo(V,Z),ht!=null&&Xt.push(ul(V,ht,nt))),de)break;V=V.return}0<Xt.length&&(W=new it(W,wt,null,a,st),dt.push({event:W,listeners:Xt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&a!==rf&&(wt=a.relatedTarget||a.fromElement)&&(jt(wt)||wt[$t]))break t;(W||it)&&(wt=st.window===st?st:(it=st.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=a.relatedTarget||a.toElement,W=K,it=it?jt(it):null,it!==null&&(de=f(it),Xt=it.tag,it!==de||Xt!==5&&Xt!==27&&Xt!==6)&&(it=null)):(W=null,it=K),W!==it&&(Xt=Dm,ht="onMouseLeave",Z="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Nm,ht="onPointerLeave",Z="onPointerEnter",V="pointer"),de=W==null?wt:Re(W),nt=it==null?wt:Re(it),wt=new Xt(ht,V+"leave",W,a,st),wt.target=de,wt.relatedTarget=nt,ht=null,jt(st)===K&&(Xt=new Xt(Z,V+"enter",it,a,st),Xt.target=nt,Xt.relatedTarget=de,ht=Xt),de=ht,Xt=W&&it?N(W,it,JS):null,W!==null&&C_(dt,wt,W,Xt,!1),it!==null&&de!==null&&C_(dt,de,it,Xt,!0)))}t:{if(W=K?Re(K):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var Ht=Hm;else if(Bm(W))if(Gm)Ht=nS;else{Ht=tS;var we=$y}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&sf(K.elementType)&&(Ht=Hm):Ht=eS;if(Ht&&(Ht=Ht(t,K))){Fm(dt,Ht,a,st);break t}we&&we(t,W,K)}switch(we=K?Re(K):window,t){case"focusin":(Bm(we)||we.contentEditable==="true")&&(_r=we,yf=K,Fo=null);break;case"focusout":Fo=yf=_r=null;break;case"mousedown":Sf=!0;break;case"contextmenu":case"mouseup":case"dragend":Sf=!1,Zm(dt,a,st);break;case"selectionchange":if(aS)break;case"keydown":case"keyup":Zm(dt,a,st)}var Kt;if(mf)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else gr?zm(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(Lm&&a.locale!=="ko"&&(gr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&gr&&(Kt=Cm()):(qa=st,uf="value"in qa?qa.value:qa.textContent,gr=!0)),we=tu(K,ie),0<we.length&&(ie=new Um(ie,t,null,a,st),dt.push({event:ie,listeners:we}),Kt?ie.data=Kt:(Kt=Im(a),Kt!==null&&(ie.data=Kt)))),(Kt=jy?Zy(t,a):Ky(t,a))&&(ie=tu(K,"onBeforeInput"),0<ie.length&&(we=new Um("onBeforeInput","beforeinput",null,a,st),dt.push({event:we,listeners:ie}),we.data=Kt)),jS(dt,t,K,a,st)}A_(dt,n)})}function ul(t,n,a){return{instance:t,listener:n,currentTarget:a}}function tu(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=Uo(t,a),c!=null&&r.unshift(ul(t,c,u)),c=Uo(t,n),c!=null&&r.push(ul(t,c,u))),t.tag===3)return r;t=t.return}return[]}function JS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function C_(t,n,a,r,c){for(var u=n._reactName,y=[];a!==null&&a!==r;){var b=a,B=b.alternate,K=b.stateNode;if(b=b.tag,B!==null&&B===r)break;b!==5&&b!==26&&b!==27||K===null||(B=K,c?(K=Uo(a,u),K!=null&&y.unshift(ul(a,K,B))):c||(K=Uo(a,u),K!=null&&y.push(ul(a,K,B)))),a=a.return}y.length!==0&&t.push({event:n,listeners:y})}var $S=/\r\n?/g,tx=/\u0000|\uFFFD/g;function w_(t){return(typeof t=="string"?t:""+t).replace($S,`
`).replace(tx,"")}function D_(t,n){return n=w_(n),w_(t)===n}function He(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||dr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&dr(t,""+r);else return;break;case"className":Wl(t,"class",r);break;case"tabIndex":Wl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Wl(t,a,r);break;case"style":bm(t,r,u);return;case"data":if(n!=="object"){Wl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=jl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&He(t,n,"name",c.name,c,null),He(t,n,"formEncType",c.formEncType,c,null),He(t,n,"formMethod",c.formMethod,c,null),He(t,n,"formTarget",c.formTarget,c,null)):(He(t,n,"encType",c.encType,c,null),He(t,n,"method",c.method,c,null),He(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=jl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ji);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=jl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":be("beforetoggle",t),be("toggle",t),ql(t,"popover",r);break;case"xlinkActuate":_a(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":_a(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":_a(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":_a(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":_a(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":_a(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":_a(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":_a(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":_a(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ql(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=My.get(a)||a,ql(t,a,r);else return}Oe=!0}function id(t,n,a,r,c,u){switch(a){case"style":bm(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")dr(t,r);else if(typeof r=="number"||typeof r=="bigint")dr(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!We.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}Oe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):ql(t,a,r)}return}Oe=!0}function Fn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var y=a[u];if(y!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,u,y,a,null)}}c&&He(t,n,"srcSet",a.srcSet,a,null),r&&He(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var b=u=y=c=null,B=null,K=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":c=st;break;case"type":y=st;break;case"checked":B=st;break;case"defaultChecked":K=st;break;case"value":u=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:He(t,n,r,st,a,null)}}Sm(t,u,b,B,K,y,c,!1);return;case"select":be("invalid",t),r=y=u=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":u=b;break;case"defaultValue":y=b;break;case"multiple":r=b;default:He(t,n,c,b,a,null)}n=u,a=y,t.multiple=!!r,n!=null?hr(t,!!r,n,!1):a!=null&&hr(t,!!r,a,!0);return;case"textarea":be("invalid",t),u=c=r=null;for(y in a)if(a.hasOwnProperty(y)&&(b=a[y],b!=null))switch(y){case"value":r=b;break;case"defaultValue":c=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:He(t,n,y,b,a,null)}Em(t,r,c,u);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:He(t,n,B,r,a,null)}return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<cl.length;r++)be(cl[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(r=a[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,K,r,a,null)}return;default:if(sf(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&id(t,n,st,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&He(t,n,b,r,a,null))}var ex={};function nx(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,y=null,b=null,B=null,K=null,st=null;for(it in a){var dt=a[it];if(a.hasOwnProperty(it)&&dt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":B=dt;default:r.hasOwnProperty(it)||He(t,n,it,null,r,dt)}}for(var W in r){var it=r[W];if(dt=a[W],r.hasOwnProperty(W)&&(it!=null||dt!=null))switch(W){case"type":it!==dt&&(Oe=!0),u=it;break;case"name":it!==dt&&(Oe=!0),c=it;break;case"checked":it!==dt&&(Oe=!0),K=it;break;case"defaultChecked":it!==dt&&(Oe=!0),st=it;break;case"value":it!==dt&&(Oe=!0),y=it;break;case"defaultValue":it!==dt&&(Oe=!0),b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==dt&&He(t,n,W,it,r,dt)}}nf(t,y,b,B,K,st,u,c);return;case"select":it=y=b=W=null;for(u in a)if(B=a[u],a.hasOwnProperty(u)&&B!=null)switch(u){case"value":break;case"multiple":it=B;default:r.hasOwnProperty(u)||He(t,n,u,null,r,B)}for(c in r)if(u=r[c],B=a[c],r.hasOwnProperty(c)&&(u!=null||B!=null))switch(c){case"value":u!==B&&(Oe=!0),W=u;break;case"defaultValue":u!==B&&(Oe=!0),b=u;break;case"multiple":u!==B&&(Oe=!0),y=u;default:u!==B&&He(t,n,c,u,r,B)}n=b,a=y,r=it,W!=null?hr(t,!!a,W,!1):!!r!=!!a&&(n!=null?hr(t,!!a,n,!0):hr(t,!!a,a?[]:"",!1));return;case"textarea":it=W=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:He(t,n,b,null,r,c)}for(y in r)if(c=r[y],u=a[y],r.hasOwnProperty(y)&&(c!=null||u!=null))switch(y){case"value":c!==u&&(Oe=!0),W=c;break;case"defaultValue":c!==u&&(Oe=!0),it=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&He(t,n,y,c,r,u)}xm(t,W,it);return;case"option":for(var wt in a)if(W=a[wt],a.hasOwnProperty(wt)&&W!=null&&!r.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:He(t,n,wt,null,r,W)}for(B in r)if(W=r[B],it=a[B],r.hasOwnProperty(B)&&W!==it&&(W!=null||it!=null))switch(B){case"selected":W!==it&&(Oe=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:He(t,n,B,W,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in a)W=a[Xt],a.hasOwnProperty(Xt)&&W!=null&&!r.hasOwnProperty(Xt)&&He(t,n,Xt,null,r,W);for(K in r)if(W=r[K],it=a[K],r.hasOwnProperty(K)&&W!==it&&(W!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:He(t,n,K,W,r,it)}return;default:if(sf(n)){for(var de in a)W=a[de],a.hasOwnProperty(de)&&W!==void 0&&!r.hasOwnProperty(de)&&id(t,n,de,void 0,r,W);for(st in r)W=r[st],it=a[st],!r.hasOwnProperty(st)||W===it||W===void 0&&it===void 0||id(t,n,st,W,r,it);return}}for(var Z in a)W=a[Z],a.hasOwnProperty(Z)&&W!=null&&!r.hasOwnProperty(Z)&&He(t,n,Z,null,r,W);for(dt in r)W=r[dt],it=a[dt],!r.hasOwnProperty(dt)||W===it||W==null&&it==null||He(t,n,dt,W,r,it)}function U_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ix(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,y=c.initiatorType,b=c.duration;if(u&&b&&U_(y)){for(y=0,b=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],K=B.startTime;if(K>b)break;var st=B.transferSize,dt=B.initiatorType;st&&U_(dt)&&(B=B.responseEnd,y+=st*(B<b?1:(b-K)/(B-K)))}if(--r,n+=8*(u+y)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ad=null,sd=null;function fl(t){return t.nodeType===9?t:t.ownerDocument}function N_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function L_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function O_(t,n,a,r){return a=fl(a).createElement(t),a[bt]=r,a[Ut]=n,Fn(a,t,n),$e(a),a}function rd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var od=null;function ax(){var t=window.event;return t&&t.type==="popstate"?t===od?!1:(od=t,!0):(od=null,!1)}var ld=typeof setTimeout=="function"?setTimeout:void 0,sx=typeof clearTimeout=="function"?clearTimeout:void 0,P_=typeof Promise=="function"?Promise:void 0,z_=typeof requestAnimationFrame=="function"?requestAnimationFrame:ld,rx=typeof queueMicrotask=="function"?queueMicrotask:typeof P_<"u"?function(t){return P_.resolve(null).then(t).catch(ox)}:ld;function ox(t){setTimeout(function(){throw t})}function hs(t){return t==="head"}function I_(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Kr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")gd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,gd(a);for(var u=a.firstChild;u;){var y=u.nextSibling,b=u.nodeName;u[Ze]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=y}}else a==="body"&&gd(t.ownerDocument.body);a=c}while(a);Kr(n)}function B_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function F_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function H_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function lx(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function cd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return lx(n,a,t)}function cx(t){return t.documentElement.clientHeight}function ux(t){this.addEventListener("load",t),this.addEventListener("error",t)}function fx(t,n,a,r,c,u,y,b,B){var K=n.nodeType===9?n:n.ownerDocument;try{var st=K.startViewTransition({update:function(){var W=K.defaultView,it=W.navigation&&W.navigation.transition,wt=K.fonts.status;r();var Xt=[];if(wt==="loaded"&&(cx(K),K.fonts.status==="loading"&&Xt.push(K.fonts.ready)),wt=Xt.length,t!==null)for(var de=t.suspenseyImages,Z=0,V=0;V<de.length;V++){var nt=de[V];if(!nt.complete){var ht=nt.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<W.innerHeight&&ht.left<W.innerWidth){if(Z+=ov(nt),Z>iu){Xt.length=wt;break}nt=new Promise(ux.bind(nt)),Xt.push(nt)}}}if(0<Xt.length)return W=Promise.race([Promise.all(Xt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(c,c),(it?Promise.allSettled([it.finished,W]):W).then(u,u);if(c(),it)return it.finished.then(u,u);u()},types:a});K.__reactViewTransition=st;var dt=[];return st.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var wt=W[it],Xt=wt.effect,de=Xt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){dt.push(wt),wt=Xt.getKeyframes();for(var Z=de=void 0,V=!0,nt=0;nt<wt.length;nt++){var ht=wt[nt],Ht=ht.width;if(de===void 0)de=Ht;else if(de!==Ht){V=!1;break}if(Ht=ht.height,Z===void 0)Z=Ht;else if(Z!==Ht){V=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}V&&de!==void 0&&Z!==void 0&&(Xt.setKeyframes(wt),V=getComputedStyle(Xt.target,Xt.pseudoElement),V.width!==de||V.height!==Z)&&(V=wt[0],V.width=de,V.height=Z,V=wt[wt.length-1],V.width=de,V.height=Z,Xt.setKeyframes(wt))}}y()},function(W){K.__reactViewTransition===st&&(K.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&B(W)}finally{r(),c(),y()}}),st.finished.finally(function(){for(var W=0;W<dt.length;W++)dt[W].cancel();K.__reactViewTransition===st&&(K.__reactViewTransition=null),b()}),st}catch{return r(),c(),y(),null}}function Qs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Qs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Qs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},Qs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function G_(t){return{name:t,group:new Qs("group",t),imagePair:new Qs("image-pair",t),old:new Qs("old",t),new:new Qs("new",t)}}function yi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}yi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(k_(u,t,n,a)===-1){var y=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(B){y.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=y.removeEventListener.bind(y,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Xr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),m(this._fragmentFiber.child,!1,hx,t,b,r)}this._eventListeners=u}};function hx(t,n,a,r){return x(t).addEventListener(n,a,r),!1}yi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=k_(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Xr(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,dx,t,a,c),r.splice(n,1),u!==null&&u()}};function dx(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function Xr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function V_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function k_(t,n,a,r){if(t.length===0)return-1;r=V_(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&V_(u.optionsOrUseCapture)===r)return c}return-1}yi.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Xr(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Xr(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},yi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,X_,t,void 0,void 0)};function X_(t,n){return t.tag===6?!1:(t=x(t),bx(t,n))}yi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,ud,n,void 0,void 0);for(var a=n.length-1;0<=a&&!X_(n[a],t);a--);};function ud(t,n){return n.push(t),!1}yi.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=x(t),t=fl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,px,t,void 0,void 0))};function px(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}yi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,mx,t,void 0,void 0)};function mx(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}yi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,gx,t,void 0,void 0);for(var a=n=0;a<ki.length;a++){var r=ki[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ki[n++]=r}ki.length=n}};function gx(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var ki=[],fd=!1;function _x(t,n,a){ki.push({fragmentInstance:t,observer:n,instance:a}),fd||(fd=!0,Ax(function(){fd=!1;var r=ki;ki=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}yi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,vx,t,void 0,void 0),t};function vx(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}yi.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},yi.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,ud,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),c=x(a[a.length-1]);var u=S(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(t),b=c.compareDocumentPosition(t),B=y&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&u&&y&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||B||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Mx(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Mx(t,n,a,r,c){var u=jt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=v(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=N(a,u,F),n===null?n=!1:(m(n,!0,P,u,a),u=M,M=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=N(r,u,F),n===null?n=!1:(m(n,!0,w,u,r),u=M,O=M=null,n=u!==null)),n):!1}function Y_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}yi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,ud,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),Y_(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=x(c),Y_(c,a)):x(c).scrollIntoView(t),r+=a?-1:1}};function yx(t,n){return t=x(t),q_(t,n),!1}function q_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function W_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Xr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var y=0,b=0;b<ki.length;b++){var B=ki[b];(B.fragmentInstance!==n||B.observer!==u||B.instance!==t)&&(ki[y++]=B)}ki.length=y,u.observe(t)}),q_(t,n))}function Sx(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Xr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?_x(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function hd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":hd(a),Ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function xx(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Ui(t.nextSibling),t===null)break}return null}function Ex(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ui(t.nextSibling),t===null))return null;return t}function j_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ui(t.nextSibling),t===null))return null;return t}function dd(t){return t.data==="$?"||t.data==="$~"}function pd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Tx(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ui(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var md=null;function Z_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ui(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function K_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function bx(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function Ax(t){z_(function(){z_(function(n){return t(n)})})}function Q_(t,n,a){switch(n=fl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function J_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&He(t,n,r,null,ex,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ji&&(t.onclick=null),Ee(t)}function gd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ee(t)}var Ni=new Map,$_=new Set;function hl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Da=Ft.d;Ft.d={f:Rx,r:Cx,D:wx,C:Dx,L:Ux,m:Nx,X:Ox,S:Lx,M:Px};function Rx(){var t=Da.f(),n=jc();return t||n}function Cx(t){var n=nn(t);n!==null&&n.tag===5&&n.type==="form"?eg(n):Da.r(t)}var Yr=typeof document>"u"?null:document;function tv(t,n,a){var r=Yr;if(r&&typeof n=="string"&&n){var c=Ti(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),$_.has(c)||($_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Fn(n,"link",t),$e(n),r.head.appendChild(n)))}}function wx(t){Da.D(t),tv("dns-prefetch",t,null)}function Dx(t,n){Da.C(t,n),tv("preconnect",t,n)}function Ux(t,n,a){Da.L(t,n,a);var r=Yr;if(r&&t&&n){var c='link[rel="preload"][as="'+Ti(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ti(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ti(a.imageSizes)+'"]')):c+='[href="'+Ti(t)+'"]';var u=c;switch(n){case"style":u=qr(t);break;case"script":u=Wr(t)}if(!(Ni.has(u)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ni.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(dl(u))||n==="script"&&r.querySelector(pl(u))))){var y=r.createElement("link");Fn(y,"link",t),n==="style"&&(y[qe]=!0,y.onload=y.onerror=function(){Xn(y)}),$e(y),r.head.appendChild(y)}}}function Nx(t,n){Da.m(t,n);var a=Yr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ti(r)+'"][href="'+Ti(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Wr(t)}if(!Ni.has(u)&&(t=L({rel:"modulepreload",href:t},n),Ni.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(pl(u)))return}r=a.createElement("link"),Fn(r,"link",t),$e(r),a.head.appendChild(r)}}}function Lx(t,n,a){Da.S(t,n,a);var r=Yr;if(r&&t){var c=Rn(r).hoistableStyles,u=qr(t);n=n||"default";var y=c.get(u);if(!y){var b={loading:0,preload:null};if(y=r.querySelector(dl(u)))b.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ni.get(u))&&_d(t,a);var B=y=r.createElement("link");$e(B),Fn(B,"link",t),B._p=new Promise(function(K,st){B.onload=K,B.onerror=st}),B.addEventListener("load",function(){b.loading|=1}),B.addEventListener("error",function(){b.loading|=2}),b.loading|=4,eu(y,n,r)}y={type:"stylesheet",instance:y,count:1,state:b},c.set(u,y)}}}function Ox(t,n){Da.X(t,n);var a=Yr;if(a&&t){var r=Rn(a).hoistableScripts,c=Wr(t),u=r.get(c);u||(u=a.querySelector(pl(c)),u||(t=L({src:t,async:!0},n),(n=Ni.get(c))&&vd(t,n),u=a.createElement("script"),$e(u),Fn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function Px(t,n){Da.M(t,n);var a=Yr;if(a&&t){var r=Rn(a).hoistableScripts,c=Wr(t),u=r.get(c);u||(u=a.querySelector(pl(c)),u||(t=L({src:t,async:!0,type:"module"},n),(n=Ni.get(c))&&vd(t,n),u=a.createElement("script"),$e(u),Fn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function ev(t,n,a,r){var c=(c=z.current)?hl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=qr(a.href),n=Rn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=qr(a.href);var u=Rn(c).hoistableStyles,y=u.get(t);if(y||(c=c.ownerDocument||c,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,y),(u=c.querySelector(dl(t)))?u._p||(y.instance=u,y.state.loading=5):(u=Ni.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ni.set(t,u)),zx(c,t,u,y.state))),n&&r===null)throw Error(s(528,""));return y}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Wr(a),n=Rn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function qr(t){return'href="'+Ti(t)+'"'}function dl(t){return'link[rel="stylesheet"]['+t+"]"}function nv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function zx(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[qe]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[qe]=!0,n.onload=n.onerror=Xn.bind(null,n),Fn(n,"link",a),$e(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Wr(t){return'[src="'+Ti(t)+'"]'}function pl(t){return"script[async]"+t}function iv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ti(a.href)+'"]');if(r)return n.instance=r,$e(r),r;var c=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),$e(r),Fn(r,"style",c),eu(r,a.precedence,t),n.instance=r;case"stylesheet":c=qr(a.href);var u=t.querySelector(dl(c));if(u)return n.state.loading|=4,n.instance=u,$e(u),u;r=nv(a),(c=Ni.get(c))&&_d(r,c),u=(t.ownerDocument||t).createElement("link"),$e(u);var y=u;return y._p=new Promise(function(b,B){y.onload=b,y.onerror=B}),Fn(u,"link",r),n.state.loading|=4,eu(u,a.precedence,t),n.instance=u;case"script":return u=Wr(a.src),(c=t.querySelector(pl(u)))?(n.instance=c,$e(c),c):(r=a,(c=Ni.get(u))&&(r=L({},a),vd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),$e(c),Fn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,eu(r,a.precedence,t));return n.instance}function eu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,y=0;y<r.length;y++){var b=r[y];if(b.dataset.precedence===n)u=b;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function _d(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function vd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var nu=null;function av(t,n,a){if(nu===null){var r=new Map,c=nu=new Map;c.set(a,r)}else c=nu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[Ze]||u[bt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var y=u.getAttribute(n)||"";y=t+y;var b=r.get(y);b?b.push(u):r.set(y,[u])}}return r}function Md(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Ix(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function sv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function rv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ov(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function lv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=ov(n),t.suspenseyImages.push(n)),t=Hx.bind(t),n.decode().then(t,t))}function Bx(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=qr(r.href),u=n.querySelector(dl(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ml.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,$e(u);return}u=n.ownerDocument||n,r=nv(r),(c=Ni.get(c))&&_d(r,c),u=u.createElement("link"),$e(u);var y=u;y._p=new Promise(function(b,B){y.onload=b,y.onerror=B}),Fn(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ml.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var iu=0;function Fx(t,n){return t.stylesheets&&t.count===0&&su(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&su(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&iu===0&&(iu=62500*ix());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&su(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>iu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function cv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)su(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ml(){this.count--,cv(this)}function Hx(){this.imgCount--,cv(this)}var au=null;function su(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,au=new Map,n.forEach(Gx,t),au=null,ml.call(t))}function Gx(t,n){if(!(n.state.loading&4)){var a=au.get(t);if(a)var r=a.get(null);else{a=new Map,au.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var y=c[u];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),r=y)}r&&a.set(null,r)}c=n.instance,y=c.getAttribute("data-precedence"),u=a.get(y)||r,u===r&&a.set(null,c),a.set(y,c),this.count++,r=ml.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var jr={$$typeof:lt,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function Vx(t,n,a,r,c,u,y,b,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Do(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Do(0),this.hiddenUpdates=Do(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function uv(t,n,a,r,c,u,y,b,B,K,st,dt){return t=new Vx(t,n,a,y,B,K,st,dt,b),n=1,u===!0&&(n|=24),u=ei(3,null,null,n),t.current=u,u.stateNode=t,n=Of(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Bf(u),t}function fv(t){return t?(t=yr,t):yr}function hv(t,n,a,r,c,u){c=fv(c),r.context===null?r.context=c:r.pendingContext=c,r=ts(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=es(t,r,n),a!==null&&(si(a,t,n),qo(a,t,n))}function dv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function yd(t,n){dv(t,n),(t=t.alternate)&&dv(t,n)}function pv(t){if(t.tag===13||t.tag===31){var n=Os(t,67108864);n!==null&&si(n,t,67108864),yd(t,67108864)}}function mv(t){if(t.tag===13||t.tag===31){var n=Mi();n=ot(n);var a=Os(t,n);a!==null&&si(a,t,n),yd(t,n)}}var Zr=!0;function kx(t,n,a,r){var c=Rt.T;Rt.T=null;var u=Ft.p;try{Ft.p=2,Sd(t,n,a,r)}finally{Ft.p=u,Rt.T=c}}function Xx(t,n,a,r){var c=Rt.T;Rt.T=null;var u=Ft.p;try{Ft.p=8,Sd(t,n,a,r)}finally{Ft.p=u,Rt.T=c}}function Sd(t,n,a,r){if(Zr){var c=xd(r);if(c===null)nd(t,n,r,ru,a),_v(t,r);else if(qx(c,t,n,a,r))r.stopPropagation();else if(_v(t,r),n&4&&-1<Yx.indexOf(t)){for(;c!==null;){var u=nn(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var y=Qi(u.pendingLanes);if(y!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;y;){var B=1<<31-kn(y);b.entanglements[1]|=B,y&=~B}la(u),(ze&6)===0&&(Yc=Y()+500,ll(0))}}break;case 31:case 13:b=Os(u,2),b!==null&&si(b,u,2),jc(),yd(u,2)}if(u=xd(r),u===null&&nd(t,n,r,ru,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else nd(t,n,r,null,a)}}function xd(t){return t=of(t),Ed(t)}var ru=null;function Ed(t){if(ru=null,t=jt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ru=t,null}function gv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case ft:return 2;case Mt:return 8;case Pt:case It:return 32;case ce:return 268435456;default:return 32}default:return 32}}var Td=!1,ds=null,ps=null,ms=null,gl=new Map,_l=new Map,gs=[],Yx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function _v(t,n){switch(t){case"focusin":case"focusout":ds=null;break;case"dragenter":case"dragleave":ps=null;break;case"mouseover":case"mouseout":ms=null;break;case"pointerover":case"pointerout":gl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":_l.delete(n.pointerId)}}function vl(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=nn(n),n!==null&&pv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function qx(t,n,a,r,c){switch(n){case"focusin":return ds=vl(ds,t,n,a,r,c),!0;case"dragenter":return ps=vl(ps,t,n,a,r,c),!0;case"mouseover":return ms=vl(ms,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return gl.set(u,vl(gl.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,_l.set(u,vl(_l.get(u)||null,t,n,a,r,c)),!0}return!1}function vv(t){var n=jt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,xt(t.priority,function(){mv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,xt(t.priority,function(){mv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ou(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=xd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);rf=r,a.target.dispatchEvent(r),rf=null}else return n=nn(a),n!==null&&pv(n),t.blockedOn=a,!1;n.shift()}return!0}function Mv(t,n,a){ou(t)&&a.delete(n)}function Wx(){Td=!1,ds!==null&&ou(ds)&&(ds=null),ps!==null&&ou(ps)&&(ps=null),ms!==null&&ou(ms)&&(ms=null),gl.forEach(Mv),_l.forEach(Mv)}function lu(t,n){t.blockedOn===n&&(t.blockedOn=null,Td||(Td=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Wx)))}var cu=null;function yv(t){cu!==t&&(cu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){cu===t&&(cu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Ed(r||a)===null)continue;break}var u=nn(a);u!==null&&(t.splice(n,3),n-=3,sh(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Kr(t){function n(B){return lu(B,t)}ds!==null&&lu(ds,t),ps!==null&&lu(ps,t),ms!==null&&lu(ms,t),gl.forEach(n),_l.forEach(n);for(var a=0;a<gs.length;a++){var r=gs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<gs.length&&(a=gs[0],a.blockedOn===null);)vv(a),a.blockedOn===null&&gs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],y=c[Ut]||null;if(typeof u=="function")y||yv(a);else if(y){var b=null;if(u&&u.hasAttribute("formAction")){if(c=u,y=u[Ut]||null)b=y.formAction;else if(Ed(c)!==null)continue}else b=y.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),yv(a)}}}function Sv(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(y){return c=y})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function bd(t){this._internalRoot=t}uu.prototype.render=bd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Mi();hv(a,r,t,n,null,null)},uu.prototype.unmount=bd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;hv(t.current,2,null,t,null,null),jc(),n[$t]=null}};function uu(t){this._internalRoot=t}uu.prototype.unstable_scheduleHydration=function(t){if(t){var n=J();t={blockedOn:null,target:t,priority:n};for(var a=0;a<gs.length&&n!==0&&n<gs[a].priority;a++);gs.splice(a,0,t),a===0&&vv(t)}};var xv=e.version;if(xv!=="19.3.1")throw Error(s(527,xv,"19.3.1"));Ft.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var jx={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fu.isDisabled&&fu.supportsFiber)try{De=fu.inject(jx),Je=fu}catch{}}return yl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=fg,u=hg,y=dg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=uv(t,1,!1,null,null,a,r,null,c,u,y,Sv),t[$t]=n.current,ed(t),new bd(n)},yl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=fg,y=hg,b=dg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=uv(t,1,!0,n,a??null,r,c,B,u,y,b,Sv),n.context=fv(null),a=n.current,r=Mi(),r=ot(r),c=ts(r),c.callback=null,es(a,c,r),a=r,n.current.lanes=a,Us(n,a),la(n),t[$t]=n.current,ed(t),new uu(n)},yl.version="19.3.1",yl}var Nv;function rE(){if(Nv)return Cd.exports;Nv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Cd.exports=sE(),Cd.exports}var oE=rE();const tn={dedication:"Dibuat khusus untuk Nina",introSubtitle:"Karena kamu suka semua bunga",introCta:"Buka Buket",bouquetHint:"Geser untuk putar · Zoom untuk lihat detail teks · Klik buket untuk kejutan",heartMessage:{eyebrow:"Dibuat khusus untuk Nina",headline:"Katanya suka semua bunga, jadi semua ini buat kamu.",body:"Terima kasih ya sudah mau nemenin aku nonton film kesukaanku. Semuanya jadi terasa lengkap, nonton film favorit bersama orang favoritku juga."},audio:{mp3Path:"/fornina-5/audio/capital-letters.mp3",startTime:114,endTime:null,fadeInSeconds:2.2,volume:.72},mosaicTokens:{paper:"nina[]paper[]",ribbon:"for_nina[]ribbon[]",lily:"lily[]bloom[]",rose:"rose[]nina[]",sunflower:"sunflower[]",tulip:"tulip[]bloom[]",daisy:"daisy[]",lavender:"lavender[]",hydrangea:"hydrangea[]",foliage:"leaf[]stem[]",butterfly:"morpho[]"}},Se={PAPER:1,RIBBON:2,LILY:3,ROSE:4,SUNFLOWER:5,TULIP:6,DAISY:7,LAVENDER:8,HYDRANGEA:9,FOLIAGE:10,BUTTERFLY:11};class lE{constructor(e){Bt(this,"audioEl",null);Bt(this,"audioCtx",null);Bt(this,"masterGain",null);Bt(this,"ambientTimer",null);Bt(this,"fadeTimer",null);Bt(this,"isMuted",!1);Bt(this,"isStarted",!1);Bt(this,"sourceMode","idle");Bt(this,"onStateChange");this.onStateChange=e}emitState(){var e;(e=this.onStateChange)==null||e.call(this,{playing:this.isStarted&&!this.isMuted,muted:this.isMuted,mode:this.sourceMode})}start(){if(this.isStarted)return;this.isStarted=!0,this.isMuted=!1;const{mp3Path:e,startTime:i,endTime:s,fadeInSeconds:l,volume:f}=tn.audio,h=new Audio(e);h.loop=s===null,h.volume=0,h.preload="auto";const d=()=>{Number.isFinite(h.duration)&&i<h.duration&&(h.currentTime=i)};h.readyState>=1&&d(),h.addEventListener("loadedmetadata",d,{once:!0}),this.audioEl=h,this.sourceMode="mp3",this.fadeMp3Volume(0,f,l);const p=h.play();p?p.then(()=>{d(),this.emitState()}).catch(()=>{this.audioEl=null,this.sourceMode="idle",this.startAmbientFallback(f)}):this.emitState()}fadeMp3Volume(e,i,s){if(!this.audioEl)return;this.fadeTimer!==null&&window.clearInterval(this.fadeTimer);const l=Math.max(1,Math.floor(s*25));let f=0;this.audioEl.volume=e,this.fadeTimer=window.setInterval(()=>{if(!this.audioEl)return;f+=1;const h=Math.min(1,f/l);this.audioEl.volume=this.isMuted?0:e+(i-e)*h,h>=1&&this.fadeTimer!==null&&(window.clearInterval(this.fadeTimer),this.fadeTimer=null)},40)}startAmbientFallback(e){try{const i=window.AudioContext||window.webkitAudioContext;if(!i)return;const s=new i,l=s.createGain();l.gain.setValueAtTime(1e-4,s.currentTime),l.gain.exponentialRampToValueAtTime(Math.max(.05,e*.24),s.currentTime+2.4),l.connect(s.destination),this.audioCtx=s,this.masterGain=l,this.sourceMode="ambient";const f=[[207.65,261.63,311.13,392,523.25],[174.61,207.65,261.63,311.13,392],[138.59,207.65,261.63,349.23,415.3],[155.56,233.08,311.13,392,466.16]];let h=0;const d=()=>{if(!this.audioCtx||!this.masterGain||this.audioCtx.state==="closed")return;const p=this.audioCtx.currentTime,g=f[h%f.length];h+=1,g.forEach((_,m)=>{if(!this.audioCtx||!this.masterGain)return;const v=this.audioCtx.createOscillator(),S=this.audioCtx.createBiquadFilter(),E=this.audioCtx.createGain();v.type=m===0?"sine":"triangle",v.frequency.setValueAtTime(_,p+m*.14),S.type="lowpass",S.frequency.setValueAtTime(1150,p),S.frequency.exponentialRampToValueAtTime(420,p+4.2);const T=p+m*.14;E.gain.setValueAtTime(1e-4,T),E.gain.linearRampToValueAtTime(m===0?.22:.13,T+.55),E.gain.exponentialRampToValueAtTime(1e-4,T+4.6),v.connect(S),S.connect(E),E.connect(this.masterGain),v.start(T),v.stop(T+4.8)})};d(),this.ambientTimer=window.setInterval(d,4200),this.emitState()}catch{this.sourceMode="idle",this.emitState()}}toggleMute(){if(!this.isStarted){this.start();return}if(this.isMuted=!this.isMuted,this.audioEl&&(this.isMuted?this.audioEl.pause():(this.audioEl.volume=tn.audio.volume,this.audioEl.play().catch(()=>{}))),this.audioCtx&&this.masterGain){const e=this.audioCtx.currentTime,i=this.isMuted?1e-4:Math.max(.05,tn.audio.volume*.24);this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(i,e,.15)}this.emitState()}dispose(){this.fadeTimer!==null&&window.clearInterval(this.fadeTimer),this.ambientTimer!==null&&window.clearInterval(this.ambientTimer),this.audioEl&&(this.audioEl.pause(),this.audioEl.src="",this.audioEl=null),this.audioCtx&&this.audioCtx.state!=="closed"&&this.audioCtx.close().catch(()=>{})}}function cE({phase:o,audioPlaying:e,noteVisible:i,paused:s,onBloomToHeart:l,onSelectBouquet:f,onSelectGarden:h,onSelectHeart:d,onTogglePause:p,onToggleAudio:g,onToggleNote:_}){const m=o==="intro";return ue.jsxs(ue.Fragment,{children:[ue.jsxs("header",{className:"hud-top",children:[!m&&ue.jsx("span",{className:"hud-dedication",children:tn.dedication}),ue.jsxs("div",{className:"hud-top-actions",children:[o==="heart"&&ue.jsx("button",{type:"button",className:"hud-icon-btn",onClick:_,"aria-pressed":i,"aria-label":i?"Sembunyikan pesan":"Tampilkan pesan",children:i?"Tutup Pesan":"Baca Pesan"}),!m&&ue.jsx("button",{type:"button",className:"hud-icon-btn",onClick:g,"aria-pressed":e,"aria-label":e?"Matikan musik":"Putar musik",children:e?"Musik: Nyala":"Musik: Mati"}),ue.jsx("button",{type:"button",className:"hud-icon-btn",onClick:p,"aria-pressed":s,"aria-label":s?"Lanjutkan gerakan":"Jeda semua gerakan",children:s?"Lanjut Gerak":"Jeda Gerak"})]})]}),!m&&ue.jsxs("nav",{className:"hud-bottom","aria-label":"Kontrol tampilan bunga",children:[o==="bouquet"&&ue.jsxs("div",{className:"hud-bouquet-bar",children:[ue.jsx("p",{className:"hud-hint",children:tn.bouquetHint}),ue.jsx("button",{type:"button",className:"hud-primary-btn",onClick:l,children:"Mekarkan Semua Bunga"})]}),(o==="garden"||o==="heart")&&ue.jsxs("div",{className:"hud-mode-switcher",role:"group","aria-label":"Pilih formasi bunga",children:[ue.jsx("button",{type:"button",className:"hud-mode-btn",onClick:f,children:"Kembali ke Buket"}),ue.jsx("button",{type:"button",className:`hud-mode-btn ${o==="garden"?"is-active":""}`,"aria-pressed":o==="garden",onClick:h,children:"Taman"}),ue.jsx("button",{type:"button",className:`hud-mode-btn ${o==="heart"?"is-active":""}`,"aria-pressed":o==="heart",onClick:d,children:"Love"})]})]})]})}function uE({visible:o,onStart:e}){return o?ue.jsx("section",{className:"intro-overlay","aria-label":"Pembuka hadiah untuk Nina",children:ue.jsxs("div",{className:"intro-content",children:[ue.jsx("p",{className:"intro-dedication",children:tn.dedication}),ue.jsx("h2",{className:"intro-title",children:tn.introSubtitle}),ue.jsx("button",{type:"button",className:"intro-cta",onClick:e,children:tn.introCta})]})}):null}function fE({visible:o,onClose:e}){return fn.useEffect(()=>{if(!o)return;const i=s=>{s.key==="Escape"&&e()};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[o,e]),o?ue.jsxs("aside",{className:"love-note",role:"region","aria-label":"Pesan untuk Nina",children:[ue.jsxs("div",{className:"love-note-header",children:[ue.jsx("p",{className:"love-note-eyebrow",children:tn.heartMessage.eyebrow}),ue.jsx("button",{type:"button",className:"love-note-close",onClick:e,"aria-label":"Sembunyikan pesan",children:ue.jsx("span",{"aria-hidden":"true",children:"×"})})]}),ue.jsx("h2",{className:"love-note-headline",children:tn.heartMessage.headline}),ue.jsx("p",{className:"love-note-body",children:tn.heartMessage.body})]}):null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rm="176",go={ROTATE:0,DOLLY:1,PAN:2},ho={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hE=0,Lv=1,dE=2,FM=1,pE=2,za=3,Va=0,ui=1,ua=2,As=0,_o=1,dp=2,Ov=3,Pv=4,mE=5,sr=100,gE=101,_E=102,vE=103,ME=104,yE=200,SE=201,xE=202,EE=203,pp=204,mp=205,TE=206,bE=207,AE=208,RE=209,CE=210,wE=211,DE=212,UE=213,NE=214,gp=0,_p=1,vp=2,yo=3,Mp=4,yp=5,Sp=6,xp=7,HM=0,LE=1,OE=2,Rs=0,PE=1,zE=2,IE=3,BE=4,FE=5,HE=6,GE=7,GM=300,So=301,xo=302,Ep=303,Tp=304,Zu=306,bp=1e3,or=1001,Ap=1002,Vn=1003,VE=1004,hu=1005,oi=1006,Nd=1007,lr=1008,Zi=1009,VM=1010,kM=1011,Nl=1012,om=1013,cr=1014,Ba=1015,Bl=1016,lm=1017,cm=1018,Ll=1020,XM=35902,YM=1021,qM=1022,zi=1023,Ol=1026,Pl=1027,WM=1028,um=1029,jM=1030,fm=1031,hm=1033,Bu=33776,Fu=33777,Hu=33778,Gu=33779,Rp=35840,Cp=35841,wp=35842,Dp=35843,Up=36196,Np=37492,Lp=37496,Op=37808,Pp=37809,zp=37810,Ip=37811,Bp=37812,Fp=37813,Hp=37814,Gp=37815,Vp=37816,kp=37817,Xp=37818,Yp=37819,qp=37820,Wp=37821,Vu=36492,jp=36494,Zp=36495,ZM=36283,Kp=36284,Qp=36285,Jp=36286,kE=3200,XE=3201,YE=0,qE=1,bs="",Oi="srgb",Eo="srgb-linear",Yu="linear",Xe="srgb",Qr=7680,zv=519,WE=512,jE=513,ZE=514,KM=515,KE=516,QE=517,JE=518,$E=519,Iv=35044,qu="300 es",Fa=2e3,Wu=2001;class ur{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bv=1234567;const Dl=Math.PI/180,zl=180/Math.PI;function bo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(qn[o&255]+qn[o>>8&255]+qn[o>>16&255]+qn[o>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[i&63|128]+qn[i>>8&255]+"-"+qn[i>>16&255]+qn[i>>24&255]+qn[s&255]+qn[s>>8&255]+qn[s>>16&255]+qn[s>>24&255]).toLowerCase()}function xe(o,e,i){return Math.max(e,Math.min(i,o))}function dm(o,e){return(o%e+e)%e}function t1(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function e1(o,e,i){return o!==e?(i-o)/(e-o):0}function Ul(o,e,i){return(1-i)*o+i*e}function n1(o,e,i,s){return Ul(o,e,1-Math.exp(-i*s))}function i1(o,e=1){return e-Math.abs(dm(o,e*2)-e)}function a1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function s1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function r1(o,e){return o+Math.floor(Math.random()*(e-o+1))}function o1(o,e){return o+Math.random()*(e-o)}function l1(o){return o*(.5-Math.random())}function c1(o){o!==void 0&&(Bv=o);let e=Bv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function u1(o){return o*Dl}function f1(o){return o*zl}function h1(o){return(o&o-1)===0&&o!==0}function d1(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function p1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function m1(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),g=f((e+s)/2),_=h((e+s)/2),m=f((e-s)/2),v=h((e-s)/2),S=f((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*_,p*m,p*v,d*g);break;case"YZY":o.set(p*v,d*_,p*m,d*g);break;case"ZXZ":o.set(p*m,p*v,d*_,d*g);break;case"XZX":o.set(d*_,p*E,p*S,d*g);break;case"YXY":o.set(p*S,d*_,p*E,d*g);break;case"ZYZ":o.set(p*E,p*S,d*_,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function fo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function $n(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const $p={DEG2RAD:Dl,RAD2DEG:zl,generateUUID:bo,clamp:xe,euclideanModulo:dm,mapLinear:t1,inverseLerp:e1,lerp:Ul,damp:n1,pingpong:i1,smoothstep:a1,smootherstep:s1,randInt:r1,randFloat:o1,randFloatSpread:l1,seededRandom:c1,degToRad:u1,radToDeg:f1,isPowerOfTwo:h1,ceilPowerOfTwo:d1,floorPowerOfTwo:p1,setQuaternionFromProperEuler:m1,normalize:$n,denormalize:fo};class pe{constructor(e=0,i=0){pe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(xe(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(xe(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(e,i,s,l,f,h,d,p,g){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,g)}set(e,i,s,l,f,h,d,p,g){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=f,_[5]=p,_[6]=s,_[7]=h,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],g=s[1],_=s[4],m=s[7],v=s[2],S=s[5],E=s[8],T=l[0],x=l[3],M=l[6],O=l[1],P=l[4],w=l[7],F=l[2],N=l[5],L=l[8];return f[0]=h*T+d*O+p*F,f[3]=h*x+d*P+p*N,f[6]=h*M+d*w+p*L,f[1]=g*T+_*O+m*F,f[4]=g*x+_*P+m*N,f[7]=g*M+_*w+m*L,f[2]=v*T+S*O+E*F,f[5]=v*x+S*P+E*N,f[8]=v*M+S*w+E*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8];return i*h*_-i*d*g-s*f*_+s*d*p+l*f*g-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8],m=_*h-d*g,v=d*p-_*f,S=g*f-h*p,E=i*m+s*v+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=m*T,e[1]=(l*g-_*s)*T,e[2]=(d*s-l*h)*T,e[3]=v*T,e[4]=(_*i-l*p)*T,e[5]=(l*f-d*i)*T,e[6]=S*T,e[7]=(s*p-g*i)*T,e[8]=(h*i-s*f)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(s*p,s*g,-s*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Ld.makeScale(e,i)),this}rotate(e){return this.premultiply(Ld.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ld.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ld=new me;function QM(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function ju(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function g1(){const o=ju("canvas");return o.style.display="block",o}const Fv={};function ku(o){o in Fv||(Fv[o]=!0,console.warn(o))}function _1(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function v1(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function M1(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Hv=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gv=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y1(){const o={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Xe&&(l.r=Ga(l.r),l.g=Ga(l.g),l.b=Ga(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Xe&&(l.r=vo(l.r),l.g=vo(l.g),l.b=vo(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===bs?Yu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Eo]:{primaries:e,whitePoint:s,transfer:Yu,toXYZ:Hv,fromXYZ:Gv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:e,whitePoint:s,transfer:Xe,toXYZ:Hv,fromXYZ:Gv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),o}const Pe=y1();function Ga(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function vo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Jr;class S1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Jr===void 0&&(Jr=ju("canvas")),Jr.width=e.width,Jr.height=e.height;const l=Jr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Jr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=ju("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Ga(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ga(i[s]/255)*255):i[s]=Ga(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let x1=0;class pm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=bo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Od(l[h].image)):f.push(Od(l[h]))}else f=Od(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Od(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?S1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let E1=0;class jn extends ur{constructor(e=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,s=or,l=or,f=oi,h=lr,d=zi,p=Zi,g=jn.DEFAULT_ANISOTROPY,_=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=bo(),this.name="",this.source=new pm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==GM)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bp:e.x=e.x-Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case Ap:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bp:e.y=e.y-Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case Ap:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=GM;jn.DEFAULT_ANISOTROPY=1;class hn{constructor(e=0,i=0,s=0,l=1){hn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,g=p[0],_=p[4],m=p[8],v=p[1],S=p[5],E=p[9],T=p[2],x=p[6],M=p[10];if(Math.abs(_-v)<.01&&Math.abs(m-T)<.01&&Math.abs(E-x)<.01){if(Math.abs(_+v)<.1&&Math.abs(m+T)<.1&&Math.abs(E+x)<.1&&Math.abs(g+S+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(g+1)/2,w=(S+1)/2,F=(M+1)/2,N=(_+v)/4,L=(m+T)/4,I=(E+x)/4;return P>w&&P>F?P<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(P),l=N/s,f=L/s):w>F?w<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(w),s=N/l,f=I/l):F<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(F),s=L/f,l=I/f),this.set(s,l,f,i),this}let O=Math.sqrt((x-E)*(x-E)+(m-T)*(m-T)+(v-_)*(v-_));return Math.abs(O)<.001&&(O=1),this.x=(x-E)/O,this.y=(m-T)/O,this.z=(v-_)/O,this.w=Math.acos((g+S+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this.z=xe(this.z,e.z,i.z),this.w=xe(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this.z=xe(this.z,e,i),this.w=xe(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(xe(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class T1 extends ur{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth?s.depth:1,this.scissor=new hn(0,0,e,i),this.scissorTest=!1,this.viewport=new hn(0,0,e,i);const l={width:e,height:i,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const f=new jn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new pm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cs extends T1{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class JM extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class b1 extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],g=s[l+1],_=s[l+2],m=s[l+3];const v=f[h+0],S=f[h+1],E=f[h+2],T=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m;return}if(d===1){e[i+0]=v,e[i+1]=S,e[i+2]=E,e[i+3]=T;return}if(m!==T||p!==v||g!==S||_!==E){let x=1-d;const M=p*v+g*S+_*E+m*T,O=M>=0?1:-1,P=1-M*M;if(P>Number.EPSILON){const F=Math.sqrt(P),N=Math.atan2(F,M*O);x=Math.sin(x*N)/F,d=Math.sin(d*N)/F}const w=d*O;if(p=p*x+v*w,g=g*x+S*w,_=_*x+E*w,m=m*x+T*w,x===1-d){const F=1/Math.sqrt(p*p+g*g+_*_+m*m);p*=F,g*=F,_*=F,m*=F}}e[i]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],g=s[l+2],_=s[l+3],m=f[h],v=f[h+1],S=f[h+2],E=f[h+3];return e[i]=d*E+_*m+p*S-g*v,e[i+1]=p*E+_*v+g*m-d*S,e[i+2]=g*E+_*S+d*v-p*m,e[i+3]=_*E-d*m-p*v-g*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(s/2),_=d(l/2),m=d(f/2),v=p(s/2),S=p(l/2),E=p(f/2);switch(h){case"XYZ":this._x=v*_*m+g*S*E,this._y=g*S*m-v*_*E,this._z=g*_*E+v*S*m,this._w=g*_*m-v*S*E;break;case"YXZ":this._x=v*_*m+g*S*E,this._y=g*S*m-v*_*E,this._z=g*_*E-v*S*m,this._w=g*_*m+v*S*E;break;case"ZXY":this._x=v*_*m-g*S*E,this._y=g*S*m+v*_*E,this._z=g*_*E+v*S*m,this._w=g*_*m-v*S*E;break;case"ZYX":this._x=v*_*m-g*S*E,this._y=g*S*m+v*_*E,this._z=g*_*E-v*S*m,this._w=g*_*m+v*S*E;break;case"YZX":this._x=v*_*m+g*S*E,this._y=g*S*m+v*_*E,this._z=g*_*E-v*S*m,this._w=g*_*m-v*S*E;break;case"XZY":this._x=v*_*m-g*S*E,this._y=g*S*m-v*_*E,this._z=g*_*E+v*S*m,this._w=g*_*m+v*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],_=i[6],m=i[10],v=s+d+m;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(_-p)*S,this._y=(f-g)*S,this._z=(h-l)*S}else if(s>d&&s>m){const S=2*Math.sqrt(1+s-d-m);this._w=(_-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(f+g)/S}else if(d>m){const S=2*Math.sqrt(1+d-s-m);this._w=(f-g)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+_)/S}else{const S=2*Math.sqrt(1+m-s-d);this._w=(h-l)/S,this._x=(f+g)/S,this._y=(p+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xe(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,_=i._w;return this._x=s*_+h*d+l*g-f*p,this._y=l*_+h*p+f*d-s*g,this._z=f*_+h*g+s*p-l*d,this._w=h*_-s*d-l*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),_=Math.atan2(g,d),m=Math.sin((1-i)*_)/g,v=Math.sin(i*_)/g;return this._w=h*m+this._w*v,this._x=s*m+this._x*v,this._y=l*m+this._y*v,this._z=f*m+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,i=0,s=0){X.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Vv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Vv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*s),_=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*g+h*m-d*_,this.y=s+p*_+d*g-f*m,this.z=l+p*m+f*_-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this.z=xe(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this.z=xe(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(xe(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(xe(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pd=new X,Vv=new Ii;class Fl{constructor(e=new X(1/0,1/0,1/0),i=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Xi):Xi.fromBufferAttribute(f,h),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),du.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),du.copy(s.boundingBox)),du.applyMatrix4(e.matrixWorld),this.union(du)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),pu.subVectors(this.max,Sl),$r.subVectors(e.a,Sl),to.subVectors(e.b,Sl),eo.subVectors(e.c,Sl),vs.subVectors(to,$r),Ms.subVectors(eo,to),Js.subVectors($r,eo);let i=[0,-vs.z,vs.y,0,-Ms.z,Ms.y,0,-Js.z,Js.y,vs.z,0,-vs.x,Ms.z,0,-Ms.x,Js.z,0,-Js.x,-vs.y,vs.x,0,-Ms.y,Ms.x,0,-Js.y,Js.x,0];return!zd(i,$r,to,eo,pu)||(i=[1,0,0,0,1,0,0,0,1],!zd(i,$r,to,eo,pu))?!1:(mu.crossVectors(vs,Ms),i=[mu.x,mu.y,mu.z],zd(i,$r,to,eo,pu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ua),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ua=[new X,new X,new X,new X,new X,new X,new X,new X],Xi=new X,du=new Fl,$r=new X,to=new X,eo=new X,vs=new X,Ms=new X,Js=new X,Sl=new X,pu=new X,mu=new X,$s=new X;function zd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){$s.fromArray(o,f);const d=l.x*Math.abs($s.x)+l.y*Math.abs($s.y)+l.z*Math.abs($s.z),p=e.dot($s),g=i.dot($s),_=s.dot($s);if(Math.max(-Math.max(p,g,_),Math.min(p,g,_))>d)return!1}return!0}const A1=new Fl,xl=new X,Id=new X;class Ku{constructor(e=new X,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):A1.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xl.subVectors(e,this.center);const i=xl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(xl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xl.copy(e.center).add(Id)),this.expandByPoint(xl.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Na=new X,Bd=new X,gu=new X,ys=new X,Fd=new X,_u=new X,Hd=new X;class Qu{constructor(e=new X,i=new X(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Na)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Na.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Bd.copy(e).add(i).multiplyScalar(.5),gu.copy(i).sub(e).normalize(),ys.copy(this.origin).sub(Bd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(gu),d=ys.dot(this.direction),p=-ys.dot(gu),g=ys.lengthSq(),_=Math.abs(1-h*h);let m,v,S,E;if(_>0)if(m=h*p-d,v=h*d-p,E=f*_,m>=0)if(v>=-E)if(v<=E){const T=1/_;m*=T,v*=T,S=m*(m+h*v+2*d)+v*(h*m+v+2*p)+g}else v=f,m=Math.max(0,-(h*v+d)),S=-m*m+v*(v+2*p)+g;else v=-f,m=Math.max(0,-(h*v+d)),S=-m*m+v*(v+2*p)+g;else v<=-E?(m=Math.max(0,-(-h*f+d)),v=m>0?-f:Math.min(Math.max(-f,-p),f),S=-m*m+v*(v+2*p)+g):v<=E?(m=0,v=Math.min(Math.max(-f,-p),f),S=v*(v+2*p)+g):(m=Math.max(0,-(h*f+d)),v=m>0?f:Math.min(Math.max(-f,-p),f),S=-m*m+v*(v+2*p)+g);else v=h>0?-f:f,m=Math.max(0,-(h*v+d)),S=-m*m+v*(v+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Bd).addScaledVector(gu,v),S}intersectSphere(e,i){Na.subVectors(e.center,this.origin);const s=Na.dot(this.direction),l=Na.dot(Na)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const g=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,v=this.origin;return g>=0?(s=(e.min.x-v.x)*g,l=(e.max.x-v.x)*g):(s=(e.max.x-v.x)*g,l=(e.min.x-v.x)*g),_>=0?(f=(e.min.y-v.y)*_,h=(e.max.y-v.y)*_):(f=(e.max.y-v.y)*_,h=(e.min.y-v.y)*_),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-v.z)*m,p=(e.max.z-v.z)*m):(d=(e.max.z-v.z)*m,p=(e.min.z-v.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Na)!==null}intersectTriangle(e,i,s,l,f){Fd.subVectors(i,e),_u.subVectors(s,e),Hd.crossVectors(Fd,_u);let h=this.direction.dot(Hd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ys.subVectors(this.origin,e);const p=d*this.direction.dot(_u.crossVectors(ys,_u));if(p<0)return null;const g=d*this.direction.dot(Fd.cross(ys));if(g<0||p+g>h)return null;const _=-d*ys.dot(Hd);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cn{constructor(e,i,s,l,f,h,d,p,g,_,m,v,S,E,T,x){cn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,g,_,m,v,S,E,T,x)}set(e,i,s,l,f,h,d,p,g,_,m,v,S,E,T,x){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=f,M[5]=h,M[9]=d,M[13]=p,M[2]=g,M[6]=_,M[10]=m,M[14]=v,M[3]=S,M[7]=E,M[11]=T,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/no.setFromMatrixColumn(e,0).length(),f=1/no.setFromMatrixColumn(e,1).length(),h=1/no.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),g=Math.sin(l),_=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const v=h*_,S=h*m,E=d*_,T=d*m;i[0]=p*_,i[4]=-p*m,i[8]=g,i[1]=S+E*g,i[5]=v-T*g,i[9]=-d*p,i[2]=T-v*g,i[6]=E+S*g,i[10]=h*p}else if(e.order==="YXZ"){const v=p*_,S=p*m,E=g*_,T=g*m;i[0]=v+T*d,i[4]=E*d-S,i[8]=h*g,i[1]=h*m,i[5]=h*_,i[9]=-d,i[2]=S*d-E,i[6]=T+v*d,i[10]=h*p}else if(e.order==="ZXY"){const v=p*_,S=p*m,E=g*_,T=g*m;i[0]=v-T*d,i[4]=-h*m,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*_,i[9]=T-v*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const v=h*_,S=h*m,E=d*_,T=d*m;i[0]=p*_,i[4]=E*g-S,i[8]=v*g+T,i[1]=p*m,i[5]=T*g+v,i[9]=S*g-E,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const v=h*p,S=h*g,E=d*p,T=d*g;i[0]=p*_,i[4]=T-v*m,i[8]=E*m+S,i[1]=m,i[5]=h*_,i[9]=-d*_,i[2]=-g*_,i[6]=S*m+E,i[10]=v-T*m}else if(e.order==="XZY"){const v=h*p,S=h*g,E=d*p,T=d*g;i[0]=p*_,i[4]=-m,i[8]=g*_,i[1]=v*m+T,i[5]=h*_,i[9]=S*m-E,i[2]=E*m-S,i[6]=d*_,i[10]=T*m+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R1,e,C1)}lookAt(e,i,s){const l=this.elements;return Si.subVectors(e,i),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Ss.crossVectors(s,Si),Ss.lengthSq()===0&&(Math.abs(s.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Ss.crossVectors(s,Si)),Ss.normalize(),vu.crossVectors(Si,Ss),l[0]=Ss.x,l[4]=vu.x,l[8]=Si.x,l[1]=Ss.y,l[5]=vu.y,l[9]=Si.y,l[2]=Ss.z,l[6]=vu.z,l[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],g=s[12],_=s[1],m=s[5],v=s[9],S=s[13],E=s[2],T=s[6],x=s[10],M=s[14],O=s[3],P=s[7],w=s[11],F=s[15],N=l[0],L=l[4],I=l[8],C=l[12],A=l[1],H=l[5],tt=l[9],$=l[13],rt=l[2],lt=l[6],G=l[10],et=l[14],q=l[3],mt=l[7],vt=l[11],Et=l[15];return f[0]=h*N+d*A+p*rt+g*q,f[4]=h*L+d*H+p*lt+g*mt,f[8]=h*I+d*tt+p*G+g*vt,f[12]=h*C+d*$+p*et+g*Et,f[1]=_*N+m*A+v*rt+S*q,f[5]=_*L+m*H+v*lt+S*mt,f[9]=_*I+m*tt+v*G+S*vt,f[13]=_*C+m*$+v*et+S*Et,f[2]=E*N+T*A+x*rt+M*q,f[6]=E*L+T*H+x*lt+M*mt,f[10]=E*I+T*tt+x*G+M*vt,f[14]=E*C+T*$+x*et+M*Et,f[3]=O*N+P*A+w*rt+F*q,f[7]=O*L+P*H+w*lt+F*mt,f[11]=O*I+P*tt+w*G+F*vt,f[15]=O*C+P*$+w*et+F*Et,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],_=e[2],m=e[6],v=e[10],S=e[14],E=e[3],T=e[7],x=e[11],M=e[15];return E*(+f*p*m-l*g*m-f*d*v+s*g*v+l*d*S-s*p*S)+T*(+i*p*S-i*g*v+f*h*v-l*h*S+l*g*_-f*p*_)+x*(+i*g*m-i*d*S-f*h*m+s*h*S+f*d*_-s*g*_)+M*(-l*d*_-i*p*m+i*d*v+l*h*m-s*h*v+s*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8],m=e[9],v=e[10],S=e[11],E=e[12],T=e[13],x=e[14],M=e[15],O=m*x*g-T*v*g+T*p*S-d*x*S-m*p*M+d*v*M,P=E*v*g-_*x*g-E*p*S+h*x*S+_*p*M-h*v*M,w=_*T*g-E*m*g+E*d*S-h*T*S-_*d*M+h*m*M,F=E*m*p-_*T*p-E*d*v+h*T*v+_*d*x-h*m*x,N=i*O+s*P+l*w+f*F;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/N;return e[0]=O*L,e[1]=(T*v*f-m*x*f-T*l*S+s*x*S+m*l*M-s*v*M)*L,e[2]=(d*x*f-T*p*f+T*l*g-s*x*g-d*l*M+s*p*M)*L,e[3]=(m*p*f-d*v*f-m*l*g+s*v*g+d*l*S-s*p*S)*L,e[4]=P*L,e[5]=(_*x*f-E*v*f+E*l*S-i*x*S-_*l*M+i*v*M)*L,e[6]=(E*p*f-h*x*f-E*l*g+i*x*g+h*l*M-i*p*M)*L,e[7]=(h*v*f-_*p*f+_*l*g-i*v*g-h*l*S+i*p*S)*L,e[8]=w*L,e[9]=(E*m*f-_*T*f-E*s*S+i*T*S+_*s*M-i*m*M)*L,e[10]=(h*T*f-E*d*f+E*s*g-i*T*g-h*s*M+i*d*M)*L,e[11]=(_*d*f-h*m*f-_*s*g+i*m*g+h*s*S-i*d*S)*L,e[12]=F*L,e[13]=(_*T*l-E*m*l+E*s*v-i*T*v-_*s*x+i*m*x)*L,e[14]=(E*d*l-h*T*l-E*s*p+i*T*p+h*s*x-i*d*x)*L,e[15]=(h*m*l-_*d*l+_*s*p-i*m*p-h*s*v+i*d*v)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,g=f*h,_=f*d;return this.set(g*h+s,g*d-l*p,g*p+l*d,0,g*d+l*p,_*d+s,_*p-l*h,0,g*p-l*d,_*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,_=h+h,m=d+d,v=f*g,S=f*_,E=f*m,T=h*_,x=h*m,M=d*m,O=p*g,P=p*_,w=p*m,F=s.x,N=s.y,L=s.z;return l[0]=(1-(T+M))*F,l[1]=(S+w)*F,l[2]=(E-P)*F,l[3]=0,l[4]=(S-w)*N,l[5]=(1-(v+M))*N,l[6]=(x+O)*N,l[7]=0,l[8]=(E+P)*L,l[9]=(x-O)*L,l[10]=(1-(v+T))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=no.set(l[0],l[1],l[2]).length();const h=no.set(l[4],l[5],l[6]).length(),d=no.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Yi.copy(this);const g=1/f,_=1/h,m=1/d;return Yi.elements[0]*=g,Yi.elements[1]*=g,Yi.elements[2]*=g,Yi.elements[4]*=_,Yi.elements[5]*=_,Yi.elements[6]*=_,Yi.elements[8]*=m,Yi.elements[9]*=m,Yi.elements[10]*=m,i.setFromRotationMatrix(Yi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=Fa){const p=this.elements,g=2*f/(i-e),_=2*f/(s-l),m=(i+e)/(i-e),v=(s+l)/(s-l);let S,E;if(d===Fa)S=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===Wu)S=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=_,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Fa){const p=this.elements,g=1/(i-e),_=1/(s-l),m=1/(h-f),v=(i+e)*g,S=(s+l)*_;let E,T;if(d===Fa)E=(h+f)*m,T=-2*m;else if(d===Wu)E=f*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const no=new X,Yi=new cn,R1=new X(0,0,0),C1=new X(1,1,1),Ss=new X,vu=new X,Si=new X,kv=new cn,Xv=new Ii;class ka{constructor(e=0,i=0,s=0,l=ka.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],g=l[5],_=l[9],m=l[2],v=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(v,g),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(xe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-m,S),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(xe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(v,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return kv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Xv.setFromEuler(this),this.setFromQuaternion(Xv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ka.DEFAULT_ORDER="XYZ";class mm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let w1=0;const Yv=new X,io=new Ii,La=new cn,Mu=new X,El=new X,D1=new X,U1=new Ii,qv=new X(1,0,0),Wv=new X(0,1,0),jv=new X(0,0,1),Zv={type:"added"},N1={type:"removed"},ao={type:"childadded",child:null},Gd={type:"childremoved",child:null};class fi extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fi.DEFAULT_UP.clone();const e=new X,i=new ka,s=new Ii,l=new X(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new cn},normalMatrix:{value:new me}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=fi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return io.setFromAxisAngle(e,i),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,i){return io.setFromAxisAngle(e,i),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(qv,e)}rotateY(e){return this.rotateOnAxis(Wv,e)}rotateZ(e){return this.rotateOnAxis(jv,e)}translateOnAxis(e,i){return Yv.copy(e).applyQuaternion(this.quaternion),this.position.add(Yv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(qv,e)}translateY(e){return this.translateOnAxis(Wv,e)}translateZ(e){return this.translateOnAxis(jv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(La.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Mu.copy(e):Mu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),El.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?La.lookAt(El,Mu,this.up):La.lookAt(Mu,El,this.up),this.quaternion.setFromRotationMatrix(La),l&&(La.extractRotation(l.matrixWorld),io.setFromRotationMatrix(La),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zv),ao.child=e,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(N1),Gd.child=e,this.dispatchEvent(Gd),Gd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),La.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),La.multiply(e.parent.matrixWorld)),e.applyMatrix4(La),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zv),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,e,D1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,U1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?{min:d.boundingBox.min.toArray(),max:d.boundingBox.max.toArray()}:void 0,boundingSphere:d.boundingSphere?{radius:d.boundingSphere.radius,center:d.boundingSphere.center.toArray()}:void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,_=p.length;g<_;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),_=h(e.images),m=h(e.shapes),v=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),_.length>0&&(s.images=_),m.length>0&&(s.shapes=m),v.length>0&&(s.skeletons=v),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const g in d){const _=d[g];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}fi.DEFAULT_UP=new X(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qi=new X,Oa=new X,Vd=new X,Pa=new X,so=new X,ro=new X,Kv=new X,kd=new X,Xd=new X,Yd=new X,qd=new hn,Wd=new hn,jd=new hn;class ji{constructor(e=new X,i=new X,s=new X){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),qi.subVectors(e,i),l.cross(qi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){qi.subVectors(l,i),Oa.subVectors(s,i),Vd.subVectors(e,i);const h=qi.dot(qi),d=qi.dot(Oa),p=qi.dot(Vd),g=Oa.dot(Oa),_=Oa.dot(Vd),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const v=1/m,S=(g*p-d*_)*v,E=(h*_-d*p)*v;return f.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Pa)===null?!1:Pa.x>=0&&Pa.y>=0&&Pa.x+Pa.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,Pa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Pa.x),p.addScaledVector(h,Pa.y),p.addScaledVector(d,Pa.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return qd.setScalar(0),Wd.setScalar(0),jd.setScalar(0),qd.fromBufferAttribute(e,i),Wd.fromBufferAttribute(e,s),jd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(qd,f.x),h.addScaledVector(Wd,f.y),h.addScaledVector(jd,f.z),h}static isFrontFacing(e,i,s,l){return qi.subVectors(s,i),Oa.subVectors(e,i),qi.cross(Oa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),Oa.subVectors(this.a,this.b),qi.cross(Oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ji.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return ji.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;so.subVectors(l,s),ro.subVectors(f,s),kd.subVectors(e,s);const p=so.dot(kd),g=ro.dot(kd);if(p<=0&&g<=0)return i.copy(s);Xd.subVectors(e,l);const _=so.dot(Xd),m=ro.dot(Xd);if(_>=0&&m<=_)return i.copy(l);const v=p*m-_*g;if(v<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(s).addScaledVector(so,h);Yd.subVectors(e,f);const S=so.dot(Yd),E=ro.dot(Yd);if(E>=0&&S<=E)return i.copy(f);const T=S*g-p*E;if(T<=0&&g>=0&&E<=0)return d=g/(g-E),i.copy(s).addScaledVector(ro,d);const x=_*E-S*m;if(x<=0&&m-_>=0&&S-E>=0)return Kv.subVectors(f,l),d=(m-_)/(m-_+(S-E)),i.copy(l).addScaledVector(Kv,d);const M=1/(x+T+v);return h=T*M,d=v*M,i.copy(s).addScaledVector(so,h).addScaledVector(ro,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $M={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},yu={h:0,s:0,l:0};function Zd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ge{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Pe.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Pe.workingColorSpace){if(e=dm(e,1),i=xe(i,0,1),s=xe(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=Zd(h,f,e+1/3),this.g=Zd(h,f,e),this.b=Zd(h,f,e-1/3)}return Pe.toWorkingColorSpace(this,l),this}setStyle(e,i=Oi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Oi){const s=$M[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ga(e.r),this.g=Ga(e.g),this.b=Ga(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oi){return Pe.fromWorkingColorSpace(Wn.copy(this),e),Math.round(xe(Wn.r*255,0,255))*65536+Math.round(xe(Wn.g*255,0,255))*256+Math.round(xe(Wn.b*255,0,255))}getHexString(e=Oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.fromWorkingColorSpace(Wn.copy(this),i);const s=Wn.r,l=Wn.g,f=Wn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,g;const _=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=_<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=_,e}getRGB(e,i=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(Wn.copy(this),i),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Oi){Pe.fromWorkingColorSpace(Wn.copy(this),e);const i=Wn.r,s=Wn.g,l=Wn.b;return e!==Oi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+i,xs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(xs),e.getHSL(yu);const s=Ul(xs.h,yu.h,i),l=Ul(xs.s,yu.s,i),f=Ul(xs.l,yu.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new Ge;Ge.NAMES=$M;let L1=0;class Hl extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=_o,this.side=Va,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pp,this.blendDst=mp,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(s.blending=this.blending),this.side!==Va&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==pp&&(s.blendSrc=this.blendSrc),this.blendDst!==mp&&(s.blendDst=this.blendDst),this.blendEquation!==sr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Qr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Qr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ty extends Hl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ka,this.combine=HM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vn=new X,Su=new pe;let O1=0;class li{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Iv,this.updateRanges=[],this.gpuType=Ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Su.fromBufferAttribute(this,i),Su.applyMatrix3(e),this.setXY(i,Su.x,Su.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=fo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=$n(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=fo(i,this.array)),i}setX(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=fo(i,this.array)),i}setY(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=fo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=fo(i,this.array)),i}setW(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array),f=$n(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iv&&(e.usage=this.usage),e}}class ey extends li{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ny extends li{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class fa extends li{constructor(e,i,s){super(new Float32Array(e),i,s)}}let P1=0;const Li=new cn,Kd=new fi,oo=new X,xi=new Fl,Tl=new Fl,Un=new X;class ha extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(QM(e)?ny:ey)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new me().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,i,s){return Li.makeTranslation(e,i,s),this.applyMatrix4(Li),this}scale(e,i,s){return Li.makeScale(e,i,s),this.applyMatrix4(Li),this}lookAt(e){return Kd.lookAt(e),Kd.updateMatrix(),this.applyMatrix4(Kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new fa(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];xi.setFromBufferAttribute(f),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ku);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const s=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];Tl.setFromBufferAttribute(d),this.morphTargetsRelative?(Un.addVectors(xi.min,Tl.min),xi.expandByPoint(Un),Un.addVectors(xi.max,Tl.max),xi.expandByPoint(Un)):(xi.expandByPoint(Tl.min),xi.expandByPoint(Tl.max))}xi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Un.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Un));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,_=d.count;g<_;g++)Un.fromBufferAttribute(d,g),p&&(oo.fromBufferAttribute(e,g),Un.add(oo)),l=Math.max(l,s.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new li(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let I=0;I<s.count;I++)d[I]=new X,p[I]=new X;const g=new X,_=new X,m=new X,v=new pe,S=new pe,E=new pe,T=new X,x=new X;function M(I,C,A){g.fromBufferAttribute(s,I),_.fromBufferAttribute(s,C),m.fromBufferAttribute(s,A),v.fromBufferAttribute(f,I),S.fromBufferAttribute(f,C),E.fromBufferAttribute(f,A),_.sub(g),m.sub(g),S.sub(v),E.sub(v);const H=1/(S.x*E.y-E.x*S.y);isFinite(H)&&(T.copy(_).multiplyScalar(E.y).addScaledVector(m,-S.y).multiplyScalar(H),x.copy(m).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(H),d[I].add(T),d[C].add(T),d[A].add(T),p[I].add(x),p[C].add(x),p[A].add(x))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let I=0,C=O.length;I<C;++I){const A=O[I],H=A.start,tt=A.count;for(let $=H,rt=H+tt;$<rt;$+=3)M(e.getX($+0),e.getX($+1),e.getX($+2))}const P=new X,w=new X,F=new X,N=new X;function L(I){F.fromBufferAttribute(l,I),N.copy(F);const C=d[I];P.copy(C),P.sub(F.multiplyScalar(F.dot(C))).normalize(),w.crossVectors(N,C);const H=w.dot(p[I])<0?-1:1;h.setXYZW(I,P.x,P.y,P.z,H)}for(let I=0,C=O.length;I<C;++I){const A=O[I],H=A.start,tt=A.count;for(let $=H,rt=H+tt;$<rt;$+=3)L(e.getX($+0)),L(e.getX($+1)),L(e.getX($+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new li(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,S=s.count;v<S;v++)s.setXYZ(v,0,0,0);const l=new X,f=new X,h=new X,d=new X,p=new X,g=new X,_=new X,m=new X;if(e)for(let v=0,S=e.count;v<S;v+=3){const E=e.getX(v+0),T=e.getX(v+1),x=e.getX(v+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),h.fromBufferAttribute(i,x),_.subVectors(h,f),m.subVectors(l,f),_.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,x),d.add(_),p.add(_),g.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(x,g.x,g.y,g.z)}else for(let v=0,S=i.count;v<S;v+=3)l.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),h.fromBufferAttribute(i,v+2),_.subVectors(h,f),m.subVectors(l,f),_.cross(m),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Un.fromBufferAttribute(e,i),Un.normalize(),e.setXYZ(i,Un.x,Un.y,Un.z)}toNonIndexed(){function e(d,p){const g=d.array,_=d.itemSize,m=d.normalized,v=new g.constructor(p.length*_);let S=0,E=0;for(let T=0,x=p.length;T<x;T++){d.isInterleavedBufferAttribute?S=p[T]*d.data.stride+d.offset:S=p[T]*_;for(let M=0;M<_;M++)v[E++]=g[S++]}return new li(v,_,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ha,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,s);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let _=0,m=g.length;_<m;_++){const v=g[_],S=e(v,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],_=[];for(let m=0,v=g.length;m<v;m++){const S=g[m];_.push(S.toJSON(e.data))}_.length>0&&(l[p]=_,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const _=l[g];this.setAttribute(g,_.clone(i))}const f=e.morphAttributes;for(const g in f){const _=[],m=f[g];for(let v=0,S=m.length;v<S;v++)_.push(m[v].clone(i));this.morphAttributes[g]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,_=h.length;g<_;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qv=new cn,tr=new Qu,xu=new Ku,Jv=new X,Eu=new X,Tu=new X,bu=new X,Qd=new X,Au=new X,$v=new X,Ru=new X;class Gn extends fi{constructor(e=new ha,i=new ty){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){Au.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const _=d[p],m=f[p];_!==0&&(Qd.fromBufferAttribute(m,e),h?Au.addScaledVector(Qd,_):Au.addScaledVector(Qd.sub(i),_))}i.add(Au)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),xu.copy(s.boundingSphere),xu.applyMatrix4(f),tr.copy(e.ray).recast(e.near),!(xu.containsPoint(tr.origin)===!1&&(tr.intersectSphere(xu,Jv)===null||tr.origin.distanceToSquared(Jv)>(e.far-e.near)**2))&&(Qv.copy(f).invert(),tr.copy(e.ray).applyMatrix4(Qv),!(s.boundingBox!==null&&tr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,tr)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,_=f.attributes.uv1,m=f.attributes.normal,v=f.groups,S=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=v.length;E<T;E++){const x=v[E],M=h[x.materialIndex],O=Math.max(x.start,S.start),P=Math.min(d.count,Math.min(x.start+x.count,S.start+S.count));for(let w=O,F=P;w<F;w+=3){const N=d.getX(w),L=d.getX(w+1),I=d.getX(w+2);l=Cu(this,M,e,s,g,_,m,N,L,I),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let x=E,M=T;x<M;x+=3){const O=d.getX(x),P=d.getX(x+1),w=d.getX(x+2);l=Cu(this,h,e,s,g,_,m,O,P,w),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=v.length;E<T;E++){const x=v[E],M=h[x.materialIndex],O=Math.max(x.start,S.start),P=Math.min(p.count,Math.min(x.start+x.count,S.start+S.count));for(let w=O,F=P;w<F;w+=3){const N=w,L=w+1,I=w+2;l=Cu(this,M,e,s,g,_,m,N,L,I),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(p.count,S.start+S.count);for(let x=E,M=T;x<M;x+=3){const O=x,P=x+1,w=x+2;l=Cu(this,h,e,s,g,_,m,O,P,w),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function z1(o,e,i,s,l,f,h,d){let p;if(e.side===ui?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===Va,d),p===null)return null;Ru.copy(d),Ru.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Ru);return g<i.near||g>i.far?null:{distance:g,point:Ru.clone(),object:o}}function Cu(o,e,i,s,l,f,h,d,p,g){o.getVertexPosition(d,Eu),o.getVertexPosition(p,Tu),o.getVertexPosition(g,bu);const _=z1(o,e,i,s,Eu,Tu,bu,$v);if(_){const m=new X;ji.getBarycoord($v,Eu,Tu,bu,m),l&&(_.uv=ji.getInterpolatedAttribute(l,d,p,g,m,new pe)),f&&(_.uv1=ji.getInterpolatedAttribute(f,d,p,g,m,new pe)),h&&(_.normal=ji.getInterpolatedAttribute(h,d,p,g,m,new X),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:p,c:g,normal:new X,materialIndex:0};ji.getNormal(Eu,Tu,bu,v.normal),_.face=v,_.barycoord=m}return _}class Gl extends ha{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],_=[],m=[];let v=0,S=0;E("z","y","x",-1,-1,s,i,e,h,f,0),E("z","y","x",1,-1,s,i,-e,h,f,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new fa(g,3)),this.setAttribute("normal",new fa(_,3)),this.setAttribute("uv",new fa(m,2));function E(T,x,M,O,P,w,F,N,L,I,C){const A=w/L,H=F/I,tt=w/2,$=F/2,rt=N/2,lt=L+1,G=I+1;let et=0,q=0;const mt=new X;for(let vt=0;vt<G;vt++){const Et=vt*H-$;for(let Wt=0;Wt<lt;Wt++){const te=Wt*A-tt;mt[T]=te*O,mt[x]=Et*P,mt[M]=rt,g.push(mt.x,mt.y,mt.z),mt[T]=0,mt[x]=0,mt[M]=N>0?1:-1,_.push(mt.x,mt.y,mt.z),m.push(Wt/L),m.push(1-vt/I),et+=1}}for(let vt=0;vt<I;vt++)for(let Et=0;Et<L;Et++){const Wt=v+Et+lt*vt,te=v+Et+lt*(vt+1),U=v+(Et+1)+lt*(vt+1),j=v+(Et+1)+lt*vt;p.push(Wt,te,j),p.push(te,U,j),q+=6}d.addGroup(S,q,C),S+=q,v+=et}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function To(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function ti(o){const e={};for(let i=0;i<o.length;i++){const s=To(o[i]);for(const l in s)e[l]=s[l]}return e}function I1(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function iy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const B1={clone:To,merge:ti};var F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends Hl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=H1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=I1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class ay extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=Fa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Es=new X,tM=new pe,eM=new pe;class Pi extends ay{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=zl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,i){return this.getViewBounds(e,tM,eM),i.subVectors(eM,tM)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Dl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/g,l*=h.width/p,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const lo=-90,co=1;class G1 extends fi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Pi(lo,co,e,i);l.layers=this.layers,this.add(l);const f=new Pi(lo,co,e,i);f.layers=this.layers,this.add(f);const h=new Pi(lo,co,e,i);h.layers=this.layers,this.add(h);const d=new Pi(lo,co,e,i);d.layers=this.layers,this.add(d);const p=new Pi(lo,co,e,i);p.layers=this.layers,this.add(p);const g=new Pi(lo,co,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===Fa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Wu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,_]=this.children,m=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(m,v,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class sy extends jn{constructor(e=[],i=So,s,l,f,h,d,p,g,_){super(e,i,s,l,f,h,d,p,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class V1 extends Cs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new sy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:oi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Gl(5,5,5),f=new Ki({name:"CubemapFromEquirect",uniforms:To(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ui,blending:As});f.uniforms.tEquirect.value=i;const h=new Gn(l,f),d=i.minFilter;return i.minFilter===lr&&(i.minFilter=oi),new G1(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}class Ha extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k1={type:"move"};class Jd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ha,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ha,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ha,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const T of e.hand.values()){const x=i.getJointPose(T,s),M=this._getHandJoint(g,T);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const _=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],v=_.position.distanceTo(m.position),S=.02,E=.005;g.inputState.pinching&&v>S+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&v<=S-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(k1)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ha;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class tm extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ka,this.environmentIntensity=1,this.environmentRotation=new ka,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class X1 extends jn{constructor(e=null,i=1,s=1,l,f,h,d,p,g=Vn,_=Vn,m,v){super(null,h,d,p,g,_,l,f,m,v),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $d=new X,Y1=new X,q1=new me;class Ts{constructor(e=new X(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=$d.subVectors(s,i).cross(Y1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta($d),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||q1.getNormalMatrix(e),l=this.coplanarPoint($d).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const er=new Ku,wu=new X;class ry{constructor(e=new Ts,i=new Ts,s=new Ts,l=new Ts,f=new Ts,h=new Ts){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Fa){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],g=l[4],_=l[5],m=l[6],v=l[7],S=l[8],E=l[9],T=l[10],x=l[11],M=l[12],O=l[13],P=l[14],w=l[15];if(s[0].setComponents(p-f,v-g,x-S,w-M).normalize(),s[1].setComponents(p+f,v+g,x+S,w+M).normalize(),s[2].setComponents(p+h,v+_,x+E,w+O).normalize(),s[3].setComponents(p-h,v-_,x-E,w-O).normalize(),s[4].setComponents(p-d,v-m,x-T,w-P).normalize(),i===Fa)s[5].setComponents(p+d,v+m,x+T,w+P).normalize();else if(i===Wu)s[5].setComponents(d,m,T,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),er.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(wu.x=l.normal.x>0?e.max.x:e.min.x,wu.y=l.normal.y>0?e.max.y:e.min.y,wu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(wu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class W1 extends Hl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nM=new cn,em=new Qu,Du=new Ku,Uu=new X;class j1 extends fi{constructor(e=new ha,i=new W1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Du.copy(s.boundingSphere),Du.applyMatrix4(l),Du.radius+=f,e.ray.intersectsSphere(Du)===!1)return;nM.copy(l).invert(),em.copy(e.ray).applyMatrix4(nM);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=s.index,m=s.attributes.position;if(g!==null){const v=Math.max(0,h.start),S=Math.min(g.count,h.start+h.count);for(let E=v,T=S;E<T;E++){const x=g.getX(E);Uu.fromBufferAttribute(m,x),iM(Uu,x,p,l,e,i,this)}}else{const v=Math.max(0,h.start),S=Math.min(m.count,h.start+h.count);for(let E=v,T=S;E<T;E++)Uu.fromBufferAttribute(m,E),iM(Uu,E,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function iM(o,e,i,s,l,f,h){const d=em.distanceSqToPoint(o);if(d<i){const p=new X;em.closestPointToPoint(o,p),p.applyMatrix4(s);const g=l.ray.origin.distanceTo(p);if(g<l.near||g>l.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class Z1 extends jn{constructor(e,i,s,l,f,h,d,p,g){super(e,i,s,l,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oy extends jn{constructor(e,i,s=cr,l,f,h,d=Vn,p=Vn,g,_=Ol){if(_!==Ol&&_!==Pl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,f,h,d,p,_,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Vl extends ha{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),g=d+1,_=p+1,m=e/d,v=i/p,S=[],E=[],T=[],x=[];for(let M=0;M<_;M++){const O=M*v-h;for(let P=0;P<g;P++){const w=P*m-f;E.push(w,-O,0),T.push(0,0,1),x.push(P/d),x.push(1-M/p)}}for(let M=0;M<p;M++)for(let O=0;O<d;O++){const P=O+g*M,w=O+g*(M+1),F=O+1+g*(M+1),N=O+1+g*M;S.push(P,w,N),S.push(w,F,N)}this.setIndex(S),this.setAttribute("position",new fa(E,3)),this.setAttribute("normal",new fa(T,3)),this.setAttribute("uv",new fa(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.width,e.height,e.widthSegments,e.heightSegments)}}class K1 extends Hl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Q1 extends Hl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ly extends ay{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class J1 extends Pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class $1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=aM(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=aM();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function aM(){return performance.now()}const sM=new cn;class tT{constructor(e,i,s=0,l=1/0){this.ray=new Qu(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new mm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return sM.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sM),this}intersectObject(e,i=!0,s=[]){return nm(e,this,s,i),s.sort(rM),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)nm(e[l],this,s,i);return s.sort(rM),s}}function rM(o,e){return o.distance-e.distance}function nm(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)nm(f[h],e,i,!0)}}class oM{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(xe(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class eT extends ur{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function lM(o,e,i,s){const l=nT(s);switch(i){case YM:return o*e;case WM:return o*e/l.components*l.byteLength;case um:return o*e/l.components*l.byteLength;case jM:return o*e*2/l.components*l.byteLength;case fm:return o*e*2/l.components*l.byteLength;case qM:return o*e*3/l.components*l.byteLength;case zi:return o*e*4/l.components*l.byteLength;case hm:return o*e*4/l.components*l.byteLength;case Bu:case Fu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Hu:case Gu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Cp:case Dp:return Math.max(o,16)*Math.max(e,8)/4;case Rp:case wp:return Math.max(o,8)*Math.max(e,8)/2;case Up:case Np:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Lp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case zp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ip:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Bp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Fp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Hp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Gp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Vp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case kp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Xp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Yp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case qp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Wp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Vu:case jp:case Zp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case ZM:case Kp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Qp:case Jp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function nT(o){switch(o){case Zi:case VM:return{byteLength:1,components:1};case Nl:case kM:case Bl:return{byteLength:2,components:1};case lm:case cm:return{byteLength:2,components:4};case cr:case om:case Ba:return{byteLength:4,components:1};case XM:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cy(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function iT(o){const e=new WeakMap;function i(d,p){const g=d.array,_=d.usage,m=g.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,g,_),d.onUploadCallback();let S;if(g instanceof Float32Array)S=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)S=o.SHORT;else if(g instanceof Uint32Array)S=o.UNSIGNED_INT;else if(g instanceof Int32Array)S=o.INT;else if(g instanceof Int8Array)S=o.BYTE;else if(g instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:S,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,g){const _=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,_);else{m.sort((S,E)=>S.start-E.start);let v=0;for(let S=1;S<m.length;S++){const E=m[v],T=m[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++v,m[v]=T)}m.length=v+1;for(let S=0,E=m.length;S<E;S++){const T=m[S];o.bufferSubData(g,T.start*_.BYTES_PER_ELEMENT,_,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,p),g.version=d.version}}return{get:l,remove:f,update:h}}var aT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,dT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_T=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ET=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,TT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,AT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,RT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,CT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,DT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OT="gl_FragColor = linearToOutputTexel( gl_FragColor );",PT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,IT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,BT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,FT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,GT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,YT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,KT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,QT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$T=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,nb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ib=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ob=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,db=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ab=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Db=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ib=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Vb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,nA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_A=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,TA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,CA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,NA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,LA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,OA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,PA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:aT,alphahash_pars_fragment:sT,alphamap_fragment:rT,alphamap_pars_fragment:oT,alphatest_fragment:lT,alphatest_pars_fragment:cT,aomap_fragment:uT,aomap_pars_fragment:fT,batching_pars_vertex:hT,batching_vertex:dT,begin_vertex:pT,beginnormal_vertex:mT,bsdfs:gT,iridescence_fragment:_T,bumpmap_pars_fragment:vT,clipping_planes_fragment:MT,clipping_planes_pars_fragment:yT,clipping_planes_pars_vertex:ST,clipping_planes_vertex:xT,color_fragment:ET,color_pars_fragment:TT,color_pars_vertex:bT,color_vertex:AT,common:RT,cube_uv_reflection_fragment:CT,defaultnormal_vertex:wT,displacementmap_pars_vertex:DT,displacementmap_vertex:UT,emissivemap_fragment:NT,emissivemap_pars_fragment:LT,colorspace_fragment:OT,colorspace_pars_fragment:PT,envmap_fragment:zT,envmap_common_pars_fragment:IT,envmap_pars_fragment:BT,envmap_pars_vertex:FT,envmap_physical_pars_fragment:KT,envmap_vertex:HT,fog_vertex:GT,fog_pars_vertex:VT,fog_fragment:kT,fog_pars_fragment:XT,gradientmap_pars_fragment:YT,lightmap_pars_fragment:qT,lights_lambert_fragment:WT,lights_lambert_pars_fragment:jT,lights_pars_begin:ZT,lights_toon_fragment:QT,lights_toon_pars_fragment:JT,lights_phong_fragment:$T,lights_phong_pars_fragment:tb,lights_physical_fragment:eb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:ab,lights_fragment_end:sb,logdepthbuf_fragment:rb,logdepthbuf_pars_fragment:ob,logdepthbuf_pars_vertex:lb,logdepthbuf_vertex:cb,map_fragment:ub,map_pars_fragment:fb,map_particle_fragment:hb,map_particle_pars_fragment:db,metalnessmap_fragment:pb,metalnessmap_pars_fragment:mb,morphinstance_vertex:gb,morphcolor_vertex:_b,morphnormal_vertex:vb,morphtarget_pars_vertex:Mb,morphtarget_vertex:yb,normal_fragment_begin:Sb,normal_fragment_maps:xb,normal_pars_fragment:Eb,normal_pars_vertex:Tb,normal_vertex:bb,normalmap_pars_fragment:Ab,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Cb,clearcoat_pars_fragment:wb,iridescence_pars_fragment:Db,opaque_fragment:Ub,packing:Nb,premultiplied_alpha_fragment:Lb,project_vertex:Ob,dithering_fragment:Pb,dithering_pars_fragment:zb,roughnessmap_fragment:Ib,roughnessmap_pars_fragment:Bb,shadowmap_pars_fragment:Fb,shadowmap_pars_vertex:Hb,shadowmap_vertex:Gb,shadowmask_pars_fragment:Vb,skinbase_vertex:kb,skinning_pars_vertex:Xb,skinning_vertex:Yb,skinnormal_vertex:qb,specularmap_fragment:Wb,specularmap_pars_fragment:jb,tonemapping_fragment:Zb,tonemapping_pars_fragment:Kb,transmission_fragment:Qb,transmission_pars_fragment:Jb,uv_pars_fragment:$b,uv_pars_vertex:tA,uv_vertex:eA,worldpos_vertex:nA,background_vert:iA,background_frag:aA,backgroundCube_vert:sA,backgroundCube_frag:rA,cube_vert:oA,cube_frag:lA,depth_vert:cA,depth_frag:uA,distanceRGBA_vert:fA,distanceRGBA_frag:hA,equirect_vert:dA,equirect_frag:pA,linedashed_vert:mA,linedashed_frag:gA,meshbasic_vert:_A,meshbasic_frag:vA,meshlambert_vert:MA,meshlambert_frag:yA,meshmatcap_vert:SA,meshmatcap_frag:xA,meshnormal_vert:EA,meshnormal_frag:TA,meshphong_vert:bA,meshphong_frag:AA,meshphysical_vert:RA,meshphysical_frag:CA,meshtoon_vert:wA,meshtoon_frag:DA,points_vert:UA,points_frag:NA,shadow_vert:LA,shadow_frag:OA,sprite_vert:PA,sprite_frag:zA},Nt={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ca={basic:{uniforms:ti([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:ti([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:ti([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:ti([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:ti([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:ti([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:ti([Nt.points,Nt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:ti([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:ti([Nt.common,Nt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:ti([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:ti([Nt.sprite,Nt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:ti([Nt.common,Nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:ti([Nt.lights,Nt.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ca.physical={uniforms:ti([ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Nu={r:0,b:0,g:0},nr=new ka,IA=new cn;function BA(o,e,i,s,l,f,h){const d=new Ge(0);let p=f===!0?0:1,g,_,m=null,v=0,S=null;function E(P){let w=P.isScene===!0?P.background:null;return w&&w.isTexture&&(w=(P.backgroundBlurriness>0?i:e).get(w)),w}function T(P){let w=!1;const F=E(P);F===null?M(d,p):F&&F.isColor&&(M(F,1),w=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?s.buffers.color.setClear(0,0,0,1,h):N==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(P,w){const F=E(w);F&&(F.isCubeTexture||F.mapping===Zu)?(_===void 0&&(_=new Gn(new Gl(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:To(ca.backgroundCube.uniforms),vertexShader:ca.backgroundCube.vertexShader,fragmentShader:ca.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(N,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),nr.copy(w.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),_.material.uniforms.envMap.value=F,_.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(IA.makeRotationFromEuler(nr)),_.material.toneMapped=Pe.getTransfer(F.colorSpace)!==Xe,(m!==F||v!==F.version||S!==o.toneMapping)&&(_.material.needsUpdate=!0,m=F,v=F.version,S=o.toneMapping),_.layers.enableAll(),P.unshift(_,_.geometry,_.material,0,0,null)):F&&F.isTexture&&(g===void 0&&(g=new Gn(new Vl(2,2),new Ki({name:"BackgroundMaterial",uniforms:To(ca.background.uniforms),vertexShader:ca.background.vertexShader,fragmentShader:ca.background.fragmentShader,side:Va,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=F,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.toneMapped=Pe.getTransfer(F.colorSpace)!==Xe,F.matrixAutoUpdate===!0&&F.updateMatrix(),g.material.uniforms.uvTransform.value.copy(F.matrix),(m!==F||v!==F.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,m=F,v=F.version,S=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function M(P,w){P.getRGB(Nu,iy(o)),s.buffers.color.setClear(Nu.r,Nu.g,Nu.b,w,h)}function O(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,w=1){d.set(P),p=w,M(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,M(d,p)},render:T,addToRenderList:x,dispose:O}}function FA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let f=l,h=!1;function d(A,H,tt,$,rt){let lt=!1;const G=m($,tt,H);f!==G&&(f=G,g(f.object)),lt=S(A,$,tt,rt),lt&&E(A,$,tt,rt),rt!==null&&e.update(rt,o.ELEMENT_ARRAY_BUFFER),(lt||h)&&(h=!1,w(A,H,tt,$),rt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(rt).buffer))}function p(){return o.createVertexArray()}function g(A){return o.bindVertexArray(A)}function _(A){return o.deleteVertexArray(A)}function m(A,H,tt){const $=tt.wireframe===!0;let rt=s[A.id];rt===void 0&&(rt={},s[A.id]=rt);let lt=rt[H.id];lt===void 0&&(lt={},rt[H.id]=lt);let G=lt[$];return G===void 0&&(G=v(p()),lt[$]=G),G}function v(A){const H=[],tt=[],$=[];for(let rt=0;rt<i;rt++)H[rt]=0,tt[rt]=0,$[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:tt,attributeDivisors:$,object:A,attributes:{},index:null}}function S(A,H,tt,$){const rt=f.attributes,lt=H.attributes;let G=0;const et=tt.getAttributes();for(const q in et)if(et[q].location>=0){const vt=rt[q];let Et=lt[q];if(Et===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(Et=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(Et=A.instanceColor)),vt===void 0||vt.attribute!==Et||Et&&vt.data!==Et.data)return!0;G++}return f.attributesNum!==G||f.index!==$}function E(A,H,tt,$){const rt={},lt=H.attributes;let G=0;const et=tt.getAttributes();for(const q in et)if(et[q].location>=0){let vt=lt[q];vt===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor));const Et={};Et.attribute=vt,vt&&vt.data&&(Et.data=vt.data),rt[q]=Et,G++}f.attributes=rt,f.attributesNum=G,f.index=$}function T(){const A=f.newAttributes;for(let H=0,tt=A.length;H<tt;H++)A[H]=0}function x(A){M(A,0)}function M(A,H){const tt=f.newAttributes,$=f.enabledAttributes,rt=f.attributeDivisors;tt[A]=1,$[A]===0&&(o.enableVertexAttribArray(A),$[A]=1),rt[A]!==H&&(o.vertexAttribDivisor(A,H),rt[A]=H)}function O(){const A=f.newAttributes,H=f.enabledAttributes;for(let tt=0,$=H.length;tt<$;tt++)H[tt]!==A[tt]&&(o.disableVertexAttribArray(tt),H[tt]=0)}function P(A,H,tt,$,rt,lt,G){G===!0?o.vertexAttribIPointer(A,H,tt,rt,lt):o.vertexAttribPointer(A,H,tt,$,rt,lt)}function w(A,H,tt,$){T();const rt=$.attributes,lt=tt.getAttributes(),G=H.defaultAttributeValues;for(const et in lt){const q=lt[et];if(q.location>=0){let mt=rt[et];if(mt===void 0&&(et==="instanceMatrix"&&A.instanceMatrix&&(mt=A.instanceMatrix),et==="instanceColor"&&A.instanceColor&&(mt=A.instanceColor)),mt!==void 0){const vt=mt.normalized,Et=mt.itemSize,Wt=e.get(mt);if(Wt===void 0)continue;const te=Wt.buffer,U=Wt.type,j=Wt.bytesPerElement,pt=U===o.INT||U===o.UNSIGNED_INT||mt.gpuType===om;if(mt.isInterleavedBufferAttribute){const ut=mt.data,Tt=ut.stride,kt=mt.offset;if(ut.isInstancedInterleavedBuffer){for(let Dt=0;Dt<q.locationSize;Dt++)M(q.location+Dt,ut.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)x(q.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,te);for(let Dt=0;Dt<q.locationSize;Dt++)P(q.location+Dt,Et/q.locationSize,U,vt,Tt*j,(kt+Et/q.locationSize*Dt)*j,pt)}else{if(mt.isInstancedBufferAttribute){for(let ut=0;ut<q.locationSize;ut++)M(q.location+ut,mt.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ut=0;ut<q.locationSize;ut++)x(q.location+ut);o.bindBuffer(o.ARRAY_BUFFER,te);for(let ut=0;ut<q.locationSize;ut++)P(q.location+ut,Et/q.locationSize,U,vt,Et*j,Et/q.locationSize*ut*j,pt)}}else if(G!==void 0){const vt=G[et];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(q.location,vt);break;case 3:o.vertexAttrib3fv(q.location,vt);break;case 4:o.vertexAttrib4fv(q.location,vt);break;default:o.vertexAttrib1fv(q.location,vt)}}}}O()}function F(){I();for(const A in s){const H=s[A];for(const tt in H){const $=H[tt];for(const rt in $)_($[rt].object),delete $[rt];delete H[tt]}delete s[A]}}function N(A){if(s[A.id]===void 0)return;const H=s[A.id];for(const tt in H){const $=H[tt];for(const rt in $)_($[rt].object),delete $[rt];delete H[tt]}delete s[A.id]}function L(A){for(const H in s){const tt=s[H];if(tt[A.id]===void 0)continue;const $=tt[A.id];for(const rt in $)_($[rt].object),delete $[rt];delete tt[A.id]}}function I(){C(),h=!0,f!==l&&(f=l,g(f.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:I,resetDefaultState:C,dispose:F,releaseStatesOfGeometry:N,releaseStatesOfProgram:L,initAttributes:T,enableAttribute:x,disableUnusedAttributes:O}}function HA(o,e,i){let s;function l(g){s=g}function f(g,_){o.drawArrays(s,g,_),i.update(_,s,1)}function h(g,_,m){m!==0&&(o.drawArraysInstanced(s,g,_,m),i.update(_,s,m))}function d(g,_,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,_,0,m);let S=0;for(let E=0;E<m;E++)S+=_[E];i.update(S,s,1)}function p(g,_,m,v){if(m===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<g.length;E++)h(g[E],_[E],v[E]);else{S.multiDrawArraysInstancedWEBGL(s,g,0,_,0,v,0,m);let E=0;for(let T=0;T<m;T++)E+=_[T]*v[T];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function GA(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==zi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const I=L===Bl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Zi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ba&&!I)}function p(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const _=p(g);_!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const m=i.logarithmicDepthBuffer===!0,v=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,N=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:v,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:O,maxVaryings:P,maxFragmentUniforms:w,vertexTextures:F,maxSamples:N}}function VA(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new Ts,d=new me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,v){const S=m.length!==0||v||s!==0||l;return l=v,s=m.length,S},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,v){i=_(m,v,0)},this.setState=function(m,v,S){const E=m.clippingPlanes,T=m.clipIntersection,x=m.clipShadows,M=o.get(m);if(!l||E===null||E.length===0||f&&!x)f?_(null):g();else{const O=f?0:s,P=O*4;let w=M.clippingState||null;p.value=w,w=_(E,v,P,S);for(let F=0;F!==P;++F)w[F]=i[F];M.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=O}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(m,v,S,E){const T=m!==null?m.length:0;let x=null;if(T!==0){if(x=p.value,E!==!0||x===null){const M=S+T*4,O=v.matrixWorldInverse;d.getNormalMatrix(O),(x===null||x.length<M)&&(x=new Float32Array(M));for(let P=0,w=S;P!==T;++P,w+=4)h.copy(m[P]).applyMatrix4(O,d),h.normal.toArray(x,w),x[w+3]=h.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}function kA(o){let e=new WeakMap;function i(h,d){return d===Ep?h.mapping=So:d===Tp&&(h.mapping=xo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Ep||d===Tp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new V1(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const po=4,cM=[.125,.215,.35,.446,.526,.582],rr=20,tp=new ly,uM=new Ge;let ep=null,np=0,ip=0,ap=!1;const ar=(1+Math.sqrt(5))/2,uo=1/ar,fM=[new X(-ar,uo,0),new X(ar,uo,0),new X(-uo,0,ar),new X(uo,0,ar),new X(0,ar,-uo),new X(0,ar,uo),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],XA=new X;class hM{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:h=256,position:d=XA}=f;ep=this._renderer.getRenderTarget(),np=this._renderer.getActiveCubeFace(),ip=this._renderer.getActiveMipmapLevel(),ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ep,np,ip),this._renderer.xr.enabled=ap,e.scissorTest=!1,Lu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===So||e.mapping===xo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ep=this._renderer.getRenderTarget(),np=this._renderer.getActiveCubeFace(),ip=this._renderer.getActiveMipmapLevel(),ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Bl,format:zi,colorSpace:Eo,depthBuffer:!1},l=dM(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dM(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=YA(f)),this._blurMaterial=qA(f,e,i)}return l}_compileMaterial(e){const i=new Gn(this._lodPlanes[0],e);this._renderer.compile(i,tp)}_sceneToCubeUV(e,i,s,l,f){const p=new Pi(90,1,i,s),g=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,S=m.toneMapping;m.getClearColor(uM),m.toneMapping=Rs,m.autoClear=!1;const E=new ty({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),T=new Gn(new Gl,E);let x=!1;const M=e.background;M?M.isColor&&(E.color.copy(M),e.background=null,x=!0):(E.color.copy(uM),x=!0);for(let O=0;O<6;O++){const P=O%3;P===0?(p.up.set(0,g[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+_[O],f.y,f.z)):P===1?(p.up.set(0,0,g[O]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+_[O],f.z)):(p.up.set(0,g[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+_[O]));const w=this._cubeSize;Lu(l,P*w,O>2?w:0,w,w),m.setRenderTarget(l),x&&m.render(T,p),m.render(e,p)}T.geometry.dispose(),T.material.dispose(),m.toneMapping=S,m.autoClear=v,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===So||e.mapping===xo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=mM()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pM());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new Gn(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;Lu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,tp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=fM[(l-f-1)%fM.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,m=new Gn(this._lodPlanes[l],g),v=g.uniforms,S=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*S):2*Math.PI/(2*rr-1),T=f/E,x=isFinite(f)?1+Math.floor(_*T):rr;x>rr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${rr}`);const M=[];let O=0;for(let L=0;L<rr;++L){const I=L/T,C=Math.exp(-I*I/2);M.push(C),L===0?O+=C:L<x&&(O+=2*C)}for(let L=0;L<M.length;L++)M[L]=M[L]/O;v.envMap.value=e.texture,v.samples.value=x,v.weights.value=M,v.latitudinal.value=h==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:P}=this;v.dTheta.value=E,v.mipInt.value=P-s;const w=this._sizeLods[l],F=3*w*(l>P-po?l-P+po:0),N=4*(this._cubeSize-w);Lu(i,F,N,3*w,2*w),p.setRenderTarget(i),p.render(m,tp)}}function YA(o){const e=[],i=[],s=[];let l=o;const f=o-po+1+cM.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-po?p=cM[h-o+po-1]:h===0&&(p=0),s.push(p);const g=1/(d-2),_=-g,m=1+g,v=[_,_,m,_,m,m,_,_,m,m,_,m],S=6,E=6,T=3,x=2,M=1,O=new Float32Array(T*E*S),P=new Float32Array(x*E*S),w=new Float32Array(M*E*S);for(let N=0;N<S;N++){const L=N%3*2/3-1,I=N>2?0:-1,C=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];O.set(C,T*E*N),P.set(v,x*E*N);const A=[N,N,N,N,N,N];w.set(A,M*E*N)}const F=new ha;F.setAttribute("position",new li(O,T)),F.setAttribute("uv",new li(P,x)),F.setAttribute("faceIndex",new li(w,M)),e.push(F),l>po&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function dM(o,e,i){const s=new Cs(o,e,i);return s.texture.mapping=Zu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Lu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function qA(o,e,i){const s=new Float32Array(rr),l=new X(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:gm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function pM(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function mM(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function gm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function WA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,g=p===Ep||p===Tp,_=p===So||p===xo;if(g||_){let m=e.get(d);const v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new hM(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const S=d.image;return g&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new hM(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function jA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ku("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function ZA(o,e,i,s){const l={},f=new WeakMap;function h(m){const v=m.target;v.index!==null&&e.remove(v.index);for(const E in v.attributes)e.remove(v.attributes[E]);v.removeEventListener("dispose",h),delete l[v.id];const S=f.get(v);S&&(e.remove(S),f.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function d(m,v){return l[v.id]===!0||(v.addEventListener("dispose",h),l[v.id]=!0,i.memory.geometries++),v}function p(m){const v=m.attributes;for(const S in v)e.update(v[S],o.ARRAY_BUFFER)}function g(m){const v=[],S=m.index,E=m.attributes.position;let T=0;if(S!==null){const O=S.array;T=S.version;for(let P=0,w=O.length;P<w;P+=3){const F=O[P+0],N=O[P+1],L=O[P+2];v.push(F,N,N,L,L,F)}}else if(E!==void 0){const O=E.array;T=E.version;for(let P=0,w=O.length/3-1;P<w;P+=3){const F=P+0,N=P+1,L=P+2;v.push(F,N,N,L,L,F)}}else return;const x=new(QM(v)?ny:ey)(v,1);x.version=T;const M=f.get(m);M&&e.remove(M),f.set(m,x)}function _(m){const v=f.get(m);if(v){const S=m.index;S!==null&&v.version<S.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:_}}function KA(o,e,i){let s;function l(v){s=v}let f,h;function d(v){f=v.type,h=v.bytesPerElement}function p(v,S){o.drawElements(s,S,f,v*h),i.update(S,s,1)}function g(v,S,E){E!==0&&(o.drawElementsInstanced(s,S,f,v*h,E),i.update(S,s,E))}function _(v,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,v,0,E);let x=0;for(let M=0;M<E;M++)x+=S[M];i.update(x,s,1)}function m(v,S,E,T){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<v.length;M++)g(v[M]/h,S[M],T[M]);else{x.multiDrawElementsInstancedWEBGL(s,S,0,f,v,0,T,0,E);let M=0;for(let O=0;O<E;O++)M+=S[O]*T[O];i.update(M,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function QA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function JA(o,e,i){const s=new WeakMap,l=new hn;function f(h,d,p){const g=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=_!==void 0?_.length:0;let v=s.get(d);if(v===void 0||v.count!==m){let A=function(){I.dispose(),s.delete(d),d.removeEventListener("dispose",A)};var S=A;v!==void 0&&v.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),T===!0&&(w=2),x===!0&&(w=3);let F=d.attributes.position.count*w,N=1;F>e.maxTextureSize&&(N=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const L=new Float32Array(F*N*4*m),I=new JM(L,F,N,m);I.type=Ba,I.needsUpdate=!0;const C=w*4;for(let H=0;H<m;H++){const tt=M[H],$=O[H],rt=P[H],lt=F*N*4*H;for(let G=0;G<tt.count;G++){const et=G*C;E===!0&&(l.fromBufferAttribute(tt,G),L[lt+et+0]=l.x,L[lt+et+1]=l.y,L[lt+et+2]=l.z,L[lt+et+3]=0),T===!0&&(l.fromBufferAttribute($,G),L[lt+et+4]=l.x,L[lt+et+5]=l.y,L[lt+et+6]=l.z,L[lt+et+7]=0),x===!0&&(l.fromBufferAttribute(rt,G),L[lt+et+8]=l.x,L[lt+et+9]=l.y,L[lt+et+10]=l.z,L[lt+et+11]=rt.itemSize===4?l.w:1)}}v={count:m,texture:I,size:new pe(F,N)},s.set(d,v),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let x=0;x<g.length;x++)E+=g[x];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function $A(o,e,i,s){let l=new WeakMap;function f(p){const g=s.render.frame,_=p.geometry,m=e.get(p,_);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==g&&(v.update(),l.set(v,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const uy=new jn,gM=new oy(1,1),fy=new JM,hy=new b1,dy=new sy,_M=[],vM=[],MM=new Float32Array(16),yM=new Float32Array(9),SM=new Float32Array(4);function Ao(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=_M[l];if(f===void 0&&(f=new Float32Array(l),_M[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function En(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Tn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Ju(o,e){let i=vM[e];i===void 0&&(i=new Int32Array(e),vM[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function t2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function e2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2fv(this.addr,e),Tn(i,e)}}function n2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(En(i,e))return;o.uniform3fv(this.addr,e),Tn(i,e)}}function i2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4fv(this.addr,e),Tn(i,e)}}function a2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;SM.set(s),o.uniformMatrix2fv(this.addr,!1,SM),Tn(i,s)}}function s2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;yM.set(s),o.uniformMatrix3fv(this.addr,!1,yM),Tn(i,s)}}function r2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;MM.set(s),o.uniformMatrix4fv(this.addr,!1,MM),Tn(i,s)}}function o2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function l2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2iv(this.addr,e),Tn(i,e)}}function c2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3iv(this.addr,e),Tn(i,e)}}function u2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4iv(this.addr,e),Tn(i,e)}}function f2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function h2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2uiv(this.addr,e),Tn(i,e)}}function d2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3uiv(this.addr,e),Tn(i,e)}}function p2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4uiv(this.addr,e),Tn(i,e)}}function m2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(gM.compareFunction=KM,f=gM):f=uy,i.setTexture2D(e||f,l)}function g2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||hy,l)}function _2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||dy,l)}function v2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||fy,l)}function M2(o){switch(o){case 5126:return t2;case 35664:return e2;case 35665:return n2;case 35666:return i2;case 35674:return a2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return o2;case 35667:case 35671:return l2;case 35668:case 35672:return c2;case 35669:case 35673:return u2;case 5125:return f2;case 36294:return h2;case 36295:return d2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return v2}}function y2(o,e){o.uniform1fv(this.addr,e)}function S2(o,e){const i=Ao(e,this.size,2);o.uniform2fv(this.addr,i)}function x2(o,e){const i=Ao(e,this.size,3);o.uniform3fv(this.addr,i)}function E2(o,e){const i=Ao(e,this.size,4);o.uniform4fv(this.addr,i)}function T2(o,e){const i=Ao(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function b2(o,e){const i=Ao(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function A2(o,e){const i=Ao(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function R2(o,e){o.uniform1iv(this.addr,e)}function C2(o,e){o.uniform2iv(this.addr,e)}function w2(o,e){o.uniform3iv(this.addr,e)}function D2(o,e){o.uniform4iv(this.addr,e)}function U2(o,e){o.uniform1uiv(this.addr,e)}function N2(o,e){o.uniform2uiv(this.addr,e)}function L2(o,e){o.uniform3uiv(this.addr,e)}function O2(o,e){o.uniform4uiv(this.addr,e)}function P2(o,e,i){const s=this.cache,l=e.length,f=Ju(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||uy,f[h])}function z2(o,e,i){const s=this.cache,l=e.length,f=Ju(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||hy,f[h])}function I2(o,e,i){const s=this.cache,l=e.length,f=Ju(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||dy,f[h])}function B2(o,e,i){const s=this.cache,l=e.length,f=Ju(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||fy,f[h])}function F2(o){switch(o){case 5126:return y2;case 35664:return S2;case 35665:return x2;case 35666:return E2;case 35674:return T2;case 35675:return b2;case 35676:return A2;case 5124:case 35670:return R2;case 35667:case 35671:return C2;case 35668:case 35672:return w2;case 35669:case 35673:return D2;case 5125:return U2;case 36294:return N2;case 36295:return L2;case 36296:return O2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return B2}}class H2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=M2(i.type)}}class G2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=F2(i.type)}}class V2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const sp=/(\w+)(\])?(\[|\.)?/g;function xM(o,e){o.seq.push(e),o.map[e.id]=e}function k2(o,e,i){const s=o.name,l=s.length;for(sp.lastIndex=0;;){const f=sp.exec(s),h=sp.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){xM(i,g===void 0?new H2(d,o,e):new G2(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new V2(d),xM(i,m)),i=m}}}class Xu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);k2(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function EM(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const X2=37297;let Y2=0;function q2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const TM=new me;function W2(o){Pe._getMatrix(TM,Pe.workingColorSpace,o);const e=`mat3( ${TM.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case Yu:return[e,"LinearTransferOETF"];case Xe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function bM(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+q2(o.getShaderSource(e),h)}else return l}function j2(o,e){const i=W2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Z2(o,e){let i;switch(e){case PE:i="Linear";break;case zE:i="Reinhard";break;case IE:i="Cineon";break;case BE:i="ACESFilmic";break;case HE:i="AgX";break;case GE:i="Neutral";break;case FE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ou=new X;function K2(){Pe.getLuminanceCoefficients(Ou);const o=Ou.x.toFixed(4),e=Ou.y.toFixed(4),i=Ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function J2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function $2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Cl(o){return o!==""}function AM(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function RM(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tR=/^[ \t]*#include +<([\w\d./]+)>/gm;function im(o){return o.replace(tR,nR)}const eR=new Map;function nR(o,e){let i=ge[e];if(i===void 0){const s=eR.get(e);if(s!==void 0)i=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return im(i)}const iR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function CM(o){return o.replace(iR,aR)}function aR(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function wM(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===FM?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===pE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===za&&(e="SHADOWMAP_TYPE_VSM"),e}function rR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case So:case xo:e="ENVMAP_TYPE_CUBE";break;case Zu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case xo:e="ENVMAP_MODE_REFRACTION";break}return e}function lR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case HM:e="ENVMAP_BLENDING_MULTIPLY";break;case LE:e="ENVMAP_BLENDING_MIX";break;case OE:e="ENVMAP_BLENDING_ADD";break}return e}function cR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function uR(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=sR(i),g=rR(i),_=oR(i),m=lR(i),v=cR(i),S=Q2(i),E=J2(f),T=l.createProgram();let x,M,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Cl).join(`
`),x.length>0&&(x+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Cl).join(`
`),M.length>0&&(M+=`
`)):(x=[wM(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),M=[wM(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Rs?"#define TONE_MAPPING":"",i.toneMapping!==Rs?ge.tonemapping_pars_fragment:"",i.toneMapping!==Rs?Z2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,j2("linearToOutputTexel",i.outputColorSpace),K2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Cl).join(`
`)),h=im(h),h=AM(h,i),h=RM(h,i),d=im(d),d=AM(d,i),d=RM(d,i),h=CM(h),d=CM(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,x=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,M=["#define varying in",i.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const P=O+x+h,w=O+M+d,F=EM(l,l.VERTEX_SHADER,P),N=EM(l,l.FRAGMENT_SHADER,w);l.attachShader(T,F),l.attachShader(T,N),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function L(H){if(o.debug.checkShaderErrors){const tt=l.getProgramInfoLog(T).trim(),$=l.getShaderInfoLog(F).trim(),rt=l.getShaderInfoLog(N).trim();let lt=!0,G=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(lt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,F,N);else{const et=bM(l,F,"vertex"),q=bM(l,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+tt+`
`+et+`
`+q)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):($===""||rt==="")&&(G=!1);G&&(H.diagnostics={runnable:lt,programLog:tt,vertexShader:{log:$,prefix:x},fragmentShader:{log:rt,prefix:M}})}l.deleteShader(F),l.deleteShader(N),I=new Xu(l,T),C=$2(l,T)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(T,X2)),A},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Y2++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=F,this.fragmentShader=N,this}let fR=0;class hR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new dR(e),i.set(e,s)),s}}class dR{constructor(e){this.id=fR++,this.code=e,this.usedTimes=0}}function pR(o,e,i,s,l,f,h){const d=new mm,p=new hR,g=new Set,_=[],m=l.logarithmicDepthBuffer,v=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(C){return g.add(C),C===0?"uv":`uv${C}`}function x(C,A,H,tt,$){const rt=tt.fog,lt=$.geometry,G=C.isMeshStandardMaterial?tt.environment:null,et=(C.isMeshStandardMaterial?i:e).get(C.envMap||G),q=et&&et.mapping===Zu?et.image.height:null,mt=E[C.type];C.precision!==null&&(S=l.getMaxPrecision(C.precision),S!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",S,"instead."));const vt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Et=vt!==void 0?vt.length:0;let Wt=0;lt.morphAttributes.position!==void 0&&(Wt=1),lt.morphAttributes.normal!==void 0&&(Wt=2),lt.morphAttributes.color!==void 0&&(Wt=3);let te,U,j,pt;if(mt){const De=ca[mt];te=De.vertexShader,U=De.fragmentShader}else te=C.vertexShader,U=C.fragmentShader,p.update(C),j=p.getVertexShaderID(C),pt=p.getFragmentShaderID(C);const ut=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),kt=$.isInstancedMesh===!0,Dt=$.isBatchedMesh===!0,Rt=!!C.map,Ft=!!C.matcap,oe=!!et,k=!!C.aoMap,Mn=!!C.lightMap,le=!!C.bumpMap,Jt=!!C.normalMap,Ct=!!C.displacementMap,Ae=!!C.emissiveMap,qt=!!C.metalnessMap,z=!!C.roughnessMap,R=C.anisotropy>0,at=C.clearcoat>0,_t=C.dispersion>0,yt=C.iridescence>0,gt=C.sheen>0,Yt=C.transmission>0,Ot=R&&!!C.anisotropyMap,Zt=at&&!!C.clearcoatMap,ee=at&&!!C.clearcoatNormalMap,St=at&&!!C.clearcoatRoughnessMap,Vt=yt&&!!C.iridescenceMap,ne=yt&&!!C.iridescenceThicknessMap,ae=gt&&!!C.sheenColorMap,Gt=gt&&!!C.sheenRoughnessMap,ye=!!C.specularMap,fe=!!C.specularColorMap,Ve=!!C.specularIntensityMap,Y=Yt&&!!C.transmissionMap,zt=Yt&&!!C.thicknessMap,ft=!!C.gradientMap,Mt=!!C.alphaMap,Pt=C.alphaTest>0,It=!!C.alphaHash,ce=!!C.extensions;let en=Rs;C.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(en=o.toneMapping);const bn={shaderID:mt,shaderType:C.type,shaderName:C.name,vertexShader:te,fragmentShader:U,defines:C.defines,customVertexShaderID:j,customFragmentShaderID:pt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:S,batching:Dt,batchingColor:Dt&&$._colorsTexture!==null,instancing:kt,instancingColor:kt&&$.instanceColor!==null,instancingMorph:kt&&$.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Eo,alphaToCoverage:!!C.alphaToCoverage,map:Rt,matcap:Ft,envMap:oe,envMapMode:oe&&et.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:Mn,bumpMap:le,normalMap:Jt,displacementMap:v&&Ct,emissiveMap:Ae,normalMapObjectSpace:Jt&&C.normalMapType===qE,normalMapTangentSpace:Jt&&C.normalMapType===YE,metalnessMap:qt,roughnessMap:z,anisotropy:R,anisotropyMap:Ot,clearcoat:at,clearcoatMap:Zt,clearcoatNormalMap:ee,clearcoatRoughnessMap:St,dispersion:_t,iridescence:yt,iridescenceMap:Vt,iridescenceThicknessMap:ne,sheen:gt,sheenColorMap:ae,sheenRoughnessMap:Gt,specularMap:ye,specularColorMap:fe,specularIntensityMap:Ve,transmission:Yt,transmissionMap:Y,thicknessMap:zt,gradientMap:ft,opaque:C.transparent===!1&&C.blending===_o&&C.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Pt,alphaHash:It,combine:C.combine,mapUv:Rt&&T(C.map.channel),aoMapUv:k&&T(C.aoMap.channel),lightMapUv:Mn&&T(C.lightMap.channel),bumpMapUv:le&&T(C.bumpMap.channel),normalMapUv:Jt&&T(C.normalMap.channel),displacementMapUv:Ct&&T(C.displacementMap.channel),emissiveMapUv:Ae&&T(C.emissiveMap.channel),metalnessMapUv:qt&&T(C.metalnessMap.channel),roughnessMapUv:z&&T(C.roughnessMap.channel),anisotropyMapUv:Ot&&T(C.anisotropyMap.channel),clearcoatMapUv:Zt&&T(C.clearcoatMap.channel),clearcoatNormalMapUv:ee&&T(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&T(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&T(C.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&T(C.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&T(C.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&T(C.sheenRoughnessMap.channel),specularMapUv:ye&&T(C.specularMap.channel),specularColorMapUv:fe&&T(C.specularColorMap.channel),specularIntensityMapUv:Ve&&T(C.specularIntensityMap.channel),transmissionMapUv:Y&&T(C.transmissionMap.channel),thicknessMapUv:zt&&T(C.thicknessMap.channel),alphaMapUv:Mt&&T(C.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Jt||R),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!lt.attributes.uv&&(Rt||Mt),fog:!!rt,useFog:C.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Tt,skinning:$.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Wt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:en,decodeVideoTexture:Rt&&C.map.isVideoTexture===!0&&Pe.getTransfer(C.map.colorSpace)===Xe,decodeVideoTextureEmissive:Ae&&C.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(C.emissiveMap.colorSpace)===Xe,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===ua,flipSided:C.side===ui,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ce&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&C.extensions.multiDraw===!0||Dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return bn.vertexUv1s=g.has(1),bn.vertexUv2s=g.has(2),bn.vertexUv3s=g.has(3),g.clear(),bn}function M(C){const A=[];if(C.shaderID?A.push(C.shaderID):(A.push(C.customVertexShaderID),A.push(C.customFragmentShaderID)),C.defines!==void 0)for(const H in C.defines)A.push(H),A.push(C.defines[H]);return C.isRawShaderMaterial===!1&&(O(A,C),P(A,C),A.push(o.outputColorSpace)),A.push(C.customProgramCacheKey),A.join()}function O(C,A){C.push(A.precision),C.push(A.outputColorSpace),C.push(A.envMapMode),C.push(A.envMapCubeUVHeight),C.push(A.mapUv),C.push(A.alphaMapUv),C.push(A.lightMapUv),C.push(A.aoMapUv),C.push(A.bumpMapUv),C.push(A.normalMapUv),C.push(A.displacementMapUv),C.push(A.emissiveMapUv),C.push(A.metalnessMapUv),C.push(A.roughnessMapUv),C.push(A.anisotropyMapUv),C.push(A.clearcoatMapUv),C.push(A.clearcoatNormalMapUv),C.push(A.clearcoatRoughnessMapUv),C.push(A.iridescenceMapUv),C.push(A.iridescenceThicknessMapUv),C.push(A.sheenColorMapUv),C.push(A.sheenRoughnessMapUv),C.push(A.specularMapUv),C.push(A.specularColorMapUv),C.push(A.specularIntensityMapUv),C.push(A.transmissionMapUv),C.push(A.thicknessMapUv),C.push(A.combine),C.push(A.fogExp2),C.push(A.sizeAttenuation),C.push(A.morphTargetsCount),C.push(A.morphAttributeCount),C.push(A.numDirLights),C.push(A.numPointLights),C.push(A.numSpotLights),C.push(A.numSpotLightMaps),C.push(A.numHemiLights),C.push(A.numRectAreaLights),C.push(A.numDirLightShadows),C.push(A.numPointLightShadows),C.push(A.numSpotLightShadows),C.push(A.numSpotLightShadowsWithMaps),C.push(A.numLightProbes),C.push(A.shadowMapType),C.push(A.toneMapping),C.push(A.numClippingPlanes),C.push(A.numClipIntersection),C.push(A.depthPacking)}function P(C,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),C.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),C.push(d.mask)}function w(C){const A=E[C.type];let H;if(A){const tt=ca[A];H=B1.clone(tt.uniforms)}else H=C.uniforms;return H}function F(C,A){let H;for(let tt=0,$=_.length;tt<$;tt++){const rt=_[tt];if(rt.cacheKey===A){H=rt,++H.usedTimes;break}}return H===void 0&&(H=new uR(o,A,C,f),_.push(H)),H}function N(C){if(--C.usedTimes===0){const A=_.indexOf(C);_[A]=_[_.length-1],_.pop(),C.destroy()}}function L(C){p.remove(C)}function I(){p.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:w,acquireProgram:F,releaseProgram:N,releaseShaderCache:L,programs:_,dispose:I}}function mR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function gR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function DM(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function UM(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,v,S,E,T,x){let M=o[e];return M===void 0?(M={id:m.id,object:m,geometry:v,material:S,groupOrder:E,renderOrder:m.renderOrder,z:T,group:x},o[e]=M):(M.id=m.id,M.object=m,M.geometry=v,M.material=S,M.groupOrder=E,M.renderOrder=m.renderOrder,M.z=T,M.group=x),e++,M}function d(m,v,S,E,T,x){const M=h(m,v,S,E,T,x);S.transmission>0?s.push(M):S.transparent===!0?l.push(M):i.push(M)}function p(m,v,S,E,T,x){const M=h(m,v,S,E,T,x);S.transmission>0?s.unshift(M):S.transparent===!0?l.unshift(M):i.unshift(M)}function g(m,v){i.length>1&&i.sort(m||gR),s.length>1&&s.sort(v||DM),l.length>1&&l.sort(v||DM)}function _(){for(let m=e,v=o.length;m<v;m++){const S=o[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:_,sort:g}}function _R(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new UM,o.set(s,[h])):l>=f.length?(h=new UM,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function vR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new X,color:new Ge};break;case"SpotLight":i={position:new X,direction:new X,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new X,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new X,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":i={color:new Ge,position:new X,halfWidth:new X,halfHeight:new X};break}return o[e.id]=i,i}}}function MR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let yR=0;function SR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function xR(o){const e=new vR,i=MR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new X);const l=new X,f=new cn,h=new cn;function d(g){let _=0,m=0,v=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let S=0,E=0,T=0,x=0,M=0,O=0,P=0,w=0,F=0,N=0,L=0;g.sort(SR);for(let C=0,A=g.length;C<A;C++){const H=g[C],tt=H.color,$=H.intensity,rt=H.distance,lt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)_+=tt.r*$,m+=tt.g*$,v+=tt.b*$;else if(H.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(H.sh.coefficients[G],$);L++}else if(H.isDirectionalLight){const G=e.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const et=H.shadow,q=i.get(H);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,s.directionalShadow[S]=q,s.directionalShadowMap[S]=lt,s.directionalShadowMatrix[S]=H.shadow.matrix,O++}s.directional[S]=G,S++}else if(H.isSpotLight){const G=e.get(H);G.position.setFromMatrixPosition(H.matrixWorld),G.color.copy(tt).multiplyScalar($),G.distance=rt,G.coneCos=Math.cos(H.angle),G.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),G.decay=H.decay,s.spot[T]=G;const et=H.shadow;if(H.map&&(s.spotLightMap[F]=H.map,F++,et.updateMatrices(H),H.castShadow&&N++),s.spotLightMatrix[T]=et.matrix,H.castShadow){const q=i.get(H);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,s.spotShadow[T]=q,s.spotShadowMap[T]=lt,w++}T++}else if(H.isRectAreaLight){const G=e.get(H);G.color.copy(tt).multiplyScalar($),G.halfWidth.set(H.width*.5,0,0),G.halfHeight.set(0,H.height*.5,0),s.rectArea[x]=G,x++}else if(H.isPointLight){const G=e.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),G.distance=H.distance,G.decay=H.decay,H.castShadow){const et=H.shadow,q=i.get(H);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,s.pointShadow[E]=q,s.pointShadowMap[E]=lt,s.pointShadowMatrix[E]=H.shadow.matrix,P++}s.point[E]=G,E++}else if(H.isHemisphereLight){const G=e.get(H);G.skyColor.copy(H.color).multiplyScalar($),G.groundColor.copy(H.groundColor).multiplyScalar($),s.hemi[M]=G,M++}}x>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=m,s.ambient[2]=v;const I=s.hash;(I.directionalLength!==S||I.pointLength!==E||I.spotLength!==T||I.rectAreaLength!==x||I.hemiLength!==M||I.numDirectionalShadows!==O||I.numPointShadows!==P||I.numSpotShadows!==w||I.numSpotMaps!==F||I.numLightProbes!==L)&&(s.directional.length=S,s.spot.length=T,s.rectArea.length=x,s.point.length=E,s.hemi.length=M,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=w+F-N,s.spotLightMap.length=F,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=L,I.directionalLength=S,I.pointLength=E,I.spotLength=T,I.rectAreaLength=x,I.hemiLength=M,I.numDirectionalShadows=O,I.numPointShadows=P,I.numSpotShadows=w,I.numSpotMaps=F,I.numLightProbes=L,s.version=yR++)}function p(g,_){let m=0,v=0,S=0,E=0,T=0;const x=_.matrixWorldInverse;for(let M=0,O=g.length;M<O;M++){const P=g[M];if(P.isDirectionalLight){const w=s.directional[m];w.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(x),m++}else if(P.isSpotLight){const w=s.spot[S];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(x),S++}else if(P.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(x),h.identity(),f.copy(P.matrixWorld),f.premultiply(x),h.extractRotation(f),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),E++}else if(P.isPointLight){const w=s.point[v];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(x),v++}else if(P.isHemisphereLight){const w=s.hemi[T];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(x),T++}}}return{setup:d,setupView:p,state:s}}function NM(o){const e=new xR(o),i=[],s=[];function l(_){g.camera=_,i.length=0,s.length=0}function f(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function p(_){e.setupView(i,_)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function ER(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new NM(o),e.set(l,[d])):f>=h.length?(d=new NM(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const TR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function AR(o,e,i){let s=new ry;const l=new pe,f=new pe,h=new hn,d=new K1({depthPacking:XE}),p=new Q1,g={},_=i.maxTextureSize,m={[Va]:ui,[ui]:Va,[ua]:ua},v=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:TR,fragmentShader:bR}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const E=new ha;E.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Gn(E,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=FM;let M=this.type;this.render=function(N,L,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||N.length===0)return;const C=o.getRenderTarget(),A=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),tt=o.state;tt.setBlending(As),tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);const $=M!==za&&this.type===za,rt=M===za&&this.type!==za;for(let lt=0,G=N.length;lt<G;lt++){const et=N[lt],q=et.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const mt=q.getFrameExtents();if(l.multiply(mt),f.copy(q.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(f.x=Math.floor(_/mt.x),l.x=f.x*mt.x,q.mapSize.x=f.x),l.y>_&&(f.y=Math.floor(_/mt.y),l.y=f.y*mt.y,q.mapSize.y=f.y)),q.map===null||$===!0||rt===!0){const Et=this.type!==za?{minFilter:Vn,magFilter:Vn}:{};q.map!==null&&q.map.dispose(),q.map=new Cs(l.x,l.y,Et),q.map.texture.name=et.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const vt=q.getViewportCount();for(let Et=0;Et<vt;Et++){const Wt=q.getViewport(Et);h.set(f.x*Wt.x,f.y*Wt.y,f.x*Wt.z,f.y*Wt.w),tt.viewport(h),q.updateMatrices(et,Et),s=q.getFrustum(),w(L,I,q.camera,et,this.type)}q.isPointLightShadow!==!0&&this.type===za&&O(q,I),q.needsUpdate=!1}M=this.type,x.needsUpdate=!1,o.setRenderTarget(C,A,H)};function O(N,L){const I=e.update(T);v.defines.VSM_SAMPLES!==N.blurSamples&&(v.defines.VSM_SAMPLES=N.blurSamples,S.defines.VSM_SAMPLES=N.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Cs(l.x,l.y)),v.uniforms.shadow_pass.value=N.map.texture,v.uniforms.resolution.value=N.mapSize,v.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(L,null,I,v,T,null),S.uniforms.shadow_pass.value=N.mapPass.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(L,null,I,S,T,null)}function P(N,L,I,C){let A=null;const H=I.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(H!==void 0)A=H;else if(A=I.isPointLight===!0?p:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const tt=A.uuid,$=L.uuid;let rt=g[tt];rt===void 0&&(rt={},g[tt]=rt);let lt=rt[$];lt===void 0&&(lt=A.clone(),rt[$]=lt,L.addEventListener("dispose",F)),A=lt}if(A.visible=L.visible,A.wireframe=L.wireframe,C===za?A.side=L.shadowSide!==null?L.shadowSide:L.side:A.side=L.shadowSide!==null?L.shadowSide:m[L.side],A.alphaMap=L.alphaMap,A.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,A.map=L.map,A.clipShadows=L.clipShadows,A.clippingPlanes=L.clippingPlanes,A.clipIntersection=L.clipIntersection,A.displacementMap=L.displacementMap,A.displacementScale=L.displacementScale,A.displacementBias=L.displacementBias,A.wireframeLinewidth=L.wireframeLinewidth,A.linewidth=L.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const tt=o.properties.get(A);tt.light=I}return A}function w(N,L,I,C,A){if(N.visible===!1)return;if(N.layers.test(L.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&A===za)&&(!N.frustumCulled||s.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,N.matrixWorld);const $=e.update(N),rt=N.material;if(Array.isArray(rt)){const lt=$.groups;for(let G=0,et=lt.length;G<et;G++){const q=lt[G],mt=rt[q.materialIndex];if(mt&&mt.visible){const vt=P(N,mt,C,A);N.onBeforeShadow(o,N,L,I,$,vt,q),o.renderBufferDirect(I,null,$,vt,N,q),N.onAfterShadow(o,N,L,I,$,vt,q)}}}else if(rt.visible){const lt=P(N,rt,C,A);N.onBeforeShadow(o,N,L,I,$,lt,null),o.renderBufferDirect(I,null,$,lt,N,null),N.onAfterShadow(o,N,L,I,$,lt,null)}}const tt=N.children;for(let $=0,rt=tt.length;$<rt;$++)w(tt[$],L,I,C,A)}function F(N){N.target.removeEventListener("dispose",F);for(const I in g){const C=g[I],A=N.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}const RR={[gp]:_p,[vp]:Sp,[Mp]:xp,[yo]:yp,[_p]:gp,[Sp]:vp,[xp]:Mp,[yp]:yo};function CR(o,e){function i(){let Y=!1;const zt=new hn;let ft=null;const Mt=new hn(0,0,0,0);return{setMask:function(Pt){ft!==Pt&&!Y&&(o.colorMask(Pt,Pt,Pt,Pt),ft=Pt)},setLocked:function(Pt){Y=Pt},setClear:function(Pt,It,ce,en,bn){bn===!0&&(Pt*=en,It*=en,ce*=en),zt.set(Pt,It,ce,en),Mt.equals(zt)===!1&&(o.clearColor(Pt,It,ce,en),Mt.copy(zt))},reset:function(){Y=!1,ft=null,Mt.set(-1,0,0,0)}}}function s(){let Y=!1,zt=!1,ft=null,Mt=null,Pt=null;return{setReversed:function(It){if(zt!==It){const ce=e.get("EXT_clip_control");It?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),zt=It;const en=Pt;Pt=null,this.setClear(en)}},getReversed:function(){return zt},setTest:function(It){It?ut(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(It){ft!==It&&!Y&&(o.depthMask(It),ft=It)},setFunc:function(It){if(zt&&(It=RR[It]),Mt!==It){switch(It){case gp:o.depthFunc(o.NEVER);break;case _p:o.depthFunc(o.ALWAYS);break;case vp:o.depthFunc(o.LESS);break;case yo:o.depthFunc(o.LEQUAL);break;case Mp:o.depthFunc(o.EQUAL);break;case yp:o.depthFunc(o.GEQUAL);break;case Sp:o.depthFunc(o.GREATER);break;case xp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Mt=It}},setLocked:function(It){Y=It},setClear:function(It){Pt!==It&&(zt&&(It=1-It),o.clearDepth(It),Pt=It)},reset:function(){Y=!1,ft=null,Mt=null,Pt=null,zt=!1}}}function l(){let Y=!1,zt=null,ft=null,Mt=null,Pt=null,It=null,ce=null,en=null,bn=null;return{setTest:function(De){Y||(De?ut(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(De){zt!==De&&!Y&&(o.stencilMask(De),zt=De)},setFunc:function(De,Je,An){(ft!==De||Mt!==Je||Pt!==An)&&(o.stencilFunc(De,Je,An),ft=De,Mt=Je,Pt=An)},setOp:function(De,Je,An){(It!==De||ce!==Je||en!==An)&&(o.stencilOp(De,Je,An),It=De,ce=Je,en=An)},setLocked:function(De){Y=De},setClear:function(De){bn!==De&&(o.clearStencil(De),bn=De)},reset:function(){Y=!1,zt=null,ft=null,Mt=null,Pt=null,It=null,ce=null,en=null,bn=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,g=new WeakMap;let _={},m={},v=new WeakMap,S=[],E=null,T=!1,x=null,M=null,O=null,P=null,w=null,F=null,N=null,L=new Ge(0,0,0),I=0,C=!1,A=null,H=null,tt=null,$=null,rt=null;const lt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,et=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=et>=2);let mt=null,vt={};const Et=o.getParameter(o.SCISSOR_BOX),Wt=o.getParameter(o.VIEWPORT),te=new hn().fromArray(Et),U=new hn().fromArray(Wt);function j(Y,zt,ft,Mt){const Pt=new Uint8Array(4),It=o.createTexture();o.bindTexture(Y,It),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ce=0;ce<ft;ce++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,Mt,0,o.RGBA,o.UNSIGNED_BYTE,Pt):o.texImage2D(zt+ce,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pt);return It}const pt={};pt[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ut(o.DEPTH_TEST),h.setFunc(yo),le(!1),Jt(Lv),ut(o.CULL_FACE),k(As);function ut(Y){_[Y]!==!0&&(o.enable(Y),_[Y]=!0)}function Tt(Y){_[Y]!==!1&&(o.disable(Y),_[Y]=!1)}function kt(Y,zt){return m[Y]!==zt?(o.bindFramebuffer(Y,zt),m[Y]=zt,Y===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=zt),Y===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Dt(Y,zt){let ft=S,Mt=!1;if(Y){ft=v.get(zt),ft===void 0&&(ft=[],v.set(zt,ft));const Pt=Y.textures;if(ft.length!==Pt.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let It=0,ce=Pt.length;It<ce;It++)ft[It]=o.COLOR_ATTACHMENT0+It;ft.length=Pt.length,Mt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,Mt=!0);Mt&&o.drawBuffers(ft)}function Rt(Y){return E!==Y?(o.useProgram(Y),E=Y,!0):!1}const Ft={[sr]:o.FUNC_ADD,[gE]:o.FUNC_SUBTRACT,[_E]:o.FUNC_REVERSE_SUBTRACT};Ft[vE]=o.MIN,Ft[ME]=o.MAX;const oe={[yE]:o.ZERO,[SE]:o.ONE,[xE]:o.SRC_COLOR,[pp]:o.SRC_ALPHA,[CE]:o.SRC_ALPHA_SATURATE,[AE]:o.DST_COLOR,[TE]:o.DST_ALPHA,[EE]:o.ONE_MINUS_SRC_COLOR,[mp]:o.ONE_MINUS_SRC_ALPHA,[RE]:o.ONE_MINUS_DST_COLOR,[bE]:o.ONE_MINUS_DST_ALPHA,[wE]:o.CONSTANT_COLOR,[DE]:o.ONE_MINUS_CONSTANT_COLOR,[UE]:o.CONSTANT_ALPHA,[NE]:o.ONE_MINUS_CONSTANT_ALPHA};function k(Y,zt,ft,Mt,Pt,It,ce,en,bn,De){if(Y===As){T===!0&&(Tt(o.BLEND),T=!1);return}if(T===!1&&(ut(o.BLEND),T=!0),Y!==mE){if(Y!==x||De!==C){if((M!==sr||w!==sr)&&(o.blendEquation(o.FUNC_ADD),M=sr,w=sr),De)switch(Y){case _o:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case dp:o.blendFunc(o.ONE,o.ONE);break;case Ov:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Pv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case _o:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case dp:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Ov:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Pv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}O=null,P=null,F=null,N=null,L.set(0,0,0),I=0,x=Y,C=De}return}Pt=Pt||zt,It=It||ft,ce=ce||Mt,(zt!==M||Pt!==w)&&(o.blendEquationSeparate(Ft[zt],Ft[Pt]),M=zt,w=Pt),(ft!==O||Mt!==P||It!==F||ce!==N)&&(o.blendFuncSeparate(oe[ft],oe[Mt],oe[It],oe[ce]),O=ft,P=Mt,F=It,N=ce),(en.equals(L)===!1||bn!==I)&&(o.blendColor(en.r,en.g,en.b,bn),L.copy(en),I=bn),x=Y,C=!1}function Mn(Y,zt){Y.side===ua?Tt(o.CULL_FACE):ut(o.CULL_FACE);let ft=Y.side===ui;zt&&(ft=!ft),le(ft),Y.blending===_o&&Y.transparent===!1?k(As):k(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),f.setMask(Y.colorWrite);const Mt=Y.stencilWrite;d.setTest(Mt),Mt&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ae(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(Y){A!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),A=Y)}function Jt(Y){Y!==hE?(ut(o.CULL_FACE),Y!==H&&(Y===Lv?o.cullFace(o.BACK):Y===dE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),H=Y}function Ct(Y){Y!==tt&&(G&&o.lineWidth(Y),tt=Y)}function Ae(Y,zt,ft){Y?(ut(o.POLYGON_OFFSET_FILL),($!==zt||rt!==ft)&&(o.polygonOffset(zt,ft),$=zt,rt=ft)):Tt(o.POLYGON_OFFSET_FILL)}function qt(Y){Y?ut(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function z(Y){Y===void 0&&(Y=o.TEXTURE0+lt-1),mt!==Y&&(o.activeTexture(Y),mt=Y)}function R(Y,zt,ft){ft===void 0&&(mt===null?ft=o.TEXTURE0+lt-1:ft=mt);let Mt=vt[ft];Mt===void 0&&(Mt={type:void 0,texture:void 0},vt[ft]=Mt),(Mt.type!==Y||Mt.texture!==zt)&&(mt!==ft&&(o.activeTexture(ft),mt=ft),o.bindTexture(Y,zt||pt[Y]),Mt.type=Y,Mt.texture=zt)}function at(){const Y=vt[mt];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function _t(){try{o.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{o.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{o.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Yt(){try{o.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ot(){try{o.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Zt(){try{o.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{o.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function St(){try{o.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Vt(){try{o.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(){try{o.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(Y){te.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),te.copy(Y))}function Gt(Y){U.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),U.copy(Y))}function ye(Y,zt){let ft=g.get(zt);ft===void 0&&(ft=new WeakMap,g.set(zt,ft));let Mt=ft.get(Y);Mt===void 0&&(Mt=o.getUniformBlockIndex(zt,Y.name),ft.set(Y,Mt))}function fe(Y,zt){const Mt=g.get(zt).get(Y);p.get(zt)!==Mt&&(o.uniformBlockBinding(zt,Mt,Y.__bindingPointIndex),p.set(zt,Mt))}function Ve(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},mt=null,vt={},m={},v=new WeakMap,S=[],E=null,T=!1,x=null,M=null,O=null,P=null,w=null,F=null,N=null,L=new Ge(0,0,0),I=0,C=!1,A=null,H=null,tt=null,$=null,rt=null,te.set(0,0,o.canvas.width,o.canvas.height),U.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ut,disable:Tt,bindFramebuffer:kt,drawBuffers:Dt,useProgram:Rt,setBlending:k,setMaterial:Mn,setFlipSided:le,setCullFace:Jt,setLineWidth:Ct,setPolygonOffset:Ae,setScissorTest:qt,activeTexture:z,bindTexture:R,unbindTexture:at,compressedTexImage2D:_t,compressedTexImage3D:yt,texImage2D:Vt,texImage3D:ne,updateUBOMapping:ye,uniformBlockBinding:fe,texStorage2D:ee,texStorage3D:St,texSubImage2D:gt,texSubImage3D:Yt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Zt,scissor:ae,viewport:Gt,reset:Ve}}function wR(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new pe,_=new WeakMap;let m;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(z,R){return S?new OffscreenCanvas(z,R):ju("canvas")}function T(z,R,at){let _t=1;const yt=qt(z);if((yt.width>at||yt.height>at)&&(_t=at/Math.max(yt.width,yt.height)),_t<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const gt=Math.floor(_t*yt.width),Yt=Math.floor(_t*yt.height);m===void 0&&(m=E(gt,Yt));const Ot=R?E(gt,Yt):m;return Ot.width=gt,Ot.height=Yt,Ot.getContext("2d").drawImage(z,0,0,gt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+gt+"x"+Yt+")."),Ot}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),z;return z}function x(z){return z.generateMipmaps}function M(z){o.generateMipmap(z)}function O(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(z,R,at,_t,yt=!1){if(z!==null){if(o[z]!==void 0)return o[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let gt=R;if(R===o.RED&&(at===o.FLOAT&&(gt=o.R32F),at===o.HALF_FLOAT&&(gt=o.R16F),at===o.UNSIGNED_BYTE&&(gt=o.R8)),R===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.R8UI),at===o.UNSIGNED_SHORT&&(gt=o.R16UI),at===o.UNSIGNED_INT&&(gt=o.R32UI),at===o.BYTE&&(gt=o.R8I),at===o.SHORT&&(gt=o.R16I),at===o.INT&&(gt=o.R32I)),R===o.RG&&(at===o.FLOAT&&(gt=o.RG32F),at===o.HALF_FLOAT&&(gt=o.RG16F),at===o.UNSIGNED_BYTE&&(gt=o.RG8)),R===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RG8UI),at===o.UNSIGNED_SHORT&&(gt=o.RG16UI),at===o.UNSIGNED_INT&&(gt=o.RG32UI),at===o.BYTE&&(gt=o.RG8I),at===o.SHORT&&(gt=o.RG16I),at===o.INT&&(gt=o.RG32I)),R===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),at===o.UNSIGNED_INT&&(gt=o.RGB32UI),at===o.BYTE&&(gt=o.RGB8I),at===o.SHORT&&(gt=o.RGB16I),at===o.INT&&(gt=o.RGB32I)),R===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),at===o.UNSIGNED_INT&&(gt=o.RGBA32UI),at===o.BYTE&&(gt=o.RGBA8I),at===o.SHORT&&(gt=o.RGBA16I),at===o.INT&&(gt=o.RGBA32I)),R===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),R===o.RGBA){const Yt=yt?Yu:Pe.getTransfer(_t);at===o.FLOAT&&(gt=o.RGBA32F),at===o.HALF_FLOAT&&(gt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(gt=Yt===Xe?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function w(z,R){let at;return z?R===null||R===cr||R===Ll?at=o.DEPTH24_STENCIL8:R===Ba?at=o.DEPTH32F_STENCIL8:R===Nl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===cr||R===Ll?at=o.DEPTH_COMPONENT24:R===Ba?at=o.DEPTH_COMPONENT32F:R===Nl&&(at=o.DEPTH_COMPONENT16),at}function F(z,R){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==Vn&&z.minFilter!==oi?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function N(z){const R=z.target;R.removeEventListener("dispose",N),I(R),R.isVideoTexture&&_.delete(R)}function L(z){const R=z.target;R.removeEventListener("dispose",L),A(R)}function I(z){const R=s.get(z);if(R.__webglInit===void 0)return;const at=z.source,_t=v.get(at);if(_t){const yt=_t[R.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&C(z),Object.keys(_t).length===0&&v.delete(at)}s.remove(z)}function C(z){const R=s.get(z);o.deleteTexture(R.__webglTexture);const at=z.source,_t=v.get(at);delete _t[R.__cacheKey],h.memory.textures--}function A(z){const R=s.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),s.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(R.__webglFramebuffer[_t]))for(let yt=0;yt<R.__webglFramebuffer[_t].length;yt++)o.deleteFramebuffer(R.__webglFramebuffer[_t][yt]);else o.deleteFramebuffer(R.__webglFramebuffer[_t]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[_t])}else{if(Array.isArray(R.__webglFramebuffer))for(let _t=0;_t<R.__webglFramebuffer.length;_t++)o.deleteFramebuffer(R.__webglFramebuffer[_t]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _t=0;_t<R.__webglColorRenderbuffer.length;_t++)R.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[_t]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const at=z.textures;for(let _t=0,yt=at.length;_t<yt;_t++){const gt=s.get(at[_t]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(at[_t])}s.remove(z)}let H=0;function tt(){H=0}function $(){const z=H;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),H+=1,z}function rt(z){const R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function lt(z,R){const at=s.get(z);if(z.isVideoTexture&&Ct(z),z.isRenderTargetTexture===!1&&z.version>0&&at.__version!==z.version){const _t=z.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(at,z,R);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+R)}function G(z,R){const at=s.get(z);if(z.version>0&&at.__version!==z.version){U(at,z,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+R)}function et(z,R){const at=s.get(z);if(z.version>0&&at.__version!==z.version){U(at,z,R);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+R)}function q(z,R){const at=s.get(z);if(z.version>0&&at.__version!==z.version){j(at,z,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+R)}const mt={[bp]:o.REPEAT,[or]:o.CLAMP_TO_EDGE,[Ap]:o.MIRRORED_REPEAT},vt={[Vn]:o.NEAREST,[VE]:o.NEAREST_MIPMAP_NEAREST,[hu]:o.NEAREST_MIPMAP_LINEAR,[oi]:o.LINEAR,[Nd]:o.LINEAR_MIPMAP_NEAREST,[lr]:o.LINEAR_MIPMAP_LINEAR},Et={[WE]:o.NEVER,[$E]:o.ALWAYS,[jE]:o.LESS,[KM]:o.LEQUAL,[ZE]:o.EQUAL,[JE]:o.GEQUAL,[KE]:o.GREATER,[QE]:o.NOTEQUAL};function Wt(z,R){if(R.type===Ba&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===oi||R.magFilter===Nd||R.magFilter===hu||R.magFilter===lr||R.minFilter===oi||R.minFilter===Nd||R.minFilter===hu||R.minFilter===lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,mt[R.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,mt[R.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,mt[R.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,vt[R.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,vt[R.minFilter]),R.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,Et[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Vn||R.minFilter!==hu&&R.minFilter!==lr||R.type===Ba&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(z,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function te(z,R){let at=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",N));const _t=R.source;let yt=v.get(_t);yt===void 0&&(yt={},v.set(_t,yt));const gt=rt(R);if(gt!==z.__cacheKey){yt[gt]===void 0&&(yt[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),yt[gt].usedTimes++;const Yt=yt[z.__cacheKey];Yt!==void 0&&(yt[z.__cacheKey].usedTimes--,Yt.usedTimes===0&&C(R)),z.__cacheKey=gt,z.__webglTexture=yt[gt].texture}return at}function U(z,R,at){let _t=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_t=o.TEXTURE_3D);const yt=te(z,R),gt=R.source;i.bindTexture(_t,z.__webglTexture,o.TEXTURE0+at);const Yt=s.get(gt);if(gt.version!==Yt.__version||yt===!0){i.activeTexture(o.TEXTURE0+at);const Ot=Pe.getPrimaries(Pe.workingColorSpace),Zt=R.colorSpace===bs?null:Pe.getPrimaries(R.colorSpace),ee=R.colorSpace===bs||Ot===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let St=T(R.image,!1,l.maxTextureSize);St=Ae(R,St);const Vt=f.convert(R.format,R.colorSpace),ne=f.convert(R.type);let ae=P(R.internalFormat,Vt,ne,R.colorSpace,R.isVideoTexture);Wt(_t,R);let Gt;const ye=R.mipmaps,fe=R.isVideoTexture!==!0,Ve=Yt.__version===void 0||yt===!0,Y=gt.dataReady,zt=F(R,St);if(R.isDepthTexture)ae=w(R.format===Pl,R.type),Ve&&(fe?i.texStorage2D(o.TEXTURE_2D,1,ae,St.width,St.height):i.texImage2D(o.TEXTURE_2D,0,ae,St.width,St.height,0,Vt,ne,null));else if(R.isDataTexture)if(ye.length>0){fe&&Ve&&i.texStorage2D(o.TEXTURE_2D,zt,ae,ye[0].width,ye[0].height);for(let ft=0,Mt=ye.length;ft<Mt;ft++)Gt=ye[ft],fe?Y&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,ne,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,ae,Gt.width,Gt.height,0,Vt,ne,Gt.data);R.generateMipmaps=!1}else fe?(Ve&&i.texStorage2D(o.TEXTURE_2D,zt,ae,St.width,St.height),Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,St.width,St.height,Vt,ne,St.data)):i.texImage2D(o.TEXTURE_2D,0,ae,St.width,St.height,0,Vt,ne,St.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){fe&&Ve&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ae,ye[0].width,ye[0].height,St.depth);for(let ft=0,Mt=ye.length;ft<Mt;ft++)if(Gt=ye[ft],R.format!==zi)if(Vt!==null)if(fe){if(Y)if(R.layerUpdates.size>0){const Pt=lM(Gt.width,Gt.height,R.format,R.type);for(const It of R.layerUpdates){const ce=Gt.data.subarray(It*Pt/Gt.data.BYTES_PER_ELEMENT,(It+1)*Pt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,It,Gt.width,Gt.height,1,Vt,ce)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,St.depth,Vt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ae,Gt.width,Gt.height,St.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Y&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,St.depth,Vt,ne,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,ae,Gt.width,Gt.height,St.depth,0,Vt,ne,Gt.data)}else{fe&&Ve&&i.texStorage2D(o.TEXTURE_2D,zt,ae,ye[0].width,ye[0].height);for(let ft=0,Mt=ye.length;ft<Mt;ft++)Gt=ye[ft],R.format!==zi?Vt!==null?fe?Y&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,ae,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Y&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,ne,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,ae,Gt.width,Gt.height,0,Vt,ne,Gt.data)}else if(R.isDataArrayTexture)if(fe){if(Ve&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ae,St.width,St.height,St.depth),Y)if(R.layerUpdates.size>0){const ft=lM(St.width,St.height,R.format,R.type);for(const Mt of R.layerUpdates){const Pt=St.data.subarray(Mt*ft/St.data.BYTES_PER_ELEMENT,(Mt+1)*ft/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Mt,St.width,St.height,1,Vt,ne,Pt)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Vt,ne,St.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,St.width,St.height,St.depth,0,Vt,ne,St.data);else if(R.isData3DTexture)fe?(Ve&&i.texStorage3D(o.TEXTURE_3D,zt,ae,St.width,St.height,St.depth),Y&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Vt,ne,St.data)):i.texImage3D(o.TEXTURE_3D,0,ae,St.width,St.height,St.depth,0,Vt,ne,St.data);else if(R.isFramebufferTexture){if(Ve)if(fe)i.texStorage2D(o.TEXTURE_2D,zt,ae,St.width,St.height);else{let ft=St.width,Mt=St.height;for(let Pt=0;Pt<zt;Pt++)i.texImage2D(o.TEXTURE_2D,Pt,ae,ft,Mt,0,Vt,ne,null),ft>>=1,Mt>>=1}}else if(ye.length>0){if(fe&&Ve){const ft=qt(ye[0]);i.texStorage2D(o.TEXTURE_2D,zt,ae,ft.width,ft.height)}for(let ft=0,Mt=ye.length;ft<Mt;ft++)Gt=ye[ft],fe?Y&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt,ne,Gt):i.texImage2D(o.TEXTURE_2D,ft,ae,Vt,ne,Gt);R.generateMipmaps=!1}else if(fe){if(Ve){const ft=qt(St);i.texStorage2D(o.TEXTURE_2D,zt,ae,ft.width,ft.height)}Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,ne,St)}else i.texImage2D(o.TEXTURE_2D,0,ae,Vt,ne,St);x(R)&&M(_t),Yt.__version=gt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function j(z,R,at){if(R.image.length!==6)return;const _t=te(z,R),yt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+at);const gt=s.get(yt);if(yt.version!==gt.__version||_t===!0){i.activeTexture(o.TEXTURE0+at);const Yt=Pe.getPrimaries(Pe.workingColorSpace),Ot=R.colorSpace===bs?null:Pe.getPrimaries(R.colorSpace),Zt=R.colorSpace===bs||Yt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const ee=R.isCompressedTexture||R.image[0].isCompressedTexture,St=R.image[0]&&R.image[0].isDataTexture,Vt=[];for(let Mt=0;Mt<6;Mt++)!ee&&!St?Vt[Mt]=T(R.image[Mt],!0,l.maxCubemapSize):Vt[Mt]=St?R.image[Mt].image:R.image[Mt],Vt[Mt]=Ae(R,Vt[Mt]);const ne=Vt[0],ae=f.convert(R.format,R.colorSpace),Gt=f.convert(R.type),ye=P(R.internalFormat,ae,Gt,R.colorSpace),fe=R.isVideoTexture!==!0,Ve=gt.__version===void 0||_t===!0,Y=yt.dataReady;let zt=F(R,ne);Wt(o.TEXTURE_CUBE_MAP,R);let ft;if(ee){fe&&Ve&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ye,ne.width,ne.height);for(let Mt=0;Mt<6;Mt++){ft=Vt[Mt].mipmaps;for(let Pt=0;Pt<ft.length;Pt++){const It=ft[Pt];R.format!==zi?ae!==null?fe?Y&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt,0,0,It.width,It.height,ae,It.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt,ye,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt,0,0,It.width,It.height,ae,Gt,It.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt,ye,It.width,It.height,0,ae,Gt,It.data)}}}else{if(ft=R.mipmaps,fe&&Ve){ft.length>0&&zt++;const Mt=qt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ye,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(St){fe?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Vt[Mt].width,Vt[Mt].height,ae,Gt,Vt[Mt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ye,Vt[Mt].width,Vt[Mt].height,0,ae,Gt,Vt[Mt].data);for(let Pt=0;Pt<ft.length;Pt++){const ce=ft[Pt].image[Mt].image;fe?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt+1,0,0,ce.width,ce.height,ae,Gt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt+1,ye,ce.width,ce.height,0,ae,Gt,ce.data)}}else{fe?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ae,Gt,Vt[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ye,ae,Gt,Vt[Mt]);for(let Pt=0;Pt<ft.length;Pt++){const It=ft[Pt];fe?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt+1,0,0,ae,Gt,It.image[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt+1,ye,ae,Gt,It.image[Mt])}}}x(R)&&M(o.TEXTURE_CUBE_MAP),gt.__version=yt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function pt(z,R,at,_t,yt,gt){const Yt=f.convert(at.format,at.colorSpace),Ot=f.convert(at.type),Zt=P(at.internalFormat,Yt,Ot,at.colorSpace),ee=s.get(R),St=s.get(at);if(St.__renderTarget=R,!ee.__hasExternalTextures){const Vt=Math.max(1,R.width>>gt),ne=Math.max(1,R.height>>gt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?i.texImage3D(yt,gt,Zt,Vt,ne,R.depth,0,Yt,Ot,null):i.texImage2D(yt,gt,Zt,Vt,ne,0,Yt,Ot,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Jt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,yt,St.__webglTexture,0,le(R)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,yt,St.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ut(z,R,at){if(o.bindRenderbuffer(o.RENDERBUFFER,z),R.depthBuffer){const _t=R.depthTexture,yt=_t&&_t.isDepthTexture?_t.type:null,gt=w(R.stencilBuffer,yt),Yt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=le(R);Jt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,gt,R.width,R.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,gt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,gt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,z)}else{const _t=R.textures;for(let yt=0;yt<_t.length;yt++){const gt=_t[yt],Yt=f.convert(gt.format,gt.colorSpace),Ot=f.convert(gt.type),Zt=P(gt.internalFormat,Yt,Ot,gt.colorSpace),ee=le(R);at&&Jt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Zt,R.width,R.height):Jt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ee,Zt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(z,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(R.depthTexture);_t.__renderTarget=R,(!_t.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),lt(R.depthTexture,0);const yt=_t.__webglTexture,gt=le(R);if(R.depthTexture.format===Ol)Jt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(R.depthTexture.format===Pl)Jt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function kt(z){const R=s.get(z),at=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){const _t=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_t){const yt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_t.removeEventListener("dispose",yt)};_t.addEventListener("dispose",yt),R.__depthDisposeCallback=yt}R.__boundDepthTexture=_t}if(z.depthTexture&&!R.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");const _t=z.texture.mipmaps;_t&&_t.length>0?Tt(R.__webglFramebuffer[0],z):Tt(R.__webglFramebuffer,z)}else if(at){R.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[_t]),R.__webglDepthbuffer[_t]===void 0)R.__webglDepthbuffer[_t]=o.createRenderbuffer(),ut(R.__webglDepthbuffer[_t],z,!1);else{const yt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,gt)}}else{const _t=z.texture.mipmaps;if(_t&&_t.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),ut(R.__webglDepthbuffer,z,!1);else{const yt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,gt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(z,R,at){const _t=s.get(z);R!==void 0&&pt(_t.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&kt(z)}function Rt(z){const R=z.texture,at=s.get(z),_t=s.get(R);z.addEventListener("dispose",L);const yt=z.textures,gt=z.isWebGLCubeRenderTarget===!0,Yt=yt.length>1;if(Yt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=R.version,h.memory.textures++),gt){at.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(R.mipmaps&&R.mipmaps.length>0){at.__webglFramebuffer[Ot]=[];for(let Zt=0;Zt<R.mipmaps.length;Zt++)at.__webglFramebuffer[Ot][Zt]=o.createFramebuffer()}else at.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ot=0;Ot<R.mipmaps.length;Ot++)at.__webglFramebuffer[Ot]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Ot=0,Zt=yt.length;Ot<Zt;Ot++){const ee=s.get(yt[Ot]);ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture(),h.memory.textures++)}if(z.samples>0&&Jt(z)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ot=0;Ot<yt.length;Ot++){const Zt=yt[Ot];at.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Ot]);const ee=f.convert(Zt.format,Zt.colorSpace),St=f.convert(Zt.type),Vt=P(Zt.internalFormat,ee,St,Zt.colorSpace,z.isXRRenderTarget===!0),ne=le(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Vt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,at.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),ut(at.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),Wt(o.TEXTURE_CUBE_MAP,R);for(let Ot=0;Ot<6;Ot++)if(R.mipmaps&&R.mipmaps.length>0)for(let Zt=0;Zt<R.mipmaps.length;Zt++)pt(at.__webglFramebuffer[Ot][Zt],z,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Zt);else pt(at.__webglFramebuffer[Ot],z,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);x(R)&&M(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Ot=0,Zt=yt.length;Ot<Zt;Ot++){const ee=yt[Ot],St=s.get(ee);i.bindTexture(o.TEXTURE_2D,St.__webglTexture),Wt(o.TEXTURE_2D,ee),pt(at.__webglFramebuffer,z,ee,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,0),x(ee)&&M(o.TEXTURE_2D)}i.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ot=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,_t.__webglTexture),Wt(Ot,R),R.mipmaps&&R.mipmaps.length>0)for(let Zt=0;Zt<R.mipmaps.length;Zt++)pt(at.__webglFramebuffer[Zt],z,R,o.COLOR_ATTACHMENT0,Ot,Zt);else pt(at.__webglFramebuffer,z,R,o.COLOR_ATTACHMENT0,Ot,0);x(R)&&M(Ot),i.unbindTexture()}z.depthBuffer&&kt(z)}function Ft(z){const R=z.textures;for(let at=0,_t=R.length;at<_t;at++){const yt=R[at];if(x(yt)){const gt=O(z),Yt=s.get(yt).__webglTexture;i.bindTexture(gt,Yt),M(gt),i.unbindTexture()}}}const oe=[],k=[];function Mn(z){if(z.samples>0){if(Jt(z)===!1){const R=z.textures,at=z.width,_t=z.height;let yt=o.COLOR_BUFFER_BIT;const gt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=s.get(z),Ot=R.length>1;if(Ot)for(let ee=0;ee<R.length;ee++)i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);const Zt=z.texture.mipmaps;Zt&&Zt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let ee=0;ee<R.length;ee++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[ee]);const St=s.get(R[ee]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,St,0)}o.blitFramebuffer(0,0,at,_t,0,0,at,_t,yt,o.NEAREST),p===!0&&(oe.length=0,k.length=0,oe.push(o.COLOR_ATTACHMENT0+ee),z.depthBuffer&&z.resolveDepthBuffer===!1&&(oe.push(gt),k.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,k)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let ee=0;ee<R.length;ee++){i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[ee]);const St=s.get(R[ee]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,St,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&p){const R=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function le(z){return Math.min(l.maxSamples,z.samples)}function Jt(z){const R=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ct(z){const R=h.render.frame;_.get(z)!==R&&(_.set(z,R),z.update())}function Ae(z,R){const at=z.colorSpace,_t=z.format,yt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||at!==Eo&&at!==bs&&(Pe.getTransfer(at)===Xe?(_t!==zi||yt!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),R}function qt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(g.width=z.naturalWidth||z.width,g.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(g.width=z.displayWidth,g.height=z.displayHeight):(g.width=z.width,g.height=z.height),g}this.allocateTextureUnit=$,this.resetTextureUnits=tt,this.setTexture2D=lt,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=q,this.rebindTextures=Dt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Jt}function DR(o,e){function i(s,l=bs){let f;const h=Pe.getTransfer(l);if(s===Zi)return o.UNSIGNED_BYTE;if(s===lm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===cm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===XM)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===VM)return o.BYTE;if(s===kM)return o.SHORT;if(s===Nl)return o.UNSIGNED_SHORT;if(s===om)return o.INT;if(s===cr)return o.UNSIGNED_INT;if(s===Ba)return o.FLOAT;if(s===Bl)return o.HALF_FLOAT;if(s===YM)return o.ALPHA;if(s===qM)return o.RGB;if(s===zi)return o.RGBA;if(s===Ol)return o.DEPTH_COMPONENT;if(s===Pl)return o.DEPTH_STENCIL;if(s===WM)return o.RED;if(s===um)return o.RED_INTEGER;if(s===jM)return o.RG;if(s===fm)return o.RG_INTEGER;if(s===hm)return o.RGBA_INTEGER;if(s===Bu||s===Fu||s===Hu||s===Gu)if(h===Xe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Bu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Fu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Hu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Gu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Bu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Fu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Hu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Gu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Rp||s===Cp||s===wp||s===Dp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Rp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Cp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===wp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Dp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Up||s===Np||s===Lp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Up||s===Np)return h===Xe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Lp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Op||s===Pp||s===zp||s===Ip||s===Bp||s===Fp||s===Hp||s===Gp||s===Vp||s===kp||s===Xp||s===Yp||s===qp||s===Wp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Op)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Pp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===zp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ip)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Bp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Fp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Hp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Gp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Vp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===kp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Xp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Yp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===qp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Wp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Vu||s===jp||s===Zp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Vu)return h===Xe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===jp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Zp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ZM||s===Kp||s===Qp||s===Jp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Vu)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Kp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Qp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Jp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ll?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const UR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class LR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new jn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Ki({vertexShader:UR,fragmentShader:NR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Gn(new Vl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class OR extends ur{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,g=null,_=null,m=null,v=null,S=null,E=null;const T=new LR,x=i.getContextAttributes();let M=null,O=null;const P=[],w=[],F=new pe;let N=null;const L=new Pi;L.viewport=new hn;const I=new Pi;I.viewport=new hn;const C=[L,I],A=new J1;let H=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let j=P[U];return j===void 0&&(j=new Jd,P[U]=j),j.getTargetRaySpace()},this.getControllerGrip=function(U){let j=P[U];return j===void 0&&(j=new Jd,P[U]=j),j.getGripSpace()},this.getHand=function(U){let j=P[U];return j===void 0&&(j=new Jd,P[U]=j),j.getHandSpace()};function $(U){const j=w.indexOf(U.inputSource);if(j===-1)return;const pt=P[j];pt!==void 0&&(pt.update(U.inputSource,U.frame,g||h),pt.dispatchEvent({type:U.type,data:U.inputSource}))}function rt(){l.removeEventListener("select",$),l.removeEventListener("selectstart",$),l.removeEventListener("selectend",$),l.removeEventListener("squeeze",$),l.removeEventListener("squeezestart",$),l.removeEventListener("squeezeend",$),l.removeEventListener("end",rt),l.removeEventListener("inputsourceschange",lt);for(let U=0;U<P.length;U++){const j=w[U];j!==null&&(w[U]=null,P[U].disconnect(j))}H=null,tt=null,T.reset(),e.setRenderTarget(M),S=null,v=null,m=null,l=null,O=null,te.stop(),s.isPresenting=!1,e.setPixelRatio(N),e.setSize(F.width,F.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){f=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(U){g=U},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(M=e.getRenderTarget(),l.addEventListener("select",$),l.addEventListener("selectstart",$),l.addEventListener("selectend",$),l.addEventListener("squeeze",$),l.addEventListener("squeezestart",$),l.addEventListener("squeezeend",$),l.addEventListener("end",rt),l.addEventListener("inputsourceschange",lt),x.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,ut=null,Tt=null;x.depth&&(Tt=x.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=x.stencil?Pl:Ol,ut=x.stencil?Ll:cr);const kt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};m=new XRWebGLBinding(l,i),v=m.createProjectionLayer(kt),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),O=new Cs(v.textureWidth,v.textureHeight,{format:zi,type:Zi,depthTexture:new oy(v.textureWidth,v.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:f};S=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),O=new Cs(S.framebufferWidth,S.framebufferHeight,{format:zi,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),te.setContext(l),te.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function lt(U){for(let j=0;j<U.removed.length;j++){const pt=U.removed[j],ut=w.indexOf(pt);ut>=0&&(w[ut]=null,P[ut].disconnect(pt))}for(let j=0;j<U.added.length;j++){const pt=U.added[j];let ut=w.indexOf(pt);if(ut===-1){for(let kt=0;kt<P.length;kt++)if(kt>=w.length){w.push(pt),ut=kt;break}else if(w[kt]===null){w[kt]=pt,ut=kt;break}if(ut===-1)break}const Tt=P[ut];Tt&&Tt.connect(pt)}}const G=new X,et=new X;function q(U,j,pt){G.setFromMatrixPosition(j.matrixWorld),et.setFromMatrixPosition(pt.matrixWorld);const ut=G.distanceTo(et),Tt=j.projectionMatrix.elements,kt=pt.projectionMatrix.elements,Dt=Tt[14]/(Tt[10]-1),Rt=Tt[14]/(Tt[10]+1),Ft=(Tt[9]+1)/Tt[5],oe=(Tt[9]-1)/Tt[5],k=(Tt[8]-1)/Tt[0],Mn=(kt[8]+1)/kt[0],le=Dt*k,Jt=Dt*Mn,Ct=ut/(-k+Mn),Ae=Ct*-k;if(j.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ae),U.translateZ(Ct),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),Tt[10]===-1)U.projectionMatrix.copy(j.projectionMatrix),U.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const qt=Dt+Ct,z=Rt+Ct,R=le-Ae,at=Jt+(ut-Ae),_t=Ft*Rt/z*qt,yt=oe*Rt/z*qt;U.projectionMatrix.makePerspective(R,at,_t,yt,qt,z),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function mt(U,j){j===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(j.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let j=U.near,pt=U.far;T.texture!==null&&(T.depthNear>0&&(j=T.depthNear),T.depthFar>0&&(pt=T.depthFar)),A.near=I.near=L.near=j,A.far=I.far=L.far=pt,(H!==A.near||tt!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,tt=A.far),L.layers.mask=U.layers.mask|2,I.layers.mask=U.layers.mask|4,A.layers.mask=L.layers.mask|I.layers.mask;const ut=U.parent,Tt=A.cameras;mt(A,ut);for(let kt=0;kt<Tt.length;kt++)mt(Tt[kt],ut);Tt.length===2?q(A,L,I):A.projectionMatrix.copy(L.projectionMatrix),vt(U,A,ut)};function vt(U,j,pt){pt===null?U.matrix.copy(j.matrixWorld):(U.matrix.copy(pt.matrixWorld),U.matrix.invert(),U.matrix.multiply(j.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(j.projectionMatrix),U.projectionMatrixInverse.copy(j.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=zl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(v===null&&S===null))return p},this.setFoveation=function(U){p=U,v!==null&&(v.fixedFoveation=U),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=U)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let Et=null;function Wt(U,j){if(_=j.getViewerPose(g||h),E=j,_!==null){const pt=_.views;S!==null&&(e.setRenderTargetFramebuffer(O,S.framebuffer),e.setRenderTarget(O));let ut=!1;pt.length!==A.cameras.length&&(A.cameras.length=0,ut=!0);for(let Dt=0;Dt<pt.length;Dt++){const Rt=pt[Dt];let Ft=null;if(S!==null)Ft=S.getViewport(Rt);else{const k=m.getViewSubImage(v,Rt);Ft=k.viewport,Dt===0&&(e.setRenderTargetTextures(O,k.colorTexture,k.depthStencilTexture),e.setRenderTarget(O))}let oe=C[Dt];oe===void 0&&(oe=new Pi,oe.layers.enable(Dt),oe.viewport=new hn,C[Dt]=oe),oe.matrix.fromArray(Rt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Rt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Dt===0&&(A.matrix.copy(oe.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ut===!0&&A.cameras.push(oe)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Dt=m.getDepthInformation(pt[0]);Dt&&Dt.isValid&&Dt.texture&&T.init(e,Dt,l.renderState)}}for(let pt=0;pt<P.length;pt++){const ut=w[pt],Tt=P[pt];ut!==null&&Tt!==void 0&&Tt.update(ut,j,g||h)}Et&&Et(U,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),E=null}const te=new cy;te.setAnimationLoop(Wt),this.setAnimationLoop=function(U){Et=U},this.dispose=function(){}}}const ir=new ka,PR=new cn;function zR(o,e){function i(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function s(x,M){M.color.getRGB(x.fogColor.value,iy(o)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function l(x,M,O,P,w){M.isMeshBasicMaterial||M.isMeshLambertMaterial?f(x,M):M.isMeshToonMaterial?(f(x,M),m(x,M)):M.isMeshPhongMaterial?(f(x,M),_(x,M)):M.isMeshStandardMaterial?(f(x,M),v(x,M),M.isMeshPhysicalMaterial&&S(x,M,w)):M.isMeshMatcapMaterial?(f(x,M),E(x,M)):M.isMeshDepthMaterial?f(x,M):M.isMeshDistanceMaterial?(f(x,M),T(x,M)):M.isMeshNormalMaterial?f(x,M):M.isLineBasicMaterial?(h(x,M),M.isLineDashedMaterial&&d(x,M)):M.isPointsMaterial?p(x,M,O,P):M.isSpriteMaterial?g(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,i(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===ui&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,i(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===ui&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,i(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,i(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const O=e.get(M),P=O.envMap,w=O.envMapRotation;P&&(x.envMap.value=P,ir.copy(w),ir.x*=-1,ir.y*=-1,ir.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),x.envMapRotation.value.setFromMatrix4(PR.makeRotationFromEuler(ir)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,x.aoMapTransform))}function h(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform))}function d(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function p(x,M,O,P){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*O,x.scale.value=P*.5,M.map&&(x.map.value=M.map,i(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function g(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function _(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function m(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function v(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function S(x,M,O){x.ior.value=M.ior,M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ui&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=O.texture,x.transmissionSamplerSize.value.set(O.width,O.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,M){M.matcap&&(x.matcap.value=M.matcap)}function T(x,M){const O=e.get(M).light;x.referencePosition.value.setFromMatrixPosition(O.matrixWorld),x.nearDistance.value=O.shadow.camera.near,x.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function IR(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,P){const w=P.program;s.uniformBlockBinding(O,w)}function g(O,P){let w=l[O.id];w===void 0&&(E(O),w=_(O),l[O.id]=w,O.addEventListener("dispose",x));const F=P.program;s.updateUBOMapping(O,F);const N=e.render.frame;f[O.id]!==N&&(v(O),f[O.id]=N)}function _(O){const P=m();O.__bindingPointIndex=P;const w=o.createBuffer(),F=O.__size,N=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,F,N),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,w),w}function m(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(O){const P=l[O.id],w=O.uniforms,F=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let N=0,L=w.length;N<L;N++){const I=Array.isArray(w[N])?w[N]:[w[N]];for(let C=0,A=I.length;C<A;C++){const H=I[C];if(S(H,N,C,F)===!0){const tt=H.__offset,$=Array.isArray(H.value)?H.value:[H.value];let rt=0;for(let lt=0;lt<$.length;lt++){const G=$[lt],et=T(G);typeof G=="number"||typeof G=="boolean"?(H.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,tt+rt,H.__data)):G.isMatrix3?(H.__data[0]=G.elements[0],H.__data[1]=G.elements[1],H.__data[2]=G.elements[2],H.__data[3]=0,H.__data[4]=G.elements[3],H.__data[5]=G.elements[4],H.__data[6]=G.elements[5],H.__data[7]=0,H.__data[8]=G.elements[6],H.__data[9]=G.elements[7],H.__data[10]=G.elements[8],H.__data[11]=0):(G.toArray(H.__data,rt),rt+=et.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,tt,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(O,P,w,F){const N=O.value,L=P+"_"+w;if(F[L]===void 0)return typeof N=="number"||typeof N=="boolean"?F[L]=N:F[L]=N.clone(),!0;{const I=F[L];if(typeof N=="number"||typeof N=="boolean"){if(I!==N)return F[L]=N,!0}else if(I.equals(N)===!1)return I.copy(N),!0}return!1}function E(O){const P=O.uniforms;let w=0;const F=16;for(let L=0,I=P.length;L<I;L++){const C=Array.isArray(P[L])?P[L]:[P[L]];for(let A=0,H=C.length;A<H;A++){const tt=C[A],$=Array.isArray(tt.value)?tt.value:[tt.value];for(let rt=0,lt=$.length;rt<lt;rt++){const G=$[rt],et=T(G),q=w%F,mt=q%et.boundary,vt=q+mt;w+=mt,vt!==0&&F-vt<et.storage&&(w+=F-vt),tt.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),tt.__offset=w,w+=et.storage}}}const N=w%F;return N>0&&(w+=F-N),O.__size=w,O.__cache={},this}function T(O){const P={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(P.boundary=4,P.storage=4):O.isVector2?(P.boundary=8,P.storage=8):O.isVector3||O.isColor?(P.boundary=16,P.storage=12):O.isVector4?(P.boundary=16,P.storage=16):O.isMatrix3?(P.boundary=48,P.storage=48):O.isMatrix4?(P.boundary=64,P.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),P}function x(O){const P=O.target;P.removeEventListener("dispose",x);const w=h.indexOf(P.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete f[P.id]}function M(){for(const O in l)o.deleteBuffer(l[O]);h=[],l={},f={}}return{bind:p,update:g,dispose:M}}class BR{constructor(e={}){const{canvas:i=g1(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),T=new Int32Array(4);let x=null,M=null;const O=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let F=!1;this._outputColorSpace=Oi;let N=0,L=0,I=null,C=-1,A=null;const H=new hn,tt=new hn;let $=null;const rt=new Ge(0);let lt=0,G=i.width,et=i.height,q=1,mt=null,vt=null;const Et=new hn(0,0,G,et),Wt=new hn(0,0,G,et);let te=!1;const U=new ry;let j=!1,pt=!1;const ut=new cn,Tt=new cn,kt=new X,Dt=new hn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function oe(){return I===null?q:1}let k=s;function Mn(D,Q){return i.getContext(D,Q)}try{const D={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${rm}`),i.addEventListener("webglcontextlost",Mt,!1),i.addEventListener("webglcontextrestored",Pt,!1),i.addEventListener("webglcontextcreationerror",It,!1),k===null){const Q="webgl2";if(k=Mn(Q,D),k===null)throw Mn(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let le,Jt,Ct,Ae,qt,z,R,at,_t,yt,gt,Yt,Ot,Zt,ee,St,Vt,ne,ae,Gt,ye,fe,Ve,Y;function zt(){le=new jA(k),le.init(),fe=new DR(k,le),Jt=new GA(k,le,e,fe),Ct=new CR(k,le),Jt.reverseDepthBuffer&&v&&Ct.buffers.depth.setReversed(!0),Ae=new QA(k),qt=new mR,z=new wR(k,le,Ct,qt,Jt,fe,Ae),R=new kA(w),at=new WA(w),_t=new iT(k),Ve=new FA(k,_t),yt=new ZA(k,_t,Ae,Ve),gt=new $A(k,yt,_t,Ae),ae=new JA(k,Jt,z),St=new VA(qt),Yt=new pR(w,R,at,le,Jt,Ve,St),Ot=new zR(w,qt),Zt=new _R,ee=new ER(le),ne=new BA(w,R,at,Ct,gt,S,p),Vt=new AR(w,gt,Jt),Y=new IR(k,Ae,Jt,Ct),Gt=new HA(k,le,Ae),ye=new KA(k,le,Ae),Ae.programs=Yt.programs,w.capabilities=Jt,w.extensions=le,w.properties=qt,w.renderLists=Zt,w.shadowMap=Vt,w.state=Ct,w.info=Ae}zt();const ft=new OR(w,k);this.xr=ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const D=le.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=le.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(D){D!==void 0&&(q=D,this.setSize(G,et,!1))},this.getSize=function(D){return D.set(G,et)},this.setSize=function(D,Q,ot=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,et=Q,i.width=Math.floor(D*q),i.height=Math.floor(Q*q),ot===!0&&(i.style.width=D+"px",i.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(G*q,et*q).floor()},this.setDrawingBufferSize=function(D,Q,ot){G=D,et=Q,q=ot,i.width=Math.floor(D*ot),i.height=Math.floor(Q*ot),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(H)},this.getViewport=function(D){return D.copy(Et)},this.setViewport=function(D,Q,ot,ct){D.isVector4?Et.set(D.x,D.y,D.z,D.w):Et.set(D,Q,ot,ct),Ct.viewport(H.copy(Et).multiplyScalar(q).round())},this.getScissor=function(D){return D.copy(Wt)},this.setScissor=function(D,Q,ot,ct){D.isVector4?Wt.set(D.x,D.y,D.z,D.w):Wt.set(D,Q,ot,ct),Ct.scissor(tt.copy(Wt).multiplyScalar(q).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(D){Ct.setScissorTest(te=D)},this.setOpaqueSort=function(D){mt=D},this.setTransparentSort=function(D){vt=D},this.getClearColor=function(D){return D.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(D=!0,Q=!0,ot=!0){let ct=0;if(D){let J=!1;if(I!==null){const xt=I.texture.format;J=xt===hm||xt===fm||xt===um}if(J){const xt=I.texture.type,At=xt===Zi||xt===cr||xt===Nl||xt===Ll||xt===lm||xt===cm,bt=ne.getClearColor(),Ut=ne.getClearAlpha(),$t=bt.r,se=bt.g,Qt=bt.b;At?(E[0]=$t,E[1]=se,E[2]=Qt,E[3]=Ut,k.clearBufferuiv(k.COLOR,0,E)):(T[0]=$t,T[1]=se,T[2]=Qt,T[3]=Ut,k.clearBufferiv(k.COLOR,0,T))}else ct|=k.COLOR_BUFFER_BIT}Q&&(ct|=k.DEPTH_BUFFER_BIT),ot&&(ct|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Mt,!1),i.removeEventListener("webglcontextrestored",Pt,!1),i.removeEventListener("webglcontextcreationerror",It,!1),ne.dispose(),Zt.dispose(),ee.dispose(),qt.dispose(),R.dispose(),at.dispose(),gt.dispose(),Ve.dispose(),Y.dispose(),Yt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",kn),ft.removeEventListener("sessionend",kl),da.stop()};function Mt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const D=Ae.autoReset,Q=Vt.enabled,ot=Vt.autoUpdate,ct=Vt.needsUpdate,J=Vt.type;zt(),Ae.autoReset=D,Vt.enabled=Q,Vt.autoUpdate=ot,Vt.needsUpdate=ct,Vt.type=J}function It(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ce(D){const Q=D.target;Q.removeEventListener("dispose",ce),en(Q)}function en(D){bn(D),qt.remove(D)}function bn(D){const Q=qt.get(D).programs;Q!==void 0&&(Q.forEach(function(ot){Yt.releaseProgram(ot)}),D.isShaderMaterial&&Yt.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,ot,ct,J,xt){Q===null&&(Q=Rt);const At=J.isMesh&&J.matrixWorld.determinant()<0,bt=$u(D,Q,ot,ct,J);Ct.setMaterial(ct,At);let Ut=ot.index,$t=1;if(ct.wireframe===!0){if(Ut=yt.getWireframeAttribute(ot),Ut===void 0)return;$t=2}const se=ot.drawRange,Qt=ot.attributes.position;let Ue=se.start*$t,Le=(se.start+se.count)*$t;xt!==null&&(Ue=Math.max(Ue,xt.start*$t),Le=Math.min(Le,(xt.start+xt.count)*$t)),Ut!==null?(Ue=Math.max(Ue,0),Le=Math.min(Le,Ut.count)):Qt!=null&&(Ue=Math.max(Ue,0),Le=Math.min(Le,Qt.count));const Ze=Le-Ue;if(Ze<0||Ze===1/0)return;Ve.setup(J,ct,bt,ot,Ut);let qe,Ee=Gt;if(Ut!==null&&(qe=_t.get(Ut),Ee=ye,Ee.setIndex(qe)),J.isMesh)ct.wireframe===!0?(Ct.setLineWidth(ct.wireframeLinewidth*oe()),Ee.setMode(k.LINES)):Ee.setMode(k.TRIANGLES);else if(J.isLine){let jt=ct.linewidth;jt===void 0&&(jt=1),Ct.setLineWidth(jt*oe()),J.isLineSegments?Ee.setMode(k.LINES):J.isLineLoop?Ee.setMode(k.LINE_LOOP):Ee.setMode(k.LINE_STRIP)}else J.isPoints?Ee.setMode(k.POINTS):J.isSprite&&Ee.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ku("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Ee.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const jt=J._multiDrawStarts,nn=J._multiDrawCounts,Re=J._multiDrawCount,Rn=Ut?_t.get(Ut).bytesPerElement:1,$e=qt.get(ct).currentProgram.getUniforms();for(let Xn=0;Xn<Re;Xn++)$e.setValue(k,"_gl_DrawID",Xn),Ee.render(jt[Xn]/Rn,nn[Xn])}else if(J.isInstancedMesh)Ee.renderInstances(Ue,Ze,J.count);else if(ot.isInstancedBufferGeometry){const jt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,nn=Math.min(ot.instanceCount,jt);Ee.renderInstances(Ue,Ze,nn)}else Ee.render(Ue,Ze)};function De(D,Q,ot){D.transparent===!0&&D.side===ua&&D.forceSinglePass===!1?(D.side=ui,D.needsUpdate=!0,ma(D,Q,ot),D.side=Va,D.needsUpdate=!0,ma(D,Q,ot),D.side=ua):ma(D,Q,ot)}this.compile=function(D,Q,ot=null){ot===null&&(ot=D),M=ee.get(ot),M.init(Q),P.push(M),ot.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),D!==ot&&D.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights();const ct=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const xt=J.material;if(xt)if(Array.isArray(xt))for(let At=0;At<xt.length;At++){const bt=xt[At];De(bt,ot,J),ct.add(bt)}else De(xt,ot,J),ct.add(xt)}),M=P.pop(),ct},this.compileAsync=function(D,Q,ot=null){const ct=this.compile(D,Q,ot);return new Promise(J=>{function xt(){if(ct.forEach(function(At){qt.get(At).currentProgram.isReady()&&ct.delete(At)}),ct.size===0){J(D);return}setTimeout(xt,10)}le.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Je=null;function An(D){Je&&Je(D)}function kn(){da.stop()}function kl(){da.start()}const da=new cy;da.setAnimationLoop(An),typeof self<"u"&&da.setContext(self),this.setAnimationLoop=function(D){Je=D,ft.setAnimationLoop(D),D===null?da.stop():da.start()},ft.addEventListener("sessionstart",kn),ft.addEventListener("sessionend",kl),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Q),Q=ft.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,Q,I),M=ee.get(D,P.length),M.init(Q),P.push(M),Tt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U.setFromProjectionMatrix(Tt),pt=this.localClippingEnabled,j=St.init(this.clippingPlanes,pt),x=Zt.get(D,O.length),x.init(),O.push(x),ft.enabled===!0&&ft.isPresenting===!0){const xt=w.xr.getDepthSensingMesh();xt!==null&&Co(xt,Q,-1/0,w.sortObjects)}Co(D,Q,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(mt,vt),Ft=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ft&&ne.addToRenderList(x,D),this.info.render.frame++,j===!0&&St.beginShadows();const ot=M.state.shadowsArray;Vt.render(ot,D,Q),j===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=x.opaque,J=x.transmissive;if(M.setupLights(),Q.isArrayCamera){const xt=Q.cameras;if(J.length>0)for(let At=0,bt=xt.length;At<bt;At++){const Ut=xt[At];Ds(ct,J,D,Ut)}Ft&&ne.render(D);for(let At=0,bt=xt.length;At<bt;At++){const Ut=xt[At];ws(x,D,Ut,Ut.viewport)}}else J.length>0&&Ds(ct,J,D,Q),Ft&&ne.render(D),ws(x,D,Q);I!==null&&L===0&&(z.updateMultisampleRenderTarget(I),z.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(w,D,Q),Ve.resetDefaultState(),C=-1,A=null,P.pop(),P.length>0?(M=P[P.length-1],j===!0&&St.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,O.pop(),O.length>0?x=O[O.length-1]:x=null};function Co(D,Q,ot,ct){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)ot=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)M.pushLight(D),D.castShadow&&M.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||U.intersectsSprite(D)){ct&&Dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);const At=gt.update(D),bt=D.material;bt.visible&&x.push(D,At,bt,ot,Dt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||U.intersectsObject(D))){const At=gt.update(D),bt=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Dt.copy(D.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Dt.copy(At.boundingSphere.center)),Dt.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(bt)){const Ut=At.groups;for(let $t=0,se=Ut.length;$t<se;$t++){const Qt=Ut[$t],Ue=bt[Qt.materialIndex];Ue&&Ue.visible&&x.push(D,At,Ue,ot,Dt.z,Qt)}}else bt.visible&&x.push(D,At,bt,ot,Dt.z,null)}}const xt=D.children;for(let At=0,bt=xt.length;At<bt;At++)Co(xt[At],Q,ot,ct)}function ws(D,Q,ot,ct){const J=D.opaque,xt=D.transmissive,At=D.transparent;M.setupLightsView(ot),j===!0&&St.setGlobalState(w.clippingPlanes,ot),ct&&Ct.viewport(H.copy(ct)),J.length>0&&pa(J,Q,ot),xt.length>0&&pa(xt,Q,ot),At.length>0&&pa(At,Q,ot),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Ds(D,Q,ot,ct){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[ct.id]===void 0&&(M.state.transmissionRenderTarget[ct.id]=new Cs(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Bl:Zi,minFilter:lr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const xt=M.state.transmissionRenderTarget[ct.id],At=ct.viewport||H;xt.setSize(At.z*w.transmissionResolutionScale,At.w*w.transmissionResolutionScale);const bt=w.getRenderTarget();w.setRenderTarget(xt),w.getClearColor(rt),lt=w.getClearAlpha(),lt<1&&w.setClearColor(16777215,.5),w.clear(),Ft&&ne.render(ot);const Ut=w.toneMapping;w.toneMapping=Rs;const $t=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),M.setupLightsView(ct),j===!0&&St.setGlobalState(w.clippingPlanes,ct),pa(D,ot,ct),z.updateMultisampleRenderTarget(xt),z.updateRenderTargetMipmap(xt),le.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Qt=0,Ue=Q.length;Qt<Ue;Qt++){const Le=Q[Qt],Ze=Le.object,qe=Le.geometry,Ee=Le.material,jt=Le.group;if(Ee.side===ua&&Ze.layers.test(ct.layers)){const nn=Ee.side;Ee.side=ui,Ee.needsUpdate=!0,Qi(Ze,ot,ct,qe,Ee,jt),Ee.side=nn,Ee.needsUpdate=!0,se=!0}}se===!0&&(z.updateMultisampleRenderTarget(xt),z.updateRenderTargetMipmap(xt))}w.setRenderTarget(bt),w.setClearColor(rt,lt),$t!==void 0&&(ct.viewport=$t),w.toneMapping=Ut}function pa(D,Q,ot){const ct=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,xt=D.length;J<xt;J++){const At=D[J],bt=At.object,Ut=At.geometry,$t=At.group;let se=At.material;se.allowOverride===!0&&ct!==null&&(se=ct),bt.layers.test(ot.layers)&&Qi(bt,Q,ot,Ut,se,$t)}}function Qi(D,Q,ot,ct,J,xt){D.onBeforeRender(w,Q,ot,ct,J,xt),D.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(w,Q,ot,ct,D,xt),J.transparent===!0&&J.side===ua&&J.forceSinglePass===!1?(J.side=ui,J.needsUpdate=!0,w.renderBufferDirect(ot,Q,ct,J,D,xt),J.side=Va,J.needsUpdate=!0,w.renderBufferDirect(ot,Q,ct,J,D,xt),J.side=ua):w.renderBufferDirect(ot,Q,ct,J,D,xt),D.onAfterRender(w,Q,ot,ct,J,xt)}function ma(D,Q,ot){Q.isScene!==!0&&(Q=Rt);const ct=qt.get(D),J=M.state.lights,xt=M.state.shadowsArray,At=J.state.version,bt=Yt.getParameters(D,J.state,xt,Q,ot),Ut=Yt.getProgramCacheKey(bt);let $t=ct.programs;ct.environment=D.isMeshStandardMaterial?Q.environment:null,ct.fog=Q.fog,ct.envMap=(D.isMeshStandardMaterial?at:R).get(D.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,$t===void 0&&(D.addEventListener("dispose",ce),$t=new Map,ct.programs=$t);let se=$t.get(Ut);if(se!==void 0){if(ct.currentProgram===se&&ct.lightsStateVersion===At)return wo(D,bt),se}else bt.uniforms=Yt.getUniforms(D),D.onBeforeCompile(bt,w),se=Yt.acquireProgram(bt,Ut),$t.set(Ut,se),ct.uniforms=bt.uniforms;const Qt=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Qt.clippingPlanes=St.uniform),wo(D,bt),ct.needsLights=Do(D),ct.lightsStateVersion=At,ct.needsLights&&(Qt.ambientLightColor.value=J.state.ambient,Qt.lightProbe.value=J.state.probe,Qt.directionalLights.value=J.state.directional,Qt.directionalLightShadows.value=J.state.directionalShadow,Qt.spotLights.value=J.state.spot,Qt.spotLightShadows.value=J.state.spotShadow,Qt.rectAreaLights.value=J.state.rectArea,Qt.ltc_1.value=J.state.rectAreaLTC1,Qt.ltc_2.value=J.state.rectAreaLTC2,Qt.pointLights.value=J.state.point,Qt.pointLightShadows.value=J.state.pointShadow,Qt.hemisphereLights.value=J.state.hemi,Qt.directionalShadowMap.value=J.state.directionalShadowMap,Qt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Qt.spotShadowMap.value=J.state.spotShadowMap,Qt.spotLightMatrix.value=J.state.spotLightMatrix,Qt.spotLightMap.value=J.state.spotLightMap,Qt.pointShadowMap.value=J.state.pointShadowMap,Qt.pointShadowMatrix.value=J.state.pointShadowMatrix),ct.currentProgram=se,ct.uniformsList=null,se}function Xa(D){if(D.uniformsList===null){const Q=D.currentProgram.getUniforms();D.uniformsList=Xu.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function wo(D,Q){const ot=qt.get(D);ot.outputColorSpace=Q.outputColorSpace,ot.batching=Q.batching,ot.batchingColor=Q.batchingColor,ot.instancing=Q.instancing,ot.instancingColor=Q.instancingColor,ot.instancingMorph=Q.instancingMorph,ot.skinning=Q.skinning,ot.morphTargets=Q.morphTargets,ot.morphNormals=Q.morphNormals,ot.morphColors=Q.morphColors,ot.morphTargetsCount=Q.morphTargetsCount,ot.numClippingPlanes=Q.numClippingPlanes,ot.numIntersection=Q.numClipIntersection,ot.vertexAlphas=Q.vertexAlphas,ot.vertexTangents=Q.vertexTangents,ot.toneMapping=Q.toneMapping}function $u(D,Q,ot,ct,J){Q.isScene!==!0&&(Q=Rt),z.resetTextureUnits();const xt=Q.fog,At=ct.isMeshStandardMaterial?Q.environment:null,bt=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Eo,Ut=(ct.isMeshStandardMaterial?at:R).get(ct.envMap||At),$t=ct.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,se=!!ot.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Qt=!!ot.morphAttributes.position,Ue=!!ot.morphAttributes.normal,Le=!!ot.morphAttributes.color;let Ze=Rs;ct.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ze=w.toneMapping);const qe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ee=qe!==void 0?qe.length:0,jt=qt.get(ct),nn=M.state.lights;if(j===!0&&(pt===!0||D!==A)){const Ln=D===A&&ct.id===C;St.setState(ct,D,Ln)}let Re=!1;ct.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==nn.state.version||jt.outputColorSpace!==bt||J.isBatchedMesh&&jt.batching===!1||!J.isBatchedMesh&&jt.batching===!0||J.isBatchedMesh&&jt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&jt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&jt.instancing===!1||!J.isInstancedMesh&&jt.instancing===!0||J.isSkinnedMesh&&jt.skinning===!1||!J.isSkinnedMesh&&jt.skinning===!0||J.isInstancedMesh&&jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&jt.instancingMorph===!1&&J.morphTexture!==null||jt.envMap!==Ut||ct.fog===!0&&jt.fog!==xt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==St.numPlanes||jt.numIntersection!==St.numIntersection)||jt.vertexAlphas!==$t||jt.vertexTangents!==se||jt.morphTargets!==Qt||jt.morphNormals!==Ue||jt.morphColors!==Le||jt.toneMapping!==Ze||jt.morphTargetsCount!==Ee)&&(Re=!0):(Re=!0,jt.__version=ct.version);let Rn=jt.currentProgram;Re===!0&&(Rn=ma(ct,Q,J));let $e=!1,Xn=!1,Ya=!1;const We=Rn.getUniforms(),dn=jt.uniforms;if(Ct.useProgram(Rn.program)&&($e=!0,Xn=!0,Ya=!0),ct.id!==C&&(C=ct.id,Xn=!0),$e||A!==D){Ct.buffers.depth.getReversed()?(ut.copy(D.projectionMatrix),v1(ut),M1(ut),We.setValue(k,"projectionMatrix",ut)):We.setValue(k,"projectionMatrix",D.projectionMatrix),We.setValue(k,"viewMatrix",D.matrixWorldInverse);const On=We.map.cameraPosition;On!==void 0&&On.setValue(k,kt.setFromMatrixPosition(D.matrixWorld)),Jt.logarithmicDepthBuffer&&We.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&We.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,Xn=!0,Ya=!0)}if(J.isSkinnedMesh){We.setOptional(k,J,"bindMatrix"),We.setOptional(k,J,"bindMatrixInverse");const Ln=J.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),We.setValue(k,"boneTexture",Ln.boneTexture,z))}J.isBatchedMesh&&(We.setOptional(k,J,"batchingTexture"),We.setValue(k,"batchingTexture",J._matricesTexture,z),We.setOptional(k,J,"batchingIdTexture"),We.setValue(k,"batchingIdTexture",J._indirectTexture,z),We.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&We.setValue(k,"batchingColorTexture",J._colorsTexture,z));const yn=ot.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ae.update(J,ot,Rn),(Xn||jt.receiveShadow!==J.receiveShadow)&&(jt.receiveShadow=J.receiveShadow,We.setValue(k,"receiveShadow",J.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(dn.envMap.value=Ut,dn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Q.environment!==null&&(dn.envMapIntensity.value=Q.environmentIntensity),Xn&&(We.setValue(k,"toneMappingExposure",w.toneMappingExposure),jt.needsLights&&Xl(dn,Ya),xt&&ct.fog===!0&&Ot.refreshFogUniforms(dn,xt),Ot.refreshMaterialUniforms(dn,ct,q,et,M.state.transmissionRenderTarget[D.id]),Xu.upload(k,Xa(jt),dn,z)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Xu.upload(k,Xa(jt),dn,z),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&We.setValue(k,"center",J.center),We.setValue(k,"modelViewMatrix",J.modelViewMatrix),We.setValue(k,"normalMatrix",J.normalMatrix),We.setValue(k,"modelMatrix",J.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const Ln=ct.uniformsGroups;for(let On=0,fr=Ln.length;On<fr;On++){const ga=Ln[On];Y.update(ga,Rn),Y.bind(ga,Rn)}}return Rn}function Xl(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function Do(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,Q,ot){const ct=qt.get(D);ct.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),qt.get(D.texture).__webglTexture=Q,qt.get(D.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ot,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Q){const ot=qt.get(D);ot.__webglFramebuffer=Q,ot.__useDefaultFramebuffer=Q===void 0};const Us=k.createFramebuffer();this.setRenderTarget=function(D,Q=0,ot=0){I=D,N=Q,L=ot;let ct=!0,J=null,xt=!1,At=!1;if(D){const Ut=qt.get(D);if(Ut.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(k.FRAMEBUFFER,null),ct=!1;else if(Ut.__webglFramebuffer===void 0)z.setupRenderTarget(D);else if(Ut.__hasExternalTextures)z.rebindTextures(D,qt.get(D.texture).__webglTexture,qt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Qt=D.depthTexture;if(Ut.__boundDepthTexture!==Qt){if(Qt!==null&&qt.has(Qt)&&(D.width!==Qt.image.width||D.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(D)}}const $t=D.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);const se=qt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(se[Q])?J=se[Q][ot]:J=se[Q],xt=!0):D.samples>0&&z.useMultisampledRTT(D)===!1?J=qt.get(D).__webglMultisampledFramebuffer:Array.isArray(se)?J=se[ot]:J=se,H.copy(D.viewport),tt.copy(D.scissor),$=D.scissorTest}else H.copy(Et).multiplyScalar(q).floor(),tt.copy(Wt).multiplyScalar(q).floor(),$=te;if(ot!==0&&(J=Us),Ct.bindFramebuffer(k.FRAMEBUFFER,J)&&ct&&Ct.drawBuffers(D,J),Ct.viewport(H),Ct.scissor(tt),Ct.setScissorTest($),xt){const Ut=qt.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut.__webglTexture,ot)}else if(At){const Ut=qt.get(D.texture),$t=Q;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.__webglTexture,ot,$t)}else if(D!==null&&ot!==0){const Ut=qt.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,ot)}C=-1},this.readRenderTargetPixels=function(D,Q,ot,ct,J,xt,At){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),bt){Ct.bindFramebuffer(k.FRAMEBUFFER,bt);try{const Ut=D.texture,$t=Ut.format,se=Ut.type;if(!Jt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-ct&&ot>=0&&ot<=D.height-J&&k.readPixels(Q,ot,ct,J,fe.convert($t),fe.convert(se),xt)}finally{const Ut=I!==null?qt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(D,Q,ot,ct,J,xt,At){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),bt)if(Q>=0&&Q<=D.width-ct&&ot>=0&&ot<=D.height-J){Ct.bindFramebuffer(k.FRAMEBUFFER,bt);const Ut=D.texture,$t=Ut.format,se=Ut.type;if(!Jt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.bufferData(k.PIXEL_PACK_BUFFER,xt.byteLength,k.STREAM_READ),k.readPixels(Q,ot,ct,J,fe.convert($t),fe.convert(se),0);const Ue=I!==null?qt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,Ue);const Le=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _1(k,Le,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,xt),k.deleteBuffer(Qt),k.deleteSync(Le),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Q=null,ot=0){const ct=Math.pow(2,-ot),J=Math.floor(D.image.width*ct),xt=Math.floor(D.image.height*ct),At=Q!==null?Q.x:0,bt=Q!==null?Q.y:0;z.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,ot,0,0,At,bt,J,xt),Ct.unbindTexture()};const tf=k.createFramebuffer(),Yl=k.createFramebuffer();this.copyTextureToTexture=function(D,Q,ot=null,ct=null,J=0,xt=null){xt===null&&(J!==0?(ku("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=J,J=0):xt=0);let At,bt,Ut,$t,se,Qt,Ue,Le,Ze;const qe=D.isCompressedTexture?D.mipmaps[xt]:D.image;if(ot!==null)At=ot.max.x-ot.min.x,bt=ot.max.y-ot.min.y,Ut=ot.isBox3?ot.max.z-ot.min.z:1,$t=ot.min.x,se=ot.min.y,Qt=ot.isBox3?ot.min.z:0;else{const yn=Math.pow(2,-J);At=Math.floor(qe.width*yn),bt=Math.floor(qe.height*yn),D.isDataArrayTexture?Ut=qe.depth:D.isData3DTexture?Ut=Math.floor(qe.depth*yn):Ut=1,$t=0,se=0,Qt=0}ct!==null?(Ue=ct.x,Le=ct.y,Ze=ct.z):(Ue=0,Le=0,Ze=0);const Ee=fe.convert(Q.format),jt=fe.convert(Q.type);let nn;Q.isData3DTexture?(z.setTexture3D(Q,0),nn=k.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(z.setTexture2DArray(Q,0),nn=k.TEXTURE_2D_ARRAY):(z.setTexture2D(Q,0),nn=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Q.unpackAlignment);const Re=k.getParameter(k.UNPACK_ROW_LENGTH),Rn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),$e=k.getParameter(k.UNPACK_SKIP_PIXELS),Xn=k.getParameter(k.UNPACK_SKIP_ROWS),Ya=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,qe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,qe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),k.pixelStorei(k.UNPACK_SKIP_ROWS,se),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Qt);const We=D.isDataArrayTexture||D.isData3DTexture,dn=Q.isDataArrayTexture||Q.isData3DTexture;if(D.isDepthTexture){const yn=qt.get(D),Ln=qt.get(Q),On=qt.get(yn.__renderTarget),fr=qt.get(Ln.__renderTarget);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,On.__webglFramebuffer),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,fr.__webglFramebuffer);for(let ga=0;ga<Ut;ga++)We&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(D).__webglTexture,J,Qt+ga),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(Q).__webglTexture,xt,Ze+ga)),k.blitFramebuffer($t,se,At,bt,Ue,Le,At,bt,k.DEPTH_BUFFER_BIT,k.NEAREST);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||qt.has(D)){const yn=qt.get(D),Ln=qt.get(Q);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,tf),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,Yl);for(let On=0;On<Ut;On++)We?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yn.__webglTexture,J,Qt+On):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yn.__webglTexture,J),dn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ln.__webglTexture,xt,Ze+On):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ln.__webglTexture,xt),J!==0?k.blitFramebuffer($t,se,At,bt,Ue,Le,At,bt,k.COLOR_BUFFER_BIT,k.NEAREST):dn?k.copyTexSubImage3D(nn,xt,Ue,Le,Ze+On,$t,se,At,bt):k.copyTexSubImage2D(nn,xt,Ue,Le,$t,se,At,bt);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else dn?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(nn,xt,Ue,Le,Ze,At,bt,Ut,Ee,jt,qe.data):Q.isCompressedArrayTexture?k.compressedTexSubImage3D(nn,xt,Ue,Le,Ze,At,bt,Ut,Ee,qe.data):k.texSubImage3D(nn,xt,Ue,Le,Ze,At,bt,Ut,Ee,jt,qe):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,xt,Ue,Le,At,bt,Ee,jt,qe.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,xt,Ue,Le,qe.width,qe.height,Ee,qe.data):k.texSubImage2D(k.TEXTURE_2D,xt,Ue,Le,At,bt,Ee,jt,qe);k.pixelStorei(k.UNPACK_ROW_LENGTH,Re),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,$e),k.pixelStorei(k.UNPACK_SKIP_ROWS,Xn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ya),xt===0&&Q.generateMipmaps&&k.generateMipmap(nn),Ct.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,ot=null,ct=null,J=0){return ku('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Q,ot,ct,J)},this.initRenderTarget=function(D){qt.get(D).__webglFramebuffer===void 0&&z.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?z.setTextureCube(D,0):D.isData3DTexture?z.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?z.setTexture2DArray(D,0):z.setTexture2D(D,0),Ct.unbindTexture()},this.resetState=function(){N=0,L=0,I=null,Ct.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}const LM={type:"change"},_m={type:"start"},py={type:"end"},Pu=new Qu,OM=new Ts,FR=Math.cos(70*$p.DEG2RAD),xn=new X,ri=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rp=1e-6;class HR extends eT{constructor(e,i=null){super(e,i),this.state=Ye.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:go.ROTATE,MIDDLE:go.DOLLY,RIGHT:go.PAN},this.touches={ONE:ho.ROTATE,TWO:ho.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Ii,this._lastTargetPosition=new X,this._quat=new Ii().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new oM,this._sphericalDelta=new oM,this._scale=1,this._panOffset=new X,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new X,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VR.bind(this),this._onPointerDown=GR.bind(this),this._onPointerUp=kR.bind(this),this._onContextMenu=KR.bind(this),this._onMouseWheel=qR.bind(this),this._onKeyDown=WR.bind(this),this._onTouchStart=jR.bind(this),this._onTouchMove=ZR.bind(this),this._onMouseDown=XR.bind(this),this._onMouseMove=YR.bind(this),this._interceptControlDown=QR.bind(this),this._interceptControlUp=JR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(LM),this.update(),this.state=Ye.NONE}update(e=null){const i=this.object.position;xn.copy(i).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ri:s>Math.PI&&(s-=ri),l<-Math.PI?l+=ri:l>Math.PI&&(l-=ri),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),i.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=xn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new X(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new X(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Pu.origin.copy(this.object.position),Pu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pu.direction))<FR?this.object.lookAt(this.target):(OM.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pu.intersectPlane(OM,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>rp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rp||this._lastTargetPosition.distanceToSquared(this.target)>rp?(this.dispatchEvent(LM),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ri/60*this.autoRotateSpeed*e:ri/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){xn.setFromMatrixColumn(i,0),xn.multiplyScalar(-e),this._panOffset.add(xn)}_panUp(e,i){this.screenSpacePanning===!0?xn.setFromMatrixColumn(i,1):(xn.setFromMatrixColumn(i,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(e),this._panOffset.add(xn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;xn.copy(l).sub(this.target);let f=xn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/i.clientHeight),this._rotateUp(ri*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/i.clientHeight),this._rotateUp(ri*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new pe,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function GR(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function VR(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function kR(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(py),this.state=Ye.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function XR(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case go.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ye.DOLLY;break;case go.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}break;case go.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(_m)}function YR(o){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function qR(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(o.preventDefault(),this.dispatchEvent(_m),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(py))}function WR(o){this.enabled!==!1&&this._handleKeyDown(o)}function jR(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case ho.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ye.TOUCH_ROTATE;break;case ho.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case ho.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ye.TOUCH_DOLLY_PAN;break;case ho.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(_m)}function ZR(o){switch(this._trackPointer(o),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ye.NONE}}function KR(o){this.enabled!==!1&&o.preventDefault()}function QR(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function JR(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Il=Math.PI*(3-Math.sqrt(5)),ln=Math.PI*2;function ci(o,e,i){return Math.max(e,Math.min(i,o))}function Wi(o,e,i){return o+(e-o)*i}function Me(o,e,i){const s=ci((i-o)/(e-o),0,1);return s*s*(3-2*s)}function Lt(o,e,i){return{r:o/255,g:e/255,b:i/255}}function _e(o,e,i){const s=ci(i,0,1);return{r:o.r+(e.r-o.r)*s,g:o.g+(e.g-o.g)*s,b:o.b+(e.b-o.b)*s}}function hi(o,e){return{r:ci(o.r*e,0,1),g:ci(o.g*e,0,1),b:ci(o.b*e,0,1)}}class Ei{constructor(){Bt(this,"positions",[]);Bt(this,"colors",[]);Bt(this,"semanticIds",[]);Bt(this,"indices",[])}addVertex(e,i,s,l,f){const h=this.positions.length/3;return this.positions.push(e,i,s),this.colors.push(l.r,l.g,l.b),this.semanticIds.push(f),h}addQuad(e,i,s,l,f=!1){this.indices.push(e,i,s,e,s,l),f&&this.indices.push(e,s,i,e,l,s)}addTriangle(e,i,s){this.indices.push(e,i,s)}addSheet(e,i,s,l){const f=this.positions.length/3;for(let h=0;h<e;h++){const d=e>1?h/(e-1):0;for(let p=0;p<i;p++){const g=i>1?p/(i-1)*2-1:0,_=l(d,g);this.addVertex(_.x,_.y,_.z,_.color,s)}}for(let h=0;h<e-1;h++)for(let d=0;d<i-1;d++){const p=f+h*i+d,g=p+1,_=f+(h+1)*i+(d+1),m=f+(h+1)*i+d;this.addQuad(p,g,_,m,!1)}}addTube(e,i,s,l,f){if(e.length<2)return;const h=this.positions.length/3,d=new X,p=new X,g=new X,_=new X(0,1,0),m=new X(1,0,0);for(let v=0;v<e.length;v++){const S=e[v];v===0?d.subVectors(e[1],e[0]).normalize():v===e.length-1?d.subVectors(e[v],e[v-1]).normalize():d.subVectors(e[v+1],e[v-1]).normalize();const E=Math.abs(d.dot(_))>.92?m:_;p.crossVectors(d,E).normalize(),g.crossVectors(d,p).normalize();const T=i[v],x=s[v];for(let M=0;M<l;M++){const O=M/l*ln,P=Math.cos(O)*T,w=Math.sin(O)*T;this.addVertex(S.x+p.x*P+g.x*w,S.y+p.y*P+g.y*w,S.z+p.z*P+g.z*w,x,f)}}for(let v=0;v<e.length-1;v++)for(let S=0;S<l;S++){const E=(S+1)%l,T=h+v*l+S,x=h+v*l+E,M=h+(v+1)*l+E,O=h+(v+1)*l+S;this.addQuad(T,x,M,O,!1)}}addEllipsoid(e,i,s,l,f,h,d,p,g,_=6,m=8,v=0,S=0){const E=this.positions.length/3,T=Math.cos(v),x=Math.sin(v),M=Math.cos(S),O=Math.sin(S);for(let w=0;w<=_;w++){const F=w/_,N=F*Math.PI,L=Math.sin(N),I=Math.cos(N),C=_e(d,p,F);for(let A=0;A<=m;A++){const H=A/m*ln;let tt=l*L*Math.cos(H),$=f*I,rt=h*L*Math.sin(H);const lt=tt*T-$*x,G=tt*x+$*T,et=lt*M+rt*O,q=-lt*O+rt*M;this.addVertex(e+et,i+G,s+q,C,g)}}const P=m+1;for(let w=0;w<_;w++)for(let F=0;F<m;F++){const N=E+w*P+F,L=N+1,I=N+P+1,C=N+P;this.addQuad(N,C,I,L,!1)}}build(){const e=new ha;return e.setAttribute("position",new fa(this.positions,3)),e.setAttribute("color",new fa(this.colors,3)),e.setAttribute("aSemanticId",new fa(this.semanticIds,1)),e.setIndex(this.indices),e.computeVertexNormals(),e}}function Ro(o,e,i=.042,s=.054,l=.05){const f=Math.max(1.22,Math.min(1.42,e*1.85)),h=10,d=[],p=[],g=[],_=Lt(104,168,82),m=Lt(64,128,56),v=Lt(38,86,38);for(let x=0;x<=h;x++){const M=x/h;d.push(new X(Math.sin(M*Math.PI*.85)*l*1.4,-M*f,Math.cos(M*Math.PI*.7)*Math.abs(l)*.45)),p.push(Wi(i*1.25,s*1.25,M)),g.push(M<.5?_e(_,m,M*2):_e(m,v,(M-.5)*2))}o.addTube(d,p,g,6,10);const S=Lt(44,102,46),E=Lt(102,168,78),T=[{t:.34,angle:.45,len:.42,wid:.13},{t:.58,angle:-2.4,len:.38,wid:.12}];for(const x of T){const M=Math.min(h,Math.round(x.t*h)),O=d[M],P=Math.cos(x.angle),w=Math.sin(x.angle);o.addSheet(6,5,10,(F,N)=>{const L=x.wid*Math.sin(Math.pow(F,.65)*Math.PI),I=F*x.len,C=F*.16-.08*Me(.5,1,F),A=N*L;return{x:O.x+I*P-A*w,y:O.y+C,z:O.z+I*w+A*P,color:_e(S,E,Me(.1,.9,F))}})}}function PM(o,e,i){if(o<=e[0])return i[0];const s=e.length-1;if(o>=e[s])return i[s];for(let l=0;l<s;l++)if(o>=e[l]&&o<=e[l+1]){const f=(o-e[l])/(e[l+1]-e[l]);return i[l]+(i[l+1]-i[l])*f}return i[s]}function $R(){const o=new Ei,e=Lt(134,78,98),i=Lt(228,176,194),s=Lt(255,226,232),l=[0,.09,.19,.34,.62,.86,1],f=[.72,.64,.35,.68,1.36,2.08,2.34],h=[-3.12,-2.72,-2.12,-1.38,-.35,.56,1.06],d=[{corners:5,turn:.18,gap:0},{corners:6,turn:.72,gap:.12}],p=38,g=88;for(let I=0;I<d.length;I++){const{corners:C,turn:A,gap:H}=d[I],tt=o.positions.length/3;for(let rt=0;rt<p;rt++){const lt=rt/(p-1);for(let G=0;G<=g;G++){const et=G/g*ln,q=Math.abs(((et/ln*C+A)%1+1)%1*2-1),mt=lt*(.84+(.24-.04*I)*Math.pow(q,1.2)),vt=Math.sin(et*C*3+1.4*I)+.5*Math.sin(et*C*5+2);let Et=PM(mt,l,f)+H*Me(.2,.82,mt);Et=Et*(1+.042*vt*Me(.02,.35,mt)*(1-.42*mt)+.05*vt*Me(.16,0,mt));const Wt=-.62*Me(.38,1,mt)*Math.max(0,Math.cos(et)),te=PM(mt,l,h)-.08*I*Me(.3,.9,mt)+Wt,U=Et*Math.sin(et),j=Et*Math.cos(et),pt=.42*Math.exp(-Math.pow((mt-.19)/.065,2)),ut=ci(.58+.11*vt+.24*Me(.32,1,lt)-pt,0,1);let Tt=_e(e,i,ut);Tt=_e(Tt,s,.72*Me(.94,.995,lt)),o.addVertex(U,te,j,Tt,Se.PAPER)}}const $=g+1;for(let rt=0;rt<p-1;rt++)for(let lt=0;lt<g;lt++){const G=tt+rt*$+lt,et=G+1,q=G+$+1,mt=G+$;o.addQuad(G,et,q,mt,!1)}}const _=new Ei,m=Lt(166,146,156),v=Lt(224,210,218),S=Lt(252,246,250),E=-2.12,T=40,x=.22,M=_.positions.length/3;for(let I=0;I<=4;I++){const C=I/4,A=E+(C-.5)*x,H=.03*Math.sin(C*Math.PI),tt=_e(m,S,.35+.55*Math.sin(C*Math.PI));for(let $=0;$<=T;$++){const rt=$/T*ln,lt=.42+H+.015*Math.sin(rt*4);_.addVertex(lt*Math.sin(rt),A,lt*Math.cos(rt),tt,Se.RIBBON)}}for(let I=0;I<4;I++)for(let C=0;C<T;C++){const A=M+I*(T+1)+C;_.addQuad(A,A+1,A+T+2,A+T+1,!1)}_.addEllipsoid(0,E,.52,.16,.15,.13,S,m,Se.RIBBON,6,8);for(const I of[-1,1])_.addSheet(20,7,Se.RIBBON,(C,A)=>{const H=C*ln,$=I*(.1+.56*Math.sin(H*.5)*(1+.16*Math.sin(H))),rt=E+.25*Math.sin(H)*(.72+.28*Math.sin(C*Math.PI)),lt=.52+.18*Math.sin(H*.5)+.08*Math.cos(H),G=.15*(.52+.48*Math.sin(C*Math.PI)),et=.42+.58*Math.pow(Math.sin(C*Math.PI),.7),q=hi(_e(v,S,et),.96+.08*(1-Math.abs(A)));return{x:$,y:rt+A*G*.65,z:lt+A*G*.75,color:q}});const O=[{side:-1,len:1.18,spread:.56,wave:.12},{side:1,len:1.04,spread:.44,wave:-.1}];for(const I of O)_.addSheet(16,6,Se.RIBBON,(C,A)=>{const H=.12*(1+.18*C),tt=I.side*(.08+C*I.spread+Math.sin(C*4.5)*.05)+A*H,$=E-.04-C*I.len,rt=.54+Math.sin(C*3.8)*I.wave+C*.1,lt=_e(v,S,.42+.5*Math.cos(C*3.2)*.5+.25);return{x:tt,y:$,z:rt,color:hi(lt,.96+.08*(1-Math.abs(A)))}});const P=new Ei,w=Lt(104,174,82),F=Lt(62,128,56),N=Lt(138,186,98),L=30;for(let I=0;I<L;I++){const A=I/L*ln+I%3*.17,H=I<12?.45:.92,tt=(.38+I%5*.24)*H,$=.08+I%4*.055,rt=.22+I%5*.085,lt=.48,G=.65+I%4*.26,et=-2.92-I%4*.04,q=[],mt=[],vt=[],Et=10;for(let Wt=0;Wt<=Et;Wt++){const te=Wt/Et,U=et+(G-et)*te,j=A+(te-.34)*lt;let pt;if(te<.34){const ut=te/.34;pt=rt+($-rt)*Me(0,1,ut)}else{const ut=(te-.34)/.66;pt=$+(tt-$)*Math.pow(ut,1.15)}q.push(new X(Math.cos(j)*pt,U,Math.sin(j)*pt)),mt.push(.052-.012*te),te<.14?vt.push(_e(N,F,te/.14)):vt.push(_e(F,w,Me(.25,.95,te)))}P.addTube(q,mt,vt,6,Se.FOLIAGE)}return{paperGeometry:o.build(),ribbonGeometry:_.build(),stemsGeometry:P.build()}}function zM(o){const e=new Ei,i=Lt(86,204,255),s=Lt(24,118,248),l=Lt(14,52,162),f=Lt(14,22,46),h=Lt(228,244,255);return e.addSheet(10,10,Se.BUTTERFLY,(d,p)=>{const g=.62*d,_=(.14+.3*Math.sin(Math.pow(d,.65)*Math.PI))*(.65+.35*d),m=o*g,v=-.04-d*.22-p*_*.85,S=.04*Math.sin(d*Math.PI)+.015*(1-p*p),E=Math.max(d,Math.abs(p)*.92);let T=_e(i,s,Me(.12,.68,d));return T=_e(T,l,Me(.62,.86,E)),T=_e(T,f,Me(.84,.98,E)),d>.84&&d<.95&&Math.abs(Math.sin(p*10))>.88&&(T=h),{x:m,y:S,z:v,color:hi(T,1.05)}}),e.addSheet(9,8,Se.BUTTERFLY,(d,p)=>{const g=.44*d,_=.24*Math.sin(Math.pow(d,.68)*Math.PI),m=o*g*.92,v=.12+d*.24+p*_*.72,S=.02*Math.sin(d*Math.PI),E=Math.max(d,Math.abs(p)*.9);let T=_e(i,s,Me(.15,.68,d));return T=_e(T,l,Me(.64,.86,E)),T=_e(T,f,Me(.85,.98,E)),{x:m,y:S,z:v,color:hi(T,1.02)}}),e.build()}function tC(){const o=new Ei,e=Lt(36,56,98),i=Lt(14,20,38);return o.addEllipsoid(0,0,0,.042,.042,.24,e,i,Se.BUTTERFLY,5,6),o.addEllipsoid(0,.01,-.25,.045,.04,.045,Lt(58,128,224),i,Se.BUTTERFLY,4,5),o.build()}function op(o){const e=new Ha,i=new Ha;i.rotation.y=Math.PI;const s=new Gn(tC(),o),l=new Gn(zM(-1),o),f=new Gn(zM(1),o);return i.add(s,l,f),e.add(i),{group:e,leftWing:l,rightWing:f}}const eC=.86,nC=.34;function iC(){const o=new Ei;o.addEllipsoid(0,.05,0,.16,.095,.16,Lt(255,214,52),Lt(212,146,18),Se.DAISY,6,10);const e=18,i=Lt(238,232,206),s=Lt(254,254,255);for(let l=0;l<e;l++){const f=l/e*ln,h=Math.cos(f),d=Math.sin(f),p=.035*Math.sin(l*3.1);o.addSheet(6,5,Se.DAISY,(g,_)=>{const m=.056*Math.sin(Math.pow(g,.58)*Math.PI),v=.13+g*.42,S=.05+.04*Math.sin(g*Math.PI*.7)-.055*Me(.55,1,g)+p*g,E=v,T=_*m,x=hi(_e(i,s,Me(.05,.45,g)),.94+.06*g);return{x:E*h-T*d,y:S,z:E*d+T*h,color:x}})}return Ro(o,.68,.022,.028,-.02),o.build()}function aC(){const o=new Ei,e=Lt(24,72,34),i=Lt(52,118,56),s=Lt(104,166,84),l=[{angle:0,len:.92,wid:.28,pitch:.32,yOff:0},{angle:.68,len:.72,wid:.22,pitch:.42,yOff:-.05},{angle:-.68,len:.72,wid:.22,pitch:.42,yOff:-.05}];for(const f of l){const h=Math.cos(f.angle),d=Math.sin(f.angle);o.addSheet(9,7,Se.FOLIAGE,(p,g)=>{const _=f.wid*Math.sin(Math.pow(p,.68)*Math.PI),m=p*f.len,v=f.yOff+Math.sin(p*Math.PI*.8)*.16+p*f.pitch-.18*Me(.55,1,p)+.03*Math.abs(g),S=g*_,E=m*h-S*d,T=m*d+S*h,x=1-Me(0,.28,Math.abs(g));let M=_e(e,i,Me(.05,.75,p));return M=_e(M,s,x*.35+Me(.7,1,p)*.25),M=hi(M,.85+.18*(1-Math.abs(g)*.5)),{x:E,y:v,z:T,color:M}})}return o.build()}function sC(){const o=new Ei,e=Lt(78,126,224),i=Lt(138,192,252),s=Lt(162,152,246),l=Lt(242,248,255),f=32,h=.42,d=new X(0,1,0),p=new X,g=new X,_=new X;for(let m=0;m<f;m++){const v=(m+.5)/f,S=Math.acos(1-v*.88),E=m*Il;p.set(Math.sin(S)*Math.cos(E),Math.cos(S),Math.sin(S)*Math.sin(E)).normalize();const T=Math.abs(p.dot(d))>.94?new X(1,0,0):d;g.crossVectors(p,T).normalize(),_.crossVectors(g,p).normalize();const x=p.x*h,M=p.y*h*.82+.14,O=p.z*h,P=(Math.sin(m*2.3)+1)*.5,w=_e(i,s,P*.65),F=_e(e,w,.5+.4*p.y),N=m*.7;for(let L=0;L<4;L++){const I=L/4*ln+N,C=Math.cos(I),A=Math.sin(I),H=.135,tt=.068,$=o.addVertex(x,M,O,l,Se.HYDRANGEA),rt=H*.58,lt=-.02,G=(vt,Et,Wt,te)=>{const U=vt*C-Wt*A,j=vt*A+Wt*C;return o.addVertex(x+g.x*U+p.x*Et+_.x*j,M+g.y*U+p.y*Et+_.y*j,O+g.z*U+p.z*Et+_.z*j,te,Se.HYDRANGEA)},et=G(rt,.015,-tt,hi(w,.96)),q=G(H,lt,0,F),mt=G(rt,.015,tt,hi(w,1.04));o.addQuad($,et,q,mt,!1)}}return Ro(o,.65,.03,.04,-.02),o.build()}function rC(){const o=new Ei,e=[],i=[],s=[],l=Lt(44,92,46),f=Lt(112,168,98);for(let _=0;_<=10;_++){const m=_/10;e.push(new X(Math.sin(m*2.1)*.05,-1.55+m*2.35,Math.cos(m*1.4)*.03)),i.push(.042*(1-.45*m)),s.push(_e(l,f,m))}o.addTube(e,i,s,6,Se.FOLIAGE);const h=Lt(104,62,176),d=Lt(164,118,236),p=Lt(216,188,255),g=34;for(let _=0;_<g;_++){const m=_/(g-1),v=.04+m*.78,S=1-.62*Me(.45,1,m),E=_*Il*1.3,T=(.048+.03*(_%3===0?1:.4))*S,x=Math.sin((m*.65+.35)*2.1)*.04+Math.cos(E)*T,M=Math.cos((m*.65+.35)*1.4)*.02+Math.sin(E)*T,O=_e(d,p,.35+.55*m),P=hi(_e(h,d,m*.6),.9),w=(.068+.018*Math.sin(_*1.7))*S;o.addEllipsoid(x,v,M,w*.76,w*1.25,w*.76,O,P,Se.LAVENDER,4,5,.32*Math.cos(E),E)}return o.build()}function oC(){const o=new Ei,e=Lt(164,198,94),i=Lt(206,36,118),s=Lt(242,92,162),l=Lt(252,245,249),f=Lt(118,14,58),h=6,d=14,p=9;for(let E=0;E<h;E++){const T=E%2===0,x=E/h*ln,M=T?1.08:1.02,O=T?.34:.28,P=T?.04:-.02,w=Math.cos(x),F=Math.sin(x);o.addSheet(d,p,Se.LILY,(N,L)=>{const I=Math.sin(Math.pow(N,.72)*Math.PI)*(1-.12*N),C=O*I,A=.06+N*M*(.86+.14*Me(.4,1,N)),H=.34*Math.sin(N*Math.PI*.78)-.26*Me(.55,1,N)+P*(1-N),tt=.055*(1-L*L)*Math.sin(N*Math.PI),$=.018*Math.sin(N*14+E)*L*L*Me(.25,.9,N),rt=A,lt=H+tt+$,G=L*C,et=rt*w-G*F,q=rt*F+G*w,mt=Math.abs(L),vt=Me(.52,.92,mt)+Me(.84,1,N)*.7;let Et=_e(i,s,Me(.15,.72,N));return Et=_e(e,Et,Me(.06,.26,N)),Et=_e(Et,l,Math.min(1,vt)),N>.18&&N<.68&&mt<.56&&Math.sin(N*57.3+L*43.1+E*11.7)*Math.cos(N*31.7-L*29.3)>.62&&(Et=_e(Et,f,.72)),Et=hi(Et,.82+.22*Me(0,.5,N)),{x:et,y:lt,z:q,color:Et}})}const g=Lt(165,202,108),_=Lt(232,236,198),m=Lt(214,104,34),v=Lt(148,52,16);for(let E=0;E<6;E++){const T=E/6*ln+Math.PI/6,x=Math.cos(T),M=Math.sin(T),O=[],P=[],w=[];for(let N=0;N<=5;N++){const L=N/5,I=.04+L*.34+.08*L*L,C=.04+L*.44-.06*L*L;O.push(new X(I*x,C,I*M)),P.push(.015*(1-.35*L)),w.push(_e(g,_,L))}o.addTube(O,P,w,5,Se.LILY);const F=O[O.length-1];o.addEllipsoid(F.x,F.y+.015,F.z,.068,.026,.028,m,v,Se.LILY,5,6,.35,T)}const S=[new X(0,0,0),new X(.02,.26,.01),new X(.04,.52,.02)];return o.addTube(S,[.022,.016,.014],[Lt(132,178,86),Lt(164,206,114),Lt(208,128,162)],5,Se.LILY),o.addEllipsoid(.04,.54,.02,.04,.032,.04,Lt(176,62,112),Lt(120,36,76),Se.LILY,4,6),Ro(o,.72,.032,.042,.03),o.build()}const lC={blush:{dark:Lt(138,48,72),mid:Lt(208,108,134),light:Lt(248,198,210)},crimson:{dark:Lt(92,12,28),mid:Lt(186,26,56),light:Lt(242,84,112)},cream:{dark:Lt(166,124,96),mid:Lt(224,194,168),light:Lt(252,240,224)}};function lp(o="blush"){const e=new Ei,{dark:i,mid:s,light:l}=lC[o],f=19,h=.62,d=8,p=8;for(let m=0;m<f;m++){const v=m/(f-1),S=h*(.82+.34*v),E=1.32-.46*v,T=(5+62*Math.pow(v,1.15))*Math.PI/180,x=Math.sin(T),M=Math.cos(T);e.addSheet(d,p,Se.ROSE,(O,P)=>{const w=.22+O*.78,F=.52*v*Me(.58,1,w),N=1-.22*Math.pow(Math.abs(P),2.5);let L=.03+.1*v+S*w*N*x*.84+.11*F;L+=.025*P*(1-.4*v);const I=S*w*N*M*(1-.1*v)-.095*F+.055*(1-v),C=Il*m+P*E,A=L*Math.cos(C),H=L*Math.sin(C),tt=Me(.32,1,w)*(.72+.28*v)+.06*Math.sin(m*2.1);let $=tt<.55?_e(i,s,tt/.55):_e(s,l,(tt-.55)/.45);return $=_e($,l,.25*Me(.82,1,w)*v),$=hi($,.78+.28*v+.12*w),{x:A,y:I,z:H,color:$}})}const g=Lt(44,88,42),_=Lt(88,138,68);for(let m=0;m<5;m++){const v=m/5*ln,S=Math.cos(v),E=Math.sin(v);e.addSheet(5,4,Se.FOLIAGE,(T,x)=>{const M=.11*(1-T*.85),O=.05+T*.34,P=-.02+Math.sin(T*Math.PI*.6)*.06-T*.08,w=O,F=x*M;return{x:w*S-F*E,y:P,z:w*E+F*S,color:_e(g,_,T)}})}return Ro(e,.68,.028,.038,-.025),e.build()}function cC(){const o=new Ei,e=Lt(62,34,18),i=Lt(104,58,22),s=Lt(168,102,24),l=9,f=20,h=.34,d=o.positions.length/3;for(let v=0;v<=l;v++){const S=v/l,E=S*h,T=.12*Math.cos(S*Math.PI*.5)+.015*Math.sin(S*18),x=S<.65?_e(e,i,S/.65):_e(i,s,(S-.65)/.35);for(let M=0;M<=f;M++){const O=M/f*ln,P=.92+.12*Math.sin(v*7.3+M*3.1);o.addVertex(E*Math.cos(O),T,E*Math.sin(O),hi(x,P),Se.SUNFLOWER)}}const p=f+1;for(let v=0;v<l;v++)for(let S=0;S<f;S++){const E=d+v*p+S,T=E+1,x=E+p+1,M=E+p;o.addQuad(E,M,x,T,!1)}const g=Lt(224,134,18),_=Lt(252,198,28),m=Lt(255,228,78);for(let v=0;v<2;v++){const E=v*(Math.PI/20),T=v===0?.52:.46,x=v===0?-.02:.035;for(let M=0;M<20;M++){const O=M/20*ln+E,P=Math.cos(O),w=Math.sin(O),F=.03*Math.sin(M*2.7+v);o.addSheet(7,5,Se.SUNFLOWER,(N,L)=>{const I=.082*Math.sin(Math.pow(N,.65)*Math.PI),C=h*.88+N*T,A=x+.07*Math.sin(N*Math.PI*.85)-.08*Me(.6,1,N)+F*N+.018*(1-L*L),H=C,tt=L*I,$=N<.45?_e(g,_,N/.45):_e(_,m,(N-.45)/.55);return{x:H*P-tt*w,y:A,z:H*w+tt*P,color:hi($,v===0?.94:1.04)}})}}return Ro(o,.74,.038,.048,.02),o.build()}const uC={coral:{base:Lt(252,206,152),mid:Lt(242,102,114),rim:Lt(255,166,174)},lilac:{base:Lt(238,224,246),mid:Lt(186,112,224),rim:Lt(232,186,250)}};function IM(o="coral"){const e=new Ei,{base:i,mid:s,rim:l}=uC[o];for(let f=0;f<2;f++){const d=f*(Math.PI/3),p=f===0?.92:1.05,g=f===0?.72:.68;for(let _=0;_<3;_++){const m=_/3*ln+d;e.addSheet(10,9,Se.TULIP,(v,S)=>{const E=Math.sin(Math.pow(v,.62)*Math.PI),T=(.05+.28*Math.pow(Math.sin(v*Math.PI*.78),.85))*p+.025*(1-S*S)*E,x=v*g-.03*(1-Math.cos(S*1.1))*Me(.6,1,v),M=.86*(.35+.65*E),O=m+S*M;let P=v<.35?_e(i,s,v/.35):_e(s,l,Me(.35,1,v));return P=hi(P,.86+.18*(1-Math.abs(S)*.4)),{x:T*Math.cos(O),y:x,z:T*Math.sin(O),color:P}})}}return Ro(e,.76,.03,.036,.035),e.build()}function cp(o){const e={uTime:{value:0},uRevealY:{value:12},uDissolve:{value:0},uHighlight:{value:0}};return{material:new Ki({glslVersion:qu,side:(o==null?void 0:o.doubleSided)===!1?Va:ua,uniforms:e,vertexShader:`
      in vec3 color;
      in float aSemanticId;

      out vec3 vColor;
      out vec3 vWorldPos;
      out vec3 vWorldNormal;
      out float vSemanticId;

      void main() {
        vColor = color;
        vSemanticId = aSemanticId;

        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      precision highp float;

      uniform float uTime;
      uniform float uRevealY;
      uniform float uDissolve;
      uniform float uHighlight;

      in vec3 vColor;
      in vec3 vWorldPos;
      in vec3 vWorldNormal;
      in float vSemanticId;

      layout(location = 0) out vec4 gColor;
      layout(location = 1) out vec4 gMeta;

      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        float noise = hash3(floor(vWorldPos * 14.0));

        // Progressive bottom-to-top materialization during Act 1
        float revealEdge = vWorldPos.y + (noise - 0.5) * 0.65;
        if (revealEdge > uRevealY) {
          discard;
        }
        float revealGlow = smoothstep(uRevealY - 0.45, uRevealY, revealEdge) * step(uRevealY, 8.0);

        // Smooth particle dissolve (used on wrapping paper & ribbon when blooming into garden)
        if (uDissolve > 0.001) {
          float dissolveNoise = hash3(floor(vWorldPos * 11.0 + vec3(0.0, uDissolve * 2.0, 0.0)));
          float verticalBias = clamp((vWorldPos.y + 3.5) / 5.2, 0.0, 1.0) * 0.35;
          if (dissolveNoise * 0.72 + verticalBias < uDissolve * 1.12) {
            discard;
          }
        }

        // Studio botanical 3-point lighting
        vec3 N = normalize(vWorldNormal);
        if (!gl_FrontFacing) N = -N;

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 keyDir = normalize(vec3(0.42, 0.78, 0.62));
        vec3 fillDir = normalize(vec3(-0.68, 0.24, 0.48));
        vec3 backDir = normalize(vec3(0.0, 0.35, -0.92));

        float keyDiff = max(dot(N, keyDir), 0.0);
        float fillDiff = max(dot(N, fillDir), 0.0);
        float backTrans = pow(max(dot(-N, backDir), 0.0), 1.6) * 0.24;
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4) * 0.28;

        // Keep rich color saturation while sculpting clear 3D depth
        float lightLevel = 0.46 + keyDiff * 0.54 + fillDiff * 0.22 + backTrans;
        vec3 litColor = vColor * lightLevel + vColor * rim * 0.75 + vec3(0.06, 0.04, 0.05) * rim;

        // Luminous reveal front & subtle hover highlight
        litColor += vec3(0.58, 0.84, 1.0) * revealGlow * 0.7;
        litColor += vColor * uHighlight * 0.14;

        // Slightly boost butterfly iridescence
        if (vSemanticId > 10.5) {
          float shimmer = 0.14 + 0.12 * sin(uTime * 5.0 + vWorldPos.x * 4.0);
          litColor += vec3(0.12, 0.42, 0.88) * (rim + shimmer);
        }

        litColor = clamp(litColor, 0.0, 1.0);

        gColor = vec4(litColor, 1.0);
        gMeta = vec4(vSemanticId / 255.0, revealGlow, 0.0, 1.0);
      }
    `}),uniforms:e}}const up=" abcdefghijklmnopqrstuvwxyz[]_0123456789.*+:-",Mo=8,my=6,bl=24,Al=12;function fC(){const i=document.createElement("canvas");i.width=Mo*36,i.height=my*54;const s=i.getContext("2d");if(s){s.clearRect(0,0,i.width,i.height),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",s.font='600 34px "JetBrains Mono", "Consolas", "Courier New", monospace';for(let g=0;g<up.length;g++){const _=g%Mo,m=Math.floor(g/Mo),v=_*36+36*.5,S=m*54+54*.52;s.fillText(up[g],v,S)}}const l=new Z1(i);l.flipY=!1,l.minFilter=oi,l.magFilter=oi,l.generateMipmaps=!1,l.needsUpdate=!0;const f=new Array(Al).fill(" ");f[Se.PAPER]=tn.mosaicTokens.paper.toLowerCase(),f[Se.RIBBON]=tn.mosaicTokens.ribbon.toLowerCase(),f[Se.LILY]=tn.mosaicTokens.lily.toLowerCase(),f[Se.ROSE]=tn.mosaicTokens.rose.toLowerCase(),f[Se.SUNFLOWER]=tn.mosaicTokens.sunflower.toLowerCase(),f[Se.TULIP]=tn.mosaicTokens.tulip.toLowerCase(),f[Se.DAISY]=tn.mosaicTokens.daisy.toLowerCase(),f[Se.LAVENDER]=tn.mosaicTokens.lavender.toLowerCase(),f[Se.HYDRANGEA]=tn.mosaicTokens.hydrangea.toLowerCase(),f[Se.FOLIAGE]=tn.mosaicTokens.foliage.toLowerCase(),f[Se.BUTTERFLY]=tn.mosaicTokens.butterfly.toLowerCase();const h=new Uint8Array(bl*Al*4),d=new Array(Al).fill(1);for(let g=0;g<Al;g++){const _=f[g]||" ",m=Math.max(1,Math.min(bl,_.length));d[g]=m;for(let v=0;v<bl;v++){const S=_[v%m],E=Math.max(0,up.indexOf(S)),T=(g*bl+v)*4;h[T]=E,h[T+1]=0,h[T+2]=0,h[T+3]=255}}const p=new X1(h,bl,Al,zi,Zi);return p.flipY=!1,p.minFilter=Vn,p.magFilter=Vn,p.generateMipmaps=!1,p.needsUpdate=!0,{atlasTexture:l,tokenTexture:p,tokenLengths:d,dispose:()=>{l.dispose(),p.dispose()}}}function hC(o){const e=new tm,i=new ly(-1,1,1,-1,0,1);let s=1280,l=1,f=10.5;const h=new Ki({glslVersion:qu,depthTest:!1,depthWrite:!1,uniforms:{uColorTex:{value:null},uMetaTex:{value:null},uAtlasTex:{value:o.atlasTexture},uTokenTex:{value:o.tokenTexture},uTokenLens:{value:o.tokenLengths},uResolution:{value:new pe(1280,720)},uCellSize:{value:new pe(5.2,7.8)},uZoomFactor:{value:0}},vertexShader:`
      out vec2 vUv;
      void main() {
        vUv = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      precision highp float;

      uniform sampler2D uColorTex;
      uniform sampler2D uMetaTex;
      uniform sampler2D uAtlasTex;
      uniform sampler2D uTokenTex;
      uniform int uTokenLens[12];
      uniform vec2 uResolution;
      uniform vec2 uCellSize;
      uniform float uZoomFactor;

      in vec2 vUv;
      out vec4 fragColor;

      void main() {
        // Compute top-to-bottom pixel coordinate so characters stay right-side up
        vec2 fragPx = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y);
        vec2 cellCoord = floor(fragPx / uCellSize);
        vec2 localUv = fract(fragPx / uCellSize);

        // Center of this character cell in WebGL UV space (origin bottom-left)
        vec2 cellCenterPx = (cellCoord + 0.5) * uCellSize;
        vec2 sampleUv = vec2(
          cellCenterPx.x / uResolution.x,
          1.0 - cellCenterPx.y / uResolution.y
        );

        vec4 colorCenter = texture(uColorTex, sampleUv);
        vec4 metaCenter = texture(uMetaTex, sampleUv);

        // 4-tap mini average inside the cell for smooth, non-flickering colors while orbiting
        vec2 stepUv = (uCellSize * 0.28) / uResolution;
        vec4 c1 = texture(uColorTex, sampleUv + vec2(stepUv.x, stepUv.y));
        vec4 c2 = texture(uColorTex, sampleUv + vec2(-stepUv.x, stepUv.y));
        vec4 c3 = texture(uColorTex, sampleUv + vec2(stepUv.x, -stepUv.y));
        vec4 c4 = texture(uColorTex, sampleUv + vec2(-stepUv.x, -stepUv.y));

        float alphaSum = colorCenter.a + c1.a + c2.a + c3.a + c4.a;
        if (alphaSum < 0.25) {
          fragColor = vec4(0.0, 0.0, 0.0, 1.0);
          return;
        }

        vec3 avgColor = (
          colorCenter.rgb * colorCenter.a +
          c1.rgb * c1.a +
          c2.rgb * c2.a +
          c3.rgb * c3.a +
          c4.rgb * c4.a
        ) / max(alphaSum, 0.0001);

        // Pick dominant semantic ID from center or neighboring hit
        float idNorm = metaCenter.r;
        if (colorCenter.a < 0.5) {
          vec4 m1 = texture(uMetaTex, sampleUv + vec2(stepUv.x, stepUv.y));
          vec4 m2 = texture(uMetaTex, sampleUv + vec2(-stepUv.x, stepUv.y));
          vec4 m3 = texture(uMetaTex, sampleUv + vec2(stepUv.x, -stepUv.y));
          vec4 m4 = texture(uMetaTex, sampleUv + vec2(-stepUv.x, -stepUv.y));
          idNorm = max(max(m1.r, m2.r), max(m3.r, m4.r));
        }

        int semId = int(floor(idNorm * 255.0 + 0.5));
        semId = clamp(semId, 0, 11);

        int tokLen = uTokenLens[semId];
        int col = int(cellCoord.x);
        int row = int(cellCoord.y);
        int charPos = (col + row * 4) % tokLen;

        vec4 tokData = texelFetch(uTokenTex, ivec2(charPos, semId), 0);
        int glyphIdx = int(floor(tokData.r * 255.0 + 0.5));

        int atlasCol = glyphIdx % ${Mo};
        int atlasRow = glyphIdx / ${Mo};

        vec2 paddedUv = clamp((localUv - 0.04) / 0.92, 0.0, 1.0);
        vec2 atlasUv = (vec2(float(atlasCol), float(atlasRow)) + paddedUv) / vec2(${Mo}.0, ${my}.0);
        float glyphMask = texture(uAtlasTex, atlasUv).a;

        // Soft mosaic tile edge (subtler when zoomed out so petals look lush, sharper when zoomed in)
        float borderSoft = mix(0.84, 0.62, uZoomFactor);
        float insideTile = step(0.03, localUv.x) * step(localUv.x, 0.97) * step(0.02, localUv.y) * step(localUv.y, 0.98);
        float tileShade = mix(borderSoft, 1.0, insideTile);

        // Rich shaded cell base + bright crisp text glyph on top
        vec3 cellBg = avgColor * mix(0.72, 0.54, uZoomFactor) * tileShade;
        vec3 glyphColor = mix(avgColor * 1.38, vec3(1.0), mix(0.2, 0.3, uZoomFactor));
        vec3 finalRgb = mix(cellBg, glyphColor, glyphMask);

        float coverage = smoothstep(0.25, 1.35, alphaSum);
        fragColor = vec4(finalRgb * coverage, 1.0);
      }
    `}),d=new Gn(new Vl(2,2),h);e.add(d);const p=()=>{const g=1-Me(2.5,8.6,f),_=s<520?3.9:4.5,m=s<520?6.4:7.2,v=Wi(_,m,g),S=v*1.48;h.uniforms.uCellSize.value.set(Math.max(3.5,v*l),Math.max(5.2,S*l)),h.uniforms.uZoomFactor.value=ci(g,0,1)};return{scene:e,camera:i,material:h,updateSize:(g,_,m)=>{s=g,l=m;const v=Math.max(1,Math.floor(g*m)),S=Math.max(1,Math.floor(_*m));h.uniforms.uResolution.value.set(v,S),p()},updateCameraDistance:g=>{f=g,p()},setTextures:(g,_)=>{h.uniforms.uColorTex.value=g,h.uniforms.uMetaTex.value=_},dispose:()=>{d.geometry.dispose(),h.dispose()}}}const Ia=950,wl=260,zu=Ia+wl;function dC(o,e){const i=Math.sin(o),s=16*i*i*i,l=13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o);return{x:s*e,y:l*e}}function pC(){const o=new Float32Array(zu*3),e=new Float32Array(zu*3),i=new Float32Array(zu),s=new Float32Array(zu),l=new Float32Array(Ia*3),f=new Float32Array(Ia),h=new Float32Array(Ia);let d=0;for(let M=0;M<Ia;M++)f[M]=999,h[M]=1,s[M]=0,i[M]=3;const p=new Float32Array(wl*3);for(let M=0;M<wl;M++){const O=Ia+M,P=M/wl*Math.PI*2;p[M*3]=P,p[M*3+1]=.88+Math.random()*.24,p[M*3+2]=Math.random()*Math.PI*2;const w=M%3!==0;e[O*3]=w?1:.45,e[O*3+1]=w?.62:.84,e[O*3+2]=w?.82:1,i[O]=2.6+Math.random()*2.8,s[O]=0}const g=new ha,_=new li(o,3),m=new li(e,3),v=new li(i,1),S=new li(s,1);g.setAttribute("position",_),g.setAttribute("color",m),g.setAttribute("aSize",v),g.setAttribute("aAlpha",S);const E=new Ki({transparent:!0,depthWrite:!1,blending:dp,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute vec3 color;
      attribute float aSize;
      attribute float aAlpha;

      uniform float uPixelRatio;

      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vColor = color;
        vAlpha = aAlpha;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(aSize * uPixelRatio * (10.5 / max(-mvPosition.z, 1.2)), 1.5, 16.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float dist = length(uv);
        if (dist > 0.5) discard;
        float core = smoothstep(0.5, 0.04, dist);
        float glow = pow(core, 1.7);
        gl_FragColor = vec4(vColor, glow * vAlpha);
      }
    `}),T=new j1(g,E);T.frustumCulled=!1;const x=(M,O,P,w,F,N,L,I,C,A,H)=>{const tt=d;d=(d+1)%Ia,o[tt*3]=M,o[tt*3+1]=O,o[tt*3+2]=P,l[tt*3]=w,l[tt*3+1]=F,l[tt*3+2]=N,e[tt*3]=L,e[tt*3+1]=I,e[tt*3+2]=C,i[tt]=A,f[tt]=0,h[tt]=H,s[tt]=1};return{points:T,emitTrail:(M,O,P)=>{for(let w=0;w<O;w++){const N=M.x+(Math.random()-.5)*.22,L=M.y+(Math.random()-.5)*.22,I=M.z+(Math.random()-.5)*.22,C=(Math.random()-.5)*.45,A=(Math.random()-.3)*.35,H=(Math.random()-.5)*.45;if(P==="morpho"){const tt=Math.random()>.58?.75:0;x(N,L,I,C,A,H,.35+tt*.65,.78+tt*.22,1,2.4+Math.random()*2.8,1.2+Math.random()*1.4)}else x(N,L,I,C,A+.15,H,1,.72+Math.random()*.2,.84,2.6+Math.random()*2.4,1.4+Math.random()*1.2)}},burstDissolve:(M,O)=>{for(let P=0;P<O;P++){const w=Math.random()*Math.PI*2,F=(Math.random()-.5)*3.8,N=.35+Math.random()*1.65,L=.6+Math.random()*1.8,I=Math.random()>.62;x(M.x+Math.cos(w)*N,M.y+F,M.z+Math.sin(w)*N,Math.cos(w)*L,.35+Math.random()*1.35,Math.sin(w)*L,1,I?.86:.68,I?.52:.82,3+Math.random()*3.2,1.8+Math.random()*1.7)}},update:(M,O,P)=>{for(let F=0;F<Ia;F++){if(f[F]>=h[F]){s[F]=0;continue}f[F]+=M;const N=f[F]/h[F];o[F*3]+=l[F*3]*M,o[F*3+1]+=l[F*3+1]*M,o[F*3+2]+=l[F*3+2]*M,l[F*3]*=1-M*.55,l[F*3+1]=l[F*3+1]*(1-M*.4)-M*.04,l[F*3+2]*=1-M*.55;const L=.72+.28*Math.sin(O*9+F*1.7);s[F]=Math.max(0,(1-N)*(1-N)*L)}const w=.24;for(let F=0;F<wl;F++){const N=Ia+F;if(P<=.01){s[N]=0;continue}const L=p[F*3]+O*.09,I=p[F*3+1],C=p[F*3+2],A=dC(L,w*I),H=A.x,tt=A.y+.58+Math.sin(O*1.6+C)*.12,$=.45+Math.cos(O*1.3+C)*.55;o[N*3]=H,o[N*3+1]=tt,o[N*3+2]=$;const rt=.4+.6*Math.pow(.5+.5*Math.sin(O*3.4+C),2);s[N]=P*rt*.85}_.needsUpdate=!0,m.needsUpdate=!0,v.needsUpdate=!0,S.needsUpdate=!0},dispose:()=>{g.dispose(),E.dispose()}}}const mC=new X(0,.16,0),Iu=1.42,BM=.92,gC=new X(0,1,0);function Nn(o){const e=Math.sin(o*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Rl(o,e){const i=new Ii().setFromUnitVectors(gC,o.clone().normalize());return new Ii().setFromAxisAngle(o.clone().normalize(),e).multiply(i)}function fp(o){const e=Math.sin(o);return{x:16*e*e*e,y:13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o)}}function _C(){const e=new Float32Array(513);let i=fp(0);e[0]=0;for(let l=1;l<=512;l++){const f=l/512*ln,h=fp(f);e[l]=e[l-1]+Math.hypot(h.x-i.x,h.y-i.y),i=h}const s=e[512];return(l,f,h)=>{const p=(l%1+1)%1*s;let g=0,_=512;for(;g<_;){const M=g+_>>1;e[M]<p?g=M+1:_=M}const m=Math.max(1,g),v=Math.max(1e-5,e[m]-e[m-1]),S=(p-e[m-1])/v,E=(m-1+S)/512*ln,T=fp(E),x=(1-f*f)*.82;return new X(T.x*h*f,T.y*h*f+.58,x)}}function vC(o,e){const i=[],s=[{species:"lily",theta:.08,phi:.86,radius:1.56,scale:1.12},{species:"lily",theta:-.68,phi:.56,radius:1.62,scale:1.06},{species:"lily",theta:.84,phi:.58,radius:1.6,scale:1.04},{species:"lily",theta:2.35,phi:.64,radius:1.58,scale:1.04},{species:"lily",theta:-2.25,phi:.66,radius:1.56,scale:1.02},{species:"lily",theta:0,phi:.16,radius:1.68,scale:1.08},{species:"sunflower",theta:.52,phi:.92,radius:1.54,scale:1.02},{species:"sunflower",theta:-1.35,phi:.72,radius:1.56,scale:.98},{species:"sunflower",theta:1.62,phi:.68,radius:1.55,scale:.98},{species:"sunflower",theta:2.95,phi:.84,radius:1.54,scale:.96},{species:"sunflower",theta:-.25,phi:.42,radius:1.62,scale:.94},{species:"roseBlush",theta:.34,phi:.44,radius:1.52,scale:1.14},{species:"roseCrimson",theta:-.45,phi:.94,radius:1.5,scale:1.12},{species:"roseCream",theta:-.96,phi:.84,radius:1.52,scale:1.1},{species:"roseBlush",theta:1.14,phi:.92,radius:1.5,scale:1.12},{species:"roseCrimson",theta:1.24,phi:.36,radius:1.56,scale:1.06},{species:"roseCream",theta:-1.78,phi:.48,radius:1.54,scale:1.08},{species:"roseBlush",theta:2.02,phi:.96,radius:1.48,scale:1.1},{species:"roseCrimson",theta:-2.74,phi:.82,radius:1.52,scale:1.12},{species:"roseCream",theta:2.68,phi:.4,radius:1.55,scale:1.06},{species:"roseBlush",theta:-1.12,phi:.34,radius:1.56,scale:1.06},{species:"roseCrimson",theta:.64,phi:.28,radius:1.58,scale:1.04},{species:"tulipCoral",theta:-.18,phi:.68,radius:1.58,scale:1.06},{species:"tulipLilac",theta:.96,phi:.76,radius:1.58,scale:1.04},{species:"tulipCoral",theta:-1.62,phi:.9,radius:1.54,scale:1.04},{species:"tulipLilac",theta:1.92,phi:.48,radius:1.6,scale:1.02},{species:"tulipCoral",theta:-2.42,phi:.38,radius:1.6,scale:1.02},{species:"tulipLilac",theta:3.08,phi:.56,radius:1.58,scale:1.02},{species:"hydrangea",theta:-.82,phi:1.06,radius:1.46,scale:1.08},{species:"hydrangea",theta:.78,phi:1.08,radius:1.46,scale:1.08},{species:"hydrangea",theta:1.54,phi:1.02,radius:1.48,scale:1.05},{species:"hydrangea",theta:-1.94,phi:1.04,radius:1.46,scale:1.06},{species:"hydrangea",theta:2.64,phi:1.04,radius:1.48,scale:1.06},{species:"daisy",theta:.24,phi:1.08,radius:1.56,scale:1.04},{species:"daisy",theta:-.58,phi:.72,radius:1.62,scale:.98},{species:"daisy",theta:1.32,phi:.66,radius:1.62,scale:.98},{species:"daisy",theta:-1.32,phi:1.02,radius:1.54,scale:1},{species:"daisy",theta:2.28,phi:.86,radius:1.58,scale:.98},{species:"daisy",theta:-2.86,phi:.56,radius:1.6,scale:.98},{species:"daisy",theta:-.34,phi:.22,radius:1.64,scale:.92},{species:"lavender",theta:-1.04,phi:.58,radius:1.62,scale:1.15},{species:"lavender",theta:.42,phi:.62,radius:1.64,scale:1.14},{species:"lavender",theta:1.44,phi:.48,radius:1.64,scale:1.16},{species:"lavender",theta:-2.06,phi:.62,radius:1.62,scale:1.15},{species:"lavender",theta:2.52,phi:.58,radius:1.64,scale:1.15},{species:"lavender",theta:-.06,phi:.46,radius:1.68,scale:1.1}];for(let S=0;S<14;S++){const E=S/14*ln+.14;s.push({species:"foliage",theta:E,phi:1.14+S%2*.08,radius:1.48,scale:1.05+S%3*.08})}const l=["roseCrimson","lily","roseBlush","sunflower","tulipCoral","daisy","hydrangea","lavender","roseCream","tulipLilac","roseCrimson","daisy","lily","roseBlush","sunflower"],f=s.length+94,h=[],d=[];for(let S=0;S<f;S++)(S<s.length?s[S].species:l[(S-s.length)%l.length])==="foliage"?d.push(S):h.push(S);const p=new Map,g=_C(),_=.23,m=[{count:48,radial:1,scaleMul:.96},{count:38,radial:.78,scaleMul:.94},{count:28,radial:.56,scaleMul:.92},{count:18,radial:.34,scaleMul:.9},{count:8,radial:.14,scaleMul:.92}];let v=0;for(let S=0;S<m.length;S++){const E=m[S];for(let T=0;T<E.count&&v<h.length;T++){const x=h[v++],M=T/E.count+S*.031,O=g(M,E.radial,_);O.x+=(Nn(x*3.1)-.5)*.12,O.y+=(Nn(x*5.7)-.5)*.12,O.z+=(Nn(x*7.3)-.5)*.2;const P=new X(O.x*.08,(O.y-.58)*.06,1).normalize(),w=Rl(P,Nn(x*11.3)*ln);p.set(x,{position:O,quaternion:w,scale:E.scaleMul*(.9+Nn(x*13.7)*.2)})}}for(;v<h.length;){const S=h[v++],E=v*Il,T=new X(Math.cos(E)*.28,.58+Math.sin(E)*.28,.82);p.set(S,{position:T,quaternion:Rl(new X(0,0,1),E),scale:.95})}for(let S=0;S<d.length;S++){const E=d[S],T=S/d.length,x=g(T,1.03,_);x.z-=.42;const M=new X(x.x,x.y-.58,.4).normalize();p.set(E,{position:x,quaternion:Rl(M,S*.5),scale:1.02})}for(let S=0;S<f;S++){const E=S<s.length,T=E?s[S].species:l[(S-s.length)%l.length],x=new Gn(o[T],e);x.userData.isFlower=!0,x.userData.species=T;let M;if(E){const rt=s[S],lt=Math.sin(rt.phi),G=new X(lt*Math.sin(rt.theta),Math.cos(rt.phi),lt*Math.cos(rt.theta)).normalize(),et=rt.radius*.96,q=new X(G.x*et*Iu,mC.y+G.y*et*BM,G.z*et*Iu);q.y-=.12*Math.max(0,G.z);const mt=new X(G.x*Iu,G.y*BM,G.z*Iu).normalize(),vt=new X(0,-1.95,0),Wt=q.clone().sub(vt).normalize().lerp(mt,.16).normalize(),te=Rl(Wt,Nn(S*19.1)*ln);M={position:q,quaternion:te,scale:rt.scale}}else M={position:new X((Nn(S*2.3)-.5)*1.1,.35+(Nn(S*4.1)-.5)*.8,(Nn(S*6.7)-.5)*1.1),quaternion:new Ii,scale:.001};const O=(S+.5)/f,P=.75+Math.sqrt(O)*6.6,w=S*Il+(Nn(S*8.9)-.5)*.25,F=Math.cos(w)*P*1.12,N=Math.sin(w)*P*.82,L=Math.sin(F*.42)*Math.cos(N*.48)*.42,I=T==="lavender"?.35:T==="sunflower"?.22:0,C=-1.65+L+I+(Nn(S*15.1)-.5)*.3,A=new X((Nn(S*21.3)-.5)*.26,1,.16+(Nn(S*23.7)-.5)*.24).normalize(),H={position:new X(F,C,N),quaternion:Rl(A,Nn(S*29.1)*ln),scale:ci(.86+Nn(S*31.3)*.34,.82,1.24)},tt=p.get(S)??H,$={position:M.position.clone(),quaternion:M.quaternion.clone(),scale:M.scale};x.position.copy(M.position),x.quaternion.copy(M.quaternion),x.scale.setScalar(M.scale),i.push({mesh:x,species:T,inBouquet:E,stagger:Nn(S*41.7)*.32,swaySeed:Nn(S*53.3)*ln,bouquetPose:M,gardenPose:H,heartPose:tt,fromPose:$,arcLift:.75+Nn(S*61.9)*1.85})}return i}function hp(o){const e=ci(o,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function MC(o){const e=ci(o,0,1);return 1-Math.pow(1-e,4)}const mo=class mo{constructor(e,i){Bt(this,"container");Bt(this,"onPhaseChange");Bt(this,"renderer");Bt(this,"scene");Bt(this,"particleScene");Bt(this,"camera");Bt(this,"controls");Bt(this,"mrtTarget");Bt(this,"glyphAtlas");Bt(this,"mosaicPass");Bt(this,"particles");Bt(this,"flowerMatBundle");Bt(this,"wrapMatBundle");Bt(this,"butterflyMatBundle");Bt(this,"geometries");Bt(this,"wrapPaperGeo");Bt(this,"wrapRibbonGeo");Bt(this,"wrapStemsGeo");Bt(this,"bouquetRoot");Bt(this,"wrapGroup");Bt(this,"flowerGroup");Bt(this,"actors");Bt(this,"butterflies");Bt(this,"phase","intro");Bt(this,"rafId",0);Bt(this,"clock",new $1);Bt(this,"elapsed",0);Bt(this,"formingElapsed",0);Bt(this,"gardenHoldTimer",0);Bt(this,"autoProceedToHeart",!1);Bt(this,"transitionDuration",2.4);Bt(this,"transitionProgress",1);Bt(this,"wrapDissolveTarget",0);Bt(this,"wrapDissolveCurrent",0);Bt(this,"heartFireflyStrength",0);Bt(this,"cameraLerpActive",!1);Bt(this,"cameraLerpProgress",1);Bt(this,"cameraStartPos",new X);Bt(this,"cameraStartTarget",new X);Bt(this,"cameraGoal",{position:new X(0,.2,10.6),target:new X(0,-.1,0)});Bt(this,"raycaster",new tT);Bt(this,"pointerDownPos",new pe);Bt(this,"pointerMoved",!1);Bt(this,"hoverBouquet",!1);Bt(this,"reducedMotion",!1);Bt(this,"paused",!1);Bt(this,"isDisposed",!1);Bt(this,"tmpPos",new X);Bt(this,"tmpQuat",new Ii);Bt(this,"tmpSwayQuat",new Ii);Bt(this,"tmpAxisX",new X(1,0,0));Bt(this,"tmpAxisZ",new X(0,0,1));Bt(this,"tmpButterflyPos",new X);Bt(this,"tmpButterflyLook",new X);Bt(this,"unbindEvents",()=>{});var S;this.container=e,this.onPhaseChange=i,this.reducedMotion=((S=window.matchMedia)==null?void 0:S.call(window,"(prefers-reduced-motion: reduce)").matches)??!1;const s=Math.max(e.clientWidth,1),l=Math.max(e.clientHeight,1),f=Math.min(window.devicePixelRatio||1,2);this.renderer=new BR({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(f),this.renderer.setSize(s,l),this.renderer.autoClear=!1,this.renderer.setClearColor(0,1),e.appendChild(this.renderer.domElement),this.scene=new tm,this.particleScene=new tm,this.camera=new Pi(42,s/l,.1,100);const h=this.getCameraPreset("intro",s/l);this.camera.position.copy(h.position),this.controls=new HR(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!1,this.controls.minDistance=2.05,this.controls.maxDistance=40,this.controls.target.copy(h.target),this.controls.autoRotate=!1,this.controls.autoRotateSpeed=.55,this.controls.addEventListener("start",()=>{this.cameraLerpActive=!1});const d=Math.max(1,Math.floor(s*f)),p=Math.max(1,Math.floor(l*f));this.mrtTarget=new Cs(d,p,{count:2,minFilter:oi,magFilter:oi,type:Zi,samples:0}),this.mrtTarget.textures[1].minFilter=Vn,this.mrtTarget.textures[1].magFilter=Vn,this.glyphAtlas=fC(),this.mosaicPass=hC(this.glyphAtlas),this.mosaicPass.setTextures(this.mrtTarget.textures[0],this.mrtTarget.textures[1]),this.mosaicPass.updateSize(s,l,f),this.flowerMatBundle=cp({doubleSided:!0}),this.wrapMatBundle=cp({doubleSided:!0}),this.butterflyMatBundle=cp({doubleSided:!0}),this.flowerMatBundle.uniforms.uRevealY.value=-5,this.wrapMatBundle.uniforms.uRevealY.value=-5,this.butterflyMatBundle.uniforms.uRevealY.value=12,this.geometries={lily:oC(),roseBlush:lp("blush"),roseCrimson:lp("crimson"),roseCream:lp("cream"),sunflower:cC(),tulipCoral:IM("coral"),tulipLilac:IM("lilac"),daisy:iC(),lavender:rC(),hydrangea:sC(),foliage:aC()};const g=$R();this.wrapPaperGeo=g.paperGeometry,this.wrapRibbonGeo=g.ribbonGeometry,this.wrapStemsGeo=g.stemsGeometry,this.bouquetRoot=new Ha,this.wrapGroup=new Ha,this.flowerGroup=new Ha;const _=new Gn(this.wrapPaperGeo,this.wrapMatBundle.material),m=new Gn(this.wrapRibbonGeo,this.wrapMatBundle.material),v=new Gn(this.wrapStemsGeo,this.wrapMatBundle.material);_.userData.isBouquet=!0,m.userData.isBouquet=!0,v.userData.isBouquet=!0,this.wrapGroup.add(_,m,v),this.actors=vC(this.geometries,this.flowerMatBundle.material);for(const E of this.actors)this.flowerGroup.add(E.mesh);this.bouquetRoot.add(this.wrapGroup,this.flowerGroup),this.scene.add(this.bouquetRoot),this.butterflies=[op(this.butterflyMatBundle.material),op(this.butterflyMatBundle.material),op(this.butterflyMatBundle.material)],this.butterflies[0].group.scale.setScalar(1.05),this.butterflies[1].group.scale.setScalar(.001),this.butterflies[2].group.scale.setScalar(.001);for(const E of this.butterflies)this.scene.add(E.group);this.particles=pC(),this.particleScene.add(this.particles.points),this.bindEvents(),this.startLoop()}getCameraPreset(e,i){const s=i<.88,l=s?ci(.88/Math.max(i,.42),1,1.9):1;switch(e){case"intro":return{position:new X(0,.24,11.1*l*(s?.74:1)),target:new X(0,-.58,0)};case"forming":case"bouquet":return{position:new X(0,.24,11.1*l),target:new X(0,-.58,0)};case"garden":return{position:new X(0,4.3*(s?1.15:1),12.2*l),target:new X(0,-1.15,0)};case"heart":{const f=Math.max(this.container.clientWidth,1);if(f>=mo.SIDE_NOTE_MIN_WIDTH&&i>1.15){const E=31.2*Math.tan($p.degToRad(this.camera.fov/2))*i,T=mo.SIDE_NOTE_SPAN_PX/2/f*E;return{position:new X(T,.92,15.6),target:new X(T,.34,0)}}const g=Math.max(8.9/.5,9.9/(.86*i)),_=g/(2*Math.tan($p.degToRad(this.camera.fov/2))),m=.58-.16*g;return{position:new X(0,m+.9,_),target:new X(0,m,0)}}}}animateCameraTo(e){const i=Math.max(this.container.clientWidth,1)/Math.max(this.container.clientHeight,1);this.cameraGoal=this.getCameraPreset(e,i),this.cameraStartPos.copy(this.camera.position),this.cameraStartTarget.copy(this.controls.target),this.cameraLerpProgress=0,this.cameraLerpActive=!0}snapshotActorPoses(){for(const e of this.actors)e.fromPose.position.copy(e.mesh.position),e.fromPose.quaternion.copy(e.mesh.quaternion),e.fromPose.scale=e.mesh.scale.x}setPhase(e){this.phase=e,this.onPhaseChange(e)}startExperience(){if(this.phase!=="intro")return;this.formingElapsed=0,this.flowerMatBundle.uniforms.uRevealY.value=-3.8,this.wrapMatBundle.uniforms.uRevealY.value=-3.8,this.wrapDissolveCurrent=0,this.wrapDissolveTarget=0,this.wrapMatBundle.uniforms.uDissolve.value=0,this.wrapGroup.visible=!0;const e=Math.max(this.container.clientWidth,1)/Math.max(this.container.clientHeight,1),i=this.getCameraPreset("bouquet",e);this.camera.position.set(i.position.x-1.8,i.position.y+.6,i.position.z*1.12),this.controls.target.copy(i.target),this.animateCameraTo("bouquet"),this.setPhase("forming")}triggerBloomToHeart(){this.phase==="intro"||this.phase==="forming"||(this.snapshotActorPoses(),this.transitionDuration=this.reducedMotion?.8:2.3,this.transitionProgress=0,this.wrapDissolveTarget=1,this.gardenHoldTimer=0,this.autoProceedToHeart=!0,this.hoverBouquet=!1,this.renderer.domElement.style.cursor="grab",this.particles.burstDissolve(new X(0,-.8,0),340),this.animateCameraTo("garden"),this.setPhase("garden"))}goToGarden(){if(this.phase==="intro"||this.phase==="forming")return;const e=this.phase==="bouquet";this.snapshotActorPoses(),this.transitionDuration=this.reducedMotion?.7:2.1,this.transitionProgress=0,this.wrapDissolveTarget=1,this.autoProceedToHeart=!1,e&&this.particles.burstDissolve(new X(0,-.8,0),300),this.animateCameraTo("garden"),this.setPhase("garden")}goToHeart(){this.phase==="intro"||this.phase==="forming"||(this.snapshotActorPoses(),this.transitionDuration=this.reducedMotion?.8:2.6,this.transitionProgress=0,this.wrapDissolveTarget=1,this.autoProceedToHeart=!1,this.animateCameraTo("heart"),this.setPhase("heart"))}goToBouquet(){this.phase==="intro"||this.phase==="forming"||(this.snapshotActorPoses(),this.transitionDuration=this.reducedMotion?.7:2.1,this.transitionProgress=0,this.wrapDissolveTarget=0,this.wrapGroup.visible=!0,this.autoProceedToHeart=!1,this.animateCameraTo("bouquet"),this.setPhase("bouquet"))}getTargetPose(e){return this.phase==="garden"?e.gardenPose:this.phase==="heart"?e.heartPose:e.bouquetPose}bindEvents(){const e=this.renderer.domElement,i=h=>{this.pointerDownPos.set(h.clientX,h.clientY),this.pointerMoved=!1},s=h=>{const d=h.clientX-this.pointerDownPos.x,p=h.clientY-this.pointerDownPos.y;if(d*d+p*p>64&&(this.pointerMoved=!0),this.phase==="bouquet"){const g=this.hitTestBouquet(h.clientX,h.clientY);this.hoverBouquet=g,e.style.cursor=g?"pointer":"grab"}else this.hoverBouquet=!1,e.style.cursor="grab"},l=h=>{this.pointerMoved||this.phase!=="bouquet"||this.hitTestBouquet(h.clientX,h.clientY)&&this.triggerBloomToHeart()},f=()=>{if(this.isDisposed)return;const h=Math.max(this.container.clientWidth,1),d=Math.max(this.container.clientHeight,1),p=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=h/d,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(p),this.renderer.setSize(h,d);const g=Math.max(1,Math.floor(h*p)),_=Math.max(1,Math.floor(d*p));this.mrtTarget.setSize(g,_),this.mosaicPass.updateSize(h,d,p)};e.addEventListener("pointerdown",i),e.addEventListener("pointermove",s),e.addEventListener("pointerup",l),window.addEventListener("resize",f),this.unbindEvents=()=>{e.removeEventListener("pointerdown",i),e.removeEventListener("pointermove",s),e.removeEventListener("pointerup",l),window.removeEventListener("resize",f)}}hitTestBouquet(e,i){const s=this.renderer.domElement.getBoundingClientRect(),l=new pe((e-s.left)/s.width*2-1,-((i-s.top)/s.height)*2+1);return this.raycaster.setFromCamera(l,this.camera),this.raycaster.intersectObject(this.bouquetRoot,!0).length>0}applyWingPose(e,i,s,l){const f=this.reducedMotion?.06:nC,h=eC+Math.sin(i*s+l)*f;e.leftWing.rotation.z=-h,e.rightWing.rotation.z=h}updateButterflies(e,i){const s=this.butterflies[0],l=this.reducedMotion?3.5:14.5;this.applyWingPose(s,i,l,0);const f=this.phase==="intro"?1.9:this.phase==="forming"?1.55:1.05;if(s.group.scale.setScalar(Wi(s.group.scale.x,f,Math.min(1,e*2.6))),this.phase==="intro"){const d=this.camera.aspect<.9,p=d?1.15:2.4,g=d?.7:1.4,_=i*.65;this.tmpButterflyPos.set(Math.sin(_)*p,.75+Math.sin(_*2)*.65,Math.cos(_)*g),this.tmpButterflyLook.set(Math.sin(_+.1)*p,.75+Math.sin((_+.1)*2)*.65,Math.cos(_+.1)*g),s.group.position.copy(this.tmpButterflyPos),s.group.lookAt(this.tmpButterflyLook),this.reducedMotion||this.particles.emitTrail(s.group.position,4,"morpho")}else if(this.phase==="forming"){const d=ci(this.formingElapsed/(this.reducedMotion?1.1:5),0,1),p=-2.2+d*Math.PI*3.6,g=Wi(3.4,1.85,d)+Math.sin(d*Math.PI)*.6,_=Wi(-3.1,2.55,d);this.tmpButterflyPos.set(Math.cos(p)*g,_,Math.sin(p)*g);const m=p+.12;this.tmpButterflyLook.set(Math.cos(m)*g,_+.16,Math.sin(m)*g),s.group.position.copy(this.tmpButterflyPos),s.group.lookAt(this.tmpButterflyLook),this.particles.emitTrail(s.group.position,7,"morpho")}else if(this.phase==="bouquet"){const d=i*.48;this.tmpButterflyPos.set(Math.cos(d)*1.95,2.55+Math.sin(d*2.1)*.34,Math.sin(d)*1.75),this.tmpButterflyLook.set(Math.cos(d+.1)*1.95,2.55+Math.sin((d+.1)*2.1)*.34,Math.sin(d+.1)*1.75),s.group.position.lerp(this.tmpButterflyPos,Math.min(1,e*4)),s.group.lookAt(this.tmpButterflyLook),!this.reducedMotion&&Math.random()<.55&&this.particles.emitTrail(s.group.position,2,"morpho")}else if(this.phase==="garden"){const d=i*.52;this.tmpButterflyPos.set(Math.cos(d)*4.4,.55+Math.sin(d*2.3)*.55,Math.sin(d*.8)*3.2),this.tmpButterflyLook.set(Math.cos(d+.1)*4.4,.55+Math.sin((d+.1)*2.3)*.55,Math.sin((d+.1)*.8)*3.2),s.group.position.lerp(this.tmpButterflyPos,Math.min(1,e*3)),s.group.lookAt(this.tmpButterflyLook),this.reducedMotion||this.particles.emitTrail(s.group.position,2,"morpho")}else if(this.phase==="heart"){const d=i*.55;this.tmpButterflyPos.set(Math.sin(d)*2.6,2.95+Math.sin(d*2)*.42,1.15+Math.cos(d)*.9),this.tmpButterflyLook.set(Math.sin(d+.12)*2.6,2.95+Math.sin((d+.12)*2)*.42,1.15+Math.cos(d+.12)*.9),s.group.position.lerp(this.tmpButterflyPos,Math.min(1,e*3.2)),s.group.lookAt(this.tmpButterflyLook),!this.reducedMotion&&Math.random()<.6&&this.particles.emitTrail(s.group.position,2,"morpho")}const h=this.phase==="garden"||this.phase==="heart";for(let d=1;d<this.butterflies.length;d++){const p=this.butterflies[d],g=h?d===1?.86:.78:.001,_=Wi(p.group.scale.x,g,Math.min(1,e*3.5));p.group.scale.setScalar(_);const m=d*2.4;if(this.applyWingPose(p,i,l*.92,m),_>.05){const v=i*(.42+d*.1)+m;if(this.phase==="garden")this.tmpButterflyPos.set(Math.sin(v*1.1)*(3.6+d*1.3),.25+d*.45+Math.cos(v*2.1)*.4,Math.cos(v*.9)*(2.6+d*.8)),this.tmpButterflyLook.set(Math.sin((v+.1)*1.1)*(3.6+d*1.3),.25+d*.45+Math.cos((v+.1)*2.1)*.4,Math.cos((v+.1)*.9)*(2.6+d*.8));else{const S=d===1?-1:1;this.tmpButterflyPos.set(S*(3.1+Math.sin(v)*.9),1.4+Math.cos(v*1.5)*1.25,1.1+Math.sin(v*1.2)*.8),this.tmpButterflyLook.set(S*(3.1+Math.sin(v+.1)*.9),1.4+Math.cos((v+.1)*1.5)*1.25,1.1+Math.sin((v+.1)*1.2)*.8)}p.group.position.lerp(this.tmpButterflyPos,Math.min(1,e*2.8)),p.group.lookAt(this.tmpButterflyLook),!this.reducedMotion&&Math.random()<.35&&this.particles.emitTrail(p.group.position,1,"morpho")}}}setPaused(e){this.paused!==e&&(this.paused=e,e?(this.controls.autoRotate=!1,this.controls.enableDamping=!1,this.controls.update()):this.controls.enableDamping=!0)}startLoop(){const e=()=>{if(this.isDisposed)return;this.rafId=requestAnimationFrame(e);const i=Math.min(this.clock.getDelta(),.05),s=this.paused?0:i;this.elapsed+=s,this.flowerMatBundle.uniforms.uTime.value=this.elapsed,this.wrapMatBundle.uniforms.uTime.value=this.elapsed,this.butterflyMatBundle.uniforms.uTime.value=this.elapsed;const l=this.hoverBouquet&&this.phase==="bouquet"?1:0;if(this.flowerMatBundle.uniforms.uHighlight.value=Wi(this.flowerMatBundle.uniforms.uHighlight.value,l,Math.min(1,s*6)),this.wrapMatBundle.uniforms.uHighlight.value=this.flowerMatBundle.uniforms.uHighlight.value,this.phase==="forming"){const p=this.reducedMotion?1.1:5;this.formingElapsed+=s;const g=ci(this.formingElapsed/p,0,1),_=Wi(-3.8,4.6,hp(g));this.flowerMatBundle.uniforms.uRevealY.value=_,this.wrapMatBundle.uniforms.uRevealY.value=_,g>=1&&(this.flowerMatBundle.uniforms.uRevealY.value=12,this.wrapMatBundle.uniforms.uRevealY.value=12,this.setPhase("bouquet"))}this.wrapDissolveCurrent=Wi(this.wrapDissolveCurrent,this.wrapDissolveTarget,Math.min(1,s*2.6)),this.wrapMatBundle.uniforms.uDissolve.value=this.wrapDissolveCurrent,this.wrapGroup.visible=this.wrapDissolveCurrent<.985,this.phase==="garden"&&this.autoProceedToHeart&&this.transitionProgress>=.85&&(this.gardenHoldTimer+=s,this.gardenHoldTimer>=(this.reducedMotion?1.2:2.6)&&(this.autoProceedToHeart=!1,this.goToHeart())),this.transitionProgress<1&&(this.transitionProgress=Math.min(1,this.transitionProgress+s/this.transitionDuration));const f=this.reducedMotion?0:this.phase==="bouquet"?.018:.045;for(const p of this.actors){const g=this.getTargetPose(p),_=ci((this.transitionProgress-p.stagger)/(1-p.stagger),0,1),m=hp(_);if(this.tmpPos.lerpVectors(p.fromPose.position,g.position,m),_>.001&&_<.999&&(this.tmpPos.y+=Math.sin(_*Math.PI)*p.arcLift),this.tmpQuat.slerpQuaternions(p.fromPose.quaternion,g.quaternion,m),f>0){const S=Math.sin(this.elapsed*1.45+p.swaySeed)*f,E=Math.cos(this.elapsed*1.15+p.swaySeed*1.3)*f;this.tmpSwayQuat.setFromAxisAngle(this.tmpAxisX,S),this.tmpQuat.multiply(this.tmpSwayQuat),this.tmpSwayQuat.setFromAxisAngle(this.tmpAxisZ,E),this.tmpQuat.multiply(this.tmpSwayQuat)}const v=Wi(p.fromPose.scale,g.scale,MC(_));p.mesh.position.copy(this.tmpPos),p.mesh.quaternion.copy(this.tmpQuat),p.mesh.scale.setScalar(Math.max(5e-4,v)),p.mesh.visible=v>.015}if(this.cameraLerpActive){this.cameraLerpProgress=Math.min(1,this.cameraLerpProgress+s/1.9);const p=hp(this.cameraLerpProgress);this.camera.position.lerpVectors(this.cameraStartPos,this.cameraGoal.position,p),this.controls.target.lerpVectors(this.cameraStartTarget,this.cameraGoal.target,p),this.cameraLerpProgress>=1&&(this.cameraLerpActive=!1)}const h=this.camera.position.distanceTo(this.controls.target);this.mosaicPass.updateCameraDistance(h),this.controls.autoRotate=!this.paused&&!this.reducedMotion&&!this.cameraLerpActive&&this.phase==="bouquet"&&h>5.8,this.controls.update(),this.paused||this.updateButterflies(s,this.elapsed);const d=this.phase==="heart"?1:0;this.heartFireflyStrength=Wi(this.heartFireflyStrength,d,Math.min(1,s*1.8)),this.particles.update(s,this.elapsed,this.heartFireflyStrength),this.renderer.setRenderTarget(this.mrtTarget),this.renderer.setClearColor(0,0),this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!0,!1),this.renderer.render(this.mosaicPass.scene,this.mosaicPass.camera),this.renderer.clearDepth(),this.renderer.render(this.particleScene,this.camera)};this.rafId=requestAnimationFrame(e)}dispose(){this.isDisposed=!0,cancelAnimationFrame(this.rafId),this.unbindEvents(),this.controls.dispose(),Object.values(this.geometries).forEach(e=>e.dispose()),this.wrapPaperGeo.dispose(),this.wrapRibbonGeo.dispose(),this.wrapStemsGeo.dispose(),this.flowerMatBundle.material.dispose(),this.wrapMatBundle.material.dispose(),this.butterflyMatBundle.material.dispose(),this.mrtTarget.dispose(),this.glyphAtlas.dispose(),this.mosaicPass.dispose(),this.particles.dispose(),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}};Bt(mo,"SIDE_NOTE_MIN_WIDTH",1100),Bt(mo,"SIDE_NOTE_SPAN_PX",372);let am=mo;function yC(){const o=fn.useRef(null),e=fn.useRef(null),i=fn.useRef(null),[s,l]=fn.useState("intro"),[f,h]=fn.useState(!1),[d,p]=fn.useState(!1),[g,_]=fn.useState(!1),[m,v]=fn.useState(null);fn.useEffect(()=>{const N=o.current;if(!N)return;const L=new lE(I=>{h(I.playing)});i.current=L;try{const I=new am(N,C=>{l(C),p(C==="heart")});e.current=I}catch(I){const C=I instanceof Error?I.message:"Browser tidak mendukung WebGL2.";v(C)}return()=>{var I,C;(I=e.current)==null||I.dispose(),e.current=null,(C=i.current)==null||C.dispose(),i.current=null}},[]),fn.useEffect(()=>{var N;(N=e.current)==null||N.setPaused(g)},[g]);const S=fn.useCallback(()=>{var N;_(!1),(N=e.current)==null||N.setPaused(!1)},[]),E=fn.useCallback(()=>{var N,L;S(),(N=i.current)==null||N.start(),(L=e.current)==null||L.startExperience()},[S]),T=fn.useCallback(()=>{var N;S(),(N=e.current)==null||N.triggerBloomToHeart()},[S]),x=fn.useCallback(()=>{var N;S(),(N=e.current)==null||N.goToBouquet()},[S]),M=fn.useCallback(()=>{var N;S(),(N=e.current)==null||N.goToGarden()},[S]),O=fn.useCallback(()=>{var N;S(),(N=e.current)==null||N.goToHeart()},[S]),P=fn.useCallback(()=>{_(N=>!N)},[]),w=fn.useCallback(()=>{var N;(N=i.current)==null||N.toggleMute()},[]),F=fn.useCallback(()=>{p(N=>!N)},[]);return ue.jsxs("div",{className:"app-shell","data-phase":s,children:[ue.jsx("h1",{className:"sr-only",children:"Buket bunga digital untuk Nina"}),ue.jsxs("main",{className:"stage-main",children:[ue.jsx("div",{ref:o,className:"flower-stage",role:"img","aria-label":"Buket bunga 3D interaktif untuk Nina"}),m?ue.jsxs("section",{className:"error-fallback",role:"alert",children:[ue.jsx("p",{className:"intro-dedication",children:tn.dedication}),ue.jsx("h2",{className:"intro-title",children:tn.heartMessage.headline}),ue.jsx("p",{className:"love-note-body",children:tn.heartMessage.body}),ue.jsxs("p",{className:"error-detail",children:["Tampilan 3D tidak dapat dimuat di perangkat ini (",m,")."]})]}):ue.jsxs(ue.Fragment,{children:[ue.jsx(uE,{visible:s==="intro",onStart:E}),ue.jsx(fE,{visible:s==="heart"&&d,onClose:()=>p(!1)})]})]}),!m&&ue.jsx(cE,{phase:s,audioPlaying:f,noteVisible:d,paused:g,onBloomToHeart:T,onSelectBouquet:x,onSelectGarden:M,onSelectHeart:O,onTogglePause:P,onToggleAudio:w,onToggleNote:F})]})}oE.createRoot(document.getElementById("root")).render(ue.jsx(fn.StrictMode,{children:ue.jsx(yC,{})}));
