(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var nd={exports:{}},Io={};var Cg;function wS(){if(Cg)return Io;Cg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var p in l)p!=="key"&&(c[p]=l[p])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:c}}return Io.Fragment=e,Io.jsx=i,Io.jsxs=i,Io}var wg;function DS(){return wg||(wg=1,nd.exports=wS()),nd.exports}var H=DS(),id={exports:{}},Bo={},ad={exports:{}},sd={};var Dg;function NS(){return Dg||(Dg=1,(function(o){function e(N,B){var ot=N.length;N.push(B);t:for(;0<ot;){var gt=ot-1>>>1,Mt=N[gt];if(0<l(Mt,B))N[gt]=B,N[ot]=Mt,ot=gt;else break t}}function i(N){return N.length===0?null:N[0]}function s(N){if(N.length===0)return null;var B=N[0],ot=N.pop();if(ot!==B){N[0]=ot;t:for(var gt=0,Mt=N.length,U=Mt>>>1;gt<U;){var Q=2*(gt+1)-1,vt=N[Q],At=Q+1,Nt=N[At];if(0>l(vt,ot))At<Mt&&0>l(Nt,vt)?(N[gt]=Nt,N[At]=ot,gt=At):(N[gt]=vt,N[Q]=ot,gt=Q);else if(At<Mt&&0>l(Nt,ot))N[gt]=Nt,N[At]=ot,gt=At;else break t}}return B}function l(N,B){var ot=N.sortIndex-B.sortIndex;return ot!==0?ot:N.id-B.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,p=d.now();o.unstable_now=function(){return d.now()-p}}var m=[],h=[],x=1,S=null,g=3,M=!1,A=!1,D=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function L(N){for(var B=i(h);B!==null;){if(B.callback===null)s(h);else if(B.startTime<=N)s(h),B.sortIndex=B.expirationTime,e(m,B);else break;B=i(h)}}function X(N){if(D=!1,L(N),!A)if(i(m)!==null)A=!0,O||(O=!0,J());else{var B=i(h);B!==null&&j(X,B.startTime-N)}}var O=!1,I=-1,b=5,F=-1;function Z(){return y?!0:!(o.unstable_now()-F<b)}function G(){if(y=!1,O){var N=o.unstable_now();F=N;var B=!0;try{t:{A=!1,D&&(D=!1,w(I),I=-1),M=!0;var ot=g;try{e:{for(L(N),S=i(m);S!==null&&!(S.expirationTime>N&&Z());){var gt=S.callback;if(typeof gt=="function"){S.callback=null,g=S.priorityLevel;var Mt=gt(S.expirationTime<=N);if(N=o.unstable_now(),typeof Mt=="function"){S.callback=Mt,L(N),B=!0;break e}S===i(m)&&s(m),L(N)}else s(m);S=i(m)}if(S!==null)B=!0;else{var U=i(h);U!==null&&j(X,U.startTime-N),B=!1}}break t}finally{S=null,g=ot,M=!1}B=void 0}}finally{B?J():O=!1}}}var J;if(typeof P=="function")J=function(){P(G)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,pt=ft.port2;ft.port1.onmessage=G,J=function(){pt.postMessage(null)}}else J=function(){v(G,0)};function j(N,B){I=v(function(){N(o.unstable_now())},B)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(N){N.callback=null},o.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<N?Math.floor(1e3/N):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_next=function(N){switch(g){case 1:case 2:case 3:var B=3;break;default:B=g}var ot=g;g=B;try{return N()}finally{g=ot}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(N,B){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var ot=g;g=N;try{return B()}finally{g=ot}},o.unstable_scheduleCallback=function(N,B,ot){var gt=o.unstable_now();switch(typeof ot=="object"&&ot!==null?(ot=ot.delay,ot=typeof ot=="number"&&0<ot?gt+ot:gt):ot=gt,N){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=ot+Mt,N={id:x++,callback:B,priorityLevel:N,startTime:ot,expirationTime:Mt,sortIndex:-1},ot>gt?(N.sortIndex=ot,e(h,N),i(m)===null&&N===i(h)&&(D?(w(I),I=-1):D=!0,j(X,ot-gt))):(N.sortIndex=Mt,e(m,N),A||M||(A=!0,O||(O=!0,J()))),N},o.unstable_shouldYield=Z,o.unstable_wrapCallback=function(N){var B=g;return function(){var ot=g;g=B;try{return N.apply(this,arguments)}finally{g=ot}}}})(sd)),sd}var Ng;function US(){return Ng||(Ng=1,ad.exports=NS()),ad.exports}var rd={exports:{}},re={};var Ug;function LS(){if(Ug)return re;Ug=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),g=Symbol.iterator;function M(U){return U===null||typeof U!="object"?null:(U=g&&U[g]||U["@@iterator"],typeof U=="function"?U:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},D=Object.assign,y={};function v(U,Q,vt){this.props=U,this.context=Q,this.refs=y,this.updater=vt||A}v.prototype.isReactComponent={},v.prototype.setState=function(U,Q){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,Q,"setState")},v.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function w(){}w.prototype=v.prototype;function P(U,Q,vt){this.props=U,this.context=Q,this.refs=y,this.updater=vt||A}var L=P.prototype=new w;L.constructor=P,D(L,v.prototype),L.isPureReactComponent=!0;var X=Array.isArray;function O(){}var I={H:null,A:null,T:null,S:null},b=Object.prototype.hasOwnProperty;function F(U,Q,vt){var At=vt.ref;return{$$typeof:o,type:U,key:Q,ref:At!==void 0?At:null,props:vt}}function Z(U,Q){return F(U.type,Q,U.props)}function G(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function J(U){var Q={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(vt){return Q[vt]})}var ft=/\/+/g;function pt(U,Q){return typeof U=="object"&&U!==null&&U.key!=null?J(""+U.key):Q.toString(36)}function j(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(O,O):(U.status="pending",U.then(function(Q){U.status==="pending"&&(U.status="fulfilled",U.value=Q)},function(Q){U.status==="pending"&&(U.status="rejected",U.reason=Q)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function N(U,Q,vt,At,Nt){var rt=typeof U;(rt==="undefined"||rt==="boolean")&&(U=null);var St=!1;if(U===null)St=!0;else switch(rt){case"bigint":case"string":case"number":St=!0;break;case"object":switch(U.$$typeof){case o:case e:St=!0;break;case x:return St=U._init,N(St(U._payload),Q,vt,At,Nt)}}if(St)return Nt=Nt(U),St=At===""?"."+pt(U,0):At,X(Nt)?(vt="",St!=null&&(vt=St.replace(ft,"$&/")+"/"),N(Nt,Q,vt,"",function(ee){return ee})):Nt!=null&&(G(Nt)&&(Nt=Z(Nt,vt+(Nt.key==null||U&&U.key===Nt.key?"":(""+Nt.key).replace(ft,"$&/")+"/")+St)),Q.push(Nt)),1;St=0;var bt=At===""?".":At+":";if(X(U))for(var Gt=0;Gt<U.length;Gt++)At=U[Gt],rt=bt+pt(At,Gt),St+=N(At,Q,vt,rt,Nt);else if(Gt=M(U),typeof Gt=="function")for(U=Gt.call(U),Gt=0;!(At=U.next()).done;)At=At.value,rt=bt+pt(At,Gt++),St+=N(At,Q,vt,rt,Nt);else if(rt==="object"){if(typeof U.then=="function")return N(j(U),Q,vt,At,Nt);throw Q=String(U),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return St}function B(U,Q,vt){if(U==null)return U;var At=[],Nt=0;return N(U,At,"","",function(rt){return Q.call(vt,rt,Nt++)}),At}function ot(U){if(U._status===-1){var Q=U._result;Q=Q(),Q.then(function(vt){(U._status===0||U._status===-1)&&(U._status=1,U._result=vt)},function(vt){(U._status===0||U._status===-1)&&(U._status=2,U._result=vt)}),U._status===-1&&(U._status=0,U._result=Q)}if(U._status===1)return U._result.default;throw U._result}var gt=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)},Mt={map:B,forEach:function(U,Q,vt){B(U,function(){Q.apply(this,arguments)},vt)},count:function(U){var Q=0;return B(U,function(){Q++}),Q},toArray:function(U){return B(U,function(Q){return Q})||[]},only:function(U){if(!G(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return re.Activity=S,re.Children=Mt,re.Component=v,re.Fragment=i,re.Profiler=l,re.PureComponent=P,re.StrictMode=s,re.Suspense=m,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,re.__COMPILER_RUNTIME={__proto__:null,c:function(U){return I.H.useMemoCache(U)}},re.cache=function(U){return function(){return U.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(U,Q,vt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var At=D({},U.props),Nt=U.key;if(Q!=null)for(rt in Q.key!==void 0&&(Nt=""+Q.key),Q)!b.call(Q,rt)||rt==="key"||rt==="__self"||rt==="__source"||rt==="ref"&&Q.ref===void 0||(At[rt]=Q[rt]);var rt=arguments.length-2;if(rt===1)At.children=vt;else if(1<rt){for(var St=Array(rt),bt=0;bt<rt;bt++)St[bt]=arguments[bt+2];At.children=St}return F(U.type,Nt,At)},re.createContext=function(U){return U={$$typeof:d,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},re.createElement=function(U,Q,vt){var At,Nt={},rt=null;if(Q!=null)for(At in Q.key!==void 0&&(rt=""+Q.key),Q)b.call(Q,At)&&At!=="key"&&At!=="__self"&&At!=="__source"&&(Nt[At]=Q[At]);var St=arguments.length-2;if(St===1)Nt.children=vt;else if(1<St){for(var bt=Array(St),Gt=0;Gt<St;Gt++)bt[Gt]=arguments[Gt+2];Nt.children=bt}if(U&&U.defaultProps)for(At in St=U.defaultProps,St)Nt[At]===void 0&&(Nt[At]=St[At]);return F(U,rt,Nt)},re.createRef=function(){return{current:null}},re.forwardRef=function(U){return{$$typeof:p,render:U}},re.isValidElement=G,re.lazy=function(U){return{$$typeof:x,_payload:{_status:-1,_result:U},_init:ot}},re.memo=function(U,Q){return{$$typeof:h,type:U,compare:Q===void 0?null:Q}},re.startTransition=function(U){var Q=I.T,vt={};I.T=vt;try{var At=U(),Nt=I.S;Nt!==null&&Nt(vt,At),typeof At=="object"&&At!==null&&typeof At.then=="function"&&At.then(O,gt)}catch(rt){gt(rt)}finally{Q!==null&&vt.types!==null&&(Q.types=vt.types),I.T=Q}},re.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},re.use=function(U){return I.H.use(U)},re.useActionState=function(U,Q,vt){return I.H.useActionState(U,Q,vt)},re.useCallback=function(U,Q){return I.H.useCallback(U,Q)},re.useContext=function(U){return I.H.useContext(U)},re.useDebugValue=function(){},re.useDeferredValue=function(U,Q){return I.H.useDeferredValue(U,Q)},re.useEffect=function(U,Q){return I.H.useEffect(U,Q)},re.useEffectEvent=function(U){return I.H.useEffectEvent(U)},re.useId=function(){return I.H.useId()},re.useImperativeHandle=function(U,Q,vt){return I.H.useImperativeHandle(U,Q,vt)},re.useInsertionEffect=function(U,Q){return I.H.useInsertionEffect(U,Q)},re.useLayoutEffect=function(U,Q){return I.H.useLayoutEffect(U,Q)},re.useMemo=function(U,Q){return I.H.useMemo(U,Q)},re.useOptimistic=function(U,Q){return I.H.useOptimistic(U,Q)},re.useReducer=function(U,Q,vt){return I.H.useReducer(U,Q,vt)},re.useRef=function(U){return I.H.useRef(U)},re.useState=function(U){return I.H.useState(U)},re.useSyncExternalStore=function(U,Q,vt){return I.H.useSyncExternalStore(U,Q,vt)},re.useTransition=function(){return I.H.useTransition()},re.version="19.2.3",re}var Lg;function Lh(){return Lg||(Lg=1,rd.exports=LS()),rd.exports}var od={exports:{}},Pn={};var Og;function OS(){if(Og)return Pn;Og=1;var o=Lh();function e(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)h+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,h,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:""+S,children:m,containerInfo:h,implementation:x}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Pn.createPortal=function(m,h){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(e(299));return c(m,h,null,x)},Pn.flushSync=function(m){var h=d.T,x=s.p;try{if(d.T=null,s.p=2,m)return m()}finally{d.T=h,s.p=x,s.d.f()}},Pn.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,s.d.C(m,h))},Pn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Pn.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var x=h.as,S=p(x,h.crossOrigin),g=typeof h.integrity=="string"?h.integrity:void 0,M=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;x==="style"?s.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:S,integrity:g,fetchPriority:M}):x==="script"&&s.d.X(m,{crossOrigin:S,integrity:g,fetchPriority:M,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Pn.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var x=p(h.as,h.crossOrigin);s.d.M(m,{crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&s.d.M(m)},Pn.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var x=h.as,S=p(x,h.crossOrigin);s.d.L(m,x,{crossOrigin:S,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Pn.preloadModule=function(m,h){if(typeof m=="string")if(h){var x=p(h.as,h.crossOrigin);s.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else s.d.m(m)},Pn.requestFormReset=function(m){s.d.r(m)},Pn.unstable_batchedUpdates=function(m,h){return m(h)},Pn.useFormState=function(m,h,x){return d.H.useFormState(m,h,x)},Pn.useFormStatus=function(){return d.H.useHostTransitionStatus()},Pn.version="19.2.3",Pn}var Pg;function PS(){if(Pg)return od.exports;Pg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),od.exports=OS(),od.exports}var Fg;function FS(){if(Fg)return Bo;Fg=1;var o=US(),e=Lh(),i=PS();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function h(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,R=u.child;R;){if(R===a){_=!0,a=u,r=f;break}if(R===r){_=!0,r=u,a=f;break}R=R.sibling}if(!_){for(R=f.child;R;){if(R===a){_=!0,a=f,r=u;break}if(R===r){_=!0,r=f,a=u;break}R=R.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}var S=Object.assign,g=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),P=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),Z=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function J(t){return t===null||typeof t!="object"?null:(t=G&&t[G]||t["@@iterator"],typeof t=="function"?t:null)}var ft=Symbol.for("react.client.reference");function pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ft?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case D:return"Fragment";case v:return"Profiler";case y:return"StrictMode";case X:return"Suspense";case O:return"SuspenseList";case F:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case P:return t.displayName||"Context";case w:return(t._context.displayName||"Context")+".Consumer";case L:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case I:return n=t.displayName||null,n!==null?n:pt(t.type)||"Memo";case b:n=t._payload,t=t._init;try{return pt(t(n))}catch{}}return null}var j=Array.isArray,N=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ot={pending:!1,data:null,method:null,action:null},gt=[],Mt=-1;function U(t){return{current:t}}function Q(t){0>Mt||(t.current=gt[Mt],gt[Mt]=null,Mt--)}function vt(t,n){Mt++,gt[Mt]=t.current,t.current=n}var At=U(null),Nt=U(null),rt=U(null),St=U(null);function bt(t,n){switch(vt(rt,n),vt(Nt,t),vt(At,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Q0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Q0(n),t=J0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Q(At),vt(At,t)}function Gt(){Q(At),Q(Nt),Q(rt)}function ee(t){t.memoizedState!==null&&vt(St,t);var n=At.current,a=J0(n,t.type);n!==a&&(vt(Nt,t),vt(At,a))}function Jt(t){Nt.current===t&&(Q(At),Q(Nt)),St.current===t&&(Q(St),Lo._currentValue=ot)}var je,he;function Se(t){if(je===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);je=n&&n[1]||"",he=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+je+t+he}var Fe=!1;function ue(t,n){if(!t||Fe)return"";Fe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(lt){var at=lt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(lt){at=lt}t.call(xt.prototype)}}else{try{throw Error()}catch(lt){at=lt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(lt){if(lt&&at&&typeof lt.stack=="string")return[lt.stack,at.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],R=f[1];if(_&&R){var z=_.split(`
`),tt=R.split(`
`);for(u=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(r===z.length||u===tt.length)for(r=z.length-1,u=tt.length-1;1<=r&&0<=u&&z[r]!==tt[u];)u--;for(;1<=r&&0<=u;r--,u--)if(z[r]!==tt[u]){if(r!==1||u!==1)do if(r--,u--,0>u||z[r]!==tt[u]){var dt=`
`+z[r].replace(" at new "," at ");return t.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",t.displayName)),dt}while(1<=r&&0<=u);break}}}finally{Fe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Se(a):""}function cn(t,n){switch(t.tag){case 26:case 27:case 5:return Se(t.type);case 16:return Se("Lazy");case 13:return t.child!==n&&n!==null?Se("Suspense Fallback"):Se("Suspense");case 19:return Se("SuspenseList");case 0:case 15:return ue(t.type,!1);case 11:return ue(t.type.render,!1);case 1:return ue(t.type,!0);case 31:return Se("Activity");default:return""}}function Ke(t){try{var n="",a=null;do n+=cn(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var An=Object.prototype.hasOwnProperty,W=o.unstable_scheduleCallback,an=o.unstable_cancelCallback,pe=o.unstable_shouldYield,ke=o.unstable_requestPaint,Ct=o.unstable_now,$e=o.unstable_getCurrentPriorityLevel,C=o.unstable_ImmediatePriority,E=o.unstable_UserBlockingPriority,K=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Et=o.unstable_IdlePriority,wt=o.log,Ot=o.unstable_setDisableYieldValue,ct=null,ut=null;function Pt(t){if(typeof wt=="function"&&Ot(t),ut&&typeof ut.setStrictMode=="function")try{ut.setStrictMode(ct,t)}catch{}}var Ft=Math.clz32?Math.clz32:ae,Ut=Math.log,Dt=Math.LN2;function ae(t){return t>>>=0,t===0?32:31-(Ut(t)/Dt|0)|0}var se=256,ge=262144,V=4194304;function Tt(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ht(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var R=r&134217727;return R!==0?(r=R&~f,r!==0?u=Tt(r):(_&=R,_!==0?u=Tt(_):a||(a=R&~t,a!==0&&(u=Tt(a))))):(R=r&~f,R!==0?u=Tt(R):_!==0?u=Tt(_):a||(a=r&~t,a!==0&&(u=Tt(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function zt(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Lt(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yt(){var t=V;return V<<=1,(V&62914560)===0&&(V=4194304),t}function jt(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ne(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function sn(t,n,a,r,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,z=t.expirationTimes,tt=t.hiddenUpdates;for(a=_&~a;0<a;){var dt=31-Ft(a),xt=1<<dt;R[dt]=0,z[dt]=-1;var at=tt[dt];if(at!==null)for(tt[dt]=null,dt=0;dt<at.length;dt++){var lt=at[dt];lt!==null&&(lt.lane&=-536870913)}a&=~xt}r!==0&&Ue(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Ue(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Ft(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function ci(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Ft(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Qn(t,n){var a=n&-n;return a=(a&42)!==0?1:us(a),(a&(t.suspendedLanes|n))!==0?0:a}function us(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Xr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Wr(){var t=B.p;return t!==0?t:(t=window.event,t===void 0?32:yg(t.type))}function qr(t,n){var a=B.p;try{return B.p=t,n()}finally{B.p=a}}var Ln=Math.random().toString(36).slice(2),un="__reactFiber$"+Ln,Rn="__reactProps$"+Ln,Yi="__reactContainer$"+Ln,Ta="__reactEvents$"+Ln,el="__reactListeners$"+Ln,Vs="__reactHandles$"+Ln,jr="__reactResources$"+Ln,Aa="__reactMarker$"+Ln;function Yr(t){delete t[un],delete t[Rn],delete t[Ta],delete t[el],delete t[Vs]}function Ra(t){var n=t[un];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Yi]||a[un]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=sg(t);t!==null;){if(a=t[un])return a;t=sg(t)}return n}t=a,a=t.parentNode}return null}function Ca(t){if(t=t[un]||t[Yi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function fs(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function wa(t){var n=t[jr];return n||(n=t[jr]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function pn(t){t[Aa]=!0}var nl=new Set,T={};function q(t,n){it(t,n),it(t+"Capture",n)}function it(t,n){for(T[t]=n,t=0;t<n.length;t++)nl.add(n[t])}var et=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),nt={},Bt={};function kt(t){return An.call(Bt,t)?!0:An.call(nt,t)?!1:et.test(t)?Bt[t]=!0:(nt[t]=!0,!1)}function It(t,n,a){if(kt(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Wt(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function Xt(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+r)}}function Kt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function le(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Zt(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function we(t){if(!t._valueTracker){var n=le(t)?"checked":"value";t._valueTracker=Zt(t,n,""+t[n])}}function tn(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=le(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}function Ye(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Ie=/[\n"\\]/g;function Be(t){return t.replace(Ie,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Vt(t,n,a,r,u,f,_,R){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Kt(n)):t.value!==""+Kt(n)&&(t.value=""+Kt(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_e(t,_,Kt(n)):a!=null?_e(t,_,Kt(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+Kt(R):t.removeAttribute("name")}function On(t,n,a,r,u,f,_,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){we(t);return}a=a!=null?""+Kt(a):"",n=n!=null?""+Kt(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=R?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),we(t)}function _e(t,n,a){n==="number"&&Ye(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Sn(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Kt(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Jn(t,n,a){if(n!=null&&(n=""+Kt(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Kt(a):""}function Mi(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(j(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Kt(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),we(t)}function $n(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ze=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function en(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||ze.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Ei(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&en(t,u,r)}else for(var f in n)n.hasOwnProperty(f)&&en(t,f,n[f])}function Oe(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pi=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Da=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ds(t){return Da.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var Jc=null;function $c(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ks=null,Xs=null;function Kh(t){var n=Ca(t);if(n&&(t=n.stateNode)){var a=t[Rn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Vt(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Be(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Rn]||null;if(!u)throw Error(s(90));Vt(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&tn(r)}break t;case"textarea":Jn(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Sn(t,!!a.multiple,n,!1)}}}var tu=!1;function Qh(t,n,a){if(tu)return t(n,a);tu=!0;try{var r=t(n);return r}finally{if(tu=!1,(ks!==null||Xs!==null)&&(kl(),ks&&(n=ks,t=Xs,Xs=ks=null,Kh(n),t)))for(n=0;n<t.length;n++)Kh(t[n])}}function Zr(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Rn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),eu=!1;if(Ki)try{var Kr={};Object.defineProperty(Kr,"passive",{get:function(){eu=!0}}),window.addEventListener("test",Kr,Kr),window.removeEventListener("test",Kr,Kr)}catch{eu=!1}var Na=null,nu=null,il=null;function Jh(){if(il)return il;var t,n=nu,a=n.length,r,u="value"in Na?Na.value:Na.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return il=u.slice(t,1<r?1-r:void 0)}function al(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function sl(){return!0}function $h(){return!1}function Vn(t){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?sl:$h,this.isPropagationStopped=$h,this}return S(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),n}var hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rl=Vn(hs),Qr=S({},hs,{view:0,detail:0}),Rx=Vn(Qr),iu,au,Jr,ol=S({},Qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ru,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Jr&&(Jr&&t.type==="mousemove"?(iu=t.screenX-Jr.screenX,au=t.screenY-Jr.screenY):au=iu=0,Jr=t),iu)},movementY:function(t){return"movementY"in t?t.movementY:au}}),tp=Vn(ol),Cx=S({},ol,{dataTransfer:0}),wx=Vn(Cx),Dx=S({},Qr,{relatedTarget:0}),su=Vn(Dx),Nx=S({},hs,{animationName:0,elapsedTime:0,pseudoElement:0}),Ux=Vn(Nx),Lx=S({},hs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ox=Vn(Lx),Px=S({},hs,{data:0}),ep=Vn(Px),Fx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ix={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Bx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Bx[t])?!!n[t]:!1}function ru(){return zx}var Hx=S({},Qr,{key:function(t){if(t.key){var n=Fx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=al(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ix[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ru,charCode:function(t){return t.type==="keypress"?al(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?al(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Gx=Vn(Hx),Vx=S({},ol,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),np=Vn(Vx),kx=S({},Qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ru}),Xx=Vn(kx),Wx=S({},hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),qx=Vn(Wx),jx=S({},ol,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Yx=Vn(jx),Zx=S({},hs,{newState:0,oldState:0}),Kx=Vn(Zx),Qx=[9,13,27,32],ou=Ki&&"CompositionEvent"in window,$r=null;Ki&&"documentMode"in document&&($r=document.documentMode);var Jx=Ki&&"TextEvent"in window&&!$r,ip=Ki&&(!ou||$r&&8<$r&&11>=$r),ap=" ",sp=!1;function rp(t,n){switch(t){case"keyup":return Qx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function op(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ws=!1;function $x(t,n){switch(t){case"compositionend":return op(n);case"keypress":return n.which!==32?null:(sp=!0,ap);case"textInput":return t=n.data,t===ap&&sp?null:t;default:return null}}function tv(t,n){if(Ws)return t==="compositionend"||!ou&&rp(t,n)?(t=Jh(),il=nu=Na=null,Ws=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ip&&n.locale!=="ko"?null:n.data;default:return null}}var ev={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ev[t.type]:n==="textarea"}function cp(t,n,a,r){ks?Xs?Xs.push(r):Xs=[r]:ks=r,n=Kl(n,"onChange"),0<n.length&&(a=new rl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var to=null,eo=null;function nv(t){W0(t,0)}function ll(t){var n=fs(t);if(tn(n))return t}function up(t,n){if(t==="change")return n}var fp=!1;if(Ki){var lu;if(Ki){var cu="oninput"in document;if(!cu){var dp=document.createElement("div");dp.setAttribute("oninput","return;"),cu=typeof dp.oninput=="function"}lu=cu}else lu=!1;fp=lu&&(!document.documentMode||9<document.documentMode)}function hp(){to&&(to.detachEvent("onpropertychange",pp),eo=to=null)}function pp(t){if(t.propertyName==="value"&&ll(eo)){var n=[];cp(n,eo,t,$c(t)),Qh(nv,n)}}function iv(t,n,a){t==="focusin"?(hp(),to=n,eo=a,to.attachEvent("onpropertychange",pp)):t==="focusout"&&hp()}function av(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ll(eo)}function sv(t,n){if(t==="click")return ll(n)}function rv(t,n){if(t==="input"||t==="change")return ll(n)}function ov(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ti=typeof Object.is=="function"?Object.is:ov;function no(t,n){if(ti(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!An.call(n,u)||!ti(t[u],n[u]))return!1}return!0}function mp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gp(t,n){var a=mp(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=mp(a)}}function _p(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?_p(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function xp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Ye(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Ye(t.document)}return n}function uu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var lv=Ki&&"documentMode"in document&&11>=document.documentMode,qs=null,fu=null,io=null,du=!1;function vp(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;du||qs==null||qs!==Ye(r)||(r=qs,"selectionStart"in r&&uu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),io&&no(io,r)||(io=r,r=Kl(fu,"onSelect"),0<r.length&&(n=new rl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=qs)))}function ps(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var js={animationend:ps("Animation","AnimationEnd"),animationiteration:ps("Animation","AnimationIteration"),animationstart:ps("Animation","AnimationStart"),transitionrun:ps("Transition","TransitionRun"),transitionstart:ps("Transition","TransitionStart"),transitioncancel:ps("Transition","TransitionCancel"),transitionend:ps("Transition","TransitionEnd")},hu={},Sp={};Ki&&(Sp=document.createElement("div").style,"AnimationEvent"in window||(delete js.animationend.animation,delete js.animationiteration.animation,delete js.animationstart.animation),"TransitionEvent"in window||delete js.transitionend.transition);function ms(t){if(hu[t])return hu[t];if(!js[t])return t;var n=js[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Sp)return hu[t]=n[a];return t}var yp=ms("animationend"),Mp=ms("animationiteration"),Ep=ms("animationstart"),cv=ms("transitionrun"),uv=ms("transitionstart"),fv=ms("transitioncancel"),bp=ms("transitionend"),Tp=new Map,pu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pu.push("scrollEnd");function bi(t,n){Tp.set(t,n),q(n,[t])}var cl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],Ys=0,mu=0;function ul(){for(var t=Ys,n=mu=Ys=0;n<t;){var a=ui[n];ui[n++]=null;var r=ui[n];ui[n++]=null;var u=ui[n];ui[n++]=null;var f=ui[n];if(ui[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&Ap(a,u,f)}}function fl(t,n,a,r){ui[Ys++]=t,ui[Ys++]=n,ui[Ys++]=a,ui[Ys++]=r,mu|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function gu(t,n,a,r){return fl(t,n,a,r),dl(t)}function gs(t,n){return fl(t,null,null,n),dl(t)}function Ap(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Ft(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function dl(t){if(50<Ao)throw Ao=0,Af=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Zs={};function dv(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,n,a,r){return new dv(t,n,a,r)}function _u(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Qi(t,n){var a=t.alternate;return a===null?(a=ei(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Rp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function hl(t,n,a,r,u,f){var _=0;if(r=t,typeof t=="function")_u(t)&&(_=1);else if(typeof t=="string")_=_S(t,a,At.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case F:return t=ei(31,a,n,u),t.elementType=F,t.lanes=f,t;case D:return _s(a.children,u,f,n);case y:_=8,u|=24;break;case v:return t=ei(12,a,n,u|2),t.elementType=v,t.lanes=f,t;case X:return t=ei(13,a,n,u),t.elementType=X,t.lanes=f,t;case O:return t=ei(19,a,n,u),t.elementType=O,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case P:_=10;break t;case w:_=9;break t;case L:_=11;break t;case I:_=14;break t;case b:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ei(_,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function _s(t,n,a,r){return t=ei(7,t,r,n),t.lanes=a,t}function xu(t,n,a){return t=ei(6,t,null,n),t.lanes=a,t}function Cp(t){var n=ei(18,null,null,0);return n.stateNode=t,n}function vu(t,n,a){return n=ei(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var wp=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var a=wp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Ke(n)},wp.set(t,n),n)}return{value:t,source:n,stack:Ke(n)}}var Ks=[],Qs=0,pl=null,ao=0,di=[],hi=0,Ua=null,Fi=1,Ii="";function Ji(t,n){Ks[Qs++]=ao,Ks[Qs++]=pl,pl=t,ao=n}function Dp(t,n,a){di[hi++]=Fi,di[hi++]=Ii,di[hi++]=Ua,Ua=t;var r=Fi;t=Ii;var u=32-Ft(r)-1;r&=~(1<<u),a+=1;var f=32-Ft(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Fi=1<<32-Ft(n)+u|a<<u|r,Ii=f+t}else Fi=1<<f|a<<u|r,Ii=t}function Su(t){t.return!==null&&(Ji(t,1),Dp(t,1,0))}function yu(t){for(;t===pl;)pl=Ks[--Qs],Ks[Qs]=null,ao=Ks[--Qs],Ks[Qs]=null;for(;t===Ua;)Ua=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null,Fi=di[--hi],di[hi]=null}function Np(t,n){di[hi++]=Fi,di[hi++]=Ii,di[hi++]=Ua,Fi=n.id,Ii=n.overflow,Ua=t}var Cn=null,Qe=null,be=!1,La=null,pi=!1,Mu=Error(s(519));function Oa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw so(fi(n,t)),Mu}function Up(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[un]=t,n[Rn]=r,a){case"dialog":ve("cancel",n),ve("close",n);break;case"iframe":case"object":case"embed":ve("load",n);break;case"video":case"audio":for(a=0;a<Co.length;a++)ve(Co[a],n);break;case"source":ve("error",n);break;case"img":case"image":case"link":ve("error",n),ve("load",n);break;case"details":ve("toggle",n);break;case"input":ve("invalid",n),On(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ve("invalid",n);break;case"textarea":ve("invalid",n),Mi(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Z0(n.textContent,a)?(r.popover!=null&&(ve("beforetoggle",n),ve("toggle",n)),r.onScroll!=null&&ve("scroll",n),r.onScrollEnd!=null&&ve("scrollend",n),r.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Oa(t,!0)}function Lp(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:Cn=Cn.return}}function Js(t){if(t!==Cn)return!1;if(!be)return Lp(t),be=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Gf(t.type,t.memoizedProps)),a=!a),a&&Qe&&Oa(t),Lp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=ag(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=ag(t)}else n===27?(n=Qe,Ya(t.type)?(t=qf,qf=null,Qe=t):Qe=n):Qe=Cn?gi(t.stateNode.nextSibling):null;return!0}function xs(){Qe=Cn=null,be=!1}function Eu(){var t=La;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),La=null),t}function so(t){La===null?La=[t]:La.push(t)}var bu=U(null),vs=null,$i=null;function Pa(t,n,a){vt(bu,n._currentValue),n._currentValue=a}function ta(t){t._currentValue=bu.current,Q(bu)}function Tu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Au(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=u;for(var z=0;z<n.length;z++)if(R.context===n[z]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),Tu(f.return,a,t),r||(_=null);break t}f=R.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),Tu(_,a,t),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function $s(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var R=u.type;ti(u.pendingProps.value,_.value)||(t!==null?t.push(R):t=[R])}}else if(u===St.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Lo):t=[Lo])}u=u.return}t!==null&&Au(n,t,a,r),n.flags|=262144}function ml(t){for(t=t.firstContext;t!==null;){if(!ti(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ss(t){vs=t,$i=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Op(vs,t)}function gl(t,n){return vs===null&&Ss(t),Op(t,n)}function Op(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},$i===null){if(t===null)throw Error(s(308));$i=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else $i=$i.next=n;return a}var hv=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},pv=o.unstable_scheduleCallback,mv=o.unstable_NormalPriority,mn={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ru(){return{controller:new hv,data:new Map,refCount:0}}function ro(t){t.refCount--,t.refCount===0&&pv(mv,function(){t.controller.abort()})}var oo=null,Cu=0,tr=0,er=null;function gv(t,n){if(oo===null){var a=oo=[];Cu=0,tr=Uf(),er={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Cu++,n.then(Pp,Pp),n}function Pp(){if(--Cu===0&&oo!==null){er!==null&&(er.status="fulfilled");var t=oo;oo=null,tr=0,er=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function _v(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Fp=N.S;N.S=function(t,n){v0=Ct(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&gv(t,n),Fp!==null&&Fp(t,n)};var ys=U(null);function wu(){var t=ys.current;return t!==null?t:Ze.pooledCache}function _l(t,n){n===null?vt(ys,ys.current):vt(ys,n.pool)}function Ip(){var t=wu();return t===null?null:{parent:mn._currentValue,pool:t}}var nr=Error(s(460)),Du=Error(s(474)),xl=Error(s(542)),vl={then:function(){}};function Bp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function zp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Gp(t),t;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Gp(t),t}throw Es=n,nr}}function Ms(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Es=a,nr):a}}var Es=null;function Hp(){if(Es===null)throw Error(s(459));var t=Es;return Es=null,t}function Gp(t){if(t===nr||t===xl)throw Error(s(483))}var ir=null,lo=0;function Sl(t){var n=lo;return lo+=1,ir===null&&(ir=[]),zp(ir,t,n)}function co(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function yl(t,n){throw n.$$typeof===g?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Vp(t){function n(Y,k){if(t){var $=Y.deletions;$===null?(Y.deletions=[k],Y.flags|=16):$.push(k)}}function a(Y,k){if(!t)return null;for(;k!==null;)n(Y,k),k=k.sibling;return null}function r(Y){for(var k=new Map;Y!==null;)Y.key!==null?k.set(Y.key,Y):k.set(Y.index,Y),Y=Y.sibling;return k}function u(Y,k){return Y=Qi(Y,k),Y.index=0,Y.sibling=null,Y}function f(Y,k,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<k?(Y.flags|=67108866,k):$):(Y.flags|=67108866,k)):(Y.flags|=1048576,k)}function _(Y){return t&&Y.alternate===null&&(Y.flags|=67108866),Y}function R(Y,k,$,mt){return k===null||k.tag!==6?(k=xu($,Y.mode,mt),k.return=Y,k):(k=u(k,$),k.return=Y,k)}function z(Y,k,$,mt){var Qt=$.type;return Qt===D?dt(Y,k,$.props.children,mt,$.key):k!==null&&(k.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===b&&Ms(Qt)===k.type)?(k=u(k,$.props),co(k,$),k.return=Y,k):(k=hl($.type,$.key,$.props,null,Y.mode,mt),co(k,$),k.return=Y,k)}function tt(Y,k,$,mt){return k===null||k.tag!==4||k.stateNode.containerInfo!==$.containerInfo||k.stateNode.implementation!==$.implementation?(k=vu($,Y.mode,mt),k.return=Y,k):(k=u(k,$.children||[]),k.return=Y,k)}function dt(Y,k,$,mt,Qt){return k===null||k.tag!==7?(k=_s($,Y.mode,mt,Qt),k.return=Y,k):(k=u(k,$),k.return=Y,k)}function xt(Y,k,$){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=xu(""+k,Y.mode,$),k.return=Y,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case M:return $=hl(k.type,k.key,k.props,null,Y.mode,$),co($,k),$.return=Y,$;case A:return k=vu(k,Y.mode,$),k.return=Y,k;case b:return k=Ms(k),xt(Y,k,$)}if(j(k)||J(k))return k=_s(k,Y.mode,$,null),k.return=Y,k;if(typeof k.then=="function")return xt(Y,Sl(k),$);if(k.$$typeof===P)return xt(Y,gl(Y,k),$);yl(Y,k)}return null}function at(Y,k,$,mt){var Qt=k!==null?k.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Qt!==null?null:R(Y,k,""+$,mt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case M:return $.key===Qt?z(Y,k,$,mt):null;case A:return $.key===Qt?tt(Y,k,$,mt):null;case b:return $=Ms($),at(Y,k,$,mt)}if(j($)||J($))return Qt!==null?null:dt(Y,k,$,mt,null);if(typeof $.then=="function")return at(Y,k,Sl($),mt);if($.$$typeof===P)return at(Y,k,gl(Y,$),mt);yl(Y,$)}return null}function lt(Y,k,$,mt,Qt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Y=Y.get($)||null,R(k,Y,""+mt,Qt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case M:return Y=Y.get(mt.key===null?$:mt.key)||null,z(k,Y,mt,Qt);case A:return Y=Y.get(mt.key===null?$:mt.key)||null,tt(k,Y,mt,Qt);case b:return mt=Ms(mt),lt(Y,k,$,mt,Qt)}if(j(mt)||J(mt))return Y=Y.get($)||null,dt(k,Y,mt,Qt,null);if(typeof mt.then=="function")return lt(Y,k,$,Sl(mt),Qt);if(mt.$$typeof===P)return lt(Y,k,$,gl(k,mt),Qt);yl(k,mt)}return null}function qt(Y,k,$,mt){for(var Qt=null,De=null,Yt=k,fe=k=0,Me=null;Yt!==null&&fe<$.length;fe++){Yt.index>fe?(Me=Yt,Yt=null):Me=Yt.sibling;var Ne=at(Y,Yt,$[fe],mt);if(Ne===null){Yt===null&&(Yt=Me);break}t&&Yt&&Ne.alternate===null&&n(Y,Yt),k=f(Ne,k,fe),De===null?Qt=Ne:De.sibling=Ne,De=Ne,Yt=Me}if(fe===$.length)return a(Y,Yt),be&&Ji(Y,fe),Qt;if(Yt===null){for(;fe<$.length;fe++)Yt=xt(Y,$[fe],mt),Yt!==null&&(k=f(Yt,k,fe),De===null?Qt=Yt:De.sibling=Yt,De=Yt);return be&&Ji(Y,fe),Qt}for(Yt=r(Yt);fe<$.length;fe++)Me=lt(Yt,Y,fe,$[fe],mt),Me!==null&&(t&&Me.alternate!==null&&Yt.delete(Me.key===null?fe:Me.key),k=f(Me,k,fe),De===null?Qt=Me:De.sibling=Me,De=Me);return t&&Yt.forEach(function($a){return n(Y,$a)}),be&&Ji(Y,fe),Qt}function te(Y,k,$,mt){if($==null)throw Error(s(151));for(var Qt=null,De=null,Yt=k,fe=k=0,Me=null,Ne=$.next();Yt!==null&&!Ne.done;fe++,Ne=$.next()){Yt.index>fe?(Me=Yt,Yt=null):Me=Yt.sibling;var $a=at(Y,Yt,Ne.value,mt);if($a===null){Yt===null&&(Yt=Me);break}t&&Yt&&$a.alternate===null&&n(Y,Yt),k=f($a,k,fe),De===null?Qt=$a:De.sibling=$a,De=$a,Yt=Me}if(Ne.done)return a(Y,Yt),be&&Ji(Y,fe),Qt;if(Yt===null){for(;!Ne.done;fe++,Ne=$.next())Ne=xt(Y,Ne.value,mt),Ne!==null&&(k=f(Ne,k,fe),De===null?Qt=Ne:De.sibling=Ne,De=Ne);return be&&Ji(Y,fe),Qt}for(Yt=r(Yt);!Ne.done;fe++,Ne=$.next())Ne=lt(Yt,Y,fe,Ne.value,mt),Ne!==null&&(t&&Ne.alternate!==null&&Yt.delete(Ne.key===null?fe:Ne.key),k=f(Ne,k,fe),De===null?Qt=Ne:De.sibling=Ne,De=Ne);return t&&Yt.forEach(function(CS){return n(Y,CS)}),be&&Ji(Y,fe),Qt}function qe(Y,k,$,mt){if(typeof $=="object"&&$!==null&&$.type===D&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case M:t:{for(var Qt=$.key;k!==null;){if(k.key===Qt){if(Qt=$.type,Qt===D){if(k.tag===7){a(Y,k.sibling),mt=u(k,$.props.children),mt.return=Y,Y=mt;break t}}else if(k.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===b&&Ms(Qt)===k.type){a(Y,k.sibling),mt=u(k,$.props),co(mt,$),mt.return=Y,Y=mt;break t}a(Y,k);break}else n(Y,k);k=k.sibling}$.type===D?(mt=_s($.props.children,Y.mode,mt,$.key),mt.return=Y,Y=mt):(mt=hl($.type,$.key,$.props,null,Y.mode,mt),co(mt,$),mt.return=Y,Y=mt)}return _(Y);case A:t:{for(Qt=$.key;k!==null;){if(k.key===Qt)if(k.tag===4&&k.stateNode.containerInfo===$.containerInfo&&k.stateNode.implementation===$.implementation){a(Y,k.sibling),mt=u(k,$.children||[]),mt.return=Y,Y=mt;break t}else{a(Y,k);break}else n(Y,k);k=k.sibling}mt=vu($,Y.mode,mt),mt.return=Y,Y=mt}return _(Y);case b:return $=Ms($),qe(Y,k,$,mt)}if(j($))return qt(Y,k,$,mt);if(J($)){if(Qt=J($),typeof Qt!="function")throw Error(s(150));return $=Qt.call($),te(Y,k,$,mt)}if(typeof $.then=="function")return qe(Y,k,Sl($),mt);if($.$$typeof===P)return qe(Y,k,gl(Y,$),mt);yl(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,k!==null&&k.tag===6?(a(Y,k.sibling),mt=u(k,$),mt.return=Y,Y=mt):(a(Y,k),mt=xu($,Y.mode,mt),mt.return=Y,Y=mt),_(Y)):a(Y,k)}return function(Y,k,$,mt){try{lo=0;var Qt=qe(Y,k,$,mt);return ir=null,Qt}catch(Yt){if(Yt===nr||Yt===xl)throw Yt;var De=ei(29,Yt,null,Y.mode);return De.lanes=mt,De.return=Y,De}}}var bs=Vp(!0),kp=Vp(!1),Fa=!1;function Nu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Uu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=dl(t),Ap(t,null,a),n}return fl(t,r,n,a),dl(t)}function uo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ci(t,a)}}function Lu(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ou=!1;function fo(){if(Ou){var t=er;if(t!==null)throw t}}function ho(t,n,a,r){Ou=!1;var u=t.updateQueue;Fa=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var z=R,tt=z.next;z.next=null,_===null?f=tt:_.next=tt,_=z;var dt=t.alternate;dt!==null&&(dt=dt.updateQueue,R=dt.lastBaseUpdate,R!==_&&(R===null?dt.firstBaseUpdate=tt:R.next=tt,dt.lastBaseUpdate=z))}if(f!==null){var xt=u.baseState;_=0,dt=tt=z=null,R=f;do{var at=R.lane&-536870913,lt=at!==R.lane;if(lt?(ye&at)===at:(r&at)===at){at!==0&&at===tr&&(Ou=!0),dt!==null&&(dt=dt.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var qt=t,te=R;at=n;var qe=a;switch(te.tag){case 1:if(qt=te.payload,typeof qt=="function"){xt=qt.call(qe,xt,at);break t}xt=qt;break t;case 3:qt.flags=qt.flags&-65537|128;case 0:if(qt=te.payload,at=typeof qt=="function"?qt.call(qe,xt,at):qt,at==null)break t;xt=S({},xt,at);break t;case 2:Fa=!0}}at=R.callback,at!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[at]:lt.push(at))}else lt={lane:at,tag:R.tag,payload:R.payload,callback:R.callback,next:null},dt===null?(tt=dt=lt,z=xt):dt=dt.next=lt,_|=at;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;lt=R,R=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);dt===null&&(z=xt),u.baseState=z,u.firstBaseUpdate=tt,u.lastBaseUpdate=dt,f===null&&(u.shared.lanes=0),ka|=_,t.lanes=_,t.memoizedState=xt}}function Xp(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Wp(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Xp(a[t],n)}var ar=U(null),Ml=U(0);function qp(t,n){t=ca,vt(Ml,t),vt(ar,n),ca=t|n.baseLanes}function Pu(){vt(Ml,ca),vt(ar,ar.current)}function Fu(){ca=Ml.current,Q(ar),Q(Ml)}var ni=U(null),mi=null;function za(t){var n=t.alternate;vt(fn,fn.current&1),vt(ni,t),mi===null&&(n===null||ar.current!==null||n.memoizedState!==null)&&(mi=t)}function Iu(t){vt(fn,fn.current),vt(ni,t),mi===null&&(mi=t)}function jp(t){t.tag===22?(vt(fn,fn.current),vt(ni,t),mi===null&&(mi=t)):Ha()}function Ha(){vt(fn,fn.current),vt(ni,ni.current)}function ii(t){Q(ni),mi===t&&(mi=null),Q(fn)}var fn=U(0);function El(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Xf(a)||Wf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ea=0,ce=null,Xe=null,gn=null,bl=!1,sr=!1,Ts=!1,Tl=0,po=0,rr=null,xv=0;function rn(){throw Error(s(321))}function Bu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ti(t[a],n[a]))return!1;return!0}function zu(t,n,a,r,u,f){return ea=f,ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,N.H=t===null||t.memoizedState===null?Dm:tf,Ts=!1,f=a(r,u),Ts=!1,sr&&(f=Zp(n,a,r,u)),Yp(t),f}function Yp(t){N.H=_o;var n=Xe!==null&&Xe.next!==null;if(ea=0,gn=Xe=ce=null,bl=!1,po=0,rr=null,n)throw Error(s(300));t===null||_n||(t=t.dependencies,t!==null&&ml(t)&&(_n=!0))}function Zp(t,n,a,r){ce=t;var u=0;do{if(sr&&(rr=null),po=0,sr=!1,25<=u)throw Error(s(301));if(u+=1,gn=Xe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}N.H=Nm,f=n(a,r)}while(sr);return f}function vv(){var t=N.H,n=t.useState()[0];return n=typeof n.then=="function"?mo(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(ce.flags|=1024),n}function Hu(){var t=Tl!==0;return Tl=0,t}function Gu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Vu(t){if(bl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}bl=!1}ea=0,gn=Xe=ce=null,sr=!1,po=Tl=0,rr=null}function zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?ce.memoizedState=gn=t:gn=gn.next=t,gn}function dn(){if(Xe===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=gn===null?ce.memoizedState:gn.next;if(n!==null)gn=n,Xe=t;else{if(t===null)throw ce.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},gn===null?ce.memoizedState=gn=t:gn=gn.next=t}return gn}function Al(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mo(t){var n=po;return po+=1,rr===null&&(rr=[]),t=zp(rr,t,n),n=ce,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,N.H=n===null||n.memoizedState===null?Dm:tf),t}function Rl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return mo(t);if(t.$$typeof===P)return wn(t)}throw Error(s(438,String(t)))}function ku(t){var n=null,a=ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ce.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Al(),ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Z;return n.index++,a}function na(t,n){return typeof n=="function"?n(t):n}function Cl(t){var n=dn();return Xu(n,Xe,t)}function Xu(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var R=_=null,z=null,tt=n,dt=!1;do{var xt=tt.lane&-536870913;if(xt!==tt.lane?(ye&xt)===xt:(ea&xt)===xt){var at=tt.revertLane;if(at===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),xt===tr&&(dt=!0);else if((ea&at)===at){tt=tt.next,at===tr&&(dt=!0);continue}else xt={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},z===null?(R=z=xt,_=f):z=z.next=xt,ce.lanes|=at,ka|=at;xt=tt.action,Ts&&a(f,xt),f=tt.hasEagerState?tt.eagerState:a(f,xt)}else at={lane:xt,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},z===null?(R=z=at,_=f):z=z.next=at,ce.lanes|=xt,ka|=xt;tt=tt.next}while(tt!==null&&tt!==n);if(z===null?_=f:z.next=R,!ti(f,t.memoizedState)&&(_n=!0,dt&&(a=er,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=z,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Wu(t){var n=dn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ti(f,n.memoizedState)||(_n=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Kp(t,n,a){var r=ce,u=dn(),f=be;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ti((Xe||u).memoizedState,a);if(_&&(u.memoizedState=a,_n=!0),u=u.queue,Yu($p.bind(null,r,u,t),[t]),u.getSnapshot!==n||_||gn!==null&&gn.memoizedState.tag&1){if(r.flags|=2048,or(9,{destroy:void 0},Jp.bind(null,r,u,a,n),null),Ze===null)throw Error(s(349));f||(ea&127)!==0||Qp(r,n,a)}return a}function Qp(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ce.updateQueue,n===null?(n=Al(),ce.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Jp(t,n,a,r){n.value=a,n.getSnapshot=r,tm(n)&&em(t)}function $p(t,n,a){return a(function(){tm(n)&&em(t)})}function tm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ti(t,a)}catch{return!0}}function em(t){var n=gs(t,2);n!==null&&jn(n,t,2)}function qu(t){var n=zn();if(typeof t=="function"){var a=t;if(t=a(),Ts){Pt(!0);try{a()}finally{Pt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:t},n}function nm(t,n,a,r){return t.baseState=a,Xu(t,Xe,typeof r=="function"?r:na)}function Sv(t,n,a,r,u){if(Nl(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};N.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,im(n,f)):(f.next=a.next,n.pending=a.next=f)}}function im(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=N.T,_={};N.T=_;try{var R=a(u,r),z=N.S;z!==null&&z(_,R),am(t,n,R)}catch(tt){ju(t,n,tt)}finally{f!==null&&_.types!==null&&(f.types=_.types),N.T=f}}else try{f=a(u,r),am(t,n,f)}catch(tt){ju(t,n,tt)}}function am(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){sm(t,n,r)},function(r){return ju(t,n,r)}):sm(t,n,a)}function sm(t,n,a){n.status="fulfilled",n.value=a,rm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,im(t,a)))}function ju(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,rm(n),n=n.next;while(n!==r)}t.action=null}function rm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function om(t,n){return n}function lm(t,n){if(be){var a=Ze.formState;if(a!==null){t:{var r=ce;if(be){if(Qe){e:{for(var u=Qe,f=pi;u.nodeType!==8;){if(!f){u=null;break e}if(u=gi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qe=gi(u.nextSibling),r=u.data==="F!";break t}}Oa(r)}r=!1}r&&(n=a[0])}}return a=zn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:om,lastRenderedState:n},a.queue=r,a=Rm.bind(null,ce,r),r.dispatch=a,r=qu(!1),f=$u.bind(null,ce,!1,r.queue),r=zn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=Sv.bind(null,ce,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function cm(t){var n=dn();return um(n,Xe,t)}function um(t,n,a){if(n=Xu(t,n,om)[0],t=Cl(na)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=mo(n)}catch(_){throw _===nr?xl:_}else r=n;n=dn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ce.flags|=2048,or(9,{destroy:void 0},yv.bind(null,u,a),null)),[r,f,t]}function yv(t,n){t.action=n}function fm(t){var n=dn(),a=Xe;if(a!==null)return um(n,a,t);dn(),n=n.memoizedState,a=dn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function or(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ce.updateQueue,n===null&&(n=Al(),ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function dm(){return dn().memoizedState}function wl(t,n,a,r){var u=zn();ce.flags|=t,u.memoizedState=or(1|n,{destroy:void 0},a,r===void 0?null:r)}function Dl(t,n,a,r){var u=dn();r=r===void 0?null:r;var f=u.memoizedState.inst;Xe!==null&&r!==null&&Bu(r,Xe.memoizedState.deps)?u.memoizedState=or(n,f,a,r):(ce.flags|=t,u.memoizedState=or(1|n,f,a,r))}function hm(t,n){wl(8390656,8,t,n)}function Yu(t,n){Dl(2048,8,t,n)}function Mv(t){ce.flags|=4;var n=ce.updateQueue;if(n===null)n=Al(),ce.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function pm(t){var n=dn().memoizedState;return Mv({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function mm(t,n){return Dl(4,2,t,n)}function gm(t,n){return Dl(4,4,t,n)}function _m(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function xm(t,n,a){a=a!=null?a.concat([t]):null,Dl(4,4,_m.bind(null,n,t),a)}function Zu(){}function vm(t,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Bu(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Sm(t,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Bu(n,r[1]))return r[0];if(r=t(),Ts){Pt(!0);try{t()}finally{Pt(!1)}}return a.memoizedState=[r,n],r}function Ku(t,n,a){return a===void 0||(ea&1073741824)!==0&&(ye&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=y0(),ce.lanes|=t,ka|=t,a)}function ym(t,n,a,r){return ti(a,n)?a:ar.current!==null?(t=Ku(t,a,r),ti(t,n)||(_n=!0),t):(ea&42)===0||(ea&1073741824)!==0&&(ye&261930)===0?(_n=!0,t.memoizedState=a):(t=y0(),ce.lanes|=t,ka|=t,n)}function Mm(t,n,a,r,u){var f=B.p;B.p=f!==0&&8>f?f:8;var _=N.T,R={};N.T=R,$u(t,!1,n,a);try{var z=u(),tt=N.S;if(tt!==null&&tt(R,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var dt=_v(z,r);go(t,n,dt,ri(t))}else go(t,n,r,ri(t))}catch(xt){go(t,n,{then:function(){},status:"rejected",reason:xt},ri())}finally{B.p=f,_!==null&&R.types!==null&&(_.types=R.types),N.T=_}}function Ev(){}function Qu(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=Em(t).queue;Mm(t,u,n,ot,a===null?Ev:function(){return bm(t),a(r)})}function Em(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ot,baseState:ot,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:ot},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function bm(t){var n=Em(t);n.next===null&&(n=t.alternate.memoizedState),go(t,n.next.queue,{},ri())}function Ju(){return wn(Lo)}function Tm(){return dn().memoizedState}function Am(){return dn().memoizedState}function bv(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ri();t=Ia(a);var r=Ba(n,t,a);r!==null&&(jn(r,n,a),uo(r,n,a)),n={cache:Ru()},t.payload=n;return}n=n.return}}function Tv(t,n,a){var r=ri();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Nl(t)?Cm(n,a):(a=gu(t,n,a,r),a!==null&&(jn(a,t,r),wm(a,n,r)))}function Rm(t,n,a){var r=ri();go(t,n,a,r)}function go(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Nl(t))Cm(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,R=f(_,a);if(u.hasEagerState=!0,u.eagerState=R,ti(R,_))return fl(t,n,u,0),Ze===null&&ul(),!1}catch{}if(a=gu(t,n,u,r),a!==null)return jn(a,t,r),wm(a,n,r),!0}return!1}function $u(t,n,a,r){if(r={lane:2,revertLane:Uf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Nl(t)){if(n)throw Error(s(479))}else n=gu(t,a,r,2),n!==null&&jn(n,t,2)}function Nl(t){var n=t.alternate;return t===ce||n!==null&&n===ce}function Cm(t,n){sr=bl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function wm(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ci(t,a)}}var _o={readContext:wn,use:Rl,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn};_o.useEffectEvent=rn;var Dm={readContext:wn,use:Rl,useCallback:function(t,n){return zn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:hm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,wl(4194308,4,_m.bind(null,n,t),a)},useLayoutEffect:function(t,n){return wl(4194308,4,t,n)},useInsertionEffect:function(t,n){wl(4,2,t,n)},useMemo:function(t,n){var a=zn();n=n===void 0?null:n;var r=t();if(Ts){Pt(!0);try{t()}finally{Pt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=zn();if(a!==void 0){var u=a(n);if(Ts){Pt(!0);try{a(n)}finally{Pt(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=Tv.bind(null,ce,t),[r.memoizedState,t]},useRef:function(t){var n=zn();return t={current:t},n.memoizedState=t},useState:function(t){t=qu(t);var n=t.queue,a=Rm.bind(null,ce,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Zu,useDeferredValue:function(t,n){var a=zn();return Ku(a,t,n)},useTransition:function(){var t=qu(!1);return t=Mm.bind(null,ce,t.queue,!0,!1),zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ce,u=zn();if(be){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(ye&127)!==0||Qp(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,hm($p.bind(null,r,f,t),[t]),r.flags|=2048,or(9,{destroy:void 0},Jp.bind(null,r,f,a,n),null),a},useId:function(){var t=zn(),n=Ze.identifierPrefix;if(be){var a=Ii,r=Fi;a=(r&~(1<<32-Ft(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Tl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=xv++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Ju,useFormState:lm,useActionState:lm,useOptimistic:function(t){var n=zn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$u.bind(null,ce,!0,a),a.dispatch=n,[t,n]},useMemoCache:ku,useCacheRefresh:function(){return zn().memoizedState=bv.bind(null,ce)},useEffectEvent:function(t){var n=zn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},tf={readContext:wn,use:Rl,useCallback:vm,useContext:wn,useEffect:Yu,useImperativeHandle:xm,useInsertionEffect:mm,useLayoutEffect:gm,useMemo:Sm,useReducer:Cl,useRef:dm,useState:function(){return Cl(na)},useDebugValue:Zu,useDeferredValue:function(t,n){var a=dn();return ym(a,Xe.memoizedState,t,n)},useTransition:function(){var t=Cl(na)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:mo(t),n]},useSyncExternalStore:Kp,useId:Tm,useHostTransitionStatus:Ju,useFormState:cm,useActionState:cm,useOptimistic:function(t,n){var a=dn();return nm(a,Xe,t,n)},useMemoCache:ku,useCacheRefresh:Am};tf.useEffectEvent=pm;var Nm={readContext:wn,use:Rl,useCallback:vm,useContext:wn,useEffect:Yu,useImperativeHandle:xm,useInsertionEffect:mm,useLayoutEffect:gm,useMemo:Sm,useReducer:Wu,useRef:dm,useState:function(){return Wu(na)},useDebugValue:Zu,useDeferredValue:function(t,n){var a=dn();return Xe===null?Ku(a,t,n):ym(a,Xe.memoizedState,t,n)},useTransition:function(){var t=Wu(na)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:mo(t),n]},useSyncExternalStore:Kp,useId:Tm,useHostTransitionStatus:Ju,useFormState:fm,useActionState:fm,useOptimistic:function(t,n){var a=dn();return Xe!==null?nm(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ku,useCacheRefresh:Am};Nm.useEffectEvent=pm;function ef(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:S({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var nf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ri(),u=Ia(r);u.payload=n,a!=null&&(u.callback=a),n=Ba(t,u,r),n!==null&&(jn(n,t,r),uo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ri(),u=Ia(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ba(t,u,r),n!==null&&(jn(n,t,r),uo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ri(),r=Ia(a);r.tag=2,n!=null&&(r.callback=n),n=Ba(t,r,a),n!==null&&(jn(n,t,a),uo(n,t,a))}};function Um(t,n,a,r,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!no(a,r)||!no(u,f):!0}function Lm(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&nf.enqueueReplaceState(n,n.state,null)}function As(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=S({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Om(t){cl(t)}function Pm(t){console.error(t)}function Fm(t){cl(t)}function Ul(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Im(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function af(t,n,a){return a=Ia(a),a.tag=3,a.payload={element:null},a.callback=function(){Ul(t,n)},a}function Bm(t){return t=Ia(t),t.tag=3,t}function zm(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){Im(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Im(n,a,r),typeof u!="function"&&(Xa===null?Xa=new Set([this]):Xa.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function Av(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&$s(n,a,u,!0),a=ni.current,a!==null){switch(a.tag){case 31:case 13:return mi===null?Xl():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===vl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),wf(t,r,u)),!1;case 22:return a.flags|=65536,r===vl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),wf(t,r,u)),!1}throw Error(s(435,a.tag))}return wf(t,r,u),Xl(),!1}if(be)return n=ni.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Mu&&(t=Error(s(422),{cause:r}),so(fi(t,a)))):(r!==Mu&&(n=Error(s(423),{cause:r}),so(fi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=fi(r,a),u=af(t.stateNode,r,u),Lu(t,u),on!==4&&(on=2)),!1;var f=Error(s(520),{cause:r});if(f=fi(f,a),To===null?To=[f]:To.push(f),on!==4&&(on=2),n===null)return!0;r=fi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=af(a.stateNode,r,t),Lu(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Xa===null||!Xa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Bm(u),zm(u,t,a,r),Lu(a,u),!1}a=a.return}while(a!==null);return!1}var sf=Error(s(461)),_n=!1;function Dn(t,n,a,r){n.child=t===null?kp(n,null,a,r):bs(n,t.child,a,r)}function Hm(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var R in r)R!=="ref"&&(_[R]=r[R])}else _=r;return Ss(n),r=zu(t,n,a,_,f,u),R=Hu(),t!==null&&!_n?(Gu(t,n,u),ia(t,n,u)):(be&&R&&Su(n),n.flags|=1,Dn(t,n,r,u),n.child)}function Gm(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!_u(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Vm(t,n,f,r,u)):(t=hl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!hf(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:no,a(_,r)&&t.ref===n.ref)return ia(t,n,u)}return n.flags|=1,t=Qi(f,r),t.ref=n.ref,t.return=n,n.child=t}function Vm(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(no(f,r)&&t.ref===n.ref)if(_n=!1,n.pendingProps=r=f,hf(t,u))(t.flags&131072)!==0&&(_n=!0);else return n.lanes=t.lanes,ia(t,n,u)}return rf(t,n,a,r,u)}function km(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Xm(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&_l(n,f!==null?f.cachePool:null),f!==null?qp(n,f):Pu(),jp(n);else return r=n.lanes=536870912,Xm(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(_l(n,f.cachePool),qp(n,f),Ha(),n.memoizedState=null):(t!==null&&_l(n,null),Pu(),Ha());return Dn(t,n,u,a),n.child}function xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Xm(t,n,a,r,u){var f=wu();return f=f===null?null:{parent:mn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&_l(n,null),Pu(),jp(n),t!==null&&$s(t,n,r,!0),n.childLanes=u,null}function Ll(t,n){return n=Pl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Wm(t,n,a){return bs(n,t.child,null,a),t=Ll(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function Rv(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(be){if(r.mode==="hidden")return t=Ll(n,r),n.lanes=536870912,xo(null,t);if(Iu(n),(t=Qe)?(t=ig(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Fi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=Cp(t),a.return=n,n.child=a,Cn=n,Qe=null)):t=null,t===null)throw Oa(n);return n.lanes=536870912,null}return Ll(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Iu(n),u)if(n.flags&256)n.flags&=-257,n=Wm(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(_n||$s(t,n,a,!1),u=(a&t.childLanes)!==0,_n||u){if(r=Ze,r!==null&&(_=Qn(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,gs(t,_),jn(r,t,_),sf;Xl(),n=Wm(t,n,a)}else t=f.treeContext,Qe=gi(_.nextSibling),Cn=n,be=!0,La=null,pi=!1,t!==null&&Np(n,t),n=Ll(n,r),n.flags|=4096;return n}return t=Qi(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ol(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function rf(t,n,a,r,u){return Ss(n),a=zu(t,n,a,r,void 0,u),r=Hu(),t!==null&&!_n?(Gu(t,n,u),ia(t,n,u)):(be&&r&&Su(n),n.flags|=1,Dn(t,n,a,u),n.child)}function qm(t,n,a,r,u,f){return Ss(n),n.updateQueue=null,a=Zp(n,r,a,u),Yp(t),r=Hu(),t!==null&&!_n?(Gu(t,n,f),ia(t,n,f)):(be&&r&&Su(n),n.flags|=1,Dn(t,n,a,f),n.child)}function jm(t,n,a,r,u){if(Ss(n),n.stateNode===null){var f=Zs,_=a.contextType;typeof _=="object"&&_!==null&&(f=wn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=nf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Nu(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?wn(_):Zs,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(ef(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&nf.enqueueReplaceState(f,f.state,null),ho(n,r,f,u),fo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var R=n.memoizedProps,z=As(a,R);f.props=z;var tt=f.context,dt=a.contextType;_=Zs,typeof dt=="object"&&dt!==null&&(_=wn(dt));var xt=a.getDerivedStateFromProps;dt=typeof xt=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||tt!==_)&&Lm(n,f,r,_),Fa=!1;var at=n.memoizedState;f.state=at,ho(n,r,f,u),fo(),tt=n.memoizedState,R||at!==tt||Fa?(typeof xt=="function"&&(ef(n,a,xt,r),tt=n.memoizedState),(z=Fa||Um(n,a,z,r,at,tt,_))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=tt),f.props=r,f.state=tt,f.context=_,r=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Uu(t,n),_=n.memoizedProps,dt=As(a,_),f.props=dt,xt=n.pendingProps,at=f.context,tt=a.contextType,z=Zs,typeof tt=="object"&&tt!==null&&(z=wn(tt)),R=a.getDerivedStateFromProps,(tt=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==xt||at!==z)&&Lm(n,f,r,z),Fa=!1,at=n.memoizedState,f.state=at,ho(n,r,f,u),fo();var lt=n.memoizedState;_!==xt||at!==lt||Fa||t!==null&&t.dependencies!==null&&ml(t.dependencies)?(typeof R=="function"&&(ef(n,a,R,r),lt=n.memoizedState),(dt=Fa||Um(n,a,dt,r,at,lt,z)||t!==null&&t.dependencies!==null&&ml(t.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,lt,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,lt,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&at===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&at===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=lt),f.props=r,f.state=lt,f.context=z,r=dt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&at===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&at===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Ol(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=bs(n,t.child,null,u),n.child=bs(n,null,a,u)):Dn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=ia(t,n,u),t}function Ym(t,n,a,r){return xs(),n.flags|=256,Dn(t,n,a,r),n.child}var of={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lf(t){return{baseLanes:t,cachePool:Ip()}}function cf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=si),t}function Zm(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(fn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(be){if(u?za(n):Ha(),(t=Qe)?(t=ig(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Fi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=Cp(t),a.return=n,n.child=a,Cn=n,Qe=null)):t=null,t===null)throw Oa(n);return Wf(t)?n.lanes=32:n.lanes=536870912,null}var R=r.children;return r=r.fallback,u?(Ha(),u=n.mode,R=Pl({mode:"hidden",children:R},u),r=_s(r,u,a,null),R.return=n,r.return=n,R.sibling=r,n.child=R,r=n.child,r.memoizedState=lf(a),r.childLanes=cf(t,_,a),n.memoizedState=of,xo(null,r)):(za(n),uf(n,R))}var z=t.memoizedState;if(z!==null&&(R=z.dehydrated,R!==null)){if(f)n.flags&256?(za(n),n.flags&=-257,n=ff(t,n,a)):n.memoizedState!==null?(Ha(),n.child=t.child,n.flags|=128,n=null):(Ha(),R=r.fallback,u=n.mode,r=Pl({mode:"visible",children:r.children},u),R=_s(R,u,a,null),R.flags|=2,r.return=n,R.return=n,r.sibling=R,n.child=r,bs(n,t.child,null,a),r=n.child,r.memoizedState=lf(a),r.childLanes=cf(t,_,a),n.memoizedState=of,n=xo(null,r));else if(za(n),Wf(R)){if(_=R.nextSibling&&R.nextSibling.dataset,_)var tt=_.dgst;_=tt,r=Error(s(419)),r.stack="",r.digest=_,so({value:r,source:null,stack:null}),n=ff(t,n,a)}else if(_n||$s(t,n,a,!1),_=(a&t.childLanes)!==0,_n||_){if(_=Ze,_!==null&&(r=Qn(_,a),r!==0&&r!==z.retryLane))throw z.retryLane=r,gs(t,r),jn(_,t,r),sf;Xf(R)||Xl(),n=ff(t,n,a)}else Xf(R)?(n.flags|=192,n.child=t.child,n=null):(t=z.treeContext,Qe=gi(R.nextSibling),Cn=n,be=!0,La=null,pi=!1,t!==null&&Np(n,t),n=uf(n,r.children),n.flags|=4096);return n}return u?(Ha(),R=r.fallback,u=n.mode,z=t.child,tt=z.sibling,r=Qi(z,{mode:"hidden",children:r.children}),r.subtreeFlags=z.subtreeFlags&65011712,tt!==null?R=Qi(tt,R):(R=_s(R,u,a,null),R.flags|=2),R.return=n,r.return=n,r.sibling=R,n.child=r,xo(null,r),r=n.child,R=t.child.memoizedState,R===null?R=lf(a):(u=R.cachePool,u!==null?(z=mn._currentValue,u=u.parent!==z?{parent:z,pool:z}:u):u=Ip(),R={baseLanes:R.baseLanes|a,cachePool:u}),r.memoizedState=R,r.childLanes=cf(t,_,a),n.memoizedState=of,xo(t.child,r)):(za(n),a=t.child,t=a.sibling,a=Qi(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function uf(t,n){return n=Pl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Pl(t,n){return t=ei(22,t,null,n),t.lanes=0,t}function ff(t,n,a){return bs(n,t.child,null,a),t=uf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Km(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Tu(t.return,n,a)}function df(t,n,a,r,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function Qm(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=fn.current,R=(_&2)!==0;if(R?(_=_&1|2,n.flags|=128):_&=1,vt(fn,_),Dn(t,n,r,a),r=be?ao:0,!R&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Km(t,a,n);else if(t.tag===19)Km(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&El(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),df(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&El(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}df(n,!0,a,null,f,r);break;case"together":df(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function ia(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ka|=n.lanes,(a&n.childLanes)===0)if(t!==null){if($s(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Qi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Qi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function hf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ml(t)))}function Cv(t,n,a){switch(n.tag){case 3:bt(n,n.stateNode.containerInfo),Pa(n,mn,t.memoizedState.cache),xs();break;case 27:case 5:ee(n);break;case 4:bt(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Iu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(za(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Zm(t,n,a):(za(n),t=ia(t,n,a),t!==null?t.sibling:null);za(n);break;case 19:var u=(t.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||($s(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Qm(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),vt(fn,fn.current),r)break;return null;case 22:return n.lanes=0,km(t,n,a,n.pendingProps);case 24:Pa(n,mn,t.memoizedState.cache)}return ia(t,n,a)}function Jm(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)_n=!0;else{if(!hf(t,a)&&(n.flags&128)===0)return _n=!1,Cv(t,n,a);_n=(t.flags&131072)!==0}else _n=!1,be&&(n.flags&1048576)!==0&&Dp(n,ao,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ms(n.elementType),n.type=t,typeof t=="function")_u(t)?(r=As(t,r),n.tag=1,n=jm(null,n,t,r,a)):(n.tag=0,n=rf(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===L){n.tag=11,n=Hm(null,n,t,r,a);break t}else if(u===I){n.tag=14,n=Gm(null,n,t,r,a);break t}}throw n=pt(t)||t,Error(s(306,n,""))}}return n;case 0:return rf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=As(r,n.pendingProps),jm(t,n,r,u,a);case 3:t:{if(bt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Uu(t,n),ho(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Pa(n,mn,r),r!==f.cache&&Au(n,[mn],a,!0),fo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Ym(t,n,r,a);break t}else if(r!==u){u=fi(Error(s(424)),n),so(u),n=Ym(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=gi(t.firstChild),Cn=n,be=!0,La=null,pi=!0,a=kp(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(xs(),r===u){n=ia(t,n,a);break t}Dn(t,n,r,a)}n=n.child}return n;case 26:return Ol(t,n),t===null?(a=cg(n.type,null,n.pendingProps,null))?n.memoizedState=a:be||(a=n.type,t=n.pendingProps,r=Ql(rt.current).createElement(a),r[un]=n,r[Rn]=t,Nn(r,a,t),pn(r),n.stateNode=r):n.memoizedState=cg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ee(n),t===null&&be&&(r=n.stateNode=rg(n.type,n.pendingProps,rt.current),Cn=n,pi=!0,u=Qe,Ya(n.type)?(qf=u,Qe=gi(r.firstChild)):Qe=u),Dn(t,n,n.pendingProps.children,a),Ol(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&be&&((u=r=Qe)&&(r=aS(r,n.type,n.pendingProps,pi),r!==null?(n.stateNode=r,Cn=n,Qe=gi(r.firstChild),pi=!1,u=!0):u=!1),u||Oa(n)),ee(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,Gf(u,f)?r=null:_!==null&&Gf(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=zu(t,n,vv,null,null,a),Lo._currentValue=u),Ol(t,n),Dn(t,n,r,a),n.child;case 6:return t===null&&be&&((t=a=Qe)&&(a=sS(a,n.pendingProps,pi),a!==null?(n.stateNode=a,Cn=n,Qe=null,t=!0):t=!1),t||Oa(n)),null;case 13:return Zm(t,n,a);case 4:return bt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=bs(n,null,r,a):Dn(t,n,r,a),n.child;case 11:return Hm(t,n,n.type,n.pendingProps,a);case 7:return Dn(t,n,n.pendingProps,a),n.child;case 8:return Dn(t,n,n.pendingProps.children,a),n.child;case 12:return Dn(t,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,Pa(n,n.type,r.value),Dn(t,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,Ss(n),u=wn(u),r=r(u),n.flags|=1,Dn(t,n,r,a),n.child;case 14:return Gm(t,n,n.type,n.pendingProps,a);case 15:return Vm(t,n,n.type,n.pendingProps,a);case 19:return Qm(t,n,a);case 31:return Rv(t,n,a);case 22:return km(t,n,a,n.pendingProps);case 24:return Ss(n),r=wn(mn),t===null?(u=wu(),u===null&&(u=Ze,f=Ru(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Nu(n),Pa(n,mn,u)):((t.lanes&a)!==0&&(Uu(t,n),ho(n,null,null,a),fo()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Pa(n,mn,r)):(r=f.cache,Pa(n,mn,r),r!==u.cache&&Au(n,[mn],a,!0))),Dn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function aa(t){t.flags|=4}function pf(t,n,a,r,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(T0())t.flags|=8192;else throw Es=vl,Du}else t.flags&=-16777217}function $m(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!pg(n))if(T0())t.flags|=8192;else throw Es=vl,Du}function Fl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?yt():536870912,t.lanes|=n,fr|=n)}function vo(t,n){if(!be)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function wv(t,n,a){var r=n.pendingProps;switch(yu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ta(mn),Gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Js(n)?aa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Eu())),Je(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(aa(n),f!==null?(Je(n),$m(n,f)):(Je(n),pf(n,u,null,r,a))):f?f!==t.memoizedState?(aa(n),Je(n),$m(n,f)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&aa(n),Je(n),pf(n,u,t,r,a)),null;case 27:if(Jt(n),a=rt.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&aa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),null}t=At.current,Js(n)?Up(n):(t=rg(u,r,a),n.stateNode=t,aa(n))}return Je(n),null;case 5:if(Jt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&aa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),null}if(f=At.current,Js(n))Up(n);else{var _=Ql(rt.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[un]=n,f[Rn]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Nn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&aa(n)}}return Je(n),pf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&aa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=rt.current,Js(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Cn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[un]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Z0(t.nodeValue,a)),t||Oa(n,!0)}else t=Ql(t).createTextNode(r),t[un]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Js(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[un]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Eu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Js(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[un]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=Eu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Fl(n,n.updateQueue),Je(n),null);case 4:return Gt(),t===null&&Ff(n.stateNode.containerInfo),Je(n),null;case 10:return ta(n.type),Je(n),null;case 19:if(Q(fn),r=n.memoizedState,r===null)return Je(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)vo(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=El(t),f!==null){for(n.flags|=128,vo(r,!1),t=f.updateQueue,n.updateQueue=t,Fl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Rp(a,t),a=a.sibling;return vt(fn,fn.current&1|2),be&&Ji(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Ct()>Gl&&(n.flags|=128,u=!0,vo(r,!1),n.lanes=4194304)}else{if(!u)if(t=El(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Fl(n,t),vo(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!be)return Je(n),null}else 2*Ct()-r.renderingStartTime>Gl&&a!==536870912&&(n.flags|=128,u=!0,vo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(t=r.tail,r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Ct(),t.sibling=null,a=fn.current,vt(fn,u?a&1|2:a&1),be&&Ji(n,r.treeForkCount),t):(Je(n),null);case 22:case 23:return ii(n),Fu(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Fl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Q(ys),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ta(mn),Je(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Dv(t,n){switch(yu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ta(mn),Gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Jt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(s(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Q(fn),null;case 4:return Gt(),null;case 10:return ta(n.type),null;case 22:case 23:return ii(n),Fu(),t!==null&&Q(ys),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ta(mn),null;case 25:return null;default:return null}}function t0(t,n){switch(yu(n),n.tag){case 3:ta(mn),Gt();break;case 26:case 27:case 5:Jt(n);break;case 4:Gt();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:Q(fn);break;case 10:ta(n.type);break;case 22:case 23:ii(n),Fu(),t!==null&&Q(ys);break;case 24:ta(mn)}}function So(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(R){Ge(n,n.return,R)}}function Ga(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var _=r.inst,R=_.destroy;if(R!==void 0){_.destroy=void 0,u=n;var z=a,tt=R;try{tt()}catch(dt){Ge(u,z,dt)}}}r=r.next}while(r!==f)}}catch(dt){Ge(n,n.return,dt)}}function e0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Wp(n,a)}catch(r){Ge(t,t.return,r)}}}function n0(t,n,a){a.props=As(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ge(t,n,r)}}function yo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(u){Ge(t,n,u)}}function Bi(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ge(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ge(t,n,u)}else a.current=null}function i0(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ge(t,t.return,u)}}function mf(t,n,a){try{var r=t.stateNode;Jv(r,t.type,a,n),r[Rn]=n}catch(u){Ge(t,t.return,u)}}function a0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ya(t.type)||t.tag===4}function gf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||a0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ya(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _f(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi));else if(r!==4&&(r===27&&Ya(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(_f(t,n,a),t=t.sibling;t!==null;)_f(t,n,a),t=t.sibling}function Il(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(r!==4&&(r===27&&Ya(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Il(t,n,a),t=t.sibling;t!==null;)Il(t,n,a),t=t.sibling}function s0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Nn(n,r,a),n[un]=t,n[Rn]=a}catch(f){Ge(t,t.return,f)}}var sa=!1,xn=!1,xf=!1,r0=typeof WeakSet=="function"?WeakSet:Set,bn=null;function Nv(t,n){if(t=t.containerInfo,zf=ac,t=xp(t),uu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var _=0,R=-1,z=-1,tt=0,dt=0,xt=t,at=null;e:for(;;){for(var lt;xt!==a||u!==0&&xt.nodeType!==3||(R=_+u),xt!==f||r!==0&&xt.nodeType!==3||(z=_+r),xt.nodeType===3&&(_+=xt.nodeValue.length),(lt=xt.firstChild)!==null;)at=xt,xt=lt;for(;;){if(xt===t)break e;if(at===a&&++tt===u&&(R=_),at===f&&++dt===r&&(z=_),(lt=xt.nextSibling)!==null)break;xt=at,at=xt.parentNode}xt=lt}a=R===-1||z===-1?null:{start:R,end:z}}else a=null}a=a||{start:0,end:0}}else a=null;for(Hf={focusedElem:t,selectionRange:a},ac=!1,bn=n;bn!==null;)if(n=bn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,bn=t;else for(;bn!==null;){switch(n=bn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var qt=As(a.type,u);t=r.getSnapshotBeforeUpdate(qt,f),r.__reactInternalSnapshotBeforeUpdate=t}catch(te){Ge(a,a.return,te)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)kf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":kf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,bn=t;break}bn=n.return}}function o0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:oa(t,a),r&4&&So(5,a);break;case 1:if(oa(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ge(a,a.return,_)}else{var u=As(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ge(a,a.return,_)}}r&64&&e0(a),r&512&&yo(a,a.return);break;case 3:if(oa(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Wp(t,n)}catch(_){Ge(a,a.return,_)}}break;case 27:n===null&&r&4&&s0(a);case 26:case 5:oa(t,a),n===null&&r&4&&i0(a),r&512&&yo(a,a.return);break;case 12:oa(t,a);break;case 31:oa(t,a),r&4&&u0(t,a);break;case 13:oa(t,a),r&4&&f0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Hv.bind(null,a),rS(t,a))));break;case 22:if(r=a.memoizedState!==null||sa,!r){n=n!==null&&n.memoizedState!==null||xn,u=sa;var f=xn;sa=r,(xn=n)&&!f?la(t,a,(a.subtreeFlags&8772)!==0):oa(t,a),sa=u,xn=f}break;case 30:break;default:oa(t,a)}}function l0(t){var n=t.alternate;n!==null&&(t.alternate=null,l0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Yr(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,kn=!1;function ra(t,n,a){for(a=a.child;a!==null;)c0(t,n,a),a=a.sibling}function c0(t,n,a){if(ut&&typeof ut.onCommitFiberUnmount=="function")try{ut.onCommitFiberUnmount(ct,a)}catch{}switch(a.tag){case 26:xn||Bi(a,n),ra(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:xn||Bi(a,n);var r=nn,u=kn;Ya(a.type)&&(nn=a.stateNode,kn=!1),ra(t,n,a),Do(a.stateNode),nn=r,kn=u;break;case 5:xn||Bi(a,n);case 6:if(r=nn,u=kn,nn=null,ra(t,n,a),nn=r,kn=u,nn!==null)if(kn)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode)}catch(f){Ge(a,n,f)}else try{nn.removeChild(a.stateNode)}catch(f){Ge(a,n,f)}break;case 18:nn!==null&&(kn?(t=nn,eg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),vr(t)):eg(nn,a.stateNode));break;case 4:r=nn,u=kn,nn=a.stateNode.containerInfo,kn=!0,ra(t,n,a),nn=r,kn=u;break;case 0:case 11:case 14:case 15:Ga(2,a,n),xn||Ga(4,a,n),ra(t,n,a);break;case 1:xn||(Bi(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&n0(a,n,r)),ra(t,n,a);break;case 21:ra(t,n,a);break;case 22:xn=(r=xn)||a.memoizedState!==null,ra(t,n,a),xn=r;break;default:ra(t,n,a)}}function u0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{vr(t)}catch(a){Ge(n,n.return,a)}}}function f0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{vr(t)}catch(a){Ge(n,n.return,a)}}function Uv(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new r0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new r0),n;default:throw Error(s(435,t.tag))}}function Bl(t,n){var a=Uv(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Gv.bind(null,t,r);r.then(u,u)}})}function Xn(t,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=t,_=n,R=_;t:for(;R!==null;){switch(R.tag){case 27:if(Ya(R.type)){nn=R.stateNode,kn=!1;break t}break;case 5:nn=R.stateNode,kn=!1;break t;case 3:case 4:nn=R.stateNode.containerInfo,kn=!0;break t}R=R.return}if(nn===null)throw Error(s(160));c0(f,_,u),nn=null,kn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)d0(n,t),n=n.sibling}var Ti=null;function d0(t,n){var a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Xn(n,t),Wn(t),r&4&&(Ga(3,t,t.return),So(3,t),Ga(5,t,t.return));break;case 1:Xn(n,t),Wn(t),r&512&&(xn||a===null||Bi(a,a.return)),r&64&&sa&&(t=t.updateQueue,t!==null&&(r=t.callbacks,r!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=Ti;if(Xn(n,t),Wn(t),r&512&&(xn||a===null||Bi(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=t.memoizedState,a===null)if(r===null)if(t.stateNode===null){t:{r=t.type,a=t.memoizedProps,u=u.ownerDocument||u;e:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Aa]||f[un]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),Nn(f,r,a),f[un]=t,pn(f),r=f;break t;case"link":var _=dg("link","href",u).get(r+(a.href||""));if(_){for(var R=0;R<_.length;R++)if(f=_[R],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(R,1);break e}}f=u.createElement(r),Nn(f,r,a),u.head.appendChild(f);break;case"meta":if(_=dg("meta","content",u).get(r+(a.content||""))){for(R=0;R<_.length;R++)if(f=_[R],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(R,1);break e}}f=u.createElement(r),Nn(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[un]=t,pn(f),r=f}t.stateNode=r}else hg(u,t.type,t.stateNode);else t.stateNode=fg(u,r,t.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?hg(u,t.type,t.stateNode):fg(u,r,t.memoizedProps)):r===null&&t.stateNode!==null&&mf(t,t.memoizedProps,a.memoizedProps)}break;case 27:Xn(n,t),Wn(t),r&512&&(xn||a===null||Bi(a,a.return)),a!==null&&r&4&&mf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Xn(n,t),Wn(t),r&512&&(xn||a===null||Bi(a,a.return)),t.flags&32){u=t.stateNode;try{$n(u,"")}catch(qt){Ge(t,t.return,qt)}}r&4&&t.stateNode!=null&&(u=t.memoizedProps,mf(t,u,a!==null?a.memoizedProps:u)),r&1024&&(xf=!0);break;case 6:if(Xn(n,t),Wn(t),r&4){if(t.stateNode===null)throw Error(s(162));r=t.memoizedProps,a=t.stateNode;try{a.nodeValue=r}catch(qt){Ge(t,t.return,qt)}}break;case 3:if(tc=null,u=Ti,Ti=Jl(n.containerInfo),Xn(n,t),Ti=u,Wn(t),r&4&&a!==null&&a.memoizedState.isDehydrated)try{vr(n.containerInfo)}catch(qt){Ge(t,t.return,qt)}xf&&(xf=!1,h0(t));break;case 4:r=Ti,Ti=Jl(t.stateNode.containerInfo),Xn(n,t),Wn(t),Ti=r;break;case 12:Xn(n,t),Wn(t);break;case 31:Xn(n,t),Wn(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Bl(t,r)));break;case 13:Xn(n,t),Wn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Hl=Ct()),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Bl(t,r)));break;case 22:u=t.memoizedState!==null;var z=a!==null&&a.memoizedState!==null,tt=sa,dt=xn;if(sa=tt||u,xn=dt||z,Xn(n,t),xn=dt,sa=tt,Wn(t),r&8192)t:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||z||sa||xn||Rs(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){z=a=n;try{if(f=z.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{R=z.stateNode;var xt=z.memoizedProps.style,at=xt!=null&&xt.hasOwnProperty("display")?xt.display:null;R.style.display=at==null||typeof at=="boolean"?"":(""+at).trim()}}catch(qt){Ge(z,z.return,qt)}}}else if(n.tag===6){if(a===null){z=n;try{z.stateNode.nodeValue=u?"":z.memoizedProps}catch(qt){Ge(z,z.return,qt)}}}else if(n.tag===18){if(a===null){z=n;try{var lt=z.stateNode;u?ng(lt,!0):ng(z.stateNode,!1)}catch(qt){Ge(z,z.return,qt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break t;for(;n.sibling===null;){if(n.return===null||n.return===t)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=t.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Bl(t,a))));break;case 19:Xn(n,t),Wn(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Bl(t,r)));break;case 30:break;case 21:break;default:Xn(n,t),Wn(t)}}function Wn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(a0(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=gf(t);Il(t,f,u);break;case 5:var _=a.stateNode;a.flags&32&&($n(_,""),a.flags&=-33);var R=gf(t);Il(t,R,_);break;case 3:case 4:var z=a.stateNode.containerInfo,tt=gf(t);_f(t,tt,z);break;default:throw Error(s(161))}}catch(dt){Ge(t,t.return,dt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function h0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;h0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function oa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)o0(t,n.alternate,n),n=n.sibling}function Rs(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Ga(4,n,n.return),Rs(n);break;case 1:Bi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&n0(n,n.return,a),Rs(n);break;case 27:Do(n.stateNode);case 26:case 5:Bi(n,n.return),Rs(n);break;case 22:n.memoizedState===null&&Rs(n);break;case 30:Rs(n);break;default:Rs(n)}t=t.sibling}}function la(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:la(u,f,a),So(4,f);break;case 1:if(la(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Ge(r,r.return,tt)}if(r=f,u=r.updateQueue,u!==null){var R=r.stateNode;try{var z=u.shared.hiddenCallbacks;if(z!==null)for(u.shared.hiddenCallbacks=null,u=0;u<z.length;u++)Xp(z[u],R)}catch(tt){Ge(r,r.return,tt)}}a&&_&64&&e0(f),yo(f,f.return);break;case 27:s0(f);case 26:case 5:la(u,f,a),a&&r===null&&_&4&&i0(f),yo(f,f.return);break;case 12:la(u,f,a);break;case 31:la(u,f,a),a&&_&4&&u0(u,f);break;case 13:la(u,f,a),a&&_&4&&f0(u,f);break;case 22:f.memoizedState===null&&la(u,f,a),yo(f,f.return);break;case 30:break;default:la(u,f,a)}n=n.sibling}}function vf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ro(a))}function Sf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ro(t))}function Ai(t,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)p0(t,n,a,r),n=n.sibling}function p0(t,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(t,n,a,r),u&2048&&So(9,n);break;case 1:Ai(t,n,a,r);break;case 3:Ai(t,n,a,r),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ro(t)));break;case 12:if(u&2048){Ai(t,n,a,r),t=n.stateNode;try{var f=n.memoizedProps,_=f.id,R=f.onPostCommit;typeof R=="function"&&R(_,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(z){Ge(n,n.return,z)}}else Ai(t,n,a,r);break;case 31:Ai(t,n,a,r);break;case 13:Ai(t,n,a,r);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?Ai(t,n,a,r):Mo(t,n):f._visibility&2?Ai(t,n,a,r):(f._visibility|=2,lr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&vf(_,n);break;case 24:Ai(t,n,a,r),u&2048&&Sf(n.alternate,n);break;default:Ai(t,n,a,r)}}function lr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,R=a,z=r,tt=_.flags;switch(_.tag){case 0:case 11:case 15:lr(f,_,R,z,u),So(8,_);break;case 23:break;case 22:var dt=_.stateNode;_.memoizedState!==null?dt._visibility&2?lr(f,_,R,z,u):Mo(f,_):(dt._visibility|=2,lr(f,_,R,z,u)),u&&tt&2048&&vf(_.alternate,_);break;case 24:lr(f,_,R,z,u),u&&tt&2048&&Sf(_.alternate,_);break;default:lr(f,_,R,z,u)}n=n.sibling}}function Mo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Mo(a,r),u&2048&&vf(r.alternate,r);break;case 24:Mo(a,r),u&2048&&Sf(r.alternate,r);break;default:Mo(a,r)}n=n.sibling}}var Eo=8192;function cr(t,n,a){if(t.subtreeFlags&Eo)for(t=t.child;t!==null;)m0(t,n,a),t=t.sibling}function m0(t,n,a){switch(t.tag){case 26:cr(t,n,a),t.flags&Eo&&t.memoizedState!==null&&xS(a,Ti,t.memoizedState,t.memoizedProps);break;case 5:cr(t,n,a);break;case 3:case 4:var r=Ti;Ti=Jl(t.stateNode.containerInfo),cr(t,n,a),Ti=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Eo,Eo=16777216,cr(t,n,a),Eo=r):cr(t,n,a));break;default:cr(t,n,a)}}function g0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function bo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,x0(r,t)}g0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)_0(t),t=t.sibling}function _0(t){switch(t.tag){case 0:case 11:case 15:bo(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:bo(t);break;case 12:bo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,zl(t)):bo(t);break;default:bo(t)}}function zl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,x0(r,t)}g0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ga(8,n,n.return),zl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,zl(n));break;default:zl(n)}t=t.sibling}}function x0(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Ga(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ro(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var u=r.sibling,f=r.return;if(l0(r),r===a){bn=null;break t}if(u!==null){u.return=f,bn=u;break t}bn=f}}}var Lv={getCacheForType:function(t){var n=wn(mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(mn).controller.signal}},Ov=typeof WeakMap=="function"?WeakMap:Map,Le=0,Ze=null,xe=null,ye=0,He=0,ai=null,Va=!1,ur=!1,yf=!1,ca=0,on=0,ka=0,Cs=0,Mf=0,si=0,fr=0,To=null,qn=null,Ef=!1,Hl=0,v0=0,Gl=1/0,Vl=null,Xa=null,yn=0,Wa=null,dr=null,ua=0,bf=0,Tf=null,S0=null,Ao=0,Af=null;function ri(){return(Le&2)!==0&&ye!==0?ye&-ye:N.T!==null?Uf():Wr()}function y0(){if(si===0)if((ye&536870912)===0||be){var t=ge;ge<<=1,(ge&3932160)===0&&(ge=262144),si=t}else si=536870912;return t=ni.current,t!==null&&(t.flags|=32),si}function jn(t,n,a){(t===Ze&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(hr(t,0),qa(t,ye,si,!1)),ne(t,a),((Le&2)===0||t!==Ze)&&(t===Ze&&((Le&2)===0&&(Cs|=a),on===4&&qa(t,ye,si,!1)),zi(t))}function M0(t,n,a){if((Le&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||zt(t,n),u=r?Iv(t,n):Cf(t,n,!0),f=r;do{if(u===0){ur&&!r&&qa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Pv(a)){u=Cf(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var R=t;u=To;var z=R.current.memoizedState.isDehydrated;if(z&&(hr(R,_).flags|=256),_=Cf(R,_,!1),_!==2){if(yf&&!z){R.errorRecoveryDisabledLanes|=f,Cs|=f,u=4;break t}f=qn,qn=u,f!==null&&(qn===null?qn=f:qn.push.apply(qn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){hr(t,0),qa(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:qa(r,n,si,!Va);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Hl+300-Ct(),10<u)){if(qa(r,n,si,!Va),ht(r,0,!0)!==0)break t;ua=n,r.timeoutHandle=$0(E0.bind(null,r,a,qn,Vl,Ef,n,si,Cs,fr,Va,f,"Throttled",-0,0),u);break t}E0(r,a,qn,Vl,Ef,n,si,Cs,fr,Va,f,null,-0,0)}}break}while(!0);zi(t)}function E0(t,n,a,r,u,f,_,R,z,tt,dt,xt,at,lt){if(t.timeoutHandle=-1,xt=n.subtreeFlags,xt&8192||(xt&16785408)===16785408){xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},m0(n,f,xt);var qt=(f&62914560)===f?Hl-Ct():(f&4194048)===f?v0-Ct():0;if(qt=vS(xt,qt),qt!==null){ua=f,t.cancelPendingCommit=qt(N0.bind(null,t,n,f,a,r,u,_,R,z,dt,xt,null,at,lt)),qa(t,f,_,!tt);return}}N0(t,n,f,a,r,u,_,R,z)}function Pv(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ti(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qa(t,n,a,r){n&=~Mf,n&=~Cs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Ft(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Ue(t,a,n)}function kl(){return(Le&6)===0?(Ro(0),!1):!0}function Rf(){if(xe!==null){if(He===0)var t=xe.return;else t=xe,$i=vs=null,Vu(t),ir=null,lo=0,t=xe;for(;t!==null;)t0(t.alternate,t),t=t.return;xe=null}}function hr(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,eS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ua=0,Rf(),Ze=t,xe=a=Qi(t.current,null),ye=n,He=0,ai=null,Va=!1,ur=zt(t,n),yf=!1,fr=si=Mf=Cs=ka=on=0,qn=To=null,Ef=!1,(n&8)!==0&&(n|=n&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=n;0<r;){var u=31-Ft(r),f=1<<u;n|=t[u],r&=~f}return ca=n,ul(),a}function b0(t,n){ce=null,N.H=_o,n===nr||n===xl?(n=Hp(),He=3):n===Du?(n=Hp(),He=4):He=n===sf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,xe===null&&(on=1,Ul(t,fi(n,t.current)))}function T0(){var t=ni.current;return t===null?!0:(ye&4194048)===ye?mi===null:(ye&62914560)===ye||(ye&536870912)!==0?t===mi:!1}function A0(){var t=N.H;return N.H=_o,t===null?_o:t}function R0(){var t=N.A;return N.A=Lv,t}function Xl(){on=4,Va||(ye&4194048)!==ye&&ni.current!==null||(ur=!0),(ka&134217727)===0&&(Cs&134217727)===0||Ze===null||qa(Ze,ye,si,!1)}function Cf(t,n,a){var r=Le;Le|=2;var u=A0(),f=R0();(Ze!==t||ye!==n)&&(Vl=null,hr(t,n)),n=!1;var _=on;t:do try{if(He!==0&&xe!==null){var R=xe,z=ai;switch(He){case 8:Rf(),_=6;break t;case 3:case 2:case 9:case 6:ni.current===null&&(n=!0);var tt=He;if(He=0,ai=null,pr(t,R,z,tt),a&&ur){_=0;break t}break;default:tt=He,He=0,ai=null,pr(t,R,z,tt)}}Fv(),_=on;break}catch(dt){b0(t,dt)}while(!0);return n&&t.shellSuspendCounter++,$i=vs=null,Le=r,N.H=u,N.A=f,xe===null&&(Ze=null,ye=0,ul()),_}function Fv(){for(;xe!==null;)C0(xe)}function Iv(t,n){var a=Le;Le|=2;var r=A0(),u=R0();Ze!==t||ye!==n?(Vl=null,Gl=Ct()+500,hr(t,n)):ur=zt(t,n);t:do try{if(He!==0&&xe!==null){n=xe;var f=ai;e:switch(He){case 1:He=0,ai=null,pr(t,n,f,1);break;case 2:case 9:if(Bp(f)){He=0,ai=null,w0(n);break}n=function(){He!==2&&He!==9||Ze!==t||(He=7),zi(t)},f.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:Bp(f)?(He=0,ai=null,w0(n)):(He=0,ai=null,pr(t,n,f,7));break;case 5:var _=null;switch(xe.tag){case 26:_=xe.memoizedState;case 5:case 27:var R=xe;if(_?pg(_):R.stateNode.complete){He=0,ai=null;var z=R.sibling;if(z!==null)xe=z;else{var tt=R.return;tt!==null?(xe=tt,Wl(tt)):xe=null}break e}}He=0,ai=null,pr(t,n,f,5);break;case 6:He=0,ai=null,pr(t,n,f,6);break;case 8:Rf(),on=6;break t;default:throw Error(s(462))}}Bv();break}catch(dt){b0(t,dt)}while(!0);return $i=vs=null,N.H=r,N.A=u,Le=a,xe!==null?0:(Ze=null,ye=0,ul(),on)}function Bv(){for(;xe!==null&&!pe();)C0(xe)}function C0(t){var n=Jm(t.alternate,t,ca);t.memoizedProps=t.pendingProps,n===null?Wl(t):xe=n}function w0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=qm(a,n,n.pendingProps,n.type,void 0,ye);break;case 11:n=qm(a,n,n.pendingProps,n.type.render,n.ref,ye);break;case 5:Vu(n);default:t0(a,n),n=xe=Rp(n,ca),n=Jm(a,n,ca)}t.memoizedProps=t.pendingProps,n===null?Wl(t):xe=n}function pr(t,n,a,r){$i=vs=null,Vu(n),ir=null,lo=0;var u=n.return;try{if(Av(t,u,n,a,ye)){on=1,Ul(t,fi(a,t.current)),xe=null;return}}catch(f){if(u!==null)throw xe=u,f;on=1,Ul(t,fi(a,t.current)),xe=null;return}n.flags&32768?(be||r===1?t=!0:ur||(ye&536870912)!==0?t=!1:(Va=t=!0,(r===2||r===9||r===3||r===6)&&(r=ni.current,r!==null&&r.tag===13&&(r.flags|=16384))),D0(n,t)):Wl(n)}function Wl(t){var n=t;do{if((n.flags&32768)!==0){D0(n,Va);return}t=n.return;var a=wv(n.alternate,n,ca);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);on===0&&(on=5)}function D0(t,n){do{var a=Dv(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);on=6,xe=null}function N0(t,n,a,r,u,f,_,R,z){t.cancelPendingCommit=null;do ql();while(yn!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=mu,sn(t,a,f,_,R,z),t===Ze&&(xe=Ze=null,ye=0),dr=n,Wa=t,ua=a,bf=f,Tf=u,S0=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Vv(K,function(){return F0(),null})):(t.callbackNode=null,t.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=N.T,N.T=null,u=B.p,B.p=2,_=Le,Le|=4;try{Nv(t,n,a)}finally{Le=_,B.p=u,N.T=r}}yn=1,U0(),L0(),O0()}}function U0(){if(yn===1){yn=0;var t=Wa,n=dr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=N.T,N.T=null;var r=B.p;B.p=2;var u=Le;Le|=4;try{d0(n,t);var f=Hf,_=xp(t.containerInfo),R=f.focusedElem,z=f.selectionRange;if(_!==R&&R&&R.ownerDocument&&_p(R.ownerDocument.documentElement,R)){if(z!==null&&uu(R)){var tt=z.start,dt=z.end;if(dt===void 0&&(dt=tt),"selectionStart"in R)R.selectionStart=tt,R.selectionEnd=Math.min(dt,R.value.length);else{var xt=R.ownerDocument||document,at=xt&&xt.defaultView||window;if(at.getSelection){var lt=at.getSelection(),qt=R.textContent.length,te=Math.min(z.start,qt),qe=z.end===void 0?te:Math.min(z.end,qt);!lt.extend&&te>qe&&(_=qe,qe=te,te=_);var Y=gp(R,te),k=gp(R,qe);if(Y&&k&&(lt.rangeCount!==1||lt.anchorNode!==Y.node||lt.anchorOffset!==Y.offset||lt.focusNode!==k.node||lt.focusOffset!==k.offset)){var $=xt.createRange();$.setStart(Y.node,Y.offset),lt.removeAllRanges(),te>qe?(lt.addRange($),lt.extend(k.node,k.offset)):($.setEnd(k.node,k.offset),lt.addRange($))}}}}for(xt=[],lt=R;lt=lt.parentNode;)lt.nodeType===1&&xt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<xt.length;R++){var mt=xt[R];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}ac=!!zf,Hf=zf=null}finally{Le=u,B.p=r,N.T=a}}t.current=n,yn=2}}function L0(){if(yn===2){yn=0;var t=Wa,n=dr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=N.T,N.T=null;var r=B.p;B.p=2;var u=Le;Le|=4;try{o0(t,n.alternate,n)}finally{Le=u,B.p=r,N.T=a}}yn=3}}function O0(){if(yn===4||yn===3){yn=0,ke();var t=Wa,n=dr,a=ua,r=S0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?yn=5:(yn=0,dr=Wa=null,P0(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Xa=null),Xr(a),n=n.stateNode,ut&&typeof ut.onCommitFiberRoot=="function")try{ut.onCommitFiberRoot(ct,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=N.T,u=B.p,B.p=2,N.T=null;try{for(var f=t.onRecoverableError,_=0;_<r.length;_++){var R=r[_];f(R.value,{componentStack:R.stack})}}finally{N.T=n,B.p=u}}(ua&3)!==0&&ql(),zi(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Af?Ao++:(Ao=0,Af=t):Ao=0,Ro(0)}}function P0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,ro(n)))}function ql(){return U0(),L0(),O0(),F0()}function F0(){if(yn!==5)return!1;var t=Wa,n=bf;bf=0;var a=Xr(ua),r=N.T,u=B.p;try{B.p=32>a?32:a,N.T=null,a=Tf,Tf=null;var f=Wa,_=ua;if(yn=0,dr=Wa=null,ua=0,(Le&6)!==0)throw Error(s(331));var R=Le;if(Le|=4,_0(f.current),p0(f,f.current,_,a),Le=R,Ro(0,!1),ut&&typeof ut.onPostCommitFiberRoot=="function")try{ut.onPostCommitFiberRoot(ct,f)}catch{}return!0}finally{B.p=u,N.T=r,P0(t,n)}}function I0(t,n,a){n=fi(a,n),n=af(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(ne(t,2),zi(t))}function Ge(t,n,a){if(t.tag===3)I0(t,t,a);else for(;n!==null;){if(n.tag===3){I0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Xa===null||!Xa.has(r))){t=fi(a,t),a=Bm(2),r=Ba(n,a,2),r!==null&&(zm(a,r,n,t),ne(r,2),zi(r));break}}n=n.return}}function wf(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Ov;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(yf=!0,u.add(a),t=zv.bind(null,t,n,a),n.then(t,t))}function zv(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(ye&a)===a&&(on===4||on===3&&(ye&62914560)===ye&&300>Ct()-Hl?(Le&2)===0&&hr(t,0):Mf|=a,fr===ye&&(fr=0)),zi(t)}function B0(t,n){n===0&&(n=yt()),t=gs(t,n),t!==null&&(ne(t,n),zi(t))}function Hv(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),B0(t,a)}function Gv(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),B0(t,a)}function Vv(t,n){return W(t,n)}var jl=null,mr=null,Df=!1,Yl=!1,Nf=!1,ja=0;function zi(t){t!==mr&&t.next===null&&(mr===null?jl=mr=t:mr=mr.next=t),Yl=!0,Df||(Df=!0,Xv())}function Ro(t,n){if(!Nf&&Yl){Nf=!0;do for(var a=!1,r=jl;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,R=r.pingedLanes;f=(1<<31-Ft(42|t)+1)-1,f&=u&~(_&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,V0(r,f))}else f=ye,f=ht(r,r===Ze?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||zt(r,f)||(a=!0,V0(r,f));r=r.next}while(a);Nf=!1}}function kv(){z0()}function z0(){Yl=Df=!1;var t=0;ja!==0&&tS()&&(t=ja);for(var n=Ct(),a=null,r=jl;r!==null;){var u=r.next,f=H0(r,n);f===0?(r.next=null,a===null?jl=u:a.next=u,u===null&&(mr=a)):(a=r,(t!==0||(f&3)!==0)&&(Yl=!0)),r=u}yn!==0&&yn!==5||Ro(t),ja!==0&&(ja=0)}function H0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Ft(f),R=1<<_,z=u[_];z===-1?((R&a)===0||(R&r)!==0)&&(u[_]=Lt(R,n)):z<=n&&(t.expiredLanes|=R),f&=~R}if(n=Ze,a=ye,a=ht(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&an(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||zt(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&an(r),Xr(a)){case 2:case 8:a=E;break;case 32:a=K;break;case 268435456:a=Et;break;default:a=K}return r=G0.bind(null,t),a=W(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&an(r),t.callbackPriority=2,t.callbackNode=null,2}function G0(t,n){if(yn!==0&&yn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ql()&&t.callbackNode!==a)return null;var r=ye;return r=ht(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(M0(t,r,n),H0(t,Ct()),t.callbackNode!=null&&t.callbackNode===a?G0.bind(null,t):null)}function V0(t,n){if(ql())return null;M0(t,n,!0)}function Xv(){nS(function(){(Le&6)!==0?W(C,kv):z0()})}function Uf(){if(ja===0){var t=tr;t===0&&(t=se,se<<=1,(se&261888)===0&&(se=256)),ja=t}return ja}function k0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ds(""+t)}function X0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Wv(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=k0((u[Rn]||null).action),_=r.submitter;_&&(n=(n=_[Rn]||null)?k0(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var R=new rl("action","action",null,r,u);t.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var z=_?X0(u,_):new FormData(u);Qu(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(R.preventDefault(),z=_?X0(u,_):new FormData(u),Qu(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var Lf=0;Lf<pu.length;Lf++){var Of=pu[Lf],qv=Of.toLowerCase(),jv=Of[0].toUpperCase()+Of.slice(1);bi(qv,"on"+jv)}bi(yp,"onAnimationEnd"),bi(Mp,"onAnimationIteration"),bi(Ep,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(cv,"onTransitionRun"),bi(uv,"onTransitionStart"),bi(fv,"onTransitionCancel"),bi(bp,"onTransitionEnd"),it("onMouseEnter",["mouseout","mouseover"]),it("onMouseLeave",["mouseout","mouseover"]),it("onPointerEnter",["pointerout","pointerover"]),it("onPointerLeave",["pointerout","pointerover"]),q("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),q("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),q("onBeforeInput",["compositionend","keypress","textInput","paste"]),q("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Co));function W0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var R=r[_],z=R.instance,tt=R.currentTarget;if(R=R.listener,z!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=tt;try{f(u)}catch(dt){cl(dt)}u.currentTarget=null,f=z}else for(_=0;_<r.length;_++){if(R=r[_],z=R.instance,tt=R.currentTarget,R=R.listener,z!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=tt;try{f(u)}catch(dt){cl(dt)}u.currentTarget=null,f=z}}}}function ve(t,n){var a=n[Ta];a===void 0&&(a=n[Ta]=new Set);var r=t+"__bubble";a.has(r)||(q0(n,t,2,!1),a.add(r))}function Pf(t,n,a){var r=0;n&&(r|=4),q0(a,t,r,n)}var Zl="_reactListening"+Math.random().toString(36).slice(2);function Ff(t){if(!t[Zl]){t[Zl]=!0,nl.forEach(function(a){a!=="selectionchange"&&(Yv.has(a)||Pf(a,!1,t),Pf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Zl]||(n[Zl]=!0,Pf("selectionchange",!1,n))}}function q0(t,n,a,r){switch(yg(n)){case 2:var u=MS;break;case 8:u=ES;break;default:u=Qf}a=u.bind(null,n,a,t),u=void 0,!eu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function If(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var R=r.stateNode.containerInfo;if(R===u)break;if(_===4)for(_=r.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;R!==null;){if(_=Ra(R),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){r=f=_;continue t}R=R.parentNode}}r=r.return}Qh(function(){var tt=f,dt=$c(a),xt=[];t:{var at=Tp.get(t);if(at!==void 0){var lt=rl,qt=t;switch(t){case"keypress":if(al(a)===0)break t;case"keydown":case"keyup":lt=Gx;break;case"focusin":qt="focus",lt=su;break;case"focusout":qt="blur",lt=su;break;case"beforeblur":case"afterblur":lt=su;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=tp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=wx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Xx;break;case yp:case Mp:case Ep:lt=Ux;break;case bp:lt=qx;break;case"scroll":case"scrollend":lt=Rx;break;case"wheel":lt=Yx;break;case"copy":case"cut":case"paste":lt=Ox;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=np;break;case"toggle":case"beforetoggle":lt=Kx}var te=(n&4)!==0,qe=!te&&(t==="scroll"||t==="scrollend"),Y=te?at!==null?at+"Capture":null:at;te=[];for(var k=tt,$;k!==null;){var mt=k;if($=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||$===null||Y===null||(mt=Zr(k,Y),mt!=null&&te.push(wo(k,mt,$))),qe)break;k=k.return}0<te.length&&(at=new lt(at,qt,null,a,dt),xt.push({event:at,listeners:te}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",lt=t==="mouseout"||t==="pointerout",at&&a!==Jc&&(qt=a.relatedTarget||a.fromElement)&&(Ra(qt)||qt[Yi]))break t;if((lt||at)&&(at=dt.window===dt?dt:(at=dt.ownerDocument)?at.defaultView||at.parentWindow:window,lt?(qt=a.relatedTarget||a.toElement,lt=tt,qt=qt?Ra(qt):null,qt!==null&&(qe=c(qt),te=qt.tag,qt!==qe||te!==5&&te!==27&&te!==6)&&(qt=null)):(lt=null,qt=tt),lt!==qt)){if(te=tp,mt="onMouseLeave",Y="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(te=np,mt="onPointerLeave",Y="onPointerEnter",k="pointer"),qe=lt==null?at:fs(lt),$=qt==null?at:fs(qt),at=new te(mt,k+"leave",lt,a,dt),at.target=qe,at.relatedTarget=$,mt=null,Ra(dt)===tt&&(te=new te(Y,k+"enter",qt,a,dt),te.target=$,te.relatedTarget=qe,mt=te),qe=mt,lt&&qt)e:{for(te=Zv,Y=lt,k=qt,$=0,mt=Y;mt;mt=te(mt))$++;mt=0;for(var Qt=k;Qt;Qt=te(Qt))mt++;for(;0<$-mt;)Y=te(Y),$--;for(;0<mt-$;)k=te(k),mt--;for(;$--;){if(Y===k||k!==null&&Y===k.alternate){te=Y;break e}Y=te(Y),k=te(k)}te=null}else te=null;lt!==null&&j0(xt,at,lt,te,!1),qt!==null&&qe!==null&&j0(xt,qe,qt,te,!0)}}t:{if(at=tt?fs(tt):window,lt=at.nodeName&&at.nodeName.toLowerCase(),lt==="select"||lt==="input"&&at.type==="file")var De=up;else if(lp(at))if(fp)De=rv;else{De=av;var Yt=iv}else lt=at.nodeName,!lt||lt.toLowerCase()!=="input"||at.type!=="checkbox"&&at.type!=="radio"?tt&&Oe(tt.elementType)&&(De=up):De=sv;if(De&&(De=De(t,tt))){cp(xt,De,a,dt);break t}Yt&&Yt(t,at,tt),t==="focusout"&&tt&&at.type==="number"&&tt.memoizedProps.value!=null&&_e(at,"number",at.value)}switch(Yt=tt?fs(tt):window,t){case"focusin":(lp(Yt)||Yt.contentEditable==="true")&&(qs=Yt,fu=tt,io=null);break;case"focusout":io=fu=qs=null;break;case"mousedown":du=!0;break;case"contextmenu":case"mouseup":case"dragend":du=!1,vp(xt,a,dt);break;case"selectionchange":if(lv)break;case"keydown":case"keyup":vp(xt,a,dt)}var fe;if(ou)t:{switch(t){case"compositionstart":var Me="onCompositionStart";break t;case"compositionend":Me="onCompositionEnd";break t;case"compositionupdate":Me="onCompositionUpdate";break t}Me=void 0}else Ws?rp(t,a)&&(Me="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Me="onCompositionStart");Me&&(ip&&a.locale!=="ko"&&(Ws||Me!=="onCompositionStart"?Me==="onCompositionEnd"&&Ws&&(fe=Jh()):(Na=dt,nu="value"in Na?Na.value:Na.textContent,Ws=!0)),Yt=Kl(tt,Me),0<Yt.length&&(Me=new ep(Me,t,null,a,dt),xt.push({event:Me,listeners:Yt}),fe?Me.data=fe:(fe=op(a),fe!==null&&(Me.data=fe)))),(fe=Jx?$x(t,a):tv(t,a))&&(Me=Kl(tt,"onBeforeInput"),0<Me.length&&(Yt=new ep("onBeforeInput","beforeinput",null,a,dt),xt.push({event:Yt,listeners:Me}),Yt.data=fe)),Wv(xt,t,tt,a,dt)}W0(xt,n)})}function wo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Kl(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Zr(t,a),u!=null&&r.unshift(wo(t,u,f)),u=Zr(t,n),u!=null&&r.push(wo(t,u,f))),t.tag===3)return r;t=t.return}return[]}function Zv(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function j0(t,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var R=a,z=R.alternate,tt=R.stateNode;if(R=R.tag,z!==null&&z===r)break;R!==5&&R!==26&&R!==27||tt===null||(z=tt,u?(tt=Zr(a,f),tt!=null&&_.unshift(wo(a,tt,z))):u||(tt=Zr(a,f),tt!=null&&_.push(wo(a,tt,z)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var Kv=/\r\n?/g,Qv=/\u0000|\uFFFD/g;function Y0(t){return(typeof t=="string"?t:""+t).replace(Kv,`
`).replace(Qv,"")}function Z0(t,n){return n=Y0(n),Y0(t)===n}function We(t,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||$n(t,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&$n(t,""+r);break;case"className":Wt(t,"class",r);break;case"tabIndex":Wt(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Wt(t,a,r);break;case"style":Ei(t,r,f);break;case"data":if(n!=="object"){Wt(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ds(""+r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",u.name,u,null),We(t,n,"formEncType",u.formEncType,u,null),We(t,n,"formMethod",u.formMethod,u,null),We(t,n,"formTarget",u.formTarget,u,null)):(We(t,n,"encType",u.encType,u,null),We(t,n,"method",u.method,u,null),We(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ds(""+r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Zi);break;case"onScroll":r!=null&&ve("scroll",t);break;case"onScrollEnd":r!=null&&ve("scrollend",t);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=ds(""+r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""+r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":ve("beforetoggle",t),ve("toggle",t),It(t,"popover",r);break;case"xlinkActuate":Xt(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Xt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Xt(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Xt(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Xt(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Xt(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Xt(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Xt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Xt(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":It(t,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Pi.get(a)||a,It(t,a,r))}}function Bf(t,n,a,r,u,f){switch(a){case"style":Ei(t,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof r=="string"?$n(t,r):(typeof r=="number"||typeof r=="bigint")&&$n(t,""+r);break;case"onScroll":r!=null&&ve("scroll",t);break;case"onScrollEnd":r!=null&&ve("scrollend",t);break;case"onClick":r!=null&&(t.onclick=Zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!T.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=t[Rn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,r,u);break t}a in t?t[a]=r:r===!0?t.setAttribute(a,""):It(t,a,r)}}}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",t),ve("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(t,n,f,_,a,null)}}u&&We(t,n,"srcSet",a.srcSet,a,null),r&&We(t,n,"src",a.src,a,null);return;case"input":ve("invalid",t);var R=f=_=u=null,z=null,tt=null;for(r in a)if(a.hasOwnProperty(r)){var dt=a[r];if(dt!=null)switch(r){case"name":u=dt;break;case"type":_=dt;break;case"checked":z=dt;break;case"defaultChecked":tt=dt;break;case"value":f=dt;break;case"defaultValue":R=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:We(t,n,r,dt,a,null)}}On(t,f,R,z,tt,_,u,!1);return;case"select":ve("invalid",t),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":f=R;break;case"defaultValue":_=R;break;case"multiple":r=R;default:We(t,n,u,R,a,null)}n=f,a=_,t.multiple=!!r,n!=null?Sn(t,!!r,n,!1):a!=null&&Sn(t,!!r,a,!0);return;case"textarea":ve("invalid",t),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(R=a[_],R!=null))switch(_){case"value":r=R;break;case"defaultValue":u=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:We(t,n,_,R,a,null)}Mi(t,r,u,f);return;case"option":for(z in a)a.hasOwnProperty(z)&&(r=a[z],r!=null)&&(z==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":We(t,n,z,r,a,null));return;case"dialog":ve("beforetoggle",t),ve("toggle",t),ve("cancel",t),ve("close",t);break;case"iframe":case"object":ve("load",t);break;case"video":case"audio":for(r=0;r<Co.length;r++)ve(Co[r],t);break;case"image":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"embed":case"source":case"link":ve("error",t),ve("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(r=a[tt],r!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(t,n,tt,r,a,null)}return;default:if(Oe(n)){for(dt in a)a.hasOwnProperty(dt)&&(r=a[dt],r!==void 0&&Bf(t,n,dt,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&We(t,n,R,r,a,null))}function Jv(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,R=null,z=null,tt=null,dt=null;for(lt in a){var xt=a[lt];if(a.hasOwnProperty(lt)&&xt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":z=xt;default:r.hasOwnProperty(lt)||We(t,n,lt,null,r,xt)}}for(var at in r){var lt=r[at];if(xt=a[at],r.hasOwnProperty(at)&&(lt!=null||xt!=null))switch(at){case"type":f=lt;break;case"name":u=lt;break;case"checked":tt=lt;break;case"defaultChecked":dt=lt;break;case"value":_=lt;break;case"defaultValue":R=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==xt&&We(t,n,at,lt,r,xt)}}Vt(t,_,R,z,tt,dt,f,u);return;case"select":lt=_=R=at=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":lt=z;default:r.hasOwnProperty(f)||We(t,n,f,null,r,z)}for(u in r)if(f=r[u],z=a[u],r.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":at=f;break;case"defaultValue":R=f;break;case"multiple":_=f;default:f!==z&&We(t,n,u,f,r,z)}n=R,a=_,r=lt,at!=null?Sn(t,!!a,at,!1):!!r!=!!a&&(n!=null?Sn(t,!!a,n,!0):Sn(t,!!a,a?[]:"",!1));return;case"textarea":lt=at=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:We(t,n,R,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":at=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&We(t,n,_,u,r,f)}Jn(t,at,lt);return;case"option":for(var qt in a)at=a[qt],a.hasOwnProperty(qt)&&at!=null&&!r.hasOwnProperty(qt)&&(qt==="selected"?t.selected=!1:We(t,n,qt,null,r,at));for(z in r)at=r[z],lt=a[z],r.hasOwnProperty(z)&&at!==lt&&(at!=null||lt!=null)&&(z==="selected"?t.selected=at&&typeof at!="function"&&typeof at!="symbol":We(t,n,z,at,r,lt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in a)at=a[te],a.hasOwnProperty(te)&&at!=null&&!r.hasOwnProperty(te)&&We(t,n,te,null,r,at);for(tt in r)if(at=r[tt],lt=a[tt],r.hasOwnProperty(tt)&&at!==lt&&(at!=null||lt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:We(t,n,tt,at,r,lt)}return;default:if(Oe(n)){for(var qe in a)at=a[qe],a.hasOwnProperty(qe)&&at!==void 0&&!r.hasOwnProperty(qe)&&Bf(t,n,qe,void 0,r,at);for(dt in r)at=r[dt],lt=a[dt],!r.hasOwnProperty(dt)||at===lt||at===void 0&&lt===void 0||Bf(t,n,dt,at,r,lt);return}}for(var Y in a)at=a[Y],a.hasOwnProperty(Y)&&at!=null&&!r.hasOwnProperty(Y)&&We(t,n,Y,null,r,at);for(xt in r)at=r[xt],lt=a[xt],!r.hasOwnProperty(xt)||at===lt||at==null&&lt==null||We(t,n,xt,at,r,lt)}function K0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $v(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,R=u.duration;if(f&&R&&K0(_)){for(_=0,R=u.responseEnd,r+=1;r<a.length;r++){var z=a[r],tt=z.startTime;if(tt>R)break;var dt=z.transferSize,xt=z.initiatorType;dt&&K0(xt)&&(z=z.responseEnd,_+=dt*(z<R?1:(R-tt)/(z-tt)))}if(--r,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var zf=null,Hf=null;function Ql(t){return t.nodeType===9?t:t.ownerDocument}function Q0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function J0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Gf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Vf=null;function tS(){var t=window.event;return t&&t.type==="popstate"?t===Vf?!1:(Vf=t,!0):(Vf=null,!1)}var $0=typeof setTimeout=="function"?setTimeout:void 0,eS=typeof clearTimeout=="function"?clearTimeout:void 0,tg=typeof Promise=="function"?Promise:void 0,nS=typeof queueMicrotask=="function"?queueMicrotask:typeof tg<"u"?function(t){return tg.resolve(null).then(t).catch(iS)}:$0;function iS(t){setTimeout(function(){throw t})}function Ya(t){return t==="head"}function eg(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),vr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Do(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Do(a);for(var f=a.firstChild;f;){var _=f.nextSibling,R=f.nodeName;f[Aa]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Do(t.ownerDocument.body);a=u}while(a);vr(n)}function ng(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function kf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":kf(a),Yr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function aS(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Aa])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function sS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=gi(t.nextSibling),t===null))return null;return t}function ig(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function Xf(t){return t.data==="$?"||t.data==="$~"}function Wf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function rS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var qf=null;function ag(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return gi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function sg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function rg(t,n,a){switch(n=Ql(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Do(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Yr(t)}var _i=new Map,og=new Set;function Jl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var fa=B.d;B.d={f:oS,r:lS,D:cS,C:uS,L:fS,m:dS,X:pS,S:hS,M:mS};function oS(){var t=fa.f(),n=kl();return t||n}function lS(t){var n=Ca(t);n!==null&&n.tag===5&&n.type==="form"?bm(n):fa.r(t)}var gr=typeof document>"u"?null:document;function lg(t,n,a){var r=gr;if(r&&typeof n=="string"&&n){var u=Be(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),og.has(u)||(og.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Nn(n,"link",t),pn(n),r.head.appendChild(n)))}}function cS(t){fa.D(t),lg("dns-prefetch",t,null)}function uS(t,n){fa.C(t,n),lg("preconnect",t,n)}function fS(t,n,a){fa.L(t,n,a);var r=gr;if(r&&t&&n){var u='link[rel="preload"][as="'+Be(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Be(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Be(a.imageSizes)+'"]')):u+='[href="'+Be(t)+'"]';var f=u;switch(n){case"style":f=_r(t);break;case"script":f=xr(t)}_i.has(f)||(t=S({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),_i.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(No(f))||n==="script"&&r.querySelector(Uo(f))||(n=r.createElement("link"),Nn(n,"link",t),pn(n),r.head.appendChild(n)))}}function dS(t,n){fa.m(t,n);var a=gr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Be(r)+'"][href="'+Be(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=xr(t)}if(!_i.has(f)&&(t=S({rel:"modulepreload",href:t},n),_i.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Uo(f)))return}r=a.createElement("link"),Nn(r,"link",t),pn(r),a.head.appendChild(r)}}}function hS(t,n,a){fa.S(t,n,a);var r=gr;if(r&&t){var u=wa(r).hoistableStyles,f=_r(t);n=n||"default";var _=u.get(f);if(!_){var R={loading:0,preload:null};if(_=r.querySelector(No(f)))R.loading=5;else{t=S({rel:"stylesheet",href:t,"data-precedence":n},a),(a=_i.get(f))&&jf(t,a);var z=_=r.createElement("link");pn(z),Nn(z,"link",t),z._p=new Promise(function(tt,dt){z.onload=tt,z.onerror=dt}),z.addEventListener("load",function(){R.loading|=1}),z.addEventListener("error",function(){R.loading|=2}),R.loading|=4,$l(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:R},u.set(f,_)}}}function pS(t,n){fa.X(t,n);var a=gr;if(a&&t){var r=wa(a).hoistableScripts,u=xr(t),f=r.get(u);f||(f=a.querySelector(Uo(u)),f||(t=S({src:t,async:!0},n),(n=_i.get(u))&&Yf(t,n),f=a.createElement("script"),pn(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function mS(t,n){fa.M(t,n);var a=gr;if(a&&t){var r=wa(a).hoistableScripts,u=xr(t),f=r.get(u);f||(f=a.querySelector(Uo(u)),f||(t=S({src:t,async:!0,type:"module"},n),(n=_i.get(u))&&Yf(t,n),f=a.createElement("script"),pn(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function cg(t,n,a,r){var u=(u=rt.current)?Jl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=_r(a.href),a=wa(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=_r(a.href);var f=wa(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(No(t)))&&!f._p&&(_.instance=f,_.state.loading=5),_i.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},_i.set(t,a),f||gS(u,t,a,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=xr(a),a=wa(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function _r(t){return'href="'+Be(t)+'"'}function No(t){return'link[rel="stylesheet"]['+t+"]"}function ug(t){return S({},t,{"data-precedence":t.precedence,precedence:null})}function gS(t,n,a,r){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=t.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),Nn(n,"link",a),pn(n),t.head.appendChild(n))}function xr(t){return'[src="'+Be(t)+'"]'}function Uo(t){return"script[async]"+t}function fg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Be(a.href)+'"]');if(r)return n.instance=r,pn(r),r;var u=S({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),pn(r),Nn(r,"style",u),$l(r,a.precedence,t),n.instance=r;case"stylesheet":u=_r(a.href);var f=t.querySelector(No(u));if(f)return n.state.loading|=4,n.instance=f,pn(f),f;r=ug(a),(u=_i.get(u))&&jf(r,u),f=(t.ownerDocument||t).createElement("link"),pn(f);var _=f;return _._p=new Promise(function(R,z){_.onload=R,_.onerror=z}),Nn(f,"link",r),n.state.loading|=4,$l(f,a.precedence,t),n.instance=f;case"script":return f=xr(a.src),(u=t.querySelector(Uo(f)))?(n.instance=u,pn(u),u):(r=a,(u=_i.get(f))&&(r=S({},a),Yf(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),pn(u),Nn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,$l(r,a.precedence,t));return n.instance}function $l(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var R=r[_];if(R.dataset.precedence===n)f=R;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function jf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Yf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var tc=null;function dg(t,n,a){if(tc===null){var r=new Map,u=tc=new Map;u.set(a,r)}else u=tc,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Aa]||f[un]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var R=r.get(_);R?R.push(f):r.set(_,[f])}}return r}function hg(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function _S(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function pg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function xS(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=_r(r.href),f=n.querySelector(No(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ec.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,pn(f);return}f=n.ownerDocument||n,r=ug(r),(u=_i.get(u))&&jf(r,u),f=f.createElement("link"),pn(f);var _=f;_._p=new Promise(function(R,z){_.onload=R,_.onerror=z}),Nn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ec.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Zf=0;function vS(t,n){return t.stylesheets&&t.count===0&&ic(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Zf===0&&(Zf=62500*$v());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Zf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function ec(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ic(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var nc=null;function ic(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,nc=new Map,n.forEach(SS,t),nc=null,ec.call(t))}function SS(t,n){if(!(n.state.loading&4)){var a=nc.get(t);if(a)var r=a.get(null);else{a=new Map,nc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=ec.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Lo={$$typeof:P,Provider:null,Consumer:null,_currentValue:ot,_currentValue2:ot,_threadCount:0};function yS(t,n,a,r,u,f,_,R,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jt(0),this.hiddenUpdates=jt(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.incompleteTransitions=new Map}function mg(t,n,a,r,u,f,_,R,z,tt,dt,xt){return t=new yS(t,n,a,_,z,tt,dt,xt,R),n=1,f===!0&&(n|=24),f=ei(3,null,null,n),t.current=f,f.stateNode=t,n=Ru(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Nu(f),t}function gg(t){return t?(t=Zs,t):Zs}function _g(t,n,a,r,u,f){u=gg(u),r.context===null?r.context=u:r.pendingContext=u,r=Ia(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ba(t,r,n),a!==null&&(jn(a,t,n),uo(a,t,n))}function xg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Kf(t,n){xg(t,n),(t=t.alternate)&&xg(t,n)}function vg(t){if(t.tag===13||t.tag===31){var n=gs(t,67108864);n!==null&&jn(n,t,67108864),Kf(t,67108864)}}function Sg(t){if(t.tag===13||t.tag===31){var n=ri();n=us(n);var a=gs(t,n);a!==null&&jn(a,t,n),Kf(t,n)}}var ac=!0;function MS(t,n,a,r){var u=N.T;N.T=null;var f=B.p;try{B.p=2,Qf(t,n,a,r)}finally{B.p=f,N.T=u}}function ES(t,n,a,r){var u=N.T;N.T=null;var f=B.p;try{B.p=8,Qf(t,n,a,r)}finally{B.p=f,N.T=u}}function Qf(t,n,a,r){if(ac){var u=Jf(r);if(u===null)If(t,n,r,sc,a),Mg(t,r);else if(TS(u,t,n,a,r))r.stopPropagation();else if(Mg(t,r),n&4&&-1<bS.indexOf(t)){for(;u!==null;){var f=Ca(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Tt(f.pendingLanes);if(_!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;_;){var z=1<<31-Ft(_);R.entanglements[1]|=z,_&=~z}zi(f),(Le&6)===0&&(Gl=Ct()+500,Ro(0))}}break;case 31:case 13:R=gs(f,2),R!==null&&jn(R,f,2),kl(),Kf(f,2)}if(f=Jf(r),f===null&&If(t,n,r,sc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else If(t,n,r,null,a)}}function Jf(t){return t=$c(t),$f(t)}var sc=null;function $f(t){if(sc=null,t=Ra(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=p(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return sc=t,null}function yg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch($e()){case C:return 2;case E:return 8;case K:case _t:return 32;case Et:return 268435456;default:return 32}default:return 32}}var td=!1,Za=null,Ka=null,Qa=null,Oo=new Map,Po=new Map,Ja=[],bS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Mg(t,n){switch(t){case"focusin":case"focusout":Za=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":Qa=null;break;case"pointerover":case"pointerout":Oo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Po.delete(n.pointerId)}}function Fo(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Ca(n),n!==null&&vg(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function TS(t,n,a,r,u){switch(n){case"focusin":return Za=Fo(Za,t,n,a,r,u),!0;case"dragenter":return Ka=Fo(Ka,t,n,a,r,u),!0;case"mouseover":return Qa=Fo(Qa,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return Oo.set(f,Fo(Oo.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Po.set(f,Fo(Po.get(f)||null,t,n,a,r,u)),!0}return!1}function Eg(t){var n=Ra(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,qr(t.priority,function(){Sg(a)});return}}else if(n===31){if(n=p(a),n!==null){t.blockedOn=n,qr(t.priority,function(){Sg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function rc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Jf(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Jc=r,a.target.dispatchEvent(r),Jc=null}else return n=Ca(a),n!==null&&vg(n),t.blockedOn=a,!1;n.shift()}return!0}function bg(t,n,a){rc(t)&&a.delete(n)}function AS(){td=!1,Za!==null&&rc(Za)&&(Za=null),Ka!==null&&rc(Ka)&&(Ka=null),Qa!==null&&rc(Qa)&&(Qa=null),Oo.forEach(bg),Po.forEach(bg)}function oc(t,n){t.blockedOn===n&&(t.blockedOn=null,td||(td=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,AS)))}var lc=null;function Tg(t){lc!==t&&(lc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){lc===t&&(lc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if($f(r||a)===null)continue;break}var f=Ca(a);f!==null&&(t.splice(n,3),n-=3,Qu(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function vr(t){function n(z){return oc(z,t)}Za!==null&&oc(Za,t),Ka!==null&&oc(Ka,t),Qa!==null&&oc(Qa,t),Oo.forEach(n),Po.forEach(n);for(var a=0;a<Ja.length;a++){var r=Ja[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ja.length&&(a=Ja[0],a.blockedOn===null);)Eg(a),a.blockedOn===null&&Ja.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[Rn]||null;if(typeof f=="function")_||Tg(a);else if(_){var R=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Rn]||null)R=_.formAction;else if($f(u)!==null)continue}else R=_.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),Tg(a)}}}function Ag(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function ed(t){this._internalRoot=t}cc.prototype.render=ed.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ri();_g(a,r,t,n,null,null)},cc.prototype.unmount=ed.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;_g(t.current,2,null,t,null,null),kl(),n[Yi]=null}};function cc(t){this._internalRoot=t}cc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Wr();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ja.length&&n!==0&&n<Ja[a].priority;a++);Ja.splice(a,0,t),a===0&&Eg(t)}};var Rg=e.version;if(Rg!=="19.2.3")throw Error(s(527,Rg,"19.2.3"));B.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=h(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var RS={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{ct=uc.inject(RS),ut=uc}catch{}}return Bo.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=Om,f=Pm,_=Fm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=mg(t,1,!1,null,null,a,r,null,u,f,_,Ag),t[Yi]=n.current,Ff(t),new ed(n)},Bo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=Om,_=Pm,R=Fm,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=mg(t,1,!0,n,a??null,r,u,z,f,_,R,Ag),n.context=gg(null),a=n.current,r=ri(),r=us(r),u=Ia(r),u.callback=null,Ba(a,u,r),a=r,n.current.lanes=a,ne(n,a),zi(n),t[Yi]=n.current,Ff(t),new cc(n)},Bo.version="19.2.3",Bo}var Ig;function IS(){if(Ig)return id.exports;Ig=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),id.exports=FS(),id.exports}var BS=IS(),me=Lh();function Rt(o,e){return{zh:o,en:e}}const $t={nav:{home:Rt("首页","HOME"),services:Rt("企业服务","SERVICES"),tax:Rt("税务架构","TAX"),expert:Rt("专家团队","EXPERT"),contact:Rt("联系我们","CONTACT")},hero:[{line1:Rt("佰盛国际","BAISHENG"),line2:Rt("香港企业管家","HK BUSINESS PARTNER"),subtitle:Rt("香港企业一站式服务平台","ONE-STOP HK BUSINESS PLATFORM"),tags:["注册公司","银行开户","税务审计","年审维护"],tagsEn:["Registration","Banking","Tax & Audit","Compliance"],bg:"/images/hero_bg_1.jpg"},{line1:Rt("低税率","LOW TAX RATE"),line2:Rt("合理避税","TAX EFFICIENT"),subtitle:Rt("利得税两级税制 首200万仅需8.25%","TWO-TIER PROFITS TAX: 8.25% FOR FIRST HK$2M"),tags:["税务筹划","离岸免税","合理避税"],tagsEn:["Tax Planning","Offshore Exemption","Tax Efficiency"],bg:"/images/hero_bg_2.jpg"},{line1:Rt("轻松开户","EASY BANKING"),line2:Rt("全程无忧","HASSLE-FREE"),subtitle:Rt("对接香港主流银行 全程专业协助","PARTNERING WITH LEADING HONG KONG BANKS"),tags:["对公账户","多币种","高通过率"],tagsEn:["Corporate Account","Multi-currency","High Approval"],bg:"/images/hero_bg_3.jpg"}],cta:{consult:Rt("立即咨询","CONSULT NOW"),learnTax:Rt("了解税率优势","TAX ADVANTAGES")},services:{title:Rt("核心服务","CORE SERVICES"),subtitle:Rt("香港财税优势 · 全方位企业管家","HK TAX ADVANTAGES · FULL-SPECTRUM SERVICES"),items:[{name:Rt("注册公司",`Company
Registration`),enShort:"INCORPORATION",desc:Rt(`香港公司注册
最快1天出证`,`HK Company Setup
Certificate in 1 Day`)},{name:Rt("税务审计",`Tax &
Audit`),enShort:"TAX",desc:Rt(`专业税务筹划
合法合规节税`,`Tax Planning
Legal Tax Savings`)},{name:Rt("银行开户",`Bank
Account`),enShort:"BANKING",desc:Rt(`对接主流银行
高通过率`,`Partner Banks
High Approval`)},{name:Rt("公司开户",`Corporate
Account`),enShort:"CORPORATE",desc:Rt(`对公账户开设
企业专用`,`Corporate Account
Business Banking`)},{name:Rt("个人开户",`Personal
Account`),enShort:"PERSONAL",desc:Rt(`个人账户开设
便捷灵活`,`Personal Account
Flexible Banking`)},{name:Rt("ODI备案",`ODI
Filing`),enShort:"ODI",desc:Rt(`境外投资备案
合规出海`,`Investment Filing
Compliant Expansion`)},{name:Rt("股权转让",`Equity
Transfer`),enShort:"EQUITY",desc:Rt(`股权变更
高效办理`,`Equity Transfer
Fast Processing`)},{name:Rt("股东变更",`Shareholder
Change`),enShort:"SHAREHOLDER",desc:Rt(`股东信息变更
登记服务`,`Shareholder Change
Registration`)},{name:Rt("香港身份",`HK
Residency`),enShort:"RESIDENCY",desc:Rt(`身份规划咨询
移居方案`,`Residency Planning
Immigration`)},{name:Rt("公司年审",`Annual
Compliance`),enShort:"COMPLIANCE",desc:Rt(`周年申报
合规维护`,`Annual Return
Compliance`)},{name:Rt("商标注册",`Trademark
Registration`),enShort:"TRADEMARK",desc:Rt(`香港及国际
商标注册`,`HK & International
Trademark Reg`)},{name:Rt("律师公证",`Notary &
Legal`),enShort:"NOTARY",desc:Rt(`律师公证服务
法律保障`,`Lawyer Notarization
Legal Protection`)},{name:Rt("公司注销",`Company
Closure`),enShort:"CLOSURE",desc:Rt(`撤销注册
合规结业`,`Deregistration
Proper Closure`)},{name:Rt("秘书服务",`Company
Secretary`),enShort:"SECRETARY",desc:Rt(`一条龙配套
专业秘书`,`Full Secretary
Services`)},{name:Rt("SCR备存",`SCR
Filing`),enShort:"SCR",desc:Rt(`重要控制人
登记册备存`,`Significant Controllers
Register Filing`)},{name:Rt("挂水牌",`Signboard
Service`),enShort:"SIGNBOARD",desc:Rt(`公司水牌挂放
地址服务`,`Company Signboard
Address Services`)}]},tax:{title:Rt("为什么选择香港？","WHY HONG KONG?"),subtitle:Rt("内地企业家的税务首选","TAX-SMART CHOICE FOR MAINLAND ENTREPRENEURS"),tier1Label:Rt("首200万港币利润","FIRST HK$2M PROFITS"),tier1Rate:"8.25%",tier2Label:Rt("超过200万部分","ABOVE HK$2M"),tier2Rate:"16.5%",stats:[{value:"8.25%",label:Rt("首200万利润税率","TAX RATE FIRST HK$2M")},{value:"16.5%",label:Rt("标准利得税税率","STANDARD PROFITS TAX")},{value:"0%",label:Rt("离岸收入可申请免税","OFFSHORE INCOME EXEMPTION")}],benefits:[Rt("税率远低于内地标准","Tax Rate Much Lower Than Mainland"),Rt("离岸收入可申请免税","Offshore Income Tax Exemption"),Rt("无增值税、无营业税","No VAT, No Business Tax"),Rt("外汇自由流通","Free Foreign Exchange Flow"),Rt("提升企业国际形象","Enhance International Image"),Rt("便于做外贸和跨境","Ideal for Foreign Trade")]},expert:{title:Rt("专家团队","EXPERT TEAM"),name:Rt("叶女士","MS. YE"),role:Rt("首席顾问","CHIEF CONSULTANT"),experience:Rt("10年以上跨境企业服务经验","10+ YEARS CROSS-BORDER EXPERIENCE"),bio:Rt("专注香港公司注册、税务筹划与银行开户服务，深谙内地企业家在港经商的各项需求。从公司架构搭建到税务合规，从银行开户到ODI备案，为您提供一站式、全方位的专业咨询与落地服务。助力内地企业家高效布局香港，优化财富管理，实现企业国际化战略目标。","Specializing in HK company registration, tax planning, and bank account opening. Providing one-stop professional consulting from corporate structure to tax compliance, banking to ODI filing. Helping mainland entrepreneurs efficiently establish presence in Hong Kong.")},faq:{title:Rt("常见问题","FAQ"),items:[{q:Rt("注册香港公司需要什么条件？","What do I need to register a HK company?"),a:Rt("至少1位股东/董事，无国籍限制，年满18周岁即可。无需到香港，全程可远程办理，最快1个工作日可出证。","At least 1 shareholder/director, aged 18+. No need to visit HK, done remotely, certificate in 1 business day.")},{q:Rt("香港公司的税率是多少？","What are the tax rates?"),a:Rt("香港采用利得税两级税制：首200万港币利润仅需8.25%，超过部分按16.5%征收。离岸收入可申请免税。","Two-tier system: 8.25% for first HK$2M, 16.5% above. Offshore income may apply for exemption.")},{q:Rt("香港公司做外贸有什么优势？","Advantages for foreign trade?"),a:Rt("香港无外汇管制，资金自由进出；无增值税和营业税；国际贸易结算便利；可自由收付美金、欧元等多种货币。","No forex controls; no VAT or business tax; convenient international settlement; free multi-currency handling.")},{q:Rt("开户需要去香港吗？","Do I need to visit HK for banking?"),a:Rt("部分银行支持内地见证开户，也可选择赴港办理。我们根据您的实际情况推荐最适合的银行方案。","Some banks support mainland witness opening. We recommend the best approach for your situation.")},{q:Rt("什么是ODI备案？","What is ODI filing?"),a:Rt("ODI（境外直接投资）备案是内地企业投资香港公司时需办理的审批手续。我们提供全程代办服务。","ODI filing is required for mainland enterprises investing in HK companies. We handle the entire process.")},{q:Rt("香港公司需要每年年审吗？","Does a HK company need annual renewal?"),a:Rt("是的，每年需按时年审，包括更新商业登记证、递交周年申报表等。逾期将产生罚款。","Yes, annual compliance is required including business registration renewal and annual returns.")}]},contact:{title:Rt("联系我们","CONTACT US"),phone:Rt("手机号 / WhatsApp","PHONE / WHATSAPP"),phoneNumber:"+852 5123 4567",copySuccess:Rt("已复制！请到微信添加好友","COPIED! ADD ON WECHAT"),copyBtn:Rt("复制","COPY"),email:Rt("电子邮件","EMAIL"),emailAddress:"contact@baisheng-consult.com",wechat:Rt("微信扫码添加","SCAN TO ADD WECHAT"),wechatTip:Rt("扫码添加微信，或截图至文件传输助手长按识别","Scan QR code, or screenshot to File Transfer and long-press")},footer:{company:Rt("深圳市佰盛国际咨询有限公司","SHENZHEN BAISHENG INT'L CONSULTING CO., LTD."),rights:Rt("版权所有","ALL RIGHTS RESERVED")}};const zS=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),HS=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),Bg=o=>{const e=HS(o);return e.charAt(0).toUpperCase()+e.slice(1)},H_=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),GS=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var VS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const kS=me.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...p},m)=>me.createElement("svg",{ref:m,...VS,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:H_("lucide",l),...!c&&!GS(p)&&{"aria-hidden":"true"},...p},[...d.map(([h,x])=>me.createElement(h,x)),...Array.isArray(c)?c:[c]]));const Ce=(o,e)=>{const i=me.forwardRef(({className:s,...l},c)=>me.createElement(kS,{ref:c,iconNode:e,className:H_(`lucide-${zS(Bg(o))}`,`lucide-${o}`,s),...l}));return i.displayName=Bg(o),i};const XS=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],WS=Ce("arrow-left-right",XS);const qS=[["path",{d:"m16 3 4 4-4 4",key:"1x1c3m"}],["path",{d:"M20 7H4",key:"zbl0bi"}],["path",{d:"m8 21-4-4 4-4",key:"h9nckh"}],["path",{d:"M4 17h16",key:"g4d7ey"}]],jS=Ce("arrow-right-left",qS);const YS=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],G_=Ce("award",YS);const ZS=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],V_=Ce("badge-check",ZS);const KS=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]],QS=Ce("briefcase",KS);const JS=[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],k_=Ce("building-2",JS);const $S=[["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M12 6h.01",key:"1vi96p"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M16 6h.01",key:"1x0f13"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M8 6h.01",key:"1dz90k"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",key:"cabbwy"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",key:"1uxh74"}]],ty=Ce("building",$S);const ey=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],ny=Ce("calculator",ey);const iy=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]],ay=Ce("calendar-check",iy);const sy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ry=Ce("check",sy);const oy=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],ly=Ce("chevron-down",oy);const cy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}]],uy=Ce("circle-dot",cy);const fy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],dy=Ce("circle-x",fy);const hy=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],py=Ce("clipboard-list",hy);const my=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],gy=Ce("copy",my);const _y=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m9 15 2 2 4-4",key:"1grp1n"}]],xy=Ce("file-check",_y);const vy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Sy=Ce("globe",vy);const yy=[["path",{d:"M16 10h2",key:"8sgtl7"}],["path",{d:"M16 14h2",key:"epxaof"}],["path",{d:"M6.17 15a3 3 0 0 1 5.66 0",key:"n6f512"}],["circle",{cx:"9",cy:"11",r:"2",key:"yxgjnd"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2",key:"qneu4z"}]],My=Ce("id-card",yy);const Ey=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",key:"1m329m"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],by=Ce("landmark",Ey);const Ty=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Ay=Ce("mail",Ty);const Ry=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Cy=Ce("menu",Ry);const wy=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],Dy=Ce("message-circle",wy);const Ny=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],Uy=Ce("phone",Ny);const Ly=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7",key:"zcdpyk"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1",key:"1yorad"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7",key:"eua70x"}],["path",{d:"M7 21h10",key:"1b0cd5"}]],Oy=Ce("scale",Ly);const Py=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Fy=Ce("shield-check",Py);const Iy=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],By=Ce("shield",Iy);const zy=[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M12 3v3",key:"1n5kay"}],["path",{d:"M18 6a2 2 0 0 1 1.387.56l2.307 2.22a1 1 0 0 1 0 1.44l-2.307 2.22A2 2 0 0 1 18 13H6a2 2 0 0 1-1.387-.56l-2.306-2.22a1 1 0 0 1 0-1.44l2.306-2.22A2 2 0 0 1 6 6z",key:"gqqp9m"}]],Hy=Ce("signpost",zy);const Gy=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Vy=Ce("star",Gy);const ky=[["path",{d:"M16 17h6v-6",key:"t6n2it"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7",key:"x473p"}]],Xy=Ce("trending-down",ky);const Wy=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],qy=Ce("user",Wy);const jy=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Yy=Ce("users",jy);const Zy=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],Ky=Ce("wallet",Zy);const Qy=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Jy=Ce("x",Qy);function $y(){const[o,e]=me.useState(!1),[i,s]=me.useState(!1);me.useEffect(()=>{const d=()=>e(window.scrollY>50);return window.addEventListener("scroll",d,{passive:!0}),()=>window.removeEventListener("scroll",d)},[]);const l=[{label:$t.nav.home,href:"#hero"},{label:$t.nav.services,href:"#services"},{label:$t.nav.tax,href:"#tax"},{label:$t.nav.expert,href:"#expert"},{label:$t.nav.contact,href:"#contact"}],c=d=>{const p=document.querySelector(d);p&&p.scrollIntoView({behavior:"smooth"}),s(!1)};return H.jsxs("nav",{"code-path":"src/components/GlassNavbar.tsx:30:5",className:`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${o?"glass-panel-strong":"bg-transparent"}`,children:[H.jsx("div",{"code-path":"src/components/GlassNavbar.tsx:31:7",className:"max-w-[1440px] mx-auto section-padding",children:H.jsxs("div",{"code-path":"src/components/GlassNavbar.tsx:32:9",className:"flex items-center justify-between h-16 md:h-20",children:[H.jsxs("button",{"code-path":"src/components/GlassNavbar.tsx:34:11",onClick:()=>c("#hero"),className:"flex flex-col items-start group",children:[H.jsx("span",{"code-path":"src/components/GlassNavbar.tsx:35:13",className:"text-base md:text-lg font-black text-[#C9A961] tracking-wider leading-none",style:{fontFamily:'"Noto Serif SC", "Source Han Serif SC", serif'},children:"佰盛国际"}),H.jsx("span",{"code-path":"src/components/GlassNavbar.tsx:41:13",className:"text-[8px] md:text-[9px] text-[#6B7280] tracking-[0.15em] mt-0.5",style:{fontFamily:'"Playfair Display", serif'},children:"SHENZHEN BAISHENG INT'L"})]}),H.jsx("div",{"code-path":"src/components/GlassNavbar.tsx:50:11",className:"hidden md:flex items-center gap-6 lg:gap-8",children:l.map(d=>H.jsxs("button",{"code-path":"src/components/GlassNavbar.tsx:52:15",onClick:()=>c(d.href),className:"flex flex-col items-center text-[#D1D5DB] hover:text-[#C9A961] transition-colors duration-300 relative group py-1",children:[H.jsx("span",{"code-path":"src/components/GlassNavbar.tsx:57:17",className:"text-sm lg:text-base font-bold tracking-wider leading-none",style:{fontFamily:'"Noto Serif SC", serif'},children:d.label.zh}),H.jsx("span",{"code-path":"src/components/GlassNavbar.tsx:63:17",className:"text-[7px] lg:text-[8px] text-[#6B7280] group-hover:text-[#C9A961]/50 tracking-[0.15em] mt-0.5 transition-colors",style:{fontFamily:'"Playfair Display", serif'},children:d.label.en}),H.jsx("span",{"code-path":"src/components/GlassNavbar.tsx:69:17",className:"absolute -bottom-0.5 left-0 w-0 h-px bg-[#C9A961] transition-all duration-300 group-hover:w-full"})]},d.label.zh))}),H.jsxs("div",{"code-path":"src/components/GlassNavbar.tsx:75:11",className:"flex items-center gap-3",children:[H.jsx("button",{"code-path":"src/components/GlassNavbar.tsx:76:13",onClick:()=>c("#contact"),className:"hidden md:block btn-gold text-[11px] px-4 py-2",children:$t.cta.consult.zh}),H.jsx("button",{"code-path":"src/components/GlassNavbar.tsx:79:13",onClick:()=>s(!i),className:"md:hidden text-[#C9A961] p-1",children:i?H.jsx(Jy,{"code-path":"src/components/GlassNavbar.tsx:80:29",className:"w-5 h-5"}):H.jsx(Cy,{"code-path":"src/components/GlassNavbar.tsx:80:57",className:"w-5 h-5"})})]})]})}),i&&H.jsx("div",{"code-path":"src/components/GlassNavbar.tsx:88:9",className:"md:hidden glass-panel-strong border-t border-[#C9A961]/10",children:H.jsxs("div",{"code-path":"src/components/GlassNavbar.tsx:89:11",className:"section-padding py-6 flex flex-col gap-4",children:[l.map(d=>H.jsxs("button",{"code-path":"src/components/GlassNavbar.tsx:91:15",onClick:()=>c(d.href),className:"flex flex-col text-[#D1D5DB] hover:text-[#C9A961] transition-colors text-left py-2",children:[H.jsx("span",{"code-path":"src/components/GlassNavbar.tsx:92:17",className:"text-base font-bold",style:{fontFamily:'"Noto Serif SC", serif'},children:d.label.zh}),H.jsx("span",{"code-path":"src/components/GlassNavbar.tsx:93:17",className:"text-[9px] text-[#6B7280] tracking-wider",style:{fontFamily:'"Playfair Display", serif'},children:d.label.en})]},d.label.zh)),H.jsx("button",{"code-path":"src/components/GlassNavbar.tsx:96:13",onClick:()=>c("#contact"),className:"btn-gold text-sm mt-2",children:$t.cta.consult.zh})]})})]})}function t1(){const o=me.useRef(null),e=me.useRef({x:0,y:0}),i=me.useRef(0);return me.useEffect(()=>{const s=o.current;if(!s)return;const l=s.getContext("2d");if(!l)return;const c=window.innerWidth<768,d=/MicroMessenger/i.test(navigator.userAgent),p=c?d?20:30:60,m=c?50:80;let h=0,x=0;const S=[],g=()=>{h=window.innerWidth,x=window.innerHeight;const v=Math.min(window.devicePixelRatio,c?1:2);s.width=h*v,s.height=x*v,s.style.width=h+"px",s.style.height=x+"px",l.setTransform(v,0,0,v,0,0),M()},M=()=>{const v=Math.ceil(Math.sqrt(p*(h/x))),w=Math.ceil(p/v),P=h/v,L=x/w;S.length=0;for(let X=0;X<p;X++){const O=X%v,I=Math.floor(X/v);S.push({char:String(Math.floor(Math.random()*10)),baseX:(O+.5)*P,baseY:(I+.5)*L,z:Math.random()})}S.sort((X,O)=>X.z-O.z)};let A=0;const D=()=>{l.clearRect(0,0,h,x),A+=.005;const v=e.current.x,w=e.current.y;for(let P=0;P<S.length;P++){const L=S[P],X=Math.sin(A+L.baseY*.003)*20,O=Math.cos(A+L.baseX*.003)*20,I=L.baseX+X+v*15,b=L.baseY+O+w*15,F=.7+L.z*.5,Z=m*F,G=.08+L.z*.2,J=v*.05*L.z;l.save(),l.translate(I,b),l.rotate(J),l.font=`900 ${Z}px "Noto Serif SC", serif`,l.fillStyle=`rgba(201, 169, 97, ${G})`,l.textAlign="center",l.textBaseline="middle",l.fillText(L.char,0,0),l.restore()}i.current=requestAnimationFrame(D)},y=v=>{e.current.x=(v.clientX-h*.5)/(h*.5),e.current.y=(v.clientY-x*.5)/(x*.5)};return g(),window.addEventListener("resize",g),window.addEventListener("mousemove",y),i.current=requestAnimationFrame(D),()=>{window.removeEventListener("resize",g),window.removeEventListener("mousemove",y),cancelAnimationFrame(i.current)}},[]),H.jsx("canvas",{"code-path":"src/components/GoldenDigitsGeometry.tsx:116:5",ref:o,style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",zIndex:1,pointerEvents:"none"}})}const Oh="184",e1=0,zg=1,n1=2,Pc=1,i1=2,Yo=3,ls=0,Zn=1,_a=2,va=0,Pr=1,Hg=2,Gg=3,Vg=4,a1=5,Os=100,s1=101,r1=102,o1=103,l1=104,c1=200,u1=201,f1=202,d1=203,Gd=204,Vd=205,h1=206,p1=207,m1=208,g1=209,_1=210,x1=211,v1=212,S1=213,y1=214,kd=0,Xd=1,Wd=2,Ir=3,qd=4,jd=5,Yd=6,Zd=7,X_=0,M1=1,E1=2,Xi=0,W_=1,q_=2,j_=3,Y_=4,Z_=5,K_=6,Q_=7,J_=300,Bs=301,Br=302,ld=303,cd=304,Yc=306,Kd=1e3,xa=1001,Qd=1002,Un=1003,b1=1004,fc=1005,Bn=1006,ud=1007,Fs=1008,yi=1009,$_=1010,tx=1011,Ko=1012,Ph=1013,qi=1014,Ni=1015,Ma=1016,Fh=1017,Ih=1018,Qo=1020,ex=35902,nx=35899,ix=1021,ax=1022,Ui=1023,Ea=1026,Is=1027,Bh=1028,zh=1029,zs=1030,Hh=1031,Gh=1033,Fc=33776,Ic=33777,Bc=33778,zc=33779,Jd=35840,$d=35841,th=35842,eh=35843,nh=36196,ih=37492,ah=37496,sh=37488,rh=37489,Gc=37490,oh=37491,lh=37808,ch=37809,uh=37810,fh=37811,dh=37812,hh=37813,ph=37814,mh=37815,gh=37816,_h=37817,xh=37818,vh=37819,Sh=37820,yh=37821,Mh=36492,Eh=36494,bh=36495,Th=36283,Ah=36284,Vc=36285,Rh=36286,T1=3200,Ch=0,A1=1,rs="",vi="srgb",kc="srgb-linear",Xc="linear",Ve="srgb",Sr=7680,kg=519,R1=512,C1=513,w1=514,Vh=515,D1=516,N1=517,kh=518,U1=519,Xg=35044,Wg="300 es",ki=2e3,Wc=2001;function L1(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function qc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function O1(){const o=qc("canvas");return o.style.display="block",o}const qg={};function jg(...o){const e="THREE."+o.shift();console.log(e,...o)}function sx(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ie(...o){o=sx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Ae(...o){o=sx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function wh(...o){const e=o.join(" ");e in qg||(qg[e]=!0,ie(...o))}function P1(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const F1={[kd]:Xd,[Wd]:Yd,[qd]:Zd,[Ir]:jd,[Xd]:kd,[Yd]:Wd,[Zd]:qd,[jd]:Ir};class Hs{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=Math.PI/180,Dh=180/Math.PI;function Jo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function I1(o,e){return(o%e+e)%e}function dd(o,e,i){return(1-i)*o+i*e}function zo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Wh=class Wh{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wh.prototype.isVector2=!0;let Pe=Wh;class Gr{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,d,p){let m=s[l+0],h=s[l+1],x=s[l+2],S=s[l+3],g=c[d+0],M=c[d+1],A=c[d+2],D=c[d+3];if(S!==D||m!==g||h!==M||x!==A){let y=m*g+h*M+x*A+S*D;y<0&&(g=-g,M=-M,A=-A,D=-D,y=-y);let v=1-p;if(y<.9995){const w=Math.acos(y),P=Math.sin(w);v=Math.sin(v*w)/P,p=Math.sin(p*w)/P,m=m*v+g*p,h=h*v+M*p,x=x*v+A*p,S=S*v+D*p}else{m=m*v+g*p,h=h*v+M*p,x=x*v+A*p,S=S*v+D*p;const w=1/Math.sqrt(m*m+h*h+x*x+S*S);m*=w,h*=w,x*=w,S*=w}}e[i]=m,e[i+1]=h,e[i+2]=x,e[i+3]=S}static multiplyQuaternionsFlat(e,i,s,l,c,d){const p=s[l],m=s[l+1],h=s[l+2],x=s[l+3],S=c[d],g=c[d+1],M=c[d+2],A=c[d+3];return e[i]=p*A+x*S+m*M-h*g,e[i+1]=m*A+x*g+h*S-p*M,e[i+2]=h*A+x*M+p*g-m*S,e[i+3]=x*A-p*S-m*g-h*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,d=e._order,p=Math.cos,m=Math.sin,h=p(s/2),x=p(l/2),S=p(c/2),g=m(s/2),M=m(l/2),A=m(c/2);switch(d){case"XYZ":this._x=g*x*S+h*M*A,this._y=h*M*S-g*x*A,this._z=h*x*A+g*M*S,this._w=h*x*S-g*M*A;break;case"YXZ":this._x=g*x*S+h*M*A,this._y=h*M*S-g*x*A,this._z=h*x*A-g*M*S,this._w=h*x*S+g*M*A;break;case"ZXY":this._x=g*x*S-h*M*A,this._y=h*M*S+g*x*A,this._z=h*x*A+g*M*S,this._w=h*x*S-g*M*A;break;case"ZYX":this._x=g*x*S-h*M*A,this._y=h*M*S+g*x*A,this._z=h*x*A-g*M*S,this._w=h*x*S+g*M*A;break;case"YZX":this._x=g*x*S+h*M*A,this._y=h*M*S+g*x*A,this._z=h*x*A-g*M*S,this._w=h*x*S-g*M*A;break;case"XZY":this._x=g*x*S-h*M*A,this._y=h*M*S-g*x*A,this._z=h*x*A+g*M*S,this._w=h*x*S+g*M*A;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],d=i[1],p=i[5],m=i[9],h=i[2],x=i[6],S=i[10],g=s+p+S;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(x-m)*M,this._y=(c-h)*M,this._z=(d-l)*M}else if(s>p&&s>S){const M=2*Math.sqrt(1+s-p-S);this._w=(x-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+h)/M}else if(p>S){const M=2*Math.sqrt(1+p-s-S);this._w=(c-h)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+x)/M}else{const M=2*Math.sqrt(1+S-s-p);this._w=(d-l)/M,this._x=(c+h)/M,this._y=(m+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,d=e._w,p=i._x,m=i._y,h=i._z,x=i._w;return this._x=s*x+d*p+l*h-c*m,this._y=l*x+d*m+c*p-s*h,this._z=c*x+d*h+s*m-l*p,this._w=d*x-s*p-l*m-c*h,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,c=e._z,d=e._w,p=this.dot(e);p<0&&(s=-s,l=-l,c=-c,d=-d,p=-p);let m=1-i;if(p<.9995){const h=Math.acos(p),x=Math.sin(h);m=Math.sin(m*h)/x,i=Math.sin(i*h)/x,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qh=class qh{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Yg.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Yg.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,d=e.y,p=e.z,m=e.w,h=2*(d*l-p*s),x=2*(p*i-c*l),S=2*(c*s-d*i);return this.x=i+m*h+d*S-p*x,this.y=s+m*x+p*h-c*S,this.z=l+m*S+c*x-d*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,d=i.x,p=i.y,m=i.z;return this.x=l*m-c*p,this.y=c*d-s*m,this.z=s*p-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return hd.copy(this).projectOnVector(e),this.sub(hd)}reflect(e){return this.sub(hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;let st=qh;const hd=new st,Yg=new Gr,jh=class jh{constructor(e,i,s,l,c,d,p,m,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,p,m,h)}set(e,i,s,l,c,d,p,m,h){const x=this.elements;return x[0]=e,x[1]=l,x[2]=p,x[3]=i,x[4]=c,x[5]=m,x[6]=s,x[7]=d,x[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],p=s[3],m=s[6],h=s[1],x=s[4],S=s[7],g=s[2],M=s[5],A=s[8],D=l[0],y=l[3],v=l[6],w=l[1],P=l[4],L=l[7],X=l[2],O=l[5],I=l[8];return c[0]=d*D+p*w+m*X,c[3]=d*y+p*P+m*O,c[6]=d*v+p*L+m*I,c[1]=h*D+x*w+S*X,c[4]=h*y+x*P+S*O,c[7]=h*v+x*L+S*I,c[2]=g*D+M*w+A*X,c[5]=g*y+M*P+A*O,c[8]=g*v+M*L+A*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],x=e[8];return i*d*x-i*p*h-s*c*x+s*p*m+l*c*h-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],x=e[8],S=x*d-p*h,g=p*m-x*c,M=h*c-d*m,A=i*S+s*g+l*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/A;return e[0]=S*D,e[1]=(l*h-x*s)*D,e[2]=(p*s-l*d)*D,e[3]=g*D,e[4]=(x*i-l*m)*D,e[5]=(l*c-p*i)*D,e[6]=M*D,e[7]=(s*m-h*i)*D,e[8]=(d*i-s*c)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,d,p){const m=Math.cos(c),h=Math.sin(c);return this.set(s*m,s*h,-s*(m*d+h*p)+d+e,-l*h,l*m,-l*(-h*d+m*p)+p+i,0,0,1),this}scale(e,i){return this.premultiply(pd.makeScale(e,i)),this}rotate(e){return this.premultiply(pd.makeRotation(-e)),this}translate(e,i){return this.premultiply(pd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jh.prototype.isMatrix3=!0;let oe=jh;const pd=new oe,Zg=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kg=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B1(){const o={enabled:!0,workingColorSpace:kc,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===Ve&&(l.r=Sa(l.r),l.g=Sa(l.g),l.b=Sa(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ve&&(l.r=Fr(l.r),l.g=Fr(l.g),l.b=Fr(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===rs?Xc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return wh("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return wh("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[kc]:{primaries:e,whitePoint:s,transfer:Xc,toXYZ:Zg,fromXYZ:Kg,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:s,transfer:Ve,toXYZ:Zg,fromXYZ:Kg,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),o}const Te=B1();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Fr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let yr;class z1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{yr===void 0&&(yr=qc("canvas")),yr.width=e.width,yr.height=e.height;const l=yr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=yr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=qc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=Sa(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Sa(i[s]/255)*255):i[s]=Sa(i[s]);return{data:i,width:e.width,height:e.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H1=0;class Xh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,p=l.length;d<p;d++)l[d].isDataTexture?c.push(md(l[d].image)):c.push(md(l[d]))}else c=md(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function md(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?z1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let G1=0;const gd=new st;class Gn extends Hs{constructor(e=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,s=xa,l=xa,c=Bn,d=Fs,p=Ui,m=yi,h=Gn.DEFAULT_ANISOTROPY,x=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=Jo(),this.name="",this.source=new Xh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=h,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){ie(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ie(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==J_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kd:e.x=e.x-Math.floor(e.x);break;case xa:e.x=e.x<0?0:1;break;case Qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kd:e.y=e.y-Math.floor(e.y);break;case xa:e.y=e.y<0?0:1;break;case Qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=J_;Gn.DEFAULT_ANISOTROPY=1;const Yh=class Yh{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,h=m[0],x=m[4],S=m[8],g=m[1],M=m[5],A=m[9],D=m[2],y=m[6],v=m[10];if(Math.abs(x-g)<.01&&Math.abs(S-D)<.01&&Math.abs(A-y)<.01){if(Math.abs(x+g)<.1&&Math.abs(S+D)<.1&&Math.abs(A+y)<.1&&Math.abs(h+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(h+1)/2,L=(M+1)/2,X=(v+1)/2,O=(x+g)/4,I=(S+D)/4,b=(A+y)/4;return P>L&&P>X?P<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(P),l=O/s,c=I/s):L>X?L<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(L),s=O/l,c=b/l):X<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(X),s=I/c,l=b/c),this.set(s,l,c,i),this}let w=Math.sqrt((y-A)*(y-A)+(S-D)*(S-D)+(g-x)*(g-x));return Math.abs(w)<.001&&(w=1),this.x=(y-A)/w,this.y=(S-D)/w,this.z=(g-x)/w,this.w=Math.acos((h+M+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yh.prototype.isVector4=!0;let hn=Yh;class V1 extends Hs{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new hn(0,0,e,i),this.scissorTest=!1,this.viewport=new hn(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:s.depth},c=new Gn(l),d=s.count;for(let p=0;p<d;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Xh(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends V1{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class rx extends Gn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Un,this.minFilter=Un,this.wrapR=xa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class k1 extends Gn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Un,this.minFilter=Un,this.wrapR=xa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jc=class jc{constructor(e,i,s,l,c,d,p,m,h,x,S,g,M,A,D,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,p,m,h,x,S,g,M,A,D,y)}set(e,i,s,l,c,d,p,m,h,x,S,g,M,A,D,y){const v=this.elements;return v[0]=e,v[4]=i,v[8]=s,v[12]=l,v[1]=c,v[5]=d,v[9]=p,v[13]=m,v[2]=h,v[6]=x,v[10]=S,v[14]=g,v[3]=M,v[7]=A,v[11]=D,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jc().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinant()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const i=this.elements,s=e.elements,l=1/Mr.setFromMatrixColumn(e,0).length(),c=1/Mr.setFromMatrixColumn(e,1).length(),d=1/Mr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),p=Math.sin(s),m=Math.cos(l),h=Math.sin(l),x=Math.cos(c),S=Math.sin(c);if(e.order==="XYZ"){const g=d*x,M=d*S,A=p*x,D=p*S;i[0]=m*x,i[4]=-m*S,i[8]=h,i[1]=M+A*h,i[5]=g-D*h,i[9]=-p*m,i[2]=D-g*h,i[6]=A+M*h,i[10]=d*m}else if(e.order==="YXZ"){const g=m*x,M=m*S,A=h*x,D=h*S;i[0]=g+D*p,i[4]=A*p-M,i[8]=d*h,i[1]=d*S,i[5]=d*x,i[9]=-p,i[2]=M*p-A,i[6]=D+g*p,i[10]=d*m}else if(e.order==="ZXY"){const g=m*x,M=m*S,A=h*x,D=h*S;i[0]=g-D*p,i[4]=-d*S,i[8]=A+M*p,i[1]=M+A*p,i[5]=d*x,i[9]=D-g*p,i[2]=-d*h,i[6]=p,i[10]=d*m}else if(e.order==="ZYX"){const g=d*x,M=d*S,A=p*x,D=p*S;i[0]=m*x,i[4]=A*h-M,i[8]=g*h+D,i[1]=m*S,i[5]=D*h+g,i[9]=M*h-A,i[2]=-h,i[6]=p*m,i[10]=d*m}else if(e.order==="YZX"){const g=d*m,M=d*h,A=p*m,D=p*h;i[0]=m*x,i[4]=D-g*S,i[8]=A*S+M,i[1]=S,i[5]=d*x,i[9]=-p*x,i[2]=-h*x,i[6]=M*S+A,i[10]=g-D*S}else if(e.order==="XZY"){const g=d*m,M=d*h,A=p*m,D=p*h;i[0]=m*x,i[4]=-S,i[8]=h*x,i[1]=g*S+D,i[5]=d*x,i[9]=M*S-A,i[2]=A*S-M,i[6]=p*x,i[10]=D*S+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X1,e,W1)}lookAt(e,i,s){const l=this.elements;return oi.subVectors(e,i),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ts.crossVectors(s,oi),ts.lengthSq()===0&&(Math.abs(s.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ts.crossVectors(s,oi)),ts.normalize(),dc.crossVectors(oi,ts),l[0]=ts.x,l[4]=dc.x,l[8]=oi.x,l[1]=ts.y,l[5]=dc.y,l[9]=oi.y,l[2]=ts.z,l[6]=dc.z,l[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],p=s[4],m=s[8],h=s[12],x=s[1],S=s[5],g=s[9],M=s[13],A=s[2],D=s[6],y=s[10],v=s[14],w=s[3],P=s[7],L=s[11],X=s[15],O=l[0],I=l[4],b=l[8],F=l[12],Z=l[1],G=l[5],J=l[9],ft=l[13],pt=l[2],j=l[6],N=l[10],B=l[14],ot=l[3],gt=l[7],Mt=l[11],U=l[15];return c[0]=d*O+p*Z+m*pt+h*ot,c[4]=d*I+p*G+m*j+h*gt,c[8]=d*b+p*J+m*N+h*Mt,c[12]=d*F+p*ft+m*B+h*U,c[1]=x*O+S*Z+g*pt+M*ot,c[5]=x*I+S*G+g*j+M*gt,c[9]=x*b+S*J+g*N+M*Mt,c[13]=x*F+S*ft+g*B+M*U,c[2]=A*O+D*Z+y*pt+v*ot,c[6]=A*I+D*G+y*j+v*gt,c[10]=A*b+D*J+y*N+v*Mt,c[14]=A*F+D*ft+y*B+v*U,c[3]=w*O+P*Z+L*pt+X*ot,c[7]=w*I+P*G+L*j+X*gt,c[11]=w*b+P*J+L*N+X*Mt,c[15]=w*F+P*ft+L*B+X*U,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],d=e[1],p=e[5],m=e[9],h=e[13],x=e[2],S=e[6],g=e[10],M=e[14],A=e[3],D=e[7],y=e[11],v=e[15],w=m*M-h*g,P=p*M-h*S,L=p*g-m*S,X=d*M-h*x,O=d*g-m*x,I=d*S-p*x;return i*(D*w-y*P+v*L)-s*(A*w-y*X+v*O)+l*(A*P-D*X+v*I)-c*(A*L-D*O+y*I)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],x=e[8],S=e[9],g=e[10],M=e[11],A=e[12],D=e[13],y=e[14],v=e[15],w=i*p-s*d,P=i*m-l*d,L=i*h-c*d,X=s*m-l*p,O=s*h-c*p,I=l*h-c*m,b=x*D-S*A,F=x*y-g*A,Z=x*v-M*A,G=S*y-g*D,J=S*v-M*D,ft=g*v-M*y,pt=w*ft-P*J+L*G+X*Z-O*F+I*b;if(pt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/pt;return e[0]=(p*ft-m*J+h*G)*j,e[1]=(l*J-s*ft-c*G)*j,e[2]=(D*I-y*O+v*X)*j,e[3]=(g*O-S*I-M*X)*j,e[4]=(m*Z-d*ft-h*F)*j,e[5]=(i*ft-l*Z+c*F)*j,e[6]=(y*L-A*I-v*P)*j,e[7]=(x*I-g*L+M*P)*j,e[8]=(d*J-p*Z+h*b)*j,e[9]=(s*Z-i*J-c*b)*j,e[10]=(A*O-D*L+v*w)*j,e[11]=(S*L-x*O-M*w)*j,e[12]=(p*F-d*G-m*b)*j,e[13]=(i*G-s*F+l*b)*j,e[14]=(D*P-A*X-y*w)*j,e[15]=(x*X-S*P+g*w)*j,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=e.x,p=e.y,m=e.z,h=c*d,x=c*p;return this.set(h*d+s,h*p-l*m,h*m+l*p,0,h*p+l*m,x*p+s,x*m-l*d,0,h*m-l*p,x*m+l*d,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,d=i._y,p=i._z,m=i._w,h=c+c,x=d+d,S=p+p,g=c*h,M=c*x,A=c*S,D=d*x,y=d*S,v=p*S,w=m*h,P=m*x,L=m*S,X=s.x,O=s.y,I=s.z;return l[0]=(1-(D+v))*X,l[1]=(M+L)*X,l[2]=(A-P)*X,l[3]=0,l[4]=(M-L)*O,l[5]=(1-(g+v))*O,l[6]=(y+w)*O,l[7]=0,l[8]=(A+P)*I,l[9]=(y-w)*I,l[10]=(1-(g+D))*I,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinant();if(c===0)return s.set(1,1,1),i.identity(),this;let d=Mr.set(l[0],l[1],l[2]).length();const p=Mr.set(l[4],l[5],l[6]).length(),m=Mr.set(l[8],l[9],l[10]).length();c<0&&(d=-d),Ri.copy(this);const h=1/d,x=1/p,S=1/m;return Ri.elements[0]*=h,Ri.elements[1]*=h,Ri.elements[2]*=h,Ri.elements[4]*=x,Ri.elements[5]*=x,Ri.elements[6]*=x,Ri.elements[8]*=S,Ri.elements[9]*=S,Ri.elements[10]*=S,i.setFromRotationMatrix(Ri),s.x=d,s.y=p,s.z=m,this}makePerspective(e,i,s,l,c,d,p=ki,m=!1){const h=this.elements,x=2*c/(i-e),S=2*c/(s-l),g=(i+e)/(i-e),M=(s+l)/(s-l);let A,D;if(m)A=c/(d-c),D=d*c/(d-c);else if(p===ki)A=-(d+c)/(d-c),D=-2*d*c/(d-c);else if(p===Wc)A=-d/(d-c),D=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return h[0]=x,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=S,h[9]=M,h[13]=0,h[2]=0,h[6]=0,h[10]=A,h[14]=D,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,s,l,c,d,p=ki,m=!1){const h=this.elements,x=2/(i-e),S=2/(s-l),g=-(i+e)/(i-e),M=-(s+l)/(s-l);let A,D;if(m)A=1/(d-c),D=d/(d-c);else if(p===ki)A=-2/(d-c),D=-(d+c)/(d-c);else if(p===Wc)A=-1/(d-c),D=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return h[0]=x,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=S,h[9]=0,h[13]=M,h[2]=0,h[6]=0,h[10]=A,h[14]=D,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};jc.prototype.isMatrix4=!0;let ln=jc;const Mr=new st,Ri=new ln,X1=new st(0,0,0),W1=new st(1,1,1),ts=new st,dc=new st,oi=new st,Qg=new ln,Jg=new Gr;class cs{constructor(e=0,i=0,s=0,l=cs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],p=l[8],m=l[1],h=l[5],x=l[9],S=l[2],g=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(p,M),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-d,h)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Ee(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,h));break;case"YZX":this._z=Math.asin(Ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,h),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(p,M));break;case"XZY":this._z=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-x,M),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Qg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qg,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Jg.setFromEuler(this),this.setFromQuaternion(Jg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cs.DEFAULT_ORDER="XYZ";class ox{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q1=0;const $g=new st,Er=new Gr,da=new ln,hc=new st,Ho=new st,j1=new st,Y1=new Gr,t_=new st(1,0,0),e_=new st(0,1,0),n_=new st(0,0,1),i_={type:"added"},Z1={type:"removed"},br={type:"childadded",child:null},_d={type:"childremoved",child:null};class Kn extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const e=new st,i=new cs,s=new Gr,l=new st(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ln},normalMatrix:{value:new oe}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=Kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ox,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(t_,e)}rotateY(e){return this.rotateOnAxis(e_,e)}rotateZ(e){return this.rotateOnAxis(n_,e)}translateOnAxis(e,i){return $g.copy(e).applyQuaternion(this.quaternion),this.position.add($g.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(t_,e)}translateY(e){return this.translateOnAxis(e_,e)}translateZ(e){return this.translateOnAxis(n_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(da.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?hc.copy(e):hc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?da.lookAt(Ho,hc,this.up):da.lookAt(hc,Ho,this.up),this.quaternion.setFromRotationMatrix(da),l&&(da.extractRotation(l.matrixWorld),Er.setFromRotationMatrix(da),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ae("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(i_),br.child=e,this.dispatchEvent(br),br.child=null):Ae("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Z1),_d.child=e,this.dispatchEvent(_d),_d.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),da.multiply(e.parent.matrixWorld)),e.applyMatrix4(da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(i_),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,j1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,Y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let h=0,x=m.length;h<x;h++){const S=m[h];c(e.shapes,S)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,h=this.material.length;m<h;m++)p.push(c(e.materials,this.material[m]));l.material=p}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(c(e.animations,m))}}if(i){const p=d(e.geometries),m=d(e.materials),h=d(e.textures),x=d(e.images),S=d(e.shapes),g=d(e.skeletons),M=d(e.animations),A=d(e.nodes);p.length>0&&(s.geometries=p),m.length>0&&(s.materials=m),h.length>0&&(s.textures=h),x.length>0&&(s.images=x),S.length>0&&(s.shapes=S),g.length>0&&(s.skeletons=g),M.length>0&&(s.animations=M),A.length>0&&(s.nodes=A)}return s.object=l,s;function d(p){const m=[];for(const h in p){const x=p[h];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Kn.DEFAULT_UP=new st(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pc extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const K1={type:"move"};class xd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,d=null;const p=this._targetRay,m=this._grip,h=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(h&&e.hand){d=!0;for(const D of e.hand.values()){const y=i.getJointPose(D,s),v=this._getHandJoint(h,D);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const x=h.joints["index-finger-tip"],S=h.joints["thumb-tip"],g=x.position.distanceTo(S.position),M=.02,A=.005;h.inputState.pinching&&g>M+A?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=M-A&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(K1)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),h!==null&&(h.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new pc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},mc={h:0,s:0,l:0};function vd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Te.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Te.workingColorSpace){return this.r=e,this.g=i,this.b=s,Te.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Te.workingColorSpace){if(e=I1(e,1),i=Ee(i,0,1),s=Ee(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=vd(d,c,e+1/3),this.g=vd(d,c,e),this.b=vd(d,c,e-1/3)}return Te.colorSpaceToWorking(this,l),this}setStyle(e,i=vi){function s(c){c!==void 0&&parseFloat(c)<1&&ie("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],p=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:ie("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=vi){const s=lx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Te.workingToColorSpace(In.copy(this),e),Math.round(Ee(In.r*255,0,255))*65536+Math.round(Ee(In.g*255,0,255))*256+Math.round(Ee(In.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Te.workingColorSpace){Te.workingToColorSpace(In.copy(this),i);const s=In.r,l=In.g,c=In.b,d=Math.max(s,l,c),p=Math.min(s,l,c);let m,h;const x=(p+d)/2;if(p===d)m=0,h=0;else{const S=d-p;switch(h=x<=.5?S/(d+p):S/(2-d-p),d){case s:m=(l-c)/S+(l<c?6:0);break;case l:m=(c-s)/S+2;break;case c:m=(s-l)/S+4;break}m/=6}return e.h=m,e.s=h,e.l=x,e}getRGB(e,i=Te.workingColorSpace){return Te.workingToColorSpace(In.copy(this),i),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=vi){Te.workingToColorSpace(In.copy(this),e);const i=In.r,s=In.g,l=In.b;return e!==vi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(es),this.setHSL(es.h+e,es.s+i,es.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(es),e.getHSL(mc);const s=dd(es.h,mc.h,i),l=dd(es.s,mc.s,i),c=dd(es.l,mc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Re;Re.NAMES=lx;class Q1 extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ci=new st,ha=new st,Sd=new st,pa=new st,Tr=new st,Ar=new st,a_=new st,yd=new st,Md=new st,Ed=new st,bd=new hn,Td=new hn,Ad=new hn;class Di{constructor(e=new st,i=new st,s=new st){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ci.subVectors(e,i),l.cross(Ci);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Ci.subVectors(l,i),ha.subVectors(s,i),Sd.subVectors(e,i);const d=Ci.dot(Ci),p=Ci.dot(ha),m=Ci.dot(Sd),h=ha.dot(ha),x=ha.dot(Sd),S=d*h-p*p;if(S===0)return c.set(0,0,0),null;const g=1/S,M=(h*m-p*x)*g,A=(d*x-p*m)*g;return c.set(1-M-A,A,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,pa)===null?!1:pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,i,s,l,c,d,p,m){return this.getBarycoord(e,i,s,l,pa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,pa.x),m.addScaledVector(d,pa.y),m.addScaledVector(p,pa.z),m)}static getInterpolatedAttribute(e,i,s,l,c,d){return bd.setScalar(0),Td.setScalar(0),Ad.setScalar(0),bd.fromBufferAttribute(e,i),Td.fromBufferAttribute(e,s),Ad.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(bd,c.x),d.addScaledVector(Td,c.y),d.addScaledVector(Ad,c.z),d}static isFrontFacing(e,i,s,l){return Ci.subVectors(s,i),ha.subVectors(e,i),Ci.cross(ha).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),Ci.cross(ha).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Di.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Di.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let d,p;Tr.subVectors(l,s),Ar.subVectors(c,s),yd.subVectors(e,s);const m=Tr.dot(yd),h=Ar.dot(yd);if(m<=0&&h<=0)return i.copy(s);Md.subVectors(e,l);const x=Tr.dot(Md),S=Ar.dot(Md);if(x>=0&&S<=x)return i.copy(l);const g=m*S-x*h;if(g<=0&&m>=0&&x<=0)return d=m/(m-x),i.copy(s).addScaledVector(Tr,d);Ed.subVectors(e,c);const M=Tr.dot(Ed),A=Ar.dot(Ed);if(A>=0&&M<=A)return i.copy(c);const D=M*h-m*A;if(D<=0&&h>=0&&A<=0)return p=h/(h-A),i.copy(s).addScaledVector(Ar,p);const y=x*A-M*S;if(y<=0&&S-x>=0&&M-A>=0)return a_.subVectors(c,l),p=(S-x)/(S-x+(M-A)),i.copy(l).addScaledVector(a_,p);const v=1/(y+D+g);return d=D*v,p=g*v,i.copy(s).addScaledVector(Tr,d).addScaledVector(Ar,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gs{constructor(e=new st(1/0,1/0,1/0),i=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(wi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(wi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=wi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,p=c.count;d<p;d++)e.isMesh===!0?e.getVertexPosition(d,wi):wi.fromBufferAttribute(c,d),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),gc.copy(s.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),_c.subVectors(this.max,Go),Rr.subVectors(e.a,Go),Cr.subVectors(e.b,Go),wr.subVectors(e.c,Go),ns.subVectors(Cr,Rr),is.subVectors(wr,Cr),ws.subVectors(Rr,wr);let i=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ws.z,ws.y,ns.z,0,-ns.x,is.z,0,-is.x,ws.z,0,-ws.x,-ns.y,ns.x,0,-is.y,is.x,0,-ws.y,ws.x,0];return!Rd(i,Rr,Cr,wr,_c)||(i=[1,0,0,0,1,0,0,0,1],!Rd(i,Rr,Cr,wr,_c))?!1:(xc.crossVectors(ns,is),i=[xc.x,xc.y,xc.z],Rd(i,Rr,Cr,wr,_c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ma=[new st,new st,new st,new st,new st,new st,new st,new st],wi=new st,gc=new Gs,Rr=new st,Cr=new st,wr=new st,ns=new st,is=new st,ws=new st,Go=new st,_c=new st,xc=new st,Ds=new st;function Rd(o,e,i,s,l){for(let c=0,d=o.length-3;c<=d;c+=3){Ds.fromArray(o,c);const p=l.x*Math.abs(Ds.x)+l.y*Math.abs(Ds.y)+l.z*Math.abs(Ds.z),m=e.dot(Ds),h=i.dot(Ds),x=s.dot(Ds);if(Math.max(-Math.max(m,h,x),Math.min(m,h,x))>p)return!1}return!0}const vn=new st,vc=new Pe;let J1=0;class Li extends Hs{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Xg,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)vc.fromBufferAttribute(this,i),vc.applyMatrix3(e),this.setXY(i,vc.x,vc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=zo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=zo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=zo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=zo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=zo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),c=Yn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xg&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class cx extends Li{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ux extends Li{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ya extends Li{constructor(e,i,s){super(new Float32Array(e),i,s)}}const $1=new Gs,Vo=new st,Cd=new st;class $o{constructor(e=new st,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):$1.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const i=Vo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Vo,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Cd)),this.expandByPoint(Vo.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let tM=0;const xi=new ln,wd=new Kn,Dr=new st,li=new Gs,ko=new Gs,Tn=new st;class ba extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L1(e)?ux:cx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new oe().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,i,s){return xi.makeTranslation(e,i,s),this.applyMatrix4(xi),this}scale(e,i,s){return xi.makeScale(e,i,s),this.applyMatrix4(xi),this}lookAt(e){return wd.lookAt(e),wd.updateMatrix(),this.applyMatrix4(wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ya(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];li.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(e){const s=this.boundingSphere.center;if(li.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const p=i[c];ko.setFromBufferAttribute(p),this.morphTargetsRelative?(Tn.addVectors(li.min,ko.min),li.expandByPoint(Tn),Tn.addVectors(li.max,ko.max),li.expandByPoint(Tn)):(li.expandByPoint(ko.min),li.expandByPoint(ko.max))}li.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)Tn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let c=0,d=i.length;c<d;c++){const p=i[c],m=this.morphTargetsRelative;for(let h=0,x=p.count;h<x;h++)Tn.fromBufferAttribute(p,h),m&&(Dr.fromBufferAttribute(e,h),Tn.add(Dr)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),p=[],m=[];for(let b=0;b<s.count;b++)p[b]=new st,m[b]=new st;const h=new st,x=new st,S=new st,g=new Pe,M=new Pe,A=new Pe,D=new st,y=new st;function v(b,F,Z){h.fromBufferAttribute(s,b),x.fromBufferAttribute(s,F),S.fromBufferAttribute(s,Z),g.fromBufferAttribute(c,b),M.fromBufferAttribute(c,F),A.fromBufferAttribute(c,Z),x.sub(h),S.sub(h),M.sub(g),A.sub(g);const G=1/(M.x*A.y-A.x*M.y);isFinite(G)&&(D.copy(x).multiplyScalar(A.y).addScaledVector(S,-M.y).multiplyScalar(G),y.copy(S).multiplyScalar(M.x).addScaledVector(x,-A.x).multiplyScalar(G),p[b].add(D),p[F].add(D),p[Z].add(D),m[b].add(y),m[F].add(y),m[Z].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let b=0,F=w.length;b<F;++b){const Z=w[b],G=Z.start,J=Z.count;for(let ft=G,pt=G+J;ft<pt;ft+=3)v(e.getX(ft+0),e.getX(ft+1),e.getX(ft+2))}const P=new st,L=new st,X=new st,O=new st;function I(b){X.fromBufferAttribute(l,b),O.copy(X);const F=p[b];P.copy(F),P.sub(X.multiplyScalar(X.dot(F))).normalize(),L.crossVectors(O,F);const G=L.dot(m[b])<0?-1:1;d.setXYZW(b,P.x,P.y,P.z,G)}for(let b=0,F=w.length;b<F;++b){const Z=w[b],G=Z.start,J=Z.count;for(let ft=G,pt=G+J;ft<pt;ft+=3)I(e.getX(ft+0)),I(e.getX(ft+1)),I(e.getX(ft+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Li(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let g=0,M=s.count;g<M;g++)s.setXYZ(g,0,0,0);const l=new st,c=new st,d=new st,p=new st,m=new st,h=new st,x=new st,S=new st;if(e)for(let g=0,M=e.count;g<M;g+=3){const A=e.getX(g+0),D=e.getX(g+1),y=e.getX(g+2);l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,D),d.fromBufferAttribute(i,y),x.subVectors(d,c),S.subVectors(l,c),x.cross(S),p.fromBufferAttribute(s,A),m.fromBufferAttribute(s,D),h.fromBufferAttribute(s,y),p.add(x),m.add(x),h.add(x),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(D,m.x,m.y,m.z),s.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,M=i.count;g<M;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),d.fromBufferAttribute(i,g+2),x.subVectors(d,c),S.subVectors(l,c),x.cross(S),s.setXYZ(g+0,x.x,x.y,x.z),s.setXYZ(g+1,x.x,x.y,x.z),s.setXYZ(g+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(p,m){const h=p.array,x=p.itemSize,S=p.normalized,g=new h.constructor(m.length*x);let M=0,A=0;for(let D=0,y=m.length;D<y;D++){p.isInterleavedBufferAttribute?M=m[D]*p.data.stride+p.offset:M=m[D]*x;for(let v=0;v<x;v++)g[A++]=h[M++]}return new Li(g,x,S)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ba,s=this.index.array,l=this.attributes;for(const p in l){const m=l[p],h=e(m,s);i.setAttribute(p,h)}const c=this.morphAttributes;for(const p in c){const m=[],h=c[p];for(let x=0,S=h.length;x<S;x++){const g=h[x],M=e(g,s);m.push(M)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let p=0,m=d.length;p<m;p++){const h=d[p];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const h in m)m[h]!==void 0&&(e[h]=m[h]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const h=s[m];e.data.attributes[m]=h.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const h=this.morphAttributes[m],x=[];for(let S=0,g=h.length;S<g;S++){const M=h[S];x.push(M.toJSON(e.data))}x.length>0&&(l[m]=x,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const h in l){const x=l[h];this.setAttribute(h,x.clone(i))}const c=e.morphAttributes;for(const h in c){const x=[],S=c[h];for(let g=0,M=S.length;g<M;g++)x.push(S[g].clone(i));this.morphAttributes[h]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let h=0,x=d.length;h<x;h++){const S=d[h];this.addGroup(S.start,S.count,S.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let eM=0;class tl extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eM++}),this.uuid=Jo(),this.name="",this.type="Material",this.blending=Pr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gd,this.blendDst=Vd,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){ie(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ie(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(s.blending=this.blending),this.side!==ls&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Gd&&(s.blendSrc=this.blendSrc),this.blendDst!==Vd&&(s.blendDst=this.blendDst),this.blendEquation!==Os&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const p in c){const m=c[p];delete m.metadata,d.push(m)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ga=new st,Dd=new st,Sc=new st,as=new st,Nd=new st,yc=new st,Ud=new st;class nM{constructor(e=new st,i=new st(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ga.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,i),ga.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Dd.copy(e).add(i).multiplyScalar(.5),Sc.copy(i).sub(e).normalize(),as.copy(this.origin).sub(Dd);const c=e.distanceTo(i)*.5,d=-this.direction.dot(Sc),p=as.dot(this.direction),m=-as.dot(Sc),h=as.lengthSq(),x=Math.abs(1-d*d);let S,g,M,A;if(x>0)if(S=d*m-p,g=d*p-m,A=c*x,S>=0)if(g>=-A)if(g<=A){const D=1/x;S*=D,g*=D,M=S*(S+d*g+2*p)+g*(d*S+g+2*m)+h}else g=c,S=Math.max(0,-(d*g+p)),M=-S*S+g*(g+2*m)+h;else g=-c,S=Math.max(0,-(d*g+p)),M=-S*S+g*(g+2*m)+h;else g<=-A?(S=Math.max(0,-(-d*c+p)),g=S>0?-c:Math.min(Math.max(-c,-m),c),M=-S*S+g*(g+2*m)+h):g<=A?(S=0,g=Math.min(Math.max(-c,-m),c),M=g*(g+2*m)+h):(S=Math.max(0,-(d*c+p)),g=S>0?c:Math.min(Math.max(-c,-m),c),M=-S*S+g*(g+2*m)+h);else g=d>0?-c:c,S=Math.max(0,-(d*g+p)),M=-S*S+g*(g+2*m)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,S),l&&l.copy(Dd).addScaledVector(Sc,g),M}intersectSphere(e,i){ga.subVectors(e.center,this.origin);const s=ga.dot(this.direction),l=ga.dot(ga)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),p=s-d,m=s+d;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,d,p,m;const h=1/this.direction.x,x=1/this.direction.y,S=1/this.direction.z,g=this.origin;return h>=0?(s=(e.min.x-g.x)*h,l=(e.max.x-g.x)*h):(s=(e.max.x-g.x)*h,l=(e.min.x-g.x)*h),x>=0?(c=(e.min.y-g.y)*x,d=(e.max.y-g.y)*x):(c=(e.max.y-g.y)*x,d=(e.min.y-g.y)*x),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),S>=0?(p=(e.min.z-g.z)*S,m=(e.max.z-g.z)*S):(p=(e.max.z-g.z)*S,m=(e.min.z-g.z)*S),s>m||p>l)||((p>s||s!==s)&&(s=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,i,s,l,c){Nd.subVectors(i,e),yc.subVectors(s,e),Ud.crossVectors(Nd,yc);let d=this.direction.dot(Ud),p;if(d>0){if(l)return null;p=1}else if(d<0)p=-1,d=-d;else return null;as.subVectors(this.origin,e);const m=p*this.direction.dot(yc.crossVectors(as,yc));if(m<0)return null;const h=p*this.direction.dot(Nd.cross(as));if(h<0||m+h>d)return null;const x=-p*as.dot(Ud);return x<0?null:this.at(x/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fx extends tl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=X_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const s_=new ln,Ns=new nM,Mc=new $o,r_=new st,Ec=new st,bc=new st,Tc=new st,Ld=new st,Ac=new st,o_=new st,Rc=new st;class Oi extends Kn{constructor(e=new ba,i=new fx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(c&&p){Ac.set(0,0,0);for(let m=0,h=c.length;m<h;m++){const x=p[m],S=c[m];x!==0&&(Ld.fromBufferAttribute(S,e),d?Ac.addScaledVector(Ld,x):Ac.addScaledVector(Ld.sub(i),x))}i.add(Ac)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Mc.copy(s.boundingSphere),Mc.applyMatrix4(c),Ns.copy(e.ray).recast(e.near),!(Mc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Mc,r_)===null||Ns.origin.distanceToSquared(r_)>(e.far-e.near)**2))&&(s_.copy(c).invert(),Ns.copy(e.ray).applyMatrix4(s_),!(s.boundingBox!==null&&Ns.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Ns)))}_computeIntersections(e,i,s){let l;const c=this.geometry,d=this.material,p=c.index,m=c.attributes.position,h=c.attributes.uv,x=c.attributes.uv1,S=c.attributes.normal,g=c.groups,M=c.drawRange;if(p!==null)if(Array.isArray(d))for(let A=0,D=g.length;A<D;A++){const y=g[A],v=d[y.materialIndex],w=Math.max(y.start,M.start),P=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let L=w,X=P;L<X;L+=3){const O=p.getX(L),I=p.getX(L+1),b=p.getX(L+2);l=Cc(this,v,e,s,h,x,S,O,I,b),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const A=Math.max(0,M.start),D=Math.min(p.count,M.start+M.count);for(let y=A,v=D;y<v;y+=3){const w=p.getX(y),P=p.getX(y+1),L=p.getX(y+2);l=Cc(this,d,e,s,h,x,S,w,P,L),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let A=0,D=g.length;A<D;A++){const y=g[A],v=d[y.materialIndex],w=Math.max(y.start,M.start),P=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let L=w,X=P;L<X;L+=3){const O=L,I=L+1,b=L+2;l=Cc(this,v,e,s,h,x,S,O,I,b),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const A=Math.max(0,M.start),D=Math.min(m.count,M.start+M.count);for(let y=A,v=D;y<v;y+=3){const w=y,P=y+1,L=y+2;l=Cc(this,d,e,s,h,x,S,w,P,L),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function iM(o,e,i,s,l,c,d,p){let m;if(e.side===Zn?m=s.intersectTriangle(d,c,l,!0,p):m=s.intersectTriangle(l,c,d,e.side===ls,p),m===null)return null;Rc.copy(p),Rc.applyMatrix4(o.matrixWorld);const h=i.ray.origin.distanceTo(Rc);return h<i.near||h>i.far?null:{distance:h,point:Rc.clone(),object:o}}function Cc(o,e,i,s,l,c,d,p,m,h){o.getVertexPosition(p,Ec),o.getVertexPosition(m,bc),o.getVertexPosition(h,Tc);const x=iM(o,e,i,s,Ec,bc,Tc,o_);if(x){const S=new st;Di.getBarycoord(o_,Ec,bc,Tc,S),l&&(x.uv=Di.getInterpolatedAttribute(l,p,m,h,S,new Pe)),c&&(x.uv1=Di.getInterpolatedAttribute(c,p,m,h,S,new Pe)),d&&(x.normal=Di.getInterpolatedAttribute(d,p,m,h,S,new st),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const g={a:p,b:m,c:h,normal:new st,materialIndex:0};Di.getNormal(Ec,bc,Tc,g.normal),x.face=g,x.barycoord=S}return x}class dx extends Gn{constructor(e=null,i=1,s=1,l,c,d,p,m,h=Un,x=Un,S,g){super(null,d,p,m,h,x,l,c,S,g),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class l_ extends Li{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Nr=new ln,c_=new ln,wc=[],u_=new Gs,aM=new ln,Xo=new Oi,Wo=new $o;class sM extends Oi{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new l_(new Float32Array(s*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,aM)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Gs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Nr),u_.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(u_)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new $o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Nr),Wo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Wo)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){return i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,d=e*c+1;for(let p=0;p<s.length;p++)s[p]=l[d+p]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(s),e.ray.intersectsSphere(Wo)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,Nr),c_.multiplyMatrices(s,Nr),Xo.matrixWorld=c_,Xo.raycast(e,wc);for(let d=0,p=wc.length;d<p;d++){const m=wc[d];m.instanceId=c,m.object=this,i.push(m)}wc.length=0}}setColorAt(e,i){return this.instanceColor===null&&(this.instanceColor=new l_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,i){return i.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new dx(new Float32Array(l*this.count),l,this.count,Bh,Ni));const c=this.morphTexture.source.data.data;let d=0;for(let h=0;h<s.length;h++)d+=s[h];const p=this.geometry.morphTargetsRelative?1:1-d,m=l*e;return c[m]=p,c.set(s,m+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Od=new st,rM=new st,oM=new oe;class Ls{constructor(e=new st(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Od.subVectors(s,i).cross(rM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Od),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/c;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||oM.getNormalMatrix(e),l=this.coplanarPoint(Od).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Us=new $o,lM=new Pe(.5,.5),Dc=new st;class hx{constructor(e=new Ls,i=new Ls,s=new Ls,l=new Ls,c=new Ls,d=new Ls){this.planes=[e,i,s,l,c,d]}set(e,i,s,l,c,d){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(s),p[3].copy(l),p[4].copy(c),p[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ki,s=!1){const l=this.planes,c=e.elements,d=c[0],p=c[1],m=c[2],h=c[3],x=c[4],S=c[5],g=c[6],M=c[7],A=c[8],D=c[9],y=c[10],v=c[11],w=c[12],P=c[13],L=c[14],X=c[15];if(l[0].setComponents(h-d,M-x,v-A,X-w).normalize(),l[1].setComponents(h+d,M+x,v+A,X+w).normalize(),l[2].setComponents(h+p,M+S,v+D,X+P).normalize(),l[3].setComponents(h-p,M-S,v-D,X-P).normalize(),s)l[4].setComponents(m,g,y,L).normalize(),l[5].setComponents(h-m,M-g,v-y,X-L).normalize();else if(l[4].setComponents(h-m,M-g,v-y,X-L).normalize(),i===ki)l[5].setComponents(h+m,M+g,v+y,X+L).normalize();else if(i===Wc)l[5].setComponents(m,g,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);const i=lM.distanceTo(e.center);return Us.radius=.7071067811865476+i,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Dc.x=l.normal.x>0?e.max.x:e.min.x,Dc.y=l.normal.y>0?e.max.y:e.min.y,Dc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class px extends Gn{constructor(e=[],i=Bs,s,l,c,d,p,m,h,x){super(e,i,s,l,c,d,p,m,h,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zr extends Gn{constructor(e,i,s=qi,l,c,d,p=Un,m=Un,h,x=Ea,S=1){if(x!==Ea&&x!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:i,depth:S};super(g,l,c,d,p,m,x,s,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class cM extends zr{constructor(e,i=qi,s=Bs,l,c,d=Un,p=Un,m,h=Ea){const x={width:e,height:e,depth:1},S=[x,x,x,x,x,x];super(e,e,i,s,l,c,d,p,m,h),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mx extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vr extends ba{constructor(e=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const p=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],h=[],x=[],S=[];let g=0,M=0;A("z","y","x",-1,-1,s,i,e,d,c,0),A("z","y","x",1,-1,s,i,-e,d,c,1),A("x","z","y",1,1,e,s,i,l,d,2),A("x","z","y",1,-1,e,s,-i,l,d,3),A("x","y","z",1,-1,e,i,s,l,c,4),A("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new ya(h,3)),this.setAttribute("normal",new ya(x,3)),this.setAttribute("uv",new ya(S,2));function A(D,y,v,w,P,L,X,O,I,b,F){const Z=L/I,G=X/b,J=L/2,ft=X/2,pt=O/2,j=I+1,N=b+1;let B=0,ot=0;const gt=new st;for(let Mt=0;Mt<N;Mt++){const U=Mt*G-ft;for(let Q=0;Q<j;Q++){const vt=Q*Z-J;gt[D]=vt*w,gt[y]=U*P,gt[v]=pt,h.push(gt.x,gt.y,gt.z),gt[D]=0,gt[y]=0,gt[v]=O>0?1:-1,x.push(gt.x,gt.y,gt.z),S.push(Q/I),S.push(1-Mt/b),B+=1}}for(let Mt=0;Mt<b;Mt++)for(let U=0;U<I;U++){const Q=g+U+j*Mt,vt=g+U+j*(Mt+1),At=g+(U+1)+j*(Mt+1),Nt=g+(U+1)+j*Mt;m.push(Q,vt,Nt),m.push(vt,At,Nt),ot+=6}p.addGroup(M,ot,F),M+=ot,g+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zc extends ba{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,d=i/2,p=Math.floor(s),m=Math.floor(l),h=p+1,x=m+1,S=e/p,g=i/m,M=[],A=[],D=[],y=[];for(let v=0;v<x;v++){const w=v*g-d;for(let P=0;P<h;P++){const L=P*S-c;A.push(L,-w,0),D.push(0,0,1),y.push(P/p),y.push(1-v/m)}}for(let v=0;v<m;v++)for(let w=0;w<p;w++){const P=w+h*v,L=w+h*(v+1),X=w+1+h*(v+1),O=w+1+h*v;M.push(P,L,O),M.push(L,X,O)}this.setIndex(M),this.setAttribute("position",new ya(A,3)),this.setAttribute("normal",new ya(D,3)),this.setAttribute("uv",new ya(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.width,e.height,e.widthSegments,e.heightSegments)}}function Hr(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(f_(l))l.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(f_(l[0])){const c=[];for(let d=0,p=l.length;d<p;d++)c[d]=l[d].clone();e[i][s]=c}else e[i][s]=l.slice();else e[i][s]=l}}return e}function Hn(o){const e={};for(let i=0;i<o.length;i++){const s=Hr(o[i]);for(const l in s)e[l]=s[l]}return e}function f_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function uM(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function gx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Te.workingColorSpace}const fM={clone:Hr,merge:Hn};var dM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends tl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dM,this.fragmentShader=hM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=uM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class pM extends ji{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mM extends tl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gM extends mM{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _M extends tl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xM extends tl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Nc=new st,Uc=new Gr,Hi=new st;class _x extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nc,Uc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Uc,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorld.decompose(Nc,Uc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Uc,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ss=new st,d_=new Pe,h_=new Pe;class Si extends _x{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Dh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dh*2*Math.atan(Math.tan(fd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,i){return this.getViewBounds(e,d_,h_),i.subVectors(h_,d_)}setViewOffset(e,i,s,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(fd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,h=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*s/h,l*=d.width/m,s*=d.height/h}const p=this.filmOffset;p!==0&&(c+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class xx extends _x{constructor(e=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=h*this.view.offsetX,d=c+h*this.view.width,p-=x*this.view.offsetY,m=p-x*this.view.height}this.projectionMatrix.makeOrthographic(c,d,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Ur=-90,Lr=1;class vM extends Kn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Si(Ur,Lr,e,i);l.layers=this.layers,this.add(l);const c=new Si(Ur,Lr,e,i);c.layers=this.layers,this.add(c);const d=new Si(Ur,Lr,e,i);d.layers=this.layers,this.add(d);const p=new Si(Ur,Lr,e,i);p.layers=this.layers,this.add(p);const m=new Si(Ur,Lr,e,i);m.layers=this.layers,this.add(m);const h=new Si(Ur,Lr,e,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,p,m]=i;for(const h of i)this.remove(h);if(e===ki)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Wc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of i)this.add(h),h.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,p,m,h,x]=this.children,S=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const D=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(s,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),s.texture.generateMipmaps=D,e.setRenderTarget(s,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(S,g,M),e.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class SM extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Zh=class Zh{constructor(e,i,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let s=0;s<4;s++)this.elements[s]=e[s+i];return this}set(e,i,s,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=s,c[3]=l,this}};Zh.prototype.isMatrix2=!0;let p_=Zh;function m_(o,e,i,s){const l=yM(s);switch(i){case ix:return o*e;case Bh:return o*e/l.components*l.byteLength;case zh:return o*e/l.components*l.byteLength;case zs:return o*e*2/l.components*l.byteLength;case Hh:return o*e*2/l.components*l.byteLength;case ax:return o*e*3/l.components*l.byteLength;case Ui:return o*e*4/l.components*l.byteLength;case Gh:return o*e*4/l.components*l.byteLength;case Fc:case Ic:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bc:case zc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $d:case eh:return Math.max(o,16)*Math.max(e,8)/4;case Jd:case th:return Math.max(o,8)*Math.max(e,8)/2;case nh:case ih:case sh:case rh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ah:case Gc:case oh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case dh:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case hh:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case ph:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case mh:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case xh:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case vh:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case yh:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Mh:case Eh:case bh:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Th:case Ah:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Vc:case Rh:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function yM(o){switch(o){case yi:case $_:return{byteLength:1,components:1};case Ko:case tx:case Ma:return{byteLength:2,components:1};case Fh:case Ih:return{byteLength:2,components:4};case qi:case Ph:case Ni:return{byteLength:4,components:1};case ex:case nx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oh}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oh);function vx(){let o=null,e=!1,i=null,s=null;function l(c,d){i(c,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function MM(o){const e=new WeakMap;function i(p,m){const h=p.array,x=p.usage,S=h.byteLength,g=o.createBuffer();o.bindBuffer(m,g),o.bufferData(m,h,x),p.onUploadCallback();let M;if(h instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)M=o.HALF_FLOAT;else if(h instanceof Uint16Array)p.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(h instanceof Int16Array)M=o.SHORT;else if(h instanceof Uint32Array)M=o.UNSIGNED_INT;else if(h instanceof Int32Array)M=o.INT;else if(h instanceof Int8Array)M=o.BYTE;else if(h instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:M,bytesPerElement:h.BYTES_PER_ELEMENT,version:p.version,size:S}}function s(p,m,h){const x=m.array,S=m.updateRanges;if(o.bindBuffer(h,p),S.length===0)o.bufferSubData(h,0,x);else{S.sort((M,A)=>M.start-A.start);let g=0;for(let M=1;M<S.length;M++){const A=S[g],D=S[M];D.start<=A.start+A.count+1?A.count=Math.max(A.count,D.start+D.count-A.start):(++g,S[g]=D)}S.length=g+1;for(let M=0,A=S.length;M<A;M++){const D=S[M];o.bufferSubData(h,D.start*x.BYTES_PER_ELEMENT,x,D.start,D.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(o.deleteBuffer(m.buffer),e.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const x=e.get(p);(!x||x.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const h=e.get(p);if(h===void 0)e.set(p,i(p,m));else if(h.version<p.version){if(h.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,p,m),h.version=p.version}}return{get:l,remove:c,update:d}}var EM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bM=`#ifdef USE_ALPHAHASH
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
#endif`,TM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wM=`#ifdef USE_AOMAP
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
#endif`,DM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NM=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,UM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,PM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FM=`#ifdef USE_IRIDESCENCE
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
#endif`,IM=`#ifdef USE_BUMPMAP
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
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,XM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qM=`#define PI 3.141592653589793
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
} // validated`,jM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,YM=`vec3 transformedNormal = objectNormal;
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
#endif`,ZM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$M="gl_FragColor = linearToOutputTexel( gl_FragColor );",tE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eE=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,nE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,iE=`#ifdef USE_ENVMAP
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
#endif`,aE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sE=`#ifdef USE_ENVMAP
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
#endif`,rE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uE=`#ifdef USE_GRADIENTMAP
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
}`,fE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pE=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,mE=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,gE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_E=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,yE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ME=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,EE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,bE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TE=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,AE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LE=`#if defined( USE_POINTS_UV )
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
#endif`,OE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zE=`#ifdef USE_MORPHTARGETS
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
#endif`,HE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,VE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qE=`#ifdef USE_NORMALMAP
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
#endif`,jE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$E=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ib=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ab=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,lb=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,cb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ub=`#ifdef USE_SKINNING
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
#endif`,fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,db=`#ifdef USE_SKINNING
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
#endif`,hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_b=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bb=`uniform sampler2D t2D;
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ab=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`#include <common>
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
}`,Db=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nb=`#define DISTANCE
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
}`,Ub=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`uniform float scale;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Ib=`#include <common>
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
}`,Bb=`uniform vec3 diffuse;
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
}`,zb=`#define LAMBERT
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
}`,Hb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Gb=`#define MATCAP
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
}`,Vb=`#define MATCAP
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
}`,kb=`#define NORMAL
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
}`,Xb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wb=`#define PHONG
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
}`,qb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,jb=`#define STANDARD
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
}`,Yb=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Zb=`#define TOON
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
}`,Kb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Qb=`uniform float size;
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
}`,Jb=`uniform vec3 diffuse;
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
}`,$b=`#include <common>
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
}`,tT=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,eT=`uniform float rotation;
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
}`,nT=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:EM,alphahash_pars_fragment:bM,alphamap_fragment:TM,alphamap_pars_fragment:AM,alphatest_fragment:RM,alphatest_pars_fragment:CM,aomap_fragment:wM,aomap_pars_fragment:DM,batching_pars_vertex:NM,batching_vertex:UM,begin_vertex:LM,beginnormal_vertex:OM,bsdfs:PM,iridescence_fragment:FM,bumpmap_pars_fragment:IM,clipping_planes_fragment:BM,clipping_planes_pars_fragment:zM,clipping_planes_pars_vertex:HM,clipping_planes_vertex:GM,color_fragment:VM,color_pars_fragment:kM,color_pars_vertex:XM,color_vertex:WM,common:qM,cube_uv_reflection_fragment:jM,defaultnormal_vertex:YM,displacementmap_pars_vertex:ZM,displacementmap_vertex:KM,emissivemap_fragment:QM,emissivemap_pars_fragment:JM,colorspace_fragment:$M,colorspace_pars_fragment:tE,envmap_fragment:eE,envmap_common_pars_fragment:nE,envmap_pars_fragment:iE,envmap_pars_vertex:aE,envmap_physical_pars_fragment:mE,envmap_vertex:sE,fog_vertex:rE,fog_pars_vertex:oE,fog_fragment:lE,fog_pars_fragment:cE,gradientmap_pars_fragment:uE,lightmap_pars_fragment:fE,lights_lambert_fragment:dE,lights_lambert_pars_fragment:hE,lights_pars_begin:pE,lights_toon_fragment:gE,lights_toon_pars_fragment:_E,lights_phong_fragment:xE,lights_phong_pars_fragment:vE,lights_physical_fragment:SE,lights_physical_pars_fragment:yE,lights_fragment_begin:ME,lights_fragment_maps:EE,lights_fragment_end:bE,lightprobes_pars_fragment:TE,logdepthbuf_fragment:AE,logdepthbuf_pars_fragment:RE,logdepthbuf_pars_vertex:CE,logdepthbuf_vertex:wE,map_fragment:DE,map_pars_fragment:NE,map_particle_fragment:UE,map_particle_pars_fragment:LE,metalnessmap_fragment:OE,metalnessmap_pars_fragment:PE,morphinstance_vertex:FE,morphcolor_vertex:IE,morphnormal_vertex:BE,morphtarget_pars_vertex:zE,morphtarget_vertex:HE,normal_fragment_begin:GE,normal_fragment_maps:VE,normal_pars_fragment:kE,normal_pars_vertex:XE,normal_vertex:WE,normalmap_pars_fragment:qE,clearcoat_normal_fragment_begin:jE,clearcoat_normal_fragment_maps:YE,clearcoat_pars_fragment:ZE,iridescence_pars_fragment:KE,opaque_fragment:QE,packing:JE,premultiplied_alpha_fragment:$E,project_vertex:tb,dithering_fragment:eb,dithering_pars_fragment:nb,roughnessmap_fragment:ib,roughnessmap_pars_fragment:ab,shadowmap_pars_fragment:sb,shadowmap_pars_vertex:rb,shadowmap_vertex:ob,shadowmask_pars_fragment:lb,skinbase_vertex:cb,skinning_pars_vertex:ub,skinning_vertex:fb,skinnormal_vertex:db,specularmap_fragment:hb,specularmap_pars_fragment:pb,tonemapping_fragment:mb,tonemapping_pars_fragment:gb,transmission_fragment:_b,transmission_pars_fragment:xb,uv_pars_fragment:vb,uv_pars_vertex:Sb,uv_vertex:yb,worldpos_vertex:Mb,background_vert:Eb,background_frag:bb,backgroundCube_vert:Tb,backgroundCube_frag:Ab,cube_vert:Rb,cube_frag:Cb,depth_vert:wb,depth_frag:Db,distance_vert:Nb,distance_frag:Ub,equirect_vert:Lb,equirect_frag:Ob,linedashed_vert:Pb,linedashed_frag:Fb,meshbasic_vert:Ib,meshbasic_frag:Bb,meshlambert_vert:zb,meshlambert_frag:Hb,meshmatcap_vert:Gb,meshmatcap_frag:Vb,meshnormal_vert:kb,meshnormal_frag:Xb,meshphong_vert:Wb,meshphong_frag:qb,meshphysical_vert:jb,meshphysical_frag:Yb,meshtoon_vert:Zb,meshtoon_frag:Kb,points_vert:Qb,points_frag:Jb,shadow_vert:$b,shadow_frag:tT,sprite_vert:eT,sprite_frag:nT},Ht={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new st},probesMax:{value:new st},probesResolution:{value:new st}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Vi={basic:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Hn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Hn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Re(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Hn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Hn([Ht.points,Ht.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Hn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Hn([Ht.common,Ht.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Hn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Hn([Ht.sprite,Ht.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Hn([Ht.common,Ht.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Hn([Ht.lights,Ht.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Vi.physical={uniforms:Hn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const Lc={r:0,b:0,g:0},iT=new ln,Sx=new oe;Sx.set(-1,0,0,0,1,0,0,0,1);function aT(o,e,i,s,l,c){const d=new Re(0);let p=l===!0?0:1,m,h,x=null,S=0,g=null;function M(w){let P=w.isScene===!0?w.background:null;if(P&&P.isTexture){const L=w.backgroundBlurriness>0;P=e.get(P,L)}return P}function A(w){let P=!1;const L=M(w);L===null?y(d,p):L&&L.isColor&&(y(L,1),P=!0);const X=o.xr.getEnvironmentBlendMode();X==="additive"?i.buffers.color.setClear(0,0,0,1,c):X==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function D(w,P){const L=M(P);L&&(L.isCubeTexture||L.mapping===Yc)?(h===void 0&&(h=new Oi(new Vr(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:Hr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(X,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=L,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iT.makeRotationFromEuler(P.backgroundRotation)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Sx),h.material.toneMapped=Te.getTransfer(L.colorSpace)!==Ve,(x!==L||S!==L.version||g!==o.toneMapping)&&(h.material.needsUpdate=!0,x=L,S=L.version,g=o.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new Oi(new Zc(2,2),new ji({name:"BackgroundMaterial",uniforms:Hr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=Te.getTransfer(L.colorSpace)!==Ve,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(x!==L||S!==L.version||g!==o.toneMapping)&&(m.material.needsUpdate=!0,x=L,S=L.version,g=o.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function y(w,P){w.getRGB(Lc,gx(o)),i.buffers.color.setClear(Lc.r,Lc.g,Lc.b,P,c)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(w,P=1){d.set(w),p=P,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(w){p=w,y(d,p)},render:A,addToRenderList:D,dispose:v}}function sT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=g(null);let c=l,d=!1;function p(G,J,ft,pt,j){let N=!1;const B=S(G,pt,ft,J);c!==B&&(c=B,h(c.object)),N=M(G,pt,ft,j),N&&A(G,pt,ft,j),j!==null&&e.update(j,o.ELEMENT_ARRAY_BUFFER),(N||d)&&(d=!1,L(G,J,ft,pt),j!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function m(){return o.createVertexArray()}function h(G){return o.bindVertexArray(G)}function x(G){return o.deleteVertexArray(G)}function S(G,J,ft,pt){const j=pt.wireframe===!0;let N=s[J.id];N===void 0&&(N={},s[J.id]=N);const B=G.isInstancedMesh===!0?G.id:0;let ot=N[B];ot===void 0&&(ot={},N[B]=ot);let gt=ot[ft.id];gt===void 0&&(gt={},ot[ft.id]=gt);let Mt=gt[j];return Mt===void 0&&(Mt=g(m()),gt[j]=Mt),Mt}function g(G){const J=[],ft=[],pt=[];for(let j=0;j<i;j++)J[j]=0,ft[j]=0,pt[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ft,attributeDivisors:pt,object:G,attributes:{},index:null}}function M(G,J,ft,pt){const j=c.attributes,N=J.attributes;let B=0;const ot=ft.getAttributes();for(const gt in ot)if(ot[gt].location>=0){const U=j[gt];let Q=N[gt];if(Q===void 0&&(gt==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),gt==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),U===void 0||U.attribute!==Q||Q&&U.data!==Q.data)return!0;B++}return c.attributesNum!==B||c.index!==pt}function A(G,J,ft,pt){const j={},N=J.attributes;let B=0;const ot=ft.getAttributes();for(const gt in ot)if(ot[gt].location>=0){let U=N[gt];U===void 0&&(gt==="instanceMatrix"&&G.instanceMatrix&&(U=G.instanceMatrix),gt==="instanceColor"&&G.instanceColor&&(U=G.instanceColor));const Q={};Q.attribute=U,U&&U.data&&(Q.data=U.data),j[gt]=Q,B++}c.attributes=j,c.attributesNum=B,c.index=pt}function D(){const G=c.newAttributes;for(let J=0,ft=G.length;J<ft;J++)G[J]=0}function y(G){v(G,0)}function v(G,J){const ft=c.newAttributes,pt=c.enabledAttributes,j=c.attributeDivisors;ft[G]=1,pt[G]===0&&(o.enableVertexAttribArray(G),pt[G]=1),j[G]!==J&&(o.vertexAttribDivisor(G,J),j[G]=J)}function w(){const G=c.newAttributes,J=c.enabledAttributes;for(let ft=0,pt=J.length;ft<pt;ft++)J[ft]!==G[ft]&&(o.disableVertexAttribArray(ft),J[ft]=0)}function P(G,J,ft,pt,j,N,B){B===!0?o.vertexAttribIPointer(G,J,ft,j,N):o.vertexAttribPointer(G,J,ft,pt,j,N)}function L(G,J,ft,pt){D();const j=pt.attributes,N=ft.getAttributes(),B=J.defaultAttributeValues;for(const ot in N){const gt=N[ot];if(gt.location>=0){let Mt=j[ot];if(Mt===void 0&&(ot==="instanceMatrix"&&G.instanceMatrix&&(Mt=G.instanceMatrix),ot==="instanceColor"&&G.instanceColor&&(Mt=G.instanceColor)),Mt!==void 0){const U=Mt.normalized,Q=Mt.itemSize,vt=e.get(Mt);if(vt===void 0)continue;const At=vt.buffer,Nt=vt.type,rt=vt.bytesPerElement,St=Nt===o.INT||Nt===o.UNSIGNED_INT||Mt.gpuType===Ph;if(Mt.isInterleavedBufferAttribute){const bt=Mt.data,Gt=bt.stride,ee=Mt.offset;if(bt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<gt.locationSize;Jt++)v(gt.location+Jt,bt.meshPerAttribute);G.isInstancedMesh!==!0&&pt._maxInstanceCount===void 0&&(pt._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Jt=0;Jt<gt.locationSize;Jt++)y(gt.location+Jt);o.bindBuffer(o.ARRAY_BUFFER,At);for(let Jt=0;Jt<gt.locationSize;Jt++)P(gt.location+Jt,Q/gt.locationSize,Nt,U,Gt*rt,(ee+Q/gt.locationSize*Jt)*rt,St)}else{if(Mt.isInstancedBufferAttribute){for(let bt=0;bt<gt.locationSize;bt++)v(gt.location+bt,Mt.meshPerAttribute);G.isInstancedMesh!==!0&&pt._maxInstanceCount===void 0&&(pt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let bt=0;bt<gt.locationSize;bt++)y(gt.location+bt);o.bindBuffer(o.ARRAY_BUFFER,At);for(let bt=0;bt<gt.locationSize;bt++)P(gt.location+bt,Q/gt.locationSize,Nt,U,Q*rt,Q/gt.locationSize*bt*rt,St)}}else if(B!==void 0){const U=B[ot];if(U!==void 0)switch(U.length){case 2:o.vertexAttrib2fv(gt.location,U);break;case 3:o.vertexAttrib3fv(gt.location,U);break;case 4:o.vertexAttrib4fv(gt.location,U);break;default:o.vertexAttrib1fv(gt.location,U)}}}}w()}function X(){F();for(const G in s){const J=s[G];for(const ft in J){const pt=J[ft];for(const j in pt){const N=pt[j];for(const B in N)x(N[B].object),delete N[B];delete pt[j]}}delete s[G]}}function O(G){if(s[G.id]===void 0)return;const J=s[G.id];for(const ft in J){const pt=J[ft];for(const j in pt){const N=pt[j];for(const B in N)x(N[B].object),delete N[B];delete pt[j]}}delete s[G.id]}function I(G){for(const J in s){const ft=s[J];for(const pt in ft){const j=ft[pt];if(j[G.id]===void 0)continue;const N=j[G.id];for(const B in N)x(N[B].object),delete N[B];delete j[G.id]}}}function b(G){for(const J in s){const ft=s[J],pt=G.isInstancedMesh===!0?G.id:0,j=ft[pt];if(j!==void 0){for(const N in j){const B=j[N];for(const ot in B)x(B[ot].object),delete B[ot];delete j[N]}delete ft[pt],Object.keys(ft).length===0&&delete s[J]}}}function F(){Z(),d=!0,c!==l&&(c=l,h(c.object))}function Z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:F,resetDefaultState:Z,dispose:X,releaseStatesOfGeometry:O,releaseStatesOfObject:b,releaseStatesOfProgram:I,initAttributes:D,enableAttribute:y,disableUnusedAttributes:w}}function rT(o,e,i){let s;function l(m){s=m}function c(m,h){o.drawArrays(s,m,h),i.update(h,s,1)}function d(m,h,x){x!==0&&(o.drawArraysInstanced(s,m,h,x),i.update(h,s,x))}function p(m,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,h,0,x);let g=0;for(let M=0;M<x;M++)g+=h[M];i.update(g,s,1)}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=p}function oT(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(I){return!(I!==Ui&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(I){const b=I===Ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==yi&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ni&&!b)}function m(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const x=m(h);x!==h&&(ie("WebGLRenderer:",h,"not supported, using",x,"instead."),h=x);const S=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),w=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),X=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:p,precision:h,logarithmicDepthBuffer:S,reversedDepthBuffer:g,maxTextures:M,maxVertexTextures:A,maxTextureSize:D,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:L,maxSamples:X,samples:O}}function lT(o){const e=this;let i=null,s=0,l=!1,c=!1;const d=new Ls,p=new oe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,g){const M=S.length!==0||g||s!==0||l;return l=g,s=S.length,M},this.beginShadows=function(){c=!0,x(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,g){i=x(S,g,0)},this.setState=function(S,g,M){const A=S.clippingPlanes,D=S.clipIntersection,y=S.clipShadows,v=o.get(S);if(!l||A===null||A.length===0||c&&!y)c?x(null):h();else{const w=c?0:s,P=w*4;let L=v.clippingState||null;m.value=L,L=x(A,g,P,M);for(let X=0;X!==P;++X)L[X]=i[X];v.clippingState=L,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=w}};function h(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(S,g,M,A){const D=S!==null?S.length:0;let y=null;if(D!==0){if(y=m.value,A!==!0||y===null){const v=M+D*4,w=g.matrixWorldInverse;p.getNormalMatrix(w),(y===null||y.length<v)&&(y=new Float32Array(v));for(let P=0,L=M;P!==D;++P,L+=4)d.copy(S[P]).applyMatrix4(w,p),d.normal.toArray(y,L),y[L+3]=d.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,y}}const os=4,g_=[.125,.215,.35,.446,.526,.582],Ps=20,cT=256,qo=new xx,__=new Re;let Pd=null,Fd=0,Id=0,Bd=!1;const uT=new st;class x_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,l=100,c={}){const{size:d=256,position:p=uT}=c;Pd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Pd,Fd,Id),this._renderer.xr.enabled=Bd,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Bs||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Ma,format:Ui,colorSpace:kc,depthBuffer:!1},l=v_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=v_(e,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=fT(c)),this._blurMaterial=hT(c,e,i),this._ggxMaterial=dT(c,e,i)}return l}_compileMaterial(e){const i=new Oi(new ba,e);this._renderer.compile(i,qo)}_sceneToCubeUV(e,i,s,l,c){const m=new Si(90,1,i,s),h=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],S=this._renderer,g=S.autoClear,M=S.toneMapping;S.getClearColor(__),S.toneMapping=Xi,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(l),S.clearDepth(),S.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oi(new Vr,new fx({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const D=this._backgroundBox,y=D.material;let v=!1;const w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,v=!0):(y.color.copy(__),v=!0);for(let P=0;P<6;P++){const L=P%3;L===0?(m.up.set(0,h[P],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+x[P],c.y,c.z)):L===1?(m.up.set(0,0,h[P]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+x[P],c.z)):(m.up.set(0,h[P],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+x[P]));const X=this._cubeSize;Or(l,L*X,P>2?X:0,X,X),S.setRenderTarget(l),v&&S.render(D,m),S.render(e,m)}S.toneMapping=M,S.autoClear=g,e.background=w}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Bs||e.mapping===Br;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=y_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=c;const p=c.uniforms;p.envMap.value=e;const m=this._cubeSize;Or(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,qo)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=s}_applyGGXFilter(e,i,s){const l=this._renderer,c=this._pingPongRenderTarget,d=this._ggxMaterial,p=this._lodMeshes[s];p.material=d;const m=d.uniforms,h=s/(this._lodMeshes.length-1),x=i/(this._lodMeshes.length-1),S=Math.sqrt(h*h-x*x),g=0+h*1.25,M=S*g,{_lodMax:A}=this,D=this._sizeLods[s],y=3*D*(s>A-os?s-A+os:0),v=4*(this._cubeSize-D);m.envMap.value=e.texture,m.roughness.value=M,m.mipInt.value=A-i,Or(c,y,v,3*D,2*D),l.setRenderTarget(c),l.render(p,qo),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=A-s,Or(e,y,v,3*D,2*D),l.setRenderTarget(e),l.render(p,qo)}_blur(e,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,d,p){const m=this._renderer,h=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&Ae("blur direction must be either latitudinal or longitudinal!");const x=3,S=this._lodMeshes[l];S.material=h;const g=h.uniforms,M=this._sizeLods[s]-1,A=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Ps-1),D=c/A,y=isFinite(c)?1+Math.floor(x*D):Ps;y>Ps&&ie(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ps}`);const v=[];let w=0;for(let I=0;I<Ps;++I){const b=I/D,F=Math.exp(-b*b/2);v.push(F),I===0?w+=F:I<y&&(w+=2*F)}for(let I=0;I<v.length;I++)v[I]=v[I]/w;g.envMap.value=e.texture,g.samples.value=y,g.weights.value=v,g.latitudinal.value=d==="latitudinal",p&&(g.poleAxis.value=p);const{_lodMax:P}=this;g.dTheta.value=A,g.mipInt.value=P-s;const L=this._sizeLods[l],X=3*L*(l>P-os?l-P+os:0),O=4*(this._cubeSize-L);Or(i,X,O,3*L,2*L),m.setRenderTarget(i),m.render(S,qo)}}function fT(o){const e=[],i=[],s=[];let l=o;const c=o-os+1+g_.length;for(let d=0;d<c;d++){const p=Math.pow(2,l);e.push(p);let m=1/p;d>o-os?m=g_[d-o+os-1]:d===0&&(m=0),i.push(m);const h=1/(p-2),x=-h,S=1+h,g=[x,x,S,x,S,S,x,x,S,S,x,S],M=6,A=6,D=3,y=2,v=1,w=new Float32Array(D*A*M),P=new Float32Array(y*A*M),L=new Float32Array(v*A*M);for(let O=0;O<M;O++){const I=O%3*2/3-1,b=O>2?0:-1,F=[I,b,0,I+2/3,b,0,I+2/3,b+1,0,I,b,0,I+2/3,b+1,0,I,b+1,0];w.set(F,D*A*O),P.set(g,y*A*O);const Z=[O,O,O,O,O,O];L.set(Z,v*A*O)}const X=new ba;X.setAttribute("position",new Li(w,D)),X.setAttribute("uv",new Li(P,y)),X.setAttribute("faceIndex",new Li(L,v)),s.push(new Oi(X,null)),l>os&&l--}return{lodMeshes:s,sizeLods:e,sigmas:i}}function v_(o,e,i){const s=new Wi(o,e,i);return s.texture.mapping=Yc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Or(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function dT(o,e,i){return new ji({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Kc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:va,depthTest:!1,depthWrite:!1})}function hT(o,e,i){const s=new Float32Array(Ps),l=new st(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:va,depthTest:!1,depthWrite:!1})}function S_(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:va,depthTest:!1,depthWrite:!1})}function y_(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:va,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}class yx extends Wi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new px(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Vr(5,5,5),c=new ji({name:"CubemapFromEquirect",uniforms:Hr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Zn,blending:va});c.uniforms.tEquirect.value=i;const d=new Oi(l,c),p=i.minFilter;return i.minFilter===Fs&&(i.minFilter=Bn),new vM(1,10,this).update(e,d),i.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(c)}}function pT(o){let e=new WeakMap,i=new WeakMap,s=null;function l(g,M=!1){return g==null?null:M?d(g):c(g)}function c(g){if(g&&g.isTexture){const M=g.mapping;if(M===ld||M===cd)if(e.has(g)){const A=e.get(g).texture;return p(A,g.mapping)}else{const A=g.image;if(A&&A.height>0){const D=new yx(A.height);return D.fromEquirectangularTexture(o,g),e.set(g,D),g.addEventListener("dispose",h),p(D.texture,g.mapping)}else return null}}return g}function d(g){if(g&&g.isTexture){const M=g.mapping,A=M===ld||M===cd,D=M===Bs||M===Br;if(A||D){let y=i.get(g);const v=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return s===null&&(s=new x_(o)),y=A?s.fromEquirectangular(g,y):s.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),y.texture;if(y!==void 0)return y.texture;{const w=g.image;return A&&w&&w.height>0||D&&w&&m(w)?(s===null&&(s=new x_(o)),y=A?s.fromEquirectangular(g):s.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),g.addEventListener("dispose",x),y.texture):null}}}return g}function p(g,M){return M===ld?g.mapping=Bs:M===cd&&(g.mapping=Br),g}function m(g){let M=0;const A=6;for(let D=0;D<A;D++)g[D]!==void 0&&M++;return M===A}function h(g){const M=g.target;M.removeEventListener("dispose",h);const A=e.get(M);A!==void 0&&(e.delete(M),A.dispose())}function x(g){const M=g.target;M.removeEventListener("dispose",x);const A=i.get(M);A!==void 0&&(i.delete(M),A.dispose())}function S(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:S}}function mT(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&wh("WebGLRenderer: "+s+" extension not supported."),l}}}function gT(o,e,i,s){const l={},c=new WeakMap;function d(S){const g=S.target;g.index!==null&&e.remove(g.index);for(const A in g.attributes)e.remove(g.attributes[A]);g.removeEventListener("dispose",d),delete l[g.id];const M=c.get(g);M&&(e.remove(M),c.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function p(S,g){return l[g.id]===!0||(g.addEventListener("dispose",d),l[g.id]=!0,i.memory.geometries++),g}function m(S){const g=S.attributes;for(const M in g)e.update(g[M],o.ARRAY_BUFFER)}function h(S){const g=[],M=S.index,A=S.attributes.position;let D=0;if(A===void 0)return;if(M!==null){const w=M.array;D=M.version;for(let P=0,L=w.length;P<L;P+=3){const X=w[P+0],O=w[P+1],I=w[P+2];g.push(X,O,O,I,I,X)}}else{const w=A.array;D=A.version;for(let P=0,L=w.length/3-1;P<L;P+=3){const X=P+0,O=P+1,I=P+2;g.push(X,O,O,I,I,X)}}const y=new(A.count>=65535?ux:cx)(g,1);y.version=D;const v=c.get(S);v&&e.remove(v),c.set(S,y)}function x(S){const g=c.get(S);if(g){const M=S.index;M!==null&&g.version<M.version&&h(S)}else h(S);return c.get(S)}return{get:p,update:m,getWireframeAttribute:x}}function _T(o,e,i){let s;function l(S){s=S}let c,d;function p(S){c=S.type,d=S.bytesPerElement}function m(S,g){o.drawElements(s,g,c,S*d),i.update(g,s,1)}function h(S,g,M){M!==0&&(o.drawElementsInstanced(s,g,c,S*d,M),i.update(g,s,M))}function x(S,g,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,c,S,0,M);let D=0;for(let y=0;y<M;y++)D+=g[y];i.update(D,s,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=h,this.renderMultiDraw=x}function xT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,p){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=p*(c/3);break;case o.LINES:i.lines+=p*(c/2);break;case o.LINE_STRIP:i.lines+=p*(c-1);break;case o.LINE_LOOP:i.lines+=p*c;break;case o.POINTS:i.points+=p*c;break;default:Ae("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function vT(o,e,i){const s=new WeakMap,l=new hn;function c(d,p,m){const h=d.morphTargetInfluences,x=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,S=x!==void 0?x.length:0;let g=s.get(p);if(g===void 0||g.count!==S){let Z=function(){b.dispose(),s.delete(p),p.removeEventListener("dispose",Z)};var M=Z;g!==void 0&&g.texture.dispose();const A=p.morphAttributes.position!==void 0,D=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,v=p.morphAttributes.position||[],w=p.morphAttributes.normal||[],P=p.morphAttributes.color||[];let L=0;A===!0&&(L=1),D===!0&&(L=2),y===!0&&(L=3);let X=p.attributes.position.count*L,O=1;X>e.maxTextureSize&&(O=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const I=new Float32Array(X*O*4*S),b=new rx(I,X,O,S);b.type=Ni,b.needsUpdate=!0;const F=L*4;for(let G=0;G<S;G++){const J=v[G],ft=w[G],pt=P[G],j=X*O*4*G;for(let N=0;N<J.count;N++){const B=N*F;A===!0&&(l.fromBufferAttribute(J,N),I[j+B+0]=l.x,I[j+B+1]=l.y,I[j+B+2]=l.z,I[j+B+3]=0),D===!0&&(l.fromBufferAttribute(ft,N),I[j+B+4]=l.x,I[j+B+5]=l.y,I[j+B+6]=l.z,I[j+B+7]=0),y===!0&&(l.fromBufferAttribute(pt,N),I[j+B+8]=l.x,I[j+B+9]=l.y,I[j+B+10]=l.z,I[j+B+11]=pt.itemSize===4?l.w:1)}}g={count:S,texture:b,size:new Pe(X,O)},s.set(p,g),p.addEventListener("dispose",Z)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let A=0;for(let y=0;y<h.length;y++)A+=h[y];const D=p.morphTargetsRelative?1:1-A;m.getUniforms().setValue(o,"morphTargetBaseInfluence",D),m.getUniforms().setValue(o,"morphTargetInfluences",h)}m.getUniforms().setValue(o,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:c}}function ST(o,e,i,s,l){let c=new WeakMap;function d(h){const x=l.render.frame,S=h.geometry,g=e.get(h,S);if(c.get(g)!==x&&(e.update(g),c.set(g,x)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),c.get(h)!==x&&(i.update(h.instanceMatrix,o.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,o.ARRAY_BUFFER),c.set(h,x))),h.isSkinnedMesh){const M=h.skeleton;c.get(M)!==x&&(M.update(),c.set(M,x))}return g}function p(){c=new WeakMap}function m(h){const x=h.target;x.removeEventListener("dispose",m),s.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:d,dispose:p}}const yT={[W_]:"LINEAR_TONE_MAPPING",[q_]:"REINHARD_TONE_MAPPING",[j_]:"CINEON_TONE_MAPPING",[Y_]:"ACES_FILMIC_TONE_MAPPING",[K_]:"AGX_TONE_MAPPING",[Q_]:"NEUTRAL_TONE_MAPPING",[Z_]:"CUSTOM_TONE_MAPPING"};function MT(o,e,i,s,l){const c=new Wi(e,i,{type:o,depthBuffer:s,stencilBuffer:l,depthTexture:s?new zr(e,i):void 0}),d=new Wi(e,i,{type:Ma,depthBuffer:!1,stencilBuffer:!1}),p=new ba;p.setAttribute("position",new ya([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new ya([0,2,0,0,2,0],2));const m=new pM({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Oi(p,m),x=new xx(-1,1,1,-1,0,1);let S=null,g=null,M=!1,A,D=null,y=[],v=!1;this.setSize=function(w,P){c.setSize(w,P),d.setSize(w,P);for(let L=0;L<y.length;L++){const X=y[L];X.setSize&&X.setSize(w,P)}},this.setEffects=function(w){y=w,v=y.length>0&&y[0].isRenderPass===!0;const P=c.width,L=c.height;for(let X=0;X<y.length;X++){const O=y[X];O.setSize&&O.setSize(P,L)}},this.begin=function(w,P){if(M||w.toneMapping===Xi&&y.length===0)return!1;if(D=P,P!==null){const L=P.width,X=P.height;(c.width!==L||c.height!==X)&&this.setSize(L,X)}return v===!1&&w.setRenderTarget(c),A=w.toneMapping,w.toneMapping=Xi,!0},this.hasRenderPass=function(){return v},this.end=function(w,P){w.toneMapping=A,M=!0;let L=c,X=d;for(let O=0;O<y.length;O++){const I=y[O];if(I.enabled!==!1&&(I.render(w,X,L,P),I.needsSwap!==!1)){const b=L;L=X,X=b}}if(S!==w.outputColorSpace||g!==w.toneMapping){S=w.outputColorSpace,g=w.toneMapping,m.defines={},Te.getTransfer(S)===Ve&&(m.defines.SRGB_TRANSFER="");const O=yT[g];O&&(m.defines[O]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(D),w.render(h,x),D=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),d.dispose(),p.dispose(),m.dispose()}}const Mx=new Gn,Nh=new zr(1,1),Ex=new rx,bx=new k1,Tx=new px,M_=[],E_=[],b_=new Float32Array(16),T_=new Float32Array(9),A_=new Float32Array(4);function kr(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=M_[l];if(c===void 0&&(c=new Float32Array(l),M_[l]=c),e!==0){s.toArray(c,0);for(let d=1,p=0;d!==e;++d)p+=i,o[d].toArray(c,p)}return c}function Mn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function En(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Qc(o,e){let i=E_[e];i===void 0&&(i=new Int32Array(e),E_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function ET(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function bT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2fv(this.addr,e),En(i,e)}}function TT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Mn(i,e))return;o.uniform3fv(this.addr,e),En(i,e)}}function AT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4fv(this.addr,e),En(i,e)}}function RT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;A_.set(s),o.uniformMatrix2fv(this.addr,!1,A_),En(i,s)}}function CT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;T_.set(s),o.uniformMatrix3fv(this.addr,!1,T_),En(i,s)}}function wT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;b_.set(s),o.uniformMatrix4fv(this.addr,!1,b_),En(i,s)}}function DT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function NT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2iv(this.addr,e),En(i,e)}}function UT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3iv(this.addr,e),En(i,e)}}function LT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4iv(this.addr,e),En(i,e)}}function OT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2uiv(this.addr,e),En(i,e)}}function FT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3uiv(this.addr,e),En(i,e)}}function IT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4uiv(this.addr,e),En(i,e)}}function BT(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Nh.compareFunction=i.isReversedDepthBuffer()?kh:Vh,c=Nh):c=Mx,i.setTexture2D(e||c,l)}function zT(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||bx,l)}function HT(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Tx,l)}function GT(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Ex,l)}function VT(o){switch(o){case 5126:return ET;case 35664:return bT;case 35665:return TT;case 35666:return AT;case 35674:return RT;case 35675:return CT;case 35676:return wT;case 5124:case 35670:return DT;case 35667:case 35671:return NT;case 35668:case 35672:return UT;case 35669:case 35673:return LT;case 5125:return OT;case 36294:return PT;case 36295:return FT;case 36296:return IT;case 35678:case 36198:case 36298:case 36306:case 35682:return BT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return HT;case 36289:case 36303:case 36311:case 36292:return GT}}function kT(o,e){o.uniform1fv(this.addr,e)}function XT(o,e){const i=kr(e,this.size,2);o.uniform2fv(this.addr,i)}function WT(o,e){const i=kr(e,this.size,3);o.uniform3fv(this.addr,i)}function qT(o,e){const i=kr(e,this.size,4);o.uniform4fv(this.addr,i)}function jT(o,e){const i=kr(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function YT(o,e){const i=kr(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function ZT(o,e){const i=kr(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function KT(o,e){o.uniform1iv(this.addr,e)}function QT(o,e){o.uniform2iv(this.addr,e)}function JT(o,e){o.uniform3iv(this.addr,e)}function $T(o,e){o.uniform4iv(this.addr,e)}function tA(o,e){o.uniform1uiv(this.addr,e)}function eA(o,e){o.uniform2uiv(this.addr,e)}function nA(o,e){o.uniform3uiv(this.addr,e)}function iA(o,e){o.uniform4uiv(this.addr,e)}function aA(o,e,i){const s=this.cache,l=e.length,c=Qc(i,l);Mn(s,c)||(o.uniform1iv(this.addr,c),En(s,c));let d;this.type===o.SAMPLER_2D_SHADOW?d=Nh:d=Mx;for(let p=0;p!==l;++p)i.setTexture2D(e[p]||d,c[p])}function sA(o,e,i){const s=this.cache,l=e.length,c=Qc(i,l);Mn(s,c)||(o.uniform1iv(this.addr,c),En(s,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||bx,c[d])}function rA(o,e,i){const s=this.cache,l=e.length,c=Qc(i,l);Mn(s,c)||(o.uniform1iv(this.addr,c),En(s,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||Tx,c[d])}function oA(o,e,i){const s=this.cache,l=e.length,c=Qc(i,l);Mn(s,c)||(o.uniform1iv(this.addr,c),En(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Ex,c[d])}function lA(o){switch(o){case 5126:return kT;case 35664:return XT;case 35665:return WT;case 35666:return qT;case 35674:return jT;case 35675:return YT;case 35676:return ZT;case 5124:case 35670:return KT;case 35667:case 35671:return QT;case 35668:case 35672:return JT;case 35669:case 35673:return $T;case 5125:return tA;case 36294:return eA;case 36295:return nA;case 36296:return iA;case 35678:case 36198:case 36298:case 36306:case 35682:return aA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return rA;case 36289:case 36303:case 36311:case 36292:return oA}}class cA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=VT(i.type)}}class uA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=lA(i.type)}}class fA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const p=l[c];p.setValue(e,i[p.id],s)}}}const zd=/(\w+)(\])?(\[|\.)?/g;function R_(o,e){o.seq.push(e),o.map[e.id]=e}function dA(o,e,i){const s=o.name,l=s.length;for(zd.lastIndex=0;;){const c=zd.exec(s),d=zd.lastIndex;let p=c[1];const m=c[2]==="]",h=c[3];if(m&&(p=p|0),h===void 0||h==="["&&d+2===l){R_(i,h===void 0?new cA(p,o,e):new uA(p,o,e));break}else{let S=i.map[p];S===void 0&&(S=new fA(p),R_(i,S)),i=S}}}class Hc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const p=e.getActiveUniform(i,d),m=e.getUniformLocation(i,p.name);dA(p,m,this)}const l=[],c=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):c.push(d);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,d=i.length;c!==d;++c){const p=i[c],m=s[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function C_(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const hA=37297;let pA=0;function mA(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const p=d+1;s.push(`${p===e?">":" "} ${p}: ${i[d]}`)}return s.join(`
`)}const w_=new oe;function gA(o){Te._getMatrix(w_,Te.workingColorSpace,o);const e=`mat3( ${w_.elements.map(i=>i.toFixed(4))} )`;switch(Te.getTransfer(o)){case Xc:return[e,"LinearTransferOETF"];case Ve:return[e,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function D_(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const p=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+mA(o.getShaderSource(e),p)}else return c}function _A(o,e){const i=gA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const xA={[W_]:"Linear",[q_]:"Reinhard",[j_]:"Cineon",[Y_]:"ACESFilmic",[K_]:"AgX",[Q_]:"Neutral",[Z_]:"Custom"};function vA(o,e){const i=xA[e];return i===void 0?(ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Oc=new st;function SA(){Te.getLuminanceCoefficients(Oc);const o=Oc.x.toFixed(4),e=Oc.y.toFixed(4),i=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function MA(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function EA(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),d=c.name;let p=1;c.type===o.FLOAT_MAT2&&(p=2),c.type===o.FLOAT_MAT3&&(p=3),c.type===o.FLOAT_MAT4&&(p=4),i[d]={type:c.type,location:o.getAttribLocation(e,d),locationSize:p}}return i}function Zo(o){return o!==""}function N_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function U_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(o){return o.replace(bA,AA)}const TA=new Map;function AA(o,e){let i=de[e];if(i===void 0){const s=TA.get(e);if(s!==void 0)i=de[s],ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Uh(i)}const RA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L_(o){return o.replace(RA,CA)}function CA(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function O_(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const wA={[Pc]:"SHADOWMAP_TYPE_PCF",[Yo]:"SHADOWMAP_TYPE_VSM"};function DA(o){return wA[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const NA={[Bs]:"ENVMAP_TYPE_CUBE",[Br]:"ENVMAP_TYPE_CUBE",[Yc]:"ENVMAP_TYPE_CUBE_UV"};function UA(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":NA[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const LA={[Br]:"ENVMAP_MODE_REFRACTION"};function OA(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":LA[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const PA={[X_]:"ENVMAP_BLENDING_MULTIPLY",[M1]:"ENVMAP_BLENDING_MIX",[E1]:"ENVMAP_BLENDING_ADD"};function FA(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":PA[o.combine]||"ENVMAP_BLENDING_NONE"}function IA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function BA(o,e,i,s){const l=o.getContext(),c=i.defines;let d=i.vertexShader,p=i.fragmentShader;const m=DA(i),h=UA(i),x=OA(i),S=FA(i),g=IA(i),M=yA(i),A=MA(c),D=l.createProgram();let y,v,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Zo).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Zo).join(`
`),v.length>0&&(v+=`
`)):(y=[O_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),v=[O_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+x:"",i.envMap?"#define "+S:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Xi?"#define TONE_MAPPING":"",i.toneMapping!==Xi?de.tonemapping_pars_fragment:"",i.toneMapping!==Xi?vA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,_A("linearToOutputTexel",i.outputColorSpace),SA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Zo).join(`
`)),d=Uh(d),d=N_(d,i),d=U_(d,i),p=Uh(p),p=N_(p,i),p=U_(p,i),d=L_(d),p=L_(p),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",i.glslVersion===Wg?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Wg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const P=w+y+d,L=w+v+p,X=C_(l,l.VERTEX_SHADER,P),O=C_(l,l.FRAGMENT_SHADER,L);l.attachShader(D,X),l.attachShader(D,O),i.index0AttributeName!==void 0?l.bindAttribLocation(D,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(D,0,"position"),l.linkProgram(D);function I(G){if(o.debug.checkShaderErrors){const J=l.getProgramInfoLog(D)||"",ft=l.getShaderInfoLog(X)||"",pt=l.getShaderInfoLog(O)||"",j=J.trim(),N=ft.trim(),B=pt.trim();let ot=!0,gt=!0;if(l.getProgramParameter(D,l.LINK_STATUS)===!1)if(ot=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,D,X,O);else{const Mt=D_(l,X,"vertex"),U=D_(l,O,"fragment");Ae("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(D,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+j+`
`+Mt+`
`+U)}else j!==""?ie("WebGLProgram: Program Info Log:",j):(N===""||B==="")&&(gt=!1);gt&&(G.diagnostics={runnable:ot,programLog:j,vertexShader:{log:N,prefix:y},fragmentShader:{log:B,prefix:v}})}l.deleteShader(X),l.deleteShader(O),b=new Hc(l,D),F=EA(l,D)}let b;this.getUniforms=function(){return b===void 0&&I(this),b};let F;this.getAttributes=function(){return F===void 0&&I(this),F};let Z=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=l.getProgramParameter(D,hA)),Z},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(D),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=pA++,this.cacheKey=e,this.usedTimes=1,this.program=D,this.vertexShader=X,this.fragmentShader=O,this}let zA=0;class HA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new GA(e),i.set(e,s)),s}}class GA{constructor(e){this.id=zA++,this.code=e,this.usedTimes=0}}function VA(o){return o===zs||o===Gc||o===Vc}function kA(o,e,i,s,l,c){const d=new ox,p=new HA,m=new Set,h=[],x=new Map,S=s.logarithmicDepthBuffer;let g=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(b){return m.add(b),b===0?"uv":`uv${b}`}function D(b,F,Z,G,J,ft){const pt=G.fog,j=J.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,ot=e.get(b.envMap||N,B),gt=ot&&ot.mapping===Yc?ot.image.height:null,Mt=M[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&ie("WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const U=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Q=U!==void 0?U.length:0;let vt=0;j.morphAttributes.position!==void 0&&(vt=1),j.morphAttributes.normal!==void 0&&(vt=2),j.morphAttributes.color!==void 0&&(vt=3);let At,Nt,rt,St;if(Mt){const ne=Vi[Mt];At=ne.vertexShader,Nt=ne.fragmentShader}else At=b.vertexShader,Nt=b.fragmentShader,p.update(b),rt=p.getVertexShaderID(b),St=p.getFragmentShaderID(b);const bt=o.getRenderTarget(),Gt=o.state.buffers.depth.getReversed(),ee=J.isInstancedMesh===!0,Jt=J.isBatchedMesh===!0,je=!!b.map,he=!!b.matcap,Se=!!ot,Fe=!!b.aoMap,ue=!!b.lightMap,cn=!!b.bumpMap,Ke=!!b.normalMap,An=!!b.displacementMap,W=!!b.emissiveMap,an=!!b.metalnessMap,pe=!!b.roughnessMap,ke=b.anisotropy>0,Ct=b.clearcoat>0,$e=b.dispersion>0,C=b.iridescence>0,E=b.sheen>0,K=b.transmission>0,_t=ke&&!!b.anisotropyMap,Et=Ct&&!!b.clearcoatMap,wt=Ct&&!!b.clearcoatNormalMap,Ot=Ct&&!!b.clearcoatRoughnessMap,ct=C&&!!b.iridescenceMap,ut=C&&!!b.iridescenceThicknessMap,Pt=E&&!!b.sheenColorMap,Ft=E&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,Dt=!!b.specularColorMap,ae=!!b.specularIntensityMap,se=K&&!!b.transmissionMap,ge=K&&!!b.thicknessMap,V=!!b.gradientMap,Tt=!!b.alphaMap,ht=b.alphaTest>0,zt=!!b.alphaHash,Lt=!!b.extensions;let yt=Xi;b.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(yt=o.toneMapping);const jt={shaderID:Mt,shaderType:b.type,shaderName:b.name,vertexShader:At,fragmentShader:Nt,defines:b.defines,customVertexShaderID:rt,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Jt,batchingColor:Jt&&J._colorsTexture!==null,instancing:ee,instancingColor:ee&&J.instanceColor!==null,instancingMorph:ee&&J.morphTexture!==null,outputColorSpace:bt===null?o.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:je,matcap:he,envMap:Se,envMapMode:Se&&ot.mapping,envMapCubeUVHeight:gt,aoMap:Fe,lightMap:ue,bumpMap:cn,normalMap:Ke,displacementMap:An,emissiveMap:W,normalMapObjectSpace:Ke&&b.normalMapType===A1,normalMapTangentSpace:Ke&&b.normalMapType===Ch,packedNormalMap:Ke&&b.normalMapType===Ch&&VA(b.normalMap.format),metalnessMap:an,roughnessMap:pe,anisotropy:ke,anisotropyMap:_t,clearcoat:Ct,clearcoatMap:Et,clearcoatNormalMap:wt,clearcoatRoughnessMap:Ot,dispersion:$e,iridescence:C,iridescenceMap:ct,iridescenceThicknessMap:ut,sheen:E,sheenColorMap:Pt,sheenRoughnessMap:Ft,specularMap:Ut,specularColorMap:Dt,specularIntensityMap:ae,transmission:K,transmissionMap:se,thicknessMap:ge,gradientMap:V,opaque:b.transparent===!1&&b.blending===Pr&&b.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ht,alphaHash:zt,combine:b.combine,mapUv:je&&A(b.map.channel),aoMapUv:Fe&&A(b.aoMap.channel),lightMapUv:ue&&A(b.lightMap.channel),bumpMapUv:cn&&A(b.bumpMap.channel),normalMapUv:Ke&&A(b.normalMap.channel),displacementMapUv:An&&A(b.displacementMap.channel),emissiveMapUv:W&&A(b.emissiveMap.channel),metalnessMapUv:an&&A(b.metalnessMap.channel),roughnessMapUv:pe&&A(b.roughnessMap.channel),anisotropyMapUv:_t&&A(b.anisotropyMap.channel),clearcoatMapUv:Et&&A(b.clearcoatMap.channel),clearcoatNormalMapUv:wt&&A(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&A(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&A(b.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&A(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&A(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&A(b.sheenRoughnessMap.channel),specularMapUv:Ut&&A(b.specularMap.channel),specularColorMapUv:Dt&&A(b.specularColorMap.channel),specularIntensityMapUv:ae&&A(b.specularIntensityMap.channel),transmissionMapUv:se&&A(b.transmissionMap.channel),thicknessMapUv:ge&&A(b.thicknessMap.channel),alphaMapUv:Tt&&A(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ke||ke),vertexNormals:!!j.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!j.attributes.uv&&(je||Tt),fog:!!pt,useFog:b.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||j.attributes.normal===void 0&&Ke===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:Gt,skinning:J.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:vt,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbes:F.numLightProbes,numLightProbeGrids:ft.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&Z.length>0,shadowMapType:o.shadowMap.type,toneMapping:yt,decodeVideoTexture:je&&b.map.isVideoTexture===!0&&Te.getTransfer(b.map.colorSpace)===Ve,decodeVideoTextureEmissive:W&&b.emissiveMap.isVideoTexture===!0&&Te.getTransfer(b.emissiveMap.colorSpace)===Ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_a,flipSided:b.side===Zn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Lt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&b.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return jt.vertexUv1s=m.has(1),jt.vertexUv2s=m.has(2),jt.vertexUv3s=m.has(3),m.clear(),jt}function y(b){const F=[];if(b.shaderID?F.push(b.shaderID):(F.push(b.customVertexShaderID),F.push(b.customFragmentShaderID)),b.defines!==void 0)for(const Z in b.defines)F.push(Z),F.push(b.defines[Z]);return b.isRawShaderMaterial===!1&&(v(F,b),w(F,b),F.push(o.outputColorSpace)),F.push(b.customProgramCacheKey),F.join()}function v(b,F){b.push(F.precision),b.push(F.outputColorSpace),b.push(F.envMapMode),b.push(F.envMapCubeUVHeight),b.push(F.mapUv),b.push(F.alphaMapUv),b.push(F.lightMapUv),b.push(F.aoMapUv),b.push(F.bumpMapUv),b.push(F.normalMapUv),b.push(F.displacementMapUv),b.push(F.emissiveMapUv),b.push(F.metalnessMapUv),b.push(F.roughnessMapUv),b.push(F.anisotropyMapUv),b.push(F.clearcoatMapUv),b.push(F.clearcoatNormalMapUv),b.push(F.clearcoatRoughnessMapUv),b.push(F.iridescenceMapUv),b.push(F.iridescenceThicknessMapUv),b.push(F.sheenColorMapUv),b.push(F.sheenRoughnessMapUv),b.push(F.specularMapUv),b.push(F.specularColorMapUv),b.push(F.specularIntensityMapUv),b.push(F.transmissionMapUv),b.push(F.thicknessMapUv),b.push(F.combine),b.push(F.fogExp2),b.push(F.sizeAttenuation),b.push(F.morphTargetsCount),b.push(F.morphAttributeCount),b.push(F.numDirLights),b.push(F.numPointLights),b.push(F.numSpotLights),b.push(F.numSpotLightMaps),b.push(F.numHemiLights),b.push(F.numRectAreaLights),b.push(F.numDirLightShadows),b.push(F.numPointLightShadows),b.push(F.numSpotLightShadows),b.push(F.numSpotLightShadowsWithMaps),b.push(F.numLightProbes),b.push(F.shadowMapType),b.push(F.toneMapping),b.push(F.numClippingPlanes),b.push(F.numClipIntersection),b.push(F.depthPacking)}function w(b,F){d.disableAll(),F.instancing&&d.enable(0),F.instancingColor&&d.enable(1),F.instancingMorph&&d.enable(2),F.matcap&&d.enable(3),F.envMap&&d.enable(4),F.normalMapObjectSpace&&d.enable(5),F.normalMapTangentSpace&&d.enable(6),F.clearcoat&&d.enable(7),F.iridescence&&d.enable(8),F.alphaTest&&d.enable(9),F.vertexColors&&d.enable(10),F.vertexAlphas&&d.enable(11),F.vertexUv1s&&d.enable(12),F.vertexUv2s&&d.enable(13),F.vertexUv3s&&d.enable(14),F.vertexTangents&&d.enable(15),F.anisotropy&&d.enable(16),F.alphaHash&&d.enable(17),F.batching&&d.enable(18),F.dispersion&&d.enable(19),F.batchingColor&&d.enable(20),F.gradientMap&&d.enable(21),F.packedNormalMap&&d.enable(22),F.vertexNormals&&d.enable(23),b.push(d.mask),d.disableAll(),F.fog&&d.enable(0),F.useFog&&d.enable(1),F.flatShading&&d.enable(2),F.logarithmicDepthBuffer&&d.enable(3),F.reversedDepthBuffer&&d.enable(4),F.skinning&&d.enable(5),F.morphTargets&&d.enable(6),F.morphNormals&&d.enable(7),F.morphColors&&d.enable(8),F.premultipliedAlpha&&d.enable(9),F.shadowMapEnabled&&d.enable(10),F.doubleSided&&d.enable(11),F.flipSided&&d.enable(12),F.useDepthPacking&&d.enable(13),F.dithering&&d.enable(14),F.transmission&&d.enable(15),F.sheen&&d.enable(16),F.opaque&&d.enable(17),F.pointsUvs&&d.enable(18),F.decodeVideoTexture&&d.enable(19),F.decodeVideoTextureEmissive&&d.enable(20),F.alphaToCoverage&&d.enable(21),F.numLightProbeGrids>0&&d.enable(22),b.push(d.mask)}function P(b){const F=M[b.type];let Z;if(F){const G=Vi[F];Z=fM.clone(G.uniforms)}else Z=b.uniforms;return Z}function L(b,F){let Z=x.get(F);return Z!==void 0?++Z.usedTimes:(Z=new BA(o,F,b,l),h.push(Z),x.set(F,Z)),Z}function X(b){if(--b.usedTimes===0){const F=h.indexOf(b);h[F]=h[h.length-1],h.pop(),x.delete(b.cacheKey),b.destroy()}}function O(b){p.remove(b)}function I(){p.dispose()}return{getParameters:D,getProgramCacheKey:y,getUniforms:P,acquireProgram:L,releaseProgram:X,releaseShaderCache:O,programs:h,dispose:I}}function XA(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let p=o.get(d);return p===void 0&&(p={},o.set(d,p)),p}function s(d){o.delete(d)}function l(d,p,m){o.get(d)[p]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function WA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function P_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function F_(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function d(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function p(g,M,A,D,y,v){let w=o[e];return w===void 0?(w={id:g.id,object:g,geometry:M,material:A,materialVariant:d(g),groupOrder:D,renderOrder:g.renderOrder,z:y,group:v},o[e]=w):(w.id=g.id,w.object=g,w.geometry=M,w.material=A,w.materialVariant=d(g),w.groupOrder=D,w.renderOrder=g.renderOrder,w.z=y,w.group=v),e++,w}function m(g,M,A,D,y,v){const w=p(g,M,A,D,y,v);A.transmission>0?s.push(w):A.transparent===!0?l.push(w):i.push(w)}function h(g,M,A,D,y,v){const w=p(g,M,A,D,y,v);A.transmission>0?s.unshift(w):A.transparent===!0?l.unshift(w):i.unshift(w)}function x(g,M){i.length>1&&i.sort(g||WA),s.length>1&&s.sort(M||P_),l.length>1&&l.sort(M||P_)}function S(){for(let g=e,M=o.length;g<M;g++){const A=o[g];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:m,unshift:h,finish:S,sort:x}}function qA(){let o=new WeakMap;function e(s,l){const c=o.get(s);let d;return c===void 0?(d=new F_,o.set(s,[d])):l>=c.length?(d=new F_,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function jA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new st,color:new Re};break;case"SpotLight":i={position:new st,direction:new st,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new st,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new st,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new st,halfWidth:new st,halfHeight:new st};break}return o[e.id]=i,i}}}function YA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let ZA=0;function KA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function QA(o){const e=new jA,i=YA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new st);const l=new st,c=new ln,d=new ln;function p(h){let x=0,S=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let M=0,A=0,D=0,y=0,v=0,w=0,P=0,L=0,X=0,O=0,I=0;h.sort(KA);for(let F=0,Z=h.length;F<Z;F++){const G=h[F],J=G.color,ft=G.intensity,pt=G.distance;let j=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===zs?j=G.shadow.map.texture:j=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)x+=J.r*ft,S+=J.g*ft,g+=J.b*ft;else if(G.isLightProbe){for(let N=0;N<9;N++)s.probe[N].addScaledVector(G.sh.coefficients[N],ft);I++}else if(G.isDirectionalLight){const N=e.get(G);if(N.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const B=G.shadow,ot=i.get(G);ot.shadowIntensity=B.intensity,ot.shadowBias=B.bias,ot.shadowNormalBias=B.normalBias,ot.shadowRadius=B.radius,ot.shadowMapSize=B.mapSize,s.directionalShadow[M]=ot,s.directionalShadowMap[M]=j,s.directionalShadowMatrix[M]=G.shadow.matrix,w++}s.directional[M]=N,M++}else if(G.isSpotLight){const N=e.get(G);N.position.setFromMatrixPosition(G.matrixWorld),N.color.copy(J).multiplyScalar(ft),N.distance=pt,N.coneCos=Math.cos(G.angle),N.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),N.decay=G.decay,s.spot[D]=N;const B=G.shadow;if(G.map&&(s.spotLightMap[X]=G.map,X++,B.updateMatrices(G),G.castShadow&&O++),s.spotLightMatrix[D]=B.matrix,G.castShadow){const ot=i.get(G);ot.shadowIntensity=B.intensity,ot.shadowBias=B.bias,ot.shadowNormalBias=B.normalBias,ot.shadowRadius=B.radius,ot.shadowMapSize=B.mapSize,s.spotShadow[D]=ot,s.spotShadowMap[D]=j,L++}D++}else if(G.isRectAreaLight){const N=e.get(G);N.color.copy(J).multiplyScalar(ft),N.halfWidth.set(G.width*.5,0,0),N.halfHeight.set(0,G.height*.5,0),s.rectArea[y]=N,y++}else if(G.isPointLight){const N=e.get(G);if(N.color.copy(G.color).multiplyScalar(G.intensity),N.distance=G.distance,N.decay=G.decay,G.castShadow){const B=G.shadow,ot=i.get(G);ot.shadowIntensity=B.intensity,ot.shadowBias=B.bias,ot.shadowNormalBias=B.normalBias,ot.shadowRadius=B.radius,ot.shadowMapSize=B.mapSize,ot.shadowCameraNear=B.camera.near,ot.shadowCameraFar=B.camera.far,s.pointShadow[A]=ot,s.pointShadowMap[A]=j,s.pointShadowMatrix[A]=G.shadow.matrix,P++}s.point[A]=N,A++}else if(G.isHemisphereLight){const N=e.get(G);N.skyColor.copy(G.color).multiplyScalar(ft),N.groundColor.copy(G.groundColor).multiplyScalar(ft),s.hemi[v]=N,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=S,s.ambient[2]=g;const b=s.hash;(b.directionalLength!==M||b.pointLength!==A||b.spotLength!==D||b.rectAreaLength!==y||b.hemiLength!==v||b.numDirectionalShadows!==w||b.numPointShadows!==P||b.numSpotShadows!==L||b.numSpotMaps!==X||b.numLightProbes!==I)&&(s.directional.length=M,s.spot.length=D,s.rectArea.length=y,s.point.length=A,s.hemi.length=v,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=L,s.spotShadowMap.length=L,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=L+X-O,s.spotLightMap.length=X,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=I,b.directionalLength=M,b.pointLength=A,b.spotLength=D,b.rectAreaLength=y,b.hemiLength=v,b.numDirectionalShadows=w,b.numPointShadows=P,b.numSpotShadows=L,b.numSpotMaps=X,b.numLightProbes=I,s.version=ZA++)}function m(h,x){let S=0,g=0,M=0,A=0,D=0;const y=x.matrixWorldInverse;for(let v=0,w=h.length;v<w;v++){const P=h[v];if(P.isDirectionalLight){const L=s.directional[S];L.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(y),S++}else if(P.isSpotLight){const L=s.spot[M];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(y),M++}else if(P.isRectAreaLight){const L=s.rectArea[A];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(y),d.identity(),c.copy(P.matrixWorld),c.premultiply(y),d.extractRotation(c),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),L.halfWidth.applyMatrix4(d),L.halfHeight.applyMatrix4(d),A++}else if(P.isPointLight){const L=s.point[g];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(y),g++}else if(P.isHemisphereLight){const L=s.hemi[D];L.direction.setFromMatrixPosition(P.matrixWorld),L.direction.transformDirection(y),D++}}}return{setup:p,setupView:m,state:s}}function I_(o){const e=new QA(o),i=[],s=[],l=[];function c(g){S.camera=g,i.length=0,s.length=0,l.length=0}function d(g){i.push(g)}function p(g){s.push(g)}function m(g){l.push(g)}function h(){e.setup(i)}function x(g){e.setupView(i,g)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:S,setupLights:h,setupLightsView:x,pushLight:d,pushShadow:p,pushLightProbeGrid:m}}function JA(o){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let p;return d===void 0?(p=new I_(o),e.set(l,[p])):c>=d.length?(p=new I_(o),d.push(p)):p=d[c],p}function s(){e=new WeakMap}return{get:i,dispose:s}}const $A=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e2=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],n2=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],B_=new ln,jo=new st,Hd=new st;function i2(o,e,i){let s=new hx;const l=new Pe,c=new Pe,d=new hn,p=new _M,m=new xM,h={},x=i.maxTextureSize,S={[ls]:Zn,[Zn]:ls,[_a]:_a},g=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:$A,fragmentShader:t2}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const A=new ba;A.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new Oi(A,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let v=this.type;this.render=function(O,I,b){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;this.type===i1&&(ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Pc);const F=o.getRenderTarget(),Z=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),J=o.state;J.setBlending(va),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ft=v!==this.type;ft&&I.traverse(function(pt){pt.material&&(Array.isArray(pt.material)?pt.material.forEach(j=>j.needsUpdate=!0):pt.material.needsUpdate=!0)});for(let pt=0,j=O.length;pt<j;pt++){const N=O[pt],B=N.shadow;if(B===void 0){ie("WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;l.copy(B.mapSize);const ot=B.getFrameExtents();l.multiply(ot),c.copy(B.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(c.x=Math.floor(x/ot.x),l.x=c.x*ot.x,B.mapSize.x=c.x),l.y>x&&(c.y=Math.floor(x/ot.y),l.y=c.y*ot.y,B.mapSize.y=c.y));const gt=o.state.buffers.depth.getReversed();if(B.camera._reversedDepth=gt,B.map===null||ft===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Yo){if(N.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Wi(l.x,l.y,{format:zs,type:Ma,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),B.map.texture.name=N.name+".shadowMap",B.map.depthTexture=new zr(l.x,l.y,Ni),B.map.depthTexture.name=N.name+".shadowMapDepth",B.map.depthTexture.format=Ea,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Un,B.map.depthTexture.magFilter=Un}else N.isPointLight?(B.map=new yx(l.x),B.map.depthTexture=new cM(l.x,qi)):(B.map=new Wi(l.x,l.y),B.map.depthTexture=new zr(l.x,l.y,qi)),B.map.depthTexture.name=N.name+".shadowMap",B.map.depthTexture.format=Ea,this.type===Pc?(B.map.depthTexture.compareFunction=gt?kh:Vh,B.map.depthTexture.minFilter=Bn,B.map.depthTexture.magFilter=Bn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Un,B.map.depthTexture.magFilter=Un);B.camera.updateProjectionMatrix()}const Mt=B.map.isWebGLCubeRenderTarget?6:1;for(let U=0;U<Mt;U++){if(B.map.isWebGLCubeRenderTarget)o.setRenderTarget(B.map,U),o.clear();else{U===0&&(o.setRenderTarget(B.map),o.clear());const Q=B.getViewport(U);d.set(c.x*Q.x,c.y*Q.y,c.x*Q.z,c.y*Q.w),J.viewport(d)}if(N.isPointLight){const Q=B.camera,vt=B.matrix,At=N.distance||Q.far;At!==Q.far&&(Q.far=At,Q.updateProjectionMatrix()),jo.setFromMatrixPosition(N.matrixWorld),Q.position.copy(jo),Hd.copy(Q.position),Hd.add(e2[U]),Q.up.copy(n2[U]),Q.lookAt(Hd),Q.updateMatrixWorld(),vt.makeTranslation(-jo.x,-jo.y,-jo.z),B_.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(B_,Q.coordinateSystem,Q.reversedDepth)}else B.updateMatrices(N);s=B.getFrustum(),L(I,b,B.camera,N,this.type)}B.isPointLightShadow!==!0&&this.type===Yo&&w(B,b),B.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(F,Z,G)};function w(O,I){const b=e.update(D);g.defines.VSM_SAMPLES!==O.blurSamples&&(g.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Wi(l.x,l.y,{format:zs,type:Ma})),g.uniforms.shadow_pass.value=O.map.depthTexture,g.uniforms.resolution.value=O.mapSize,g.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(I,null,b,g,D,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(I,null,b,M,D,null)}function P(O,I,b,F){let Z=null;const G=b.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(G!==void 0)Z=G;else if(Z=b.isPointLight===!0?m:p,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const J=Z.uuid,ft=I.uuid;let pt=h[J];pt===void 0&&(pt={},h[J]=pt);let j=pt[ft];j===void 0&&(j=Z.clone(),pt[ft]=j,I.addEventListener("dispose",X)),Z=j}if(Z.visible=I.visible,Z.wireframe=I.wireframe,F===Yo?Z.side=I.shadowSide!==null?I.shadowSide:I.side:Z.side=I.shadowSide!==null?I.shadowSide:S[I.side],Z.alphaMap=I.alphaMap,Z.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,Z.map=I.map,Z.clipShadows=I.clipShadows,Z.clippingPlanes=I.clippingPlanes,Z.clipIntersection=I.clipIntersection,Z.displacementMap=I.displacementMap,Z.displacementScale=I.displacementScale,Z.displacementBias=I.displacementBias,Z.wireframeLinewidth=I.wireframeLinewidth,Z.linewidth=I.linewidth,b.isPointLight===!0&&Z.isMeshDistanceMaterial===!0){const J=o.properties.get(Z);J.light=b}return Z}function L(O,I,b,F,Z){if(O.visible===!1)return;if(O.layers.test(I.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&Z===Yo)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,O.matrixWorld);const ft=e.update(O),pt=O.material;if(Array.isArray(pt)){const j=ft.groups;for(let N=0,B=j.length;N<B;N++){const ot=j[N],gt=pt[ot.materialIndex];if(gt&&gt.visible){const Mt=P(O,gt,F,Z);O.onBeforeShadow(o,O,I,b,ft,Mt,ot),o.renderBufferDirect(b,null,ft,Mt,O,ot),O.onAfterShadow(o,O,I,b,ft,Mt,ot)}}}else if(pt.visible){const j=P(O,pt,F,Z);O.onBeforeShadow(o,O,I,b,ft,j,null),o.renderBufferDirect(b,null,ft,j,O,null),O.onAfterShadow(o,O,I,b,ft,j,null)}}const J=O.children;for(let ft=0,pt=J.length;ft<pt;ft++)L(J[ft],I,b,F,Z)}function X(O){O.target.removeEventListener("dispose",X);for(const b in h){const F=h[b],Z=O.target.uuid;Z in F&&(F[Z].dispose(),delete F[Z])}}}function a2(o,e){function i(){let V=!1;const Tt=new hn;let ht=null;const zt=new hn(0,0,0,0);return{setMask:function(Lt){ht!==Lt&&!V&&(o.colorMask(Lt,Lt,Lt,Lt),ht=Lt)},setLocked:function(Lt){V=Lt},setClear:function(Lt,yt,jt,ne,sn){sn===!0&&(Lt*=ne,yt*=ne,jt*=ne),Tt.set(Lt,yt,jt,ne),zt.equals(Tt)===!1&&(o.clearColor(Lt,yt,jt,ne),zt.copy(Tt))},reset:function(){V=!1,ht=null,zt.set(-1,0,0,0)}}}function s(){let V=!1,Tt=!1,ht=null,zt=null,Lt=null;return{setReversed:function(yt){if(Tt!==yt){const jt=e.get("EXT_clip_control");yt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Tt=yt;const ne=Lt;Lt=null,this.setClear(ne)}},getReversed:function(){return Tt},setTest:function(yt){yt?bt(o.DEPTH_TEST):Gt(o.DEPTH_TEST)},setMask:function(yt){ht!==yt&&!V&&(o.depthMask(yt),ht=yt)},setFunc:function(yt){if(Tt&&(yt=F1[yt]),zt!==yt){switch(yt){case kd:o.depthFunc(o.NEVER);break;case Xd:o.depthFunc(o.ALWAYS);break;case Wd:o.depthFunc(o.LESS);break;case Ir:o.depthFunc(o.LEQUAL);break;case qd:o.depthFunc(o.EQUAL);break;case jd:o.depthFunc(o.GEQUAL);break;case Yd:o.depthFunc(o.GREATER);break;case Zd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}zt=yt}},setLocked:function(yt){V=yt},setClear:function(yt){Lt!==yt&&(Lt=yt,Tt&&(yt=1-yt),o.clearDepth(yt))},reset:function(){V=!1,ht=null,zt=null,Lt=null,Tt=!1}}}function l(){let V=!1,Tt=null,ht=null,zt=null,Lt=null,yt=null,jt=null,ne=null,sn=null;return{setTest:function(Ue){V||(Ue?bt(o.STENCIL_TEST):Gt(o.STENCIL_TEST))},setMask:function(Ue){Tt!==Ue&&!V&&(o.stencilMask(Ue),Tt=Ue)},setFunc:function(Ue,ci,Qn){(ht!==Ue||zt!==ci||Lt!==Qn)&&(o.stencilFunc(Ue,ci,Qn),ht=Ue,zt=ci,Lt=Qn)},setOp:function(Ue,ci,Qn){(yt!==Ue||jt!==ci||ne!==Qn)&&(o.stencilOp(Ue,ci,Qn),yt=Ue,jt=ci,ne=Qn)},setLocked:function(Ue){V=Ue},setClear:function(Ue){sn!==Ue&&(o.clearStencil(Ue),sn=Ue)},reset:function(){V=!1,Tt=null,ht=null,zt=null,Lt=null,yt=null,jt=null,ne=null,sn=null}}}const c=new i,d=new s,p=new l,m=new WeakMap,h=new WeakMap;let x={},S={},g={},M=new WeakMap,A=[],D=null,y=!1,v=null,w=null,P=null,L=null,X=null,O=null,I=null,b=new Re(0,0,0),F=0,Z=!1,G=null,J=null,ft=null,pt=null,j=null;const N=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,ot=0;const gt=o.getParameter(o.VERSION);gt.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(gt)[1]),B=ot>=1):gt.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(gt)[1]),B=ot>=2);let Mt=null,U={};const Q=o.getParameter(o.SCISSOR_BOX),vt=o.getParameter(o.VIEWPORT),At=new hn().fromArray(Q),Nt=new hn().fromArray(vt);function rt(V,Tt,ht,zt){const Lt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(V,yt),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<ht;jt++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(Tt,0,o.RGBA,1,1,zt,0,o.RGBA,o.UNSIGNED_BYTE,Lt):o.texImage2D(Tt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Lt);return yt}const St={};St[o.TEXTURE_2D]=rt(o.TEXTURE_2D,o.TEXTURE_2D,1),St[o.TEXTURE_CUBE_MAP]=rt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[o.TEXTURE_2D_ARRAY]=rt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),St[o.TEXTURE_3D]=rt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),p.setClear(0),bt(o.DEPTH_TEST),d.setFunc(Ir),cn(!1),Ke(zg),bt(o.CULL_FACE),Fe(va);function bt(V){x[V]!==!0&&(o.enable(V),x[V]=!0)}function Gt(V){x[V]!==!1&&(o.disable(V),x[V]=!1)}function ee(V,Tt){return g[V]!==Tt?(o.bindFramebuffer(V,Tt),g[V]=Tt,V===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Tt),V===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Jt(V,Tt){let ht=A,zt=!1;if(V){ht=M.get(Tt),ht===void 0&&(ht=[],M.set(Tt,ht));const Lt=V.textures;if(ht.length!==Lt.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,jt=Lt.length;yt<jt;yt++)ht[yt]=o.COLOR_ATTACHMENT0+yt;ht.length=Lt.length,zt=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,zt=!0);zt&&o.drawBuffers(ht)}function je(V){return D!==V?(o.useProgram(V),D=V,!0):!1}const he={[Os]:o.FUNC_ADD,[s1]:o.FUNC_SUBTRACT,[r1]:o.FUNC_REVERSE_SUBTRACT};he[o1]=o.MIN,he[l1]=o.MAX;const Se={[c1]:o.ZERO,[u1]:o.ONE,[f1]:o.SRC_COLOR,[Gd]:o.SRC_ALPHA,[_1]:o.SRC_ALPHA_SATURATE,[m1]:o.DST_COLOR,[h1]:o.DST_ALPHA,[d1]:o.ONE_MINUS_SRC_COLOR,[Vd]:o.ONE_MINUS_SRC_ALPHA,[g1]:o.ONE_MINUS_DST_COLOR,[p1]:o.ONE_MINUS_DST_ALPHA,[x1]:o.CONSTANT_COLOR,[v1]:o.ONE_MINUS_CONSTANT_COLOR,[S1]:o.CONSTANT_ALPHA,[y1]:o.ONE_MINUS_CONSTANT_ALPHA};function Fe(V,Tt,ht,zt,Lt,yt,jt,ne,sn,Ue){if(V===va){y===!0&&(Gt(o.BLEND),y=!1);return}if(y===!1&&(bt(o.BLEND),y=!0),V!==a1){if(V!==v||Ue!==Z){if((w!==Os||X!==Os)&&(o.blendEquation(o.FUNC_ADD),w=Os,X=Os),Ue)switch(V){case Pr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Hg:o.blendFunc(o.ONE,o.ONE);break;case Gg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Vg:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ae("WebGLState: Invalid blending: ",V);break}else switch(V){case Pr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Hg:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Gg:Ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vg:Ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ae("WebGLState: Invalid blending: ",V);break}P=null,L=null,O=null,I=null,b.set(0,0,0),F=0,v=V,Z=Ue}return}Lt=Lt||Tt,yt=yt||ht,jt=jt||zt,(Tt!==w||Lt!==X)&&(o.blendEquationSeparate(he[Tt],he[Lt]),w=Tt,X=Lt),(ht!==P||zt!==L||yt!==O||jt!==I)&&(o.blendFuncSeparate(Se[ht],Se[zt],Se[yt],Se[jt]),P=ht,L=zt,O=yt,I=jt),(ne.equals(b)===!1||sn!==F)&&(o.blendColor(ne.r,ne.g,ne.b,sn),b.copy(ne),F=sn),v=V,Z=!1}function ue(V,Tt){V.side===_a?Gt(o.CULL_FACE):bt(o.CULL_FACE);let ht=V.side===Zn;Tt&&(ht=!ht),cn(ht),V.blending===Pr&&V.transparent===!1?Fe(va):Fe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),d.setFunc(V.depthFunc),d.setTest(V.depthTest),d.setMask(V.depthWrite),c.setMask(V.colorWrite);const zt=V.stencilWrite;p.setTest(zt),zt&&(p.setMask(V.stencilWriteMask),p.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),p.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),W(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?bt(o.SAMPLE_ALPHA_TO_COVERAGE):Gt(o.SAMPLE_ALPHA_TO_COVERAGE)}function cn(V){G!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),G=V)}function Ke(V){V!==e1?(bt(o.CULL_FACE),V!==J&&(V===zg?o.cullFace(o.BACK):V===n1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Gt(o.CULL_FACE),J=V}function An(V){V!==ft&&(B&&o.lineWidth(V),ft=V)}function W(V,Tt,ht){V?(bt(o.POLYGON_OFFSET_FILL),(pt!==Tt||j!==ht)&&(pt=Tt,j=ht,d.getReversed()&&(Tt=-Tt),o.polygonOffset(Tt,ht))):Gt(o.POLYGON_OFFSET_FILL)}function an(V){V?bt(o.SCISSOR_TEST):Gt(o.SCISSOR_TEST)}function pe(V){V===void 0&&(V=o.TEXTURE0+N-1),Mt!==V&&(o.activeTexture(V),Mt=V)}function ke(V,Tt,ht){ht===void 0&&(Mt===null?ht=o.TEXTURE0+N-1:ht=Mt);let zt=U[ht];zt===void 0&&(zt={type:void 0,texture:void 0},U[ht]=zt),(zt.type!==V||zt.texture!==Tt)&&(Mt!==ht&&(o.activeTexture(ht),Mt=ht),o.bindTexture(V,Tt||St[V]),zt.type=V,zt.texture=Tt)}function Ct(){const V=U[Mt];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function $e(){try{o.compressedTexImage2D(...arguments)}catch(V){Ae("WebGLState:",V)}}function C(){try{o.compressedTexImage3D(...arguments)}catch(V){Ae("WebGLState:",V)}}function E(){try{o.texSubImage2D(...arguments)}catch(V){Ae("WebGLState:",V)}}function K(){try{o.texSubImage3D(...arguments)}catch(V){Ae("WebGLState:",V)}}function _t(){try{o.compressedTexSubImage2D(...arguments)}catch(V){Ae("WebGLState:",V)}}function Et(){try{o.compressedTexSubImage3D(...arguments)}catch(V){Ae("WebGLState:",V)}}function wt(){try{o.texStorage2D(...arguments)}catch(V){Ae("WebGLState:",V)}}function Ot(){try{o.texStorage3D(...arguments)}catch(V){Ae("WebGLState:",V)}}function ct(){try{o.texImage2D(...arguments)}catch(V){Ae("WebGLState:",V)}}function ut(){try{o.texImage3D(...arguments)}catch(V){Ae("WebGLState:",V)}}function Pt(V){return S[V]!==void 0?S[V]:o.getParameter(V)}function Ft(V,Tt){S[V]!==Tt&&(o.pixelStorei(V,Tt),S[V]=Tt)}function Ut(V){At.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),At.copy(V))}function Dt(V){Nt.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),Nt.copy(V))}function ae(V,Tt){let ht=h.get(Tt);ht===void 0&&(ht=new WeakMap,h.set(Tt,ht));let zt=ht.get(V);zt===void 0&&(zt=o.getUniformBlockIndex(Tt,V.name),ht.set(V,zt))}function se(V,Tt){const zt=h.get(Tt).get(V);m.get(Tt)!==zt&&(o.uniformBlockBinding(Tt,zt,V.__bindingPointIndex),m.set(Tt,zt))}function ge(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},S={},Mt=null,U={},g={},M=new WeakMap,A=[],D=null,y=!1,v=null,w=null,P=null,L=null,X=null,O=null,I=null,b=new Re(0,0,0),F=0,Z=!1,G=null,J=null,ft=null,pt=null,j=null,At.set(0,0,o.canvas.width,o.canvas.height),Nt.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),p.reset()}return{buffers:{color:c,depth:d,stencil:p},enable:bt,disable:Gt,bindFramebuffer:ee,drawBuffers:Jt,useProgram:je,setBlending:Fe,setMaterial:ue,setFlipSided:cn,setCullFace:Ke,setLineWidth:An,setPolygonOffset:W,setScissorTest:an,activeTexture:pe,bindTexture:ke,unbindTexture:Ct,compressedTexImage2D:$e,compressedTexImage3D:C,texImage2D:ct,texImage3D:ut,pixelStorei:Ft,getParameter:Pt,updateUBOMapping:ae,uniformBlockBinding:se,texStorage2D:wt,texStorage3D:Ot,texSubImage2D:E,texSubImage3D:K,compressedTexSubImage2D:_t,compressedTexSubImage3D:Et,scissor:Ut,viewport:Dt,reset:ge}}function s2(o,e,i,s,l,c,d){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Pe,x=new WeakMap,S=new Set;let g;const M=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function D(C,E){return A?new OffscreenCanvas(C,E):qc("canvas")}function y(C,E,K){let _t=1;const Et=$e(C);if((Et.width>K||Et.height>K)&&(_t=K/Math.max(Et.width,Et.height)),_t<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const wt=Math.floor(_t*Et.width),Ot=Math.floor(_t*Et.height);g===void 0&&(g=D(wt,Ot));const ct=E?D(wt,Ot):g;return ct.width=wt,ct.height=Ot,ct.getContext("2d").drawImage(C,0,0,wt,Ot),ie("WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+wt+"x"+Ot+")."),ct}else return"data"in C&&ie("WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),C;return C}function v(C){return C.generateMipmaps}function w(C){o.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?o.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(C,E,K,_t,Et,wt=!1){if(C!==null){if(o[C]!==void 0)return o[C];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ot;_t&&(Ot=e.get("EXT_texture_norm16"),Ot||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=E;if(E===o.RED&&(K===o.FLOAT&&(ct=o.R32F),K===o.HALF_FLOAT&&(ct=o.R16F),K===o.UNSIGNED_BYTE&&(ct=o.R8),K===o.UNSIGNED_SHORT&&Ot&&(ct=Ot.R16_EXT),K===o.SHORT&&Ot&&(ct=Ot.R16_SNORM_EXT)),E===o.RED_INTEGER&&(K===o.UNSIGNED_BYTE&&(ct=o.R8UI),K===o.UNSIGNED_SHORT&&(ct=o.R16UI),K===o.UNSIGNED_INT&&(ct=o.R32UI),K===o.BYTE&&(ct=o.R8I),K===o.SHORT&&(ct=o.R16I),K===o.INT&&(ct=o.R32I)),E===o.RG&&(K===o.FLOAT&&(ct=o.RG32F),K===o.HALF_FLOAT&&(ct=o.RG16F),K===o.UNSIGNED_BYTE&&(ct=o.RG8),K===o.UNSIGNED_SHORT&&Ot&&(ct=Ot.RG16_EXT),K===o.SHORT&&Ot&&(ct=Ot.RG16_SNORM_EXT)),E===o.RG_INTEGER&&(K===o.UNSIGNED_BYTE&&(ct=o.RG8UI),K===o.UNSIGNED_SHORT&&(ct=o.RG16UI),K===o.UNSIGNED_INT&&(ct=o.RG32UI),K===o.BYTE&&(ct=o.RG8I),K===o.SHORT&&(ct=o.RG16I),K===o.INT&&(ct=o.RG32I)),E===o.RGB_INTEGER&&(K===o.UNSIGNED_BYTE&&(ct=o.RGB8UI),K===o.UNSIGNED_SHORT&&(ct=o.RGB16UI),K===o.UNSIGNED_INT&&(ct=o.RGB32UI),K===o.BYTE&&(ct=o.RGB8I),K===o.SHORT&&(ct=o.RGB16I),K===o.INT&&(ct=o.RGB32I)),E===o.RGBA_INTEGER&&(K===o.UNSIGNED_BYTE&&(ct=o.RGBA8UI),K===o.UNSIGNED_SHORT&&(ct=o.RGBA16UI),K===o.UNSIGNED_INT&&(ct=o.RGBA32UI),K===o.BYTE&&(ct=o.RGBA8I),K===o.SHORT&&(ct=o.RGBA16I),K===o.INT&&(ct=o.RGBA32I)),E===o.RGB&&(K===o.UNSIGNED_SHORT&&Ot&&(ct=Ot.RGB16_EXT),K===o.SHORT&&Ot&&(ct=Ot.RGB16_SNORM_EXT),K===o.UNSIGNED_INT_5_9_9_9_REV&&(ct=o.RGB9_E5),K===o.UNSIGNED_INT_10F_11F_11F_REV&&(ct=o.R11F_G11F_B10F)),E===o.RGBA){const ut=wt?Xc:Te.getTransfer(Et);K===o.FLOAT&&(ct=o.RGBA32F),K===o.HALF_FLOAT&&(ct=o.RGBA16F),K===o.UNSIGNED_BYTE&&(ct=ut===Ve?o.SRGB8_ALPHA8:o.RGBA8),K===o.UNSIGNED_SHORT&&Ot&&(ct=Ot.RGBA16_EXT),K===o.SHORT&&Ot&&(ct=Ot.RGBA16_SNORM_EXT),K===o.UNSIGNED_SHORT_4_4_4_4&&(ct=o.RGBA4),K===o.UNSIGNED_SHORT_5_5_5_1&&(ct=o.RGB5_A1)}return(ct===o.R16F||ct===o.R32F||ct===o.RG16F||ct===o.RG32F||ct===o.RGBA16F||ct===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ct}function X(C,E){let K;return C?E===null||E===qi||E===Qo?K=o.DEPTH24_STENCIL8:E===Ni?K=o.DEPTH32F_STENCIL8:E===Ko&&(K=o.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qi||E===Qo?K=o.DEPTH_COMPONENT24:E===Ni?K=o.DEPTH_COMPONENT32F:E===Ko&&(K=o.DEPTH_COMPONENT16),K}function O(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Un&&C.minFilter!==Bn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function I(C){const E=C.target;E.removeEventListener("dispose",I),F(E),E.isVideoTexture&&x.delete(E),E.isHTMLTexture&&S.delete(E)}function b(C){const E=C.target;E.removeEventListener("dispose",b),G(E)}function F(C){const E=s.get(C);if(E.__webglInit===void 0)return;const K=C.source,_t=M.get(K);if(_t){const Et=_t[E.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&Z(C),Object.keys(_t).length===0&&M.delete(K)}s.remove(C)}function Z(C){const E=s.get(C);o.deleteTexture(E.__webglTexture);const K=C.source,_t=M.get(K);delete _t[E.__cacheKey],d.memory.textures--}function G(C){const E=s.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),s.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(E.__webglFramebuffer[_t]))for(let Et=0;Et<E.__webglFramebuffer[_t].length;Et++)o.deleteFramebuffer(E.__webglFramebuffer[_t][Et]);else o.deleteFramebuffer(E.__webglFramebuffer[_t]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[_t])}else{if(Array.isArray(E.__webglFramebuffer))for(let _t=0;_t<E.__webglFramebuffer.length;_t++)o.deleteFramebuffer(E.__webglFramebuffer[_t]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _t=0;_t<E.__webglColorRenderbuffer.length;_t++)E.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[_t]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const K=C.textures;for(let _t=0,Et=K.length;_t<Et;_t++){const wt=s.get(K[_t]);wt.__webglTexture&&(o.deleteTexture(wt.__webglTexture),d.memory.textures--),s.remove(K[_t])}s.remove(C)}let J=0;function ft(){J=0}function pt(){return J}function j(C){J=C}function N(){const C=J;return C>=l.maxTextures&&ie("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+l.maxTextures),J+=1,C}function B(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ot(C,E){const K=s.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){const _t=C.image;if(_t===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(K,C,E);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,K.__webglTexture,o.TEXTURE0+E)}function gt(C,E){const K=s.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){Gt(K,C,E);return}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,K.__webglTexture,o.TEXTURE0+E)}function Mt(C,E){const K=s.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){Gt(K,C,E);return}i.bindTexture(o.TEXTURE_3D,K.__webglTexture,o.TEXTURE0+E)}function U(C,E){const K=s.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&K.__version!==C.version){ee(K,C,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,K.__webglTexture,o.TEXTURE0+E)}const Q={[Kd]:o.REPEAT,[xa]:o.CLAMP_TO_EDGE,[Qd]:o.MIRRORED_REPEAT},vt={[Un]:o.NEAREST,[b1]:o.NEAREST_MIPMAP_NEAREST,[fc]:o.NEAREST_MIPMAP_LINEAR,[Bn]:o.LINEAR,[ud]:o.LINEAR_MIPMAP_NEAREST,[Fs]:o.LINEAR_MIPMAP_LINEAR},At={[R1]:o.NEVER,[U1]:o.ALWAYS,[C1]:o.LESS,[Vh]:o.LEQUAL,[w1]:o.EQUAL,[kh]:o.GEQUAL,[D1]:o.GREATER,[N1]:o.NOTEQUAL};function Nt(C,E){if(E.type===Ni&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Bn||E.magFilter===ud||E.magFilter===fc||E.magFilter===Fs||E.minFilter===Bn||E.minFilter===ud||E.minFilter===fc||E.minFilter===Fs)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(C,o.TEXTURE_WRAP_S,Q[E.wrapS]),o.texParameteri(C,o.TEXTURE_WRAP_T,Q[E.wrapT]),(C===o.TEXTURE_3D||C===o.TEXTURE_2D_ARRAY)&&o.texParameteri(C,o.TEXTURE_WRAP_R,Q[E.wrapR]),o.texParameteri(C,o.TEXTURE_MAG_FILTER,vt[E.magFilter]),o.texParameteri(C,o.TEXTURE_MIN_FILTER,vt[E.minFilter]),E.compareFunction&&(o.texParameteri(C,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(C,o.TEXTURE_COMPARE_FUNC,At[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Un||E.minFilter!==fc&&E.minFilter!==Fs||E.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");o.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function rt(C,E){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",I));const _t=E.source;let Et=M.get(_t);Et===void 0&&(Et={},M.set(_t,Et));const wt=B(E);if(wt!==C.__cacheKey){Et[wt]===void 0&&(Et[wt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,K=!0),Et[wt].usedTimes++;const Ot=Et[C.__cacheKey];Ot!==void 0&&(Et[C.__cacheKey].usedTimes--,Ot.usedTimes===0&&Z(E)),C.__cacheKey=wt,C.__webglTexture=Et[wt].texture}return K}function St(C,E,K){return Math.floor(Math.floor(C/K)/E)}function bt(C,E,K,_t){const wt=C.updateRanges;if(wt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,K,_t,E.data);else{wt.sort((Ft,Ut)=>Ft.start-Ut.start);let Ot=0;for(let Ft=1;Ft<wt.length;Ft++){const Ut=wt[Ot],Dt=wt[Ft],ae=Ut.start+Ut.count,se=St(Dt.start,E.width,4),ge=St(Ut.start,E.width,4);Dt.start<=ae+1&&se===ge&&St(Dt.start+Dt.count-1,E.width,4)===se?Ut.count=Math.max(Ut.count,Dt.start+Dt.count-Ut.start):(++Ot,wt[Ot]=Dt)}wt.length=Ot+1;const ct=i.getParameter(o.UNPACK_ROW_LENGTH),ut=i.getParameter(o.UNPACK_SKIP_PIXELS),Pt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let Ft=0,Ut=wt.length;Ft<Ut;Ft++){const Dt=wt[Ft],ae=Math.floor(Dt.start/4),se=Math.ceil(Dt.count/4),ge=ae%E.width,V=Math.floor(ae/E.width),Tt=se,ht=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(o.UNPACK_SKIP_ROWS,V),i.texSubImage2D(o.TEXTURE_2D,0,ge,V,Tt,ht,K,_t,E.data)}C.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ct),i.pixelStorei(o.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(o.UNPACK_SKIP_ROWS,Pt)}}function Gt(C,E,K){let _t=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=o.TEXTURE_3D);const Et=rt(C,E),wt=E.source;i.bindTexture(_t,C.__webglTexture,o.TEXTURE0+K);const Ot=s.get(wt);if(wt.version!==Ot.__version||Et===!0){if(i.activeTexture(o.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ht=Te.getPrimaries(Te.workingColorSpace),zt=E.colorSpace===rs?null:Te.getPrimaries(E.colorSpace),Lt=E.colorSpace===rs||ht===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment);let ut=y(E.image,!1,l.maxTextureSize);ut=Ct(E,ut);const Pt=c.convert(E.format,E.colorSpace),Ft=c.convert(E.type);let Ut=L(E.internalFormat,Pt,Ft,E.normalized,E.colorSpace,E.isVideoTexture);Nt(_t,E);let Dt;const ae=E.mipmaps,se=E.isVideoTexture!==!0,ge=Ot.__version===void 0||Et===!0,V=wt.dataReady,Tt=O(E,ut);if(E.isDepthTexture)Ut=X(E.format===Is,E.type),ge&&(se?i.texStorage2D(o.TEXTURE_2D,1,Ut,ut.width,ut.height):i.texImage2D(o.TEXTURE_2D,0,Ut,ut.width,ut.height,0,Pt,Ft,null));else if(E.isDataTexture)if(ae.length>0){se&&ge&&i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ae[0].width,ae[0].height);for(let ht=0,zt=ae.length;ht<zt;ht++)Dt=ae[ht],se?V&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Dt.width,Dt.height,Pt,Ft,Dt.data):i.texImage2D(o.TEXTURE_2D,ht,Ut,Dt.width,Dt.height,0,Pt,Ft,Dt.data);E.generateMipmaps=!1}else se?(ge&&i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ut.width,ut.height),V&&bt(E,ut,Pt,Ft)):i.texImage2D(o.TEXTURE_2D,0,Ut,ut.width,ut.height,0,Pt,Ft,ut.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){se&&ge&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Tt,Ut,ae[0].width,ae[0].height,ut.depth);for(let ht=0,zt=ae.length;ht<zt;ht++)if(Dt=ae[ht],E.format!==Ui)if(Pt!==null)if(se){if(V)if(E.layerUpdates.size>0){const Lt=m_(Dt.width,Dt.height,E.format,E.type);for(const yt of E.layerUpdates){const jt=Dt.data.subarray(yt*Lt/Dt.data.BYTES_PER_ELEMENT,(yt+1)*Lt/Dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,yt,Dt.width,Dt.height,1,Pt,jt)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,Dt.width,Dt.height,ut.depth,Pt,Dt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ht,Ut,Dt.width,Dt.height,ut.depth,0,Dt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,Dt.width,Dt.height,ut.depth,Pt,Ft,Dt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ht,Ut,Dt.width,Dt.height,ut.depth,0,Pt,Ft,Dt.data)}else{se&&ge&&i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ae[0].width,ae[0].height);for(let ht=0,zt=ae.length;ht<zt;ht++)Dt=ae[ht],E.format!==Ui?Pt!==null?se?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,ht,0,0,Dt.width,Dt.height,Pt,Dt.data):i.compressedTexImage2D(o.TEXTURE_2D,ht,Ut,Dt.width,Dt.height,0,Dt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?V&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Dt.width,Dt.height,Pt,Ft,Dt.data):i.texImage2D(o.TEXTURE_2D,ht,Ut,Dt.width,Dt.height,0,Pt,Ft,Dt.data)}else if(E.isDataArrayTexture)if(se){if(ge&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Tt,Ut,ut.width,ut.height,ut.depth),V)if(E.layerUpdates.size>0){const ht=m_(ut.width,ut.height,E.format,E.type);for(const zt of E.layerUpdates){const Lt=ut.data.subarray(zt*ht/ut.data.BYTES_PER_ELEMENT,(zt+1)*ht/ut.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,zt,ut.width,ut.height,1,Pt,Ft,Lt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Ft,ut.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Ut,ut.width,ut.height,ut.depth,0,Pt,Ft,ut.data);else if(E.isData3DTexture)se?(ge&&i.texStorage3D(o.TEXTURE_3D,Tt,Ut,ut.width,ut.height,ut.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Ft,ut.data)):i.texImage3D(o.TEXTURE_3D,0,Ut,ut.width,ut.height,ut.depth,0,Pt,Ft,ut.data);else if(E.isFramebufferTexture){if(ge)if(se)i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ut.width,ut.height);else{let ht=ut.width,zt=ut.height;for(let Lt=0;Lt<Tt;Lt++)i.texImage2D(o.TEXTURE_2D,Lt,Ut,ht,zt,0,Pt,Ft,null),ht>>=1,zt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in o){const ht=o.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),ut.parentNode!==ht){ht.appendChild(ut),S.add(E),ht.onpaint=ne=>{const sn=ne.changedElements;for(const Ue of S)sn.includes(Ue.image)&&(Ue.needsUpdate=!0)},ht.requestPaint();return}const zt=0,Lt=o.RGBA,yt=o.RGBA,jt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,zt,Lt,yt,jt,ut),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(ae.length>0){if(se&&ge){const ht=$e(ae[0]);i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ht.width,ht.height)}for(let ht=0,zt=ae.length;ht<zt;ht++)Dt=ae[ht],se?V&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Pt,Ft,Dt):i.texImage2D(o.TEXTURE_2D,ht,Ut,Pt,Ft,Dt);E.generateMipmaps=!1}else if(se){if(ge){const ht=$e(ut);i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ht.width,ht.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,Ft,ut)}else i.texImage2D(o.TEXTURE_2D,0,Ut,Pt,Ft,ut);v(E)&&w(_t),Ot.__version=wt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ee(C,E,K){if(E.image.length!==6)return;const _t=rt(C,E),Et=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,C.__webglTexture,o.TEXTURE0+K);const wt=s.get(Et);if(Et.version!==wt.__version||_t===!0){i.activeTexture(o.TEXTURE0+K);const Ot=Te.getPrimaries(Te.workingColorSpace),ct=E.colorSpace===rs?null:Te.getPrimaries(E.colorSpace),ut=E.colorSpace===rs||Ot===ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ft=E.image[0]&&E.image[0].isDataTexture,Ut=[];for(let yt=0;yt<6;yt++)!Pt&&!Ft?Ut[yt]=y(E.image[yt],!0,l.maxCubemapSize):Ut[yt]=Ft?E.image[yt].image:E.image[yt],Ut[yt]=Ct(E,Ut[yt]);const Dt=Ut[0],ae=c.convert(E.format,E.colorSpace),se=c.convert(E.type),ge=L(E.internalFormat,ae,se,E.normalized,E.colorSpace),V=E.isVideoTexture!==!0,Tt=wt.__version===void 0||_t===!0,ht=Et.dataReady;let zt=O(E,Dt);Nt(o.TEXTURE_CUBE_MAP,E);let Lt;if(Pt){V&&Tt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ge,Dt.width,Dt.height);for(let yt=0;yt<6;yt++){Lt=Ut[yt].mipmaps;for(let jt=0;jt<Lt.length;jt++){const ne=Lt[jt];E.format!==Ui?ae!==null?V?ht&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,ne.width,ne.height,ae,ne.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,ge,ne.width,ne.height,0,ne.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ht&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,ne.width,ne.height,ae,se,ne.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,ge,ne.width,ne.height,0,ae,se,ne.data)}}}else{if(Lt=E.mipmaps,V&&Tt){Lt.length>0&&zt++;const yt=$e(Ut[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ge,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Ft){V?ht&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ut[yt].width,Ut[yt].height,ae,se,Ut[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ge,Ut[yt].width,Ut[yt].height,0,ae,se,Ut[yt].data);for(let jt=0;jt<Lt.length;jt++){const sn=Lt[jt].image[yt].image;V?ht&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,sn.width,sn.height,ae,se,sn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,ge,sn.width,sn.height,0,ae,se,sn.data)}}else{V?ht&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ae,se,Ut[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ge,ae,se,Ut[yt]);for(let jt=0;jt<Lt.length;jt++){const ne=Lt[jt];V?ht&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,ae,se,ne.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,ge,ae,se,ne.image[yt])}}}v(E)&&w(o.TEXTURE_CUBE_MAP),wt.__version=Et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Jt(C,E,K,_t,Et,wt){const Ot=c.convert(K.format,K.colorSpace),ct=c.convert(K.type),ut=L(K.internalFormat,Ot,ct,K.normalized,K.colorSpace),Pt=s.get(E),Ft=s.get(K);if(Ft.__renderTarget=E,!Pt.__hasExternalTextures){const Ut=Math.max(1,E.width>>wt),Dt=Math.max(1,E.height>>wt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,wt,ut,Ut,Dt,E.depth,0,Ot,ct,null):i.texImage2D(Et,wt,ut,Ut,Dt,0,Ot,ct,null)}i.bindFramebuffer(o.FRAMEBUFFER,C),pe(E)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,Et,Ft.__webglTexture,0,an(E)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,Et,Ft.__webglTexture,wt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function je(C,E,K){if(o.bindRenderbuffer(o.RENDERBUFFER,C),E.depthBuffer){const _t=E.depthTexture,Et=_t&&_t.isDepthTexture?_t.type:null,wt=X(E.stencilBuffer,Et),Ot=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;pe(E)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,an(E),wt,E.width,E.height):K?o.renderbufferStorageMultisample(o.RENDERBUFFER,an(E),wt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,wt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ot,o.RENDERBUFFER,C)}else{const _t=E.textures;for(let Et=0;Et<_t.length;Et++){const wt=_t[Et],Ot=c.convert(wt.format,wt.colorSpace),ct=c.convert(wt.type),ut=L(wt.internalFormat,Ot,ct,wt.normalized,wt.colorSpace);pe(E)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,an(E),ut,E.width,E.height):K?o.renderbufferStorageMultisample(o.RENDERBUFFER,an(E),ut,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ut,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function he(C,E,K){const _t=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Et=s.get(E.depthTexture);if(Et.__renderTarget=E,(!Et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),_t){if(Et.__webglInit===void 0&&(Et.__webglInit=!0,E.depthTexture.addEventListener("dispose",I)),Et.__webglTexture===void 0){Et.__webglTexture=o.createTexture(),i.bindTexture(o.TEXTURE_CUBE_MAP,Et.__webglTexture),Nt(o.TEXTURE_CUBE_MAP,E.depthTexture);const Pt=c.convert(E.depthTexture.format),Ft=c.convert(E.depthTexture.type);let Ut;E.depthTexture.format===Ea?Ut=o.DEPTH_COMPONENT24:E.depthTexture.format===Is&&(Ut=o.DEPTH24_STENCIL8);for(let Dt=0;Dt<6;Dt++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ut,E.width,E.height,0,Pt,Ft,null)}}else ot(E.depthTexture,0);const wt=Et.__webglTexture,Ot=an(E),ct=_t?o.TEXTURE_CUBE_MAP_POSITIVE_X+K:o.TEXTURE_2D,ut=E.depthTexture.format===Is?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ea)pe(E)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ut,ct,wt,0,Ot):o.framebufferTexture2D(o.FRAMEBUFFER,ut,ct,wt,0);else if(E.depthTexture.format===Is)pe(E)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ut,ct,wt,0,Ot):o.framebufferTexture2D(o.FRAMEBUFFER,ut,ct,wt,0);else throw new Error("Unknown depthTexture format")}function Se(C){const E=s.get(C),K=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const _t=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){const Et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",Et)};_t.addEventListener("dispose",Et),E.__depthDisposeCallback=Et}E.__boundDepthTexture=_t}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let _t=0;_t<6;_t++)he(E.__webglFramebuffer[_t],C,_t);else{const _t=C.texture.mipmaps;_t&&_t.length>0?he(E.__webglFramebuffer[0],C,0):he(E.__webglFramebuffer,C,0)}else if(K){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=o.createRenderbuffer(),je(E.__webglDepthbuffer[_t],C,!1);else{const Et=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,wt)}}else{const _t=C.texture.mipmaps;if(_t&&_t.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),je(E.__webglDepthbuffer,C,!1);else{const Et=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,wt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Fe(C,E,K){const _t=s.get(C);E!==void 0&&Jt(_t.__webglFramebuffer,C,C.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),K!==void 0&&Se(C)}function ue(C){const E=C.texture,K=s.get(C),_t=s.get(E);C.addEventListener("dispose",b);const Et=C.textures,wt=C.isWebGLCubeRenderTarget===!0,Ot=Et.length>1;if(Ot||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=E.version,d.memory.textures++),wt){K.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[ct]=[];for(let ut=0;ut<E.mipmaps.length;ut++)K.__webglFramebuffer[ct][ut]=o.createFramebuffer()}else K.__webglFramebuffer[ct]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)K.__webglFramebuffer[ct]=o.createFramebuffer()}else K.__webglFramebuffer=o.createFramebuffer();if(Ot)for(let ct=0,ut=Et.length;ct<ut;ct++){const Pt=s.get(Et[ct]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=o.createTexture(),d.memory.textures++)}if(C.samples>0&&pe(C)===!1){K.__webglMultisampledFramebuffer=o.createFramebuffer(),K.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ct=0;ct<Et.length;ct++){const ut=Et[ct];K.__webglColorRenderbuffer[ct]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);const Pt=c.convert(ut.format,ut.colorSpace),Ft=c.convert(ut.type),Ut=L(ut.internalFormat,Pt,Ft,ut.normalized,ut.colorSpace,C.isXRRenderTarget===!0),Dt=an(C);o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,Ut,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ct,o.RENDERBUFFER,K.__webglColorRenderbuffer[ct])}o.bindRenderbuffer(o.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=o.createRenderbuffer(),je(K.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(wt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),Nt(o.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let ut=0;ut<E.mipmaps.length;ut++)Jt(K.__webglFramebuffer[ct][ut],C,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ut);else Jt(K.__webglFramebuffer[ct],C,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);v(E)&&w(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ot){for(let ct=0,ut=Et.length;ct<ut;ct++){const Pt=Et[ct],Ft=s.get(Pt);let Ut=o.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ut=C.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,Ft.__webglTexture),Nt(Ut,Pt),Jt(K.__webglFramebuffer,C,Pt,o.COLOR_ATTACHMENT0+ct,Ut,0),v(Pt)&&w(Ut)}i.unbindTexture()}else{let ct=o.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ct,_t.__webglTexture),Nt(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let ut=0;ut<E.mipmaps.length;ut++)Jt(K.__webglFramebuffer[ut],C,E,o.COLOR_ATTACHMENT0,ct,ut);else Jt(K.__webglFramebuffer,C,E,o.COLOR_ATTACHMENT0,ct,0);v(E)&&w(ct),i.unbindTexture()}C.depthBuffer&&Se(C)}function cn(C){const E=C.textures;for(let K=0,_t=E.length;K<_t;K++){const Et=E[K];if(v(Et)){const wt=P(C),Ot=s.get(Et).__webglTexture;i.bindTexture(wt,Ot),w(wt),i.unbindTexture()}}}const Ke=[],An=[];function W(C){if(C.samples>0){if(pe(C)===!1){const E=C.textures,K=C.width,_t=C.height;let Et=o.COLOR_BUFFER_BIT;const wt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=s.get(C),ct=E.length>1;if(ct)for(let Pt=0;Pt<E.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const ut=C.texture.mipmaps;ut&&ut.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),ct){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Pt]);const Ft=s.get(E[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ft,0)}o.blitFramebuffer(0,0,K,_t,0,0,K,_t,Et,o.NEAREST),m===!0&&(Ke.length=0,An.length=0,Ke.push(o.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ke.push(wt),An.push(wt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,An)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ke))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ct)for(let Pt=0;Pt<E.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Pt]);const Ft=s.get(E[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,Ft,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&m){const E=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function an(C){return Math.min(l.maxSamples,C.samples)}function pe(C){const E=s.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ke(C){const E=d.render.frame;x.get(C)!==E&&(x.set(C,E),C.update())}function Ct(C,E){const K=C.colorSpace,_t=C.format,Et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==kc&&K!==rs&&(Te.getTransfer(K)===Ve?(_t!==Ui||Et!==yi)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ae("WebGLTextures: Unsupported texture color space:",K)),E}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=ft,this.getTextureUnits=pt,this.setTextureUnits=j,this.setTexture2D=ot,this.setTexture2DArray=gt,this.setTexture3D=Mt,this.setTextureCube=U,this.rebindTextures=Fe,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=cn,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=pe,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function r2(o,e){function i(s,l=rs){let c;const d=Te.getTransfer(l);if(s===yi)return o.UNSIGNED_BYTE;if(s===Fh)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Ih)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ex)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===nx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===$_)return o.BYTE;if(s===tx)return o.SHORT;if(s===Ko)return o.UNSIGNED_SHORT;if(s===Ph)return o.INT;if(s===qi)return o.UNSIGNED_INT;if(s===Ni)return o.FLOAT;if(s===Ma)return o.HALF_FLOAT;if(s===ix)return o.ALPHA;if(s===ax)return o.RGB;if(s===Ui)return o.RGBA;if(s===Ea)return o.DEPTH_COMPONENT;if(s===Is)return o.DEPTH_STENCIL;if(s===Bh)return o.RED;if(s===zh)return o.RED_INTEGER;if(s===zs)return o.RG;if(s===Hh)return o.RG_INTEGER;if(s===Gh)return o.RGBA_INTEGER;if(s===Fc||s===Ic||s===Bc||s===zc)if(d===Ve)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Fc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ic)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===zc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Fc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ic)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Bc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===zc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Jd||s===$d||s===th||s===eh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Jd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===$d)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===th)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===eh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===nh||s===ih||s===ah||s===sh||s===rh||s===Gc||s===oh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===nh||s===ih)return d===Ve?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===ah)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===sh)return c.COMPRESSED_R11_EAC;if(s===rh)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Gc)return c.COMPRESSED_RG11_EAC;if(s===oh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===lh||s===ch||s===uh||s===fh||s===dh||s===hh||s===ph||s===mh||s===gh||s===_h||s===xh||s===vh||s===Sh||s===yh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===lh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ch)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===uh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===fh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===dh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===hh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ph)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===mh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===gh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===_h)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===xh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===vh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Sh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===yh)return d===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Mh||s===Eh||s===bh)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Mh)return d===Ve?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Eh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===bh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Th||s===Ah||s===Vc||s===Rh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Th)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Ah)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Vc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Rh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Qo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l2=`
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

}`;class c2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new mx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ji({vertexShader:o2,fragmentShader:l2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oi(new Zc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u2 extends Hs{constructor(e,i){super();const s=this;let l=null,c=1,d=null,p="local-floor",m=1,h=null,x=null,S=null,g=null,M=null,A=null;const D=typeof XRWebGLBinding<"u",y=new c2,v={},w=i.getContextAttributes();let P=null,L=null;const X=[],O=[],I=new Pe;let b=null;const F=new Si;F.viewport=new hn;const Z=new Si;Z.viewport=new hn;const G=[F,Z],J=new SM;let ft=null,pt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let St=X[rt];return St===void 0&&(St=new xd,X[rt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(rt){let St=X[rt];return St===void 0&&(St=new xd,X[rt]=St),St.getGripSpace()},this.getHand=function(rt){let St=X[rt];return St===void 0&&(St=new xd,X[rt]=St),St.getHandSpace()};function j(rt){const St=O.indexOf(rt.inputSource);if(St===-1)return;const bt=X[St];bt!==void 0&&(bt.update(rt.inputSource,rt.frame,h||d),bt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function N(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",N),l.removeEventListener("inputsourceschange",B);for(let rt=0;rt<X.length;rt++){const St=O[rt];St!==null&&(O[rt]=null,X[rt].disconnect(St))}ft=null,pt=null,y.reset();for(const rt in v)delete v[rt];e.setRenderTarget(P),M=null,g=null,S=null,l=null,L=null,Nt.stop(),s.isPresenting=!1,e.setPixelRatio(b),e.setSize(I.width,I.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){c=rt,s.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){p=rt,s.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||d},this.setReferenceSpace=function(rt){h=rt},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return S===null&&D&&(S=new XRWebGLBinding(l,i)),S},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(rt){if(l=rt,l!==null){if(P=e.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",N),l.addEventListener("inputsourceschange",B),w.xrCompatible!==!0&&await i.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(I),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Gt=null,ee=null;w.depth&&(ee=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,bt=w.stencil?Is:Ea,Gt=w.stencil?Qo:qi);const Jt={colorFormat:i.RGBA8,depthFormat:ee,scaleFactor:c};S=this.getBinding(),g=S.createProjectionLayer(Jt),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),L=new Wi(g.textureWidth,g.textureHeight,{format:Ui,type:yi,depthTexture:new zr(g.textureWidth,g.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const bt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,bt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Wi(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),h=null,d=await l.requestReferenceSpace(p),Nt.setContext(l),Nt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(rt){for(let St=0;St<rt.removed.length;St++){const bt=rt.removed[St],Gt=O.indexOf(bt);Gt>=0&&(O[Gt]=null,X[Gt].disconnect(bt))}for(let St=0;St<rt.added.length;St++){const bt=rt.added[St];let Gt=O.indexOf(bt);if(Gt===-1){for(let Jt=0;Jt<X.length;Jt++)if(Jt>=O.length){O.push(bt),Gt=Jt;break}else if(O[Jt]===null){O[Jt]=bt,Gt=Jt;break}if(Gt===-1)break}const ee=X[Gt];ee&&ee.connect(bt)}}const ot=new st,gt=new st;function Mt(rt,St,bt){ot.setFromMatrixPosition(St.matrixWorld),gt.setFromMatrixPosition(bt.matrixWorld);const Gt=ot.distanceTo(gt),ee=St.projectionMatrix.elements,Jt=bt.projectionMatrix.elements,je=ee[14]/(ee[10]-1),he=ee[14]/(ee[10]+1),Se=(ee[9]+1)/ee[5],Fe=(ee[9]-1)/ee[5],ue=(ee[8]-1)/ee[0],cn=(Jt[8]+1)/Jt[0],Ke=je*ue,An=je*cn,W=Gt/(-ue+cn),an=W*-ue;if(St.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(an),rt.translateZ(W),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),ee[10]===-1)rt.projectionMatrix.copy(St.projectionMatrix),rt.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{const pe=je+W,ke=he+W,Ct=Ke-an,$e=An+(Gt-an),C=Se*he/ke*pe,E=Fe*he/ke*pe;rt.projectionMatrix.makePerspective(Ct,$e,C,E,pe,ke),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function U(rt,St){St===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(St.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(l===null)return;let St=rt.near,bt=rt.far;y.texture!==null&&(y.depthNear>0&&(St=y.depthNear),y.depthFar>0&&(bt=y.depthFar)),J.near=Z.near=F.near=St,J.far=Z.far=F.far=bt,(ft!==J.near||pt!==J.far)&&(l.updateRenderState({depthNear:J.near,depthFar:J.far}),ft=J.near,pt=J.far),J.layers.mask=rt.layers.mask|6,F.layers.mask=J.layers.mask&-5,Z.layers.mask=J.layers.mask&-3;const Gt=rt.parent,ee=J.cameras;U(J,Gt);for(let Jt=0;Jt<ee.length;Jt++)U(ee[Jt],Gt);ee.length===2?Mt(J,F,Z):J.projectionMatrix.copy(F.projectionMatrix),Q(rt,J,Gt)};function Q(rt,St,bt){bt===null?rt.matrix.copy(St.matrixWorld):(rt.matrix.copy(bt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(St.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(St.projectionMatrix),rt.projectionMatrixInverse.copy(St.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Dh*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(g===null&&M===null))return m},this.setFoveation=function(rt){m=rt,g!==null&&(g.fixedFoveation=rt),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=rt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(J)},this.getCameraTexture=function(rt){return v[rt]};let vt=null;function At(rt,St){if(x=St.getViewerPose(h||d),A=St,x!==null){const bt=x.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let Gt=!1;bt.length!==J.cameras.length&&(J.cameras.length=0,Gt=!0);for(let he=0;he<bt.length;he++){const Se=bt[he];let Fe=null;if(M!==null)Fe=M.getViewport(Se);else{const cn=S.getViewSubImage(g,Se);Fe=cn.viewport,he===0&&(e.setRenderTargetTextures(L,cn.colorTexture,cn.depthStencilTexture),e.setRenderTarget(L))}let ue=G[he];ue===void 0&&(ue=new Si,ue.layers.enable(he),ue.viewport=new hn,G[he]=ue),ue.matrix.fromArray(Se.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Se.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),he===0&&(J.matrix.copy(ue.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Gt===!0&&J.cameras.push(ue)}const ee=l.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){S=s.getBinding();const he=S.getDepthInformation(bt[0]);he&&he.isValid&&he.texture&&y.init(he,l.renderState)}if(ee&&ee.includes("camera-access")&&D){e.state.unbindTexture(),S=s.getBinding();for(let he=0;he<bt.length;he++){const Se=bt[he].camera;if(Se){let Fe=v[Se];Fe||(Fe=new mx,v[Se]=Fe);const ue=S.getCameraImage(Se);Fe.sourceTexture=ue}}}}for(let bt=0;bt<X.length;bt++){const Gt=O[bt],ee=X[bt];Gt!==null&&ee!==void 0&&ee.update(Gt,St,h||d)}vt&&vt(rt,St),St.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:St}),A=null}const Nt=new vx;Nt.setAnimationLoop(At),this.setAnimationLoop=function(rt){vt=rt},this.dispose=function(){}}}const f2=new ln,Ax=new oe;Ax.set(-1,0,0,0,1,0,0,0,1);function d2(o,e){function i(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function s(y,v){v.color.getRGB(y.fogColor.value,gx(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function l(y,v,w,P,L){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?c(y,v):v.isMeshLambertMaterial?(c(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(c(y,v),S(y,v)):v.isMeshPhongMaterial?(c(y,v),x(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(c(y,v),g(y,v),v.isMeshPhysicalMaterial&&M(y,v,L)):v.isMeshMatcapMaterial?(c(y,v),A(y,v)):v.isMeshDepthMaterial?c(y,v):v.isMeshDistanceMaterial?(c(y,v),D(y,v)):v.isMeshNormalMaterial?c(y,v):v.isLineBasicMaterial?(d(y,v),v.isLineDashedMaterial&&p(y,v)):v.isPointsMaterial?m(y,v,w,P):v.isSpriteMaterial?h(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,i(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Zn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,i(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Zn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,i(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,i(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const w=e.get(v),P=w.envMap,L=w.envMapRotation;P&&(y.envMap.value=P,y.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(L)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Ax),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,y.aoMapTransform))}function d(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform))}function p(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function m(y,v,w,P){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*w,y.scale.value=P*.5,v.map&&(y.map.value=v.map,i(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function x(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function S(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function g(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,w){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Zn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,v){v.matcap&&(y.matcap.value=v.matcap)}function D(y,v){const w=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function h2(o,e,i,s){let l={},c={},d=[];const p=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,P){const L=P.program;s.uniformBlockBinding(w,L)}function h(w,P){let L=l[w.id];L===void 0&&(A(w),L=x(w),l[w.id]=L,w.addEventListener("dispose",y));const X=P.program;s.updateUBOMapping(w,X);const O=e.render.frame;c[w.id]!==O&&(g(w),c[w.id]=O)}function x(w){const P=S();w.__bindingPointIndex=P;const L=o.createBuffer(),X=w.__size,O=w.usage;return o.bindBuffer(o.UNIFORM_BUFFER,L),o.bufferData(o.UNIFORM_BUFFER,X,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,L),L}function S(){for(let w=0;w<p;w++)if(d.indexOf(w)===-1)return d.push(w),w;return Ae("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(w){const P=l[w.id],L=w.uniforms,X=w.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let O=0,I=L.length;O<I;O++){const b=Array.isArray(L[O])?L[O]:[L[O]];for(let F=0,Z=b.length;F<Z;F++){const G=b[F];if(M(G,O,F,X)===!0){const J=G.__offset,ft=Array.isArray(G.value)?G.value:[G.value];let pt=0;for(let j=0;j<ft.length;j++){const N=ft[j],B=D(N);typeof N=="number"||typeof N=="boolean"?(G.__data[0]=N,o.bufferSubData(o.UNIFORM_BUFFER,J+pt,G.__data)):N.isMatrix3?(G.__data[0]=N.elements[0],G.__data[1]=N.elements[1],G.__data[2]=N.elements[2],G.__data[3]=0,G.__data[4]=N.elements[3],G.__data[5]=N.elements[4],G.__data[6]=N.elements[5],G.__data[7]=0,G.__data[8]=N.elements[6],G.__data[9]=N.elements[7],G.__data[10]=N.elements[8],G.__data[11]=0):ArrayBuffer.isView(N)?G.__data.set(new N.constructor(N.buffer,N.byteOffset,G.__data.length)):(N.toArray(G.__data,pt),pt+=B.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,J,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(w,P,L,X){const O=w.value,I=P+"_"+L;if(X[I]===void 0)return typeof O=="number"||typeof O=="boolean"?X[I]=O:ArrayBuffer.isView(O)?X[I]=O.slice():X[I]=O.clone(),!0;{const b=X[I];if(typeof O=="number"||typeof O=="boolean"){if(b!==O)return X[I]=O,!0}else{if(ArrayBuffer.isView(O))return!0;if(b.equals(O)===!1)return b.copy(O),!0}}return!1}function A(w){const P=w.uniforms;let L=0;const X=16;for(let I=0,b=P.length;I<b;I++){const F=Array.isArray(P[I])?P[I]:[P[I]];for(let Z=0,G=F.length;Z<G;Z++){const J=F[Z],ft=Array.isArray(J.value)?J.value:[J.value];for(let pt=0,j=ft.length;pt<j;pt++){const N=ft[pt],B=D(N),ot=L%X,gt=ot%B.boundary,Mt=ot+gt;L+=gt,Mt!==0&&X-Mt<B.storage&&(L+=X-Mt),J.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=L,L+=B.storage}}}const O=L%X;return O>0&&(L+=X-O),w.__size=L,w.__cache={},this}function D(w){const P={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(P.boundary=4,P.storage=4):w.isVector2?(P.boundary=8,P.storage=8):w.isVector3||w.isColor?(P.boundary=16,P.storage=12):w.isVector4?(P.boundary=16,P.storage=16):w.isMatrix3?(P.boundary=48,P.storage=48):w.isMatrix4?(P.boundary=64,P.storage=64):w.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(P.boundary=16,P.storage=w.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",w),P}function y(w){const P=w.target;P.removeEventListener("dispose",y);const L=d.indexOf(P.__bindingPointIndex);d.splice(L,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function v(){for(const w in l)o.deleteBuffer(l[w]);d=[],l={},c={}}return{bind:m,update:h,dispose:v}}const p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gi=null;function m2(){return Gi===null&&(Gi=new dx(p2,16,16,zs,Ma),Gi.name="DFG_LUT",Gi.minFilter=Bn,Gi.magFilter=Bn,Gi.wrapS=xa,Gi.wrapT=xa,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}class g2{constructor(e={}){const{canvas:i=O1(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:g=!1,outputBufferType:M=yi}=e;this.isWebGLRenderer=!0;let A;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=s.getContextAttributes().alpha}else A=d;const D=M,y=new Set([Gh,Hh,zh]),v=new Set([yi,qi,Ko,Qo,Fh,Ih]),w=new Uint32Array(4),P=new Int32Array(4),L=new st;let X=null,O=null;const I=[],b=[];let F=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const Z=this;let G=!1,J=null;this._outputColorSpace=vi;let ft=0,pt=0,j=null,N=-1,B=null;const ot=new hn,gt=new hn;let Mt=null;const U=new Re(0);let Q=0,vt=i.width,At=i.height,Nt=1,rt=null,St=null;const bt=new hn(0,0,vt,At),Gt=new hn(0,0,vt,At);let ee=!1;const Jt=new hx;let je=!1,he=!1;const Se=new ln,Fe=new st,ue=new hn,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function An(){return j===null?Nt:1}let W=s;function an(T,q){return i.getContext(T,q)}try{const T={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:x,failIfMajorPerformanceCaveat:S};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Oh}`),i.addEventListener("webglcontextlost",yt,!1),i.addEventListener("webglcontextrestored",jt,!1),i.addEventListener("webglcontextcreationerror",ne,!1),W===null){const q="webgl2";if(W=an(q,T),W===null)throw an(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Ae("WebGLRenderer: "+T.message),T}let pe,ke,Ct,$e,C,E,K,_t,Et,wt,Ot,ct,ut,Pt,Ft,Ut,Dt,ae,se,ge,V,Tt,ht;function zt(){pe=new mT(W),pe.init(),V=new r2(W,pe),ke=new oT(W,pe,e,V),Ct=new a2(W,pe),ke.reversedDepthBuffer&&g&&Ct.buffers.depth.setReversed(!0),$e=new xT(W),C=new XA,E=new s2(W,pe,Ct,C,ke,V,$e),K=new pT(Z),_t=new MM(W),Tt=new sT(W,_t),Et=new gT(W,_t,$e,Tt),wt=new ST(W,Et,_t,Tt,$e),ae=new vT(W,ke,E),Ft=new lT(C),Ot=new kA(Z,K,pe,ke,Tt,Ft),ct=new d2(Z,C),ut=new qA,Pt=new JA(pe),Dt=new aT(Z,K,Ct,wt,A,m),Ut=new i2(Z,wt,ke),ht=new h2(W,$e,ke,Ct),se=new rT(W,pe,$e),ge=new _T(W,pe,$e),$e.programs=Ot.programs,Z.capabilities=ke,Z.extensions=pe,Z.properties=C,Z.renderLists=ut,Z.shadowMap=Ut,Z.state=Ct,Z.info=$e}zt(),D!==yi&&(F=new MT(D,i.width,i.height,l,c));const Lt=new u2(Z,W);this.xr=Lt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const T=pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(T){T!==void 0&&(Nt=T,this.setSize(vt,At,!1))},this.getSize=function(T){return T.set(vt,At)},this.setSize=function(T,q,it=!0){if(Lt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=T,At=q,i.width=Math.floor(T*Nt),i.height=Math.floor(q*Nt),it===!0&&(i.style.width=T+"px",i.style.height=q+"px"),F!==null&&F.setSize(i.width,i.height),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(vt*Nt,At*Nt).floor()},this.setDrawingBufferSize=function(T,q,it){vt=T,At=q,Nt=it,i.width=Math.floor(T*it),i.height=Math.floor(q*it),this.setViewport(0,0,T,q)},this.setEffects=function(T){if(D===yi){Ae("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let q=0;q<T.length;q++)if(T[q].isOutputPass===!0){ie("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(bt)},this.setViewport=function(T,q,it,et){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,q,it,et),Ct.viewport(ot.copy(bt).multiplyScalar(Nt).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,q,it,et){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,q,it,et),Ct.scissor(gt.copy(Gt).multiplyScalar(Nt).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(T){Ct.setScissorTest(ee=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){St=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,it=!0){let et=0;if(T){let nt=!1;if(j!==null){const Bt=j.texture.format;nt=y.has(Bt)}if(nt){const Bt=j.texture.type,kt=v.has(Bt),It=Dt.getClearColor(),Wt=Dt.getClearAlpha(),Xt=It.r,Kt=It.g,le=It.b;kt?(w[0]=Xt,w[1]=Kt,w[2]=le,w[3]=Wt,W.clearBufferuiv(W.COLOR,0,w)):(P[0]=Xt,P[1]=Kt,P[2]=le,P[3]=Wt,W.clearBufferiv(W.COLOR,0,P))}else et|=W.COLOR_BUFFER_BIT}q&&(et|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(et|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&W.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),J=T},this.dispose=function(){i.removeEventListener("webglcontextlost",yt,!1),i.removeEventListener("webglcontextrestored",jt,!1),i.removeEventListener("webglcontextcreationerror",ne,!1),Dt.dispose(),ut.dispose(),Pt.dispose(),C.dispose(),K.dispose(),wt.dispose(),Tt.dispose(),ht.dispose(),Ot.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Wr),Lt.removeEventListener("sessionend",qr),Ln.stop()};function yt(T){T.preventDefault(),jg("WebGLRenderer: Context Lost."),G=!0}function jt(){jg("WebGLRenderer: Context Restored."),G=!1;const T=$e.autoReset,q=Ut.enabled,it=Ut.autoUpdate,et=Ut.needsUpdate,nt=Ut.type;zt(),$e.autoReset=T,Ut.enabled=q,Ut.autoUpdate=it,Ut.needsUpdate=et,Ut.type=nt}function ne(T){Ae("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function sn(T){const q=T.target;q.removeEventListener("dispose",sn),Ue(q)}function Ue(T){ci(T),C.remove(T)}function ci(T){const q=C.get(T).programs;q!==void 0&&(q.forEach(function(it){Ot.releaseProgram(it)}),T.isShaderMaterial&&Ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,it,et,nt,Bt){q===null&&(q=cn);const kt=nt.isMesh&&nt.matrixWorld.determinant()<0,It=Ra(T,q,it,et,nt);Ct.setMaterial(et,kt);let Wt=it.index,Xt=1;if(et.wireframe===!0){if(Wt=Et.getWireframeAttribute(it),Wt===void 0)return;Xt=2}const Kt=it.drawRange,le=it.attributes.position;let Zt=Kt.start*Xt,we=(Kt.start+Kt.count)*Xt;Bt!==null&&(Zt=Math.max(Zt,Bt.start*Xt),we=Math.min(we,(Bt.start+Bt.count)*Xt)),Wt!==null?(Zt=Math.max(Zt,0),we=Math.min(we,Wt.count)):le!=null&&(Zt=Math.max(Zt,0),we=Math.min(we,le.count));const tn=we-Zt;if(tn<0||tn===1/0)return;Tt.setup(nt,et,It,it,Wt);let Ye,Ie=se;if(Wt!==null&&(Ye=_t.get(Wt),Ie=ge,Ie.setIndex(Ye)),nt.isMesh)et.wireframe===!0?(Ct.setLineWidth(et.wireframeLinewidth*An()),Ie.setMode(W.LINES)):Ie.setMode(W.TRIANGLES);else if(nt.isLine){let Be=et.linewidth;Be===void 0&&(Be=1),Ct.setLineWidth(Be*An()),nt.isLineSegments?Ie.setMode(W.LINES):nt.isLineLoop?Ie.setMode(W.LINE_LOOP):Ie.setMode(W.LINE_STRIP)}else nt.isPoints?Ie.setMode(W.POINTS):nt.isSprite&&Ie.setMode(W.TRIANGLES);if(nt.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ie.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Be=nt._multiDrawStarts,Vt=nt._multiDrawCounts,On=nt._multiDrawCount,_e=Wt?_t.get(Wt).bytesPerElement:1,Sn=C.get(et).currentProgram.getUniforms();for(let Jn=0;Jn<On;Jn++)Sn.setValue(W,"_gl_DrawID",Jn),Ie.render(Be[Jn]/_e,Vt[Jn])}else if(nt.isInstancedMesh)Ie.renderInstances(Zt,tn,nt.count);else if(it.isInstancedBufferGeometry){const Be=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Vt=Math.min(it.instanceCount,Be);Ie.renderInstances(Zt,tn,Vt)}else Ie.render(Zt,tn)};function Qn(T,q,it){T.transparent===!0&&T.side===_a&&T.forceSinglePass===!1?(T.side=Zn,T.needsUpdate=!0,Vs(T,q,it),T.side=ls,T.needsUpdate=!0,Vs(T,q,it),T.side=_a):Vs(T,q,it)}this.compile=function(T,q,it=null){it===null&&(it=T),O=Pt.get(it),O.init(q),b.push(O),it.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(O.pushLight(nt),nt.castShadow&&O.pushShadow(nt))}),T!==it&&T.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(O.pushLight(nt),nt.castShadow&&O.pushShadow(nt))}),O.setupLights();const et=new Set;return T.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const Bt=nt.material;if(Bt)if(Array.isArray(Bt))for(let kt=0;kt<Bt.length;kt++){const It=Bt[kt];Qn(It,it,nt),et.add(It)}else Qn(Bt,it,nt),et.add(Bt)}),O=b.pop(),et},this.compileAsync=function(T,q,it=null){const et=this.compile(T,q,it);return new Promise(nt=>{function Bt(){if(et.forEach(function(kt){C.get(kt).currentProgram.isReady()&&et.delete(kt)}),et.size===0){nt(T);return}setTimeout(Bt,10)}pe.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let us=null;function Xr(T){us&&us(T)}function Wr(){Ln.stop()}function qr(){Ln.start()}const Ln=new vx;Ln.setAnimationLoop(Xr),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(T){us=T,Lt.setAnimationLoop(T),T===null?Ln.stop():Ln.start()},Lt.addEventListener("sessionstart",Wr),Lt.addEventListener("sessionend",qr),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){Ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;J!==null&&J.renderStart(T,q);const it=Lt.enabled===!0&&Lt.isPresenting===!0,et=F!==null&&(j===null||it)&&F.begin(Z,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(q),q=Lt.getCamera()),T.isScene===!0&&T.onBeforeRender(Z,T,q,j),O=Pt.get(T,b.length),O.init(q),O.state.textureUnits=E.getTextureUnits(),b.push(O),Se.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Jt.setFromProjectionMatrix(Se,ki,q.reversedDepth),he=this.localClippingEnabled,je=Ft.init(this.clippingPlanes,he),X=ut.get(T,I.length),X.init(),I.push(X),Lt.enabled===!0&&Lt.isPresenting===!0){const kt=Z.xr.getDepthSensingMesh();kt!==null&&un(kt,q,-1/0,Z.sortObjects)}un(T,q,0,Z.sortObjects),X.finish(),Z.sortObjects===!0&&X.sort(rt,St),Ke=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,Ke&&Dt.addToRenderList(X,T),this.info.render.frame++,je===!0&&Ft.beginShadows();const nt=O.state.shadowsArray;if(Ut.render(nt,T,q),je===!0&&Ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(et&&F.hasRenderPass())===!1){const kt=X.opaque,It=X.transmissive;if(O.setupLights(),q.isArrayCamera){const Wt=q.cameras;if(It.length>0)for(let Xt=0,Kt=Wt.length;Xt<Kt;Xt++){const le=Wt[Xt];Yi(kt,It,T,le)}Ke&&Dt.render(T);for(let Xt=0,Kt=Wt.length;Xt<Kt;Xt++){const le=Wt[Xt];Rn(X,T,le,le.viewport)}}else It.length>0&&Yi(kt,It,T,q),Ke&&Dt.render(T),Rn(X,T,q)}j!==null&&pt===0&&(E.updateMultisampleRenderTarget(j),E.updateRenderTargetMipmap(j)),et&&F.end(Z),T.isScene===!0&&T.onAfterRender(Z,T,q),Tt.resetDefaultState(),N=-1,B=null,b.pop(),b.length>0?(O=b[b.length-1],E.setTextureUnits(O.state.textureUnits),je===!0&&Ft.setGlobalState(Z.clippingPlanes,O.state.camera)):O=null,I.pop(),I.length>0?X=I[I.length-1]:X=null,J!==null&&J.renderEnd()};function un(T,q,it,et){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLightProbeGrid)O.pushLightProbeGrid(T);else if(T.isLight)O.pushLight(T),T.castShadow&&O.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Jt.intersectsSprite(T)){et&&ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);const kt=wt.update(T),It=T.material;It.visible&&X.push(T,kt,It,it,ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Jt.intersectsObject(T))){const kt=wt.update(T),It=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ue.copy(T.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ue.copy(kt.boundingSphere.center)),ue.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(It)){const Wt=kt.groups;for(let Xt=0,Kt=Wt.length;Xt<Kt;Xt++){const le=Wt[Xt],Zt=It[le.materialIndex];Zt&&Zt.visible&&X.push(T,kt,Zt,it,ue.z,le)}}else It.visible&&X.push(T,kt,It,it,ue.z,null)}}const Bt=T.children;for(let kt=0,It=Bt.length;kt<It;kt++)un(Bt[kt],q,it,et)}function Rn(T,q,it,et){const{opaque:nt,transmissive:Bt,transparent:kt}=T;O.setupLightsView(it),je===!0&&Ft.setGlobalState(Z.clippingPlanes,it),et&&Ct.viewport(ot.copy(et)),nt.length>0&&Ta(nt,q,it),Bt.length>0&&Ta(Bt,q,it),kt.length>0&&Ta(kt,q,it),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Yi(T,q,it,et){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[et.id]===void 0){const Zt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[et.id]=new Wi(1,1,{generateMipmaps:!0,type:Zt?Ma:yi,minFilter:Fs,samples:Math.max(4,ke.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace})}const Bt=O.state.transmissionRenderTarget[et.id],kt=et.viewport||ot;Bt.setSize(kt.z*Z.transmissionResolutionScale,kt.w*Z.transmissionResolutionScale);const It=Z.getRenderTarget(),Wt=Z.getActiveCubeFace(),Xt=Z.getActiveMipmapLevel();Z.setRenderTarget(Bt),Z.getClearColor(U),Q=Z.getClearAlpha(),Q<1&&Z.setClearColor(16777215,.5),Z.clear(),Ke&&Dt.render(it);const Kt=Z.toneMapping;Z.toneMapping=Xi;const le=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),O.setupLightsView(et),je===!0&&Ft.setGlobalState(Z.clippingPlanes,et),Ta(T,it,et),E.updateMultisampleRenderTarget(Bt),E.updateRenderTargetMipmap(Bt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let we=0,tn=q.length;we<tn;we++){const Ye=q[we],{object:Ie,geometry:Be,material:Vt,group:On}=Ye;if(Vt.side===_a&&Ie.layers.test(et.layers)){const _e=Vt.side;Vt.side=Zn,Vt.needsUpdate=!0,el(Ie,it,et,Be,Vt,On),Vt.side=_e,Vt.needsUpdate=!0,Zt=!0}}Zt===!0&&(E.updateMultisampleRenderTarget(Bt),E.updateRenderTargetMipmap(Bt))}Z.setRenderTarget(It,Wt,Xt),Z.setClearColor(U,Q),le!==void 0&&(et.viewport=le),Z.toneMapping=Kt}function Ta(T,q,it){const et=q.isScene===!0?q.overrideMaterial:null;for(let nt=0,Bt=T.length;nt<Bt;nt++){const kt=T[nt],{object:It,geometry:Wt,group:Xt}=kt;let Kt=kt.material;Kt.allowOverride===!0&&et!==null&&(Kt=et),It.layers.test(it.layers)&&el(It,q,it,Wt,Kt,Xt)}}function el(T,q,it,et,nt,Bt){T.onBeforeRender(Z,q,it,et,nt,Bt),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),nt.onBeforeRender(Z,q,it,et,T,Bt),nt.transparent===!0&&nt.side===_a&&nt.forceSinglePass===!1?(nt.side=Zn,nt.needsUpdate=!0,Z.renderBufferDirect(it,q,et,nt,T,Bt),nt.side=ls,nt.needsUpdate=!0,Z.renderBufferDirect(it,q,et,nt,T,Bt),nt.side=_a):Z.renderBufferDirect(it,q,et,nt,T,Bt),T.onAfterRender(Z,q,it,et,nt,Bt)}function Vs(T,q,it){q.isScene!==!0&&(q=cn);const et=C.get(T),nt=O.state.lights,Bt=O.state.shadowsArray,kt=nt.state.version,It=Ot.getParameters(T,nt.state,Bt,q,it,O.state.lightProbeGridArray),Wt=Ot.getProgramCacheKey(It);let Xt=et.programs;et.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?q.environment:null,et.fog=q.fog;const Kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;et.envMap=K.get(T.envMap||et.environment,Kt),et.envMapRotation=et.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",sn),Xt=new Map,et.programs=Xt);let le=Xt.get(Wt);if(le!==void 0){if(et.currentProgram===le&&et.lightsStateVersion===kt)return Aa(T,It),le}else It.uniforms=Ot.getUniforms(T),J!==null&&T.isNodeMaterial&&J.build(T,it,It),T.onBeforeCompile(It,Z),le=Ot.acquireProgram(It,Wt),Xt.set(Wt,le),et.uniforms=It.uniforms;const Zt=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Zt.clippingPlanes=Ft.uniform),Aa(T,It),et.needsLights=fs(T),et.lightsStateVersion=kt,et.needsLights&&(Zt.ambientLightColor.value=nt.state.ambient,Zt.lightProbe.value=nt.state.probe,Zt.directionalLights.value=nt.state.directional,Zt.directionalLightShadows.value=nt.state.directionalShadow,Zt.spotLights.value=nt.state.spot,Zt.spotLightShadows.value=nt.state.spotShadow,Zt.rectAreaLights.value=nt.state.rectArea,Zt.ltc_1.value=nt.state.rectAreaLTC1,Zt.ltc_2.value=nt.state.rectAreaLTC2,Zt.pointLights.value=nt.state.point,Zt.pointLightShadows.value=nt.state.pointShadow,Zt.hemisphereLights.value=nt.state.hemi,Zt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=nt.state.spotLightMatrix,Zt.spotLightMap.value=nt.state.spotLightMap,Zt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.lightProbeGrid=O.state.lightProbeGridArray.length>0,et.currentProgram=le,et.uniformsList=null,le}function jr(T){if(T.uniformsList===null){const q=T.currentProgram.getUniforms();T.uniformsList=Hc.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function Aa(T,q){const it=C.get(T);it.outputColorSpace=q.outputColorSpace,it.batching=q.batching,it.batchingColor=q.batchingColor,it.instancing=q.instancing,it.instancingColor=q.instancingColor,it.instancingMorph=q.instancingMorph,it.skinning=q.skinning,it.morphTargets=q.morphTargets,it.morphNormals=q.morphNormals,it.morphColors=q.morphColors,it.morphTargetsCount=q.morphTargetsCount,it.numClippingPlanes=q.numClippingPlanes,it.numIntersection=q.numClipIntersection,it.vertexAlphas=q.vertexAlphas,it.vertexTangents=q.vertexTangents,it.toneMapping=q.toneMapping}function Yr(T,q){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;L.setFromMatrixPosition(q.matrixWorld);for(let it=0,et=T.length;it<et;it++){const nt=T[it];if(nt.texture!==null&&nt.boundingBox.containsPoint(L))return nt}return null}function Ra(T,q,it,et,nt){q.isScene!==!0&&(q=cn),E.resetTextureUnits();const Bt=q.fog,kt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?q.environment:null,It=j===null?Z.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Te.workingColorSpace,Wt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Xt=K.get(et.envMap||kt,Wt),Kt=et.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,le=!!it.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Zt=!!it.morphAttributes.position,we=!!it.morphAttributes.normal,tn=!!it.morphAttributes.color;let Ye=Xi;et.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ye=Z.toneMapping);const Ie=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Be=Ie!==void 0?Ie.length:0,Vt=C.get(et),On=O.state.lights;if(je===!0&&(he===!0||T!==B)){const Oe=T===B&&et.id===N;Ft.setState(et,T,Oe)}let _e=!1;et.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==On.state.version||Vt.outputColorSpace!==It||nt.isBatchedMesh&&Vt.batching===!1||!nt.isBatchedMesh&&Vt.batching===!0||nt.isBatchedMesh&&Vt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Vt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Vt.instancing===!1||!nt.isInstancedMesh&&Vt.instancing===!0||nt.isSkinnedMesh&&Vt.skinning===!1||!nt.isSkinnedMesh&&Vt.skinning===!0||nt.isInstancedMesh&&Vt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Vt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Vt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Vt.instancingMorph===!1&&nt.morphTexture!==null||Vt.envMap!==Xt||et.fog===!0&&Vt.fog!==Bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Ft.numPlanes||Vt.numIntersection!==Ft.numIntersection)||Vt.vertexAlphas!==Kt||Vt.vertexTangents!==le||Vt.morphTargets!==Zt||Vt.morphNormals!==we||Vt.morphColors!==tn||Vt.toneMapping!==Ye||Vt.morphTargetsCount!==Be||!!Vt.lightProbeGrid!=O.state.lightProbeGridArray.length>0)&&(_e=!0):(_e=!0,Vt.__version=et.version);let Sn=Vt.currentProgram;_e===!0&&(Sn=Vs(et,q,nt),J&&et.isNodeMaterial&&J.onUpdateProgram(et,Sn,Vt));let Jn=!1,Mi=!1,$n=!1;const ze=Sn.getUniforms(),en=Vt.uniforms;if(Ct.useProgram(Sn.program)&&(Jn=!0,Mi=!0,$n=!0),et.id!==N&&(N=et.id,Mi=!0),Vt.needsLights){const Oe=Yr(O.state.lightProbeGridArray,nt);Vt.lightProbeGrid!==Oe&&(Vt.lightProbeGrid=Oe,Mi=!0)}if(Jn||B!==T){Ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ze.setValue(W,"projectionMatrix",T.projectionMatrix),ze.setValue(W,"viewMatrix",T.matrixWorldInverse);const Pi=ze.map.cameraPosition;Pi!==void 0&&Pi.setValue(W,Fe.setFromMatrixPosition(T.matrixWorld)),ke.logarithmicDepthBuffer&&ze.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ze.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,Mi=!0,$n=!0)}if(Vt.needsLights&&(On.state.directionalShadowMap.length>0&&ze.setValue(W,"directionalShadowMap",On.state.directionalShadowMap,E),On.state.spotShadowMap.length>0&&ze.setValue(W,"spotShadowMap",On.state.spotShadowMap,E),On.state.pointShadowMap.length>0&&ze.setValue(W,"pointShadowMap",On.state.pointShadowMap,E)),nt.isSkinnedMesh){ze.setOptional(W,nt,"bindMatrix"),ze.setOptional(W,nt,"bindMatrixInverse");const Oe=nt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ze.setValue(W,"boneTexture",Oe.boneTexture,E))}nt.isBatchedMesh&&(ze.setOptional(W,nt,"batchingTexture"),ze.setValue(W,"batchingTexture",nt._matricesTexture,E),ze.setOptional(W,nt,"batchingIdTexture"),ze.setValue(W,"batchingIdTexture",nt._indirectTexture,E),ze.setOptional(W,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ze.setValue(W,"batchingColorTexture",nt._colorsTexture,E));const Ei=it.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&ae.update(nt,it,Sn),(Mi||Vt.receiveShadow!==nt.receiveShadow)&&(Vt.receiveShadow=nt.receiveShadow,ze.setValue(W,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&q.environment!==null&&(en.envMapIntensity.value=q.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=m2()),Mi){if(ze.setValue(W,"toneMappingExposure",Z.toneMappingExposure),Vt.needsLights&&Ca(en,$n),Bt&&et.fog===!0&&ct.refreshFogUniforms(en,Bt),ct.refreshMaterialUniforms(en,et,Nt,At,O.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.lightProbeGrid){const Oe=Vt.lightProbeGrid;en.probesSH.value=Oe.texture,en.probesMin.value.copy(Oe.boundingBox.min),en.probesMax.value.copy(Oe.boundingBox.max),en.probesResolution.value.copy(Oe.resolution)}Hc.upload(W,jr(Vt),en,E)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Hc.upload(W,jr(Vt),en,E),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ze.setValue(W,"center",nt.center),ze.setValue(W,"modelViewMatrix",nt.modelViewMatrix),ze.setValue(W,"normalMatrix",nt.normalMatrix),ze.setValue(W,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){const Oe=et.uniformsGroups;for(let Pi=0,Da=Oe.length;Pi<Da;Pi++){const ds=Oe[Pi];ht.update(ds,Sn),ht.bind(ds,Sn)}}return Sn}function Ca(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function fs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return pt},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,q,it){const et=C.get(T);et.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),C.get(T.texture).__webglTexture=q,C.get(T.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:it,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){const it=C.get(T);it.__webglFramebuffer=q,it.__useDefaultFramebuffer=q===void 0};const wa=W.createFramebuffer();this.setRenderTarget=function(T,q=0,it=0){j=T,ft=q,pt=it;let et=null,nt=!1,Bt=!1;if(T){const It=C.get(T);if(It.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(W.FRAMEBUFFER,It.__webglFramebuffer),ot.copy(T.viewport),gt.copy(T.scissor),Mt=T.scissorTest,Ct.viewport(ot),Ct.scissor(gt),Ct.setScissorTest(Mt),N=-1;return}else if(It.__webglFramebuffer===void 0)E.setupRenderTarget(T);else if(It.__hasExternalTextures)E.rebindTextures(T,C.get(T.texture).__webglTexture,C.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Kt=T.depthTexture;if(It.__boundDepthTexture!==Kt){if(Kt!==null&&C.has(Kt)&&(T.width!==Kt.image.width||T.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(T)}}const Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Bt=!0);const Xt=C.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[q])?et=Xt[q][it]:et=Xt[q],nt=!0):T.samples>0&&E.useMultisampledRTT(T)===!1?et=C.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?et=Xt[it]:et=Xt,ot.copy(T.viewport),gt.copy(T.scissor),Mt=T.scissorTest}else ot.copy(bt).multiplyScalar(Nt).floor(),gt.copy(Gt).multiplyScalar(Nt).floor(),Mt=ee;if(it!==0&&(et=wa),Ct.bindFramebuffer(W.FRAMEBUFFER,et)&&Ct.drawBuffers(T,et),Ct.viewport(ot),Ct.scissor(gt),Ct.setScissorTest(Mt),nt){const It=C.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,It.__webglTexture,it)}else if(Bt){const It=q;for(let Wt=0;Wt<T.textures.length;Wt++){const Xt=C.get(T.textures[Wt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Wt,Xt.__webglTexture,it,It)}}else if(T!==null&&it!==0){const It=C.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,it)}N=-1},this.readRenderTargetPixels=function(T,q,it,et,nt,Bt,kt,It=0){if(!(T&&T.isWebGLRenderTarget)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=C.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Wt=Wt[kt]),Wt){Ct.bindFramebuffer(W.FRAMEBUFFER,Wt);try{const Xt=T.textures[It],Kt=Xt.format,le=Xt.type;if(T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It),!ke.textureFormatReadable(Kt)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(le)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-et&&it>=0&&it<=T.height-nt&&W.readPixels(q,it,et,nt,V.convert(Kt),V.convert(le),Bt)}finally{const Xt=j!==null?C.get(j).__webglFramebuffer:null;Ct.bindFramebuffer(W.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,q,it,et,nt,Bt,kt,It=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=C.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Wt=Wt[kt]),Wt)if(q>=0&&q<=T.width-et&&it>=0&&it<=T.height-nt){Ct.bindFramebuffer(W.FRAMEBUFFER,Wt);const Xt=T.textures[It],Kt=Xt.format,le=Xt.type;if(T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It),!ke.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Zt),W.bufferData(W.PIXEL_PACK_BUFFER,Bt.byteLength,W.STREAM_READ),W.readPixels(q,it,et,nt,V.convert(Kt),V.convert(le),0);const we=j!==null?C.get(j).__webglFramebuffer:null;Ct.bindFramebuffer(W.FRAMEBUFFER,we);const tn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await P1(W,tn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Zt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Bt),W.deleteBuffer(Zt),W.deleteSync(tn),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,it=0){const et=Math.pow(2,-it),nt=Math.floor(T.image.width*et),Bt=Math.floor(T.image.height*et),kt=q!==null?q.x:0,It=q!==null?q.y:0;E.setTexture2D(T,0),W.copyTexSubImage2D(W.TEXTURE_2D,it,0,0,kt,It,nt,Bt),Ct.unbindTexture()};const pn=W.createFramebuffer(),nl=W.createFramebuffer();this.copyTextureToTexture=function(T,q,it=null,et=null,nt=0,Bt=0){let kt,It,Wt,Xt,Kt,le,Zt,we,tn;const Ye=T.isCompressedTexture?T.mipmaps[Bt]:T.image;if(it!==null)kt=it.max.x-it.min.x,It=it.max.y-it.min.y,Wt=it.isBox3?it.max.z-it.min.z:1,Xt=it.min.x,Kt=it.min.y,le=it.isBox3?it.min.z:0;else{const en=Math.pow(2,-nt);kt=Math.floor(Ye.width*en),It=Math.floor(Ye.height*en),T.isDataArrayTexture?Wt=Ye.depth:T.isData3DTexture?Wt=Math.floor(Ye.depth*en):Wt=1,Xt=0,Kt=0,le=0}et!==null?(Zt=et.x,we=et.y,tn=et.z):(Zt=0,we=0,tn=0);const Ie=V.convert(q.format),Be=V.convert(q.type);let Vt;q.isData3DTexture?(E.setTexture3D(q,0),Vt=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(E.setTexture2DArray(q,0),Vt=W.TEXTURE_2D_ARRAY):(E.setTexture2D(q,0),Vt=W.TEXTURE_2D),Ct.activeTexture(W.TEXTURE0),Ct.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),Ct.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ct.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);const On=Ct.getParameter(W.UNPACK_ROW_LENGTH),_e=Ct.getParameter(W.UNPACK_IMAGE_HEIGHT),Sn=Ct.getParameter(W.UNPACK_SKIP_PIXELS),Jn=Ct.getParameter(W.UNPACK_SKIP_ROWS),Mi=Ct.getParameter(W.UNPACK_SKIP_IMAGES);Ct.pixelStorei(W.UNPACK_ROW_LENGTH,Ye.width),Ct.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ye.height),Ct.pixelStorei(W.UNPACK_SKIP_PIXELS,Xt),Ct.pixelStorei(W.UNPACK_SKIP_ROWS,Kt),Ct.pixelStorei(W.UNPACK_SKIP_IMAGES,le);const $n=T.isDataArrayTexture||T.isData3DTexture,ze=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){const en=C.get(T),Ei=C.get(q),Oe=C.get(en.__renderTarget),Pi=C.get(Ei.__renderTarget);Ct.bindFramebuffer(W.READ_FRAMEBUFFER,Oe.__webglFramebuffer),Ct.bindFramebuffer(W.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Da=0;Da<Wt;Da++)$n&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,C.get(T).__webglTexture,nt,le+Da),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,C.get(q).__webglTexture,Bt,tn+Da)),W.blitFramebuffer(Xt,Kt,kt,It,Zt,we,kt,It,W.DEPTH_BUFFER_BIT,W.NEAREST);Ct.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(nt!==0||T.isRenderTargetTexture||C.has(T)){const en=C.get(T),Ei=C.get(q);Ct.bindFramebuffer(W.READ_FRAMEBUFFER,pn),Ct.bindFramebuffer(W.DRAW_FRAMEBUFFER,nl);for(let Oe=0;Oe<Wt;Oe++)$n?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,en.__webglTexture,nt,le+Oe):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,en.__webglTexture,nt),ze?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ei.__webglTexture,Bt,tn+Oe):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ei.__webglTexture,Bt),nt!==0?W.blitFramebuffer(Xt,Kt,kt,It,Zt,we,kt,It,W.COLOR_BUFFER_BIT,W.NEAREST):ze?W.copyTexSubImage3D(Vt,Bt,Zt,we,tn+Oe,Xt,Kt,kt,It):W.copyTexSubImage2D(Vt,Bt,Zt,we,Xt,Kt,kt,It);Ct.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ze?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Vt,Bt,Zt,we,tn,kt,It,Wt,Ie,Be,Ye.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,Bt,Zt,we,tn,kt,It,Wt,Ie,Ye.data):W.texSubImage3D(Vt,Bt,Zt,we,tn,kt,It,Wt,Ie,Be,Ye):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Bt,Zt,we,kt,It,Ie,Be,Ye.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Bt,Zt,we,Ye.width,Ye.height,Ie,Ye.data):W.texSubImage2D(W.TEXTURE_2D,Bt,Zt,we,kt,It,Ie,Be,Ye);Ct.pixelStorei(W.UNPACK_ROW_LENGTH,On),Ct.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_e),Ct.pixelStorei(W.UNPACK_SKIP_PIXELS,Sn),Ct.pixelStorei(W.UNPACK_SKIP_ROWS,Jn),Ct.pixelStorei(W.UNPACK_SKIP_IMAGES,Mi),Bt===0&&q.generateMipmaps&&W.generateMipmap(Vt),Ct.unbindTexture()},this.initRenderTarget=function(T){C.get(T).__webglFramebuffer===void 0&&E.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),Ct.unbindTexture()},this.resetState=function(){ft=0,pt=0,j=null,Ct.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(e),i.unpackColorSpace=Te._getUnpackColorSpace()}}function _2(){const o=me.useRef(null);return me.useEffect(()=>{const e=o.current;if(!e)return;const i=window.innerWidth<768,s=/MicroMessenger/i.test(navigator.userAgent);if(i&&s){e.style.display="none";return}const l=new g2({antialias:!i,alpha:!0});l.setPixelRatio(i?1:Math.min(window.devicePixelRatio,2)),l.setSize(e.clientWidth,e.clientHeight),e.appendChild(l.domElement);const c=new Si(45,e.clientWidth/e.clientHeight,.1,100);c.position.set(0,0,i?22:18);const d=new Q1,p=new gM({color:16766720,metalness:1,roughness:.2,clearcoat:.5,clearcoatRoughness:.2,reflectivity:1}),m=i?6:10,h=new Vr(.5,1,.5);h.translate(0,.5,0);const x=new sM(h,p,m);d.add(x);const S=new Float32Array(m),g=new Float32Array(m);for(let v=0;v<m;v++)S[v]=v/m*Math.PI*2+Math.random()*.5,g[v]=4+Math.random()*3;let M,A=0;const D=()=>{M=requestAnimationFrame(D),A+=.015;const v=new Kn;for(let w=0;w<m;w++)v.position.set(Math.cos(S[w])*g[w],Math.sin(A*.5+S[w])*.2,Math.sin(S[w])*g[w]),v.rotation.y=A*.3+S[w],v.scale.setScalar(.8+Math.sin(A+w)*.2),v.updateMatrix(),x.setMatrixAt(w,v.matrix);x.instanceMatrix.needsUpdate=!0,l.render(d,c)};D();const y=()=>{c.aspect=e.clientWidth/e.clientHeight,c.updateProjectionMatrix(),l.setSize(e.clientWidth,e.clientHeight)};return window.addEventListener("resize",y),()=>{window.removeEventListener("resize",y),cancelAnimationFrame(M),l.dispose(),h.dispose(),p.dispose(),e.contains(l.domElement)&&e.removeChild(l.domElement)}},[]),H.jsx("div",{"code-path":"src/components/FloatingGoldBars.tsx:98:5",ref:o,style:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)",width:"100%",height:"100%",zIndex:2,pointerEvents:"none"}})}function x2(){const[o,e]=me.useState(0),[i,s]=me.useState(0),[l,c]=me.useState(!1),d=me.useRef(!1),p=$t.hero;me.useEffect(()=>{const S=setInterval(()=>{if(d.current)return;const g=(o+1)%p.length;m(g)},2e3);return()=>clearInterval(S)},[o,p.length]);const m=me.useCallback(S=>{d.current||(d.current=!0,c(!0),setTimeout(()=>{e(S),s(S),setTimeout(()=>{c(!1),d.current=!1},300)},300))},[]),h=S=>{const g=document.querySelector(S);g&&g.scrollIntoView({behavior:"smooth"})},x=p[i];return H.jsxs("section",{"code-path":"src/sections/HeroSection.tsx:53:5",id:"hero",className:"relative w-full min-h-[100dvh] overflow-hidden bg-[#080A0D] flex items-center",children:[p.map((S,g)=>H.jsx("div",{"code-path":"src/sections/HeroSection.tsx:56:9",className:`absolute inset-0 transition-opacity duration-500 ${g===o?"opacity-50":"opacity-0"}`,style:{backgroundImage:`url(${S.bg})`,backgroundSize:"cover",backgroundPosition:"center",zIndex:0}},g)),H.jsx("div",{"code-path":"src/sections/HeroSection.tsx:68:7",className:"absolute inset-0 bg-gradient-to-b from-[#080A0D]/70 via-[#080A0D]/50 to-[#080A0D] z-[1]"}),H.jsx(t1,{"code-path":"src/sections/HeroSection.tsx:69:7"}),H.jsx(_2,{"code-path":"src/sections/HeroSection.tsx:70:7"}),H.jsx("div",{"code-path":"src/sections/HeroSection.tsx:72:7",className:"relative z-10 w-full section-padding py-24 md:py-32",children:H.jsxs("div",{"code-path":"src/sections/HeroSection.tsx:73:9",className:"max-w-4xl mx-auto",children:[H.jsxs("div",{"code-path":"src/sections/HeroSection.tsx:76:11",className:"transition-all duration-300",style:{opacity:l?0:1,transform:l?"scale(0.95)":"scale(1)"},children:[H.jsxs("div",{"code-path":"src/sections/HeroSection.tsx:84:13",className:"mb-1",children:[H.jsx("h1",{"code-path":"src/sections/HeroSection.tsx:85:15",className:"text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black gold-text leading-none block",style:{fontFamily:'"Noto Serif SC", "Source Han Serif SC", serif'},children:x.line1.zh}),H.jsx("p",{"code-path":"src/sections/HeroSection.tsx:91:15",className:"text-[10px] sm:text-xs md:text-sm tracking-[0.3em] text-[#C9A961]/40 mt-1 uppercase",style:{fontFamily:'"Playfair Display", serif'},children:x.line1.en})]}),H.jsxs("div",{"code-path":"src/sections/HeroSection.tsx:100:13",className:"mb-4 md:mb-6",children:[H.jsx("h1",{"code-path":"src/sections/HeroSection.tsx:101:15",className:"text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black gold-text leading-none block",style:{fontFamily:'"Noto Serif SC", "Source Han Serif SC", serif'},children:x.line2.zh}),H.jsx("p",{"code-path":"src/sections/HeroSection.tsx:107:15",className:"text-[10px] sm:text-xs md:text-sm tracking-[0.3em] text-[#C9A961]/40 mt-1 uppercase",style:{fontFamily:'"Playfair Display", serif'},children:x.line2.en})]}),H.jsxs("div",{"code-path":"src/sections/HeroSection.tsx:116:13",className:"mb-4 md:mb-6",children:[H.jsx("p",{"code-path":"src/sections/HeroSection.tsx:117:15",className:"text-sm md:text-lg lg:text-xl text-[#D1D5DB] font-light block",children:x.subtitle.zh}),H.jsx("p",{"code-path":"src/sections/HeroSection.tsx:122:15",className:"text-[10px] md:text-xs text-[#6B7280] tracking-wider mt-1 uppercase",style:{fontFamily:'"Playfair Display", serif'},children:x.subtitle.en})]}),H.jsx("div",{"code-path":"src/sections/HeroSection.tsx:131:13",className:"flex flex-wrap gap-2 md:gap-3 mb-8 md:mb-10",children:x.tags.map((S,g)=>H.jsxs("span",{"code-path":"src/sections/HeroSection.tsx:133:17",className:"inline-flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 glass-panel rounded text-[11px] md:text-xs text-[#C9A961] tracking-wider",children:[H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:134:19",className:"w-1 h-1 bg-[#C9A961] rotate-45 flex-shrink-0"}),H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:135:19",children:S}),H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:136:19",className:"text-[#6B7280]/60 text-[9px] ml-0.5 hidden sm:inline",style:{fontFamily:'"Playfair Display", serif'},children:x.tagsEn[g]})]},g))})]}),H.jsxs("div",{"code-path":"src/sections/HeroSection.tsx:148:11",className:"flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4",children:[H.jsxs("button",{"code-path":"src/sections/HeroSection.tsx:149:13",onClick:()=>h("#contact"),className:"group relative px-8 py-3 md:px-10 md:py-4 bg-[#C9A961] text-[#080A0D] font-bold text-xs md:text-sm tracking-widest overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,169,97,0.4)] active:scale-95",children:[H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:153:15",className:"absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-500"}),H.jsxs("span",{"code-path":"src/sections/HeroSection.tsx:154:15",className:"relative z-10 flex items-center gap-2",children:[$t.cta.consult.zh,H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:156:17",className:"text-[9px] text-[#080A0D]/50",style:{fontFamily:'"Playfair Display", serif'},children:$t.cta.consult.en}),H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:162:17",className:"inline-block transition-transform group-hover:translate-x-1",children:"→"})]})]}),H.jsxs("button",{"code-path":"src/sections/HeroSection.tsx:165:13",onClick:()=>h("#tax"),className:"group relative px-8 py-3 md:px-10 md:py-4 border border-[#C9A961]/40 text-[#C9A961] font-medium text-xs md:text-sm tracking-widest overflow-hidden transition-all duration-300 hover:border-[#C9A961] hover:bg-[#C9A961]/5 active:scale-95",children:[H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:169:15",className:"absolute inset-0 border border-[#C9A961] opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"}),H.jsxs("span",{"code-path":"src/sections/HeroSection.tsx:170:15",className:"relative z-10 flex items-center gap-2",children:[$t.cta.learnTax.zh,H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:172:17",className:"text-[9px] text-[#C9A961]/50",style:{fontFamily:'"Playfair Display", serif'},children:$t.cta.learnTax.en}),H.jsx("span",{"code-path":"src/sections/HeroSection.tsx:178:17",className:"inline-block transition-transform group-hover:translate-x-1",children:"→"})]})]})]})]})}),H.jsx("div",{"code-path":"src/sections/HeroSection.tsx:186:7",className:"absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20",children:p.map((S,g)=>H.jsx("button",{"code-path":"src/sections/HeroSection.tsx:188:11",onClick:()=>m(g),className:`transition-all duration-300 ${g===o?"w-8 h-1 bg-[#C9A961]":"w-3 h-1 bg-[#C9A961]/30"}`},g))})]})}function v2(){return H.jsxs("svg",{"code-path":"src/components/GoldenBurstLines.tsx:4:5",viewBox:"0 0 600 600",className:"absolute inset-0 w-full h-full pointer-events-none",preserveAspectRatio:"xMidYMid slice",children:[H.jsxs("defs",{"code-path":"src/components/GoldenBurstLines.tsx:9:7",children:[H.jsxs("radialGradient",{"code-path":"src/components/GoldenBurstLines.tsx:10:9",id:"centerGlow",cx:"50%",cy:"50%",r:"50%",children:[H.jsx("stop",{"code-path":"src/components/GoldenBurstLines.tsx:11:11",offset:"0%",stopColor:"#C9A961",stopOpacity:"0.15"}),H.jsx("stop",{"code-path":"src/components/GoldenBurstLines.tsx:12:11",offset:"50%",stopColor:"#C9A961",stopOpacity:"0.05"}),H.jsx("stop",{"code-path":"src/components/GoldenBurstLines.tsx:13:11",offset:"100%",stopColor:"#C9A961",stopOpacity:"0"})]}),H.jsxs("filter",{"code-path":"src/components/GoldenBurstLines.tsx:15:9",id:"staticGlow",children:[H.jsx("feGaussianBlur",{"code-path":"src/components/GoldenBurstLines.tsx:16:11",stdDeviation:"2",result:"blur"}),H.jsxs("feMerge",{"code-path":"src/components/GoldenBurstLines.tsx:17:11",children:[H.jsx("feMergeNode",{"code-path":"src/components/GoldenBurstLines.tsx:18:13",in:"blur"}),H.jsx("feMergeNode",{"code-path":"src/components/GoldenBurstLines.tsx:19:13",in:"SourceGraphic"})]})]})]}),H.jsx("circle",{"code-path":"src/components/GoldenBurstLines.tsx:25:7",cx:"300",cy:"300",r:"180",fill:"url(#centerGlow)"}),H.jsx("circle",{"code-path":"src/components/GoldenBurstLines.tsx:26:7",cx:"300",cy:"300",r:"120",fill:"url(#centerGlow)"}),Array.from({length:24},(o,e)=>{const i=e/24*Math.PI*2,s=e%3===0?180:120,l=e%3===0?260:200;return H.jsx("line",{"code-path":"src/components/GoldenBurstLines.tsx:34:11",x1:300+Math.cos(i)*s,y1:300+Math.sin(i)*s,x2:300+Math.cos(i)*l,y2:300+Math.sin(i)*l,stroke:"#C9A961",strokeWidth:e%3===0?1.2:.6,strokeLinecap:"round",opacity:e%3===0?.35:.2,filter:"url(#staticGlow)"},e)}),Array.from({length:12},(o,e)=>{const i=e/12*Math.PI*2+Math.PI/24;return H.jsx("line",{"code-path":"src/components/GoldenBurstLines.tsx:53:11",x1:300+Math.cos(i)*80,y1:300+Math.sin(i)*80,x2:300+Math.cos(i)*140,y2:300+Math.sin(i)*140,stroke:"#C9A961",strokeWidth:"0.4",strokeLinecap:"round",opacity:"0.15"},`cross-${e}`)}),H.jsx("circle",{"code-path":"src/components/GoldenBurstLines.tsx:68:7",cx:"300",cy:"300",r:"4",fill:"#C9A961",opacity:"0.3",filter:"url(#staticGlow)"}),H.jsx("circle",{"code-path":"src/components/GoldenBurstLines.tsx:69:7",cx:"300",cy:"300",r:"2",fill:"#C9A961",opacity:"0.5"})]})}const S2={Building2:k_,Calculator:ny,Landmark:by,Briefcase:QS,User:qy,FileCheck:xy,ArrowLeftRight:WS,Users:Yy,IdCard:My,CalendarCheck:ay,CircleDot:uy,Scale:Oy,XCircle:dy,ClipboardList:py,ShieldCheck:Fy,Signpost:Hy},y2=["Building2","Calculator","Landmark","Briefcase","User","FileCheck","ArrowLeftRight","Users","IdCard","CalendarCheck","CircleDot","Scale","XCircle","ClipboardList","ShieldCheck","Signpost"];function M2(){const o=me.useRef(null);me.useEffect(()=>{const i=new IntersectionObserver(s=>{s.forEach(l=>{l.isIntersecting&&(l.target.querySelectorAll(".service-card").forEach((d,p)=>{setTimeout(()=>{d.style.opacity="1",d.style.transform="translateY(0)"},p*60)}),i.unobserve(l.target))})},{threshold:.1});return o.current&&i.observe(o.current),()=>i.disconnect()},[]);const e=$t.services.items;return H.jsxs("section",{"code-path":"src/sections/ServicesSection.tsx:51:5",id:"services",ref:o,className:"relative py-20 md:py-32 bg-[#080A0D] overflow-hidden",children:[H.jsx("div",{"code-path":"src/sections/ServicesSection.tsx:53:7",className:"absolute inset-0",children:H.jsx(v2,{"code-path":"src/sections/ServicesSection.tsx:54:9"})}),H.jsxs("div",{"code-path":"src/sections/ServicesSection.tsx:57:7",className:"max-w-[1440px] mx-auto section-padding relative z-10",children:[H.jsxs("div",{"code-path":"src/sections/ServicesSection.tsx:59:9",className:"text-center mb-10 md:mb-14",children:[H.jsx("p",{"code-path":"src/sections/ServicesSection.tsx:60:11",className:"text-[#C9A961] text-xs tracking-[0.3em] mb-1",style:{fontFamily:'"Playfair Display", serif'},children:"CORE SERVICES"}),H.jsx("h2",{"code-path":"src/sections/ServicesSection.tsx:61:11",className:"text-4xl md:text-5xl lg:text-6xl font-black gold-text",style:{fontFamily:'"Noto Serif SC", serif'},children:$t.services.title.zh}),H.jsx("p",{"code-path":"src/sections/ServicesSection.tsx:64:11",className:"text-[#6B7280] text-xs md:text-sm mt-1",style:{fontFamily:'"Playfair Display", serif'},children:$t.services.title.en})]}),H.jsx("div",{"code-path":"src/sections/ServicesSection.tsx:68:9",className:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-4",children:e.map((i,s)=>{const l=S2[y2[s]]||k_;return H.jsxs("div",{"code-path":"src/sections/ServicesSection.tsx:72:15",className:"service-card group rounded-lg p-3 md:p-5 cursor-default transition-all duration-500 hover:border-[#C9A961]/40 hover:bg-[#C9A961]/8",style:{opacity:0,transform:"translateY(20px)",background:"rgba(11, 13, 23, 0.35)",backdropFilter:"blur(12px) saturate(1.1)",WebkitBackdropFilter:"blur(12px) saturate(1.1)",border:"1px solid rgba(201, 169, 97, 0.08)"},onMouseEnter:c=>{c.currentTarget.style.background="rgba(11, 13, 23, 0.55)",c.currentTarget.style.borderColor="rgba(201, 169, 97, 0.3)"},onMouseLeave:c=>{c.currentTarget.style.background="rgba(11, 13, 23, 0.35)",c.currentTarget.style.borderColor="rgba(201, 169, 97, 0.08)"},children:[H.jsx("div",{"code-path":"src/sections/ServicesSection.tsx:92:17",className:"w-10 h-10 md:w-14 md:h-14 rounded-md bg-[#C9A961]/10 group-hover:bg-[#C9A961]/20 flex items-center justify-center mb-3 md:mb-4 transition-all group-hover:shadow-lg group-hover:shadow-[#C9A961]/10",children:H.jsx(l,{"code-path":"src/sections/ServicesSection.tsx:93:19",className:"w-5 h-5 md:w-7 md:h-7 text-[#C9A961]/60 group-hover:text-[#C9A961] transition-colors"})}),H.jsx("h3",{"code-path":"src/sections/ServicesSection.tsx:96:17",className:"text-base md:text-xl lg:text-2xl font-bold text-[#D1D5DB] group-hover:text-[#C9A961] transition-colors mb-0.5 leading-snug",children:i.name.zh}),H.jsx("p",{"code-path":"src/sections/ServicesSection.tsx:99:17",className:"text-xs md:text-sm text-[#6B7280] leading-snug mb-1.5 md:mb-3",style:{fontFamily:'"Playfair Display", serif'},children:i.enShort}),H.jsx("p",{"code-path":"src/sections/ServicesSection.tsx:102:17",className:"text-xs md:text-base text-[#6B7280] group-hover:text-[#D1D5DB]/70 transition-colors leading-relaxed",children:i.desc.zh}),H.jsx("div",{"code-path":"src/sections/ServicesSection.tsx:105:17",className:"mt-2 md:mt-3 h-px bg-gradient-to-r from-[#C9A961]/0 via-[#C9A961]/15 to-[#C9A961]/0 group-hover:via-[#C9A961]/50 transition-all"})]},s)})})]})]})}function z_({value:o,className:e="",duration:i=1200}){const[s,l]=me.useState("0"),[c,d]=me.useState(!1),p=me.useRef(!1),m=g=>{const M=g.match(/[\d.]+/);return M?parseFloat(M[0]):0},h=(g,M)=>{const D=(m(M).toString().split(".")[1]||"").length,y=g.toFixed(D);return M.replace(/[\d.]+/,y)},x=me.useCallback(()=>{if(p.current)return;p.current=!0;const g=m(o),M=performance.now(),A=D=>{const y=D-M,v=Math.min(y/i,1),P=(1-Math.pow(1-v,3))*g;l(h(P,o)),v<1?requestAnimationFrame(A):(l(o),p.current=!1)};l("0"),requestAnimationFrame(A)},[o,i]);me.useEffect(()=>{const g=setTimeout(x,300);return()=>clearTimeout(g)},[x]);const S=()=>{d(!0),x()};return H.jsx("span",{"code-path":"src/components/AnimatedNumber.tsx:63:5",className:`inline-block transition-transform duration-300 ${c?"scale-110":"scale-100"} ${e}`,onMouseEnter:S,onTransitionEnd:()=>d(!1),children:s})}const E2=[Xy,Sy,Ky,V_,jS,ty];function b2(){const o=me.useRef(null),[e,i]=me.useState(!1);me.useEffect(()=>{const c=new IntersectionObserver(d=>{d[0].isIntersecting&&(i(!0),c.disconnect())},{threshold:.1});return o.current&&c.observe(o.current),()=>c.disconnect()},[]);const s=$t.tax.stats,l=$t.tax.benefits;return H.jsxs("section",{"code-path":"src/sections/TaxStatsSection.tsx:30:5",id:"tax",ref:o,className:"relative py-20 md:py-32 bg-[#0B0D17] overflow-hidden",children:[H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:31:7",className:"absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A961]/30 to-transparent"}),H.jsxs("div",{"code-path":"src/sections/TaxStatsSection.tsx:33:7",className:"max-w-[1440px] mx-auto section-padding relative z-10",children:[H.jsxs("div",{"code-path":"src/sections/TaxStatsSection.tsx:35:9",className:"text-center mb-12 md:mb-20",children:[H.jsx("p",{"code-path":"src/sections/TaxStatsSection.tsx:36:11",className:"text-[#C9A961] text-xs tracking-[0.3em] mb-2",style:{fontFamily:'"Playfair Display", serif'},children:"TAX ADVANTAGES"}),H.jsx("h2",{"code-path":"src/sections/TaxStatsSection.tsx:37:11",className:"text-4xl md:text-6xl lg:text-7xl font-black gold-text",style:{fontFamily:'"Noto Serif SC", serif'},children:$t.tax.title.zh}),H.jsx("p",{"code-path":"src/sections/TaxStatsSection.tsx:40:11",className:"text-[#6B7280] text-sm mt-1",style:{fontFamily:'"Playfair Display", serif'},children:$t.tax.title.en})]}),H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:44:9",className:"grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-16 md:mb-24 max-w-4xl mx-auto",children:[0,1].map(c=>H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:46:13",className:`transition-all duration-1000 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`,style:{transitionDelay:`${200+c*200}ms`},children:H.jsxs("div",{"code-path":"src/sections/TaxStatsSection.tsx:51:15",className:"glass-panel rounded-lg p-6 md:p-12 text-center transition-all duration-300 hover:scale-[1.03] hover:border-[#C9A961]/30",children:[H.jsx("p",{"code-path":"src/sections/TaxStatsSection.tsx:52:17",className:"text-[#6B7280] text-xs md:text-sm",children:c===0?$t.tax.tier1Label.zh:$t.tax.tier2Label.zh}),H.jsx("p",{"code-path":"src/sections/TaxStatsSection.tsx:53:17",className:"text-[#6B7280]/50 text-[10px] mb-3 md:mb-4",style:{fontFamily:'"Playfair Display", serif'},children:c===0?$t.tax.tier1Label.en:$t.tax.tier2Label.en}),H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:54:17",className:"text-7xl md:text-8xl lg:text-9xl font-black gold-text",style:{fontFamily:'"Playfair Display", serif'},children:H.jsx(z_,{"code-path":"src/sections/TaxStatsSection.tsx:55:19",value:c===0?$t.tax.tier1Rate:$t.tax.tier2Rate})}),H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:57:17",className:"h-px w-20 bg-gradient-to-r from-transparent via-[#C9A961] to-transparent mx-auto my-4 md:my-6"})]})},c))}),H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:64:9",className:"grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-16 md:mb-24",children:s.map((c,d)=>H.jsxs("div",{"code-path":"src/sections/TaxStatsSection.tsx:66:13",className:`text-center py-6 md:py-8 transition-all duration-1000 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`,style:{transitionDelay:`${600+d*200}ms`},children:[H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:67:15",className:"text-6xl md:text-7xl lg:text-8xl font-black gold-text mb-2 md:mb-3",style:{fontFamily:'"Playfair Display", serif'},children:H.jsx(z_,{"code-path":"src/sections/TaxStatsSection.tsx:68:17",value:c.value})}),H.jsx("p",{"code-path":"src/sections/TaxStatsSection.tsx:70:15",className:"text-[#D1D5DB] text-base md:text-lg mb-1",children:c.label.zh}),H.jsx("p",{"code-path":"src/sections/TaxStatsSection.tsx:71:15",className:"text-[#6B7280]/50 text-xs md:text-sm",style:{fontFamily:'"Playfair Display", serif'},children:c.label.en})]},d))}),H.jsxs("div",{"code-path":"src/sections/TaxStatsSection.tsx:77:9",children:[H.jsx("h3",{"code-path":"src/sections/TaxStatsSection.tsx:78:11",className:"text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12 gold-text-subtle",style:{fontFamily:'"Noto Serif SC", serif'},children:$t.tax.subtitle.zh}),H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:81:11",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6",children:l.map((c,d)=>{const p=E2[d]||V_;return H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:85:17",className:`group rounded-xl p-5 md:p-7 transition-all duration-500 hover:scale-[1.03] hover:shadow-lg hover:shadow-[#C9A961]/10 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`,style:{transitionDelay:`${800+d*100}ms`,background:"rgba(11, 13, 23, 0.5)",backdropFilter:"blur(24px)",border:"1px solid rgba(201, 169, 97, 0.35)"},children:H.jsxs("div",{"code-path":"src/sections/TaxStatsSection.tsx:95:19",className:"flex items-start gap-4",children:[H.jsx("div",{"code-path":"src/sections/TaxStatsSection.tsx:96:21",className:"flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-lg bg-[#C9A961]/10 group-hover:bg-[#C9A961]/20 flex items-center justify-center transition-colors border border-[#C9A961]/20",children:H.jsx(p,{"code-path":"src/sections/TaxStatsSection.tsx:97:23",className:"w-6 h-6 md:w-7 md:h-7 text-[#C9A961]"})}),H.jsxs("div",{"code-path":"src/sections/TaxStatsSection.tsx:99:21",children:[H.jsx("p",{"code-path":"src/sections/TaxStatsSection.tsx:100:23",className:"text-[#D1D5DB] group-hover:text-[#C9A961] transition-colors text-lg md:text-xl lg:text-2xl font-bold leading-snug",children:c.zh}),H.jsx("p",{"code-path":"src/sections/TaxStatsSection.tsx:101:23",className:"text-[#6B7280]/60 text-sm md:text-base mt-1",style:{fontFamily:'"Playfair Display", serif'},children:c.en})]})]})},d)})})]})]})]})}const T2=[{icon:G_,titleZh:"专业资质",titleEn:"PROFESSIONAL",descZh:"持牌秘书服务",descEn:"Licensed Secretary"},{icon:By,titleZh:"合规保障",titleEn:"COMPLIANCE",descZh:"100%合法合规",descEn:"100% Compliant"},{icon:Vy,titleZh:"客户信赖",titleEn:"TRUSTED",descZh:"千家企业选择",descEn:"1000+ Clients"}];function A2(){const o=me.useRef(null),[e,i]=me.useState(!1);return me.useEffect(()=>{const s=new IntersectionObserver(l=>{l[0].isIntersecting&&(i(!0),s.disconnect())},{threshold:.1});return o.current&&s.observe(o.current),()=>s.disconnect()},[]),H.jsxs("section",{"code-path":"src/sections/ExpertSection.tsx:30:5",id:"expert",ref:o,className:"relative py-20 md:py-32 bg-[#080A0D] overflow-hidden",children:[H.jsx("div",{"code-path":"src/sections/ExpertSection.tsx:31:7",className:"absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A961]/30 to-transparent"}),H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:33:7",className:"max-w-[1440px] mx-auto section-padding relative z-10",children:[H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:35:9",className:"text-center mb-10 md:mb-16",children:[H.jsx("p",{"code-path":"src/sections/ExpertSection.tsx:36:11",className:"text-[#C9A961] text-xs tracking-[0.3em] mb-2",style:{fontFamily:'"Playfair Display", serif'},children:"EXPERT TEAM"}),H.jsx("h2",{"code-path":"src/sections/ExpertSection.tsx:37:11",className:"text-4xl md:text-6xl font-black gold-text",style:{fontFamily:'"Noto Serif SC", serif'},children:$t.expert.title.zh})]}),H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:42:9",className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center",children:[H.jsx("div",{"code-path":"src/sections/ExpertSection.tsx:44:11",className:`lg:col-span-5 transition-all duration-1000 ${e?"opacity-100 translate-x-0":"opacity-0 -translate-x-12"}`,children:H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:45:13",className:"relative group max-w-md mx-auto lg:max-w-none",children:[H.jsx("div",{"code-path":"src/sections/ExpertSection.tsx:46:15",className:"absolute -inset-3 bg-gradient-to-br from-[#C9A961]/30 via-[#C9A961]/5 to-[#C9A961]/30 rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700"}),H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:47:15",className:"relative overflow-hidden rounded-xl glass-panel",children:[H.jsx("img",{"code-path":"src/sections/ExpertSection.tsx:48:17",src:"/images/ye_photo.png",alt:"Ms. Ye",className:"w-full aspect-[3/4] object-cover object-top transition-transform duration-700 group-hover:scale-105"}),H.jsx("div",{"code-path":"src/sections/ExpertSection.tsx:49:17",className:"absolute inset-0 bg-gradient-to-t from-[#080A0D]/80 via-transparent to-transparent"}),H.jsx("div",{"code-path":"src/sections/ExpertSection.tsx:50:17",className:"absolute bottom-4 left-4 right-4",children:H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:51:19",className:"glass-panel rounded-lg p-4 text-center",children:[H.jsx("h3",{"code-path":"src/sections/ExpertSection.tsx:52:21",className:"text-2xl md:text-3xl font-black text-[#C9A961] mb-1",style:{fontFamily:'"Noto Serif SC", serif'},children:$t.expert.name.zh}),H.jsx("p",{"code-path":"src/sections/ExpertSection.tsx:53:21",className:"text-lg md:text-xl text-[#D1D5DB] font-bold",children:$t.expert.role.zh}),H.jsx("p",{"code-path":"src/sections/ExpertSection.tsx:54:21",className:"text-[10px] text-[#C9A961]/50 tracking-wider mt-1",style:{fontFamily:'"Playfair Display", serif'},children:$t.expert.role.en})]})})]})]})}),H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:62:11",className:`lg:col-span-7 transition-all duration-1000 ${e?"opacity-100 translate-x-0":"opacity-0 translate-x-12"}`,style:{transitionDelay:"200ms"},children:[H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:64:13",className:"inline-flex items-center gap-2 bg-[#C9A961]/10 border border-[#C9A961]/30 rounded-full px-5 py-2.5 mb-8",children:[H.jsx(G_,{"code-path":"src/sections/ExpertSection.tsx:65:15",className:"w-4 h-4 text-[#C9A961]"}),H.jsx("span",{"code-path":"src/sections/ExpertSection.tsx:66:15",className:"text-[#C9A961] text-sm md:text-base font-bold",children:$t.expert.experience.zh}),H.jsx("span",{"code-path":"src/sections/ExpertSection.tsx:67:15",className:"text-[#C9A961]/50 text-[10px]",style:{fontFamily:'"Playfair Display", serif'},children:$t.expert.experience.en})]}),H.jsx("p",{"code-path":"src/sections/ExpertSection.tsx:70:13",className:"text-[#D1D5DB] text-base md:text-lg leading-relaxed mb-8",children:$t.expert.bio.zh}),H.jsx("div",{"code-path":"src/sections/ExpertSection.tsx:75:13",className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:T2.map((s,l)=>H.jsxs("div",{"code-path":"src/sections/ExpertSection.tsx:77:17",className:"glass-panel rounded-xl p-6 md:p-7 group hover:border-[#C9A961]/30 transition-all duration-500",children:[H.jsx(s.icon,{"code-path":"src/sections/ExpertSection.tsx:78:19",className:"w-10 h-10 md:w-14 md:h-14 text-[#C9A961] mb-5 group-hover:scale-110 transition-transform"}),H.jsx("h4",{"code-path":"src/sections/ExpertSection.tsx:79:19",className:"text-[#D1D5DB] font-bold text-xl md:text-2xl lg:text-3xl mb-2",children:s.titleZh}),H.jsx("p",{"code-path":"src/sections/ExpertSection.tsx:80:19",className:"text-[#6B7280]/50 text-sm md:text-base tracking-wider mb-4",style:{fontFamily:'"Playfair Display", serif'},children:s.titleEn}),H.jsx("p",{"code-path":"src/sections/ExpertSection.tsx:81:19",className:"text-[#6B7280] text-base md:text-lg",children:s.descZh})]},l))})]})]})]})]})}function R2(){const o=me.useRef(null),[e,i]=me.useState(!1),[s,l]=me.useState(null),[c,d]=me.useState(!1);me.useEffect(()=>{const h=new IntersectionObserver(x=>{x[0].isIntersecting&&(i(!0),h.disconnect())},{threshold:.1});return o.current&&h.observe(o.current),()=>h.disconnect()},[]);const p=async()=>{try{await navigator.clipboard.writeText($t.contact.phoneNumber),d(!0),setTimeout(()=>d(!1),3e3)}catch{const h=document.createElement("textarea");h.value=$t.contact.phoneNumber,document.body.appendChild(h),h.select(),document.execCommand("copy"),document.body.removeChild(h),d(!0),setTimeout(()=>d(!1),3e3)}},m=$t.faq.items;return H.jsxs("section",{"code-path":"src/sections/FAQContactSection.tsx:45:5",id:"contact",ref:o,className:"relative py-20 md:py-32 bg-[#0B0D17] overflow-hidden",children:[H.jsx("div",{"code-path":"src/sections/FAQContactSection.tsx:46:7",className:"absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A961]/30 to-transparent"}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:48:7",className:"max-w-[1440px] mx-auto section-padding relative z-10",children:[H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:50:9",className:"text-center mb-10 md:mb-16",children:[H.jsx("p",{"code-path":"src/sections/FAQContactSection.tsx:51:11",className:"text-[#C9A961] text-xs tracking-[0.3em] mb-2",style:{fontFamily:'"Playfair Display", serif'},children:"FAQ & CONTACT"}),H.jsxs("h2",{"code-path":"src/sections/FAQContactSection.tsx:52:11",className:"text-3xl md:text-5xl font-black gold-text",style:{fontFamily:'"Noto Serif SC", serif'},children:[$t.faq.title.zh," & ",$t.contact.title.zh]})]}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:57:9",className:"grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20",children:[H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:59:11",className:`transition-all duration-1000 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`,children:[H.jsxs("h3",{"code-path":"src/sections/FAQContactSection.tsx:60:13",className:"text-xl md:text-2xl font-bold text-[#C9A961] mb-6 flex items-center gap-2",children:[H.jsx(Dy,{"code-path":"src/sections/FAQContactSection.tsx:61:15",className:"w-6 h-6"}),$t.faq.title.zh,H.jsx("span",{"code-path":"src/sections/FAQContactSection.tsx:63:15",className:"text-sm text-[#6B7280] tracking-wider",style:{fontFamily:'"Playfair Display", serif'},children:$t.faq.title.en})]}),H.jsx("div",{"code-path":"src/sections/FAQContactSection.tsx:65:13",className:"space-y-3",children:m.map((h,x)=>H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:67:17",className:"glass-panel rounded-lg overflow-hidden transition-all duration-300",children:[H.jsxs("button",{"code-path":"src/sections/FAQContactSection.tsx:68:19",onClick:()=>l(s===x?null:x),className:"w-full flex items-center justify-between p-4 md:p-5 text-left group",children:[H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:69:21",className:"flex items-center gap-3 min-w-0",children:[H.jsxs("span",{"code-path":"src/sections/FAQContactSection.tsx:70:23",className:"text-[#C9A961] text-sm font-bold flex-shrink-0",children:["Q",x+1]}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:71:23",className:"min-w-0",children:[H.jsx("span",{"code-path":"src/sections/FAQContactSection.tsx:72:25",className:"text-[#D1D5DB] text-base md:text-lg group-hover:text-[#C9A961] transition-colors block truncate",children:h.q.zh}),H.jsx("span",{"code-path":"src/sections/FAQContactSection.tsx:73:25",className:"text-[#6B7280]/50 text-xs md:text-sm block truncate",style:{fontFamily:'"Playfair Display", serif'},children:h.q.en})]})]}),H.jsx(ly,{"code-path":"src/sections/FAQContactSection.tsx:76:21",className:`w-5 h-5 text-[#C9A961] transition-transform duration-300 flex-shrink-0 ml-2 ${s===x?"rotate-180":""}`})]}),H.jsx("div",{"code-path":"src/sections/FAQContactSection.tsx:78:19",className:`overflow-hidden transition-all duration-300 ${s===x?"max-h-80":"max-h-0"}`,children:H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:79:21",className:"px-4 md:px-5 pb-4 md:pb-5 pl-12 md:pl-14",children:[H.jsx("p",{"code-path":"src/sections/FAQContactSection.tsx:80:23",className:"text-[#D1D5DB] text-base md:text-lg lg:text-xl leading-relaxed",children:h.a.zh}),H.jsx("p",{"code-path":"src/sections/FAQContactSection.tsx:81:23",className:"text-[#6B7280]/40 text-sm md:text-base lg:text-lg mt-2 leading-relaxed",style:{fontFamily:'"Playfair Display", serif'},children:h.a.en})]})})]},x))})]}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:90:11",className:`transition-all duration-1000 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`,style:{transitionDelay:"200ms"},children:[H.jsxs("h3",{"code-path":"src/sections/FAQContactSection.tsx:91:13",className:"text-xl md:text-2xl font-bold text-[#C9A961] mb-5 flex items-center gap-2",children:[H.jsx(Uy,{"code-path":"src/sections/FAQContactSection.tsx:92:15",className:"w-6 h-6"}),$t.contact.title.zh,H.jsx("span",{"code-path":"src/sections/FAQContactSection.tsx:94:15",className:"text-sm text-[#6B7280] tracking-wider",style:{fontFamily:'"Playfair Display", serif'},children:$t.contact.title.en})]}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:97:13",className:"space-y-5",children:[H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:99:15",className:"glass-panel rounded-xl p-5 md:p-6",children:[H.jsx("p",{"code-path":"src/sections/FAQContactSection.tsx:100:17",className:"text-[#6B7280] text-xs mb-2 tracking-wider",style:{fontFamily:'"Playfair Display", serif'},children:$t.contact.phone.en}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:101:17",className:"flex flex-col sm:flex-row items-start sm:items-center gap-3",children:[H.jsx("a",{"code-path":"src/sections/FAQContactSection.tsx:102:19",href:`https://wa.me/${$t.contact.phoneNumber.replace(/[^0-9]/g,"")}`,target:"_blank",rel:"noopener noreferrer",className:"text-2xl md:text-3xl font-bold gold-text hover:brightness-125 transition-all shrink-0",style:{fontFamily:'"Playfair Display", serif'},children:$t.contact.phoneNumber}),H.jsx("button",{"code-path":"src/sections/FAQContactSection.tsx:105:19",onClick:p,className:`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-300 shrink-0 ${c?"bg-green-500/20 text-green-400 border border-green-500/30":"bg-[#C9A961]/10 text-[#C9A961] border border-[#C9A961]/30 hover:bg-[#C9A961]/20"}`,children:c?H.jsxs(H.Fragment,{children:[H.jsx(ry,{"code-path":"src/sections/FAQContactSection.tsx:106:33",className:"w-4 h-4"}),H.jsx("span",{"code-path":"src/sections/FAQContactSection.tsx:106:62",children:"已复制！到微信添加"})]}):H.jsxs(H.Fragment,{children:[H.jsx(gy,{"code-path":"src/sections/FAQContactSection.tsx:107:27",className:"w-4 h-4"}),H.jsx("span",{"code-path":"src/sections/FAQContactSection.tsx:107:55",children:"复制添加微信"})]})})]})]}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:113:15",className:"glass-panel rounded-xl p-5 md:p-6",children:[H.jsx("p",{"code-path":"src/sections/FAQContactSection.tsx:114:17",className:"text-[#6B7280] text-xs mb-2 tracking-wider",style:{fontFamily:'"Playfair Display", serif'},children:$t.contact.email.en}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:115:17",className:"flex items-center gap-3",children:[H.jsx(Ay,{"code-path":"src/sections/FAQContactSection.tsx:116:19",className:"w-5 h-5 text-[#C9A961] shrink-0"}),H.jsx("a",{"code-path":"src/sections/FAQContactSection.tsx:117:19",href:`mailto:${$t.contact.emailAddress}`,className:"text-base md:text-lg text-[#D1D5DB] hover:text-[#C9A961] transition-colors break-all",children:$t.contact.emailAddress})]})]}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:122:15",className:"glass-panel rounded-xl p-5 md:p-6",children:[H.jsx("p",{"code-path":"src/sections/FAQContactSection.tsx:123:17",className:"text-[#6B7280] text-xs mb-4 tracking-wider",style:{fontFamily:'"Playfair Display", serif'},children:$t.contact.wechat.en}),H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:124:17",className:"flex flex-col items-center gap-4",children:[H.jsxs("div",{"code-path":"src/sections/FAQContactSection.tsx:125:19",className:"relative group",children:[H.jsx("div",{"code-path":"src/sections/FAQContactSection.tsx:126:21",className:"absolute -inset-2 bg-gradient-to-br from-[#C9A961]/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"}),H.jsx("img",{"code-path":"src/sections/FAQContactSection.tsx:127:21",src:"/images/wechat_qr.png",alt:"WeChat",className:"relative w-40 h-40 md:w-48 md:h-48 object-contain rounded-lg"})]}),H.jsx("p",{"code-path":"src/sections/FAQContactSection.tsx:129:19",className:"text-[#6B7280] text-sm md:text-base text-center leading-relaxed",children:"扫码/截图/或保存到相册。添加微信"})]})]})]})]})]})]})]})}function C2(){return H.jsx("footer",{"code-path":"src/App.tsx:11:5",className:"bg-[#080A0D] py-8 border-t border-[#C9A961]/10",children:H.jsx("div",{"code-path":"src/App.tsx:12:7",className:"max-w-[1440px] mx-auto section-padding",children:H.jsxs("div",{"code-path":"src/App.tsx:13:9",className:"flex flex-col md:flex-row items-center justify-between gap-4",children:[H.jsxs("div",{"code-path":"src/App.tsx:14:11",className:"flex items-center gap-2",children:[H.jsx("div",{"code-path":"src/App.tsx:15:13",className:"w-6 h-6 bg-gradient-to-br from-[#C9A961] to-[#D4AF37] flex items-center justify-center",children:H.jsx("span",{"code-path":"src/App.tsx:16:15",className:"text-[#080A0D] font-black text-[10px]",children:"B"})}),H.jsx("span",{"code-path":"src/App.tsx:18:13",className:"text-[#6B7280] text-xs",children:$t.footer.company.zh})]}),H.jsxs("p",{"code-path":"src/App.tsx:20:11",className:"text-[#6B7280]/50 text-xs",children:["© ",new Date().getFullYear()," ",$t.footer.company.zh," · ",$t.footer.rights.zh]})]})})})}function w2(){return H.jsxs("div",{"code-path":"src/App.tsx:31:5",className:"min-h-screen bg-[#080A0D]",children:[H.jsx($y,{"code-path":"src/App.tsx:32:7"}),H.jsxs("main",{"code-path":"src/App.tsx:33:7",children:[H.jsx(x2,{"code-path":"src/App.tsx:34:9"}),H.jsx(M2,{"code-path":"src/App.tsx:35:9"}),H.jsx(b2,{"code-path":"src/App.tsx:36:9"}),H.jsx(A2,{"code-path":"src/App.tsx:37:9"}),H.jsx(R2,{"code-path":"src/App.tsx:38:9"})]}),H.jsx(C2,{"code-path":"src/App.tsx:40:7"})]})}BS.createRoot(document.getElementById("root")).render(H.jsx(w2,{"code-path":"src/main.tsx:5:53"}));
