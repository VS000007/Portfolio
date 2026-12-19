var g_=Object.defineProperty;var __=(s,e,n)=>e in s?g_(s,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):s[e]=n;var hr=(s,e,n)=>__(s,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function n(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=n(a);fetch(a.href,l)}})();function ig(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var bu={exports:{}},Fo={},Pu={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function v_(){if(Up)return pt;Up=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),d=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.iterator;function x(F){return F===null||typeof F!="object"?null:(F=v&&F[v]||F["@@iterator"],typeof F=="function"?F:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function y(F,B,ge){this.props=F,this.context=B,this.refs=w,this.updater=ge||S}y.prototype.isReactComponent={},y.prototype.setState=function(F,B){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,B,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function g(){}g.prototype=y.prototype;function P(F,B,ge){this.props=F,this.context=B,this.refs=w,this.updater=ge||S}var L=P.prototype=new g;L.constructor=P,E(L,y.prototype),L.isPureReactComponent=!0;var C=Array.isArray,V=Object.prototype.hasOwnProperty,k={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function O(F,B,ge){var Z,fe={},Me=null,ve=null;if(B!=null)for(Z in B.ref!==void 0&&(ve=B.ref),B.key!==void 0&&(Me=""+B.key),B)V.call(B,Z)&&!U.hasOwnProperty(Z)&&(fe[Z]=B[Z]);var Ce=arguments.length-2;if(Ce===1)fe.children=ge;else if(1<Ce){for(var Ne=Array(Ce),qe=0;qe<Ce;qe++)Ne[qe]=arguments[qe+2];fe.children=Ne}if(F&&F.defaultProps)for(Z in Ce=F.defaultProps,Ce)fe[Z]===void 0&&(fe[Z]=Ce[Z]);return{$$typeof:s,type:F,key:Me,ref:ve,props:fe,_owner:k.current}}function b(F,B){return{$$typeof:s,type:F.type,key:B,ref:F.ref,props:F.props,_owner:F._owner}}function A(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function z(F){var B={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(ge){return B[ge]})}var te=/\/+/g;function Q(F,B){return typeof F=="object"&&F!==null&&F.key!=null?z(""+F.key):B.toString(36)}function le(F,B,ge,Z,fe){var Me=typeof F;(Me==="undefined"||Me==="boolean")&&(F=null);var ve=!1;if(F===null)ve=!0;else switch(Me){case"string":case"number":ve=!0;break;case"object":switch(F.$$typeof){case s:case e:ve=!0}}if(ve)return ve=F,fe=fe(ve),F=Z===""?"."+Q(ve,0):Z,C(fe)?(ge="",F!=null&&(ge=F.replace(te,"$&/")+"/"),le(fe,B,ge,"",function(qe){return qe})):fe!=null&&(A(fe)&&(fe=b(fe,ge+(!fe.key||ve&&ve.key===fe.key?"":(""+fe.key).replace(te,"$&/")+"/")+F)),B.push(fe)),1;if(ve=0,Z=Z===""?".":Z+":",C(F))for(var Ce=0;Ce<F.length;Ce++){Me=F[Ce];var Ne=Z+Q(Me,Ce);ve+=le(Me,B,ge,Ne,fe)}else if(Ne=x(F),typeof Ne=="function")for(F=Ne.call(F),Ce=0;!(Me=F.next()).done;)Me=Me.value,Ne=Z+Q(Me,Ce++),ve+=le(Me,B,ge,Ne,fe);else if(Me==="object")throw B=String(F),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.");return ve}function de(F,B,ge){if(F==null)return F;var Z=[],fe=0;return le(F,Z,"","",function(Me){return B.call(ge,Me,fe++)}),Z}function se(F){if(F._status===-1){var B=F._result;B=B(),B.then(function(ge){(F._status===0||F._status===-1)&&(F._status=1,F._result=ge)},function(ge){(F._status===0||F._status===-1)&&(F._status=2,F._result=ge)}),F._status===-1&&(F._status=0,F._result=B)}if(F._status===1)return F._result.default;throw F._result}var ce={current:null},G={transition:null},ue={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:G,ReactCurrentOwner:k};function ae(){throw Error("act(...) is not supported in production builds of React.")}return pt.Children={map:de,forEach:function(F,B,ge){de(F,function(){B.apply(this,arguments)},ge)},count:function(F){var B=0;return de(F,function(){B++}),B},toArray:function(F){return de(F,function(B){return B})||[]},only:function(F){if(!A(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},pt.Component=y,pt.Fragment=n,pt.Profiler=a,pt.PureComponent=P,pt.StrictMode=r,pt.Suspense=h,pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,pt.act=ae,pt.cloneElement=function(F,B,ge){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var Z=E({},F.props),fe=F.key,Me=F.ref,ve=F._owner;if(B!=null){if(B.ref!==void 0&&(Me=B.ref,ve=k.current),B.key!==void 0&&(fe=""+B.key),F.type&&F.type.defaultProps)var Ce=F.type.defaultProps;for(Ne in B)V.call(B,Ne)&&!U.hasOwnProperty(Ne)&&(Z[Ne]=B[Ne]===void 0&&Ce!==void 0?Ce[Ne]:B[Ne])}var Ne=arguments.length-2;if(Ne===1)Z.children=ge;else if(1<Ne){Ce=Array(Ne);for(var qe=0;qe<Ne;qe++)Ce[qe]=arguments[qe+2];Z.children=Ce}return{$$typeof:s,type:F.type,key:fe,ref:Me,props:Z,_owner:ve}},pt.createContext=function(F){return F={$$typeof:d,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},pt.createElement=O,pt.createFactory=function(F){var B=O.bind(null,F);return B.type=F,B},pt.createRef=function(){return{current:null}},pt.forwardRef=function(F){return{$$typeof:u,render:F}},pt.isValidElement=A,pt.lazy=function(F){return{$$typeof:_,_payload:{_status:-1,_result:F},_init:se}},pt.memo=function(F,B){return{$$typeof:m,type:F,compare:B===void 0?null:B}},pt.startTransition=function(F){var B=G.transition;G.transition={};try{F()}finally{G.transition=B}},pt.unstable_act=ae,pt.useCallback=function(F,B){return ce.current.useCallback(F,B)},pt.useContext=function(F){return ce.current.useContext(F)},pt.useDebugValue=function(){},pt.useDeferredValue=function(F){return ce.current.useDeferredValue(F)},pt.useEffect=function(F,B){return ce.current.useEffect(F,B)},pt.useId=function(){return ce.current.useId()},pt.useImperativeHandle=function(F,B,ge){return ce.current.useImperativeHandle(F,B,ge)},pt.useInsertionEffect=function(F,B){return ce.current.useInsertionEffect(F,B)},pt.useLayoutEffect=function(F,B){return ce.current.useLayoutEffect(F,B)},pt.useMemo=function(F,B){return ce.current.useMemo(F,B)},pt.useReducer=function(F,B,ge){return ce.current.useReducer(F,B,ge)},pt.useRef=function(F){return ce.current.useRef(F)},pt.useState=function(F){return ce.current.useState(F)},pt.useSyncExternalStore=function(F,B,ge){return ce.current.useSyncExternalStore(F,B,ge)},pt.useTransition=function(){return ce.current.useTransition()},pt.version="18.3.1",pt}var kp;function Qd(){return kp||(kp=1,Pu.exports=v_()),Pu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp;function x_(){if(Fp)return Fo;Fp=1;var s=Qd(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function d(u,h,m){var _,v={},x=null,S=null;m!==void 0&&(x=""+m),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(S=h.ref);for(_ in h)r.call(h,_)&&!l.hasOwnProperty(_)&&(v[_]=h[_]);if(u&&u.defaultProps)for(_ in h=u.defaultProps,h)v[_]===void 0&&(v[_]=h[_]);return{$$typeof:e,type:u,key:x,ref:S,props:v,_owner:a.current}}return Fo.Fragment=n,Fo.jsx=d,Fo.jsxs=d,Fo}var Op;function y_(){return Op||(Op=1,bu.exports=x_()),bu.exports}var D=y_(),dt=Qd();const S_=ig(dt);var il={},Lu={exports:{}},Un={},Du={exports:{}},Nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function M_(){return zp||(zp=1,(function(s){function e(G,ue){var ae=G.length;G.push(ue);e:for(;0<ae;){var F=ae-1>>>1,B=G[F];if(0<a(B,ue))G[F]=ue,G[ae]=B,ae=F;else break e}}function n(G){return G.length===0?null:G[0]}function r(G){if(G.length===0)return null;var ue=G[0],ae=G.pop();if(ae!==ue){G[0]=ae;e:for(var F=0,B=G.length,ge=B>>>1;F<ge;){var Z=2*(F+1)-1,fe=G[Z],Me=Z+1,ve=G[Me];if(0>a(fe,ae))Me<B&&0>a(ve,fe)?(G[F]=ve,G[Me]=ae,F=Me):(G[F]=fe,G[Z]=ae,F=Z);else if(Me<B&&0>a(ve,ae))G[F]=ve,G[Me]=ae,F=Me;else break e}}return ue}function a(G,ue){var ae=G.sortIndex-ue.sortIndex;return ae!==0?ae:G.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var d=Date,u=d.now();s.unstable_now=function(){return d.now()-u}}var h=[],m=[],_=1,v=null,x=3,S=!1,E=!1,w=!1,y=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(G){for(var ue=n(m);ue!==null;){if(ue.callback===null)r(m);else if(ue.startTime<=G)r(m),ue.sortIndex=ue.expirationTime,e(h,ue);else break;ue=n(m)}}function C(G){if(w=!1,L(G),!E)if(n(h)!==null)E=!0,se(V);else{var ue=n(m);ue!==null&&ce(C,ue.startTime-G)}}function V(G,ue){E=!1,w&&(w=!1,g(O),O=-1),S=!0;var ae=x;try{for(L(ue),v=n(h);v!==null&&(!(v.expirationTime>ue)||G&&!z());){var F=v.callback;if(typeof F=="function"){v.callback=null,x=v.priorityLevel;var B=F(v.expirationTime<=ue);ue=s.unstable_now(),typeof B=="function"?v.callback=B:v===n(h)&&r(h),L(ue)}else r(h);v=n(h)}if(v!==null)var ge=!0;else{var Z=n(m);Z!==null&&ce(C,Z.startTime-ue),ge=!1}return ge}finally{v=null,x=ae,S=!1}}var k=!1,U=null,O=-1,b=5,A=-1;function z(){return!(s.unstable_now()-A<b)}function te(){if(U!==null){var G=s.unstable_now();A=G;var ue=!0;try{ue=U(!0,G)}finally{ue?Q():(k=!1,U=null)}}else k=!1}var Q;if(typeof P=="function")Q=function(){P(te)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,de=le.port2;le.port1.onmessage=te,Q=function(){de.postMessage(null)}}else Q=function(){y(te,0)};function se(G){U=G,k||(k=!0,Q())}function ce(G,ue){O=y(function(){G(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(G){G.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,se(V))},s.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<G?Math.floor(1e3/G):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return n(h)},s.unstable_next=function(G){switch(x){case 1:case 2:case 3:var ue=3;break;default:ue=x}var ae=x;x=ue;try{return G()}finally{x=ae}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(G,ue){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var ae=x;x=G;try{return ue()}finally{x=ae}},s.unstable_scheduleCallback=function(G,ue,ae){var F=s.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?F+ae:F):ae=F,G){case 1:var B=-1;break;case 2:B=250;break;case 5:B=1073741823;break;case 4:B=1e4;break;default:B=5e3}return B=ae+B,G={id:_++,callback:ue,priorityLevel:G,startTime:ae,expirationTime:B,sortIndex:-1},ae>F?(G.sortIndex=ae,e(m,G),n(h)===null&&G===n(m)&&(w?(g(O),O=-1):w=!0,ce(C,ae-F))):(G.sortIndex=B,e(h,G),E||S||(E=!0,se(V))),G},s.unstable_shouldYield=z,s.unstable_wrapCallback=function(G){var ue=x;return function(){var ae=x;x=ue;try{return G.apply(this,arguments)}finally{x=ae}}}})(Nu)),Nu}var Bp;function E_(){return Bp||(Bp=1,Du.exports=M_()),Du.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hp;function w_(){if(Hp)return Un;Hp=1;var s=Qd(),e=E_();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(a[t]=i,t=0;t<i.length;t++)r.add(i[t])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},v={};function x(t){return h.call(v,t)?!0:h.call(_,t)?!1:m.test(t)?v[t]=!0:(_[t]=!0,!1)}function S(t,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function E(t,i,o,c){if(i===null||typeof i>"u"||S(t,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(t,i,o,c,f,p,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=t,this.type=i,this.sanitizeURL=p,this.removeEmptyString=M}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){y[t]=new w(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];y[i]=new w(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){y[t]=new w(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){y[t]=new w(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){y[t]=new w(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){y[t]=new w(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){y[t]=new w(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){y[t]=new w(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){y[t]=new w(t,5,!1,t.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function P(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(g,P);y[i]=new w(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(g,P);y[i]=new w(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(g,P);y[i]=new w(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){y[t]=new w(t,1,!1,t.toLowerCase(),null,!1,!1)}),y.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){y[t]=new w(t,1,!1,t.toLowerCase(),null,!0,!0)});function L(t,i,o,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,f,c)&&(o=null),c||f===null?x(i)&&(o===null?t.removeAttribute(i):t.setAttribute(i,""+o)):f.mustUseProperty?t[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,c=f.attributeNamespace,o===null?t.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,c?t.setAttributeNS(c,i,o):t.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),k=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),z=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),G=Symbol.iterator;function ue(t){return t===null||typeof t!="object"?null:(t=G&&t[G]||t["@@iterator"],typeof t=="function"?t:null)}var ae=Object.assign,F;function B(t){if(F===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+t}var ge=!1;function Z(t,i){if(!t||ge)return"";ge=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ne){var c=ne}Reflect.construct(t,[],i)}else{try{i.call()}catch(ne){c=ne}t.call(i.prototype)}else{try{throw Error()}catch(ne){c=ne}t()}}catch(ne){if(ne&&c&&typeof ne.stack=="string"){for(var f=ne.stack.split(`
`),p=c.stack.split(`
`),M=f.length-1,I=p.length-1;1<=M&&0<=I&&f[M]!==p[I];)I--;for(;1<=M&&0<=I;M--,I--)if(f[M]!==p[I]){if(M!==1||I!==1)do if(M--,I--,0>I||f[M]!==p[I]){var H=`
`+f[M].replace(" at new "," at ");return t.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",t.displayName)),H}while(1<=M&&0<=I);break}}}finally{ge=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?B(t):""}function fe(t){switch(t.tag){case 5:return B(t.type);case 16:return B("Lazy");case 13:return B("Suspense");case 19:return B("SuspenseList");case 0:case 2:case 15:return t=Z(t.type,!1),t;case 11:return t=Z(t.type.render,!1),t;case 1:return t=Z(t.type,!0),t;default:return""}}function Me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case U:return"Fragment";case k:return"Portal";case b:return"Profiler";case O:return"StrictMode";case Q:return"Suspense";case le:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case z:return(t.displayName||"Context")+".Consumer";case A:return(t._context.displayName||"Context")+".Provider";case te:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case de:return i=t.displayName||null,i!==null?i:Me(t.type)||"Memo";case se:i=t._payload,t=t._init;try{return Me(t(i))}catch{}}return null}function ve(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ne(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function qe(t){var i=Ne(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,p=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){c=""+M,p.call(this,M)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(M){c=""+M},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function vt(t){t._valueTracker||(t._valueTracker=qe(t))}function lt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return t&&(c=Ne(t)?t.checked?"true":"false":t.value),t=c,t!==o?(i.setValue(t),!0):!1}function Pt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function X(t,i){var o=i.checked;return ae({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function en(t,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Ce(i.value!=null?i.value:o),t._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function mt(t,i){i=i.checked,i!=null&&L(t,"checked",i,!1)}function ft(t,i){mt(t,i);var o=Ce(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(c==="submit"||c==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?Rt(t,i.type,o):i.hasOwnProperty("defaultValue")&&Rt(t,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function $e(t,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,o||i===t.value||(t.value=i),t.defaultValue=i}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Rt(t,i,o){(i!=="number"||Pt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Ye=Array.isArray;function N(t,i,o,c){if(t=t.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<t.length;o++)f=i.hasOwnProperty("$"+t[o].value),t[o].selected!==f&&(t[o].selected=f),f&&c&&(t[o].defaultSelected=!0)}else{for(o=""+Ce(o),i=null,f=0;f<t.length;f++){if(t[f].value===o){t[f].selected=!0,c&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function T(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return ae({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ee(t,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(n(92));if(Ye(o)){if(1<o.length)throw Error(n(93));o=o[0]}i=o}i==null&&(i=""),o=i}t._wrapperState={initialValue:Ce(o)}}function me(t,i){var o=Ce(i.value),c=Ce(i.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),i.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),c!=null&&(t.defaultValue=""+c)}function xe(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function he(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ve(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?he(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Re,Ue=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,f){MSApp.execUnsafeLocalFunction(function(){return t(i,o,c,f)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function ut(t,i){if(i){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=i;return}}t.textContent=i}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fe=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(t){Fe.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Ee[i]=Ee[t]})});function Qe(t,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Ee.hasOwnProperty(t)&&Ee[t]?(""+i).trim():i+"px"}function Je(t,i){t=t.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,f=Qe(o,i[o],c);o==="float"&&(o="cssFloat"),c?t.setProperty(o,f):t[o]=f}}var Oe=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ht(t,i){if(i){if(Oe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function it(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ct=null;function j(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var be=null,oe=null,pe=null;function De(t){if(t=Mo(t)){if(typeof be!="function")throw Error(n(280));var i=t.stateNode;i&&(i=va(i),be(t.stateNode,t.type,i))}}function Le(t){oe?pe?pe.push(t):pe=[t]:oe=t}function rt(){if(oe){var t=oe,i=pe;if(pe=oe=null,De(t),i)for(t=0;t<i.length;t++)De(i[t])}}function It(t,i){return t(i)}function qt(){}var yt=!1;function Rn(t,i,o){if(yt)return t(i,o);yt=!0;try{return It(t,i,o)}finally{yt=!1,(oe!==null||pe!==null)&&(qt(),rt())}}function vn(t,i){var o=t.stateNode;if(o===null)return null;var c=va(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,i,typeof o));return o}var is=!1;if(u)try{var Xi={};Object.defineProperty(Xi,"passive",{get:function(){is=!0}}),window.addEventListener("test",Xi,Xi),window.removeEventListener("test",Xi,Xi)}catch{is=!1}function wi(t,i,o,c,f,p,M,I,H){var ne=Array.prototype.slice.call(arguments,3);try{i.apply(o,ne)}catch(ye){this.onError(ye)}}var Ti=!1,Ar=null,Cr=!1,Yi=null,Qo={onError:function(t){Ti=!0,Ar=t}};function rs(t,i,o,c,f,p,M,I,H){Ti=!1,Ar=null,wi.apply(Qo,arguments)}function Jo(t,i,o,c,f,p,M,I,H){if(rs.apply(this,arguments),Ti){if(Ti){var ne=Ar;Ti=!1,Ar=null}else throw Error(n(198));Cr||(Cr=!0,Yi=ne)}}function mi(t){var i=t,o=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(o=i.return),t=i.return;while(t)}return i.tag===3?o:null}function ea(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function ta(t){if(mi(t)!==t)throw Error(n(188))}function Zl(t){var i=t.alternate;if(!i){if(i=mi(t),i===null)throw Error(n(188));return i!==t?null:t}for(var o=t,c=i;;){var f=o.return;if(f===null)break;var p=f.alternate;if(p===null){if(c=f.return,c!==null){o=c;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===o)return ta(f),t;if(p===c)return ta(f),i;p=p.sibling}throw Error(n(188))}if(o.return!==c.return)o=f,c=p;else{for(var M=!1,I=f.child;I;){if(I===o){M=!0,o=f,c=p;break}if(I===c){M=!0,c=f,o=p;break}I=I.sibling}if(!M){for(I=p.child;I;){if(I===o){M=!0,o=p,c=f;break}if(I===c){M=!0,c=p,o=f;break}I=I.sibling}if(!M)throw Error(n(189))}}if(o.alternate!==c)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:i}function R(t){return t=Zl(t),t!==null?Y(t):null}function Y(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=Y(t);if(i!==null)return i;t=t.sibling}return null}var ie=e.unstable_scheduleCallback,re=e.unstable_cancelCallback,q=e.unstable_shouldYield,Ae=e.unstable_requestPaint,we=e.unstable_now,Ge=e.unstable_getCurrentPriorityLevel,Be=e.unstable_ImmediatePriority,et=e.unstable_UserBlockingPriority,nt=e.unstable_NormalPriority,We=e.unstable_LowPriority,xt=e.unstable_IdlePriority,At=null,gt=null;function cn(t){if(gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(At,t,void 0,(t.current.flags&128)===128)}catch{}}var st=Math.clz32?Math.clz32:Et,Xe=Math.log,ii=Math.LN2;function Et(t){return t>>>=0,t===0?32:31-(Xe(t)/ii|0)|0}var un=64,ri=4194304;function $t(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function gi(t,i){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,p=t.pingedLanes,M=o&268435455;if(M!==0){var I=M&~f;I!==0?c=$t(I):(p&=M,p!==0&&(c=$t(p)))}else M=o&~f,M!==0?c=$t(M):p!==0&&(c=$t(p));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=c;0<i;)o=31-st(i),f=1<<o,c|=t[o],i&=~f;return c}function Dt(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wn(t,i){for(var o=t.suspendedLanes,c=t.pingedLanes,f=t.expirationTimes,p=t.pendingLanes;0<p;){var M=31-st(p),I=1<<M,H=f[M];H===-1?((I&o)===0||(I&c)!==0)&&(f[M]=Dt(I,i)):H<=i&&(t.expiredLanes|=I),p&=~I}}function Ai(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function xn(){var t=un;return un<<=1,(un&4194240)===0&&(un=64),t}function jn(t){for(var i=[],o=0;31>o;o++)i.push(t);return i}function bn(t,i,o){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-st(i),t[i]=o}function na(t,i){var o=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var c=t.eventTimes;for(t=t.expirationTimes;0<o;){var f=31-st(o),p=1<<f;i[f]=0,c[f]=-1,t[f]=-1,o&=~p}}function Ql(t,i){var o=t.entangledLanes|=i;for(t=t.entanglements;o;){var c=31-st(o),f=1<<c;f&i|t[c]&i&&(t[c]|=i),o&=~f}}var bt=0;function hf(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var pf,Jl,mf,gf,_f,ec=!1,ia=[],qi=null,$i=null,Ki=null,so=new Map,oo=new Map,Zi=[],Og="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function vf(t,i){switch(t){case"focusin":case"focusout":qi=null;break;case"dragenter":case"dragleave":$i=null;break;case"mouseover":case"mouseout":Ki=null;break;case"pointerover":case"pointerout":so.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":oo.delete(i.pointerId)}}function ao(t,i,o,c,f,p){return t===null||t.nativeEvent!==p?(t={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:p,targetContainers:[f]},i!==null&&(i=Mo(i),i!==null&&Jl(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function zg(t,i,o,c,f){switch(i){case"focusin":return qi=ao(qi,t,i,o,c,f),!0;case"dragenter":return $i=ao($i,t,i,o,c,f),!0;case"mouseover":return Ki=ao(Ki,t,i,o,c,f),!0;case"pointerover":var p=f.pointerId;return so.set(p,ao(so.get(p)||null,t,i,o,c,f)),!0;case"gotpointercapture":return p=f.pointerId,oo.set(p,ao(oo.get(p)||null,t,i,o,c,f)),!0}return!1}function xf(t){var i=Rr(t.target);if(i!==null){var o=mi(i);if(o!==null){if(i=o.tag,i===13){if(i=ea(o),i!==null){t.blockedOn=i,_f(t.priority,function(){mf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ra(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var o=nc(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var c=new o.constructor(o.type,o);Ct=c,o.target.dispatchEvent(c),Ct=null}else return i=Mo(o),i!==null&&Jl(i),t.blockedOn=o,!1;i.shift()}return!0}function yf(t,i,o){ra(t)&&o.delete(i)}function Bg(){ec=!1,qi!==null&&ra(qi)&&(qi=null),$i!==null&&ra($i)&&($i=null),Ki!==null&&ra(Ki)&&(Ki=null),so.forEach(yf),oo.forEach(yf)}function lo(t,i){t.blockedOn===i&&(t.blockedOn=null,ec||(ec=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Bg)))}function co(t){function i(f){return lo(f,t)}if(0<ia.length){lo(ia[0],t);for(var o=1;o<ia.length;o++){var c=ia[o];c.blockedOn===t&&(c.blockedOn=null)}}for(qi!==null&&lo(qi,t),$i!==null&&lo($i,t),Ki!==null&&lo(Ki,t),so.forEach(i),oo.forEach(i),o=0;o<Zi.length;o++)c=Zi[o],c.blockedOn===t&&(c.blockedOn=null);for(;0<Zi.length&&(o=Zi[0],o.blockedOn===null);)xf(o),o.blockedOn===null&&Zi.shift()}var ss=C.ReactCurrentBatchConfig,sa=!0;function Hg(t,i,o,c){var f=bt,p=ss.transition;ss.transition=null;try{bt=1,tc(t,i,o,c)}finally{bt=f,ss.transition=p}}function Vg(t,i,o,c){var f=bt,p=ss.transition;ss.transition=null;try{bt=4,tc(t,i,o,c)}finally{bt=f,ss.transition=p}}function tc(t,i,o,c){if(sa){var f=nc(t,i,o,c);if(f===null)xc(t,i,c,oa,o),vf(t,c);else if(zg(f,t,i,o,c))c.stopPropagation();else if(vf(t,c),i&4&&-1<Og.indexOf(t)){for(;f!==null;){var p=Mo(f);if(p!==null&&pf(p),p=nc(t,i,o,c),p===null&&xc(t,i,c,oa,o),p===f)break;f=p}f!==null&&c.stopPropagation()}else xc(t,i,c,null,o)}}var oa=null;function nc(t,i,o,c){if(oa=null,t=j(c),t=Rr(t),t!==null)if(i=mi(t),i===null)t=null;else if(o=i.tag,o===13){if(t=ea(i),t!==null)return t;t=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return oa=t,null}function Sf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ge()){case Be:return 1;case et:return 4;case nt:case We:return 16;case xt:return 536870912;default:return 16}default:return 16}}var Qi=null,ic=null,aa=null;function Mf(){if(aa)return aa;var t,i=ic,o=i.length,c,f="value"in Qi?Qi.value:Qi.textContent,p=f.length;for(t=0;t<o&&i[t]===f[t];t++);var M=o-t;for(c=1;c<=M&&i[o-c]===f[p-c];c++);return aa=f.slice(t,1<c?1-c:void 0)}function la(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function ca(){return!0}function Ef(){return!1}function kn(t){function i(o,c,f,p,M){this._reactName=o,this._targetInst=f,this.type=c,this.nativeEvent=p,this.target=M,this.currentTarget=null;for(var I in t)t.hasOwnProperty(I)&&(o=t[I],this[I]=o?o(p):p[I]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?ca:Ef,this.isPropagationStopped=Ef,this}return ae(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=ca)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=ca)},persist:function(){},isPersistent:ca}),i}var os={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rc=kn(os),uo=ae({},os,{view:0,detail:0}),Gg=kn(uo),sc,oc,fo,ua=ae({},uo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==fo&&(fo&&t.type==="mousemove"?(sc=t.screenX-fo.screenX,oc=t.screenY-fo.screenY):oc=sc=0,fo=t),sc)},movementY:function(t){return"movementY"in t?t.movementY:oc}}),wf=kn(ua),Wg=ae({},ua,{dataTransfer:0}),jg=kn(Wg),Xg=ae({},uo,{relatedTarget:0}),ac=kn(Xg),Yg=ae({},os,{animationName:0,elapsedTime:0,pseudoElement:0}),qg=kn(Yg),$g=ae({},os,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Kg=kn($g),Zg=ae({},os,{data:0}),Tf=kn(Zg),Qg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Jg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},e0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function t0(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=e0[t])?!!i[t]:!1}function lc(){return t0}var n0=ae({},uo,{key:function(t){if(t.key){var i=Qg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=la(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Jg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lc,charCode:function(t){return t.type==="keypress"?la(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?la(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),i0=kn(n0),r0=ae({},ua,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Af=kn(r0),s0=ae({},uo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lc}),o0=kn(s0),a0=ae({},os,{propertyName:0,elapsedTime:0,pseudoElement:0}),l0=kn(a0),c0=ae({},ua,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),u0=kn(c0),d0=[9,13,27,32],cc=u&&"CompositionEvent"in window,ho=null;u&&"documentMode"in document&&(ho=document.documentMode);var f0=u&&"TextEvent"in window&&!ho,Cf=u&&(!cc||ho&&8<ho&&11>=ho),Rf=" ",bf=!1;function Pf(t,i){switch(t){case"keyup":return d0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var as=!1;function h0(t,i){switch(t){case"compositionend":return Lf(i);case"keypress":return i.which!==32?null:(bf=!0,Rf);case"textInput":return t=i.data,t===Rf&&bf?null:t;default:return null}}function p0(t,i){if(as)return t==="compositionend"||!cc&&Pf(t,i)?(t=Mf(),aa=ic=Qi=null,as=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Cf&&i.locale!=="ko"?null:i.data;default:return null}}var m0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Df(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!m0[t.type]:i==="textarea"}function Nf(t,i,o,c){Le(c),i=ma(i,"onChange"),0<i.length&&(o=new rc("onChange","change",null,o,c),t.push({event:o,listeners:i}))}var po=null,mo=null;function g0(t){Zf(t,0)}function da(t){var i=fs(t);if(lt(i))return t}function _0(t,i){if(t==="change")return i}var If=!1;if(u){var uc;if(u){var dc="oninput"in document;if(!dc){var Uf=document.createElement("div");Uf.setAttribute("oninput","return;"),dc=typeof Uf.oninput=="function"}uc=dc}else uc=!1;If=uc&&(!document.documentMode||9<document.documentMode)}function kf(){po&&(po.detachEvent("onpropertychange",Ff),mo=po=null)}function Ff(t){if(t.propertyName==="value"&&da(mo)){var i=[];Nf(i,mo,t,j(t)),Rn(g0,i)}}function v0(t,i,o){t==="focusin"?(kf(),po=i,mo=o,po.attachEvent("onpropertychange",Ff)):t==="focusout"&&kf()}function x0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return da(mo)}function y0(t,i){if(t==="click")return da(i)}function S0(t,i){if(t==="input"||t==="change")return da(i)}function M0(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var si=typeof Object.is=="function"?Object.is:M0;function go(t,i){if(si(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var o=Object.keys(t),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var f=o[c];if(!h.call(i,f)||!si(t[f],i[f]))return!1}return!0}function Of(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function zf(t,i){var o=Of(t);t=0;for(var c;o;){if(o.nodeType===3){if(c=t+o.textContent.length,t<=i&&c>=i)return{node:o,offset:i-t};t=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Of(o)}}function Bf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Bf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Hf(){for(var t=window,i=Pt();i instanceof t.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)t=i.contentWindow;else break;i=Pt(t.document)}return i}function fc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function E0(t){var i=Hf(),o=t.focusedElem,c=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&Bf(o.ownerDocument.documentElement,o)){if(c!==null&&fc(o)){if(i=c.start,t=c.end,t===void 0&&(t=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(t,o.value.length);else if(t=(i=o.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=o.textContent.length,p=Math.min(c.start,f);c=c.end===void 0?p:Math.min(c.end,f),!t.extend&&p>c&&(f=c,c=p,p=f),f=zf(o,p);var M=zf(o,c);f&&M&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==M.node||t.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),p>c?(t.addRange(i),t.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),t.addRange(i)))}}for(i=[],t=o;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)t=i[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var w0=u&&"documentMode"in document&&11>=document.documentMode,ls=null,hc=null,_o=null,pc=!1;function Vf(t,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;pc||ls==null||ls!==Pt(c)||(c=ls,"selectionStart"in c&&fc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),_o&&go(_o,c)||(_o=c,c=ma(hc,"onSelect"),0<c.length&&(i=new rc("onSelect","select",null,i,o),t.push({event:i,listeners:c}),i.target=ls)))}function fa(t,i){var o={};return o[t.toLowerCase()]=i.toLowerCase(),o["Webkit"+t]="webkit"+i,o["Moz"+t]="moz"+i,o}var cs={animationend:fa("Animation","AnimationEnd"),animationiteration:fa("Animation","AnimationIteration"),animationstart:fa("Animation","AnimationStart"),transitionend:fa("Transition","TransitionEnd")},mc={},Gf={};u&&(Gf=document.createElement("div").style,"AnimationEvent"in window||(delete cs.animationend.animation,delete cs.animationiteration.animation,delete cs.animationstart.animation),"TransitionEvent"in window||delete cs.transitionend.transition);function ha(t){if(mc[t])return mc[t];if(!cs[t])return t;var i=cs[t],o;for(o in i)if(i.hasOwnProperty(o)&&o in Gf)return mc[t]=i[o];return t}var Wf=ha("animationend"),jf=ha("animationiteration"),Xf=ha("animationstart"),Yf=ha("transitionend"),qf=new Map,$f="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ji(t,i){qf.set(t,i),l(i,[t])}for(var gc=0;gc<$f.length;gc++){var _c=$f[gc],T0=_c.toLowerCase(),A0=_c[0].toUpperCase()+_c.slice(1);Ji(T0,"on"+A0)}Ji(Wf,"onAnimationEnd"),Ji(jf,"onAnimationIteration"),Ji(Xf,"onAnimationStart"),Ji("dblclick","onDoubleClick"),Ji("focusin","onFocus"),Ji("focusout","onBlur"),Ji(Yf,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),C0=new Set("cancel close invalid load scroll toggle".split(" ").concat(vo));function Kf(t,i,o){var c=t.type||"unknown-event";t.currentTarget=o,Jo(c,i,void 0,t),t.currentTarget=null}function Zf(t,i){i=(i&4)!==0;for(var o=0;o<t.length;o++){var c=t[o],f=c.event;c=c.listeners;e:{var p=void 0;if(i)for(var M=c.length-1;0<=M;M--){var I=c[M],H=I.instance,ne=I.currentTarget;if(I=I.listener,H!==p&&f.isPropagationStopped())break e;Kf(f,I,ne),p=H}else for(M=0;M<c.length;M++){if(I=c[M],H=I.instance,ne=I.currentTarget,I=I.listener,H!==p&&f.isPropagationStopped())break e;Kf(f,I,ne),p=H}}}if(Cr)throw t=Yi,Cr=!1,Yi=null,t}function Ut(t,i){var o=i[Tc];o===void 0&&(o=i[Tc]=new Set);var c=t+"__bubble";o.has(c)||(Qf(i,t,2,!1),o.add(c))}function vc(t,i,o){var c=0;i&&(c|=4),Qf(o,t,c,i)}var pa="_reactListening"+Math.random().toString(36).slice(2);function xo(t){if(!t[pa]){t[pa]=!0,r.forEach(function(o){o!=="selectionchange"&&(C0.has(o)||vc(o,!1,t),vc(o,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[pa]||(i[pa]=!0,vc("selectionchange",!1,i))}}function Qf(t,i,o,c){switch(Sf(i)){case 1:var f=Hg;break;case 4:f=Vg;break;default:f=tc}o=f.bind(null,i,o,t),f=void 0,!is||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?t.addEventListener(i,o,{capture:!0,passive:f}):t.addEventListener(i,o,!0):f!==void 0?t.addEventListener(i,o,{passive:f}):t.addEventListener(i,o,!1)}function xc(t,i,o,c,f){var p=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var M=c.tag;if(M===3||M===4){var I=c.stateNode.containerInfo;if(I===f||I.nodeType===8&&I.parentNode===f)break;if(M===4)for(M=c.return;M!==null;){var H=M.tag;if((H===3||H===4)&&(H=M.stateNode.containerInfo,H===f||H.nodeType===8&&H.parentNode===f))return;M=M.return}for(;I!==null;){if(M=Rr(I),M===null)return;if(H=M.tag,H===5||H===6){c=p=M;continue e}I=I.parentNode}}c=c.return}Rn(function(){var ne=p,ye=j(o),Se=[];e:{var _e=qf.get(t);if(_e!==void 0){var Ie=rc,ze=t;switch(t){case"keypress":if(la(o)===0)break e;case"keydown":case"keyup":Ie=i0;break;case"focusin":ze="focus",Ie=ac;break;case"focusout":ze="blur",Ie=ac;break;case"beforeblur":case"afterblur":Ie=ac;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=wf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=jg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=o0;break;case Wf:case jf:case Xf:Ie=qg;break;case Yf:Ie=l0;break;case"scroll":Ie=Gg;break;case"wheel":Ie=u0;break;case"copy":case"cut":case"paste":Ie=Kg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=Af}var He=(i&4)!==0,Wt=!He&&t==="scroll",K=He?_e!==null?_e+"Capture":null:_e;He=[];for(var W=ne,J;W!==null;){J=W;var Te=J.stateNode;if(J.tag===5&&Te!==null&&(J=Te,K!==null&&(Te=vn(W,K),Te!=null&&He.push(yo(W,Te,J)))),Wt)break;W=W.return}0<He.length&&(_e=new Ie(_e,ze,null,o,ye),Se.push({event:_e,listeners:He}))}}if((i&7)===0){e:{if(_e=t==="mouseover"||t==="pointerover",Ie=t==="mouseout"||t==="pointerout",_e&&o!==Ct&&(ze=o.relatedTarget||o.fromElement)&&(Rr(ze)||ze[Ci]))break e;if((Ie||_e)&&(_e=ye.window===ye?ye:(_e=ye.ownerDocument)?_e.defaultView||_e.parentWindow:window,Ie?(ze=o.relatedTarget||o.toElement,Ie=ne,ze=ze?Rr(ze):null,ze!==null&&(Wt=mi(ze),ze!==Wt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Ie=null,ze=ne),Ie!==ze)){if(He=wf,Te="onMouseLeave",K="onMouseEnter",W="mouse",(t==="pointerout"||t==="pointerover")&&(He=Af,Te="onPointerLeave",K="onPointerEnter",W="pointer"),Wt=Ie==null?_e:fs(Ie),J=ze==null?_e:fs(ze),_e=new He(Te,W+"leave",Ie,o,ye),_e.target=Wt,_e.relatedTarget=J,Te=null,Rr(ye)===ne&&(He=new He(K,W+"enter",ze,o,ye),He.target=J,He.relatedTarget=Wt,Te=He),Wt=Te,Ie&&ze)t:{for(He=Ie,K=ze,W=0,J=He;J;J=us(J))W++;for(J=0,Te=K;Te;Te=us(Te))J++;for(;0<W-J;)He=us(He),W--;for(;0<J-W;)K=us(K),J--;for(;W--;){if(He===K||K!==null&&He===K.alternate)break t;He=us(He),K=us(K)}He=null}else He=null;Ie!==null&&Jf(Se,_e,Ie,He,!1),ze!==null&&Wt!==null&&Jf(Se,Wt,ze,He,!0)}}e:{if(_e=ne?fs(ne):window,Ie=_e.nodeName&&_e.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&_e.type==="file")var je=_0;else if(Df(_e))if(If)je=S0;else{je=x0;var Ke=v0}else(Ie=_e.nodeName)&&Ie.toLowerCase()==="input"&&(_e.type==="checkbox"||_e.type==="radio")&&(je=y0);if(je&&(je=je(t,ne))){Nf(Se,je,o,ye);break e}Ke&&Ke(t,_e,ne),t==="focusout"&&(Ke=_e._wrapperState)&&Ke.controlled&&_e.type==="number"&&Rt(_e,"number",_e.value)}switch(Ke=ne?fs(ne):window,t){case"focusin":(Df(Ke)||Ke.contentEditable==="true")&&(ls=Ke,hc=ne,_o=null);break;case"focusout":_o=hc=ls=null;break;case"mousedown":pc=!0;break;case"contextmenu":case"mouseup":case"dragend":pc=!1,Vf(Se,o,ye);break;case"selectionchange":if(w0)break;case"keydown":case"keyup":Vf(Se,o,ye)}var Ze;if(cc)e:{switch(t){case"compositionstart":var tt="onCompositionStart";break e;case"compositionend":tt="onCompositionEnd";break e;case"compositionupdate":tt="onCompositionUpdate";break e}tt=void 0}else as?Pf(t,o)&&(tt="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(tt="onCompositionStart");tt&&(Cf&&o.locale!=="ko"&&(as||tt!=="onCompositionStart"?tt==="onCompositionEnd"&&as&&(Ze=Mf()):(Qi=ye,ic="value"in Qi?Qi.value:Qi.textContent,as=!0)),Ke=ma(ne,tt),0<Ke.length&&(tt=new Tf(tt,t,null,o,ye),Se.push({event:tt,listeners:Ke}),Ze?tt.data=Ze:(Ze=Lf(o),Ze!==null&&(tt.data=Ze)))),(Ze=f0?h0(t,o):p0(t,o))&&(ne=ma(ne,"onBeforeInput"),0<ne.length&&(ye=new Tf("onBeforeInput","beforeinput",null,o,ye),Se.push({event:ye,listeners:ne}),ye.data=Ze))}Zf(Se,i)})}function yo(t,i,o){return{instance:t,listener:i,currentTarget:o}}function ma(t,i){for(var o=i+"Capture",c=[];t!==null;){var f=t,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=vn(t,o),p!=null&&c.unshift(yo(t,p,f)),p=vn(t,i),p!=null&&c.push(yo(t,p,f))),t=t.return}return c}function us(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jf(t,i,o,c,f){for(var p=i._reactName,M=[];o!==null&&o!==c;){var I=o,H=I.alternate,ne=I.stateNode;if(H!==null&&H===c)break;I.tag===5&&ne!==null&&(I=ne,f?(H=vn(o,p),H!=null&&M.unshift(yo(o,H,I))):f||(H=vn(o,p),H!=null&&M.push(yo(o,H,I)))),o=o.return}M.length!==0&&t.push({event:i,listeners:M})}var R0=/\r\n?/g,b0=/\u0000|\uFFFD/g;function eh(t){return(typeof t=="string"?t:""+t).replace(R0,`
`).replace(b0,"")}function ga(t,i,o){if(i=eh(i),eh(t)!==i&&o)throw Error(n(425))}function _a(){}var yc=null,Sc=null;function Mc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Ec=typeof setTimeout=="function"?setTimeout:void 0,P0=typeof clearTimeout=="function"?clearTimeout:void 0,th=typeof Promise=="function"?Promise:void 0,L0=typeof queueMicrotask=="function"?queueMicrotask:typeof th<"u"?function(t){return th.resolve(null).then(t).catch(D0)}:Ec;function D0(t){setTimeout(function(){throw t})}function wc(t,i){var o=i,c=0;do{var f=o.nextSibling;if(t.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(c===0){t.removeChild(f),co(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=f}while(o);co(i)}function er(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function nh(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return t;i--}else o==="/$"&&i++}t=t.previousSibling}return null}var ds=Math.random().toString(36).slice(2),_i="__reactFiber$"+ds,So="__reactProps$"+ds,Ci="__reactContainer$"+ds,Tc="__reactEvents$"+ds,N0="__reactListeners$"+ds,I0="__reactHandles$"+ds;function Rr(t){var i=t[_i];if(i)return i;for(var o=t.parentNode;o;){if(i=o[Ci]||o[_i]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(t=nh(t);t!==null;){if(o=t[_i])return o;t=nh(t)}return i}t=o,o=t.parentNode}return null}function Mo(t){return t=t[_i]||t[Ci],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function fs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function va(t){return t[So]||null}var Ac=[],hs=-1;function tr(t){return{current:t}}function kt(t){0>hs||(t.current=Ac[hs],Ac[hs]=null,hs--)}function Nt(t,i){hs++,Ac[hs]=t.current,t.current=i}var nr={},dn=tr(nr),Pn=tr(!1),br=nr;function ps(t,i){var o=t.type.contextTypes;if(!o)return nr;var c=t.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in o)f[p]=i[p];return c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function Ln(t){return t=t.childContextTypes,t!=null}function xa(){kt(Pn),kt(dn)}function ih(t,i,o){if(dn.current!==nr)throw Error(n(168));Nt(dn,i),Nt(Pn,o)}function rh(t,i,o){var c=t.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(n(108,ve(t)||"Unknown",f));return ae({},o,c)}function ya(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||nr,br=dn.current,Nt(dn,t),Nt(Pn,Pn.current),!0}function sh(t,i,o){var c=t.stateNode;if(!c)throw Error(n(169));o?(t=rh(t,i,br),c.__reactInternalMemoizedMergedChildContext=t,kt(Pn),kt(dn),Nt(dn,t)):kt(Pn),Nt(Pn,o)}var Ri=null,Sa=!1,Cc=!1;function oh(t){Ri===null?Ri=[t]:Ri.push(t)}function U0(t){Sa=!0,oh(t)}function ir(){if(!Cc&&Ri!==null){Cc=!0;var t=0,i=bt;try{var o=Ri;for(bt=1;t<o.length;t++){var c=o[t];do c=c(!0);while(c!==null)}Ri=null,Sa=!1}catch(f){throw Ri!==null&&(Ri=Ri.slice(t+1)),ie(Be,ir),f}finally{bt=i,Cc=!1}}return null}var ms=[],gs=0,Ma=null,Ea=0,Xn=[],Yn=0,Pr=null,bi=1,Pi="";function Lr(t,i){ms[gs++]=Ea,ms[gs++]=Ma,Ma=t,Ea=i}function ah(t,i,o){Xn[Yn++]=bi,Xn[Yn++]=Pi,Xn[Yn++]=Pr,Pr=t;var c=bi;t=Pi;var f=32-st(c)-1;c&=~(1<<f),o+=1;var p=32-st(i)+f;if(30<p){var M=f-f%5;p=(c&(1<<M)-1).toString(32),c>>=M,f-=M,bi=1<<32-st(i)+f|o<<f|c,Pi=p+t}else bi=1<<p|o<<f|c,Pi=t}function Rc(t){t.return!==null&&(Lr(t,1),ah(t,1,0))}function bc(t){for(;t===Ma;)Ma=ms[--gs],ms[gs]=null,Ea=ms[--gs],ms[gs]=null;for(;t===Pr;)Pr=Xn[--Yn],Xn[Yn]=null,Pi=Xn[--Yn],Xn[Yn]=null,bi=Xn[--Yn],Xn[Yn]=null}var Fn=null,On=null,Ft=!1,oi=null;function lh(t,i){var o=Zn(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=t,i=t.deletions,i===null?(t.deletions=[o],t.flags|=16):i.push(o)}function ch(t,i){switch(t.tag){case 5:var o=t.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Fn=t,On=er(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Fn=t,On=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Pr!==null?{id:bi,overflow:Pi}:null,t.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Zn(18,null,null,0),o.stateNode=i,o.return=t,t.child=o,Fn=t,On=null,!0):!1;default:return!1}}function Pc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Lc(t){if(Ft){var i=On;if(i){var o=i;if(!ch(t,i)){if(Pc(t))throw Error(n(418));i=er(o.nextSibling);var c=Fn;i&&ch(t,i)?lh(c,o):(t.flags=t.flags&-4097|2,Ft=!1,Fn=t)}}else{if(Pc(t))throw Error(n(418));t.flags=t.flags&-4097|2,Ft=!1,Fn=t}}}function uh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Fn=t}function wa(t){if(t!==Fn)return!1;if(!Ft)return uh(t),Ft=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!Mc(t.type,t.memoizedProps)),i&&(i=On)){if(Pc(t))throw dh(),Error(n(418));for(;i;)lh(t,i),i=er(i.nextSibling)}if(uh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(i===0){On=er(t.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}t=t.nextSibling}On=null}}else On=Fn?er(t.stateNode.nextSibling):null;return!0}function dh(){for(var t=On;t;)t=er(t.nextSibling)}function _s(){On=Fn=null,Ft=!1}function Dc(t){oi===null?oi=[t]:oi.push(t)}var k0=C.ReactCurrentBatchConfig;function Eo(t,i,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var c=o.stateNode}if(!c)throw Error(n(147,t));var f=c,p=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(M){var I=f.refs;M===null?delete I[p]:I[p]=M},i._stringRef=p,i)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function Ta(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function fh(t){var i=t._init;return i(t._payload)}function hh(t){function i(K,W){if(t){var J=K.deletions;J===null?(K.deletions=[W],K.flags|=16):J.push(W)}}function o(K,W){if(!t)return null;for(;W!==null;)i(K,W),W=W.sibling;return null}function c(K,W){for(K=new Map;W!==null;)W.key!==null?K.set(W.key,W):K.set(W.index,W),W=W.sibling;return K}function f(K,W){return K=dr(K,W),K.index=0,K.sibling=null,K}function p(K,W,J){return K.index=J,t?(J=K.alternate,J!==null?(J=J.index,J<W?(K.flags|=2,W):J):(K.flags|=2,W)):(K.flags|=1048576,W)}function M(K){return t&&K.alternate===null&&(K.flags|=2),K}function I(K,W,J,Te){return W===null||W.tag!==6?(W=Eu(J,K.mode,Te),W.return=K,W):(W=f(W,J),W.return=K,W)}function H(K,W,J,Te){var je=J.type;return je===U?ye(K,W,J.props.children,Te,J.key):W!==null&&(W.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===se&&fh(je)===W.type)?(Te=f(W,J.props),Te.ref=Eo(K,W,J),Te.return=K,Te):(Te=$a(J.type,J.key,J.props,null,K.mode,Te),Te.ref=Eo(K,W,J),Te.return=K,Te)}function ne(K,W,J,Te){return W===null||W.tag!==4||W.stateNode.containerInfo!==J.containerInfo||W.stateNode.implementation!==J.implementation?(W=wu(J,K.mode,Te),W.return=K,W):(W=f(W,J.children||[]),W.return=K,W)}function ye(K,W,J,Te,je){return W===null||W.tag!==7?(W=zr(J,K.mode,Te,je),W.return=K,W):(W=f(W,J),W.return=K,W)}function Se(K,W,J){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Eu(""+W,K.mode,J),W.return=K,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case V:return J=$a(W.type,W.key,W.props,null,K.mode,J),J.ref=Eo(K,null,W),J.return=K,J;case k:return W=wu(W,K.mode,J),W.return=K,W;case se:var Te=W._init;return Se(K,Te(W._payload),J)}if(Ye(W)||ue(W))return W=zr(W,K.mode,J,null),W.return=K,W;Ta(K,W)}return null}function _e(K,W,J,Te){var je=W!==null?W.key:null;if(typeof J=="string"&&J!==""||typeof J=="number")return je!==null?null:I(K,W,""+J,Te);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case V:return J.key===je?H(K,W,J,Te):null;case k:return J.key===je?ne(K,W,J,Te):null;case se:return je=J._init,_e(K,W,je(J._payload),Te)}if(Ye(J)||ue(J))return je!==null?null:ye(K,W,J,Te,null);Ta(K,J)}return null}function Ie(K,W,J,Te,je){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return K=K.get(J)||null,I(W,K,""+Te,je);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case V:return K=K.get(Te.key===null?J:Te.key)||null,H(W,K,Te,je);case k:return K=K.get(Te.key===null?J:Te.key)||null,ne(W,K,Te,je);case se:var Ke=Te._init;return Ie(K,W,J,Ke(Te._payload),je)}if(Ye(Te)||ue(Te))return K=K.get(J)||null,ye(W,K,Te,je,null);Ta(W,Te)}return null}function ze(K,W,J,Te){for(var je=null,Ke=null,Ze=W,tt=W=0,rn=null;Ze!==null&&tt<J.length;tt++){Ze.index>tt?(rn=Ze,Ze=null):rn=Ze.sibling;var wt=_e(K,Ze,J[tt],Te);if(wt===null){Ze===null&&(Ze=rn);break}t&&Ze&&wt.alternate===null&&i(K,Ze),W=p(wt,W,tt),Ke===null?je=wt:Ke.sibling=wt,Ke=wt,Ze=rn}if(tt===J.length)return o(K,Ze),Ft&&Lr(K,tt),je;if(Ze===null){for(;tt<J.length;tt++)Ze=Se(K,J[tt],Te),Ze!==null&&(W=p(Ze,W,tt),Ke===null?je=Ze:Ke.sibling=Ze,Ke=Ze);return Ft&&Lr(K,tt),je}for(Ze=c(K,Ze);tt<J.length;tt++)rn=Ie(Ze,K,tt,J[tt],Te),rn!==null&&(t&&rn.alternate!==null&&Ze.delete(rn.key===null?tt:rn.key),W=p(rn,W,tt),Ke===null?je=rn:Ke.sibling=rn,Ke=rn);return t&&Ze.forEach(function(fr){return i(K,fr)}),Ft&&Lr(K,tt),je}function He(K,W,J,Te){var je=ue(J);if(typeof je!="function")throw Error(n(150));if(J=je.call(J),J==null)throw Error(n(151));for(var Ke=je=null,Ze=W,tt=W=0,rn=null,wt=J.next();Ze!==null&&!wt.done;tt++,wt=J.next()){Ze.index>tt?(rn=Ze,Ze=null):rn=Ze.sibling;var fr=_e(K,Ze,wt.value,Te);if(fr===null){Ze===null&&(Ze=rn);break}t&&Ze&&fr.alternate===null&&i(K,Ze),W=p(fr,W,tt),Ke===null?je=fr:Ke.sibling=fr,Ke=fr,Ze=rn}if(wt.done)return o(K,Ze),Ft&&Lr(K,tt),je;if(Ze===null){for(;!wt.done;tt++,wt=J.next())wt=Se(K,wt.value,Te),wt!==null&&(W=p(wt,W,tt),Ke===null?je=wt:Ke.sibling=wt,Ke=wt);return Ft&&Lr(K,tt),je}for(Ze=c(K,Ze);!wt.done;tt++,wt=J.next())wt=Ie(Ze,K,tt,wt.value,Te),wt!==null&&(t&&wt.alternate!==null&&Ze.delete(wt.key===null?tt:wt.key),W=p(wt,W,tt),Ke===null?je=wt:Ke.sibling=wt,Ke=wt);return t&&Ze.forEach(function(m_){return i(K,m_)}),Ft&&Lr(K,tt),je}function Wt(K,W,J,Te){if(typeof J=="object"&&J!==null&&J.type===U&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case V:e:{for(var je=J.key,Ke=W;Ke!==null;){if(Ke.key===je){if(je=J.type,je===U){if(Ke.tag===7){o(K,Ke.sibling),W=f(Ke,J.props.children),W.return=K,K=W;break e}}else if(Ke.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===se&&fh(je)===Ke.type){o(K,Ke.sibling),W=f(Ke,J.props),W.ref=Eo(K,Ke,J),W.return=K,K=W;break e}o(K,Ke);break}else i(K,Ke);Ke=Ke.sibling}J.type===U?(W=zr(J.props.children,K.mode,Te,J.key),W.return=K,K=W):(Te=$a(J.type,J.key,J.props,null,K.mode,Te),Te.ref=Eo(K,W,J),Te.return=K,K=Te)}return M(K);case k:e:{for(Ke=J.key;W!==null;){if(W.key===Ke)if(W.tag===4&&W.stateNode.containerInfo===J.containerInfo&&W.stateNode.implementation===J.implementation){o(K,W.sibling),W=f(W,J.children||[]),W.return=K,K=W;break e}else{o(K,W);break}else i(K,W);W=W.sibling}W=wu(J,K.mode,Te),W.return=K,K=W}return M(K);case se:return Ke=J._init,Wt(K,W,Ke(J._payload),Te)}if(Ye(J))return ze(K,W,J,Te);if(ue(J))return He(K,W,J,Te);Ta(K,J)}return typeof J=="string"&&J!==""||typeof J=="number"?(J=""+J,W!==null&&W.tag===6?(o(K,W.sibling),W=f(W,J),W.return=K,K=W):(o(K,W),W=Eu(J,K.mode,Te),W.return=K,K=W),M(K)):o(K,W)}return Wt}var vs=hh(!0),ph=hh(!1),Aa=tr(null),Ca=null,xs=null,Nc=null;function Ic(){Nc=xs=Ca=null}function Uc(t){var i=Aa.current;kt(Aa),t._currentValue=i}function kc(t,i,o){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===o)break;t=t.return}}function ys(t,i){Ca=t,Nc=xs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Dn=!0),t.firstContext=null)}function qn(t){var i=t._currentValue;if(Nc!==t)if(t={context:t,memoizedValue:i,next:null},xs===null){if(Ca===null)throw Error(n(308));xs=t,Ca.dependencies={lanes:0,firstContext:t}}else xs=xs.next=t;return i}var Dr=null;function Fc(t){Dr===null?Dr=[t]:Dr.push(t)}function mh(t,i,o,c){var f=i.interleaved;return f===null?(o.next=o,Fc(i)):(o.next=f.next,f.next=o),i.interleaved=o,Li(t,c)}function Li(t,i){t.lanes|=i;var o=t.alternate;for(o!==null&&(o.lanes|=i),o=t,t=t.return;t!==null;)t.childLanes|=i,o=t.alternate,o!==null&&(o.childLanes|=i),o=t,t=t.return;return o.tag===3?o.stateNode:null}var rr=!1;function Oc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Di(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function sr(t,i,o){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(St&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Li(t,o)}return f=c.interleaved,f===null?(i.next=i,Fc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Li(t,o)}function Ra(t,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Ql(t,o)}}function _h(t,i){var o=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var f=null,p=null;if(o=o.firstBaseUpdate,o!==null){do{var M={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};p===null?f=p=M:p=p.next=M,o=o.next}while(o!==null);p===null?f=p=i:p=p.next=i}else f=p=i;o={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:c.shared,effects:c.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=i:t.next=i,o.lastBaseUpdate=i}function ba(t,i,o,c){var f=t.updateQueue;rr=!1;var p=f.firstBaseUpdate,M=f.lastBaseUpdate,I=f.shared.pending;if(I!==null){f.shared.pending=null;var H=I,ne=H.next;H.next=null,M===null?p=ne:M.next=ne,M=H;var ye=t.alternate;ye!==null&&(ye=ye.updateQueue,I=ye.lastBaseUpdate,I!==M&&(I===null?ye.firstBaseUpdate=ne:I.next=ne,ye.lastBaseUpdate=H))}if(p!==null){var Se=f.baseState;M=0,ye=ne=H=null,I=p;do{var _e=I.lane,Ie=I.eventTime;if((c&_e)===_e){ye!==null&&(ye=ye.next={eventTime:Ie,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var ze=t,He=I;switch(_e=i,Ie=o,He.tag){case 1:if(ze=He.payload,typeof ze=="function"){Se=ze.call(Ie,Se,_e);break e}Se=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=He.payload,_e=typeof ze=="function"?ze.call(Ie,Se,_e):ze,_e==null)break e;Se=ae({},Se,_e);break e;case 2:rr=!0}}I.callback!==null&&I.lane!==0&&(t.flags|=64,_e=f.effects,_e===null?f.effects=[I]:_e.push(I))}else Ie={eventTime:Ie,lane:_e,tag:I.tag,payload:I.payload,callback:I.callback,next:null},ye===null?(ne=ye=Ie,H=Se):ye=ye.next=Ie,M|=_e;if(I=I.next,I===null){if(I=f.shared.pending,I===null)break;_e=I,I=_e.next,_e.next=null,f.lastBaseUpdate=_e,f.shared.pending=null}}while(!0);if(ye===null&&(H=Se),f.baseState=H,f.firstBaseUpdate=ne,f.lastBaseUpdate=ye,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);Ur|=M,t.lanes=M,t.memoizedState=Se}}function vh(t,i,o){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var c=t[i],f=c.callback;if(f!==null){if(c.callback=null,c=o,typeof f!="function")throw Error(n(191,f));f.call(c)}}}var wo={},vi=tr(wo),To=tr(wo),Ao=tr(wo);function Nr(t){if(t===wo)throw Error(n(174));return t}function zc(t,i){switch(Nt(Ao,i),Nt(To,t),Nt(vi,wo),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ve(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Ve(i,t)}kt(vi),Nt(vi,i)}function Ss(){kt(vi),kt(To),kt(Ao)}function xh(t){Nr(Ao.current);var i=Nr(vi.current),o=Ve(i,t.type);i!==o&&(Nt(To,t),Nt(vi,o))}function Bc(t){To.current===t&&(kt(vi),kt(To))}var zt=tr(0);function Pa(t){for(var i=t;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Hc=[];function Vc(){for(var t=0;t<Hc.length;t++)Hc[t]._workInProgressVersionPrimary=null;Hc.length=0}var La=C.ReactCurrentDispatcher,Gc=C.ReactCurrentBatchConfig,Ir=0,Bt=null,Kt=null,tn=null,Da=!1,Co=!1,Ro=0,F0=0;function fn(){throw Error(n(321))}function Wc(t,i){if(i===null)return!1;for(var o=0;o<i.length&&o<t.length;o++)if(!si(t[o],i[o]))return!1;return!0}function jc(t,i,o,c,f,p){if(Ir=p,Bt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,La.current=t===null||t.memoizedState===null?H0:V0,t=o(c,f),Co){p=0;do{if(Co=!1,Ro=0,25<=p)throw Error(n(301));p+=1,tn=Kt=null,i.updateQueue=null,La.current=G0,t=o(c,f)}while(Co)}if(La.current=Ua,i=Kt!==null&&Kt.next!==null,Ir=0,tn=Kt=Bt=null,Da=!1,i)throw Error(n(300));return t}function Xc(){var t=Ro!==0;return Ro=0,t}function xi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?Bt.memoizedState=tn=t:tn=tn.next=t,tn}function $n(){if(Kt===null){var t=Bt.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var i=tn===null?Bt.memoizedState:tn.next;if(i!==null)tn=i,Kt=t;else{if(t===null)throw Error(n(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},tn===null?Bt.memoizedState=tn=t:tn=tn.next=t}return tn}function bo(t,i){return typeof i=="function"?i(t):i}function Yc(t){var i=$n(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=Kt,f=c.baseQueue,p=o.pending;if(p!==null){if(f!==null){var M=f.next;f.next=p.next,p.next=M}c.baseQueue=f=p,o.pending=null}if(f!==null){p=f.next,c=c.baseState;var I=M=null,H=null,ne=p;do{var ye=ne.lane;if((Ir&ye)===ye)H!==null&&(H=H.next={lane:0,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),c=ne.hasEagerState?ne.eagerState:t(c,ne.action);else{var Se={lane:ye,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null};H===null?(I=H=Se,M=c):H=H.next=Se,Bt.lanes|=ye,Ur|=ye}ne=ne.next}while(ne!==null&&ne!==p);H===null?M=c:H.next=I,si(c,i.memoizedState)||(Dn=!0),i.memoizedState=c,i.baseState=M,i.baseQueue=H,o.lastRenderedState=c}if(t=o.interleaved,t!==null){f=t;do p=f.lane,Bt.lanes|=p,Ur|=p,f=f.next;while(f!==t)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function qc(t){var i=$n(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=o.dispatch,f=o.pending,p=i.memoizedState;if(f!==null){o.pending=null;var M=f=f.next;do p=t(p,M.action),M=M.next;while(M!==f);si(p,i.memoizedState)||(Dn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),o.lastRenderedState=p}return[p,c]}function yh(){}function Sh(t,i){var o=Bt,c=$n(),f=i(),p=!si(c.memoizedState,f);if(p&&(c.memoizedState=f,Dn=!0),c=c.queue,$c(wh.bind(null,o,c,t),[t]),c.getSnapshot!==i||p||tn!==null&&tn.memoizedState.tag&1){if(o.flags|=2048,Po(9,Eh.bind(null,o,c,f,i),void 0,null),nn===null)throw Error(n(349));(Ir&30)!==0||Mh(o,i,f)}return f}function Mh(t,i,o){t.flags|=16384,t={getSnapshot:i,value:o},i=Bt.updateQueue,i===null?(i={lastEffect:null,stores:null},Bt.updateQueue=i,i.stores=[t]):(o=i.stores,o===null?i.stores=[t]:o.push(t))}function Eh(t,i,o,c){i.value=o,i.getSnapshot=c,Th(i)&&Ah(t)}function wh(t,i,o){return o(function(){Th(i)&&Ah(t)})}function Th(t){var i=t.getSnapshot;t=t.value;try{var o=i();return!si(t,o)}catch{return!0}}function Ah(t){var i=Li(t,1);i!==null&&ui(i,t,1,-1)}function Ch(t){var i=xi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:bo,lastRenderedState:t},i.queue=t,t=t.dispatch=B0.bind(null,Bt,t),[i.memoizedState,t]}function Po(t,i,o,c){return t={tag:t,create:i,destroy:o,deps:c,next:null},i=Bt.updateQueue,i===null?(i={lastEffect:null,stores:null},Bt.updateQueue=i,i.lastEffect=t.next=t):(o=i.lastEffect,o===null?i.lastEffect=t.next=t:(c=o.next,o.next=t,t.next=c,i.lastEffect=t)),t}function Rh(){return $n().memoizedState}function Na(t,i,o,c){var f=xi();Bt.flags|=t,f.memoizedState=Po(1|i,o,void 0,c===void 0?null:c)}function Ia(t,i,o,c){var f=$n();c=c===void 0?null:c;var p=void 0;if(Kt!==null){var M=Kt.memoizedState;if(p=M.destroy,c!==null&&Wc(c,M.deps)){f.memoizedState=Po(i,o,p,c);return}}Bt.flags|=t,f.memoizedState=Po(1|i,o,p,c)}function bh(t,i){return Na(8390656,8,t,i)}function $c(t,i){return Ia(2048,8,t,i)}function Ph(t,i){return Ia(4,2,t,i)}function Lh(t,i){return Ia(4,4,t,i)}function Dh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Nh(t,i,o){return o=o!=null?o.concat([t]):null,Ia(4,4,Dh.bind(null,i,t),o)}function Kc(){}function Ih(t,i){var o=$n();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Wc(i,c[1])?c[0]:(o.memoizedState=[t,i],t)}function Uh(t,i){var o=$n();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Wc(i,c[1])?c[0]:(t=t(),o.memoizedState=[t,i],t)}function kh(t,i,o){return(Ir&21)===0?(t.baseState&&(t.baseState=!1,Dn=!0),t.memoizedState=o):(si(o,i)||(o=xn(),Bt.lanes|=o,Ur|=o,t.baseState=!0),i)}function O0(t,i){var o=bt;bt=o!==0&&4>o?o:4,t(!0);var c=Gc.transition;Gc.transition={};try{t(!1),i()}finally{bt=o,Gc.transition=c}}function Fh(){return $n().memoizedState}function z0(t,i,o){var c=cr(t);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Oh(t))zh(i,o);else if(o=mh(t,i,o,c),o!==null){var f=Sn();ui(o,t,c,f),Bh(o,i,c)}}function B0(t,i,o){var c=cr(t),f={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Oh(t))zh(i,f);else{var p=t.alternate;if(t.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var M=i.lastRenderedState,I=p(M,o);if(f.hasEagerState=!0,f.eagerState=I,si(I,M)){var H=i.interleaved;H===null?(f.next=f,Fc(i)):(f.next=H.next,H.next=f),i.interleaved=f;return}}catch{}finally{}o=mh(t,i,f,c),o!==null&&(f=Sn(),ui(o,t,c,f),Bh(o,i,c))}}function Oh(t){var i=t.alternate;return t===Bt||i!==null&&i===Bt}function zh(t,i){Co=Da=!0;var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}function Bh(t,i,o){if((o&4194240)!==0){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Ql(t,o)}}var Ua={readContext:qn,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useInsertionEffect:fn,useLayoutEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useMutableSource:fn,useSyncExternalStore:fn,useId:fn,unstable_isNewReconciler:!1},H0={readContext:qn,useCallback:function(t,i){return xi().memoizedState=[t,i===void 0?null:i],t},useContext:qn,useEffect:bh,useImperativeHandle:function(t,i,o){return o=o!=null?o.concat([t]):null,Na(4194308,4,Dh.bind(null,i,t),o)},useLayoutEffect:function(t,i){return Na(4194308,4,t,i)},useInsertionEffect:function(t,i){return Na(4,2,t,i)},useMemo:function(t,i){var o=xi();return i=i===void 0?null:i,t=t(),o.memoizedState=[t,i],t},useReducer:function(t,i,o){var c=xi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},c.queue=t,t=t.dispatch=z0.bind(null,Bt,t),[c.memoizedState,t]},useRef:function(t){var i=xi();return t={current:t},i.memoizedState=t},useState:Ch,useDebugValue:Kc,useDeferredValue:function(t){return xi().memoizedState=t},useTransition:function(){var t=Ch(!1),i=t[0];return t=O0.bind(null,t[1]),xi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,o){var c=Bt,f=xi();if(Ft){if(o===void 0)throw Error(n(407));o=o()}else{if(o=i(),nn===null)throw Error(n(349));(Ir&30)!==0||Mh(c,i,o)}f.memoizedState=o;var p={value:o,getSnapshot:i};return f.queue=p,bh(wh.bind(null,c,p,t),[t]),c.flags|=2048,Po(9,Eh.bind(null,c,p,o,i),void 0,null),o},useId:function(){var t=xi(),i=nn.identifierPrefix;if(Ft){var o=Pi,c=bi;o=(c&~(1<<32-st(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Ro++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=F0++,i=":"+i+"r"+o.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},V0={readContext:qn,useCallback:Ih,useContext:qn,useEffect:$c,useImperativeHandle:Nh,useInsertionEffect:Ph,useLayoutEffect:Lh,useMemo:Uh,useReducer:Yc,useRef:Rh,useState:function(){return Yc(bo)},useDebugValue:Kc,useDeferredValue:function(t){var i=$n();return kh(i,Kt.memoizedState,t)},useTransition:function(){var t=Yc(bo)[0],i=$n().memoizedState;return[t,i]},useMutableSource:yh,useSyncExternalStore:Sh,useId:Fh,unstable_isNewReconciler:!1},G0={readContext:qn,useCallback:Ih,useContext:qn,useEffect:$c,useImperativeHandle:Nh,useInsertionEffect:Ph,useLayoutEffect:Lh,useMemo:Uh,useReducer:qc,useRef:Rh,useState:function(){return qc(bo)},useDebugValue:Kc,useDeferredValue:function(t){var i=$n();return Kt===null?i.memoizedState=t:kh(i,Kt.memoizedState,t)},useTransition:function(){var t=qc(bo)[0],i=$n().memoizedState;return[t,i]},useMutableSource:yh,useSyncExternalStore:Sh,useId:Fh,unstable_isNewReconciler:!1};function ai(t,i){if(t&&t.defaultProps){i=ae({},i),t=t.defaultProps;for(var o in t)i[o]===void 0&&(i[o]=t[o]);return i}return i}function Zc(t,i,o,c){i=t.memoizedState,o=o(c,i),o=o==null?i:ae({},i,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var ka={isMounted:function(t){return(t=t._reactInternals)?mi(t)===t:!1},enqueueSetState:function(t,i,o){t=t._reactInternals;var c=Sn(),f=cr(t),p=Di(c,f);p.payload=i,o!=null&&(p.callback=o),i=sr(t,p,f),i!==null&&(ui(i,t,f,c),Ra(i,t,f))},enqueueReplaceState:function(t,i,o){t=t._reactInternals;var c=Sn(),f=cr(t),p=Di(c,f);p.tag=1,p.payload=i,o!=null&&(p.callback=o),i=sr(t,p,f),i!==null&&(ui(i,t,f,c),Ra(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var o=Sn(),c=cr(t),f=Di(o,c);f.tag=2,i!=null&&(f.callback=i),i=sr(t,f,c),i!==null&&(ui(i,t,c,o),Ra(i,t,c))}};function Hh(t,i,o,c,f,p,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,p,M):i.prototype&&i.prototype.isPureReactComponent?!go(o,c)||!go(f,p):!0}function Vh(t,i,o){var c=!1,f=nr,p=i.contextType;return typeof p=="object"&&p!==null?p=qn(p):(f=Ln(i)?br:dn.current,c=i.contextTypes,p=(c=c!=null)?ps(t,f):nr),i=new i(o,p),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ka,t.stateNode=i,i._reactInternals=t,c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=p),i}function Gh(t,i,o,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==t&&ka.enqueueReplaceState(i,i.state,null)}function Qc(t,i,o,c){var f=t.stateNode;f.props=o,f.state=t.memoizedState,f.refs={},Oc(t);var p=i.contextType;typeof p=="object"&&p!==null?f.context=qn(p):(p=Ln(i)?br:dn.current,f.context=ps(t,p)),f.state=t.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Zc(t,i,p,o),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&ka.enqueueReplaceState(f,f.state,null),ba(t,o,f,c),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function Ms(t,i){try{var o="",c=i;do o+=fe(c),c=c.return;while(c);var f=o}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:t,source:i,stack:f,digest:null}}function Jc(t,i,o){return{value:t,source:null,stack:o??null,digest:i??null}}function eu(t,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var W0=typeof WeakMap=="function"?WeakMap:Map;function Wh(t,i,o){o=Di(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Ga||(Ga=!0,mu=c),eu(t,i)},o}function jh(t,i,o){o=Di(-1,o),o.tag=3;var c=t.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;o.payload=function(){return c(f)},o.callback=function(){eu(t,i)}}var p=t.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(o.callback=function(){eu(t,i),typeof c!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),o}function Xh(t,i,o){var c=t.pingCache;if(c===null){c=t.pingCache=new W0;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(o)||(f.add(o),t=r_.bind(null,t,i,o),i.then(t,t))}function Yh(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function qh(t,i,o,c,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Di(-1,1),i.tag=2,sr(o,i,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var j0=C.ReactCurrentOwner,Dn=!1;function yn(t,i,o,c){i.child=t===null?ph(i,null,o,c):vs(i,t.child,o,c)}function $h(t,i,o,c,f){o=o.render;var p=i.ref;return ys(i,f),c=jc(t,i,o,c,p,f),o=Xc(),t!==null&&!Dn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Ni(t,i,f)):(Ft&&o&&Rc(i),i.flags|=1,yn(t,i,c,f),i.child)}function Kh(t,i,o,c,f){if(t===null){var p=o.type;return typeof p=="function"&&!Mu(p)&&p.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=p,Zh(t,i,p,c,f)):(t=$a(o.type,null,c,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(p=t.child,(t.lanes&f)===0){var M=p.memoizedProps;if(o=o.compare,o=o!==null?o:go,o(M,c)&&t.ref===i.ref)return Ni(t,i,f)}return i.flags|=1,t=dr(p,c),t.ref=i.ref,t.return=i,i.child=t}function Zh(t,i,o,c,f){if(t!==null){var p=t.memoizedProps;if(go(p,c)&&t.ref===i.ref)if(Dn=!1,i.pendingProps=c=p,(t.lanes&f)!==0)(t.flags&131072)!==0&&(Dn=!0);else return i.lanes=t.lanes,Ni(t,i,f)}return tu(t,i,o,c,f)}function Qh(t,i,o){var c=i.pendingProps,f=c.children,p=t!==null?t.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(ws,zn),zn|=o;else{if((o&1073741824)===0)return t=p!==null?p.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Nt(ws,zn),zn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=p!==null?p.baseLanes:o,Nt(ws,zn),zn|=c}else p!==null?(c=p.baseLanes|o,i.memoizedState=null):c=o,Nt(ws,zn),zn|=c;return yn(t,i,f,o),i.child}function Jh(t,i){var o=i.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function tu(t,i,o,c,f){var p=Ln(o)?br:dn.current;return p=ps(i,p),ys(i,f),o=jc(t,i,o,c,p,f),c=Xc(),t!==null&&!Dn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Ni(t,i,f)):(Ft&&c&&Rc(i),i.flags|=1,yn(t,i,o,f),i.child)}function ep(t,i,o,c,f){if(Ln(o)){var p=!0;ya(i)}else p=!1;if(ys(i,f),i.stateNode===null)Oa(t,i),Vh(i,o,c),Qc(i,o,c,f),c=!0;else if(t===null){var M=i.stateNode,I=i.memoizedProps;M.props=I;var H=M.context,ne=o.contextType;typeof ne=="object"&&ne!==null?ne=qn(ne):(ne=Ln(o)?br:dn.current,ne=ps(i,ne));var ye=o.getDerivedStateFromProps,Se=typeof ye=="function"||typeof M.getSnapshotBeforeUpdate=="function";Se||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(I!==c||H!==ne)&&Gh(i,M,c,ne),rr=!1;var _e=i.memoizedState;M.state=_e,ba(i,c,M,f),H=i.memoizedState,I!==c||_e!==H||Pn.current||rr?(typeof ye=="function"&&(Zc(i,o,ye,c),H=i.memoizedState),(I=rr||Hh(i,o,I,c,_e,H,ne))?(Se||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=H),M.props=c,M.state=H,M.context=ne,c=I):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{M=i.stateNode,gh(t,i),I=i.memoizedProps,ne=i.type===i.elementType?I:ai(i.type,I),M.props=ne,Se=i.pendingProps,_e=M.context,H=o.contextType,typeof H=="object"&&H!==null?H=qn(H):(H=Ln(o)?br:dn.current,H=ps(i,H));var Ie=o.getDerivedStateFromProps;(ye=typeof Ie=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(I!==Se||_e!==H)&&Gh(i,M,c,H),rr=!1,_e=i.memoizedState,M.state=_e,ba(i,c,M,f);var ze=i.memoizedState;I!==Se||_e!==ze||Pn.current||rr?(typeof Ie=="function"&&(Zc(i,o,Ie,c),ze=i.memoizedState),(ne=rr||Hh(i,o,ne,c,_e,ze,H)||!1)?(ye||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(c,ze,H),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(c,ze,H)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||I===t.memoizedProps&&_e===t.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||I===t.memoizedProps&&_e===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=ze),M.props=c,M.state=ze,M.context=H,c=ne):(typeof M.componentDidUpdate!="function"||I===t.memoizedProps&&_e===t.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||I===t.memoizedProps&&_e===t.memoizedState||(i.flags|=1024),c=!1)}return nu(t,i,o,c,p,f)}function nu(t,i,o,c,f,p){Jh(t,i);var M=(i.flags&128)!==0;if(!c&&!M)return f&&sh(i,o,!1),Ni(t,i,p);c=i.stateNode,j0.current=i;var I=M&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,t!==null&&M?(i.child=vs(i,t.child,null,p),i.child=vs(i,null,I,p)):yn(t,i,I,p),i.memoizedState=c.state,f&&sh(i,o,!0),i.child}function tp(t){var i=t.stateNode;i.pendingContext?ih(t,i.pendingContext,i.pendingContext!==i.context):i.context&&ih(t,i.context,!1),zc(t,i.containerInfo)}function np(t,i,o,c,f){return _s(),Dc(f),i.flags|=256,yn(t,i,o,c),i.child}var iu={dehydrated:null,treeContext:null,retryLane:0};function ru(t){return{baseLanes:t,cachePool:null,transitions:null}}function ip(t,i,o){var c=i.pendingProps,f=zt.current,p=!1,M=(i.flags&128)!==0,I;if((I=M)||(I=t!==null&&t.memoizedState===null?!1:(f&2)!==0),I?(p=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),Nt(zt,f&1),t===null)return Lc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=c.children,t=c.fallback,p?(c=i.mode,p=i.child,M={mode:"hidden",children:M},(c&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=M):p=Ka(M,c,0,null),t=zr(t,c,o,null),p.return=i,t.return=i,p.sibling=t,i.child=p,i.child.memoizedState=ru(o),i.memoizedState=iu,t):su(i,M));if(f=t.memoizedState,f!==null&&(I=f.dehydrated,I!==null))return X0(t,i,M,c,I,f,o);if(p){p=c.fallback,M=i.mode,f=t.child,I=f.sibling;var H={mode:"hidden",children:c.children};return(M&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=H,i.deletions=null):(c=dr(f,H),c.subtreeFlags=f.subtreeFlags&14680064),I!==null?p=dr(I,p):(p=zr(p,M,o,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,M=t.child.memoizedState,M=M===null?ru(o):{baseLanes:M.baseLanes|o,cachePool:null,transitions:M.transitions},p.memoizedState=M,p.childLanes=t.childLanes&~o,i.memoizedState=iu,c}return p=t.child,t=p.sibling,c=dr(p,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,t!==null&&(o=i.deletions,o===null?(i.deletions=[t],i.flags|=16):o.push(t)),i.child=c,i.memoizedState=null,c}function su(t,i){return i=Ka({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Fa(t,i,o,c){return c!==null&&Dc(c),vs(i,t.child,null,o),t=su(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function X0(t,i,o,c,f,p,M){if(o)return i.flags&256?(i.flags&=-257,c=Jc(Error(n(422))),Fa(t,i,M,c)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(p=c.fallback,f=i.mode,c=Ka({mode:"visible",children:c.children},f,0,null),p=zr(p,f,M,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,(i.mode&1)!==0&&vs(i,t.child,null,M),i.child.memoizedState=ru(M),i.memoizedState=iu,p);if((i.mode&1)===0)return Fa(t,i,M,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var I=c.dgst;return c=I,p=Error(n(419)),c=Jc(p,c,void 0),Fa(t,i,M,c)}if(I=(M&t.childLanes)!==0,Dn||I){if(c=nn,c!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|M))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Li(t,f),ui(c,t,f,-1))}return Su(),c=Jc(Error(n(421))),Fa(t,i,M,c)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=s_.bind(null,t),f._reactRetry=i,null):(t=p.treeContext,On=er(f.nextSibling),Fn=i,Ft=!0,oi=null,t!==null&&(Xn[Yn++]=bi,Xn[Yn++]=Pi,Xn[Yn++]=Pr,bi=t.id,Pi=t.overflow,Pr=i),i=su(i,c.children),i.flags|=4096,i)}function rp(t,i,o){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),kc(t.return,i,o)}function ou(t,i,o,c,f){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=c,p.tail=o,p.tailMode=f)}function sp(t,i,o){var c=i.pendingProps,f=c.revealOrder,p=c.tail;if(yn(t,i,c.children,o),c=zt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rp(t,o,i);else if(t.tag===19)rp(t,o,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}if(Nt(zt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)t=o.alternate,t!==null&&Pa(t)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),ou(i,!1,f,o,p);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Pa(t)===null){i.child=f;break}t=f.sibling,f.sibling=o,o=f,f=t}ou(i,!0,o,null,p);break;case"together":ou(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Oa(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Ni(t,i,o){if(t!==null&&(i.dependencies=t.dependencies),Ur|=i.lanes,(o&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,o=dr(t,t.pendingProps),i.child=o,o.return=i;t.sibling!==null;)t=t.sibling,o=o.sibling=dr(t,t.pendingProps),o.return=i;o.sibling=null}return i.child}function Y0(t,i,o){switch(i.tag){case 3:tp(i),_s();break;case 5:xh(i);break;case 1:Ln(i.type)&&ya(i);break;case 4:zc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Nt(Aa,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Nt(zt,zt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?ip(t,i,o):(Nt(zt,zt.current&1),t=Ni(t,i,o),t!==null?t.sibling:null);Nt(zt,zt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(t.flags&128)!==0){if(c)return sp(t,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Nt(zt,zt.current),c)break;return null;case 22:case 23:return i.lanes=0,Qh(t,i,o)}return Ni(t,i,o)}var op,au,ap,lp;op=function(t,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},au=function(){},ap=function(t,i,o,c){var f=t.memoizedProps;if(f!==c){t=i.stateNode,Nr(vi.current);var p=null;switch(o){case"input":f=X(t,f),c=X(t,c),p=[];break;case"select":f=ae({},f,{value:void 0}),c=ae({},c,{value:void 0}),p=[];break;case"textarea":f=T(t,f),c=T(t,c),p=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(t.onclick=_a)}ht(o,c);var M;o=null;for(ne in f)if(!c.hasOwnProperty(ne)&&f.hasOwnProperty(ne)&&f[ne]!=null)if(ne==="style"){var I=f[ne];for(M in I)I.hasOwnProperty(M)&&(o||(o={}),o[M]="")}else ne!=="dangerouslySetInnerHTML"&&ne!=="children"&&ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&ne!=="autoFocus"&&(a.hasOwnProperty(ne)?p||(p=[]):(p=p||[]).push(ne,null));for(ne in c){var H=c[ne];if(I=f!=null?f[ne]:void 0,c.hasOwnProperty(ne)&&H!==I&&(H!=null||I!=null))if(ne==="style")if(I){for(M in I)!I.hasOwnProperty(M)||H&&H.hasOwnProperty(M)||(o||(o={}),o[M]="");for(M in H)H.hasOwnProperty(M)&&I[M]!==H[M]&&(o||(o={}),o[M]=H[M])}else o||(p||(p=[]),p.push(ne,o)),o=H;else ne==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,I=I?I.__html:void 0,H!=null&&I!==H&&(p=p||[]).push(ne,H)):ne==="children"?typeof H!="string"&&typeof H!="number"||(p=p||[]).push(ne,""+H):ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&(a.hasOwnProperty(ne)?(H!=null&&ne==="onScroll"&&Ut("scroll",t),p||I===H||(p=[])):(p=p||[]).push(ne,H))}o&&(p=p||[]).push("style",o);var ne=p;(i.updateQueue=ne)&&(i.flags|=4)}},lp=function(t,i,o,c){o!==c&&(i.flags|=4)};function Lo(t,i){if(!Ft)switch(t.tailMode){case"hidden":i=t.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function hn(t){var i=t.alternate!==null&&t.alternate.child===t.child,o=0,c=0;if(i)for(var f=t.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=c,t.childLanes=o,i}function q0(t,i,o){var c=i.pendingProps;switch(bc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(i),null;case 1:return Ln(i.type)&&xa(),hn(i),null;case 3:return c=i.stateNode,Ss(),kt(Pn),kt(dn),Vc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(t===null||t.child===null)&&(wa(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,oi!==null&&(vu(oi),oi=null))),au(t,i),hn(i),null;case 5:Bc(i);var f=Nr(Ao.current);if(o=i.type,t!==null&&i.stateNode!=null)ap(t,i,o,c,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(n(166));return hn(i),null}if(t=Nr(vi.current),wa(i)){c=i.stateNode,o=i.type;var p=i.memoizedProps;switch(c[_i]=i,c[So]=p,t=(i.mode&1)!==0,o){case"dialog":Ut("cancel",c),Ut("close",c);break;case"iframe":case"object":case"embed":Ut("load",c);break;case"video":case"audio":for(f=0;f<vo.length;f++)Ut(vo[f],c);break;case"source":Ut("error",c);break;case"img":case"image":case"link":Ut("error",c),Ut("load",c);break;case"details":Ut("toggle",c);break;case"input":en(c,p),Ut("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!p.multiple},Ut("invalid",c);break;case"textarea":ee(c,p),Ut("invalid",c)}ht(o,p),f=null;for(var M in p)if(p.hasOwnProperty(M)){var I=p[M];M==="children"?typeof I=="string"?c.textContent!==I&&(p.suppressHydrationWarning!==!0&&ga(c.textContent,I,t),f=["children",I]):typeof I=="number"&&c.textContent!==""+I&&(p.suppressHydrationWarning!==!0&&ga(c.textContent,I,t),f=["children",""+I]):a.hasOwnProperty(M)&&I!=null&&M==="onScroll"&&Ut("scroll",c)}switch(o){case"input":vt(c),$e(c,p,!0);break;case"textarea":vt(c),xe(c);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(c.onclick=_a)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=he(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=M.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof c.is=="string"?t=M.createElement(o,{is:c.is}):(t=M.createElement(o),o==="select"&&(M=t,c.multiple?M.multiple=!0:c.size&&(M.size=c.size))):t=M.createElementNS(t,o),t[_i]=i,t[So]=c,op(t,i,!1,!1),i.stateNode=t;e:{switch(M=it(o,c),o){case"dialog":Ut("cancel",t),Ut("close",t),f=c;break;case"iframe":case"object":case"embed":Ut("load",t),f=c;break;case"video":case"audio":for(f=0;f<vo.length;f++)Ut(vo[f],t);f=c;break;case"source":Ut("error",t),f=c;break;case"img":case"image":case"link":Ut("error",t),Ut("load",t),f=c;break;case"details":Ut("toggle",t),f=c;break;case"input":en(t,c),f=X(t,c),Ut("invalid",t);break;case"option":f=c;break;case"select":t._wrapperState={wasMultiple:!!c.multiple},f=ae({},c,{value:void 0}),Ut("invalid",t);break;case"textarea":ee(t,c),f=T(t,c),Ut("invalid",t);break;default:f=c}ht(o,f),I=f;for(p in I)if(I.hasOwnProperty(p)){var H=I[p];p==="style"?Je(t,H):p==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Ue(t,H)):p==="children"?typeof H=="string"?(o!=="textarea"||H!=="")&&ut(t,H):typeof H=="number"&&ut(t,""+H):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(a.hasOwnProperty(p)?H!=null&&p==="onScroll"&&Ut("scroll",t):H!=null&&L(t,p,H,M))}switch(o){case"input":vt(t),$e(t,c,!1);break;case"textarea":vt(t),xe(t);break;case"option":c.value!=null&&t.setAttribute("value",""+Ce(c.value));break;case"select":t.multiple=!!c.multiple,p=c.value,p!=null?N(t,!!c.multiple,p,!1):c.defaultValue!=null&&N(t,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=_a)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return hn(i),null;case 6:if(t&&i.stateNode!=null)lp(t,i,t.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(n(166));if(o=Nr(Ao.current),Nr(vi.current),wa(i)){if(c=i.stateNode,o=i.memoizedProps,c[_i]=i,(p=c.nodeValue!==o)&&(t=Fn,t!==null))switch(t.tag){case 3:ga(c.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ga(c.nodeValue,o,(t.mode&1)!==0)}p&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[_i]=i,i.stateNode=c}return hn(i),null;case 13:if(kt(zt),c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ft&&On!==null&&(i.mode&1)!==0&&(i.flags&128)===0)dh(),_s(),i.flags|=98560,p=!1;else if(p=wa(i),c!==null&&c.dehydrated!==null){if(t===null){if(!p)throw Error(n(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(n(317));p[_i]=i}else _s(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;hn(i),p=!1}else oi!==null&&(vu(oi),oi=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(t!==null&&t.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(zt.current&1)!==0?Zt===0&&(Zt=3):Su())),i.updateQueue!==null&&(i.flags|=4),hn(i),null);case 4:return Ss(),au(t,i),t===null&&xo(i.stateNode.containerInfo),hn(i),null;case 10:return Uc(i.type._context),hn(i),null;case 17:return Ln(i.type)&&xa(),hn(i),null;case 19:if(kt(zt),p=i.memoizedState,p===null)return hn(i),null;if(c=(i.flags&128)!==0,M=p.rendering,M===null)if(c)Lo(p,!1);else{if(Zt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(M=Pa(t),M!==null){for(i.flags|=128,Lo(p,!1),c=M.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)p=o,t=c,p.flags&=14680066,M=p.alternate,M===null?(p.childLanes=0,p.lanes=t,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=M.childLanes,p.lanes=M.lanes,p.child=M.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=M.memoizedProps,p.memoizedState=M.memoizedState,p.updateQueue=M.updateQueue,p.type=M.type,t=M.dependencies,p.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return Nt(zt,zt.current&1|2),i.child}t=t.sibling}p.tail!==null&&we()>Ts&&(i.flags|=128,c=!0,Lo(p,!1),i.lanes=4194304)}else{if(!c)if(t=Pa(M),t!==null){if(i.flags|=128,c=!0,o=t.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Lo(p,!0),p.tail===null&&p.tailMode==="hidden"&&!M.alternate&&!Ft)return hn(i),null}else 2*we()-p.renderingStartTime>Ts&&o!==1073741824&&(i.flags|=128,c=!0,Lo(p,!1),i.lanes=4194304);p.isBackwards?(M.sibling=i.child,i.child=M):(o=p.last,o!==null?o.sibling=M:i.child=M,p.last=M)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=we(),i.sibling=null,o=zt.current,Nt(zt,c?o&1|2:o&1),i):(hn(i),null);case 22:case 23:return yu(),c=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(zn&1073741824)!==0&&(hn(i),i.subtreeFlags&6&&(i.flags|=8192)):hn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function $0(t,i){switch(bc(i),i.tag){case 1:return Ln(i.type)&&xa(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Ss(),kt(Pn),kt(dn),Vc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Bc(i),null;case 13:if(kt(zt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));_s()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return kt(zt),null;case 4:return Ss(),null;case 10:return Uc(i.type._context),null;case 22:case 23:return yu(),null;case 24:return null;default:return null}}var za=!1,pn=!1,K0=typeof WeakSet=="function"?WeakSet:Set,ke=null;function Es(t,i){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Vt(t,i,c)}else o.current=null}function lu(t,i,o){try{o()}catch(c){Vt(t,i,c)}}var cp=!1;function Z0(t,i){if(yc=sa,t=Hf(),fc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{o.nodeType,p.nodeType}catch{o=null;break e}var M=0,I=-1,H=-1,ne=0,ye=0,Se=t,_e=null;t:for(;;){for(var Ie;Se!==o||f!==0&&Se.nodeType!==3||(I=M+f),Se!==p||c!==0&&Se.nodeType!==3||(H=M+c),Se.nodeType===3&&(M+=Se.nodeValue.length),(Ie=Se.firstChild)!==null;)_e=Se,Se=Ie;for(;;){if(Se===t)break t;if(_e===o&&++ne===f&&(I=M),_e===p&&++ye===c&&(H=M),(Ie=Se.nextSibling)!==null)break;Se=_e,_e=Se.parentNode}Se=Ie}o=I===-1||H===-1?null:{start:I,end:H}}else o=null}o=o||{start:0,end:0}}else o=null;for(Sc={focusedElem:t,selectionRange:o},sa=!1,ke=i;ke!==null;)if(i=ke,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,ke=t;else for(;ke!==null;){i=ke;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var He=ze.memoizedProps,Wt=ze.memoizedState,K=i.stateNode,W=K.getSnapshotBeforeUpdate(i.elementType===i.type?He:ai(i.type,He),Wt);K.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var J=i.stateNode.containerInfo;J.nodeType===1?J.textContent="":J.nodeType===9&&J.documentElement&&J.removeChild(J.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Te){Vt(i,i.return,Te)}if(t=i.sibling,t!==null){t.return=i.return,ke=t;break}ke=i.return}return ze=cp,cp=!1,ze}function Do(t,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&t)===t){var p=f.destroy;f.destroy=void 0,p!==void 0&&lu(i,o,p)}f=f.next}while(f!==c)}}function Ba(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&t)===t){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function cu(t){var i=t.ref;if(i!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof i=="function"?i(t):i.current=t}}function up(t){var i=t.alternate;i!==null&&(t.alternate=null,up(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[_i],delete i[So],delete i[Tc],delete i[N0],delete i[I0])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function dp(t){return t.tag===5||t.tag===3||t.tag===4}function fp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||dp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function uu(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(t,i):o.insertBefore(t,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(t,o)):(i=o,i.appendChild(t)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=_a));else if(c!==4&&(t=t.child,t!==null))for(uu(t,i,o),t=t.sibling;t!==null;)uu(t,i,o),t=t.sibling}function du(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.insertBefore(t,i):o.appendChild(t);else if(c!==4&&(t=t.child,t!==null))for(du(t,i,o),t=t.sibling;t!==null;)du(t,i,o),t=t.sibling}var an=null,li=!1;function or(t,i,o){for(o=o.child;o!==null;)hp(t,i,o),o=o.sibling}function hp(t,i,o){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(At,o)}catch{}switch(o.tag){case 5:pn||Es(o,i);case 6:var c=an,f=li;an=null,or(t,i,o),an=c,li=f,an!==null&&(li?(t=an,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):an.removeChild(o.stateNode));break;case 18:an!==null&&(li?(t=an,o=o.stateNode,t.nodeType===8?wc(t.parentNode,o):t.nodeType===1&&wc(t,o),co(t)):wc(an,o.stateNode));break;case 4:c=an,f=li,an=o.stateNode.containerInfo,li=!0,or(t,i,o),an=c,li=f;break;case 0:case 11:case 14:case 15:if(!pn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var p=f,M=p.destroy;p=p.tag,M!==void 0&&((p&2)!==0||(p&4)!==0)&&lu(o,i,M),f=f.next}while(f!==c)}or(t,i,o);break;case 1:if(!pn&&(Es(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(I){Vt(o,i,I)}or(t,i,o);break;case 21:or(t,i,o);break;case 22:o.mode&1?(pn=(c=pn)||o.memoizedState!==null,or(t,i,o),pn=c):or(t,i,o);break;default:or(t,i,o)}}function pp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new K0),i.forEach(function(c){var f=o_.bind(null,t,c);o.has(c)||(o.add(c),c.then(f,f))})}}function ci(t,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c];try{var p=t,M=i,I=M;e:for(;I!==null;){switch(I.tag){case 5:an=I.stateNode,li=!1;break e;case 3:an=I.stateNode.containerInfo,li=!0;break e;case 4:an=I.stateNode.containerInfo,li=!0;break e}I=I.return}if(an===null)throw Error(n(160));hp(p,M,f),an=null,li=!1;var H=f.alternate;H!==null&&(H.return=null),f.return=null}catch(ne){Vt(f,i,ne)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)mp(i,t),i=i.sibling}function mp(t,i){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ci(i,t),yi(t),c&4){try{Do(3,t,t.return),Ba(3,t)}catch(He){Vt(t,t.return,He)}try{Do(5,t,t.return)}catch(He){Vt(t,t.return,He)}}break;case 1:ci(i,t),yi(t),c&512&&o!==null&&Es(o,o.return);break;case 5:if(ci(i,t),yi(t),c&512&&o!==null&&Es(o,o.return),t.flags&32){var f=t.stateNode;try{ut(f,"")}catch(He){Vt(t,t.return,He)}}if(c&4&&(f=t.stateNode,f!=null)){var p=t.memoizedProps,M=o!==null?o.memoizedProps:p,I=t.type,H=t.updateQueue;if(t.updateQueue=null,H!==null)try{I==="input"&&p.type==="radio"&&p.name!=null&&mt(f,p),it(I,M);var ne=it(I,p);for(M=0;M<H.length;M+=2){var ye=H[M],Se=H[M+1];ye==="style"?Je(f,Se):ye==="dangerouslySetInnerHTML"?Ue(f,Se):ye==="children"?ut(f,Se):L(f,ye,Se,ne)}switch(I){case"input":ft(f,p);break;case"textarea":me(f,p);break;case"select":var _e=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var Ie=p.value;Ie!=null?N(f,!!p.multiple,Ie,!1):_e!==!!p.multiple&&(p.defaultValue!=null?N(f,!!p.multiple,p.defaultValue,!0):N(f,!!p.multiple,p.multiple?[]:"",!1))}f[So]=p}catch(He){Vt(t,t.return,He)}}break;case 6:if(ci(i,t),yi(t),c&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,p=t.memoizedProps;try{f.nodeValue=p}catch(He){Vt(t,t.return,He)}}break;case 3:if(ci(i,t),yi(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{co(i.containerInfo)}catch(He){Vt(t,t.return,He)}break;case 4:ci(i,t),yi(t);break;case 13:ci(i,t),yi(t),f=t.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(pu=we())),c&4&&pp(t);break;case 22:if(ye=o!==null&&o.memoizedState!==null,t.mode&1?(pn=(ne=pn)||ye,ci(i,t),pn=ne):ci(i,t),yi(t),c&8192){if(ne=t.memoizedState!==null,(t.stateNode.isHidden=ne)&&!ye&&(t.mode&1)!==0)for(ke=t,ye=t.child;ye!==null;){for(Se=ke=ye;ke!==null;){switch(_e=ke,Ie=_e.child,_e.tag){case 0:case 11:case 14:case 15:Do(4,_e,_e.return);break;case 1:Es(_e,_e.return);var ze=_e.stateNode;if(typeof ze.componentWillUnmount=="function"){c=_e,o=_e.return;try{i=c,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(He){Vt(c,o,He)}}break;case 5:Es(_e,_e.return);break;case 22:if(_e.memoizedState!==null){vp(Se);continue}}Ie!==null?(Ie.return=_e,ke=Ie):vp(Se)}ye=ye.sibling}e:for(ye=null,Se=t;;){if(Se.tag===5){if(ye===null){ye=Se;try{f=Se.stateNode,ne?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(I=Se.stateNode,H=Se.memoizedProps.style,M=H!=null&&H.hasOwnProperty("display")?H.display:null,I.style.display=Qe("display",M))}catch(He){Vt(t,t.return,He)}}}else if(Se.tag===6){if(ye===null)try{Se.stateNode.nodeValue=ne?"":Se.memoizedProps}catch(He){Vt(t,t.return,He)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===t)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===t)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===t)break e;ye===Se&&(ye=null),Se=Se.return}ye===Se&&(ye=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:ci(i,t),yi(t),c&4&&pp(t);break;case 21:break;default:ci(i,t),yi(t)}}function yi(t){var i=t.flags;if(i&2){try{e:{for(var o=t.return;o!==null;){if(dp(o)){var c=o;break e}o=o.return}throw Error(n(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(ut(f,""),c.flags&=-33);var p=fp(t);du(t,p,f);break;case 3:case 4:var M=c.stateNode.containerInfo,I=fp(t);uu(t,I,M);break;default:throw Error(n(161))}}catch(H){Vt(t,t.return,H)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function Q0(t,i,o){ke=t,gp(t)}function gp(t,i,o){for(var c=(t.mode&1)!==0;ke!==null;){var f=ke,p=f.child;if(f.tag===22&&c){var M=f.memoizedState!==null||za;if(!M){var I=f.alternate,H=I!==null&&I.memoizedState!==null||pn;I=za;var ne=pn;if(za=M,(pn=H)&&!ne)for(ke=f;ke!==null;)M=ke,H=M.child,M.tag===22&&M.memoizedState!==null?xp(f):H!==null?(H.return=M,ke=H):xp(f);for(;p!==null;)ke=p,gp(p),p=p.sibling;ke=f,za=I,pn=ne}_p(t)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,ke=p):_p(t)}}function _p(t){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:pn||Ba(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!pn)if(o===null)c.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:ai(i.type,o.memoizedProps);c.componentDidUpdate(f,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&vh(i,p,c);break;case 3:var M=i.updateQueue;if(M!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}vh(i,M,o)}break;case 5:var I=i.stateNode;if(o===null&&i.flags&4){o=I;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&o.focus();break;case"img":H.src&&(o.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ne=i.alternate;if(ne!==null){var ye=ne.memoizedState;if(ye!==null){var Se=ye.dehydrated;Se!==null&&co(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}pn||i.flags&512&&cu(i)}catch(_e){Vt(i,i.return,_e)}}if(i===t){ke=null;break}if(o=i.sibling,o!==null){o.return=i.return,ke=o;break}ke=i.return}}function vp(t){for(;ke!==null;){var i=ke;if(i===t){ke=null;break}var o=i.sibling;if(o!==null){o.return=i.return,ke=o;break}ke=i.return}}function xp(t){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Ba(4,i)}catch(H){Vt(i,o,H)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(H){Vt(i,f,H)}}var p=i.return;try{cu(i)}catch(H){Vt(i,p,H)}break;case 5:var M=i.return;try{cu(i)}catch(H){Vt(i,M,H)}}}catch(H){Vt(i,i.return,H)}if(i===t){ke=null;break}var I=i.sibling;if(I!==null){I.return=i.return,ke=I;break}ke=i.return}}var J0=Math.ceil,Ha=C.ReactCurrentDispatcher,fu=C.ReactCurrentOwner,Kn=C.ReactCurrentBatchConfig,St=0,nn=null,jt=null,ln=0,zn=0,ws=tr(0),Zt=0,No=null,Ur=0,Va=0,hu=0,Io=null,Nn=null,pu=0,Ts=1/0,Ii=null,Ga=!1,mu=null,ar=null,Wa=!1,lr=null,ja=0,Uo=0,gu=null,Xa=-1,Ya=0;function Sn(){return(St&6)!==0?we():Xa!==-1?Xa:Xa=we()}function cr(t){return(t.mode&1)===0?1:(St&2)!==0&&ln!==0?ln&-ln:k0.transition!==null?(Ya===0&&(Ya=xn()),Ya):(t=bt,t!==0||(t=window.event,t=t===void 0?16:Sf(t.type)),t)}function ui(t,i,o,c){if(50<Uo)throw Uo=0,gu=null,Error(n(185));bn(t,o,c),((St&2)===0||t!==nn)&&(t===nn&&((St&2)===0&&(Va|=o),Zt===4&&ur(t,ln)),In(t,c),o===1&&St===0&&(i.mode&1)===0&&(Ts=we()+500,Sa&&ir()))}function In(t,i){var o=t.callbackNode;Wn(t,i);var c=gi(t,t===nn?ln:0);if(c===0)o!==null&&re(o),t.callbackNode=null,t.callbackPriority=0;else if(i=c&-c,t.callbackPriority!==i){if(o!=null&&re(o),i===1)t.tag===0?U0(Sp.bind(null,t)):oh(Sp.bind(null,t)),L0(function(){(St&6)===0&&ir()}),o=null;else{switch(hf(c)){case 1:o=Be;break;case 4:o=et;break;case 16:o=nt;break;case 536870912:o=xt;break;default:o=nt}o=bp(o,yp.bind(null,t))}t.callbackPriority=i,t.callbackNode=o}}function yp(t,i){if(Xa=-1,Ya=0,(St&6)!==0)throw Error(n(327));var o=t.callbackNode;if(As()&&t.callbackNode!==o)return null;var c=gi(t,t===nn?ln:0);if(c===0)return null;if((c&30)!==0||(c&t.expiredLanes)!==0||i)i=qa(t,c);else{i=c;var f=St;St|=2;var p=Ep();(nn!==t||ln!==i)&&(Ii=null,Ts=we()+500,Fr(t,i));do try{n_();break}catch(I){Mp(t,I)}while(!0);Ic(),Ha.current=p,St=f,jt!==null?i=0:(nn=null,ln=0,i=Zt)}if(i!==0){if(i===2&&(f=Ai(t),f!==0&&(c=f,i=_u(t,f))),i===1)throw o=No,Fr(t,0),ur(t,c),In(t,we()),o;if(i===6)ur(t,c);else{if(f=t.current.alternate,(c&30)===0&&!e_(f)&&(i=qa(t,c),i===2&&(p=Ai(t),p!==0&&(c=p,i=_u(t,p))),i===1))throw o=No,Fr(t,0),ur(t,c),In(t,we()),o;switch(t.finishedWork=f,t.finishedLanes=c,i){case 0:case 1:throw Error(n(345));case 2:Or(t,Nn,Ii);break;case 3:if(ur(t,c),(c&130023424)===c&&(i=pu+500-we(),10<i)){if(gi(t,0)!==0)break;if(f=t.suspendedLanes,(f&c)!==c){Sn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=Ec(Or.bind(null,t,Nn,Ii),i);break}Or(t,Nn,Ii);break;case 4:if(ur(t,c),(c&4194240)===c)break;for(i=t.eventTimes,f=-1;0<c;){var M=31-st(c);p=1<<M,M=i[M],M>f&&(f=M),c&=~p}if(c=f,c=we()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*J0(c/1960))-c,10<c){t.timeoutHandle=Ec(Or.bind(null,t,Nn,Ii),c);break}Or(t,Nn,Ii);break;case 5:Or(t,Nn,Ii);break;default:throw Error(n(329))}}}return In(t,we()),t.callbackNode===o?yp.bind(null,t):null}function _u(t,i){var o=Io;return t.current.memoizedState.isDehydrated&&(Fr(t,i).flags|=256),t=qa(t,i),t!==2&&(i=Nn,Nn=o,i!==null&&vu(i)),t}function vu(t){Nn===null?Nn=t:Nn.push.apply(Nn,t)}function e_(t){for(var i=t;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var f=o[c],p=f.getSnapshot;f=f.value;try{if(!si(p(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function ur(t,i){for(i&=~hu,i&=~Va,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var o=31-st(i),c=1<<o;t[o]=-1,i&=~c}}function Sp(t){if((St&6)!==0)throw Error(n(327));As();var i=gi(t,0);if((i&1)===0)return In(t,we()),null;var o=qa(t,i);if(t.tag!==0&&o===2){var c=Ai(t);c!==0&&(i=c,o=_u(t,c))}if(o===1)throw o=No,Fr(t,0),ur(t,i),In(t,we()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Or(t,Nn,Ii),In(t,we()),null}function xu(t,i){var o=St;St|=1;try{return t(i)}finally{St=o,St===0&&(Ts=we()+500,Sa&&ir())}}function kr(t){lr!==null&&lr.tag===0&&(St&6)===0&&As();var i=St;St|=1;var o=Kn.transition,c=bt;try{if(Kn.transition=null,bt=1,t)return t()}finally{bt=c,Kn.transition=o,St=i,(St&6)===0&&ir()}}function yu(){zn=ws.current,kt(ws)}function Fr(t,i){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,P0(o)),jt!==null)for(o=jt.return;o!==null;){var c=o;switch(bc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&xa();break;case 3:Ss(),kt(Pn),kt(dn),Vc();break;case 5:Bc(c);break;case 4:Ss();break;case 13:kt(zt);break;case 19:kt(zt);break;case 10:Uc(c.type._context);break;case 22:case 23:yu()}o=o.return}if(nn=t,jt=t=dr(t.current,null),ln=zn=i,Zt=0,No=null,hu=Va=Ur=0,Nn=Io=null,Dr!==null){for(i=0;i<Dr.length;i++)if(o=Dr[i],c=o.interleaved,c!==null){o.interleaved=null;var f=c.next,p=o.pending;if(p!==null){var M=p.next;p.next=f,c.next=M}o.pending=c}Dr=null}return t}function Mp(t,i){do{var o=jt;try{if(Ic(),La.current=Ua,Da){for(var c=Bt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Da=!1}if(Ir=0,tn=Kt=Bt=null,Co=!1,Ro=0,fu.current=null,o===null||o.return===null){Zt=1,No=i,jt=null;break}e:{var p=t,M=o.return,I=o,H=i;if(i=ln,I.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ne=H,ye=I,Se=ye.tag;if((ye.mode&1)===0&&(Se===0||Se===11||Se===15)){var _e=ye.alternate;_e?(ye.updateQueue=_e.updateQueue,ye.memoizedState=_e.memoizedState,ye.lanes=_e.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Ie=Yh(M);if(Ie!==null){Ie.flags&=-257,qh(Ie,M,I,p,i),Ie.mode&1&&Xh(p,ne,i),i=Ie,H=ne;var ze=i.updateQueue;if(ze===null){var He=new Set;He.add(H),i.updateQueue=He}else ze.add(H);break e}else{if((i&1)===0){Xh(p,ne,i),Su();break e}H=Error(n(426))}}else if(Ft&&I.mode&1){var Wt=Yh(M);if(Wt!==null){(Wt.flags&65536)===0&&(Wt.flags|=256),qh(Wt,M,I,p,i),Dc(Ms(H,I));break e}}p=H=Ms(H,I),Zt!==4&&(Zt=2),Io===null?Io=[p]:Io.push(p),p=M;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var K=Wh(p,H,i);_h(p,K);break e;case 1:I=H;var W=p.type,J=p.stateNode;if((p.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||J!==null&&typeof J.componentDidCatch=="function"&&(ar===null||!ar.has(J)))){p.flags|=65536,i&=-i,p.lanes|=i;var Te=jh(p,I,i);_h(p,Te);break e}}p=p.return}while(p!==null)}Tp(o)}catch(je){i=je,jt===o&&o!==null&&(jt=o=o.return);continue}break}while(!0)}function Ep(){var t=Ha.current;return Ha.current=Ua,t===null?Ua:t}function Su(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),nn===null||(Ur&268435455)===0&&(Va&268435455)===0||ur(nn,ln)}function qa(t,i){var o=St;St|=2;var c=Ep();(nn!==t||ln!==i)&&(Ii=null,Fr(t,i));do try{t_();break}catch(f){Mp(t,f)}while(!0);if(Ic(),St=o,Ha.current=c,jt!==null)throw Error(n(261));return nn=null,ln=0,Zt}function t_(){for(;jt!==null;)wp(jt)}function n_(){for(;jt!==null&&!q();)wp(jt)}function wp(t){var i=Rp(t.alternate,t,zn);t.memoizedProps=t.pendingProps,i===null?Tp(t):jt=i,fu.current=null}function Tp(t){var i=t;do{var o=i.alternate;if(t=i.return,(i.flags&32768)===0){if(o=q0(o,i,zn),o!==null){jt=o;return}}else{if(o=$0(o,i),o!==null){o.flags&=32767,jt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,jt=null;return}}if(i=i.sibling,i!==null){jt=i;return}jt=i=t}while(i!==null);Zt===0&&(Zt=5)}function Or(t,i,o){var c=bt,f=Kn.transition;try{Kn.transition=null,bt=1,i_(t,i,o,c)}finally{Kn.transition=f,bt=c}return null}function i_(t,i,o,c){do As();while(lr!==null);if((St&6)!==0)throw Error(n(327));o=t.finishedWork;var f=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var p=o.lanes|o.childLanes;if(na(t,p),t===nn&&(jt=nn=null,ln=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Wa||(Wa=!0,bp(nt,function(){return As(),null})),p=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||p){p=Kn.transition,Kn.transition=null;var M=bt;bt=1;var I=St;St|=4,fu.current=null,Z0(t,o),mp(o,t),E0(Sc),sa=!!yc,Sc=yc=null,t.current=o,Q0(o),Ae(),St=I,bt=M,Kn.transition=p}else t.current=o;if(Wa&&(Wa=!1,lr=t,ja=f),p=t.pendingLanes,p===0&&(ar=null),cn(o.stateNode),In(t,we()),i!==null)for(c=t.onRecoverableError,o=0;o<i.length;o++)f=i[o],c(f.value,{componentStack:f.stack,digest:f.digest});if(Ga)throw Ga=!1,t=mu,mu=null,t;return(ja&1)!==0&&t.tag!==0&&As(),p=t.pendingLanes,(p&1)!==0?t===gu?Uo++:(Uo=0,gu=t):Uo=0,ir(),null}function As(){if(lr!==null){var t=hf(ja),i=Kn.transition,o=bt;try{if(Kn.transition=null,bt=16>t?16:t,lr===null)var c=!1;else{if(t=lr,lr=null,ja=0,(St&6)!==0)throw Error(n(331));var f=St;for(St|=4,ke=t.current;ke!==null;){var p=ke,M=p.child;if((ke.flags&16)!==0){var I=p.deletions;if(I!==null){for(var H=0;H<I.length;H++){var ne=I[H];for(ke=ne;ke!==null;){var ye=ke;switch(ye.tag){case 0:case 11:case 15:Do(8,ye,p)}var Se=ye.child;if(Se!==null)Se.return=ye,ke=Se;else for(;ke!==null;){ye=ke;var _e=ye.sibling,Ie=ye.return;if(up(ye),ye===ne){ke=null;break}if(_e!==null){_e.return=Ie,ke=_e;break}ke=Ie}}}var ze=p.alternate;if(ze!==null){var He=ze.child;if(He!==null){ze.child=null;do{var Wt=He.sibling;He.sibling=null,He=Wt}while(He!==null)}}ke=p}}if((p.subtreeFlags&2064)!==0&&M!==null)M.return=p,ke=M;else e:for(;ke!==null;){if(p=ke,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Do(9,p,p.return)}var K=p.sibling;if(K!==null){K.return=p.return,ke=K;break e}ke=p.return}}var W=t.current;for(ke=W;ke!==null;){M=ke;var J=M.child;if((M.subtreeFlags&2064)!==0&&J!==null)J.return=M,ke=J;else e:for(M=W;ke!==null;){if(I=ke,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:Ba(9,I)}}catch(je){Vt(I,I.return,je)}if(I===M){ke=null;break e}var Te=I.sibling;if(Te!==null){Te.return=I.return,ke=Te;break e}ke=I.return}}if(St=f,ir(),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(At,t)}catch{}c=!0}return c}finally{bt=o,Kn.transition=i}}return!1}function Ap(t,i,o){i=Ms(o,i),i=Wh(t,i,1),t=sr(t,i,1),i=Sn(),t!==null&&(bn(t,1,i),In(t,i))}function Vt(t,i,o){if(t.tag===3)Ap(t,t,o);else for(;i!==null;){if(i.tag===3){Ap(i,t,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ar===null||!ar.has(c))){t=Ms(o,t),t=jh(i,t,1),i=sr(i,t,1),t=Sn(),i!==null&&(bn(i,1,t),In(i,t));break}}i=i.return}}function r_(t,i,o){var c=t.pingCache;c!==null&&c.delete(i),i=Sn(),t.pingedLanes|=t.suspendedLanes&o,nn===t&&(ln&o)===o&&(Zt===4||Zt===3&&(ln&130023424)===ln&&500>we()-pu?Fr(t,0):hu|=o),In(t,i)}function Cp(t,i){i===0&&((t.mode&1)===0?i=1:(i=ri,ri<<=1,(ri&130023424)===0&&(ri=4194304)));var o=Sn();t=Li(t,i),t!==null&&(bn(t,i,o),In(t,o))}function s_(t){var i=t.memoizedState,o=0;i!==null&&(o=i.retryLane),Cp(t,o)}function o_(t,i){var o=0;switch(t.tag){case 13:var c=t.stateNode,f=t.memoizedState;f!==null&&(o=f.retryLane);break;case 19:c=t.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(i),Cp(t,o)}var Rp;Rp=function(t,i,o){if(t!==null)if(t.memoizedProps!==i.pendingProps||Pn.current)Dn=!0;else{if((t.lanes&o)===0&&(i.flags&128)===0)return Dn=!1,Y0(t,i,o);Dn=(t.flags&131072)!==0}else Dn=!1,Ft&&(i.flags&1048576)!==0&&ah(i,Ea,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Oa(t,i),t=i.pendingProps;var f=ps(i,dn.current);ys(i,o),f=jc(null,i,c,t,f,o);var p=Xc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(c)?(p=!0,ya(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Oc(i),f.updater=ka,i.stateNode=f,f._reactInternals=i,Qc(i,c,t,o),i=nu(null,i,c,!0,p,o)):(i.tag=0,Ft&&p&&Rc(i),yn(null,i,f,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Oa(t,i),t=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=l_(c),t=ai(c,t),f){case 0:i=tu(null,i,c,t,o);break e;case 1:i=ep(null,i,c,t,o);break e;case 11:i=$h(null,i,c,t,o);break e;case 14:i=Kh(null,i,c,ai(c.type,t),o);break e}throw Error(n(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ai(c,f),tu(t,i,c,f,o);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ai(c,f),ep(t,i,c,f,o);case 3:e:{if(tp(i),t===null)throw Error(n(387));c=i.pendingProps,p=i.memoizedState,f=p.element,gh(t,i),ba(i,c,null,o);var M=i.memoizedState;if(c=M.element,p.isDehydrated)if(p={element:c,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=Ms(Error(n(423)),i),i=np(t,i,c,o,f);break e}else if(c!==f){f=Ms(Error(n(424)),i),i=np(t,i,c,o,f);break e}else for(On=er(i.stateNode.containerInfo.firstChild),Fn=i,Ft=!0,oi=null,o=ph(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(_s(),c===f){i=Ni(t,i,o);break e}yn(t,i,c,o)}i=i.child}return i;case 5:return xh(i),t===null&&Lc(i),c=i.type,f=i.pendingProps,p=t!==null?t.memoizedProps:null,M=f.children,Mc(c,f)?M=null:p!==null&&Mc(c,p)&&(i.flags|=32),Jh(t,i),yn(t,i,M,o),i.child;case 6:return t===null&&Lc(i),null;case 13:return ip(t,i,o);case 4:return zc(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=vs(i,null,c,o):yn(t,i,c,o),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ai(c,f),$h(t,i,c,f,o);case 7:return yn(t,i,i.pendingProps,o),i.child;case 8:return yn(t,i,i.pendingProps.children,o),i.child;case 12:return yn(t,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,p=i.memoizedProps,M=f.value,Nt(Aa,c._currentValue),c._currentValue=M,p!==null)if(si(p.value,M)){if(p.children===f.children&&!Pn.current){i=Ni(t,i,o);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var I=p.dependencies;if(I!==null){M=p.child;for(var H=I.firstContext;H!==null;){if(H.context===c){if(p.tag===1){H=Di(-1,o&-o),H.tag=2;var ne=p.updateQueue;if(ne!==null){ne=ne.shared;var ye=ne.pending;ye===null?H.next=H:(H.next=ye.next,ye.next=H),ne.pending=H}}p.lanes|=o,H=p.alternate,H!==null&&(H.lanes|=o),kc(p.return,o,i),I.lanes|=o;break}H=H.next}}else if(p.tag===10)M=p.type===i.type?null:p.child;else if(p.tag===18){if(M=p.return,M===null)throw Error(n(341));M.lanes|=o,I=M.alternate,I!==null&&(I.lanes|=o),kc(M,o,i),M=p.sibling}else M=p.child;if(M!==null)M.return=p;else for(M=p;M!==null;){if(M===i){M=null;break}if(p=M.sibling,p!==null){p.return=M.return,M=p;break}M=M.return}p=M}yn(t,i,f.children,o),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,ys(i,o),f=qn(f),c=c(f),i.flags|=1,yn(t,i,c,o),i.child;case 14:return c=i.type,f=ai(c,i.pendingProps),f=ai(c.type,f),Kh(t,i,c,f,o);case 15:return Zh(t,i,i.type,i.pendingProps,o);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ai(c,f),Oa(t,i),i.tag=1,Ln(c)?(t=!0,ya(i)):t=!1,ys(i,o),Vh(i,c,f),Qc(i,c,f,o),nu(null,i,c,!0,t,o);case 19:return sp(t,i,o);case 22:return Qh(t,i,o)}throw Error(n(156,i.tag))};function bp(t,i){return ie(t,i)}function a_(t,i,o,c){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,i,o,c){return new a_(t,i,o,c)}function Mu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function l_(t){if(typeof t=="function")return Mu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===te)return 11;if(t===de)return 14}return 2}function dr(t,i){var o=t.alternate;return o===null?(o=Zn(t.tag,i,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=i,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,i=t.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function $a(t,i,o,c,f,p){var M=2;if(c=t,typeof t=="function")Mu(t)&&(M=1);else if(typeof t=="string")M=5;else e:switch(t){case U:return zr(o.children,f,p,i);case O:M=8,f|=8;break;case b:return t=Zn(12,o,i,f|2),t.elementType=b,t.lanes=p,t;case Q:return t=Zn(13,o,i,f),t.elementType=Q,t.lanes=p,t;case le:return t=Zn(19,o,i,f),t.elementType=le,t.lanes=p,t;case ce:return Ka(o,f,p,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case A:M=10;break e;case z:M=9;break e;case te:M=11;break e;case de:M=14;break e;case se:M=16,c=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Zn(M,o,i,f),i.elementType=t,i.type=c,i.lanes=p,i}function zr(t,i,o,c){return t=Zn(7,t,c,i),t.lanes=o,t}function Ka(t,i,o,c){return t=Zn(22,t,c,i),t.elementType=ce,t.lanes=o,t.stateNode={isHidden:!1},t}function Eu(t,i,o){return t=Zn(6,t,null,i),t.lanes=o,t}function wu(t,i,o){return i=Zn(4,t.children!==null?t.children:[],t.key,i),i.lanes=o,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function c_(t,i,o,c,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jn(0),this.expirationTimes=jn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Tu(t,i,o,c,f,p,M,I,H){return t=new c_(t,i,o,I,H),i===1?(i=1,p===!0&&(i|=8)):i=0,p=Zn(3,null,null,i),t.current=p,p.stateNode=t,p.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Oc(p),t}function u_(t,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:k,key:c==null?null:""+c,children:t,containerInfo:i,implementation:o}}function Pp(t){if(!t)return nr;t=t._reactInternals;e:{if(mi(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if(Ln(o))return rh(t,o,i)}return i}function Lp(t,i,o,c,f,p,M,I,H){return t=Tu(o,c,!0,t,f,p,M,I,H),t.context=Pp(null),o=t.current,c=Sn(),f=cr(o),p=Di(c,f),p.callback=i??null,sr(o,p,f),t.current.lanes=f,bn(t,f,c),In(t,c),t}function Za(t,i,o,c){var f=i.current,p=Sn(),M=cr(f);return o=Pp(o),i.context===null?i.context=o:i.pendingContext=o,i=Di(p,M),i.payload={element:t},c=c===void 0?null:c,c!==null&&(i.callback=c),t=sr(f,i,M),t!==null&&(ui(t,f,M,p),Ra(t,f,M)),M}function Qa(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Dp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<i?o:i}}function Au(t,i){Dp(t,i),(t=t.alternate)&&Dp(t,i)}function d_(){return null}var Np=typeof reportError=="function"?reportError:function(t){console.error(t)};function Cu(t){this._internalRoot=t}Ja.prototype.render=Cu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Za(t,i,null,null)},Ja.prototype.unmount=Cu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;kr(function(){Za(null,t,null,null)}),i[Ci]=null}};function Ja(t){this._internalRoot=t}Ja.prototype.unstable_scheduleHydration=function(t){if(t){var i=gf();t={blockedOn:null,target:t,priority:i};for(var o=0;o<Zi.length&&i!==0&&i<Zi[o].priority;o++);Zi.splice(o,0,t),o===0&&xf(t)}};function Ru(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function el(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Ip(){}function f_(t,i,o,c,f){if(f){if(typeof c=="function"){var p=c;c=function(){var ne=Qa(M);p.call(ne)}}var M=Lp(i,c,t,0,null,!1,!1,"",Ip);return t._reactRootContainer=M,t[Ci]=M.current,xo(t.nodeType===8?t.parentNode:t),kr(),M}for(;f=t.lastChild;)t.removeChild(f);if(typeof c=="function"){var I=c;c=function(){var ne=Qa(H);I.call(ne)}}var H=Tu(t,0,!1,null,null,!1,!1,"",Ip);return t._reactRootContainer=H,t[Ci]=H.current,xo(t.nodeType===8?t.parentNode:t),kr(function(){Za(i,H,o,c)}),H}function tl(t,i,o,c,f){var p=o._reactRootContainer;if(p){var M=p;if(typeof f=="function"){var I=f;f=function(){var H=Qa(M);I.call(H)}}Za(i,M,t,f)}else M=f_(o,i,t,f,c);return Qa(M)}pf=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var o=$t(i.pendingLanes);o!==0&&(Ql(i,o|1),In(i,we()),(St&6)===0&&(Ts=we()+500,ir()))}break;case 13:kr(function(){var c=Li(t,1);if(c!==null){var f=Sn();ui(c,t,1,f)}}),Au(t,1)}},Jl=function(t){if(t.tag===13){var i=Li(t,134217728);if(i!==null){var o=Sn();ui(i,t,134217728,o)}Au(t,134217728)}},mf=function(t){if(t.tag===13){var i=cr(t),o=Li(t,i);if(o!==null){var c=Sn();ui(o,t,i,c)}Au(t,i)}},gf=function(){return bt},_f=function(t,i){var o=bt;try{return bt=t,i()}finally{bt=o}},be=function(t,i,o){switch(i){case"input":if(ft(t,o),i=o.name,o.type==="radio"&&i!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==t&&c.form===t.form){var f=va(c);if(!f)throw Error(n(90));lt(c),ft(c,f)}}}break;case"textarea":me(t,o);break;case"select":i=o.value,i!=null&&N(t,!!o.multiple,i,!1)}},It=xu,qt=kr;var h_={usingClientEntryPoint:!1,Events:[Mo,fs,va,Le,rt,xu]},ko={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},p_={bundleType:ko.bundleType,version:ko.version,rendererPackageName:ko.rendererPackageName,rendererConfig:ko.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=R(t),t===null?null:t.stateNode},findFiberByHostInstance:ko.findFiberByHostInstance||d_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nl.isDisabled&&nl.supportsFiber)try{At=nl.inject(p_),gt=nl}catch{}}return Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=h_,Un.createPortal=function(t,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ru(i))throw Error(n(200));return u_(t,i,null,o)},Un.createRoot=function(t,i){if(!Ru(t))throw Error(n(299));var o=!1,c="",f=Np;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Tu(t,1,!1,null,null,o,!1,c,f),t[Ci]=i.current,xo(t.nodeType===8?t.parentNode:t),new Cu(i)},Un.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=R(i),t=t===null?null:t.stateNode,t},Un.flushSync=function(t){return kr(t)},Un.hydrate=function(t,i,o){if(!el(i))throw Error(n(200));return tl(null,t,i,!0,o)},Un.hydrateRoot=function(t,i,o){if(!Ru(t))throw Error(n(405));var c=o!=null&&o.hydratedSources||null,f=!1,p="",M=Np;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(p=o.identifierPrefix),o.onRecoverableError!==void 0&&(M=o.onRecoverableError)),i=Lp(i,null,t,1,o??null,f,!1,p,M),t[Ci]=i.current,xo(t),c)for(t=0;t<c.length;t++)o=c[t],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new Ja(i)},Un.render=function(t,i,o){if(!el(i))throw Error(n(200));return tl(null,t,i,!1,o)},Un.unmountComponentAtNode=function(t){if(!el(t))throw Error(n(40));return t._reactRootContainer?(kr(function(){tl(null,null,t,!1,function(){t._reactRootContainer=null,t[Ci]=null})}),!0):!1},Un.unstable_batchedUpdates=xu,Un.unstable_renderSubtreeIntoContainer=function(t,i,o,c){if(!el(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return tl(t,i,o,!1,c)},Un.version="18.3.1-next-f1338f8080-20240426",Un}var Vp;function T_(){if(Vp)return Lu.exports;Vp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Lu.exports=w_(),Lu.exports}var Gp;function A_(){if(Gp)return il;Gp=1;var s=T_();return il.createRoot=s.createRoot,il.hydrateRoot=s.hydrateRoot,il}var C_=A_();const R_=ig(C_),rl={greeting:"नमस्ते",name:"Varnit Sharma",title:"CSE (AI) • 2nd Year Student",tagline:"Exploring Artificial Intelligence, Systems & Interactive Web Craft.",location:"India",links:{github:"https://github.com/your-github-username",linkedin:"https://linkedin.com/in/your-linkedin-username",email:"mailto:varnit@example.com",resume:"#"}},Wp=[{id:"intro",badge:"01",label:"About Me",hindi:"परिचय",color:"#d85537",landmark:"Village Gate",signText:"START",bg:"/art/bg_village.jpg",dialogue:"Namaste! I'm Varnit Sharma — a 2nd year CSE (AI) student. Walk with me down this road as we pass my college, workshop, skills, and more. Click any card to inspect details!",ctaLabel:"Open Personal Profile",highlights:["2nd Year B.Tech CSE (Artificial Intelligence)","Builder of AI models & interactive web apps",'Click "Open Personal Profile" for full bio'],details:{kind:"about",subtitle:"Who I Am & How I Work",bio:"I am a curious, discipline-driven Computer Science & Artificial Intelligence student who loves turning ideas into working systems—combining strong algorithmic thinking with clean, engaging user interfaces.",cards:[{title:"Current Focus",tag:"AI & SYSTEMS",accent:"#d85537",desc:"Strengthening Data Structures, Machine Learning foundations, Python automation, and full-stack React web development."},{title:"Builder Mindset",tag:"APPROACH",accent:"#e5a430",desc:"I learn by shipping real projects—breaking hard problems down, testing quickly, and polishing both logic and visuals."},{title:"Interests Beyond Code",tag:"PERSONAL",accent:"#469e54",desc:"Replace this with your hobbies, favorite games, clubs, sports, or books anytime in portfolioData.js!"},{title:"Open To Opportunities",tag:"AVAILABILITY",accent:"#3c99d4",desc:"Always excited for internships, hackathons, research collaborations, and creative software teams."}]}},{id:"education",badge:"02",label:"Institution",hindi:"शिक्षा व संस्थान",color:"#e5a430",landmark:"Academy Pavilion",signText:"COLLEGE",bg:"/art/bg_academy.jpg",dialogue:"Passing by my institution! Studying Computer Science & Artificial Intelligence gives me strong fundamentals in math, algorithms, and core engineering.",ctaLabel:"View Academics & College",highlights:["Your College / University Name (edit anytime)","B.Tech CSE (AI) • 2nd Year (2024 – 2028)","Core: DSA, OOP, DBMS, OS & AI Math"],details:{kind:"education",subtitle:"Institution, Degree & Academic Record",cards:[{period:"2024 – 2028 (Current: 2nd Year)",institution:"Your College / University Name",degree:"B.Tech in Computer Science & Engineering (Artificial Intelligence)",score:"CGPA: X.XX / 10.0",accent:"#e5a430",points:["Relevant Coursework: Data Structures & Algorithms, OOP, DBMS, Computer Architecture, Discrete Math & Linear Algebra.","Active in coding clubs, AI study circles, or campus hackathons (add your specifics here)."]},{period:"2022 – 2024",institution:"Your Senior Secondary School Name",degree:"Class XII (PCM + Computer Science)",score:"Score: XX.X%",accent:"#469e54",points:["Strong foundation in Physics, Mathematics, and Programming fundamentals.","Add awards, olympiads, or leadership roles here."]}]}},{id:"projects",badge:"03",label:"Projects",hindi:"गिटहब प्रोजेक्ट्स",color:"#3c99d4",landmark:"Open-Source GitHub Hub",signText:"GITHUB",bg:"/art/bg_github.jpg",dialogue:"Here is my workshop! Click the button to drop down my GitHub project cards—every repo, tech stack, and live demo link lives right inside.",ctaLabel:"Drop GitHub Project Cards",highlights:["AI / Machine Learning Experiments","Full-Stack & Interactive 3D Web Builds","Click to open GitHub Project Cards ↓"],details:{kind:"projects",subtitle:"Featured GitHub Repositories & Active Builds (Easily Editable)",githubProfile:"https://github.com/your-github-username",cards:[{title:"AI Study / Assistant Project",status:"ACTIVE BUILD",accent:"#3c99d4",description:"Replace with your real AI/ML project! Explain the problem it solves, dataset/model used, and measurable impact.",tech:["Python","PyTorch","FastAPI","React"],stars:"Repo Placeholder",githubUrl:"https://github.com/your-github-username/project-1",liveUrl:""},{title:"Interactive 3D Portfolio World",status:"LIVE",accent:"#d85537",description:"This cel-shaded interactive portfolio combining a rotating 3D miniature globe, animated character guide, and smooth parallax storytelling.",tech:["React","Three.js","Vite","CSS Animation"],stars:"Portfolio Build",githubUrl:"https://github.com/your-github-username/portfolio",liveUrl:"http://localhost:5173/"},{title:"Computer Vision / Data Tool",status:"COMING SOON",accent:"#469e54",description:"Placeholder slot for your next OpenCV, NLP, or full-stack GitHub repository. Edit this card right inside portfolioData.js.",tech:["Python","OpenCV","NumPy","Streamlit"],stars:"Editable Slot",githubUrl:"https://github.com/your-github-username/project-3",liveUrl:""},{title:"Hackathon / Web App Build",status:"COMING SOON",accent:"#e5a430",description:"Another ready-to-fill project slot showcasing APIs, databases, or team hackathon achievements.",tech:["JavaScript","Node.js","MongoDB","Git"],stars:"Editable Slot",githubUrl:"https://github.com/your-github-username/project-4",liveUrl:""}]}},{id:"skills",badge:"04",label:"Skills",hindi:"तकनीकी कौशल",color:"#469e54",landmark:"AI & Tech Campus",signText:"SKILLS",bg:"/art/bg_techlab.jpg",dialogue:"Every journey needs reliable tools! Click to inspect my programming languages, AI/ML stack, web technologies, and proficiency levels.",ctaLabel:"Open Skill Deck",highlights:["Languages: Python, C/C++, JavaScript","AI / ML: NumPy, Pandas, Scikit-learn","Web & Tools: React, Three.js, Git, Linux"],details:{kind:"skills",subtitle:"Working Tech Stack & Core Strengths",cards:[{group:"Languages",accent:"#469e54",skills:[{name:"Python",level:88},{name:"C / C++",level:80},{name:"JavaScript (ES6+)",level:82}]},{group:"AI & Data Science",accent:"#3c99d4",skills:[{name:"NumPy / Pandas",level:78},{name:"Machine Learning Basics",level:72},{name:"Prompting & LLM APIs",level:85}]},{group:"Web & Engineering",accent:"#d85537",skills:[{name:"React / Vite",level:80},{name:"Three.js / UI Motion",level:74},{name:"Git / GitHub / Linux",level:82}]}]}},{id:"experience",badge:"05",label:"Experience",hindi:"अनुभव व सफर",color:"#7c5fd4",landmark:"Milestone Bridge",signText:"JOURNEY",bg:"/art/bg_workshop.jpg",dialogue:"Crossing the Milestone Bridge! Here are my hackathons, hands-on engineering growth, coding practice, and achievements along the road.",ctaLabel:"Open Experience Cards",highlights:["Hackathons & College Tech Events","Open-Source & Self-Driven AI Builds","Click to explore full timeline cards"],details:{kind:"experience",subtitle:"Hands-On Experience, Hackathons & Milestones",cards:[{role:"Independent AI & Web Developer",org:"Personal Projects & GitHub",period:"2024 – Present",accent:"#7c5fd4",points:["Building interactive web experiences and applied AI experiments from scratch.","Learning clean architecture, version control, and deployment workflows."]},{role:"Hackathon / Tech Club Slot",org:"Your College / Event Name",period:"Edit Date Here",accent:"#e5a430",points:["Add your hackathon participation, wins, open-source PRs, or internship role here.","Mention technologies used and concrete outcomes."]},{role:"DSA & Problem Solving",org:"LeetCode / CodeChef / GeeksforGeeks",period:"Ongoing",accent:"#469e54",points:["Update with your solved count, contest rating, or profile link anytime."]}]}},{id:"connect",badge:"06",label:"Connect",hindi:"संपर्क करें",color:"#d95367",landmark:"Village Square",signText:"CONNECT",bg:"/art/bg_village.jpg",dialogue:"We've reached the sunlit square! Thank you for walking through my portfolio. Let's connect for internships, hackathons, or exciting AI collaborations!",ctaLabel:"Open Contact Links",highlights:["GitHub • LinkedIn • Email","Resume PDF Download Slot","Open to internships & collaborations"],details:{kind:"connect",subtitle:"Reach Out & Explore My Active Links",cards:[{label:"GitHub",handle:"@your-github-username",desc:"Browse my source code, commits, and AI experiments.",href:"https://github.com/your-github-username",accent:"#1e2828"},{label:"LinkedIn",handle:"Varnit Sharma",desc:"Connect for internships, research, and collaborations.",href:"https://linkedin.com/in/your-linkedin-username",accent:"#2c78b8"},{label:"Email",handle:"varnit@example.com",desc:"Direct message for projects, opportunities, or feedback.",href:"mailto:varnit@example.com",accent:"#d85537"},{label:"Resume PDF",handle:"Download / View CV",desc:"Attach your Google Drive or PDF resume link in portfolioData.js.",href:"#",accent:"#e5a430"}]}}];/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jd="170",b_=0,jp=1,P_=2,rg=1,L_=2,Bi=3,wr=0,Tn=1,ei=2,Mr=0,Gs=1,Xp=2,Yp=3,qp=4,D_=5,$r=100,N_=101,I_=102,U_=103,k_=104,F_=200,O_=201,z_=202,B_=203,dd=204,fd=205,H_=206,V_=207,G_=208,W_=209,j_=210,X_=211,Y_=212,q_=213,$_=214,hd=0,pd=1,md=2,Ys=3,gd=4,_d=5,vd=6,xd=7,sg=0,K_=1,Z_=2,Er=0,Q_=1,J_=2,ev=3,tv=4,nv=5,iv=6,rv=7,og=300,qs=301,$s=302,yd=303,Sd=304,Xl=306,Md=1e3,Qr=1001,Ed=1002,An=1003,sv=1004,sl=1005,Mi=1006,Iu=1007,Jr=1008,Wi=1009,ag=1010,lg=1011,Yo=1012,ef=1013,ts=1014,Hi=1015,$o=1016,tf=1017,nf=1018,Ks=1020,cg=35902,ug=1021,dg=1022,ni=1023,fg=1024,hg=1025,Ws=1026,Zs=1027,pg=1028,rf=1029,mg=1030,sf=1031,of=1033,Nl=33776,Il=33777,Ul=33778,kl=33779,wd=35840,Td=35841,Ad=35842,Cd=35843,Rd=36196,bd=37492,Pd=37496,Ld=37808,Dd=37809,Nd=37810,Id=37811,Ud=37812,kd=37813,Fd=37814,Od=37815,zd=37816,Bd=37817,Hd=37818,Vd=37819,Gd=37820,Wd=37821,Fl=36492,jd=36494,Xd=36495,gg=36283,Yd=36284,qd=36285,$d=36286,ov=3200,av=3201,_g=0,lv=1,Sr="",Vn="srgb",Js="srgb-linear",Yl="linear",Lt="srgb",Cs=7680,$p=519,cv=512,uv=513,dv=514,vg=515,fv=516,hv=517,pv=518,mv=519,Kp=35044,Zp="300 es",Vi=2e3,zl=2001;class eo{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(n);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,d=a.length;l<d;l++)a[l].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qp=1234567;const js=Math.PI/180,qo=180/Math.PI;function to(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[r&255]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]).toLowerCase()}function wn(s,e,n){return Math.max(e,Math.min(n,s))}function af(s,e){return(s%e+e)%e}function gv(s,e,n,r,a){return r+(s-e)*(a-r)/(n-e)}function _v(s,e,n){return s!==e?(n-s)/(e-s):0}function jo(s,e,n){return(1-n)*s+n*e}function vv(s,e,n,r){return jo(s,e,1-Math.exp(-n*r))}function xv(s,e=1){return e-Math.abs(af(s,e*2)-e)}function yv(s,e,n){return s<=e?0:s>=n?1:(s=(s-e)/(n-e),s*s*(3-2*s))}function Sv(s,e,n){return s<=e?0:s>=n?1:(s=(s-e)/(n-e),s*s*s*(s*(s*6-15)+10))}function Mv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ev(s,e){return s+Math.random()*(e-s)}function wv(s){return s*(.5-Math.random())}function Tv(s){s!==void 0&&(Qp=s);let e=Qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Av(s){return s*js}function Cv(s){return s*qo}function Rv(s){return(s&s-1)===0&&s!==0}function bv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lv(s,e,n,r,a){const l=Math.cos,d=Math.sin,u=l(n/2),h=d(n/2),m=l((e+r)/2),_=d((e+r)/2),v=l((e-r)/2),x=d((e-r)/2),S=l((r-e)/2),E=d((r-e)/2);switch(a){case"XYX":s.set(u*_,h*v,h*x,u*m);break;case"YZY":s.set(h*x,u*_,h*v,u*m);break;case"ZXZ":s.set(h*v,h*x,u*_,u*m);break;case"XZX":s.set(u*_,h*E,h*S,u*m);break;case"YXY":s.set(h*S,u*_,h*E,u*m);break;case"ZYZ":s.set(h*E,h*S,u*_,u*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Hs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const pr={DEG2RAD:js,RAD2DEG:qo,generateUUID:to,clamp:wn,euclideanModulo:af,mapLinear:gv,inverseLerp:_v,lerp:jo,damp:vv,pingpong:xv,smoothstep:yv,smootherstep:Sv,randInt:Mv,randFloat:Ev,randFloatSpread:wv,seededRandom:Tv,degToRad:Av,radToDeg:Cv,isPowerOfTwo:Rv,ceilPowerOfTwo:bv,floorPowerOfTwo:Pv,setQuaternionFromProperEuler:Lv,normalize:Mn,denormalize:Hs};class _t{constructor(e=0,n=0){_t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,a=e.elements;return this.x=a[0]*n+a[3]*r+a[6],this.y=a[1]*n+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(wn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),a=Math.sin(n),l=this.x-e.x,d=this.y-e.y;return this.x=l*r-d*a+e.x,this.y=l*a+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(e,n,r,a,l,d,u,h,m){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,a,l,d,u,h,m)}set(e,n,r,a,l,d,u,h,m){const _=this.elements;return _[0]=e,_[1]=a,_[2]=u,_[3]=n,_[4]=l,_[5]=h,_[6]=r,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,l=this.elements,d=r[0],u=r[3],h=r[6],m=r[1],_=r[4],v=r[7],x=r[2],S=r[5],E=r[8],w=a[0],y=a[3],g=a[6],P=a[1],L=a[4],C=a[7],V=a[2],k=a[5],U=a[8];return l[0]=d*w+u*P+h*V,l[3]=d*y+u*L+h*k,l[6]=d*g+u*C+h*U,l[1]=m*w+_*P+v*V,l[4]=m*y+_*L+v*k,l[7]=m*g+_*C+v*U,l[2]=x*w+S*P+E*V,l[5]=x*y+S*L+E*k,l[8]=x*g+S*C+E*U,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],h=e[6],m=e[7],_=e[8];return n*d*_-n*u*m-r*l*_+r*u*h+a*l*m-a*d*h}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],h=e[6],m=e[7],_=e[8],v=_*d-u*m,x=u*h-_*l,S=m*l-d*h,E=n*v+r*x+a*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=v*w,e[1]=(a*m-_*r)*w,e[2]=(u*r-a*d)*w,e[3]=x*w,e[4]=(_*n-a*h)*w,e[5]=(a*l-u*n)*w,e[6]=S*w,e[7]=(r*h-m*n)*w,e[8]=(d*n-r*l)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,a,l,d,u){const h=Math.cos(l),m=Math.sin(l);return this.set(r*h,r*m,-r*(h*d+m*u)+d+e,-a*m,a*h,-a*(-m*d+h*u)+u+n,0,0,1),this}scale(e,n){return this.premultiply(Uu.makeScale(e,n)),this}rotate(e){return this.premultiply(Uu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Uu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<9;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uu=new at;function xg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dv(){const s=Bl("canvas");return s.style.display="block",s}const Jp={};function Go(s){s in Jp||(Jp[s]=!0,console.warn(s))}function Nv(s,e,n){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,n);break;default:r()}}setTimeout(l,n)})}function Iv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Uv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Mt={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Lt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Lt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sr?Yl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const em=[.64,.33,.3,.6,.15,.06],tm=[.2126,.7152,.0722],nm=[.3127,.329],im=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt.define({[Js]:{primaries:em,whitePoint:nm,transfer:Yl,toXYZ:im,fromXYZ:rm,luminanceCoefficients:tm,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:em,whitePoint:nm,transfer:Lt,toXYZ:im,fromXYZ:rm,luminanceCoefficients:tm,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}});let Rs;class kv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Bl("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Rs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Bl("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let d=0;d<l.length;d++)l[d]=Gi(l[d]/255)*255;return r.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(Gi(n[r]/255)*255):n[r]=Gi(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fv=0;class yg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let d=0,u=a.length;d<u;d++)a[d].isDataTexture?l.push(ku(a[d].image)):l.push(ku(a[d]))}else l=ku(a);r.url=l}return n||(e.images[this.uuid]=r),r}}function ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ov=0;class Cn extends eo{constructor(e=Cn.DEFAULT_IMAGE,n=Cn.DEFAULT_MAPPING,r=Qr,a=Qr,l=Mi,d=Jr,u=ni,h=Wi,m=Cn.DEFAULT_ANISOTROPY,_=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=to(),this.name="",this.source=new yg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=d,this.anisotropy=m,this.format=u,this.internalFormat=null,this.type=h,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==og)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Md:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case Ed:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Md:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case Ed:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=og;Cn.DEFAULT_ANISOTROPY=1;class Gt{constructor(e=0,n=0,r=0,a=1){Gt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,a){return this.x=e,this.y=n,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,l=this.w,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*a+d[12]*l,this.y=d[1]*n+d[5]*r+d[9]*a+d[13]*l,this.z=d[2]*n+d[6]*r+d[10]*a+d[14]*l,this.w=d[3]*n+d[7]*r+d[11]*a+d[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,a,l;const h=e.elements,m=h[0],_=h[4],v=h[8],x=h[1],S=h[5],E=h[9],w=h[2],y=h[6],g=h[10];if(Math.abs(_-x)<.01&&Math.abs(v-w)<.01&&Math.abs(E-y)<.01){if(Math.abs(_+x)<.1&&Math.abs(v+w)<.1&&Math.abs(E+y)<.1&&Math.abs(m+S+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const L=(m+1)/2,C=(S+1)/2,V=(g+1)/2,k=(_+x)/4,U=(v+w)/4,O=(E+y)/4;return L>C&&L>V?L<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(L),a=k/r,l=U/r):C>V?C<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(C),r=k/a,l=O/a):V<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(V),r=U/l,a=O/l),this.set(r,a,l,n),this}let P=Math.sqrt((y-E)*(y-E)+(v-w)*(v-w)+(x-_)*(x-_));return Math.abs(P)<.001&&(P=1),this.x=(y-E)/P,this.y=(v-w)/P,this.z=(x-_)/P,this.w=Math.acos((m+S+g-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zv extends eo{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Gt(0,0,e,n),this.scissorTest=!1,this.viewport=new Gt(0,0,e,n);const a={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Cn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let u=0;u<d;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new yg(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends zv{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Sg extends Cn{constructor(e=null,n=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=An,this.minFilter=An,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bv extends Cn{constructor(e=null,n=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=An,this.minFilter=An,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class no{constructor(e=0,n=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=a}static slerpFlat(e,n,r,a,l,d,u){let h=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];const x=l[d+0],S=l[d+1],E=l[d+2],w=l[d+3];if(u===0){e[n+0]=h,e[n+1]=m,e[n+2]=_,e[n+3]=v;return}if(u===1){e[n+0]=x,e[n+1]=S,e[n+2]=E,e[n+3]=w;return}if(v!==w||h!==x||m!==S||_!==E){let y=1-u;const g=h*x+m*S+_*E+v*w,P=g>=0?1:-1,L=1-g*g;if(L>Number.EPSILON){const V=Math.sqrt(L),k=Math.atan2(V,g*P);y=Math.sin(y*k)/V,u=Math.sin(u*k)/V}const C=u*P;if(h=h*y+x*C,m=m*y+S*C,_=_*y+E*C,v=v*y+w*C,y===1-u){const V=1/Math.sqrt(h*h+m*m+_*_+v*v);h*=V,m*=V,_*=V,v*=V}}e[n]=h,e[n+1]=m,e[n+2]=_,e[n+3]=v}static multiplyQuaternionsFlat(e,n,r,a,l,d){const u=r[a],h=r[a+1],m=r[a+2],_=r[a+3],v=l[d],x=l[d+1],S=l[d+2],E=l[d+3];return e[n]=u*E+_*v+h*S-m*x,e[n+1]=h*E+_*x+m*v-u*S,e[n+2]=m*E+_*S+u*x-h*v,e[n+3]=_*E-u*v-h*x-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,a){return this._x=e,this._y=n,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,a=e._y,l=e._z,d=e._order,u=Math.cos,h=Math.sin,m=u(r/2),_=u(a/2),v=u(l/2),x=h(r/2),S=h(a/2),E=h(l/2);switch(d){case"XYZ":this._x=x*_*v+m*S*E,this._y=m*S*v-x*_*E,this._z=m*_*E+x*S*v,this._w=m*_*v-x*S*E;break;case"YXZ":this._x=x*_*v+m*S*E,this._y=m*S*v-x*_*E,this._z=m*_*E-x*S*v,this._w=m*_*v+x*S*E;break;case"ZXY":this._x=x*_*v-m*S*E,this._y=m*S*v+x*_*E,this._z=m*_*E+x*S*v,this._w=m*_*v-x*S*E;break;case"ZYX":this._x=x*_*v-m*S*E,this._y=m*S*v+x*_*E,this._z=m*_*E-x*S*v,this._w=m*_*v+x*S*E;break;case"YZX":this._x=x*_*v+m*S*E,this._y=m*S*v+x*_*E,this._z=m*_*E-x*S*v,this._w=m*_*v-x*S*E;break;case"XZY":this._x=x*_*v-m*S*E,this._y=m*S*v-x*_*E,this._z=m*_*E+x*S*v,this._w=m*_*v+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],a=n[4],l=n[8],d=n[1],u=n[5],h=n[9],m=n[2],_=n[6],v=n[10],x=r+u+v;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(_-h)*S,this._y=(l-m)*S,this._z=(d-a)*S}else if(r>u&&r>v){const S=2*Math.sqrt(1+r-u-v);this._w=(_-h)/S,this._x=.25*S,this._y=(a+d)/S,this._z=(l+m)/S}else if(u>v){const S=2*Math.sqrt(1+u-r-v);this._w=(l-m)/S,this._x=(a+d)/S,this._y=.25*S,this._z=(h+_)/S}else{const S=2*Math.sqrt(1+v-r-u);this._w=(d-a)/S,this._x=(l+m)/S,this._y=(h+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,n/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,a=e._y,l=e._z,d=e._w,u=n._x,h=n._y,m=n._z,_=n._w;return this._x=r*_+d*u+a*m-l*h,this._y=a*_+d*h+l*u-r*m,this._z=l*_+d*m+r*h-a*u,this._w=d*_-r*u-a*h-l*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,d=this._w;let u=d*e._w+r*e._x+a*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=d,this._x=r,this._y=a,this._z=l,this;const h=1-u*u;if(h<=Number.EPSILON){const S=1-n;return this._w=S*d+n*this._w,this._x=S*r+n*this._x,this._y=S*a+n*this._y,this._z=S*l+n*this._z,this.normalize(),this}const m=Math.sqrt(h),_=Math.atan2(m,u),v=Math.sin((1-n)*_)/m,x=Math.sin(n*_)/m;return this._w=d*v+this._w*x,this._x=r*v+this._x*x,this._y=a*v+this._y*x,this._z=l*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(n),l*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,n=0,r=0){$.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(sm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(sm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*n+l[3]*r+l[6]*a,this.y=l[1]*n+l[4]*r+l[7]*a,this.z=l[2]*n+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,l=e.elements,d=1/(l[3]*n+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*n+l[4]*r+l[8]*a+l[12])*d,this.y=(l[1]*n+l[5]*r+l[9]*a+l[13])*d,this.z=(l[2]*n+l[6]*r+l[10]*a+l[14])*d,this}applyQuaternion(e){const n=this.x,r=this.y,a=this.z,l=e.x,d=e.y,u=e.z,h=e.w,m=2*(d*a-u*r),_=2*(u*n-l*a),v=2*(l*r-d*n);return this.x=n+h*m+d*v-u*_,this.y=r+h*_+u*m-l*v,this.z=a+h*v+l*_-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*n+l[4]*r+l[8]*a,this.y=l[1]*n+l[5]*r+l[9]*a,this.z=l[2]*n+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,a=e.y,l=e.z,d=n.x,u=n.y,h=n.z;return this.x=a*h-l*u,this.y=l*d-r*h,this.z=r*u-a*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(wn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return n*n+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const a=Math.sin(n)*e;return this.x=a*Math.sin(r),this.y=Math.cos(n)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fu=new $,sm=new no;class Ko{constructor(e=new $(1/0,1/0,1/0),n=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(di.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(di.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=di.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(n===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let d=0,u=l.count;d<u;d++)e.isMesh===!0?e.getVertexPosition(d,di):di.fromBufferAttribute(l,d),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ol.copy(r.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}const a=e.children;for(let l=0,d=a.length;l<d;l++)this.expandByObject(a[l],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),al.subVectors(this.max,Oo),bs.subVectors(e.a,Oo),Ps.subVectors(e.b,Oo),Ls.subVectors(e.c,Oo),mr.subVectors(Ps,bs),gr.subVectors(Ls,Ps),Br.subVectors(bs,Ls);let n=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Br.z,Br.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Br.z,0,-Br.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Br.y,Br.x,0];return!Ou(n,bs,Ps,Ls,al)||(n=[1,0,0,0,1,0,0,0,1],!Ou(n,bs,Ps,Ls,al))?!1:(ll.crossVectors(mr,gr),n=[ll.x,ll.y,ll.z],Ou(n,bs,Ps,Ls,al))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ui=[new $,new $,new $,new $,new $,new $,new $,new $],di=new $,ol=new Ko,bs=new $,Ps=new $,Ls=new $,mr=new $,gr=new $,Br=new $,Oo=new $,al=new $,ll=new $,Hr=new $;function Ou(s,e,n,r,a){for(let l=0,d=s.length-3;l<=d;l+=3){Hr.fromArray(s,l);const u=a.x*Math.abs(Hr.x)+a.y*Math.abs(Hr.y)+a.z*Math.abs(Hr.z),h=e.dot(Hr),m=n.dot(Hr),_=r.dot(Hr);if(Math.max(-Math.max(h,m,_),Math.min(h,m,_))>u)return!1}return!0}const Hv=new Ko,zo=new $,zu=new $;class ql{constructor(e=new $,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):Hv.setFromPoints(e).getCenter(r);let a=0;for(let l=0,d=e.length;l<d;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);const n=zo.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),a=(r-this.radius)*.5;this.center.addScaledVector(zo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(zu)),this.expandByPoint(zo.copy(e.center).sub(zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ki=new $,Bu=new $,cl=new $,_r=new $,Hu=new $,ul=new $,Vu=new $;class lf{constructor(e=new $,n=new $(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ki.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,n),ki.distanceToSquared(e))}distanceSqToSegment(e,n,r,a){Bu.copy(e).add(n).multiplyScalar(.5),cl.copy(n).sub(e).normalize(),_r.copy(this.origin).sub(Bu);const l=e.distanceTo(n)*.5,d=-this.direction.dot(cl),u=_r.dot(this.direction),h=-_r.dot(cl),m=_r.lengthSq(),_=Math.abs(1-d*d);let v,x,S,E;if(_>0)if(v=d*h-u,x=d*u-h,E=l*_,v>=0)if(x>=-E)if(x<=E){const w=1/_;v*=w,x*=w,S=v*(v+d*x+2*u)+x*(d*v+x+2*h)+m}else x=l,v=Math.max(0,-(d*x+u)),S=-v*v+x*(x+2*h)+m;else x=-l,v=Math.max(0,-(d*x+u)),S=-v*v+x*(x+2*h)+m;else x<=-E?(v=Math.max(0,-(-d*l+u)),x=v>0?-l:Math.min(Math.max(-l,-h),l),S=-v*v+x*(x+2*h)+m):x<=E?(v=0,x=Math.min(Math.max(-l,-h),l),S=x*(x+2*h)+m):(v=Math.max(0,-(d*l+u)),x=v>0?l:Math.min(Math.max(-l,-h),l),S=-v*v+x*(x+2*h)+m);else x=d>0?-l:l,v=Math.max(0,-(d*x+u)),S=-v*v+x*(x+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(Bu).addScaledVector(cl,x),S}intersectSphere(e,n){ki.subVectors(e.center,this.origin);const r=ki.dot(this.direction),a=ki.dot(ki)-r*r,l=e.radius*e.radius;if(a>l)return null;const d=Math.sqrt(l-a),u=r-d,h=r+d;return h<0?null:u<0?this.at(h,n):this.at(u,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,a,l,d,u,h;const m=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,x=this.origin;return m>=0?(r=(e.min.x-x.x)*m,a=(e.max.x-x.x)*m):(r=(e.max.x-x.x)*m,a=(e.min.x-x.x)*m),_>=0?(l=(e.min.y-x.y)*_,d=(e.max.y-x.y)*_):(l=(e.max.y-x.y)*_,d=(e.min.y-x.y)*_),r>d||l>a||((l>r||isNaN(r))&&(r=l),(d<a||isNaN(a))&&(a=d),v>=0?(u=(e.min.z-x.z)*v,h=(e.max.z-x.z)*v):(u=(e.max.z-x.z)*v,h=(e.min.z-x.z)*v),r>h||u>a)||((u>r||r!==r)&&(r=u),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,n)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,n,r,a,l){Hu.subVectors(n,e),ul.subVectors(r,e),Vu.crossVectors(Hu,ul);let d=this.direction.dot(Vu),u;if(d>0){if(a)return null;u=1}else if(d<0)u=-1,d=-d;else return null;_r.subVectors(this.origin,e);const h=u*this.direction.dot(ul.crossVectors(_r,ul));if(h<0)return null;const m=u*this.direction.dot(Hu.cross(_r));if(m<0||h+m>d)return null;const _=-u*_r.dot(Vu);return _<0?null:this.at(_/d,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(e,n,r,a,l,d,u,h,m,_,v,x,S,E,w,y){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,a,l,d,u,h,m,_,v,x,S,E,w,y)}set(e,n,r,a,l,d,u,h,m,_,v,x,S,E,w,y){const g=this.elements;return g[0]=e,g[4]=n,g[8]=r,g[12]=a,g[1]=l,g[5]=d,g[9]=u,g[13]=h,g[2]=m,g[6]=_,g[10]=v,g[14]=x,g[3]=S,g[7]=E,g[11]=w,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,a=1/Ds.setFromMatrixColumn(e,0).length(),l=1/Ds.setFromMatrixColumn(e,1).length(),d=1/Ds.setFromMatrixColumn(e,2).length();return n[0]=r[0]*a,n[1]=r[1]*a,n[2]=r[2]*a,n[3]=0,n[4]=r[4]*l,n[5]=r[5]*l,n[6]=r[6]*l,n[7]=0,n[8]=r[8]*d,n[9]=r[9]*d,n[10]=r[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,a=e.y,l=e.z,d=Math.cos(r),u=Math.sin(r),h=Math.cos(a),m=Math.sin(a),_=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const x=d*_,S=d*v,E=u*_,w=u*v;n[0]=h*_,n[4]=-h*v,n[8]=m,n[1]=S+E*m,n[5]=x-w*m,n[9]=-u*h,n[2]=w-x*m,n[6]=E+S*m,n[10]=d*h}else if(e.order==="YXZ"){const x=h*_,S=h*v,E=m*_,w=m*v;n[0]=x+w*u,n[4]=E*u-S,n[8]=d*m,n[1]=d*v,n[5]=d*_,n[9]=-u,n[2]=S*u-E,n[6]=w+x*u,n[10]=d*h}else if(e.order==="ZXY"){const x=h*_,S=h*v,E=m*_,w=m*v;n[0]=x-w*u,n[4]=-d*v,n[8]=E+S*u,n[1]=S+E*u,n[5]=d*_,n[9]=w-x*u,n[2]=-d*m,n[6]=u,n[10]=d*h}else if(e.order==="ZYX"){const x=d*_,S=d*v,E=u*_,w=u*v;n[0]=h*_,n[4]=E*m-S,n[8]=x*m+w,n[1]=h*v,n[5]=w*m+x,n[9]=S*m-E,n[2]=-m,n[6]=u*h,n[10]=d*h}else if(e.order==="YZX"){const x=d*h,S=d*m,E=u*h,w=u*m;n[0]=h*_,n[4]=w-x*v,n[8]=E*v+S,n[1]=v,n[5]=d*_,n[9]=-u*_,n[2]=-m*_,n[6]=S*v+E,n[10]=x-w*v}else if(e.order==="XZY"){const x=d*h,S=d*m,E=u*h,w=u*m;n[0]=h*_,n[4]=-v,n[8]=m*_,n[1]=x*v+w,n[5]=d*_,n[9]=S*v-E,n[2]=E*v-S,n[6]=u*_,n[10]=w*v+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Gv)}lookAt(e,n,r){const a=this.elements;return Bn.subVectors(e,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),vr.crossVectors(r,Bn),vr.lengthSq()===0&&(Math.abs(r.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),vr.crossVectors(r,Bn)),vr.normalize(),dl.crossVectors(Bn,vr),a[0]=vr.x,a[4]=dl.x,a[8]=Bn.x,a[1]=vr.y,a[5]=dl.y,a[9]=Bn.y,a[2]=vr.z,a[6]=dl.z,a[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,l=this.elements,d=r[0],u=r[4],h=r[8],m=r[12],_=r[1],v=r[5],x=r[9],S=r[13],E=r[2],w=r[6],y=r[10],g=r[14],P=r[3],L=r[7],C=r[11],V=r[15],k=a[0],U=a[4],O=a[8],b=a[12],A=a[1],z=a[5],te=a[9],Q=a[13],le=a[2],de=a[6],se=a[10],ce=a[14],G=a[3],ue=a[7],ae=a[11],F=a[15];return l[0]=d*k+u*A+h*le+m*G,l[4]=d*U+u*z+h*de+m*ue,l[8]=d*O+u*te+h*se+m*ae,l[12]=d*b+u*Q+h*ce+m*F,l[1]=_*k+v*A+x*le+S*G,l[5]=_*U+v*z+x*de+S*ue,l[9]=_*O+v*te+x*se+S*ae,l[13]=_*b+v*Q+x*ce+S*F,l[2]=E*k+w*A+y*le+g*G,l[6]=E*U+w*z+y*de+g*ue,l[10]=E*O+w*te+y*se+g*ae,l[14]=E*b+w*Q+y*ce+g*F,l[3]=P*k+L*A+C*le+V*G,l[7]=P*U+L*z+C*de+V*ue,l[11]=P*O+L*te+C*se+V*ae,l[15]=P*b+L*Q+C*ce+V*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],a=e[8],l=e[12],d=e[1],u=e[5],h=e[9],m=e[13],_=e[2],v=e[6],x=e[10],S=e[14],E=e[3],w=e[7],y=e[11],g=e[15];return E*(+l*h*v-a*m*v-l*u*x+r*m*x+a*u*S-r*h*S)+w*(+n*h*S-n*m*x+l*d*x-a*d*S+a*m*_-l*h*_)+y*(+n*m*v-n*u*S-l*d*v+r*d*S+l*u*_-r*m*_)+g*(-a*u*_-n*h*v+n*u*x+a*d*v-r*d*x+r*h*_)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],h=e[6],m=e[7],_=e[8],v=e[9],x=e[10],S=e[11],E=e[12],w=e[13],y=e[14],g=e[15],P=v*y*m-w*x*m+w*h*S-u*y*S-v*h*g+u*x*g,L=E*x*m-_*y*m-E*h*S+d*y*S+_*h*g-d*x*g,C=_*w*m-E*v*m+E*u*S-d*w*S-_*u*g+d*v*g,V=E*v*h-_*w*h-E*u*x+d*w*x+_*u*y-d*v*y,k=n*P+r*L+a*C+l*V;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/k;return e[0]=P*U,e[1]=(w*x*l-v*y*l-w*a*S+r*y*S+v*a*g-r*x*g)*U,e[2]=(u*y*l-w*h*l+w*a*m-r*y*m-u*a*g+r*h*g)*U,e[3]=(v*h*l-u*x*l-v*a*m+r*x*m+u*a*S-r*h*S)*U,e[4]=L*U,e[5]=(_*y*l-E*x*l+E*a*S-n*y*S-_*a*g+n*x*g)*U,e[6]=(E*h*l-d*y*l-E*a*m+n*y*m+d*a*g-n*h*g)*U,e[7]=(d*x*l-_*h*l+_*a*m-n*x*m-d*a*S+n*h*S)*U,e[8]=C*U,e[9]=(E*v*l-_*w*l-E*r*S+n*w*S+_*r*g-n*v*g)*U,e[10]=(d*w*l-E*u*l+E*r*m-n*w*m-d*r*g+n*u*g)*U,e[11]=(_*u*l-d*v*l-_*r*m+n*v*m+d*r*S-n*u*S)*U,e[12]=V*U,e[13]=(_*w*a-E*v*a+E*r*x-n*w*x-_*r*y+n*v*y)*U,e[14]=(E*u*a-d*w*a-E*r*h+n*w*h+d*r*y-n*u*y)*U,e[15]=(d*v*a-_*u*a+_*r*h-n*v*h-d*r*x+n*u*x)*U,this}scale(e){const n=this.elements,r=e.x,a=e.y,l=e.z;return n[0]*=r,n[4]*=a,n[8]*=l,n[1]*=r,n[5]*=a,n[9]*=l,n[2]*=r,n[6]*=a,n[10]*=l,n[3]*=r,n[7]*=a,n[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,a))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),a=Math.sin(n),l=1-r,d=e.x,u=e.y,h=e.z,m=l*d,_=l*u;return this.set(m*d+r,m*u-a*h,m*h+a*u,0,m*u+a*h,_*u+r,_*h-a*d,0,m*h-a*u,_*h+a*d,l*h*h+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,a,l,d){return this.set(1,r,l,0,e,1,d,0,n,a,1,0,0,0,0,1),this}compose(e,n,r){const a=this.elements,l=n._x,d=n._y,u=n._z,h=n._w,m=l+l,_=d+d,v=u+u,x=l*m,S=l*_,E=l*v,w=d*_,y=d*v,g=u*v,P=h*m,L=h*_,C=h*v,V=r.x,k=r.y,U=r.z;return a[0]=(1-(w+g))*V,a[1]=(S+C)*V,a[2]=(E-L)*V,a[3]=0,a[4]=(S-C)*k,a[5]=(1-(x+g))*k,a[6]=(y+P)*k,a[7]=0,a[8]=(E+L)*U,a[9]=(y-P)*U,a[10]=(1-(x+w))*U,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,r){const a=this.elements;let l=Ds.set(a[0],a[1],a[2]).length();const d=Ds.set(a[4],a[5],a[6]).length(),u=Ds.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],fi.copy(this);const m=1/l,_=1/d,v=1/u;return fi.elements[0]*=m,fi.elements[1]*=m,fi.elements[2]*=m,fi.elements[4]*=_,fi.elements[5]*=_,fi.elements[6]*=_,fi.elements[8]*=v,fi.elements[9]*=v,fi.elements[10]*=v,n.setFromRotationMatrix(fi),r.x=l,r.y=d,r.z=u,this}makePerspective(e,n,r,a,l,d,u=Vi){const h=this.elements,m=2*l/(n-e),_=2*l/(r-a),v=(n+e)/(n-e),x=(r+a)/(r-a);let S,E;if(u===Vi)S=-(d+l)/(d-l),E=-2*d*l/(d-l);else if(u===zl)S=-d/(d-l),E=-d*l/(d-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=m,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=_,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,r,a,l,d,u=Vi){const h=this.elements,m=1/(n-e),_=1/(r-a),v=1/(d-l),x=(n+e)*m,S=(r+a)*_;let E,w;if(u===Vi)E=(d+l)*v,w=-2*v;else if(u===zl)E=l*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-x,h[1]=0,h[5]=2*_,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=w,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<16;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Ds=new $,fi=new Ot,Vv=new $(0,0,0),Gv=new $(1,1,1),vr=new $,dl=new $,Bn=new $,om=new Ot,am=new no;class ji{constructor(e=0,n=0,r=0,a=ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,a=this._order){return this._x=e,this._y=n,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const a=e.elements,l=a[0],d=a[4],u=a[8],h=a[1],m=a[5],_=a[9],v=a[2],x=a[6],S=a[10];switch(n){case"XYZ":this._y=Math.asin(wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-d,l)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(u,S),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(wn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-wn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(wn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(u,S));break;case"XZY":this._z=Math.asin(-wn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return om.makeRotationFromQuaternion(e),this.setFromRotationMatrix(om,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return am.setFromEuler(this),this.setFromQuaternion(am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ji.DEFAULT_ORDER="XYZ";let cf=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wv=0;const lm=new $,Ns=new no,Fi=new Ot,fl=new $,Bo=new $,jv=new $,Xv=new no,cm=new $(1,0,0),um=new $(0,1,0),dm=new $(0,0,1),fm={type:"added"},Yv={type:"removed"},Is={type:"childadded",child:null},Gu={type:"childremoved",child:null};class on extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new $,n=new ji,r=new no,a=new $(1,1,1);function l(){r.setFromEuler(n,!1)}function d(){n.setFromQuaternion(r,void 0,!1)}n._onChange(l),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ot},normalMatrix:{value:new at}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(um,e)}rotateZ(e){return this.rotateOnAxis(dm,e)}translateOnAxis(e,n){return lm.copy(e).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(um,e)}translateZ(e){return this.translateOnAxis(dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?fl.copy(e):fl.set(e,n,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Bo,fl,this.up):Fi.lookAt(fl,Bo,this.up),this.quaternion.setFromRotationMatrix(Fi),a&&(Fi.extractRotation(a.matrixWorld),Ns.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fm),Is.child=e,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Yv),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fm),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,a=this.children.length;r<a;r++){const d=this.children[r].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const a=this.children;for(let l=0,d=a.length;l<d;l++)a[l].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,jv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,Xv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let l=0,d=a.length;l<d;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let m=0,_=h.length;m<_;m++){const v=h[m];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,m=this.material.length;h<m;h++)u.push(l(e.materials,this.material[h]));a.material=u}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let u=0;u<this.children.length;u++)a.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];a.animations.push(l(e.animations,h))}}if(n){const u=d(e.geometries),h=d(e.materials),m=d(e.textures),_=d(e.images),v=d(e.shapes),x=d(e.skeletons),S=d(e.animations),E=d(e.nodes);u.length>0&&(r.geometries=u),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),v.length>0&&(r.shapes=v),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=a,r;function d(u){const h=[];for(const m in u){const _=u[m];delete _.metadata,h.push(_)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}on.DEFAULT_UP=new $(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new $,Oi=new $,Wu=new $,zi=new $,Us=new $,ks=new $,hm=new $,ju=new $,Xu=new $,Yu=new $,qu=new Gt,$u=new Gt,Ku=new Gt;class ti{constructor(e=new $,n=new $,r=new $){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,a){a.subVectors(r,n),hi.subVectors(e,n),a.cross(hi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,n,r,a,l){hi.subVectors(a,n),Oi.subVectors(r,n),Wu.subVectors(e,n);const d=hi.dot(hi),u=hi.dot(Oi),h=hi.dot(Wu),m=Oi.dot(Oi),_=Oi.dot(Wu),v=d*m-u*u;if(v===0)return l.set(0,0,0),null;const x=1/v,S=(m*h-u*_)*x,E=(d*_-u*h)*x;return l.set(1-S-E,E,S)}static containsPoint(e,n,r,a){return this.getBarycoord(e,n,r,a,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,n,r,a,l,d,u,h){return this.getBarycoord(e,n,r,a,zi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,zi.x),h.addScaledVector(d,zi.y),h.addScaledVector(u,zi.z),h)}static getInterpolatedAttribute(e,n,r,a,l,d){return qu.setScalar(0),$u.setScalar(0),Ku.setScalar(0),qu.fromBufferAttribute(e,n),$u.fromBufferAttribute(e,r),Ku.fromBufferAttribute(e,a),d.setScalar(0),d.addScaledVector(qu,l.x),d.addScaledVector($u,l.y),d.addScaledVector(Ku,l.z),d}static isFrontFacing(e,n,r,a){return hi.subVectors(r,n),Oi.subVectors(e,n),hi.cross(Oi).dot(a)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,a){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,r,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ti.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,a,l){return ti.getInterpolation(e,this.a,this.b,this.c,n,r,a,l)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,a=this.b,l=this.c;let d,u;Us.subVectors(a,r),ks.subVectors(l,r),ju.subVectors(e,r);const h=Us.dot(ju),m=ks.dot(ju);if(h<=0&&m<=0)return n.copy(r);Xu.subVectors(e,a);const _=Us.dot(Xu),v=ks.dot(Xu);if(_>=0&&v<=_)return n.copy(a);const x=h*v-_*m;if(x<=0&&h>=0&&_<=0)return d=h/(h-_),n.copy(r).addScaledVector(Us,d);Yu.subVectors(e,l);const S=Us.dot(Yu),E=ks.dot(Yu);if(E>=0&&S<=E)return n.copy(l);const w=S*m-h*E;if(w<=0&&m>=0&&E<=0)return u=m/(m-E),n.copy(r).addScaledVector(ks,u);const y=_*E-S*v;if(y<=0&&v-_>=0&&S-E>=0)return hm.subVectors(l,a),u=(v-_)/(v-_+(S-E)),n.copy(a).addScaledVector(hm,u);const g=1/(y+w+x);return d=w*g,u=x*g,n.copy(r).addScaledVector(Us,d).addScaledVector(ks,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Zu(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class ot{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,a=Mt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Mt.toWorkingColorSpace(this,a),this}setHSL(e,n,r,a=Mt.workingColorSpace){if(e=af(e,1),n=wn(n,0,1),r=wn(r,0,1),n===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+n):r+n-r*n,d=2*r-l;this.r=Zu(d,l,e+1/3),this.g=Zu(d,l,e),this.b=Zu(d,l,e-1/3)}return Mt.toWorkingColorSpace(this,a),this}setStyle(e,n=Vn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const d=a[1],u=a[2];switch(d){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,n);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,n);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],d=l.length;if(d===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(l,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Vn){const r=Mg[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return Mt.fromWorkingColorSpace(gn.copy(this),e),Math.round(wn(gn.r*255,0,255))*65536+Math.round(wn(gn.g*255,0,255))*256+Math.round(wn(gn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Mt.workingColorSpace){Mt.fromWorkingColorSpace(gn.copy(this),n);const r=gn.r,a=gn.g,l=gn.b,d=Math.max(r,a,l),u=Math.min(r,a,l);let h,m;const _=(u+d)/2;if(u===d)h=0,m=0;else{const v=d-u;switch(m=_<=.5?v/(d+u):v/(2-d-u),d){case r:h=(a-l)/v+(a<l?6:0);break;case a:h=(l-r)/v+2;break;case l:h=(r-a)/v+4;break}h/=6}return e.h=h,e.s=m,e.l=_,e}getRGB(e,n=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(gn.copy(this),n),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Vn){Mt.fromWorkingColorSpace(gn.copy(this),e);const n=gn.r,r=gn.g,a=gn.b;return e!==Vn?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,n,r){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+n,xr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(xr),e.getHSL(hl);const r=jo(xr.h,hl.h,n),a=jo(xr.s,hl.s,n),l=jo(xr.l,hl.l,n);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*n+l[3]*r+l[6]*a,this.g=l[1]*n+l[4]*r+l[7]*a,this.b=l[2]*n+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new ot;ot.NAMES=Mg;let qv=0;class io extends eo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=to(),this.name="",this.blending=Gs,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dd,this.blendDst=fd,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(r.blending=this.blending),this.side!==wr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==dd&&(r.blendSrc=this.blendSrc),this.blendDst!==fd&&(r.blendDst=this.blendDst),this.blendEquation!==$r&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$p&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const d=[];for(const u in l){const h=l[u];delete h.metadata,d.push(h)}return d}if(n){const l=a(e.textures),d=a(e.images);l.length>0&&(r.textures=l),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const a=n.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=n[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Kr extends io{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=sg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new $,pl=new _t;class Ei{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Kp,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=n.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)pl.fromBufferAttribute(this,n),pl.applyMatrix3(e),this.setXY(n,pl.x,pl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Hs(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Mn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Hs(n,this.array)),n}setX(e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Hs(n,this.array)),n}setY(e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Hs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Hs(n,this.array)),n}setW(e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Mn(n,this.array),r=Mn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,a){return e*=this.itemSize,this.normalized&&(n=Mn(n,this.array),r=Mn(r,this.array),a=Mn(a,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,n,r,a,l){return e*=this.itemSize,this.normalized&&(n=Mn(n,this.array),r=Mn(r,this.array),a=Mn(a,this.array),l=Mn(l,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kp&&(e.usage=this.usage),e}}class Eg extends Ei{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class wg extends Ei{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Ht extends Ei{constructor(e,n,r){super(new Float32Array(e),n,r)}}let $v=0;const Qn=new Ot,Qu=new on,Fs=new $,Hn=new Ko,Ho=new Ko,sn=new $;class Gn extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xg(e)?wg:Eg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new at().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,r){return Qn.makeTranslation(e,n,r),this.applyMatrix4(Qn),this}scale(e,n,r){return Qn.makeScale(e,n,r),this.applyMatrix4(Qn),this}lookAt(e){return Qu.lookAt(e),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const d=e[a];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ht(r,3))}else{for(let r=0,a=n.count;r<a;r++){const l=e[r];n.setXYZ(r,l.x,l.y,l.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ko);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const l=n[r];Hn.setFromBufferAttribute(l),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ql);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const r=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),n)for(let l=0,d=n.length;l<d;l++){const u=n[l];Ho.setFromBufferAttribute(u),this.morphTargetsRelative?(sn.addVectors(Hn.min,Ho.min),Hn.expandByPoint(sn),sn.addVectors(Hn.max,Ho.max),Hn.expandByPoint(sn)):(Hn.expandByPoint(Ho.min),Hn.expandByPoint(Ho.max))}Hn.getCenter(r);let a=0;for(let l=0,d=e.count;l<d;l++)sn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(sn));if(n)for(let l=0,d=n.length;l<d;l++){const u=n[l],h=this.morphTargetsRelative;for(let m=0,_=u.count;m<_;m++)sn.fromBufferAttribute(u,m),h&&(Fs.fromBufferAttribute(e,m),sn.add(Fs)),a=Math.max(a,r.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,a=n.normal,l=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ei(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),u=[],h=[];for(let O=0;O<r.count;O++)u[O]=new $,h[O]=new $;const m=new $,_=new $,v=new $,x=new _t,S=new _t,E=new _t,w=new $,y=new $;function g(O,b,A){m.fromBufferAttribute(r,O),_.fromBufferAttribute(r,b),v.fromBufferAttribute(r,A),x.fromBufferAttribute(l,O),S.fromBufferAttribute(l,b),E.fromBufferAttribute(l,A),_.sub(m),v.sub(m),S.sub(x),E.sub(x);const z=1/(S.x*E.y-E.x*S.y);isFinite(z)&&(w.copy(_).multiplyScalar(E.y).addScaledVector(v,-S.y).multiplyScalar(z),y.copy(v).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(z),u[O].add(w),u[b].add(w),u[A].add(w),h[O].add(y),h[b].add(y),h[A].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let O=0,b=P.length;O<b;++O){const A=P[O],z=A.start,te=A.count;for(let Q=z,le=z+te;Q<le;Q+=3)g(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const L=new $,C=new $,V=new $,k=new $;function U(O){V.fromBufferAttribute(a,O),k.copy(V);const b=u[O];L.copy(b),L.sub(V.multiplyScalar(V.dot(b))).normalize(),C.crossVectors(k,b);const z=C.dot(h[O])<0?-1:1;d.setXYZW(O,L.x,L.y,L.z,z)}for(let O=0,b=P.length;O<b;++O){const A=P[O],z=A.start,te=A.count;for(let Q=z,le=z+te;Q<le;Q+=3)U(e.getX(Q+0)),U(e.getX(Q+1)),U(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ei(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const a=new $,l=new $,d=new $,u=new $,h=new $,m=new $,_=new $,v=new $;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),w=e.getX(x+1),y=e.getX(x+2);a.fromBufferAttribute(n,E),l.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),_.subVectors(d,l),v.subVectors(a,l),_.cross(v),u.fromBufferAttribute(r,E),h.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),u.add(_),h.add(_),m.add(_),r.setXYZ(E,u.x,u.y,u.z),r.setXYZ(w,h.x,h.y,h.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,S=n.count;x<S;x+=3)a.fromBufferAttribute(n,x+0),l.fromBufferAttribute(n,x+1),d.fromBufferAttribute(n,x+2),_.subVectors(d,l),v.subVectors(a,l),_.cross(v),r.setXYZ(x+0,_.x,_.y,_.z),r.setXYZ(x+1,_.x,_.y,_.z),r.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)sn.fromBufferAttribute(e,n),sn.normalize(),e.setXYZ(n,sn.x,sn.y,sn.z)}toNonIndexed(){function e(u,h){const m=u.array,_=u.itemSize,v=u.normalized,x=new m.constructor(h.length*_);let S=0,E=0;for(let w=0,y=h.length;w<y;w++){u.isInterleavedBufferAttribute?S=h[w]*u.data.stride+u.offset:S=h[w]*_;for(let g=0;g<_;g++)x[E++]=m[S++]}return new Ei(x,_,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Gn,r=this.index.array,a=this.attributes;for(const u in a){const h=a[u],m=e(h,r);n.setAttribute(u,m)}const l=this.morphAttributes;for(const u in l){const h=[],m=l[u];for(let _=0,v=m.length;_<v;_++){const x=m[_],S=e(x,r);h.push(S)}n.morphAttributes[u]=h}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let u=0,h=d.length;u<h;u++){const m=d[u];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],_=[];for(let v=0,x=m.length;v<x;v++){const S=m[v];_.push(S.toJSON(e.data))}_.length>0&&(a[h]=_,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const a=e.attributes;for(const m in a){const _=a[m];this.setAttribute(m,_.clone(n))}const l=e.morphAttributes;for(const m in l){const _=[],v=l[m];for(let x=0,S=v.length;x<S;x++)_.push(v[x].clone(n));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,_=d.length;m<_;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pm=new Ot,Vr=new lf,ml=new ql,mm=new $,gl=new $,_l=new $,vl=new $,Ju=new $,xl=new $,gm=new $,yl=new $;class Tt extends on{constructor(e=new Gn,n=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=a.length;l<d;l++){const u=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,n){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,d=r.morphTargetsRelative;n.fromBufferAttribute(a,e);const u=this.morphTargetInfluences;if(l&&u){xl.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const _=u[h],v=l[h];_!==0&&(Ju.fromBufferAttribute(v,e),d?xl.addScaledVector(Ju,_):xl.addScaledVector(Ju.sub(n),_))}n.add(xl)}return n}raycast(e,n){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ml.copy(r.boundingSphere),ml.applyMatrix4(l),Vr.copy(e.ray).recast(e.near),!(ml.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(ml,mm)===null||Vr.origin.distanceToSquared(mm)>(e.far-e.near)**2))&&(pm.copy(l).invert(),Vr.copy(e.ray).applyMatrix4(pm),!(r.boundingBox!==null&&Vr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Vr)))}_computeIntersections(e,n,r){let a;const l=this.geometry,d=this.material,u=l.index,h=l.attributes.position,m=l.attributes.uv,_=l.attributes.uv1,v=l.attributes.normal,x=l.groups,S=l.drawRange;if(u!==null)if(Array.isArray(d))for(let E=0,w=x.length;E<w;E++){const y=x[E],g=d[y.materialIndex],P=Math.max(y.start,S.start),L=Math.min(u.count,Math.min(y.start+y.count,S.start+S.count));for(let C=P,V=L;C<V;C+=3){const k=u.getX(C),U=u.getX(C+1),O=u.getX(C+2);a=Sl(this,g,e,r,m,_,v,k,U,O),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{const E=Math.max(0,S.start),w=Math.min(u.count,S.start+S.count);for(let y=E,g=w;y<g;y+=3){const P=u.getX(y),L=u.getX(y+1),C=u.getX(y+2);a=Sl(this,d,e,r,m,_,v,P,L,C),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}else if(h!==void 0)if(Array.isArray(d))for(let E=0,w=x.length;E<w;E++){const y=x[E],g=d[y.materialIndex],P=Math.max(y.start,S.start),L=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let C=P,V=L;C<V;C+=3){const k=C,U=C+1,O=C+2;a=Sl(this,g,e,r,m,_,v,k,U,O),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{const E=Math.max(0,S.start),w=Math.min(h.count,S.start+S.count);for(let y=E,g=w;y<g;y+=3){const P=y,L=y+1,C=y+2;a=Sl(this,d,e,r,m,_,v,P,L,C),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}}}function Kv(s,e,n,r,a,l,d,u){let h;if(e.side===Tn?h=r.intersectTriangle(d,l,a,!0,u):h=r.intersectTriangle(a,l,d,e.side===wr,u),h===null)return null;yl.copy(u),yl.applyMatrix4(s.matrixWorld);const m=n.ray.origin.distanceTo(yl);return m<n.near||m>n.far?null:{distance:m,point:yl.clone(),object:s}}function Sl(s,e,n,r,a,l,d,u,h,m){s.getVertexPosition(u,gl),s.getVertexPosition(h,_l),s.getVertexPosition(m,vl);const _=Kv(s,e,n,r,gl,_l,vl,gm);if(_){const v=new $;ti.getBarycoord(gm,gl,_l,vl,v),a&&(_.uv=ti.getInterpolatedAttribute(a,u,h,m,v,new _t)),l&&(_.uv1=ti.getInterpolatedAttribute(l,u,h,m,v,new _t)),d&&(_.normal=ti.getInterpolatedAttribute(d,u,h,m,v,new $),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const x={a:u,b:h,c:m,normal:new $,materialIndex:0};ti.getNormal(gl,_l,vl,x.normal),_.face=x,_.barycoord=v}return _}class pi extends Gn{constructor(e=1,n=1,r=1,a=1,l=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:a,heightSegments:l,depthSegments:d};const u=this;a=Math.floor(a),l=Math.floor(l),d=Math.floor(d);const h=[],m=[],_=[],v=[];let x=0,S=0;E("z","y","x",-1,-1,r,n,e,d,l,0),E("z","y","x",1,-1,r,n,-e,d,l,1),E("x","z","y",1,1,e,r,n,a,d,2),E("x","z","y",1,-1,e,r,-n,a,d,3),E("x","y","z",1,-1,e,n,r,a,l,4),E("x","y","z",-1,-1,e,n,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(v,2));function E(w,y,g,P,L,C,V,k,U,O,b){const A=C/U,z=V/O,te=C/2,Q=V/2,le=k/2,de=U+1,se=O+1;let ce=0,G=0;const ue=new $;for(let ae=0;ae<se;ae++){const F=ae*z-Q;for(let B=0;B<de;B++){const ge=B*A-te;ue[w]=ge*P,ue[y]=F*L,ue[g]=le,m.push(ue.x,ue.y,ue.z),ue[w]=0,ue[y]=0,ue[g]=k>0?1:-1,_.push(ue.x,ue.y,ue.z),v.push(B/U),v.push(1-ae/O),ce+=1}}for(let ae=0;ae<O;ae++)for(let F=0;F<U;F++){const B=x+F+de*ae,ge=x+F+de*(ae+1),Z=x+(F+1)+de*(ae+1),fe=x+(F+1)+de*ae;h.push(B,ge,fe),h.push(ge,Z,fe),G+=6}u.addGroup(S,G,b),S+=G,x+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qs(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const a=s[n][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=a.clone():Array.isArray(a)?e[n][r]=a.slice():e[n][r]=a}}return e}function En(s){const e={};for(let n=0;n<s.length;n++){const r=Qs(s[n]);for(const a in r)e[a]=r[a]}return e}function Zv(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function Tg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const Qv={clone:Qs,merge:En};var Jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tr extends io{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jv,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const d=this.uniforms[a].value;d&&d.isTexture?n.uniforms[a]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[a]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[a]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[a]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[a]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[a]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[a]={type:"m4",value:d.toArray()}:n.uniforms[a]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Ag extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Vi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yr=new $,_m=new _t,vm=new _t;class Jn extends Ag{constructor(e=50,n=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,n){return this.getViewBounds(e,_m,vm),n.subVectors(vm,_m)}setViewOffset(e,n,r,a,l,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(js*.5*this.fov)/this.zoom,r=2*n,a=this.aspect*r,l=-.5*a;const d=this.view;if(this.view!==null&&this.view.enabled){const h=d.fullWidth,m=d.fullHeight;l+=d.offsetX*a/h,n-=d.offsetY*r/m,a*=d.width/h,r*=d.height/m}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Os=-90,zs=1;class tx extends on{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Jn(Os,zs,e,n);a.layers=this.layers,this.add(a);const l=new Jn(Os,zs,e,n);l.layers=this.layers,this.add(l);const d=new Jn(Os,zs,e,n);d.layers=this.layers,this.add(d);const u=new Jn(Os,zs,e,n);u.layers=this.layers,this.add(u);const h=new Jn(Os,zs,e,n);h.layers=this.layers,this.add(h);const m=new Jn(Os,zs,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,a,l,d,u,h]=n;for(const m of n)this.remove(m);if(e===Vi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===zl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,d,u,h,m,_]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(n,l),e.setRenderTarget(r,1,a),e.render(n,d),e.setRenderTarget(r,2,a),e.render(n,u),e.setRenderTarget(r,3,a),e.render(n,h),e.setRenderTarget(r,4,a),e.render(n,m),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(n,_),e.setRenderTarget(v,x,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Cg extends Cn{constructor(e,n,r,a,l,d,u,h,m,_){e=e!==void 0?e:[],n=n!==void 0?n:qs,super(e,n,r,a,l,d,u,h,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nx extends ns{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Cg(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Mi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new pi(5,5,5),l=new Tr({name:"CubemapFromEquirect",uniforms:Qs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Tn,blending:Mr});l.uniforms.tEquirect.value=n;const d=new Tt(a,l),u=n.minFilter;return n.minFilter===Jr&&(n.minFilter=Mi),new tx(1,10,this).update(e,d),n.minFilter=u,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,r,a){const l=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,r,a);e.setRenderTarget(l)}}const ed=new $,ix=new $,rx=new at;class Yr{constructor(e=new $(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,a){return this.normal.set(e,n,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const a=ed.subVectors(r,n).cross(ix.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(ed),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:n.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||rx.getNormalMatrix(e),a=this.coplanarPoint(ed).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new ql,Ml=new $;class uf{constructor(e=new Yr,n=new Yr,r=new Yr,a=new Yr,l=new Yr,d=new Yr){this.planes=[e,n,r,a,l,d]}set(e,n,r,a,l,d){const u=this.planes;return u[0].copy(e),u[1].copy(n),u[2].copy(r),u[3].copy(a),u[4].copy(l),u[5].copy(d),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Vi){const r=this.planes,a=e.elements,l=a[0],d=a[1],u=a[2],h=a[3],m=a[4],_=a[5],v=a[6],x=a[7],S=a[8],E=a[9],w=a[10],y=a[11],g=a[12],P=a[13],L=a[14],C=a[15];if(r[0].setComponents(h-l,x-m,y-S,C-g).normalize(),r[1].setComponents(h+l,x+m,y+S,C+g).normalize(),r[2].setComponents(h+d,x+_,y+E,C+P).normalize(),r[3].setComponents(h-d,x-_,y-E,C-P).normalize(),r[4].setComponents(h-u,x-v,y-w,C-L).normalize(),n===Vi)r[5].setComponents(h+u,x+v,y+w,C+L).normalize();else if(n===zl)r[5].setComponents(u,v,w,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const n=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(n[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const a=n[r];if(Ml.x=a.normal.x>0?e.max.x:e.min.x,Ml.y=a.normal.y>0?e.max.y:e.min.y,Ml.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rg(){let s=null,e=!1,n=null,r=null;function a(l,d){n(l,d),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){n=l},setContext:function(l){s=l}}}function sx(s){const e=new WeakMap;function n(u,h){const m=u.array,_=u.usage,v=m.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,m,_),u.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(m instanceof Uint16Array)u.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:u.version,size:v}}function r(u,h,m){const _=h.array,v=h.updateRanges;if(s.bindBuffer(m,u),v.length===0)s.bufferSubData(m,0,_);else{v.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<v.length;S++){const E=v[x],w=v[S];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++x,v[x]=w)}v.length=x+1;for(let S=0,E=v.length;S<E;S++){const w=v[S];s.bufferSubData(m,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(s.deleteBuffer(h.buffer),e.delete(u))}function d(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const _=e.get(u);(!_||_.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const m=e.get(u);if(m===void 0)e.set(u,n(u,h));else if(m.version<u.version){if(m.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,u,h),m.version=u.version}}return{get:a,remove:l,update:d}}class Zo extends Gn{constructor(e=1,n=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:a};const l=e/2,d=n/2,u=Math.floor(r),h=Math.floor(a),m=u+1,_=h+1,v=e/u,x=n/h,S=[],E=[],w=[],y=[];for(let g=0;g<_;g++){const P=g*x-d;for(let L=0;L<m;L++){const C=L*v-l;E.push(C,-P,0),w.push(0,0,1),y.push(L/u),y.push(1-g/h)}}for(let g=0;g<h;g++)for(let P=0;P<u;P++){const L=P+m*g,C=P+m*(g+1),V=P+1+m*(g+1),k=P+1+m*g;S.push(L,C,k),S.push(C,V,k)}this.setIndex(S),this.setAttribute("position",new Ht(E,3)),this.setAttribute("normal",new Ht(w,3)),this.setAttribute("uv",new Ht(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.width,e.height,e.widthSegments,e.heightSegments)}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lx=`vec3 transformedNormal = objectNormal;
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
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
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
#endif`,ry=`struct PhysicalMaterial {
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
}`,sy=`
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ly=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,my=`#if defined( USE_POINTS_UV )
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
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,By=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,eS=`#ifdef USE_TRANSMISSION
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
#endif`,tS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oS=`uniform sampler2D t2D;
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
}`,aS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dS=`#include <common>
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
}`,fS=`#if DEPTH_PACKING == 3200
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
}`,hS=`#define DISTANCE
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
}`,pS=`#define DISTANCE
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
}`,mS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_S=`uniform float scale;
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
}`,vS=`uniform vec3 diffuse;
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
}`,xS=`#include <common>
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
}`,yS=`uniform vec3 diffuse;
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
}`,SS=`#define LAMBERT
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
}`,MS=`#define LAMBERT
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
}`,ES=`#define MATCAP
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
}`,wS=`#define MATCAP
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
}`,TS=`#define NORMAL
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
}`,AS=`#define NORMAL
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
}`,CS=`#define PHONG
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
}`,RS=`#define PHONG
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
}`,bS=`#define STANDARD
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
}`,PS=`#define STANDARD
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
}`,LS=`#define TOON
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
}`,DS=`#define TOON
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
}`,NS=`uniform float size;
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
}`,IS=`uniform vec3 diffuse;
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
}`,US=`#include <common>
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
}`,kS=`uniform vec3 color;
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
}`,FS=`uniform float rotation;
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
}`,OS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:ox,alphahash_pars_fragment:ax,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:ux,alphatest_pars_fragment:dx,aomap_fragment:fx,aomap_pars_fragment:hx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:_x,bsdfs:vx,iridescence_fragment:xx,bumpmap_pars_fragment:yx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:wx,color_fragment:Tx,color_pars_fragment:Ax,color_pars_vertex:Cx,color_vertex:Rx,common:bx,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Nx,emissivemap_fragment:Ix,emissivemap_pars_fragment:Ux,colorspace_fragment:kx,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:zx,envmap_pars_fragment:Bx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Qx,envmap_vertex:Vx,fog_vertex:Gx,fog_pars_vertex:Wx,fog_fragment:jx,fog_pars_fragment:Xx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:qx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Kx,lights_pars_begin:Zx,lights_toon_fragment:Jx,lights_toon_pars_fragment:ey,lights_phong_fragment:ty,lights_phong_pars_fragment:ny,lights_physical_fragment:iy,lights_physical_pars_fragment:ry,lights_fragment_begin:sy,lights_fragment_maps:oy,lights_fragment_end:ay,logdepthbuf_fragment:ly,logdepthbuf_pars_fragment:cy,logdepthbuf_pars_vertex:uy,logdepthbuf_vertex:dy,map_fragment:fy,map_pars_fragment:hy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:_y,morphinstance_vertex:vy,morphcolor_vertex:xy,morphnormal_vertex:yy,morphtarget_pars_vertex:Sy,morphtarget_vertex:My,normal_fragment_begin:Ey,normal_fragment_maps:wy,normal_pars_fragment:Ty,normal_pars_vertex:Ay,normal_vertex:Cy,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Ly,iridescence_pars_fragment:Dy,opaque_fragment:Ny,packing:Iy,premultiplied_alpha_fragment:Uy,project_vertex:ky,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:zy,roughnessmap_pars_fragment:By,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:Vy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Wy,skinbase_vertex:jy,skinning_pars_vertex:Xy,skinning_vertex:Yy,skinnormal_vertex:qy,specularmap_fragment:$y,specularmap_pars_fragment:Ky,tonemapping_fragment:Zy,tonemapping_pars_fragment:Qy,transmission_fragment:Jy,transmission_pars_fragment:eS,uv_pars_fragment:tS,uv_pars_vertex:nS,uv_vertex:iS,worldpos_vertex:rS,background_vert:sS,background_frag:oS,backgroundCube_vert:aS,backgroundCube_frag:lS,cube_vert:cS,cube_frag:uS,depth_vert:dS,depth_frag:fS,distanceRGBA_vert:hS,distanceRGBA_frag:pS,equirect_vert:mS,equirect_frag:gS,linedashed_vert:_S,linedashed_frag:vS,meshbasic_vert:xS,meshbasic_frag:yS,meshlambert_vert:SS,meshlambert_frag:MS,meshmatcap_vert:ES,meshmatcap_frag:wS,meshnormal_vert:TS,meshnormal_frag:AS,meshphong_vert:CS,meshphong_frag:RS,meshphysical_vert:bS,meshphysical_frag:PS,meshtoon_vert:LS,meshtoon_frag:DS,points_vert:NS,points_frag:IS,shadow_vert:US,shadow_frag:kS,sprite_vert:FS,sprite_frag:OS},Pe={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Si={basic:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ot(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:En([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:En([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ot(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:En([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:En([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:En([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:En([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:En([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:En([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:En([Pe.common,Pe.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:En([Pe.lights,Pe.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Si.physical={uniforms:En([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const El={r:0,b:0,g:0},Wr=new ji,zS=new Ot;function BS(s,e,n,r,a,l,d){const u=new ot(0);let h=l===!0?0:1,m,_,v=null,x=0,S=null;function E(P){let L=P.isScene===!0?P.background:null;return L&&L.isTexture&&(L=(P.backgroundBlurriness>0?n:e).get(L)),L}function w(P){let L=!1;const C=E(P);C===null?g(u,h):C&&C.isColor&&(g(C,1),L=!0);const V=s.xr.getEnvironmentBlendMode();V==="additive"?r.buffers.color.setClear(0,0,0,1,d):V==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(P,L){const C=E(L);C&&(C.isCubeTexture||C.mapping===Xl)?(_===void 0&&(_=new Tt(new pi(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:Qs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(V,k,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(_)),Wr.copy(L.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),_.material.uniforms.envMap.value=C,_.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(zS.makeRotationFromEuler(Wr)),_.material.toneMapped=Mt.getTransfer(C.colorSpace)!==Lt,(v!==C||x!==C.version||S!==s.toneMapping)&&(_.material.needsUpdate=!0,v=C,x=C.version,S=s.toneMapping),_.layers.enableAll(),P.unshift(_,_.geometry,_.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new Tt(new Zo(2,2),new Tr({name:"BackgroundMaterial",uniforms:Qs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Mt.getTransfer(C.colorSpace)!==Lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||x!==C.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,v=C,x=C.version,S=s.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function g(P,L){P.getRGB(El,Tg(s)),r.buffers.color.setClear(El.r,El.g,El.b,L,d)}return{getClearColor:function(){return u},setClearColor:function(P,L=1){u.set(P),h=L,g(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(P){h=P,g(u,h)},render:w,addToRenderList:y}}function HS(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=x(null);let l=a,d=!1;function u(A,z,te,Q,le){let de=!1;const se=v(Q,te,z);l!==se&&(l=se,m(l.object)),de=S(A,Q,te,le),de&&E(A,Q,te,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(de||d)&&(d=!1,C(A,z,te,Q),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function h(){return s.createVertexArray()}function m(A){return s.bindVertexArray(A)}function _(A){return s.deleteVertexArray(A)}function v(A,z,te){const Q=te.wireframe===!0;let le=r[A.id];le===void 0&&(le={},r[A.id]=le);let de=le[z.id];de===void 0&&(de={},le[z.id]=de);let se=de[Q];return se===void 0&&(se=x(h()),de[Q]=se),se}function x(A){const z=[],te=[],Q=[];for(let le=0;le<n;le++)z[le]=0,te[le]=0,Q[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:te,attributeDivisors:Q,object:A,attributes:{},index:null}}function S(A,z,te,Q){const le=l.attributes,de=z.attributes;let se=0;const ce=te.getAttributes();for(const G in ce)if(ce[G].location>=0){const ae=le[G];let F=de[G];if(F===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(F=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(F=A.instanceColor)),ae===void 0||ae.attribute!==F||F&&ae.data!==F.data)return!0;se++}return l.attributesNum!==se||l.index!==Q}function E(A,z,te,Q){const le={},de=z.attributes;let se=0;const ce=te.getAttributes();for(const G in ce)if(ce[G].location>=0){let ae=de[G];ae===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor));const F={};F.attribute=ae,ae&&ae.data&&(F.data=ae.data),le[G]=F,se++}l.attributes=le,l.attributesNum=se,l.index=Q}function w(){const A=l.newAttributes;for(let z=0,te=A.length;z<te;z++)A[z]=0}function y(A){g(A,0)}function g(A,z){const te=l.newAttributes,Q=l.enabledAttributes,le=l.attributeDivisors;te[A]=1,Q[A]===0&&(s.enableVertexAttribArray(A),Q[A]=1),le[A]!==z&&(s.vertexAttribDivisor(A,z),le[A]=z)}function P(){const A=l.newAttributes,z=l.enabledAttributes;for(let te=0,Q=z.length;te<Q;te++)z[te]!==A[te]&&(s.disableVertexAttribArray(te),z[te]=0)}function L(A,z,te,Q,le,de,se){se===!0?s.vertexAttribIPointer(A,z,te,le,de):s.vertexAttribPointer(A,z,te,Q,le,de)}function C(A,z,te,Q){w();const le=Q.attributes,de=te.getAttributes(),se=z.defaultAttributeValues;for(const ce in de){const G=de[ce];if(G.location>=0){let ue=le[ce];if(ue===void 0&&(ce==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),ce==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),ue!==void 0){const ae=ue.normalized,F=ue.itemSize,B=e.get(ue);if(B===void 0)continue;const ge=B.buffer,Z=B.type,fe=B.bytesPerElement,Me=Z===s.INT||Z===s.UNSIGNED_INT||ue.gpuType===ef;if(ue.isInterleavedBufferAttribute){const ve=ue.data,Ce=ve.stride,Ne=ue.offset;if(ve.isInstancedInterleavedBuffer){for(let qe=0;qe<G.locationSize;qe++)g(G.location+qe,ve.meshPerAttribute);A.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let qe=0;qe<G.locationSize;qe++)y(G.location+qe);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let qe=0;qe<G.locationSize;qe++)L(G.location+qe,F/G.locationSize,Z,ae,Ce*fe,(Ne+F/G.locationSize*qe)*fe,Me)}else{if(ue.isInstancedBufferAttribute){for(let ve=0;ve<G.locationSize;ve++)g(G.location+ve,ue.meshPerAttribute);A.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ve=0;ve<G.locationSize;ve++)y(G.location+ve);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let ve=0;ve<G.locationSize;ve++)L(G.location+ve,F/G.locationSize,Z,ae,F*fe,F/G.locationSize*ve*fe,Me)}}else if(se!==void 0){const ae=se[ce];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(G.location,ae);break;case 3:s.vertexAttrib3fv(G.location,ae);break;case 4:s.vertexAttrib4fv(G.location,ae);break;default:s.vertexAttrib1fv(G.location,ae)}}}}P()}function V(){O();for(const A in r){const z=r[A];for(const te in z){const Q=z[te];for(const le in Q)_(Q[le].object),delete Q[le];delete z[te]}delete r[A]}}function k(A){if(r[A.id]===void 0)return;const z=r[A.id];for(const te in z){const Q=z[te];for(const le in Q)_(Q[le].object),delete Q[le];delete z[te]}delete r[A.id]}function U(A){for(const z in r){const te=r[z];if(te[A.id]===void 0)continue;const Q=te[A.id];for(const le in Q)_(Q[le].object),delete Q[le];delete te[A.id]}}function O(){b(),d=!0,l!==a&&(l=a,m(l.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:O,resetDefaultState:b,dispose:V,releaseStatesOfGeometry:k,releaseStatesOfProgram:U,initAttributes:w,enableAttribute:y,disableUnusedAttributes:P}}function VS(s,e,n){let r;function a(m){r=m}function l(m,_){s.drawArrays(r,m,_),n.update(_,r,1)}function d(m,_,v){v!==0&&(s.drawArraysInstanced(r,m,_,v),n.update(_,r,v))}function u(m,_,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,v);let S=0;for(let E=0;E<v;E++)S+=_[E];n.update(S,r,1)}function h(m,_,v,x){if(v===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)d(m[E],_[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,_,0,x,0,v);let E=0;for(let w=0;w<v;w++)E+=_[w]*x[w];n.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function GS(s,e,n,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function d(U){return!(U!==ni&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(U){const O=U===$o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Wi&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Hi&&!O)}function h(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const _=h(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const v=n.logarithmicDepthBuffer===!0,x=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,k=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:d,textureTypeReadable:u,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:P,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:V,maxSamples:k}}function WS(s){const e=this;let n=null,r=0,a=!1,l=!1;const d=new Yr,u=new at,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const S=v.length!==0||x||r!==0||a;return a=x,r=v.length,S},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,x){n=_(v,x,0)},this.setState=function(v,x,S){const E=v.clippingPlanes,w=v.clipIntersection,y=v.clipShadows,g=s.get(v);if(!a||E===null||E.length===0||l&&!y)l?_(null):m();else{const P=l?0:r,L=P*4;let C=g.clippingState||null;h.value=C,C=_(E,x,L,S);for(let V=0;V!==L;++V)C[V]=n[V];g.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function m(){h.value!==n&&(h.value=n,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(v,x,S,E){const w=v!==null?v.length:0;let y=null;if(w!==0){if(y=h.value,E!==!0||y===null){const g=S+w*4,P=x.matrixWorldInverse;u.getNormalMatrix(P),(y===null||y.length<g)&&(y=new Float32Array(g));for(let L=0,C=S;L!==w;++L,C+=4)d.copy(v[L]).applyMatrix4(P,u),d.normal.toArray(y,C),y[C+3]=d.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}function jS(s){let e=new WeakMap;function n(d,u){return u===yd?d.mapping=qs:u===Sd&&(d.mapping=$s),d}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===yd||u===Sd)if(e.has(d)){const h=e.get(d).texture;return n(h,d.mapping)}else{const h=d.image;if(h&&h.height>0){const m=new nx(h.height);return m.fromEquirectangularTexture(s,d),e.set(d,m),d.addEventListener("dispose",a),n(m.texture,d.mapping)}else return null}}return d}function a(d){const u=d.target;u.removeEventListener("dispose",a);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class bg extends Ag{constructor(e=-1,n=1,r=1,a=-1,l=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=a,this.near=l,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,a,l,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,d=r+e,u=a+n,h=a-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,d=l+m*this.view.width,u-=_*this.view.offsetY,h=u-_*this.view.height}this.projectionMatrix.makeOrthographic(l,d,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Vs=4,xm=[.125,.215,.35,.446,.526,.582],Zr=20,td=new bg,ym=new ot;let nd=null,id=0,rd=0,sd=!1;const qr=(1+Math.sqrt(5))/2,Bs=1/qr,Sm=[new $(-qr,Bs,0),new $(qr,Bs,0),new $(-Bs,0,qr),new $(Bs,0,qr),new $(0,qr,-Bs),new $(0,qr,Bs),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)];class Mm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,a=100){nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nd,id,rd),this._renderer.xr.enabled=sd,e.scissorTest=!1,wl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===qs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:$o,format:ni,colorSpace:Js,depthBuffer:!1},a=Em(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(e,n,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=XS(l)),this._blurMaterial=YS(l,e,n)}return a}_compileMaterial(e){const n=new Tt(this._lodPlanes[0],e);this._renderer.compile(n,td)}_sceneToCubeUV(e,n,r,a){const u=new Jn(90,1,n,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,v=_.autoClear,x=_.toneMapping;_.getClearColor(ym),_.toneMapping=Er,_.autoClear=!1;const S=new Kr({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),E=new Tt(new pi,S);let w=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,w=!0):(S.color.copy(ym),w=!0);for(let g=0;g<6;g++){const P=g%3;P===0?(u.up.set(0,h[g],0),u.lookAt(m[g],0,0)):P===1?(u.up.set(0,0,h[g]),u.lookAt(0,m[g],0)):(u.up.set(0,h[g],0),u.lookAt(0,0,m[g]));const L=this._cubeSize;wl(a,P*L,g>2?L:0,L,L),_.setRenderTarget(a),w&&_.render(E,u),_.render(e,u)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=x,_.autoClear=v,e.background=y}_textureToCubeUV(e,n){const r=this._renderer,a=e.mapping===qs||e.mapping===$s;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wm());const l=a?this._cubemapMaterial:this._equirectMaterial,d=new Tt(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const h=this._cubeSize;wl(n,0,0,3*h,2*h),r.setRenderTarget(n),r.render(d,td)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const d=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=Sm[(a-l-1)%Sm.length];this._blur(e,l-1,l,d,u)}n.autoClear=r}_blur(e,n,r,a,l){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,r,a,"latitudinal",l),this._halfBlur(d,e,r,r,a,"longitudinal",l)}_halfBlur(e,n,r,a,l,d,u){const h=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,v=new Tt(this._lodPlanes[a],m),x=m.uniforms,S=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*Zr-1),w=l/E,y=isFinite(l)?1+Math.floor(_*w):Zr;y>Zr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Zr}`);const g=[];let P=0;for(let U=0;U<Zr;++U){const O=U/w,b=Math.exp(-O*O/2);g.push(b),U===0?P+=b:U<y&&(P+=2*b)}for(let U=0;U<g.length;U++)g[U]=g[U]/P;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=d==="latitudinal",u&&(x.poleAxis.value=u);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-r;const C=this._sizeLods[a],V=3*C*(a>L-Vs?a-L+Vs:0),k=4*(this._cubeSize-C);wl(n,V,k,3*C,2*C),h.setRenderTarget(n),h.render(v,td)}}function XS(s){const e=[],n=[],r=[];let a=s;const l=s-Vs+1+xm.length;for(let d=0;d<l;d++){const u=Math.pow(2,a);n.push(u);let h=1/u;d>s-Vs?h=xm[d-s+Vs-1]:d===0&&(h=0),r.push(h);const m=1/(u-2),_=-m,v=1+m,x=[_,_,v,_,v,v,_,_,v,v,_,v],S=6,E=6,w=3,y=2,g=1,P=new Float32Array(w*E*S),L=new Float32Array(y*E*S),C=new Float32Array(g*E*S);for(let k=0;k<S;k++){const U=k%3*2/3-1,O=k>2?0:-1,b=[U,O,0,U+2/3,O,0,U+2/3,O+1,0,U,O,0,U+2/3,O+1,0,U,O+1,0];P.set(b,w*E*k),L.set(x,y*E*k);const A=[k,k,k,k,k,k];C.set(A,g*E*k)}const V=new Gn;V.setAttribute("position",new Ei(P,w)),V.setAttribute("uv",new Ei(L,y)),V.setAttribute("faceIndex",new Ei(C,g)),e.push(V),a>Vs&&a--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Em(s,e,n){const r=new ns(s,e,n);return r.texture.mapping=Xl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function wl(s,e,n,r,a){s.viewport.set(e,n,r,a),s.scissor.set(e,n,r,a)}function YS(s,e,n){const r=new Float32Array(Zr),a=new $(0,1,0);return new Tr({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:df(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function wm(){return new Tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:df(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Tm(){return new Tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function df(){return`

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
	`}function qS(s){let e=new WeakMap,n=null;function r(u){if(u&&u.isTexture){const h=u.mapping,m=h===yd||h===Sd,_=h===qs||h===$s;if(m||_){let v=e.get(u);const x=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Mm(s)),v=m?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{const S=u.image;return m&&S&&S.height>0||_&&S&&a(S)?(n===null&&(n=new Mm(s)),v=m?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",l),v.texture):null}}}return u}function a(u){let h=0;const m=6;for(let _=0;_<m;_++)u[_]!==void 0&&h++;return h===m}function l(u){const h=u.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function $S(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const a=n(r);return a===null&&Go("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function KS(s,e,n,r){const a={},l=new WeakMap;function d(v){const x=v.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);for(const E in x.morphAttributes){const w=x.morphAttributes[E];for(let y=0,g=w.length;y<g;y++)e.remove(w[y])}x.removeEventListener("dispose",d),delete a[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function u(v,x){return a[x.id]===!0||(x.addEventListener("dispose",d),a[x.id]=!0,n.memory.geometries++),x}function h(v){const x=v.attributes;for(const E in x)e.update(x[E],s.ARRAY_BUFFER);const S=v.morphAttributes;for(const E in S){const w=S[E];for(let y=0,g=w.length;y<g;y++)e.update(w[y],s.ARRAY_BUFFER)}}function m(v){const x=[],S=v.index,E=v.attributes.position;let w=0;if(S!==null){const P=S.array;w=S.version;for(let L=0,C=P.length;L<C;L+=3){const V=P[L+0],k=P[L+1],U=P[L+2];x.push(V,k,k,U,U,V)}}else if(E!==void 0){const P=E.array;w=E.version;for(let L=0,C=P.length/3-1;L<C;L+=3){const V=L+0,k=L+1,U=L+2;x.push(V,k,k,U,U,V)}}else return;const y=new(xg(x)?wg:Eg)(x,1);y.version=w;const g=l.get(v);g&&e.remove(g),l.set(v,y)}function _(v){const x=l.get(v);if(x){const S=v.index;S!==null&&x.version<S.version&&m(v)}else m(v);return l.get(v)}return{get:u,update:h,getWireframeAttribute:_}}function ZS(s,e,n){let r;function a(x){r=x}let l,d;function u(x){l=x.type,d=x.bytesPerElement}function h(x,S){s.drawElements(r,S,l,x*d),n.update(S,r,1)}function m(x,S,E){E!==0&&(s.drawElementsInstanced(r,S,l,x*d,E),n.update(S,r,E))}function _(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,E);let y=0;for(let g=0;g<E;g++)y+=S[g];n.update(y,r,1)}function v(x,S,E,w){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)m(x[g]/d,S[g],w[g]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,w,0,E);let g=0;for(let P=0;P<E;P++)g+=S[P]*w[P];n.update(g,r,1)}}this.setMode=a,this.setIndex=u,this.render=h,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=v}function QS(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,d,u){switch(n.calls++,d){case s.TRIANGLES:n.triangles+=u*(l/3);break;case s.LINES:n.lines+=u*(l/2);break;case s.LINE_STRIP:n.lines+=u*(l-1);break;case s.LINE_LOOP:n.lines+=u*l;break;case s.POINTS:n.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:r}}function JS(s,e,n){const r=new WeakMap,a=new Gt;function l(d,u,h){const m=d.morphTargetInfluences,_=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=_!==void 0?_.length:0;let x=r.get(u);if(x===void 0||x.count!==v){let A=function(){O.dispose(),r.delete(u),u.removeEventListener("dispose",A)};var S=A;x!==void 0&&x.texture.dispose();const E=u.morphAttributes.position!==void 0,w=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,g=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],L=u.morphAttributes.color||[];let C=0;E===!0&&(C=1),w===!0&&(C=2),y===!0&&(C=3);let V=u.attributes.position.count*C,k=1;V>e.maxTextureSize&&(k=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const U=new Float32Array(V*k*4*v),O=new Sg(U,V,k,v);O.type=Hi,O.needsUpdate=!0;const b=C*4;for(let z=0;z<v;z++){const te=g[z],Q=P[z],le=L[z],de=V*k*4*z;for(let se=0;se<te.count;se++){const ce=se*b;E===!0&&(a.fromBufferAttribute(te,se),U[de+ce+0]=a.x,U[de+ce+1]=a.y,U[de+ce+2]=a.z,U[de+ce+3]=0),w===!0&&(a.fromBufferAttribute(Q,se),U[de+ce+4]=a.x,U[de+ce+5]=a.y,U[de+ce+6]=a.z,U[de+ce+7]=0),y===!0&&(a.fromBufferAttribute(le,se),U[de+ce+8]=a.x,U[de+ce+9]=a.y,U[de+ce+10]=a.z,U[de+ce+11]=le.itemSize===4?a.w:1)}}x={count:v,texture:O,size:new _t(V,k)},r.set(u,x),u.addEventListener("dispose",A)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",d.morphTexture,n);else{let E=0;for(let y=0;y<m.length;y++)E+=m[y];const w=u.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",w),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",x.texture,n),h.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function eM(s,e,n,r){let a=new WeakMap;function l(h){const m=r.render.frame,_=h.geometry,v=e.get(h,_);if(a.get(v)!==m&&(e.update(v),a.set(v,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),a.get(h)!==m&&(n.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){const x=h.skeleton;a.get(x)!==m&&(x.update(),a.set(x,m))}return v}function d(){a=new WeakMap}function u(h){const m=h.target;m.removeEventListener("dispose",u),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:l,dispose:d}}class Pg extends Cn{constructor(e,n,r,a,l,d,u,h,m,_=Ws){if(_!==Ws&&_!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===Ws&&(r=ts),r===void 0&&_===Zs&&(r=Ks),super(null,a,l,d,u,h,_,r,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=u!==void 0?u:An,this.minFilter=h!==void 0?h:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Lg=new Cn,Am=new Pg(1,1),Dg=new Sg,Ng=new Bv,Ig=new Cg,Cm=[],Rm=[],bm=new Float32Array(16),Pm=new Float32Array(9),Lm=new Float32Array(4);function ro(s,e,n){const r=s[0];if(r<=0||r>0)return s;const a=e*n;let l=Cm[a];if(l===void 0&&(l=new Float32Array(a),Cm[a]=l),e!==0){r.toArray(l,0);for(let d=1,u=0;d!==e;++d)u+=n,s[d].toArray(l,u)}return l}function Qt(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function Jt(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function $l(s,e){let n=Rm[e];n===void 0&&(n=new Int32Array(e),Rm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function tM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function nM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;s.uniform2fv(this.addr,e),Jt(n,e)}}function iM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;s.uniform3fv(this.addr,e),Jt(n,e)}}function rM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;s.uniform4fv(this.addr,e),Jt(n,e)}}function sM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Qt(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,r))return;Lm.set(r),s.uniformMatrix2fv(this.addr,!1,Lm),Jt(n,r)}}function oM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Qt(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,r))return;Pm.set(r),s.uniformMatrix3fv(this.addr,!1,Pm),Jt(n,r)}}function aM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Qt(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,r))return;bm.set(r),s.uniformMatrix4fv(this.addr,!1,bm),Jt(n,r)}}function lM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function cM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;s.uniform2iv(this.addr,e),Jt(n,e)}}function uM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;s.uniform3iv(this.addr,e),Jt(n,e)}}function dM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;s.uniform4iv(this.addr,e),Jt(n,e)}}function fM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function hM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;s.uniform2uiv(this.addr,e),Jt(n,e)}}function pM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;s.uniform3uiv(this.addr,e),Jt(n,e)}}function mM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;s.uniform4uiv(this.addr,e),Jt(n,e)}}function gM(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Am.compareFunction=vg,l=Am):l=Lg,n.setTexture2D(e||l,a)}function _M(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTexture3D(e||Ng,a)}function vM(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTextureCube(e||Ig,a)}function xM(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTexture2DArray(e||Dg,a)}function yM(s){switch(s){case 5126:return tM;case 35664:return nM;case 35665:return iM;case 35666:return rM;case 35674:return sM;case 35675:return oM;case 35676:return aM;case 5124:case 35670:return lM;case 35667:case 35671:return cM;case 35668:case 35672:return uM;case 35669:case 35673:return dM;case 5125:return fM;case 36294:return hM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return xM}}function SM(s,e){s.uniform1fv(this.addr,e)}function MM(s,e){const n=ro(e,this.size,2);s.uniform2fv(this.addr,n)}function EM(s,e){const n=ro(e,this.size,3);s.uniform3fv(this.addr,n)}function wM(s,e){const n=ro(e,this.size,4);s.uniform4fv(this.addr,n)}function TM(s,e){const n=ro(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function AM(s,e){const n=ro(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function CM(s,e){const n=ro(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function RM(s,e){s.uniform1iv(this.addr,e)}function bM(s,e){s.uniform2iv(this.addr,e)}function PM(s,e){s.uniform3iv(this.addr,e)}function LM(s,e){s.uniform4iv(this.addr,e)}function DM(s,e){s.uniform1uiv(this.addr,e)}function NM(s,e){s.uniform2uiv(this.addr,e)}function IM(s,e){s.uniform3uiv(this.addr,e)}function UM(s,e){s.uniform4uiv(this.addr,e)}function kM(s,e,n){const r=this.cache,a=e.length,l=$l(n,a);Qt(r,l)||(s.uniform1iv(this.addr,l),Jt(r,l));for(let d=0;d!==a;++d)n.setTexture2D(e[d]||Lg,l[d])}function FM(s,e,n){const r=this.cache,a=e.length,l=$l(n,a);Qt(r,l)||(s.uniform1iv(this.addr,l),Jt(r,l));for(let d=0;d!==a;++d)n.setTexture3D(e[d]||Ng,l[d])}function OM(s,e,n){const r=this.cache,a=e.length,l=$l(n,a);Qt(r,l)||(s.uniform1iv(this.addr,l),Jt(r,l));for(let d=0;d!==a;++d)n.setTextureCube(e[d]||Ig,l[d])}function zM(s,e,n){const r=this.cache,a=e.length,l=$l(n,a);Qt(r,l)||(s.uniform1iv(this.addr,l),Jt(r,l));for(let d=0;d!==a;++d)n.setTexture2DArray(e[d]||Dg,l[d])}function BM(s){switch(s){case 5126:return SM;case 35664:return MM;case 35665:return EM;case 35666:return wM;case 35674:return TM;case 35675:return AM;case 35676:return CM;case 5124:case 35670:return RM;case 35667:case 35671:return bM;case 35668:case 35672:return PM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return IM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return zM}}class HM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=yM(n.type)}}class VM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=BM(n.type)}}class GM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const a=this.seq;for(let l=0,d=a.length;l!==d;++l){const u=a[l];u.setValue(e,n[u.id],r)}}}const od=/(\w+)(\])?(\[|\.)?/g;function Dm(s,e){s.seq.push(e),s.map[e.id]=e}function WM(s,e,n){const r=s.name,a=r.length;for(od.lastIndex=0;;){const l=od.exec(r),d=od.lastIndex;let u=l[1];const h=l[2]==="]",m=l[3];if(h&&(u=u|0),m===void 0||m==="["&&d+2===a){Dm(n,m===void 0?new HM(u,s,e):new VM(u,s,e));break}else{let v=n.map[u];v===void 0&&(v=new GM(u),Dm(n,v)),n=v}}}class Ol{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(n,a),d=e.getUniformLocation(n,l.name);WM(l,d,this)}}setValue(e,n,r,a){const l=this.map[n];l!==void 0&&l.setValue(e,r,a)}setOptional(e,n,r){const a=n[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,n,r,a){for(let l=0,d=n.length;l!==d;++l){const u=n[l],h=r[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,a)}}static seqWithValue(e,n){const r=[];for(let a=0,l=e.length;a!==l;++a){const d=e[a];d.id in n&&r.push(d)}return r}}function Nm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const jM=37297;let XM=0;function YM(s,e){const n=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,n.length);for(let d=a;d<l;d++){const u=d+1;r.push(`${u===e?">":" "} ${u}: ${n[d]}`)}return r.join(`
`)}const Im=new at;function qM(s){Mt._getMatrix(Im,Mt.workingColorSpace,s);const e=`mat3( ${Im.elements.map(n=>n.toFixed(4))} )`;switch(Mt.getTransfer(s)){case Yl:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Um(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const d=parseInt(l[1]);return n.toUpperCase()+`

`+a+`

`+YM(s.getShaderSource(e),d)}else return a}function $M(s,e){const n=qM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function KM(s,e){let n;switch(e){case Q_:n="Linear";break;case J_:n="Reinhard";break;case ev:n="Cineon";break;case tv:n="ACESFilmic";break;case iv:n="AgX";break;case rv:n="Neutral";break;case nv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Tl=new $;function ZM(){Mt.getLuminanceCoefficients(Tl);const s=Tl.x.toFixed(4),e=Tl.y.toFixed(4),n=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function JM(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function e1(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),d=l.name;let u=1;l.type===s.FLOAT_MAT2&&(u=2),l.type===s.FLOAT_MAT3&&(u=3),l.type===s.FLOAT_MAT4&&(u=4),n[d]={type:l.type,location:s.getAttribLocation(e,d),locationSize:u}}return n}function Wo(s){return s!==""}function km(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kd(s){return s.replace(t1,i1)}const n1=new Map;function i1(s,e){let n=ct[e];if(n===void 0){const r=n1.get(e);if(r!==void 0)n=ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Kd(n)}const r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(s){return s.replace(r1,s1)}function s1(s,e,n,r){let a="";for(let l=parseInt(e);l<parseInt(n);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function zm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function o1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===L_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function a1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qs:case $s:e="ENVMAP_TYPE_CUBE";break;case Xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function c1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sg:e="ENVMAP_BLENDING_MULTIPLY";break;case K_:e="ENVMAP_BLENDING_MIX";break;case Z_:e="ENVMAP_BLENDING_ADD";break}return e}function u1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function d1(s,e,n,r){const a=s.getContext(),l=n.defines;let d=n.vertexShader,u=n.fragmentShader;const h=o1(n),m=a1(n),_=l1(n),v=c1(n),x=u1(n),S=QM(n),E=JM(l),w=a.createProgram();let y,g,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Wo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Wo).join(`
`),g.length>0&&(g+=`
`)):(y=[zm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),g=[zm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+_:"",n.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Er?"#define TONE_MAPPING":"",n.toneMapping!==Er?ct.tonemapping_pars_fragment:"",n.toneMapping!==Er?KM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,$M("linearToOutputTexel",n.outputColorSpace),ZM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wo).join(`
`)),d=Kd(d),d=km(d,n),d=Fm(d,n),u=Kd(u),u=km(u,n),u=Fm(u,n),d=Om(d),u=Om(u),n.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===Zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const L=P+y+d,C=P+g+u,V=Nm(a,a.VERTEX_SHADER,L),k=Nm(a,a.FRAGMENT_SHADER,C);a.attachShader(w,V),a.attachShader(w,k),n.index0AttributeName!==void 0?a.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function U(z){if(s.debug.checkShaderErrors){const te=a.getProgramInfoLog(w).trim(),Q=a.getShaderInfoLog(V).trim(),le=a.getShaderInfoLog(k).trim();let de=!0,se=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(de=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,V,k);else{const ce=Um(a,V,"vertex"),G=Um(a,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+te+`
`+ce+`
`+G)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(Q===""||le==="")&&(se=!1);se&&(z.diagnostics={runnable:de,programLog:te,vertexShader:{log:Q,prefix:y},fragmentShader:{log:le,prefix:g}})}a.deleteShader(V),a.deleteShader(k),O=new Ol(a,w),b=e1(a,w)}let O;this.getUniforms=function(){return O===void 0&&U(this),O};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(w,jM)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=V,this.fragmentShader=k,this}let f1=0;class h1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(n),l=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(a)===!1&&(d.add(a),a.usedTimes++),d.has(l)===!1&&(d.add(l),l.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new p1(e),n.set(e,r)),r}}class p1{constructor(e){this.id=f1++,this.code=e,this.usedTimes=0}}function m1(s,e,n,r,a,l,d){const u=new cf,h=new h1,m=new Set,_=[],v=a.logarithmicDepthBuffer,x=a.vertexTextures;let S=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(b){return m.add(b),b===0?"uv":`uv${b}`}function y(b,A,z,te,Q){const le=te.fog,de=Q.geometry,se=b.isMeshStandardMaterial?te.environment:null,ce=(b.isMeshStandardMaterial?n:e).get(b.envMap||se),G=ce&&ce.mapping===Xl?ce.image.height:null,ue=E[b.type];b.precision!==null&&(S=a.getMaxPrecision(b.precision),S!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",S,"instead."));const ae=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,F=ae!==void 0?ae.length:0;let B=0;de.morphAttributes.position!==void 0&&(B=1),de.morphAttributes.normal!==void 0&&(B=2),de.morphAttributes.color!==void 0&&(B=3);let ge,Z,fe,Me;if(ue){const yt=Si[ue];ge=yt.vertexShader,Z=yt.fragmentShader}else ge=b.vertexShader,Z=b.fragmentShader,h.update(b),fe=h.getVertexShaderID(b),Me=h.getFragmentShaderID(b);const ve=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Ne=Q.isInstancedMesh===!0,qe=Q.isBatchedMesh===!0,vt=!!b.map,lt=!!b.matcap,Pt=!!ce,X=!!b.aoMap,en=!!b.lightMap,mt=!!b.bumpMap,ft=!!b.normalMap,$e=!!b.displacementMap,Rt=!!b.emissiveMap,Ye=!!b.metalnessMap,N=!!b.roughnessMap,T=b.anisotropy>0,ee=b.clearcoat>0,me=b.dispersion>0,xe=b.iridescence>0,he=b.sheen>0,Ve=b.transmission>0,Re=T&&!!b.anisotropyMap,Ue=ee&&!!b.clearcoatMap,ut=ee&&!!b.clearcoatNormalMap,Ee=ee&&!!b.clearcoatRoughnessMap,Fe=xe&&!!b.iridescenceMap,Qe=xe&&!!b.iridescenceThicknessMap,Je=he&&!!b.sheenColorMap,Oe=he&&!!b.sheenRoughnessMap,ht=!!b.specularMap,it=!!b.specularColorMap,Ct=!!b.specularIntensityMap,j=Ve&&!!b.transmissionMap,be=Ve&&!!b.thicknessMap,oe=!!b.gradientMap,pe=!!b.alphaMap,De=b.alphaTest>0,Le=!!b.alphaHash,rt=!!b.extensions;let It=Er;b.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(It=s.toneMapping);const qt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:ge,fragmentShader:Z,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:S,batching:qe,batchingColor:qe&&Q._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&Q.instanceColor!==null,instancingMorph:Ne&&Q.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Js,alphaToCoverage:!!b.alphaToCoverage,map:vt,matcap:lt,envMap:Pt,envMapMode:Pt&&ce.mapping,envMapCubeUVHeight:G,aoMap:X,lightMap:en,bumpMap:mt,normalMap:ft,displacementMap:x&&$e,emissiveMap:Rt,normalMapObjectSpace:ft&&b.normalMapType===lv,normalMapTangentSpace:ft&&b.normalMapType===_g,metalnessMap:Ye,roughnessMap:N,anisotropy:T,anisotropyMap:Re,clearcoat:ee,clearcoatMap:Ue,clearcoatNormalMap:ut,clearcoatRoughnessMap:Ee,dispersion:me,iridescence:xe,iridescenceMap:Fe,iridescenceThicknessMap:Qe,sheen:he,sheenColorMap:Je,sheenRoughnessMap:Oe,specularMap:ht,specularColorMap:it,specularIntensityMap:Ct,transmission:Ve,transmissionMap:j,thicknessMap:be,gradientMap:oe,opaque:b.transparent===!1&&b.blending===Gs&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:De,alphaHash:Le,combine:b.combine,mapUv:vt&&w(b.map.channel),aoMapUv:X&&w(b.aoMap.channel),lightMapUv:en&&w(b.lightMap.channel),bumpMapUv:mt&&w(b.bumpMap.channel),normalMapUv:ft&&w(b.normalMap.channel),displacementMapUv:$e&&w(b.displacementMap.channel),emissiveMapUv:Rt&&w(b.emissiveMap.channel),metalnessMapUv:Ye&&w(b.metalnessMap.channel),roughnessMapUv:N&&w(b.roughnessMap.channel),anisotropyMapUv:Re&&w(b.anisotropyMap.channel),clearcoatMapUv:Ue&&w(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&w(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&w(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&w(b.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&w(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&w(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&w(b.sheenRoughnessMap.channel),specularMapUv:ht&&w(b.specularMap.channel),specularColorMapUv:it&&w(b.specularColorMap.channel),specularIntensityMapUv:Ct&&w(b.specularIntensityMap.channel),transmissionMapUv:j&&w(b.transmissionMap.channel),thicknessMapUv:be&&w(b.thicknessMap.channel),alphaMapUv:pe&&w(b.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(ft||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!de.attributes.uv&&(vt||pe),fog:!!le,useFog:b.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ce,skinning:Q.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:B,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:vt&&b.map.isVideoTexture===!0&&Mt.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ei,flipSided:b.side===Tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:rt&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&b.extensions.multiDraw===!0||qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qt.vertexUv1s=m.has(1),qt.vertexUv2s=m.has(2),qt.vertexUv3s=m.has(3),m.clear(),qt}function g(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const z in b.defines)A.push(z),A.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(P(A,b),L(A,b),A.push(s.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function P(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function L(b,A){u.disableAll(),A.supportsVertexTextures&&u.enable(0),A.instancing&&u.enable(1),A.instancingColor&&u.enable(2),A.instancingMorph&&u.enable(3),A.matcap&&u.enable(4),A.envMap&&u.enable(5),A.normalMapObjectSpace&&u.enable(6),A.normalMapTangentSpace&&u.enable(7),A.clearcoat&&u.enable(8),A.iridescence&&u.enable(9),A.alphaTest&&u.enable(10),A.vertexColors&&u.enable(11),A.vertexAlphas&&u.enable(12),A.vertexUv1s&&u.enable(13),A.vertexUv2s&&u.enable(14),A.vertexUv3s&&u.enable(15),A.vertexTangents&&u.enable(16),A.anisotropy&&u.enable(17),A.alphaHash&&u.enable(18),A.batching&&u.enable(19),A.dispersion&&u.enable(20),A.batchingColor&&u.enable(21),b.push(u.mask),u.disableAll(),A.fog&&u.enable(0),A.useFog&&u.enable(1),A.flatShading&&u.enable(2),A.logarithmicDepthBuffer&&u.enable(3),A.reverseDepthBuffer&&u.enable(4),A.skinning&&u.enable(5),A.morphTargets&&u.enable(6),A.morphNormals&&u.enable(7),A.morphColors&&u.enable(8),A.premultipliedAlpha&&u.enable(9),A.shadowMapEnabled&&u.enable(10),A.doubleSided&&u.enable(11),A.flipSided&&u.enable(12),A.useDepthPacking&&u.enable(13),A.dithering&&u.enable(14),A.transmission&&u.enable(15),A.sheen&&u.enable(16),A.opaque&&u.enable(17),A.pointsUvs&&u.enable(18),A.decodeVideoTexture&&u.enable(19),A.decodeVideoTextureEmissive&&u.enable(20),A.alphaToCoverage&&u.enable(21),b.push(u.mask)}function C(b){const A=E[b.type];let z;if(A){const te=Si[A];z=Qv.clone(te.uniforms)}else z=b.uniforms;return z}function V(b,A){let z;for(let te=0,Q=_.length;te<Q;te++){const le=_[te];if(le.cacheKey===A){z=le,++z.usedTimes;break}}return z===void 0&&(z=new d1(s,A,b,l),_.push(z)),z}function k(b){if(--b.usedTimes===0){const A=_.indexOf(b);_[A]=_[_.length-1],_.pop(),b.destroy()}}function U(b){h.remove(b)}function O(){h.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:C,acquireProgram:V,releaseProgram:k,releaseShaderCache:U,programs:_,dispose:O}}function g1(){let s=new WeakMap;function e(d){return s.has(d)}function n(d){let u=s.get(d);return u===void 0&&(u={},s.set(d,u)),u}function r(d){s.delete(d)}function a(d,u,h){s.get(d)[u]=h}function l(){s=new WeakMap}return{has:e,get:n,remove:r,update:a,dispose:l}}function _1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Bm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Hm(){const s=[];let e=0;const n=[],r=[],a=[];function l(){e=0,n.length=0,r.length=0,a.length=0}function d(v,x,S,E,w,y){let g=s[e];return g===void 0?(g={id:v.id,object:v,geometry:x,material:S,groupOrder:E,renderOrder:v.renderOrder,z:w,group:y},s[e]=g):(g.id=v.id,g.object=v,g.geometry=x,g.material=S,g.groupOrder=E,g.renderOrder=v.renderOrder,g.z=w,g.group=y),e++,g}function u(v,x,S,E,w,y){const g=d(v,x,S,E,w,y);S.transmission>0?r.push(g):S.transparent===!0?a.push(g):n.push(g)}function h(v,x,S,E,w,y){const g=d(v,x,S,E,w,y);S.transmission>0?r.unshift(g):S.transparent===!0?a.unshift(g):n.unshift(g)}function m(v,x){n.length>1&&n.sort(v||_1),r.length>1&&r.sort(x||Bm),a.length>1&&a.sort(x||Bm)}function _(){for(let v=e,x=s.length;v<x;v++){const S=s[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:r,transparent:a,init:l,push:u,unshift:h,finish:_,sort:m}}function v1(){let s=new WeakMap;function e(r,a){const l=s.get(r);let d;return l===void 0?(d=new Hm,s.set(r,[d])):a>=l.length?(d=new Hm,l.push(d)):d=l[a],d}function n(){s=new WeakMap}return{get:e,dispose:n}}function x1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new $,color:new ot};break;case"SpotLight":n={position:new $,direction:new $,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new $,color:new ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new $,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":n={color:new ot,position:new $,halfWidth:new $,halfHeight:new $};break}return s[e.id]=n,n}}}function y1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let S1=0;function M1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function E1(s){const e=new x1,n=y1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new $);const a=new $,l=new Ot,d=new Ot;function u(m){let _=0,v=0,x=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let S=0,E=0,w=0,y=0,g=0,P=0,L=0,C=0,V=0,k=0,U=0;m.sort(M1);for(let b=0,A=m.length;b<A;b++){const z=m[b],te=z.color,Q=z.intensity,le=z.distance,de=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)_+=te.r*Q,v+=te.g*Q,x+=te.b*Q;else if(z.isLightProbe){for(let se=0;se<9;se++)r.probe[se].addScaledVector(z.sh.coefficients[se],Q);U++}else if(z.isDirectionalLight){const se=e.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ce=z.shadow,G=n.get(z);G.shadowIntensity=ce.intensity,G.shadowBias=ce.bias,G.shadowNormalBias=ce.normalBias,G.shadowRadius=ce.radius,G.shadowMapSize=ce.mapSize,r.directionalShadow[S]=G,r.directionalShadowMap[S]=de,r.directionalShadowMatrix[S]=z.shadow.matrix,P++}r.directional[S]=se,S++}else if(z.isSpotLight){const se=e.get(z);se.position.setFromMatrixPosition(z.matrixWorld),se.color.copy(te).multiplyScalar(Q),se.distance=le,se.coneCos=Math.cos(z.angle),se.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),se.decay=z.decay,r.spot[w]=se;const ce=z.shadow;if(z.map&&(r.spotLightMap[V]=z.map,V++,ce.updateMatrices(z),z.castShadow&&k++),r.spotLightMatrix[w]=ce.matrix,z.castShadow){const G=n.get(z);G.shadowIntensity=ce.intensity,G.shadowBias=ce.bias,G.shadowNormalBias=ce.normalBias,G.shadowRadius=ce.radius,G.shadowMapSize=ce.mapSize,r.spotShadow[w]=G,r.spotShadowMap[w]=de,C++}w++}else if(z.isRectAreaLight){const se=e.get(z);se.color.copy(te).multiplyScalar(Q),se.halfWidth.set(z.width*.5,0,0),se.halfHeight.set(0,z.height*.5,0),r.rectArea[y]=se,y++}else if(z.isPointLight){const se=e.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),se.distance=z.distance,se.decay=z.decay,z.castShadow){const ce=z.shadow,G=n.get(z);G.shadowIntensity=ce.intensity,G.shadowBias=ce.bias,G.shadowNormalBias=ce.normalBias,G.shadowRadius=ce.radius,G.shadowMapSize=ce.mapSize,G.shadowCameraNear=ce.camera.near,G.shadowCameraFar=ce.camera.far,r.pointShadow[E]=G,r.pointShadowMap[E]=de,r.pointShadowMatrix[E]=z.shadow.matrix,L++}r.point[E]=se,E++}else if(z.isHemisphereLight){const se=e.get(z);se.skyColor.copy(z.color).multiplyScalar(Q),se.groundColor.copy(z.groundColor).multiplyScalar(Q),r.hemi[g]=se,g++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=v,r.ambient[2]=x;const O=r.hash;(O.directionalLength!==S||O.pointLength!==E||O.spotLength!==w||O.rectAreaLength!==y||O.hemiLength!==g||O.numDirectionalShadows!==P||O.numPointShadows!==L||O.numSpotShadows!==C||O.numSpotMaps!==V||O.numLightProbes!==U)&&(r.directional.length=S,r.spot.length=w,r.rectArea.length=y,r.point.length=E,r.hemi.length=g,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=C+V-k,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=U,O.directionalLength=S,O.pointLength=E,O.spotLength=w,O.rectAreaLength=y,O.hemiLength=g,O.numDirectionalShadows=P,O.numPointShadows=L,O.numSpotShadows=C,O.numSpotMaps=V,O.numLightProbes=U,r.version=S1++)}function h(m,_){let v=0,x=0,S=0,E=0,w=0;const y=_.matrixWorldInverse;for(let g=0,P=m.length;g<P;g++){const L=m[g];if(L.isDirectionalLight){const C=r.directional[v];C.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(y),v++}else if(L.isSpotLight){const C=r.spot[S];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(y),C.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(y),S++}else if(L.isRectAreaLight){const C=r.rectArea[E];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(y),d.identity(),l.copy(L.matrixWorld),l.premultiply(y),d.extractRotation(l),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),E++}else if(L.isPointLight){const C=r.point[x];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(y),w++}}}return{setup:u,setupView:h,state:r}}function Vm(s){const e=new E1(s),n=[],r=[];function a(_){m.camera=_,n.length=0,r.length=0}function l(_){n.push(_)}function d(_){r.push(_)}function u(){e.setup(n)}function h(_){e.setupView(n,_)}const m={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:u,setupLightsView:h,pushLight:l,pushShadow:d}}function w1(s){let e=new WeakMap;function n(a,l=0){const d=e.get(a);let u;return d===void 0?(u=new Vm(s),e.set(a,[u])):l>=d.length?(u=new Vm(s),d.push(u)):u=d[l],u}function r(){e=new WeakMap}return{get:n,dispose:r}}class T1 extends io{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class A1 extends io{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`;function b1(s,e,n){let r=new uf;const a=new _t,l=new _t,d=new Gt,u=new T1({depthPacking:av}),h=new A1,m={},_=n.maxTextureSize,v={[wr]:Tn,[Tn]:wr,[ei]:ei},x=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:C1,fragmentShader:R1}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new Gn;E.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Tt(E,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rg;let g=this.type;this.render=function(k,U,O){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;const b=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),te=s.state;te.setBlending(Mr),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const Q=g!==Bi&&this.type===Bi,le=g===Bi&&this.type!==Bi;for(let de=0,se=k.length;de<se;de++){const ce=k[de],G=ce.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const ue=G.getFrameExtents();if(a.multiply(ue),l.copy(G.mapSize),(a.x>_||a.y>_)&&(a.x>_&&(l.x=Math.floor(_/ue.x),a.x=l.x*ue.x,G.mapSize.x=l.x),a.y>_&&(l.y=Math.floor(_/ue.y),a.y=l.y*ue.y,G.mapSize.y=l.y)),G.map===null||Q===!0||le===!0){const F=this.type!==Bi?{minFilter:An,magFilter:An}:{};G.map!==null&&G.map.dispose(),G.map=new ns(a.x,a.y,F),G.map.texture.name=ce.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ae=G.getViewportCount();for(let F=0;F<ae;F++){const B=G.getViewport(F);d.set(l.x*B.x,l.y*B.y,l.x*B.z,l.y*B.w),te.viewport(d),G.updateMatrices(ce,F),r=G.getFrustum(),C(U,O,G.camera,ce,this.type)}G.isPointLightShadow!==!0&&this.type===Bi&&P(G,O),G.needsUpdate=!1}g=this.type,y.needsUpdate=!1,s.setRenderTarget(b,A,z)};function P(k,U){const O=e.update(w);x.defines.VSM_SAMPLES!==k.blurSamples&&(x.defines.VSM_SAMPLES=k.blurSamples,S.defines.VSM_SAMPLES=k.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new ns(a.x,a.y)),x.uniforms.shadow_pass.value=k.map.texture,x.uniforms.resolution.value=k.mapSize,x.uniforms.radius.value=k.radius,s.setRenderTarget(k.mapPass),s.clear(),s.renderBufferDirect(U,null,O,x,w,null),S.uniforms.shadow_pass.value=k.mapPass.texture,S.uniforms.resolution.value=k.mapSize,S.uniforms.radius.value=k.radius,s.setRenderTarget(k.map),s.clear(),s.renderBufferDirect(U,null,O,S,w,null)}function L(k,U,O,b){let A=null;const z=O.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(z!==void 0)A=z;else if(A=O.isPointLight===!0?h:u,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const te=A.uuid,Q=U.uuid;let le=m[te];le===void 0&&(le={},m[te]=le);let de=le[Q];de===void 0&&(de=A.clone(),le[Q]=de,U.addEventListener("dispose",V)),A=de}if(A.visible=U.visible,A.wireframe=U.wireframe,b===Bi?A.side=U.shadowSide!==null?U.shadowSide:U.side:A.side=U.shadowSide!==null?U.shadowSide:v[U.side],A.alphaMap=U.alphaMap,A.alphaTest=U.alphaTest,A.map=U.map,A.clipShadows=U.clipShadows,A.clippingPlanes=U.clippingPlanes,A.clipIntersection=U.clipIntersection,A.displacementMap=U.displacementMap,A.displacementScale=U.displacementScale,A.displacementBias=U.displacementBias,A.wireframeLinewidth=U.wireframeLinewidth,A.linewidth=U.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const te=s.properties.get(A);te.light=O}return A}function C(k,U,O,b,A){if(k.visible===!1)return;if(k.layers.test(U.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&A===Bi)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,k.matrixWorld);const Q=e.update(k),le=k.material;if(Array.isArray(le)){const de=Q.groups;for(let se=0,ce=de.length;se<ce;se++){const G=de[se],ue=le[G.materialIndex];if(ue&&ue.visible){const ae=L(k,ue,b,A);k.onBeforeShadow(s,k,U,O,Q,ae,G),s.renderBufferDirect(O,null,Q,ae,k,G),k.onAfterShadow(s,k,U,O,Q,ae,G)}}}else if(le.visible){const de=L(k,le,b,A);k.onBeforeShadow(s,k,U,O,Q,de,null),s.renderBufferDirect(O,null,Q,de,k,null),k.onAfterShadow(s,k,U,O,Q,de,null)}}const te=k.children;for(let Q=0,le=te.length;Q<le;Q++)C(te[Q],U,O,b,A)}function V(k){k.target.removeEventListener("dispose",V);for(const O in m){const b=m[O],A=k.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}const P1={[hd]:pd,[md]:vd,[gd]:xd,[Ys]:_d,[pd]:hd,[vd]:md,[xd]:gd,[_d]:Ys};function L1(s,e){function n(){let j=!1;const be=new Gt;let oe=null;const pe=new Gt(0,0,0,0);return{setMask:function(De){oe!==De&&!j&&(s.colorMask(De,De,De,De),oe=De)},setLocked:function(De){j=De},setClear:function(De,Le,rt,It,qt){qt===!0&&(De*=It,Le*=It,rt*=It),be.set(De,Le,rt,It),pe.equals(be)===!1&&(s.clearColor(De,Le,rt,It),pe.copy(be))},reset:function(){j=!1,oe=null,pe.set(-1,0,0,0)}}}function r(){let j=!1,be=!1,oe=null,pe=null,De=null;return{setReversed:function(Le){if(be!==Le){const rt=e.get("EXT_clip_control");be?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);const It=De;De=null,this.setClear(It)}be=Le},getReversed:function(){return be},setTest:function(Le){Le?ve(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(Le){oe!==Le&&!j&&(s.depthMask(Le),oe=Le)},setFunc:function(Le){if(be&&(Le=P1[Le]),pe!==Le){switch(Le){case hd:s.depthFunc(s.NEVER);break;case pd:s.depthFunc(s.ALWAYS);break;case md:s.depthFunc(s.LESS);break;case Ys:s.depthFunc(s.LEQUAL);break;case gd:s.depthFunc(s.EQUAL);break;case _d:s.depthFunc(s.GEQUAL);break;case vd:s.depthFunc(s.GREATER);break;case xd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Le}},setLocked:function(Le){j=Le},setClear:function(Le){De!==Le&&(be&&(Le=1-Le),s.clearDepth(Le),De=Le)},reset:function(){j=!1,oe=null,pe=null,De=null,be=!1}}}function a(){let j=!1,be=null,oe=null,pe=null,De=null,Le=null,rt=null,It=null,qt=null;return{setTest:function(yt){j||(yt?ve(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(yt){be!==yt&&!j&&(s.stencilMask(yt),be=yt)},setFunc:function(yt,Rn,vn){(oe!==yt||pe!==Rn||De!==vn)&&(s.stencilFunc(yt,Rn,vn),oe=yt,pe=Rn,De=vn)},setOp:function(yt,Rn,vn){(Le!==yt||rt!==Rn||It!==vn)&&(s.stencilOp(yt,Rn,vn),Le=yt,rt=Rn,It=vn)},setLocked:function(yt){j=yt},setClear:function(yt){qt!==yt&&(s.clearStencil(yt),qt=yt)},reset:function(){j=!1,be=null,oe=null,pe=null,De=null,Le=null,rt=null,It=null,qt=null}}}const l=new n,d=new r,u=new a,h=new WeakMap,m=new WeakMap;let _={},v={},x=new WeakMap,S=[],E=null,w=!1,y=null,g=null,P=null,L=null,C=null,V=null,k=null,U=new ot(0,0,0),O=0,b=!1,A=null,z=null,te=null,Q=null,le=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,ce=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(G)[1]),se=ce>=1):G.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),se=ce>=2);let ue=null,ae={};const F=s.getParameter(s.SCISSOR_BOX),B=s.getParameter(s.VIEWPORT),ge=new Gt().fromArray(F),Z=new Gt().fromArray(B);function fe(j,be,oe,pe){const De=new Uint8Array(4),Le=s.createTexture();s.bindTexture(j,Le),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let rt=0;rt<oe;rt++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(be,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(be+rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return Le}const Me={};Me[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),d.setClear(1),u.setClear(0),ve(s.DEPTH_TEST),d.setFunc(Ys),mt(!1),ft(jp),ve(s.CULL_FACE),X(Mr);function ve(j){_[j]!==!0&&(s.enable(j),_[j]=!0)}function Ce(j){_[j]!==!1&&(s.disable(j),_[j]=!1)}function Ne(j,be){return v[j]!==be?(s.bindFramebuffer(j,be),v[j]=be,j===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=be),j===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=be),!0):!1}function qe(j,be){let oe=S,pe=!1;if(j){oe=x.get(be),oe===void 0&&(oe=[],x.set(be,oe));const De=j.textures;if(oe.length!==De.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,rt=De.length;Le<rt;Le++)oe[Le]=s.COLOR_ATTACHMENT0+Le;oe.length=De.length,pe=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,pe=!0);pe&&s.drawBuffers(oe)}function vt(j){return E!==j?(s.useProgram(j),E=j,!0):!1}const lt={[$r]:s.FUNC_ADD,[N_]:s.FUNC_SUBTRACT,[I_]:s.FUNC_REVERSE_SUBTRACT};lt[U_]=s.MIN,lt[k_]=s.MAX;const Pt={[F_]:s.ZERO,[O_]:s.ONE,[z_]:s.SRC_COLOR,[dd]:s.SRC_ALPHA,[j_]:s.SRC_ALPHA_SATURATE,[G_]:s.DST_COLOR,[H_]:s.DST_ALPHA,[B_]:s.ONE_MINUS_SRC_COLOR,[fd]:s.ONE_MINUS_SRC_ALPHA,[W_]:s.ONE_MINUS_DST_COLOR,[V_]:s.ONE_MINUS_DST_ALPHA,[X_]:s.CONSTANT_COLOR,[Y_]:s.ONE_MINUS_CONSTANT_COLOR,[q_]:s.CONSTANT_ALPHA,[$_]:s.ONE_MINUS_CONSTANT_ALPHA};function X(j,be,oe,pe,De,Le,rt,It,qt,yt){if(j===Mr){w===!0&&(Ce(s.BLEND),w=!1);return}if(w===!1&&(ve(s.BLEND),w=!0),j!==D_){if(j!==y||yt!==b){if((g!==$r||C!==$r)&&(s.blendEquation(s.FUNC_ADD),g=$r,C=$r),yt)switch(j){case Gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xp:s.blendFunc(s.ONE,s.ONE);break;case Yp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}P=null,L=null,V=null,k=null,U.set(0,0,0),O=0,y=j,b=yt}return}De=De||be,Le=Le||oe,rt=rt||pe,(be!==g||De!==C)&&(s.blendEquationSeparate(lt[be],lt[De]),g=be,C=De),(oe!==P||pe!==L||Le!==V||rt!==k)&&(s.blendFuncSeparate(Pt[oe],Pt[pe],Pt[Le],Pt[rt]),P=oe,L=pe,V=Le,k=rt),(It.equals(U)===!1||qt!==O)&&(s.blendColor(It.r,It.g,It.b,qt),U.copy(It),O=qt),y=j,b=!1}function en(j,be){j.side===ei?Ce(s.CULL_FACE):ve(s.CULL_FACE);let oe=j.side===Tn;be&&(oe=!oe),mt(oe),j.blending===Gs&&j.transparent===!1?X(Mr):X(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),d.setFunc(j.depthFunc),d.setTest(j.depthTest),d.setMask(j.depthWrite),l.setMask(j.colorWrite);const pe=j.stencilWrite;u.setTest(pe),pe&&(u.setMask(j.stencilWriteMask),u.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),u.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Rt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(j){A!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),A=j)}function ft(j){j!==b_?(ve(s.CULL_FACE),j!==z&&(j===jp?s.cullFace(s.BACK):j===P_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),z=j}function $e(j){j!==te&&(se&&s.lineWidth(j),te=j)}function Rt(j,be,oe){j?(ve(s.POLYGON_OFFSET_FILL),(Q!==be||le!==oe)&&(s.polygonOffset(be,oe),Q=be,le=oe)):Ce(s.POLYGON_OFFSET_FILL)}function Ye(j){j?ve(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function N(j){j===void 0&&(j=s.TEXTURE0+de-1),ue!==j&&(s.activeTexture(j),ue=j)}function T(j,be,oe){oe===void 0&&(ue===null?oe=s.TEXTURE0+de-1:oe=ue);let pe=ae[oe];pe===void 0&&(pe={type:void 0,texture:void 0},ae[oe]=pe),(pe.type!==j||pe.texture!==be)&&(ue!==oe&&(s.activeTexture(oe),ue=oe),s.bindTexture(j,be||Me[j]),pe.type=j,pe.texture=be)}function ee(){const j=ae[ue];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function he(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ve(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Re(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ut(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Fe(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Je(j){ge.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),ge.copy(j))}function Oe(j){Z.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),Z.copy(j))}function ht(j,be){let oe=m.get(be);oe===void 0&&(oe=new WeakMap,m.set(be,oe));let pe=oe.get(j);pe===void 0&&(pe=s.getUniformBlockIndex(be,j.name),oe.set(j,pe))}function it(j,be){const pe=m.get(be).get(j);h.get(be)!==pe&&(s.uniformBlockBinding(be,pe,j.__bindingPointIndex),h.set(be,pe))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},ue=null,ae={},v={},x=new WeakMap,S=[],E=null,w=!1,y=null,g=null,P=null,L=null,C=null,V=null,k=null,U=new ot(0,0,0),O=0,b=!1,A=null,z=null,te=null,Q=null,le=null,ge.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),l.reset(),d.reset(),u.reset()}return{buffers:{color:l,depth:d,stencil:u},enable:ve,disable:Ce,bindFramebuffer:Ne,drawBuffers:qe,useProgram:vt,setBlending:X,setMaterial:en,setFlipSided:mt,setCullFace:ft,setLineWidth:$e,setPolygonOffset:Rt,setScissorTest:Ye,activeTexture:N,bindTexture:T,unbindTexture:ee,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:Fe,texImage3D:Qe,updateUBOMapping:ht,uniformBlockBinding:it,texStorage2D:ut,texStorage3D:Ee,texSubImage2D:he,texSubImage3D:Ve,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ue,scissor:Je,viewport:Oe,reset:Ct}}function Gm(s,e,n,r){const a=D1(r);switch(n){case ug:return s*e;case fg:return s*e;case hg:return s*e*2;case pg:return s*e/a.components*a.byteLength;case rf:return s*e/a.components*a.byteLength;case mg:return s*e*2/a.components*a.byteLength;case sf:return s*e*2/a.components*a.byteLength;case dg:return s*e*3/a.components*a.byteLength;case ni:return s*e*4/a.components*a.byteLength;case of:return s*e*4/a.components*a.byteLength;case Nl:case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ul:case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Td:case Cd:return Math.max(s,16)*Math.max(e,8)/4;case wd:case Ad:return Math.max(s,8)*Math.max(e,8)/2;case Rd:case bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Id:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Od:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Hd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Vd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fl:case jd:case Xd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case gg:case Yd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qd:case $d:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function D1(s){switch(s){case Wi:case ag:return{byteLength:1,components:1};case Yo:case lg:case $o:return{byteLength:2,components:1};case tf:case nf:return{byteLength:2,components:4};case ts:case ef:case Hi:return{byteLength:4,components:1};case cg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function N1(s,e,n,r,a,l,d){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new _t,_=new WeakMap;let v;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,T){return S?new OffscreenCanvas(N,T):Bl("canvas")}function w(N,T,ee){let me=1;const xe=Ye(N);if((xe.width>ee||xe.height>ee)&&(me=ee/Math.max(xe.width,xe.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const he=Math.floor(me*xe.width),Ve=Math.floor(me*xe.height);v===void 0&&(v=E(he,Ve));const Re=T?E(he,Ve):v;return Re.width=he,Re.height=Ve,Re.getContext("2d").drawImage(N,0,0,he,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+he+"x"+Ve+")."),Re}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),N;return N}function y(N){return N.generateMipmaps}function g(N){s.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(N,T,ee,me,xe=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let he=T;if(T===s.RED&&(ee===s.FLOAT&&(he=s.R32F),ee===s.HALF_FLOAT&&(he=s.R16F),ee===s.UNSIGNED_BYTE&&(he=s.R8)),T===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(he=s.R8UI),ee===s.UNSIGNED_SHORT&&(he=s.R16UI),ee===s.UNSIGNED_INT&&(he=s.R32UI),ee===s.BYTE&&(he=s.R8I),ee===s.SHORT&&(he=s.R16I),ee===s.INT&&(he=s.R32I)),T===s.RG&&(ee===s.FLOAT&&(he=s.RG32F),ee===s.HALF_FLOAT&&(he=s.RG16F),ee===s.UNSIGNED_BYTE&&(he=s.RG8)),T===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(he=s.RG8UI),ee===s.UNSIGNED_SHORT&&(he=s.RG16UI),ee===s.UNSIGNED_INT&&(he=s.RG32UI),ee===s.BYTE&&(he=s.RG8I),ee===s.SHORT&&(he=s.RG16I),ee===s.INT&&(he=s.RG32I)),T===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(he=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(he=s.RGB16UI),ee===s.UNSIGNED_INT&&(he=s.RGB32UI),ee===s.BYTE&&(he=s.RGB8I),ee===s.SHORT&&(he=s.RGB16I),ee===s.INT&&(he=s.RGB32I)),T===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),ee===s.UNSIGNED_INT&&(he=s.RGBA32UI),ee===s.BYTE&&(he=s.RGBA8I),ee===s.SHORT&&(he=s.RGBA16I),ee===s.INT&&(he=s.RGBA32I)),T===s.RGB&&ee===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),T===s.RGBA){const Ve=xe?Yl:Mt.getTransfer(me);ee===s.FLOAT&&(he=s.RGBA32F),ee===s.HALF_FLOAT&&(he=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(he=Ve===Lt?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function C(N,T){let ee;return N?T===null||T===ts||T===Ks?ee=s.DEPTH24_STENCIL8:T===Hi?ee=s.DEPTH32F_STENCIL8:T===Yo&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===Ks?ee=s.DEPTH_COMPONENT24:T===Hi?ee=s.DEPTH_COMPONENT32F:T===Yo&&(ee=s.DEPTH_COMPONENT16),ee}function V(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==An&&N.minFilter!==Mi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function k(N){const T=N.target;T.removeEventListener("dispose",k),O(T),T.isVideoTexture&&_.delete(T)}function U(N){const T=N.target;T.removeEventListener("dispose",U),A(T)}function O(N){const T=r.get(N);if(T.__webglInit===void 0)return;const ee=N.source,me=x.get(ee);if(me){const xe=me[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&b(N),Object.keys(me).length===0&&x.delete(ee)}r.remove(N)}function b(N){const T=r.get(N);s.deleteTexture(T.__webglTexture);const ee=N.source,me=x.get(ee);delete me[T.__cacheKey],d.memory.textures--}function A(N){const T=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let xe=0;xe<T.__webglFramebuffer[me].length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[me][xe]);else s.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)s.deleteFramebuffer(T.__webglFramebuffer[me]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ee=N.textures;for(let me=0,xe=ee.length;me<xe;me++){const he=r.get(ee[me]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),d.memory.textures--),r.remove(ee[me])}r.remove(N)}let z=0;function te(){z=0}function Q(){const N=z;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),z+=1,N}function le(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function de(N,T){const ee=r.get(N);if(N.isVideoTexture&&$e(N),N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){const me=N.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(ee,N,T);return}}n.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+T)}function se(N,T){const ee=r.get(N);if(N.version>0&&ee.__version!==N.version){Z(ee,N,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+T)}function ce(N,T){const ee=r.get(N);if(N.version>0&&ee.__version!==N.version){Z(ee,N,T);return}n.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+T)}function G(N,T){const ee=r.get(N);if(N.version>0&&ee.__version!==N.version){fe(ee,N,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+T)}const ue={[Md]:s.REPEAT,[Qr]:s.CLAMP_TO_EDGE,[Ed]:s.MIRRORED_REPEAT},ae={[An]:s.NEAREST,[sv]:s.NEAREST_MIPMAP_NEAREST,[sl]:s.NEAREST_MIPMAP_LINEAR,[Mi]:s.LINEAR,[Iu]:s.LINEAR_MIPMAP_NEAREST,[Jr]:s.LINEAR_MIPMAP_LINEAR},F={[cv]:s.NEVER,[mv]:s.ALWAYS,[uv]:s.LESS,[vg]:s.LEQUAL,[dv]:s.EQUAL,[pv]:s.GEQUAL,[fv]:s.GREATER,[hv]:s.NOTEQUAL};function B(N,T){if(T.type===Hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mi||T.magFilter===Iu||T.magFilter===sl||T.magFilter===Jr||T.minFilter===Mi||T.minFilter===Iu||T.minFilter===sl||T.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,ue[T.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ue[T.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ue[T.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,ae[T.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,ae[T.minFilter]),T.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,F[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===An||T.minFilter!==sl&&T.minFilter!==Jr||T.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function ge(N,T){let ee=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",k));const me=T.source;let xe=x.get(me);xe===void 0&&(xe={},x.set(me,xe));const he=le(T);if(he!==N.__cacheKey){xe[he]===void 0&&(xe[he]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,ee=!0),xe[he].usedTimes++;const Ve=xe[N.__cacheKey];Ve!==void 0&&(xe[N.__cacheKey].usedTimes--,Ve.usedTimes===0&&b(T)),N.__cacheKey=he,N.__webglTexture=xe[he].texture}return ee}function Z(N,T,ee){let me=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=s.TEXTURE_3D);const xe=ge(N,T),he=T.source;n.bindTexture(me,N.__webglTexture,s.TEXTURE0+ee);const Ve=r.get(he);if(he.version!==Ve.__version||xe===!0){n.activeTexture(s.TEXTURE0+ee);const Re=Mt.getPrimaries(Mt.workingColorSpace),Ue=T.colorSpace===Sr?null:Mt.getPrimaries(T.colorSpace),ut=T.colorSpace===Sr||Re===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ee=w(T.image,!1,a.maxTextureSize);Ee=Rt(T,Ee);const Fe=l.convert(T.format,T.colorSpace),Qe=l.convert(T.type);let Je=L(T.internalFormat,Fe,Qe,T.colorSpace,T.isVideoTexture);B(me,T);let Oe;const ht=T.mipmaps,it=T.isVideoTexture!==!0,Ct=Ve.__version===void 0||xe===!0,j=he.dataReady,be=V(T,Ee);if(T.isDepthTexture)Je=C(T.format===Zs,T.type),Ct&&(it?n.texStorage2D(s.TEXTURE_2D,1,Je,Ee.width,Ee.height):n.texImage2D(s.TEXTURE_2D,0,Je,Ee.width,Ee.height,0,Fe,Qe,null));else if(T.isDataTexture)if(ht.length>0){it&&Ct&&n.texStorage2D(s.TEXTURE_2D,be,Je,ht[0].width,ht[0].height);for(let oe=0,pe=ht.length;oe<pe;oe++)Oe=ht[oe],it?j&&n.texSubImage2D(s.TEXTURE_2D,oe,0,0,Oe.width,Oe.height,Fe,Qe,Oe.data):n.texImage2D(s.TEXTURE_2D,oe,Je,Oe.width,Oe.height,0,Fe,Qe,Oe.data);T.generateMipmaps=!1}else it?(Ct&&n.texStorage2D(s.TEXTURE_2D,be,Je,Ee.width,Ee.height),j&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Fe,Qe,Ee.data)):n.texImage2D(s.TEXTURE_2D,0,Je,Ee.width,Ee.height,0,Fe,Qe,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,be,Je,ht[0].width,ht[0].height,Ee.depth);for(let oe=0,pe=ht.length;oe<pe;oe++)if(Oe=ht[oe],T.format!==ni)if(Fe!==null)if(it){if(j)if(T.layerUpdates.size>0){const De=Gm(Oe.width,Oe.height,T.format,T.type);for(const Le of T.layerUpdates){const rt=Oe.data.subarray(Le*De/Oe.data.BYTES_PER_ELEMENT,(Le+1)*De/Oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,Le,Oe.width,Oe.height,1,Fe,rt)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Oe.width,Oe.height,Ee.depth,Fe,Oe.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,Je,Oe.width,Oe.height,Ee.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?j&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Oe.width,Oe.height,Ee.depth,Fe,Qe,Oe.data):n.texImage3D(s.TEXTURE_2D_ARRAY,oe,Je,Oe.width,Oe.height,Ee.depth,0,Fe,Qe,Oe.data)}else{it&&Ct&&n.texStorage2D(s.TEXTURE_2D,be,Je,ht[0].width,ht[0].height);for(let oe=0,pe=ht.length;oe<pe;oe++)Oe=ht[oe],T.format!==ni?Fe!==null?it?j&&n.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,Oe.width,Oe.height,Fe,Oe.data):n.compressedTexImage2D(s.TEXTURE_2D,oe,Je,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?j&&n.texSubImage2D(s.TEXTURE_2D,oe,0,0,Oe.width,Oe.height,Fe,Qe,Oe.data):n.texImage2D(s.TEXTURE_2D,oe,Je,Oe.width,Oe.height,0,Fe,Qe,Oe.data)}else if(T.isDataArrayTexture)if(it){if(Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,be,Je,Ee.width,Ee.height,Ee.depth),j)if(T.layerUpdates.size>0){const oe=Gm(Ee.width,Ee.height,T.format,T.type);for(const pe of T.layerUpdates){const De=Ee.data.subarray(pe*oe/Ee.data.BYTES_PER_ELEMENT,(pe+1)*oe/Ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Ee.width,Ee.height,1,Fe,Qe,De)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Fe,Qe,Ee.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,Je,Ee.width,Ee.height,Ee.depth,0,Fe,Qe,Ee.data);else if(T.isData3DTexture)it?(Ct&&n.texStorage3D(s.TEXTURE_3D,be,Je,Ee.width,Ee.height,Ee.depth),j&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Fe,Qe,Ee.data)):n.texImage3D(s.TEXTURE_3D,0,Je,Ee.width,Ee.height,Ee.depth,0,Fe,Qe,Ee.data);else if(T.isFramebufferTexture){if(Ct)if(it)n.texStorage2D(s.TEXTURE_2D,be,Je,Ee.width,Ee.height);else{let oe=Ee.width,pe=Ee.height;for(let De=0;De<be;De++)n.texImage2D(s.TEXTURE_2D,De,Je,oe,pe,0,Fe,Qe,null),oe>>=1,pe>>=1}}else if(ht.length>0){if(it&&Ct){const oe=Ye(ht[0]);n.texStorage2D(s.TEXTURE_2D,be,Je,oe.width,oe.height)}for(let oe=0,pe=ht.length;oe<pe;oe++)Oe=ht[oe],it?j&&n.texSubImage2D(s.TEXTURE_2D,oe,0,0,Fe,Qe,Oe):n.texImage2D(s.TEXTURE_2D,oe,Je,Fe,Qe,Oe);T.generateMipmaps=!1}else if(it){if(Ct){const oe=Ye(Ee);n.texStorage2D(s.TEXTURE_2D,be,Je,oe.width,oe.height)}j&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Fe,Qe,Ee)}else n.texImage2D(s.TEXTURE_2D,0,Je,Fe,Qe,Ee);y(T)&&g(me),Ve.__version=he.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function fe(N,T,ee){if(T.image.length!==6)return;const me=ge(N,T),xe=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+ee);const he=r.get(xe);if(xe.version!==he.__version||me===!0){n.activeTexture(s.TEXTURE0+ee);const Ve=Mt.getPrimaries(Mt.workingColorSpace),Re=T.colorSpace===Sr?null:Mt.getPrimaries(T.colorSpace),Ue=T.colorSpace===Sr||Ve===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const ut=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,Fe=[];for(let pe=0;pe<6;pe++)!ut&&!Ee?Fe[pe]=w(T.image[pe],!0,a.maxCubemapSize):Fe[pe]=Ee?T.image[pe].image:T.image[pe],Fe[pe]=Rt(T,Fe[pe]);const Qe=Fe[0],Je=l.convert(T.format,T.colorSpace),Oe=l.convert(T.type),ht=L(T.internalFormat,Je,Oe,T.colorSpace),it=T.isVideoTexture!==!0,Ct=he.__version===void 0||me===!0,j=xe.dataReady;let be=V(T,Qe);B(s.TEXTURE_CUBE_MAP,T);let oe;if(ut){it&&Ct&&n.texStorage2D(s.TEXTURE_CUBE_MAP,be,ht,Qe.width,Qe.height);for(let pe=0;pe<6;pe++){oe=Fe[pe].mipmaps;for(let De=0;De<oe.length;De++){const Le=oe[De];T.format!==ni?Je!==null?it?j&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,0,0,Le.width,Le.height,Je,Le.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,ht,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?j&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,0,0,Le.width,Le.height,Je,Oe,Le.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,ht,Le.width,Le.height,0,Je,Oe,Le.data)}}}else{if(oe=T.mipmaps,it&&Ct){oe.length>0&&be++;const pe=Ye(Fe[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,be,ht,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ee){it?j&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Fe[pe].width,Fe[pe].height,Je,Oe,Fe[pe].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ht,Fe[pe].width,Fe[pe].height,0,Je,Oe,Fe[pe].data);for(let De=0;De<oe.length;De++){const rt=oe[De].image[pe].image;it?j&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,0,0,rt.width,rt.height,Je,Oe,rt.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,ht,rt.width,rt.height,0,Je,Oe,rt.data)}}else{it?j&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Je,Oe,Fe[pe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ht,Je,Oe,Fe[pe]);for(let De=0;De<oe.length;De++){const Le=oe[De];it?j&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,0,0,Je,Oe,Le.image[pe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,ht,Je,Oe,Le.image[pe])}}}y(T)&&g(s.TEXTURE_CUBE_MAP),he.__version=xe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Me(N,T,ee,me,xe,he){const Ve=l.convert(ee.format,ee.colorSpace),Re=l.convert(ee.type),Ue=L(ee.internalFormat,Ve,Re,ee.colorSpace),ut=r.get(T),Ee=r.get(ee);if(Ee.__renderTarget=T,!ut.__hasExternalTextures){const Fe=Math.max(1,T.width>>he),Qe=Math.max(1,T.height>>he);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?n.texImage3D(xe,he,Ue,Fe,Qe,T.depth,0,Ve,Re,null):n.texImage2D(xe,he,Ue,Fe,Qe,0,Ve,Re,null)}n.bindFramebuffer(s.FRAMEBUFFER,N),ft(T)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,xe,Ee.__webglTexture,0,mt(T)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,xe,Ee.__webglTexture,he),n.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(N,T,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,N),T.depthBuffer){const me=T.depthTexture,xe=me&&me.isDepthTexture?me.type:null,he=C(T.stencilBuffer,xe),Ve=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=mt(T);ft(T)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,he,T.width,T.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,he,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,he,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ve,s.RENDERBUFFER,N)}else{const me=T.textures;for(let xe=0;xe<me.length;xe++){const he=me[xe],Ve=l.convert(he.format,he.colorSpace),Re=l.convert(he.type),Ue=L(he.internalFormat,Ve,Re,he.colorSpace),ut=mt(T);ee&&ft(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Ue,T.width,T.height):ft(T)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Ue,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(T.depthTexture);me.__renderTarget=T,(!me.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),de(T.depthTexture,0);const xe=me.__webglTexture,he=mt(T);if(T.depthTexture.format===Ws)ft(T)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(T.depthTexture.format===Zs)ft(T)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Ne(N){const T=r.get(N),ee=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const me=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),me){const xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,me.removeEventListener("dispose",xe)};me.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=me}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Ce(T.__webglFramebuffer,N)}else if(ee){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]===void 0)T.__webglDepthbuffer[me]=s.createRenderbuffer(),ve(T.__webglDepthbuffer[me],N,!1);else{const xe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,he)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ve(T.__webglDepthbuffer,N,!1);else{const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,xe)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(N,T,ee){const me=r.get(N);T!==void 0&&Me(me.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Ne(N)}function vt(N){const T=N.texture,ee=r.get(N),me=r.get(T);N.addEventListener("dispose",U);const xe=N.textures,he=N.isWebGLCubeRenderTarget===!0,Ve=xe.length>1;if(Ve||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=T.version,d.memory.textures++),he){ee.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)ee.__webglFramebuffer[Re][Ue]=s.createFramebuffer()}else ee.__webglFramebuffer[Re]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Re=0;Re<T.mipmaps.length;Re++)ee.__webglFramebuffer[Re]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ve)for(let Re=0,Ue=xe.length;Re<Ue;Re++){const ut=r.get(xe[Re]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),d.memory.textures++)}if(N.samples>0&&ft(N)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Re=0;Re<xe.length;Re++){const Ue=xe[Re];ee.__webglColorRenderbuffer[Re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Re]);const ut=l.convert(Ue.format,Ue.colorSpace),Ee=l.convert(Ue.type),Fe=L(Ue.internalFormat,ut,Ee,Ue.colorSpace,N.isXRRenderTarget===!0),Qe=mt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,Fe,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Re])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(ee.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){n.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),B(s.TEXTURE_CUBE_MAP,T);for(let Re=0;Re<6;Re++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)Me(ee.__webglFramebuffer[Re][Ue],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else Me(ee.__webglFramebuffer[Re],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);y(T)&&g(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ve){for(let Re=0,Ue=xe.length;Re<Ue;Re++){const ut=xe[Re],Ee=r.get(ut);n.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),B(s.TEXTURE_2D,ut),Me(ee.__webglFramebuffer,N,ut,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,0),y(ut)&&g(s.TEXTURE_2D)}n.unbindTexture()}else{let Re=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Re=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Re,me.__webglTexture),B(Re,T),T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)Me(ee.__webglFramebuffer[Ue],N,T,s.COLOR_ATTACHMENT0,Re,Ue);else Me(ee.__webglFramebuffer,N,T,s.COLOR_ATTACHMENT0,Re,0);y(T)&&g(Re),n.unbindTexture()}N.depthBuffer&&Ne(N)}function lt(N){const T=N.textures;for(let ee=0,me=T.length;ee<me;ee++){const xe=T[ee];if(y(xe)){const he=P(N),Ve=r.get(xe).__webglTexture;n.bindTexture(he,Ve),g(he),n.unbindTexture()}}}const Pt=[],X=[];function en(N){if(N.samples>0){if(ft(N)===!1){const T=N.textures,ee=N.width,me=N.height;let xe=s.COLOR_BUFFER_BIT;const he=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=r.get(N),Re=T.length>1;if(Re)for(let Ue=0;Ue<T.length;Ue++)n.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);const ut=r.get(T[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,ee,me,0,0,ee,me,xe,s.NEAREST),h===!0&&(Pt.length=0,X.length=0,Pt.push(s.COLOR_ATTACHMENT0+Ue),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Pt.push(he),X.push(he),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Re)for(let Ue=0;Ue<T.length;Ue++){n.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);const ut=r.get(T[Ue]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,ut,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const T=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function mt(N){return Math.min(a.maxSamples,N.samples)}function ft(N){const T=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $e(N){const T=d.render.frame;_.get(N)!==T&&(_.set(N,T),N.update())}function Rt(N,T){const ee=N.colorSpace,me=N.format,xe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ee!==Js&&ee!==Sr&&(Mt.getTransfer(ee)===Lt?(me!==ni||xe!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),T}function Ye(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=Q,this.resetTextureUnits=te,this.setTexture2D=de,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=G,this.rebindTextures=qe,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ft}function I1(s,e){function n(r,a=Sr){let l;const d=Mt.getTransfer(a);if(r===Wi)return s.UNSIGNED_BYTE;if(r===tf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===nf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===cg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===ag)return s.BYTE;if(r===lg)return s.SHORT;if(r===Yo)return s.UNSIGNED_SHORT;if(r===ef)return s.INT;if(r===ts)return s.UNSIGNED_INT;if(r===Hi)return s.FLOAT;if(r===$o)return s.HALF_FLOAT;if(r===ug)return s.ALPHA;if(r===dg)return s.RGB;if(r===ni)return s.RGBA;if(r===fg)return s.LUMINANCE;if(r===hg)return s.LUMINANCE_ALPHA;if(r===Ws)return s.DEPTH_COMPONENT;if(r===Zs)return s.DEPTH_STENCIL;if(r===pg)return s.RED;if(r===rf)return s.RED_INTEGER;if(r===mg)return s.RG;if(r===sf)return s.RG_INTEGER;if(r===of)return s.RGBA_INTEGER;if(r===Nl||r===Il||r===Ul||r===kl)if(d===Lt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Nl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Il)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===kl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Nl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Il)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===kl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===wd||r===Td||r===Ad||r===Cd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===wd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Td)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ad)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Cd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rd||r===bd||r===Pd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Rd||r===bd)return d===Lt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Pd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ld||r===Dd||r===Nd||r===Id||r===Ud||r===kd||r===Fd||r===Od||r===zd||r===Bd||r===Hd||r===Vd||r===Gd||r===Wd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Ld)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Id)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ud)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Fd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Od)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wd)return d===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fl||r===jd||r===Xd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Fl)return d===Lt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Xd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gg||r===Yd||r===qd||r===$d)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Fl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Yd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===qd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===$d)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ks?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class U1 extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _n extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k1={type:"move"};class ad{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let a=null,l=null,d=null;const u=this._targetRay,h=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const w of e.hand.values()){const y=n.getJointPose(w,r),g=this._getHandJoint(m,w);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const _=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],x=_.position.distanceTo(v.position),S=.02,E=.005;m.inputState.pinching&&x>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=n.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(a=n.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(k1)))}return u!==null&&(u.visible=a!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new _n;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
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

}`;class z1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const a=new Cn,l=e.properties.get(a);l.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Tr({vertexShader:F1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Tt(new Zo(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B1 extends eo{constructor(e,n){super();const r=this;let a=null,l=1,d=null,u="local-floor",h=1,m=null,_=null,v=null,x=null,S=null,E=null;const w=new z1,y=n.getContextAttributes();let g=null,P=null;const L=[],C=[],V=new _t;let k=null;const U=new Jn;U.viewport=new Gt;const O=new Jn;O.viewport=new Gt;const b=[U,O],A=new U1;let z=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=L[Z];return fe===void 0&&(fe=new ad,L[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=L[Z];return fe===void 0&&(fe=new ad,L[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=L[Z];return fe===void 0&&(fe=new ad,L[Z]=fe),fe.getHandSpace()};function Q(Z){const fe=C.indexOf(Z.inputSource);if(fe===-1)return;const Me=L[fe];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,m||d),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function le(){a.removeEventListener("select",Q),a.removeEventListener("selectstart",Q),a.removeEventListener("selectend",Q),a.removeEventListener("squeeze",Q),a.removeEventListener("squeezestart",Q),a.removeEventListener("squeezeend",Q),a.removeEventListener("end",le),a.removeEventListener("inputsourceschange",de);for(let Z=0;Z<L.length;Z++){const fe=C[Z];fe!==null&&(C[Z]=null,L[Z].disconnect(fe))}z=null,te=null,w.reset(),e.setRenderTarget(g),S=null,x=null,v=null,a=null,P=null,ge.stop(),r.isPresenting=!1,e.setPixelRatio(k),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){u=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(Z){m=Z},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(g=e.getRenderTarget(),a.addEventListener("select",Q),a.addEventListener("selectstart",Q),a.addEventListener("selectend",Q),a.addEventListener("squeeze",Q),a.addEventListener("squeezestart",Q),a.addEventListener("squeezeend",Q),a.addEventListener("end",le),a.addEventListener("inputsourceschange",de),y.xrCompatible!==!0&&await n.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(V),a.renderState.layers===void 0){const fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,n,fe),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),P=new ns(S.framebufferWidth,S.framebufferHeight,{format:ni,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let fe=null,Me=null,ve=null;y.depth&&(ve=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=y.stencil?Zs:Ws,Me=y.stencil?Ks:ts);const Ce={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:l};v=new XRWebGLBinding(a,n),x=v.createProjectionLayer(Ce),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),P=new ns(x.textureWidth,x.textureHeight,{format:ni,type:Wi,depthTexture:new Pg(x.textureWidth,x.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(h),m=null,d=await a.requestReferenceSpace(u),ge.setContext(a),ge.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function de(Z){for(let fe=0;fe<Z.removed.length;fe++){const Me=Z.removed[fe],ve=C.indexOf(Me);ve>=0&&(C[ve]=null,L[ve].disconnect(Me))}for(let fe=0;fe<Z.added.length;fe++){const Me=Z.added[fe];let ve=C.indexOf(Me);if(ve===-1){for(let Ne=0;Ne<L.length;Ne++)if(Ne>=C.length){C.push(Me),ve=Ne;break}else if(C[Ne]===null){C[Ne]=Me,ve=Ne;break}if(ve===-1)break}const Ce=L[ve];Ce&&Ce.connect(Me)}}const se=new $,ce=new $;function G(Z,fe,Me){se.setFromMatrixPosition(fe.matrixWorld),ce.setFromMatrixPosition(Me.matrixWorld);const ve=se.distanceTo(ce),Ce=fe.projectionMatrix.elements,Ne=Me.projectionMatrix.elements,qe=Ce[14]/(Ce[10]-1),vt=Ce[14]/(Ce[10]+1),lt=(Ce[9]+1)/Ce[5],Pt=(Ce[9]-1)/Ce[5],X=(Ce[8]-1)/Ce[0],en=(Ne[8]+1)/Ne[0],mt=qe*X,ft=qe*en,$e=ve/(-X+en),Rt=$e*-X;if(fe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Rt),Z.translateZ($e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ce[10]===-1)Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ye=qe+$e,N=vt+$e,T=mt-Rt,ee=ft+(ve-Rt),me=lt*vt/N*Ye,xe=Pt*vt/N*Ye;Z.projectionMatrix.makePerspective(T,ee,me,xe,Ye,N),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ue(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let fe=Z.near,Me=Z.far;w.texture!==null&&(w.depthNear>0&&(fe=w.depthNear),w.depthFar>0&&(Me=w.depthFar)),A.near=O.near=U.near=fe,A.far=O.far=U.far=Me,(z!==A.near||te!==A.far)&&(a.updateRenderState({depthNear:A.near,depthFar:A.far}),z=A.near,te=A.far),U.layers.mask=Z.layers.mask|2,O.layers.mask=Z.layers.mask|4,A.layers.mask=U.layers.mask|O.layers.mask;const ve=Z.parent,Ce=A.cameras;ue(A,ve);for(let Ne=0;Ne<Ce.length;Ne++)ue(Ce[Ne],ve);Ce.length===2?G(A,U,O):A.projectionMatrix.copy(U.projectionMatrix),ae(Z,A,ve)};function ae(Z,fe,Me){Me===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&S===null))return h},this.setFoveation=function(Z){h=Z,x!==null&&(x.fixedFoveation=Z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Z)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(A)};let F=null;function B(Z,fe){if(_=fe.getViewerPose(m||d),E=fe,_!==null){const Me=_.views;S!==null&&(e.setRenderTargetFramebuffer(P,S.framebuffer),e.setRenderTarget(P));let ve=!1;Me.length!==A.cameras.length&&(A.cameras.length=0,ve=!0);for(let Ne=0;Ne<Me.length;Ne++){const qe=Me[Ne];let vt=null;if(S!==null)vt=S.getViewport(qe);else{const Pt=v.getViewSubImage(x,qe);vt=Pt.viewport,Ne===0&&(e.setRenderTargetTextures(P,Pt.colorTexture,x.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(P))}let lt=b[Ne];lt===void 0&&(lt=new Jn,lt.layers.enable(Ne),lt.viewport=new Gt,b[Ne]=lt),lt.matrix.fromArray(qe.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(qe.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(vt.x,vt.y,vt.width,vt.height),Ne===0&&(A.matrix.copy(lt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ve===!0&&A.cameras.push(lt)}const Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ne=v.getDepthInformation(Me[0]);Ne&&Ne.isValid&&Ne.texture&&w.init(e,Ne,a.renderState)}}for(let Me=0;Me<L.length;Me++){const ve=C[Me],Ce=L[Me];ve!==null&&Ce!==void 0&&Ce.update(ve,fe,m||d)}F&&F(Z,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),E=null}const ge=new Rg;ge.setAnimationLoop(B),this.setAnimationLoop=function(Z){F=Z},this.dispose=function(){}}}const jr=new ji,H1=new Ot;function V1(s,e){function n(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,Tg(s)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function a(y,g,P,L,C){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(y,g):g.isMeshToonMaterial?(l(y,g),v(y,g)):g.isMeshPhongMaterial?(l(y,g),_(y,g)):g.isMeshStandardMaterial?(l(y,g),x(y,g),g.isMeshPhysicalMaterial&&S(y,g,C)):g.isMeshMatcapMaterial?(l(y,g),E(y,g)):g.isMeshDepthMaterial?l(y,g):g.isMeshDistanceMaterial?(l(y,g),w(y,g)):g.isMeshNormalMaterial?l(y,g):g.isLineBasicMaterial?(d(y,g),g.isLineDashedMaterial&&u(y,g)):g.isPointsMaterial?h(y,g,P,L):g.isSpriteMaterial?m(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,n(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,n(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Tn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,n(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Tn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,n(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,n(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const P=e.get(g),L=P.envMap,C=P.envMapRotation;L&&(y.envMap.value=L,jr.copy(C),jr.x*=-1,jr.y*=-1,jr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),y.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(jr)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,y.aoMapTransform))}function d(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,n(g.map,y.mapTransform))}function u(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function h(y,g,P,L){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*P,y.scale.value=L*.5,g.map&&(y.map.value=g.map,n(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function m(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,n(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function _(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function v(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function S(y,g,P){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,g){g.matcap&&(y.matcap.value=g.matcap)}function w(y,g){const P=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function G1(s,e,n,r){let a={},l={},d=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(P,L){const C=L.program;r.uniformBlockBinding(P,C)}function m(P,L){let C=a[P.id];C===void 0&&(E(P),C=_(P),a[P.id]=C,P.addEventListener("dispose",y));const V=L.program;r.updateUBOMapping(P,V);const k=e.render.frame;l[P.id]!==k&&(x(P),l[P.id]=k)}function _(P){const L=v();P.__bindingPointIndex=L;const C=s.createBuffer(),V=P.__size,k=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,V,k),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,C),C}function v(){for(let P=0;P<u;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(P){const L=a[P.id],C=P.uniforms,V=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let k=0,U=C.length;k<U;k++){const O=Array.isArray(C[k])?C[k]:[C[k]];for(let b=0,A=O.length;b<A;b++){const z=O[b];if(S(z,k,b,V)===!0){const te=z.__offset,Q=Array.isArray(z.value)?z.value:[z.value];let le=0;for(let de=0;de<Q.length;de++){const se=Q[de],ce=w(se);typeof se=="number"||typeof se=="boolean"?(z.__data[0]=se,s.bufferSubData(s.UNIFORM_BUFFER,te+le,z.__data)):se.isMatrix3?(z.__data[0]=se.elements[0],z.__data[1]=se.elements[1],z.__data[2]=se.elements[2],z.__data[3]=0,z.__data[4]=se.elements[3],z.__data[5]=se.elements[4],z.__data[6]=se.elements[5],z.__data[7]=0,z.__data[8]=se.elements[6],z.__data[9]=se.elements[7],z.__data[10]=se.elements[8],z.__data[11]=0):(se.toArray(z.__data,le),le+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,te,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(P,L,C,V){const k=P.value,U=L+"_"+C;if(V[U]===void 0)return typeof k=="number"||typeof k=="boolean"?V[U]=k:V[U]=k.clone(),!0;{const O=V[U];if(typeof k=="number"||typeof k=="boolean"){if(O!==k)return V[U]=k,!0}else if(O.equals(k)===!1)return O.copy(k),!0}return!1}function E(P){const L=P.uniforms;let C=0;const V=16;for(let U=0,O=L.length;U<O;U++){const b=Array.isArray(L[U])?L[U]:[L[U]];for(let A=0,z=b.length;A<z;A++){const te=b[A],Q=Array.isArray(te.value)?te.value:[te.value];for(let le=0,de=Q.length;le<de;le++){const se=Q[le],ce=w(se),G=C%V,ue=G%ce.boundary,ae=G+ue;C+=ue,ae!==0&&V-ae<ce.storage&&(C+=V-ae),te.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=C,C+=ce.storage}}}const k=C%V;return k>0&&(C+=V-k),P.__size=C,P.__cache={},this}function w(P){const L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=48,L.storage=48):P.isMatrix4?(L.boundary=64,L.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),L}function y(P){const L=P.target;L.removeEventListener("dispose",y);const C=d.indexOf(L.__bindingPointIndex);d.splice(C,1),s.deleteBuffer(a[L.id]),delete a[L.id],delete l[L.id]}function g(){for(const P in a)s.deleteBuffer(a[P]);d=[],a={},l={}}return{bind:h,update:m,dispose:g}}class W1{constructor(e={}){const{canvas:n=Dv(),context:r=null,depth:a=!0,stencil:l=!1,alpha:d=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=d;const E=new Uint32Array(4),w=new Int32Array(4);let y=null,g=null;const P=[],L=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vn,this.toneMapping=Er,this.toneMappingExposure=1;const C=this;let V=!1,k=0,U=0,O=null,b=-1,A=null;const z=new Gt,te=new Gt;let Q=null;const le=new ot(0);let de=0,se=n.width,ce=n.height,G=1,ue=null,ae=null;const F=new Gt(0,0,se,ce),B=new Gt(0,0,se,ce);let ge=!1;const Z=new uf;let fe=!1,Me=!1;const ve=new Ot,Ce=new Ot,Ne=new $,qe=new Gt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Pt(){return O===null?G:1}let X=r;function en(R,Y){return n.getContext(R,Y)}try{const R={alpha:!0,depth:a,stencil:l,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Jd}`),n.addEventListener("webglcontextlost",pe,!1),n.addEventListener("webglcontextrestored",De,!1),n.addEventListener("webglcontextcreationerror",Le,!1),X===null){const Y="webgl2";if(X=en(Y,R),X===null)throw en(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let mt,ft,$e,Rt,Ye,N,T,ee,me,xe,he,Ve,Re,Ue,ut,Ee,Fe,Qe,Je,Oe,ht,it,Ct,j;function be(){mt=new $S(X),mt.init(),it=new I1(X,mt),ft=new GS(X,mt,e,it),$e=new L1(X,mt),ft.reverseDepthBuffer&&x&&$e.buffers.depth.setReversed(!0),Rt=new QS(X),Ye=new g1,N=new N1(X,mt,$e,Ye,ft,it,Rt),T=new jS(C),ee=new qS(C),me=new sx(X),Ct=new HS(X,me),xe=new KS(X,me,Rt,Ct),he=new eM(X,xe,me,Rt),Je=new JS(X,ft,N),Ee=new WS(Ye),Ve=new m1(C,T,ee,mt,ft,Ct,Ee),Re=new V1(C,Ye),Ue=new v1,ut=new w1(mt),Qe=new BS(C,T,ee,$e,he,S,h),Fe=new b1(C,he,ft),j=new G1(X,Rt,ft,$e),Oe=new VS(X,mt,Rt),ht=new ZS(X,mt,Rt),Rt.programs=Ve.programs,C.capabilities=ft,C.extensions=mt,C.properties=Ye,C.renderLists=Ue,C.shadowMap=Fe,C.state=$e,C.info=Rt}be();const oe=new B1(C,X);this.xr=oe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(se,ce,!1))},this.getSize=function(R){return R.set(se,ce)},this.setSize=function(R,Y,ie=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=R,ce=Y,n.width=Math.floor(R*G),n.height=Math.floor(Y*G),ie===!0&&(n.style.width=R+"px",n.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(se*G,ce*G).floor()},this.setDrawingBufferSize=function(R,Y,ie){se=R,ce=Y,G=ie,n.width=Math.floor(R*ie),n.height=Math.floor(Y*ie),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(F)},this.setViewport=function(R,Y,ie,re){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,Y,ie,re),$e.viewport(z.copy(F).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(B)},this.setScissor=function(R,Y,ie,re){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,Y,ie,re),$e.scissor(te.copy(B).multiplyScalar(G).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){$e.setScissorTest(ge=R)},this.setOpaqueSort=function(R){ue=R},this.setTransparentSort=function(R){ae=R},this.getClearColor=function(R){return R.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(R=!0,Y=!0,ie=!0){let re=0;if(R){let q=!1;if(O!==null){const Ae=O.texture.format;q=Ae===of||Ae===sf||Ae===rf}if(q){const Ae=O.texture.type,we=Ae===Wi||Ae===ts||Ae===Yo||Ae===Ks||Ae===tf||Ae===nf,Ge=Qe.getClearColor(),Be=Qe.getClearAlpha(),et=Ge.r,nt=Ge.g,We=Ge.b;we?(E[0]=et,E[1]=nt,E[2]=We,E[3]=Be,X.clearBufferuiv(X.COLOR,0,E)):(w[0]=et,w[1]=nt,w[2]=We,w[3]=Be,X.clearBufferiv(X.COLOR,0,w))}else re|=X.COLOR_BUFFER_BIT}Y&&(re|=X.DEPTH_BUFFER_BIT),ie&&(re|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",pe,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",Le,!1),Ue.dispose(),ut.dispose(),Ye.dispose(),T.dispose(),ee.dispose(),he.dispose(),Ct.dispose(),j.dispose(),Ve.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",is),oe.removeEventListener("sessionend",Xi),wi.stop()};function pe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const R=Rt.autoReset,Y=Fe.enabled,ie=Fe.autoUpdate,re=Fe.needsUpdate,q=Fe.type;be(),Rt.autoReset=R,Fe.enabled=Y,Fe.autoUpdate=ie,Fe.needsUpdate=re,Fe.type=q}function Le(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function rt(R){const Y=R.target;Y.removeEventListener("dispose",rt),It(Y)}function It(R){qt(R),Ye.remove(R)}function qt(R){const Y=Ye.get(R).programs;Y!==void 0&&(Y.forEach(function(ie){Ve.releaseProgram(ie)}),R.isShaderMaterial&&Ve.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ie,re,q,Ae){Y===null&&(Y=vt);const we=q.isMesh&&q.matrixWorld.determinant()<0,Ge=ea(R,Y,ie,re,q);$e.setMaterial(re,we);let Be=ie.index,et=1;if(re.wireframe===!0){if(Be=xe.getWireframeAttribute(ie),Be===void 0)return;et=2}const nt=ie.drawRange,We=ie.attributes.position;let xt=nt.start*et,At=(nt.start+nt.count)*et;Ae!==null&&(xt=Math.max(xt,Ae.start*et),At=Math.min(At,(Ae.start+Ae.count)*et)),Be!==null?(xt=Math.max(xt,0),At=Math.min(At,Be.count)):We!=null&&(xt=Math.max(xt,0),At=Math.min(At,We.count));const gt=At-xt;if(gt<0||gt===1/0)return;Ct.setup(q,re,Ge,ie,Be);let cn,st=Oe;if(Be!==null&&(cn=me.get(Be),st=ht,st.setIndex(cn)),q.isMesh)re.wireframe===!0?($e.setLineWidth(re.wireframeLinewidth*Pt()),st.setMode(X.LINES)):st.setMode(X.TRIANGLES);else if(q.isLine){let Xe=re.linewidth;Xe===void 0&&(Xe=1),$e.setLineWidth(Xe*Pt()),q.isLineSegments?st.setMode(X.LINES):q.isLineLoop?st.setMode(X.LINE_LOOP):st.setMode(X.LINE_STRIP)}else q.isPoints?st.setMode(X.POINTS):q.isSprite&&st.setMode(X.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)st.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))st.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Xe=q._multiDrawStarts,ii=q._multiDrawCounts,Et=q._multiDrawCount,un=Be?me.get(Be).bytesPerElement:1,ri=Ye.get(re).currentProgram.getUniforms();for(let $t=0;$t<Et;$t++)ri.setValue(X,"_gl_DrawID",$t),st.render(Xe[$t]/un,ii[$t])}else if(q.isInstancedMesh)st.renderInstances(xt,gt,q.count);else if(ie.isInstancedBufferGeometry){const Xe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ii=Math.min(ie.instanceCount,Xe);st.renderInstances(xt,gt,ii)}else st.render(xt,gt)};function yt(R,Y,ie){R.transparent===!0&&R.side===ei&&R.forceSinglePass===!1?(R.side=Tn,R.needsUpdate=!0,rs(R,Y,ie),R.side=wr,R.needsUpdate=!0,rs(R,Y,ie),R.side=ei):rs(R,Y,ie)}this.compile=function(R,Y,ie=null){ie===null&&(ie=R),g=ut.get(ie),g.init(Y),L.push(g),ie.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),R!==ie&&R.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();const re=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let we=0;we<Ae.length;we++){const Ge=Ae[we];yt(Ge,ie,q),re.add(Ge)}else yt(Ae,ie,q),re.add(Ae)}),L.pop(),g=null,re},this.compileAsync=function(R,Y,ie=null){const re=this.compile(R,Y,ie);return new Promise(q=>{function Ae(){if(re.forEach(function(we){Ye.get(we).currentProgram.isReady()&&re.delete(we)}),re.size===0){q(R);return}setTimeout(Ae,10)}mt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Rn=null;function vn(R){Rn&&Rn(R)}function is(){wi.stop()}function Xi(){wi.start()}const wi=new Rg;wi.setAnimationLoop(vn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(R){Rn=R,oe.setAnimationLoop(R),R===null?wi.stop():wi.start()},oe.addEventListener("sessionstart",is),oe.addEventListener("sessionend",Xi),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Y),Y=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,Y,O),g=ut.get(R,L.length),g.init(Y),L.push(g),Ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(Ce),Me=this.localClippingEnabled,fe=Ee.init(this.clippingPlanes,Me),y=Ue.get(R,P.length),y.init(),P.push(y),oe.enabled===!0&&oe.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&Ti(Ae,Y,-1/0,C.sortObjects)}Ti(R,Y,0,C.sortObjects),y.finish(),C.sortObjects===!0&&y.sort(ue,ae),lt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,lt&&Qe.addToRenderList(y,R),this.info.render.frame++,fe===!0&&Ee.beginShadows();const ie=g.state.shadowsArray;Fe.render(ie,R,Y),fe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=y.opaque,q=y.transmissive;if(g.setupLights(),Y.isArrayCamera){const Ae=Y.cameras;if(q.length>0)for(let we=0,Ge=Ae.length;we<Ge;we++){const Be=Ae[we];Cr(re,q,R,Be)}lt&&Qe.render(R);for(let we=0,Ge=Ae.length;we<Ge;we++){const Be=Ae[we];Ar(y,R,Be,Be.viewport)}}else q.length>0&&Cr(re,q,R,Y),lt&&Qe.render(R),Ar(y,R,Y);O!==null&&(N.updateMultisampleRenderTarget(O),N.updateRenderTargetMipmap(O)),R.isScene===!0&&R.onAfterRender(C,R,Y),Ct.resetDefaultState(),b=-1,A=null,L.pop(),L.length>0?(g=L[L.length-1],fe===!0&&Ee.setGlobalState(C.clippingPlanes,g.state.camera)):g=null,P.pop(),P.length>0?y=P[P.length-1]:y=null};function Ti(R,Y,ie,re){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){re&&qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);const we=he.update(R),Ge=R.material;Ge.visible&&y.push(R,we,Ge,ie,qe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){const we=he.update(R),Ge=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qe.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),qe.copy(we.boundingSphere.center)),qe.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ge)){const Be=we.groups;for(let et=0,nt=Be.length;et<nt;et++){const We=Be[et],xt=Ge[We.materialIndex];xt&&xt.visible&&y.push(R,we,xt,ie,qe.z,We)}}else Ge.visible&&y.push(R,we,Ge,ie,qe.z,null)}}const Ae=R.children;for(let we=0,Ge=Ae.length;we<Ge;we++)Ti(Ae[we],Y,ie,re)}function Ar(R,Y,ie,re){const q=R.opaque,Ae=R.transmissive,we=R.transparent;g.setupLightsView(ie),fe===!0&&Ee.setGlobalState(C.clippingPlanes,ie),re&&$e.viewport(z.copy(re)),q.length>0&&Yi(q,Y,ie),Ae.length>0&&Yi(Ae,Y,ie),we.length>0&&Yi(we,Y,ie),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function Cr(R,Y,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[re.id]===void 0&&(g.state.transmissionRenderTarget[re.id]=new ns(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?$o:Wi,minFilter:Jr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));const Ae=g.state.transmissionRenderTarget[re.id],we=re.viewport||z;Ae.setSize(we.z,we.w);const Ge=C.getRenderTarget();C.setRenderTarget(Ae),C.getClearColor(le),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),lt&&Qe.render(ie);const Be=C.toneMapping;C.toneMapping=Er;const et=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),g.setupLightsView(re),fe===!0&&Ee.setGlobalState(C.clippingPlanes,re),Yi(R,ie,re),N.updateMultisampleRenderTarget(Ae),N.updateRenderTargetMipmap(Ae),mt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let We=0,xt=Y.length;We<xt;We++){const At=Y[We],gt=At.object,cn=At.geometry,st=At.material,Xe=At.group;if(st.side===ei&&gt.layers.test(re.layers)){const ii=st.side;st.side=Tn,st.needsUpdate=!0,Qo(gt,ie,re,cn,st,Xe),st.side=ii,st.needsUpdate=!0,nt=!0}}nt===!0&&(N.updateMultisampleRenderTarget(Ae),N.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Ge),C.setClearColor(le,de),et!==void 0&&(re.viewport=et),C.toneMapping=Be}function Yi(R,Y,ie){const re=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Ae=R.length;q<Ae;q++){const we=R[q],Ge=we.object,Be=we.geometry,et=re===null?we.material:re,nt=we.group;Ge.layers.test(ie.layers)&&Qo(Ge,Y,ie,Be,et,nt)}}function Qo(R,Y,ie,re,q,Ae){R.onBeforeRender(C,Y,ie,re,q,Ae),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(C,Y,ie,re,R,Ae),q.transparent===!0&&q.side===ei&&q.forceSinglePass===!1?(q.side=Tn,q.needsUpdate=!0,C.renderBufferDirect(ie,Y,re,q,R,Ae),q.side=wr,q.needsUpdate=!0,C.renderBufferDirect(ie,Y,re,q,R,Ae),q.side=ei):C.renderBufferDirect(ie,Y,re,q,R,Ae),R.onAfterRender(C,Y,ie,re,q,Ae)}function rs(R,Y,ie){Y.isScene!==!0&&(Y=vt);const re=Ye.get(R),q=g.state.lights,Ae=g.state.shadowsArray,we=q.state.version,Ge=Ve.getParameters(R,q.state,Ae,Y,ie),Be=Ve.getProgramCacheKey(Ge);let et=re.programs;re.environment=R.isMeshStandardMaterial?Y.environment:null,re.fog=Y.fog,re.envMap=(R.isMeshStandardMaterial?ee:T).get(R.envMap||re.environment),re.envMapRotation=re.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,et===void 0&&(R.addEventListener("dispose",rt),et=new Map,re.programs=et);let nt=et.get(Be);if(nt!==void 0){if(re.currentProgram===nt&&re.lightsStateVersion===we)return mi(R,Ge),nt}else Ge.uniforms=Ve.getUniforms(R),R.onBeforeCompile(Ge,C),nt=Ve.acquireProgram(Ge,Be),et.set(Be,nt),re.uniforms=Ge.uniforms;const We=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=Ee.uniform),mi(R,Ge),re.needsLights=Zl(R),re.lightsStateVersion=we,re.needsLights&&(We.ambientLightColor.value=q.state.ambient,We.lightProbe.value=q.state.probe,We.directionalLights.value=q.state.directional,We.directionalLightShadows.value=q.state.directionalShadow,We.spotLights.value=q.state.spot,We.spotLightShadows.value=q.state.spotShadow,We.rectAreaLights.value=q.state.rectArea,We.ltc_1.value=q.state.rectAreaLTC1,We.ltc_2.value=q.state.rectAreaLTC2,We.pointLights.value=q.state.point,We.pointLightShadows.value=q.state.pointShadow,We.hemisphereLights.value=q.state.hemi,We.directionalShadowMap.value=q.state.directionalShadowMap,We.directionalShadowMatrix.value=q.state.directionalShadowMatrix,We.spotShadowMap.value=q.state.spotShadowMap,We.spotLightMatrix.value=q.state.spotLightMatrix,We.spotLightMap.value=q.state.spotLightMap,We.pointShadowMap.value=q.state.pointShadowMap,We.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=nt,re.uniformsList=null,nt}function Jo(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=Ol.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function mi(R,Y){const ie=Ye.get(R);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function ea(R,Y,ie,re,q){Y.isScene!==!0&&(Y=vt),N.resetTextureUnits();const Ae=Y.fog,we=re.isMeshStandardMaterial?Y.environment:null,Ge=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Js,Be=(re.isMeshStandardMaterial?ee:T).get(re.envMap||we),et=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,nt=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),We=!!ie.morphAttributes.position,xt=!!ie.morphAttributes.normal,At=!!ie.morphAttributes.color;let gt=Er;re.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(gt=C.toneMapping);const cn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,st=cn!==void 0?cn.length:0,Xe=Ye.get(re),ii=g.state.lights;if(fe===!0&&(Me===!0||R!==A)){const xn=R===A&&re.id===b;Ee.setState(re,R,xn)}let Et=!1;re.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==ii.state.version||Xe.outputColorSpace!==Ge||q.isBatchedMesh&&Xe.batching===!1||!q.isBatchedMesh&&Xe.batching===!0||q.isBatchedMesh&&Xe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Xe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Xe.instancing===!1||!q.isInstancedMesh&&Xe.instancing===!0||q.isSkinnedMesh&&Xe.skinning===!1||!q.isSkinnedMesh&&Xe.skinning===!0||q.isInstancedMesh&&Xe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xe.instancingMorph===!1&&q.morphTexture!==null||Xe.envMap!==Be||re.fog===!0&&Xe.fog!==Ae||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Ee.numPlanes||Xe.numIntersection!==Ee.numIntersection)||Xe.vertexAlphas!==et||Xe.vertexTangents!==nt||Xe.morphTargets!==We||Xe.morphNormals!==xt||Xe.morphColors!==At||Xe.toneMapping!==gt||Xe.morphTargetsCount!==st)&&(Et=!0):(Et=!0,Xe.__version=re.version);let un=Xe.currentProgram;Et===!0&&(un=rs(re,Y,q));let ri=!1,$t=!1,gi=!1;const Dt=un.getUniforms(),Wn=Xe.uniforms;if($e.useProgram(un.program)&&(ri=!0,$t=!0,gi=!0),re.id!==b&&(b=re.id,$t=!0),ri||A!==R){$e.buffers.depth.getReversed()?(ve.copy(R.projectionMatrix),Iv(ve),Uv(ve),Dt.setValue(X,"projectionMatrix",ve)):Dt.setValue(X,"projectionMatrix",R.projectionMatrix),Dt.setValue(X,"viewMatrix",R.matrixWorldInverse);const jn=Dt.map.cameraPosition;jn!==void 0&&jn.setValue(X,Ne.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&Dt.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Dt.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),A!==R&&(A=R,$t=!0,gi=!0)}if(q.isSkinnedMesh){Dt.setOptional(X,q,"bindMatrix"),Dt.setOptional(X,q,"bindMatrixInverse");const xn=q.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Dt.setValue(X,"boneTexture",xn.boneTexture,N))}q.isBatchedMesh&&(Dt.setOptional(X,q,"batchingTexture"),Dt.setValue(X,"batchingTexture",q._matricesTexture,N),Dt.setOptional(X,q,"batchingIdTexture"),Dt.setValue(X,"batchingIdTexture",q._indirectTexture,N),Dt.setOptional(X,q,"batchingColorTexture"),q._colorsTexture!==null&&Dt.setValue(X,"batchingColorTexture",q._colorsTexture,N));const Ai=ie.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&Je.update(q,ie,un),($t||Xe.receiveShadow!==q.receiveShadow)&&(Xe.receiveShadow=q.receiveShadow,Dt.setValue(X,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Wn.envMap.value=Be,Wn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Y.environment!==null&&(Wn.envMapIntensity.value=Y.environmentIntensity),$t&&(Dt.setValue(X,"toneMappingExposure",C.toneMappingExposure),Xe.needsLights&&ta(Wn,gi),Ae&&re.fog===!0&&Re.refreshFogUniforms(Wn,Ae),Re.refreshMaterialUniforms(Wn,re,G,ce,g.state.transmissionRenderTarget[R.id]),Ol.upload(X,Jo(Xe),Wn,N)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Ol.upload(X,Jo(Xe),Wn,N),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Dt.setValue(X,"center",q.center),Dt.setValue(X,"modelViewMatrix",q.modelViewMatrix),Dt.setValue(X,"normalMatrix",q.normalMatrix),Dt.setValue(X,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const xn=re.uniformsGroups;for(let jn=0,bn=xn.length;jn<bn;jn++){const na=xn[jn];j.update(na,un),j.bind(na,un)}}return un}function ta(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Zl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(R,Y,ie){Ye.get(R.texture).__webglTexture=Y,Ye.get(R.depthTexture).__webglTexture=ie;const re=Ye.get(R);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ie===void 0,re.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Y){const ie=Ye.get(R);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ie=0){O=R,k=Y,U=ie;let re=!0,q=null,Ae=!1,we=!1;if(R){const Be=Ye.get(R);if(Be.__useDefaultFramebuffer!==void 0)$e.bindFramebuffer(X.FRAMEBUFFER,null),re=!1;else if(Be.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Be.__hasExternalTextures)N.rebindTextures(R,Ye.get(R.texture).__webglTexture,Ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const We=R.depthTexture;if(Be.__boundDepthTexture!==We){if(We!==null&&Ye.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const et=R.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(we=!0);const nt=Ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(nt[Y])?q=nt[Y][ie]:q=nt[Y],Ae=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?q=Ye.get(R).__webglMultisampledFramebuffer:Array.isArray(nt)?q=nt[ie]:q=nt,z.copy(R.viewport),te.copy(R.scissor),Q=R.scissorTest}else z.copy(F).multiplyScalar(G).floor(),te.copy(B).multiplyScalar(G).floor(),Q=ge;if($e.bindFramebuffer(X.FRAMEBUFFER,q)&&re&&$e.drawBuffers(R,q),$e.viewport(z),$e.scissor(te),$e.setScissorTest(Q),Ae){const Be=Ye.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Be.__webglTexture,ie)}else if(we){const Be=Ye.get(R.texture),et=Y||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Be.__webglTexture,ie||0,et)}b=-1},this.readRenderTargetPixels=function(R,Y,ie,re,q,Ae,we){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ge=Ge[we]),Ge){$e.bindFramebuffer(X.FRAMEBUFFER,Ge);try{const Be=R.texture,et=Be.format,nt=Be.type;if(!ft.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-re&&ie>=0&&ie<=R.height-q&&X.readPixels(Y,ie,re,q,it.convert(et),it.convert(nt),Ae)}finally{const Be=O!==null?Ye.get(O).__webglFramebuffer:null;$e.bindFramebuffer(X.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ie,re,q,Ae,we){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ge=Ge[we]),Ge){const Be=R.texture,et=Be.format,nt=Be.type;if(!ft.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-re&&ie>=0&&ie<=R.height-q){$e.bindFramebuffer(X.FRAMEBUFFER,Ge);const We=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,We),X.bufferData(X.PIXEL_PACK_BUFFER,Ae.byteLength,X.STREAM_READ),X.readPixels(Y,ie,re,q,it.convert(et),it.convert(nt),0);const xt=O!==null?Ye.get(O).__webglFramebuffer:null;$e.bindFramebuffer(X.FRAMEBUFFER,xt);const At=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Nv(X,At,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,We),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ae),X.deleteBuffer(We),X.deleteSync(At),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,ie=0){R.isTexture!==!0&&(Go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1]);const re=Math.pow(2,-ie),q=Math.floor(R.image.width*re),Ae=Math.floor(R.image.height*re),we=Y!==null?Y.x:0,Ge=Y!==null?Y.y:0;N.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,ie,0,0,we,Ge,q,Ae),$e.unbindTexture()},this.copyTextureToTexture=function(R,Y,ie=null,re=null,q=0){R.isTexture!==!0&&(Go("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,R=arguments[1],Y=arguments[2],q=arguments[3]||0,ie=null);let Ae,we,Ge,Be,et,nt,We,xt,At;const gt=R.isCompressedTexture?R.mipmaps[q]:R.image;ie!==null?(Ae=ie.max.x-ie.min.x,we=ie.max.y-ie.min.y,Ge=ie.isBox3?ie.max.z-ie.min.z:1,Be=ie.min.x,et=ie.min.y,nt=ie.isBox3?ie.min.z:0):(Ae=gt.width,we=gt.height,Ge=gt.depth||1,Be=0,et=0,nt=0),re!==null?(We=re.x,xt=re.y,At=re.z):(We=0,xt=0,At=0);const cn=it.convert(Y.format),st=it.convert(Y.type);let Xe;Y.isData3DTexture?(N.setTexture3D(Y,0),Xe=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(N.setTexture2DArray(Y,0),Xe=X.TEXTURE_2D_ARRAY):(N.setTexture2D(Y,0),Xe=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);const ii=X.getParameter(X.UNPACK_ROW_LENGTH),Et=X.getParameter(X.UNPACK_IMAGE_HEIGHT),un=X.getParameter(X.UNPACK_SKIP_PIXELS),ri=X.getParameter(X.UNPACK_SKIP_ROWS),$t=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,gt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,gt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Be),X.pixelStorei(X.UNPACK_SKIP_ROWS,et),X.pixelStorei(X.UNPACK_SKIP_IMAGES,nt);const gi=R.isDataArrayTexture||R.isData3DTexture,Dt=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Wn=Ye.get(R),Ai=Ye.get(Y),xn=Ye.get(Wn.__renderTarget),jn=Ye.get(Ai.__renderTarget);$e.bindFramebuffer(X.READ_FRAMEBUFFER,xn.__webglFramebuffer),$e.bindFramebuffer(X.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let bn=0;bn<Ge;bn++)gi&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ye.get(R).__webglTexture,q,nt+bn),R.isDepthTexture?(Dt&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ye.get(Y).__webglTexture,q,At+bn),X.blitFramebuffer(Be,et,Ae,we,We,xt,Ae,we,X.DEPTH_BUFFER_BIT,X.NEAREST)):Dt?X.copyTexSubImage3D(Xe,q,We,xt,At+bn,Be,et,Ae,we):X.copyTexSubImage2D(Xe,q,We,xt,At+bn,Be,et,Ae,we);$e.bindFramebuffer(X.READ_FRAMEBUFFER,null),$e.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Dt?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Xe,q,We,xt,At,Ae,we,Ge,cn,st,gt.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(Xe,q,We,xt,At,Ae,we,Ge,cn,gt.data):X.texSubImage3D(Xe,q,We,xt,At,Ae,we,Ge,cn,st,gt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,q,We,xt,Ae,we,cn,st,gt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,q,We,xt,gt.width,gt.height,cn,gt.data):X.texSubImage2D(X.TEXTURE_2D,q,We,xt,Ae,we,cn,st,gt);X.pixelStorei(X.UNPACK_ROW_LENGTH,ii),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Et),X.pixelStorei(X.UNPACK_SKIP_PIXELS,un),X.pixelStorei(X.UNPACK_SKIP_ROWS,ri),X.pixelStorei(X.UNPACK_SKIP_IMAGES,$t),q===0&&Y.generateMipmaps&&X.generateMipmap(Xe),$e.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,ie=null,re=null,q=0){return R.isTexture!==!0&&(Go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,re=arguments[1]||null,R=arguments[2],Y=arguments[3],q=arguments[4]||0),Go('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,ie,re,q)},this.initRenderTarget=function(R){Ye.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),$e.unbindTexture()},this.resetState=function(){k=0,U=0,O=null,$e.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Mt._getUnpackColorSpace()}}class j1 extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class X1 extends Cn{constructor(e=null,n=1,r=1,a,l,d,u,h,m=An,_=An,v,x){super(null,d,u,h,m,_,a,l,v,x),this.isDataTexture=!0,this.image={data:e,width:n,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ug extends io{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Hl=new $,Vl=new $,Wm=new Ot,Vo=new lf,Al=new ql,ld=new $,jm=new $;class Y1 extends on{constructor(e=new Gn,n=new Ug){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let a=1,l=n.count;a<l;a++)Hl.fromBufferAttribute(n,a-1),Vl.fromBufferAttribute(n,a),r[a]=r[a-1],r[a]+=Hl.distanceTo(Vl);e.setAttribute("lineDistance",new Ht(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Al.copy(r.boundingSphere),Al.applyMatrix4(a),Al.radius+=l,e.ray.intersectsSphere(Al)===!1)return;Wm.copy(a).invert(),Vo.copy(e.ray).applyMatrix4(Wm);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,m=this.isLineSegments?2:1,_=r.index,x=r.attributes.position;if(_!==null){const S=Math.max(0,d.start),E=Math.min(_.count,d.start+d.count);for(let w=S,y=E-1;w<y;w+=m){const g=_.getX(w),P=_.getX(w+1),L=Cl(this,e,Vo,h,g,P);L&&n.push(L)}if(this.isLineLoop){const w=_.getX(E-1),y=_.getX(S),g=Cl(this,e,Vo,h,w,y);g&&n.push(g)}}else{const S=Math.max(0,d.start),E=Math.min(x.count,d.start+d.count);for(let w=S,y=E-1;w<y;w+=m){const g=Cl(this,e,Vo,h,w,w+1);g&&n.push(g)}if(this.isLineLoop){const w=Cl(this,e,Vo,h,E-1,S);w&&n.push(w)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=a.length;l<d;l++){const u=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function Cl(s,e,n,r,a,l){const d=s.geometry.attributes.position;if(Hl.fromBufferAttribute(d,a),Vl.fromBufferAttribute(d,l),n.distanceSqToSegment(Hl,Vl,ld,jm)>r)return;ld.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(ld);if(!(h<e.near||h>e.far))return{distance:h,point:jm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Xm=new $,Ym=new $;class q1 extends Y1{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let a=0,l=n.count;a<l;a+=2)Xm.fromBufferAttribute(n,a),Ym.fromBufferAttribute(n,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Xm.distanceTo(Ym);e.setAttribute("lineDistance",new Ht(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class es extends Gn{constructor(e=1,n=1,r=1,a=32,l=1,d=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:a,heightSegments:l,openEnded:d,thetaStart:u,thetaLength:h};const m=this;a=Math.floor(a),l=Math.floor(l);const _=[],v=[],x=[],S=[];let E=0;const w=[],y=r/2;let g=0;P(),d===!1&&(e>0&&L(!0),n>0&&L(!1)),this.setIndex(_),this.setAttribute("position",new Ht(v,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(S,2));function P(){const C=new $,V=new $;let k=0;const U=(n-e)/r;for(let O=0;O<=l;O++){const b=[],A=O/l,z=A*(n-e)+e;for(let te=0;te<=a;te++){const Q=te/a,le=Q*h+u,de=Math.sin(le),se=Math.cos(le);V.x=z*de,V.y=-A*r+y,V.z=z*se,v.push(V.x,V.y,V.z),C.set(de,U,se).normalize(),x.push(C.x,C.y,C.z),S.push(Q,1-A),b.push(E++)}w.push(b)}for(let O=0;O<a;O++)for(let b=0;b<l;b++){const A=w[b][O],z=w[b+1][O],te=w[b+1][O+1],Q=w[b][O+1];(e>0||b!==0)&&(_.push(A,z,Q),k+=3),(n>0||b!==l-1)&&(_.push(z,te,Q),k+=3)}m.addGroup(g,k,0),g+=k}function L(C){const V=E,k=new _t,U=new $;let O=0;const b=C===!0?e:n,A=C===!0?1:-1;for(let te=1;te<=a;te++)v.push(0,y*A,0),x.push(0,A,0),S.push(.5,.5),E++;const z=E;for(let te=0;te<=a;te++){const le=te/a*h+u,de=Math.cos(le),se=Math.sin(le);U.x=b*se,U.y=y*A,U.z=b*de,v.push(U.x,U.y,U.z),x.push(0,A,0),k.x=de*.5+.5,k.y=se*.5*A+.5,S.push(k.x,k.y),E++}for(let te=0;te<a;te++){const Q=V+te,le=z+te;C===!0?_.push(le,le+1,Q):_.push(le+1,le,Q),O+=3}m.addGroup(g,O,C===!0?1:2),g+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ff extends es{constructor(e=1,n=1,r=32,a=1,l=!1,d=0,u=Math.PI*2){super(0,e,n,r,a,l,d,u),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:d,thetaLength:u}}static fromJSON(e){return new ff(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kl extends Gn{constructor(e=[],n=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:r,detail:a};const l=[],d=[];u(a),m(r),_(),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(l.slice(),3)),this.setAttribute("uv",new Ht(d,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function u(P){const L=new $,C=new $,V=new $;for(let k=0;k<n.length;k+=3)S(n[k+0],L),S(n[k+1],C),S(n[k+2],V),h(L,C,V,P)}function h(P,L,C,V){const k=V+1,U=[];for(let O=0;O<=k;O++){U[O]=[];const b=P.clone().lerp(C,O/k),A=L.clone().lerp(C,O/k),z=k-O;for(let te=0;te<=z;te++)te===0&&O===k?U[O][te]=b:U[O][te]=b.clone().lerp(A,te/z)}for(let O=0;O<k;O++)for(let b=0;b<2*(k-O)-1;b++){const A=Math.floor(b/2);b%2===0?(x(U[O][A+1]),x(U[O+1][A]),x(U[O][A])):(x(U[O][A+1]),x(U[O+1][A+1]),x(U[O+1][A]))}}function m(P){const L=new $;for(let C=0;C<l.length;C+=3)L.x=l[C+0],L.y=l[C+1],L.z=l[C+2],L.normalize().multiplyScalar(P),l[C+0]=L.x,l[C+1]=L.y,l[C+2]=L.z}function _(){const P=new $;for(let L=0;L<l.length;L+=3){P.x=l[L+0],P.y=l[L+1],P.z=l[L+2];const C=y(P)/2/Math.PI+.5,V=g(P)/Math.PI+.5;d.push(C,1-V)}E(),v()}function v(){for(let P=0;P<d.length;P+=6){const L=d[P+0],C=d[P+2],V=d[P+4],k=Math.max(L,C,V),U=Math.min(L,C,V);k>.9&&U<.1&&(L<.2&&(d[P+0]+=1),C<.2&&(d[P+2]+=1),V<.2&&(d[P+4]+=1))}}function x(P){l.push(P.x,P.y,P.z)}function S(P,L){const C=P*3;L.x=e[C+0],L.y=e[C+1],L.z=e[C+2]}function E(){const P=new $,L=new $,C=new $,V=new $,k=new _t,U=new _t,O=new _t;for(let b=0,A=0;b<l.length;b+=9,A+=6){P.set(l[b+0],l[b+1],l[b+2]),L.set(l[b+3],l[b+4],l[b+5]),C.set(l[b+6],l[b+7],l[b+8]),k.set(d[A+0],d[A+1]),U.set(d[A+2],d[A+3]),O.set(d[A+4],d[A+5]),V.copy(P).add(L).add(C).divideScalar(3);const z=y(V);w(k,A+0,P,z),w(U,A+2,L,z),w(O,A+4,C,z)}}function w(P,L,C,V){V<0&&P.x===1&&(d[L]=P.x-1),C.x===0&&C.z===0&&(d[L]=V/2/Math.PI+.5)}function y(P){return Math.atan2(P.z,-P.x)}function g(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kl(e.vertices,e.indices,e.radius,e.details)}}const Rl=new $,bl=new $,cd=new $,Pl=new ti;class $1 extends Gn{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const a=Math.pow(10,4),l=Math.cos(js*n),d=e.getIndex(),u=e.getAttribute("position"),h=d?d.count:u.count,m=[0,0,0],_=["a","b","c"],v=new Array(3),x={},S=[];for(let E=0;E<h;E+=3){d?(m[0]=d.getX(E),m[1]=d.getX(E+1),m[2]=d.getX(E+2)):(m[0]=E,m[1]=E+1,m[2]=E+2);const{a:w,b:y,c:g}=Pl;if(w.fromBufferAttribute(u,m[0]),y.fromBufferAttribute(u,m[1]),g.fromBufferAttribute(u,m[2]),Pl.getNormal(cd),v[0]=`${Math.round(w.x*a)},${Math.round(w.y*a)},${Math.round(w.z*a)}`,v[1]=`${Math.round(y.x*a)},${Math.round(y.y*a)},${Math.round(y.z*a)}`,v[2]=`${Math.round(g.x*a)},${Math.round(g.y*a)},${Math.round(g.z*a)}`,!(v[0]===v[1]||v[1]===v[2]||v[2]===v[0]))for(let P=0;P<3;P++){const L=(P+1)%3,C=v[P],V=v[L],k=Pl[_[P]],U=Pl[_[L]],O=`${C}_${V}`,b=`${V}_${C}`;b in x&&x[b]?(cd.dot(x[b].normal)<=l&&(S.push(k.x,k.y,k.z),S.push(U.x,U.y,U.z)),x[b]=null):O in x||(x[O]={index0:m[P],index1:m[L],normal:cd.clone()})}}for(const E in x)if(x[E]){const{index0:w,index1:y}=x[E];Rl.fromBufferAttribute(u,w),bl.fromBufferAttribute(u,y),S.push(Rl.x,Rl.y,Rl.z),S.push(bl.x,bl.y,bl.z)}this.setAttribute("position",new Ht(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Xo extends Kl{constructor(e=1,n=0){const r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,l,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Xo(e.radius,e.detail)}}class Gl extends Kl{constructor(e=1,n=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Gl(e.radius,e.detail)}}class Wl extends Gn{constructor(e=.5,n=1,r=32,a=1,l=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:r,phiSegments:a,thetaStart:l,thetaLength:d},r=Math.max(3,r),a=Math.max(1,a);const u=[],h=[],m=[],_=[];let v=e;const x=(n-e)/a,S=new $,E=new _t;for(let w=0;w<=a;w++){for(let y=0;y<=r;y++){const g=l+y/r*d;S.x=v*Math.cos(g),S.y=v*Math.sin(g),h.push(S.x,S.y,S.z),m.push(0,0,1),E.x=(S.x/n+1)/2,E.y=(S.y/n+1)/2,_.push(E.x,E.y)}v+=x}for(let w=0;w<a;w++){const y=w*(r+1);for(let g=0;g<r;g++){const P=g+y,L=P,C=P+r+1,V=P+r+2,k=P+1;u.push(L,C,k),u.push(C,V,k)}}this.setIndex(u),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class jl extends Gn{constructor(e=1,n=32,r=16,a=0,l=Math.PI*2,d=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:a,phiLength:l,thetaStart:d,thetaLength:u},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const h=Math.min(d+u,Math.PI);let m=0;const _=[],v=new $,x=new $,S=[],E=[],w=[],y=[];for(let g=0;g<=r;g++){const P=[],L=g/r;let C=0;g===0&&d===0?C=.5/n:g===r&&h===Math.PI&&(C=-.5/n);for(let V=0;V<=n;V++){const k=V/n;v.x=-e*Math.cos(a+k*l)*Math.sin(d+L*u),v.y=e*Math.cos(d+L*u),v.z=e*Math.sin(a+k*l)*Math.sin(d+L*u),E.push(v.x,v.y,v.z),x.copy(v).normalize(),w.push(x.x,x.y,x.z),y.push(k+C,1-L),P.push(m++)}_.push(P)}for(let g=0;g<r;g++)for(let P=0;P<n;P++){const L=_[g][P+1],C=_[g][P],V=_[g+1][P],k=_[g+1][P+1];(g!==0||d>0)&&S.push(L,C,k),(g!==r-1||h<Math.PI)&&S.push(C,V,k)}this.setIndex(S),this.setAttribute("position",new Ht(E,3)),this.setAttribute("normal",new Ht(w,3)),this.setAttribute("uv",new Ht(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ll extends io{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new ot(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_g,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class kg extends on{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class K1 extends kg{constructor(e,n,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const ud=new Ot,qm=new $,$m=new $;class Z1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uf,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;qm.setFromMatrixPosition(e.matrixWorld),n.position.copy(qm),$m.setFromMatrixPosition(e.target.matrixWorld),n.lookAt($m),n.updateMatrixWorld(),ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Q1 extends Z1{constructor(){super(new bg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Km extends kg{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Q1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class J1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Zm();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Zm(){return performance.now()}const Qm=new Ot;class eE{constructor(e,n,r=0,a=1/0){this.ray=new lf(e,n),this.near=r,this.far=a,this.camera=null,this.layers=new cf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Qm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qm),this}intersectObject(e,n=!0,r=[]){return Zd(e,this,r,n),r.sort(Jm),r}intersectObjects(e,n=!0,r=[]){for(let a=0,l=e.length;a<l;a++)Zd(e[a],this,r,n);return r.sort(Jm),r}}function Jm(s,e){return s.distance-e.distance}function Zd(s,e,n,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let d=0,u=l.length;d<u;d++)Zd(l[d],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jd);const eg=1976360,tE=6208693,Xr=3.25;class nE{constructor(e,n,r={}){hr(this,"_onResize",()=>{if(!this.container||!this.renderer||!this.camera)return;const e=this.container.clientWidth,n=this.container.clientHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n)});hr(this,"_onPointerDown",e=>{this.isDragging=!0,this.dragMoved=!1,this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY});hr(this,"_onPointerMove",e=>{var r,a;const n=this.renderer.domElement.getBoundingClientRect();if(this.pointer.x=(e.clientX-n.left)/n.width*2-1,this.pointer.y=-((e.clientY-n.top)/n.height)*2+1,this.isDragging){const l=e.clientX-this.lastPointer.x,d=e.clientY-this.lastPointer.y;(Math.abs(l)>2||Math.abs(d)>2)&&(this.dragMoved=!0),this.rotTarget.y+=l*.0075,this.rotTarget.x=pr.clamp(this.rotTarget.x+d*.0065,-1.15,1.15),this.rotVelocity.y=l*9e-4,this.rotVelocity.x=d*7e-4,this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY}if(this.started){this.raycaster.setFromCamera(this.pointer,this.camera);const l=this.raycaster.intersectObjects(this.beaconMeshes,!1),d=l.length>0?l[0].object.userData.zoneId:null;d!==this.hoveredZoneId&&(this.hoveredZoneId=d,this.renderer.domElement.style.cursor=d?"pointer":this.isDragging?"grabbing":"grab",(a=(r=this.callbacks).onHoverZone)==null||a.call(r,d))}});hr(this,"_onPointerUp",()=>{this.isDragging=!1,this.started&&!this.hoveredZoneId&&(this.renderer.domElement.style.cursor="grab")});hr(this,"_onWheel",e=>{this.started&&(this.cameraDistTarget=pr.clamp(this.cameraDistTarget+e.deltaY*.005,6.4,14.5))});hr(this,"_onClick",()=>{var n,r;if(!this.started||this.dragMoved)return;this.raycaster.setFromCamera(this.pointer,this.camera);const e=this.raycaster.intersectObjects(this.beaconMeshes,!1);if(e.length>0){const a=e[0].object.userData.zoneId;this.focusZone(a),(r=(n=this.callbacks).onSelectZone)==null||r.call(n,a)}});hr(this,"_animate",()=>{this._raf=requestAnimationFrame(this._animate);const e=Math.min(this.clock.getDelta(),.05),n=this.clock.getElapsedTime();this.rotTarget.y+=e*.28,this.rotTarget.x=.24+Math.sin(n*.4)*.14;const r=1-Math.exp(-6.5*e);this.rotCurrent.x=pr.lerp(this.rotCurrent.x,this.rotTarget.x,r),this.rotCurrent.y=pr.lerp(this.rotCurrent.y,this.rotTarget.y,r),this.planetGroup.rotation.x=this.rotCurrent.x,this.planetGroup.rotation.y=this.rotCurrent.y,this.cloudsGroup.rotation.y=n*.065,this.cloudsGroup.rotation.x=Math.sin(n*.18)*.08,this.debrisGroup.rotation.y=-n*.04,this.floatingChips.forEach(l=>{l.mesh.position.y=l.baseY+Math.sin(n*l.speed+l.phase)*.16,l.mesh.rotation.x+=e*.22,l.mesh.rotation.z+=e*.16}),this.foamGroup.rotation.z=n*.014;const a=1-Math.exp(-5*e);this.cameraDistCurrent=pr.lerp(this.cameraDistCurrent,this.cameraDistTarget,a),this.camera.position.z=this.cameraDistCurrent,this.camera.position.y=.2,this.camera.lookAt(0,0,0),this.renderer.render(this.scene,this.camera)});this.container=e,this.zones=n,this.callbacks=r,this.scene=new j1,this.scene.background=new ot(tE),this.clock=new J1,this.raycaster=new eE,this.pointer=new _t(-99,-99),this.worldPivot=new _n,this.planetGroup=new _n,this.cloudsGroup=new _n,this.foamGroup=new _n,this.debrisGroup=new _n,this.worldPivot.add(this.planetGroup),this.worldPivot.add(this.cloudsGroup),this.worldPivot.add(this.debrisGroup),this.scene.add(this.worldPivot),this.scene.add(this.foamGroup),this.started=!1,this.rotTarget={x:.24,y:.4},this.rotCurrent={x:.24,y:.4},this.cameraDistTarget=11.4,this.cameraDistCurrent=12,this.hoveredZoneId=null,this.activeZoneId=null,this.beaconMeshes=[],this.beaconGroups=[],this.floatingChips=[],this.toonGradient=this._createToonGradient(),this.inkMat=new Kr({color:eg,side:Tn}),this.edgeMat=new Ug({color:eg,transparent:!0,opacity:.85}),this._init()}_createToonGradient(){const e=new Uint8Array([105,118,120,255,165,178,172,255,222,226,218,255,255,255,250,255]),n=new X1(e,4,1,ni);return n.minFilter=An,n.magFilter=An,n.generateMipmaps=!1,n.needsUpdate=!0,n}_toonMat(e){return new Ll({color:e,gradientMap:this.toonGradient})}_addInkOutline(e,n=1.055){const r=new Tt(e.geometry,this.inkMat);return r.scale.setScalar(n),e.add(r),r}_addEdgeLines(e,n=24){const r=new $1(e.geometry,n),a=new q1(r,this.edgeMat);return e.add(a),a}_continentHeight(e,n,r){const a=Math.sin(e*1.9+.4)*Math.cos(n*1.6-.3)*Math.sin(r*1.8+.9),l=Math.sin(e*3.8-r*2.7)*Math.cos(n*3.5+e*1.4)*.45,d=Math.cos(r*5.2+n*4.1)*.16,u=a+l+d,h=e+.38,m=n-.18,_=r-.88,v=Math.sqrt(h*h+m*m+_*_),x=v<.62?(.62-v)*-1.45:0;return u+x}_surfacePoint(e,n=0){const r=e.clone().normalize(),a=this._continentHeight(r.x,r.y,r.z),l=a>-.14?Math.max(.05,Math.min(.42,(a+.14)*.68)):-.08,d=Xr+l+n;return{point:r.multiplyScalar(d),normal:r.clone().normalize(),landLift:l,raw:a}}_orientOnSphere(e,n,r=0,a=0){const l=n.clone().normalize(),{point:d}=this._surfacePoint(l,r);e.position.copy(d);const u=new $(0,1,0),h=new no().setFromUnitVectors(u,l);e.quaternion.copy(h),a!==0&&e.rotateY(a)}_init(){const e=this.container.clientWidth,n=this.container.clientHeight;this.renderer=new W1({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setSize(e,n),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=Vn,this.container.appendChild(this.renderer.domElement),this.camera=new Jn(40,e/n,.1,120),this.camera.position.set(0,.35,this.cameraDistCurrent),this._buildLights(),this._buildPlanetTerrain(),this._buildOceanAndFoam(),this._buildVillageBuildings(),this._buildStylizedTrees(),this._buildCloudsAndShards(),this._buildBackdropSeaRings(),window.addEventListener("resize",this._onResize),this._animate()}_buildLights(){const e=new K1(16187387,3894893,1.05);this.scene.add(e);const n=new Km(16776168,1.55);n.position.set(7.5,9.5,10),this.scene.add(n);const r=new Km(10217439,.65);r.position.set(-8,-4,-6),this.scene.add(r)}_buildPlanetTerrain(){const e=new Xo(Xr,34),n=e.attributes.position,r=[],a=new ot("#3b8a4b"),l=new ot("#5ab35b"),d=new ot("#e2d3aa"),u=new ot("#e9faf6"),h=new ot("#b8a682"),m=new ot("#6f7e84"),_=new ot("#e27a43"),v=(w,y,g)=>{const P=pr.clamp((g-w)/(y-w),0,1);return P*P*(3-2*P)},x=new $;for(let w=0;w<n.count;w++){x.fromBufferAttribute(n,w).normalize();const y=this._continentHeight(x.x,x.y,x.z);let g=-.14;const P=new ot;if(y<=-.15)g=-.22,P.copy(d).multiplyScalar(.72);else{const C=v(-.15,.34,y);g=pr.lerp(-.04,.38,C),P.copy(d);const V=v(-.02,.14,y);P.lerp(a,V);const k=v(.1,.28,y);P.lerp(l,k);const U=v(-.14,-.09,y)*(1-v(-.09,-.03,y));P.lerp(u,U*.72),x.x<-.58&&x.y>-.2&&x.y<.35?P.lerp(_,v(.18,.36,y)):P.lerp(h,v(.36,.56,y));const O=Math.abs(x.y-.26-Math.sin(x.x*2.5)*.12);y>.04&&x.x>-.15&&P.lerp(m,1-v(.055,.095,O))}const L=Xr+g;n.setXYZ(w,x.x*L,x.y*L,x.z*L),r.push(P.r,P.g,P.b)}e.setAttribute("color",new Ht(r,3)),e.computeVertexNormals();const S=new Ll({vertexColors:!0,gradientMap:this.toonGradient}),E=new Tt(e,S);this.planetGroup.add(E),this._addInkOutline(E,1.015)}_buildOceanAndFoam(){const e=new jl(Xr+.015,64,48),n=new Ll({color:4954269,gradientMap:this.toonGradient,transparent:!0,opacity:.94}),r=new Tt(e,n);this.planetGroup.add(r);const a=new Kr({color:15137783,side:ei,transparent:!0,opacity:.58});for(let l=0;l<12;l++){const d=.26+Math.random()*.28,u=new Tt(new Zo(d,.032),a),h=new $(-.38+(Math.random()-.5)*.65,.16+(Math.random()-.5)*.45,.88).normalize();u.position.copy(h.multiplyScalar(Xr+.028)),u.quaternion.setFromUnitVectors(new $(0,0,1),h.clone().normalize()),u.rotateZ((Math.random()-.5)*.5),this.planetGroup.add(u)}}_buildHouse({wallColor:e="#eceee8",roofColor:n="#a66558",w:r=.42,h:a=.34,d:l=.48,tall:d=!1}){const u=new _n,h=new Tt(new pi(r,d?a*1.45:a,l),this._toonMat(e)),m=d?a*1.45:a;if(h.position.y=m/2,this._addEdgeLines(h,22),u.add(h),d){const v=new Tt(new pi(r+.06,.08,l+.06),this._toonMat(n));v.position.y=m+.04,this._addEdgeLines(v,22),u.add(v)}else{const v=new Tt(new ff(Math.max(r,l)*.82,.24,4),this._toonMat(n));v.position.y=m+.11,v.rotation.y=Math.PI/4,this._addEdgeLines(v,22),u.add(v)}const _=new Kr({color:2503221});for(let v=-1;v<=1;v+=2){const x=new Tt(new pi(.08,.09,.02),_);x.position.set(v*(r*.22),m*.56,l/2+.006),u.add(x)}return u}_buildSilo(){const e=new _n,n=new Tt(new es(.18,.18,.62,12),this._toonMat("#e07339"));n.position.y=.31,this._addInkOutline(n,1.07),e.add(n);const r=new Tt(new jl(.18,12,8,0,Math.PI*2,0,Math.PI/2),this._toonMat("#f29c5f"));return r.position.y=.62,this._addInkOutline(r,1.07),e.add(r),e}_buildTower(){const e=new _n,n=new Tt(new es(.022,.06,.92,6),this._toonMat("#4a5c60"));n.position.y=.46,this._addEdgeLines(n,18),e.add(n);const r=new Tt(new pi(.28,.04,.04),this._toonMat("#df733b"));return r.position.y=.72,this._addEdgeLines(r,18),e.add(r),e}_buildVillageBuildings(){[{dir:[.22,.95,.16],wall:"#f0f1ea",roof:"#8d7569",w:.46,h:.36,d:.5,tall:!1},{dir:[.52,.82,.12],wall:"#f3c6b5",roof:"#c86a4c",w:.42,h:.34,d:.42,tall:!1},{dir:[-.28,.92,.25],wall:"#e4e8e2",roof:"#5a6b70",w:.44,h:.42,d:.46,tall:!0},{dir:[.85,.34,.38],wall:"#e6eadf",roof:"#697a7e",w:.5,h:.38,d:.42,tall:!0},{dir:[.78,-.18,-.56],wall:"#eddccf",roof:"#c26142",w:.46,h:.36,d:.44,tall:!1},{dir:[.42,-.46,.78],wall:"#eff0e8",roof:"#8e7872",w:.48,h:.38,d:.44,tall:!1},{dir:[-.66,.55,.48],wall:"#e6e8df",roof:"#5f7378",w:.52,h:.4,d:.48,tall:!0},{dir:[-.88,-.25,.34],wall:"#f1d5c5",roof:"#cc603c",w:.42,h:.35,d:.42,tall:!1},{dir:[-.15,.62,-.76],wall:"#e7e8e0",roof:"#6d7c82",w:.46,h:.38,d:.44,tall:!0},{dir:[.18,-.82,-.52],wall:"#f4e3c8",roof:"#d1783c",w:.42,h:.34,d:.42,tall:!1},{dir:[-.46,-.72,-.52],wall:"#dfe6e0",roof:"#5d6e70",w:.45,h:.36,d:.42,tall:!0},{dir:[.58,.52,-.62],wall:"#f2ece1",roof:"#a86452",w:.42,h:.35,d:.42,tall:!1}].forEach((_,v)=>{const x=new $(..._.dir),S=this._buildHouse({wallColor:_.wall,roofColor:_.roof,w:_.w,h:_.h,d:_.d,tall:_.tall});this._orientOnSphere(S,x,-.02,v*.65),this.planetGroup.add(S)}),[[-.94,.14,.25],[-.91,-.05,.35]].forEach(_=>{const v=this._buildSilo();this._orientOnSphere(v,new $(..._),-.03),this.planetGroup.add(v)}),[[.62,.28,.72],[-.58,.7,-.35],[.05,-.92,.34]].forEach(_=>{const v=this._buildTower();this._orientOnSphere(v,new $(..._),-.03),this.planetGroup.add(v)});const a=new _n,l=this._toonMat("#c84637"),d=new pi(.06,.42,.06),u=new Tt(d,l);u.position.set(-.14,.21,0);const h=new Tt(d,l);h.position.set(.14,.21,0);const m=new Tt(new pi(.42,.07,.08),l);m.position.y=.4,this._addEdgeLines(m,20),a.add(u,h,m),this._orientOnSphere(a,new $(-.08,.56,.82),-.01,.3),this.planetGroup.add(a)}_buildStylizedTree(e=1,n="#4b9e56"){const r=new _n,a=new Tt(new es(.035*e,.055*e,.28*e,6),this._toonMat("#6f5846"));a.position.y=.14*e,this._addInkOutline(a,1.15),r.add(a);const l=this._toonMat(n);return[[0,.36,0,.2],[.12,.3,.08,.14],[-.12,.31,-.05,.15],[.03,.46,-.06,.13]].forEach(([u,h,m,_])=>{const v=new Tt(new Xo(_*e,1),l);v.position.set(u*e,h*e,m*e),this._addInkOutline(v,1.09),r.add(v)}),r}_buildStylizedTrees(){const e=["#3e8949","#52a357","#67b763","#357444"];let n=42;const r=()=>(n=n*16807%2147483647,(n-1)/2147483646);let a=0,l=0;for(;a<85&&l<420;){l++;const d=r()*2-1,u=r()*Math.PI*2,h=Math.sqrt(1-d*d),m=new $(h*Math.cos(u),d,h*Math.sin(u));if(this._surfacePoint(m).raw>.04){const v=this._buildStylizedTree(.65+r()*.72,e[Math.floor(r()*e.length)]);this._orientOnSphere(v,m,-.04,r()*Math.PI*2),this.planetGroup.add(v),a++}}}_buildCloudsAndShards(){const e=this._toonMat("#f7faf7"),n=this._toonMat("#b8c4c2");for(let r=0;r<9;r++){const a=new _n;[[0,0,0,.34],[.26,-.04,.04,.24],[-.25,-.03,-.02,.22]].forEach(([_,v,x,S])=>{const E=new Tt(new Xo(S,1),e);E.position.set(_,v,x),E.scale.set(1.25,.72,.9),this._addInkOutline(E,1.07),a.add(E)});const d=r/9*Math.PI*2,u=(Math.random()-.5)*2.1,h=Xr+.95+Math.random()*.65,m=new $(Math.cos(d)*Math.cos(u*.55),Math.sin(u*.55),Math.sin(d)*Math.cos(u*.55)).normalize();a.position.copy(m.multiplyScalar(h)),a.quaternion.setFromUnitVectors(new $(0,1,0),m.clone().normalize()),this.cloudsGroup.add(a)}for(let r=0;r<12;r++){const a=new Tt(new Gl(.14+Math.random()*.16,0),r%3===0?e:n);a.scale.set(1.4,.55,.9),this._addEdgeLines(a,18);const l=r/12*Math.PI*2+.25,d=Xr+1.55+Math.random()*1.15;a.position.set(Math.cos(l)*d,(Math.random()-.5)*4.5,Math.sin(l)*d),a.rotation.set(Math.random(),Math.random(),Math.random()),this.debrisGroup.add(a),this.floatingChips.push({mesh:a,baseY:a.position.y,phase:Math.random()*Math.PI*2,speed:.7+Math.random()*.8})}}_buildBackdropSeaRings(){const e=new Kr({color:12514027,side:ei,transparent:!0,opacity:.42});for(let n=0;n<24;n++){const r=.08+Math.random()*.22,a=new Tt(new Wl(r,r+.045,16),e);a.position.set((Math.random()-.5)*18,(Math.random()-.5)*10,-2.5-Math.random()*4),this.foamGroup.add(a)}}_buildZoneBeacons(){this.zones.forEach(e=>{const n=new _n,r=new $(...e.dir).normalize(),a=new Tt(new es(.025,.025,.62,8),this._toonMat("#1e2828"));a.position.y=.31,n.add(a);const l=new Tt(new Gl(.24,0),new Ll({color:e.color,gradientMap:this.toonGradient,emissive:e.color,emissiveIntensity:.25}));l.position.y=.74,l.userData={zoneId:e.id},this._addEdgeLines(l,18),this._addInkOutline(l,1.12),n.add(l);const d=new Tt(new Wl(.18,.26,20),new Kr({color:e.color,side:ei,transparent:!0,opacity:.9}));d.rotation.x=-Math.PI/2,d.position.y=.06,n.add(d),this._orientOnSphere(n,r,.05),this.planetGroup.add(n),this.beaconMeshes.push(l),this.beaconGroups.push({zoneId:e.id,group:n,gem:l,baseRing:d,baseGemY:.74})})}start(){this.started=!0,this.rotTarget.y+=1.15,this.rotTarget.x=.22,this.cameraDistTarget=9}focusZone(e){const n=this.zones.find(d=>d.id===e);if(!n)return;this.activeZoneId=e;const r=new $(...n.dir).normalize(),a=-Math.atan2(r.x,r.z),l=Math.asin(pr.clamp(r.y,-.92,.92));this.rotTarget.y=a,this.rotTarget.x=l,this.rotVelocity.x=0,this.rotVelocity.y=0,this.cameraDistTarget=8.1}clearActiveZone(){this.activeZoneId=null,this.started&&(this.cameraDistTarget=9)}dispose(){var n,r;cancelAnimationFrame(this._raf),window.removeEventListener("resize",this._onResize);const e=(n=this.renderer)==null?void 0:n.domElement;e&&(e.removeEventListener("pointerdown",this._onPointerDown),e.removeEventListener("wheel",this._onWheel),e.removeEventListener("click",this._onClick)),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),(r=this.renderer)==null||r.dispose()}}/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Fg=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=dt.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:d,...u},h)=>dt.createElement("svg",{ref:h,...rE,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:Fg("lucide",a),...u},[...d.map(([m,_])=>dt.createElement(m,_)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=(s,e)=>{const n=dt.forwardRef(({className:r,...a},l)=>dt.createElement(sE,{ref:l,iconNode:e,className:Fg(`lucide-${iE(s)}`,r),...a}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=Yt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=Yt("Briefcase",[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=Yt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=Yt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=Yt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=Yt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=Yt("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dl=Yt("Github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=Yt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=Yt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=Yt("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=Yt("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=Yt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=Yt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=Yt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=Yt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=Yt("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=Yt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=Yt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=Yt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function EE({isWalking:s=!1,isTalking:e=!1,isPresenting:n=!1,direction:r=1,gaze:a={x:0,y:0}}){const l=Math.max(-3.2,Math.min(3.2,a.x*3.2)),d=Math.max(-2.2,Math.min(2.2,a.y*2.2));return D.jsxs("div",{className:["rig-root",s?"rig-walking":"rig-idle",n?"rig-presenting":"",e?"rig-talking":""].filter(Boolean).join(" "),style:{"--facing":r},children:[D.jsx("div",{className:"rig-shadow"}),D.jsxs("svg",{className:"rig-svg",viewBox:"0 0 320 470","aria-label":"Varnit Sharma walking anime guide",children:[D.jsxs("defs",{children:[D.jsxs("linearGradient",{id:"vSkin",x1:"0",y1:"0",x2:"1",y2:"1",children:[D.jsx("stop",{offset:"0%",stopColor:"#f4c39b"}),D.jsx("stop",{offset:"65%",stopColor:"#e2a378"}),D.jsx("stop",{offset:"100%",stopColor:"#c57f55"})]}),D.jsxs("linearGradient",{id:"vJacket",x1:"0",y1:"0",x2:"1",y2:"0.85",children:[D.jsx("stop",{offset:"0%",stopColor:"#ef5b3f"}),D.jsx("stop",{offset:"52%",stopColor:"#d13e26"}),D.jsx("stop",{offset:"100%",stopColor:"#992718"})]}),D.jsxs("linearGradient",{id:"vJacketShade",x1:"0",y1:"0",x2:"1",y2:"1",children:[D.jsx("stop",{offset:"0%",stopColor:"#c63720"}),D.jsx("stop",{offset:"100%",stopColor:"#862113"})]}),D.jsxs("linearGradient",{id:"vPants",x1:"0",y1:"0",x2:"1",y2:"0",children:[D.jsx("stop",{offset:"0%",stopColor:"#3c474f"}),D.jsx("stop",{offset:"100%",stopColor:"#222a30"})]}),D.jsxs("linearGradient",{id:"vHair",x1:"0",y1:"0",x2:"0.5",y2:"1",children:[D.jsx("stop",{offset:"0%",stopColor:"#5e3c2d"}),D.jsx("stop",{offset:"55%",stopColor:"#3b241a"}),D.jsx("stop",{offset:"100%",stopColor:"#22140e"})]})]}),D.jsxs("g",{className:"rig-flip-wrap",children:[D.jsxs("g",{className:"rig-bag",stroke:"#231c18",strokeWidth:"3.5",strokeLinejoin:"round",children:[D.jsx("rect",{x:"92",y:"198",width:"44",height:"86",rx:"14",fill:"#2c3a44"}),D.jsx("rect",{x:"96",y:"218",width:"36",height:"12",rx:"4",fill:"#f1be48",strokeWidth:"2.5"}),D.jsx("path",{d:"M96 254 L132 254",stroke:"#455866",strokeWidth:"3"})]}),D.jsxs("g",{className:"rig-leg-back",stroke:"#231c18",strokeWidth:"3.6",strokeLinejoin:"round",strokeLinecap:"round",children:[D.jsx("path",{d:"M138 308 L170 308 L168 416 L134 416 Z",fill:"#262f36"}),D.jsx("rect",{x:"132",y:"406",width:"38",height:"13",rx:"5",fill:"#1c2328"}),D.jsx("path",{d:"M128 418 L172 418 Q186 418 186 432 Q186 440 176 440 L128 440 Q122 440 124 428 Z",fill:"#f6f3ea"}),D.jsx("path",{d:"M130 432 L183 432",stroke:"#d13e26",strokeWidth:"4"})]}),D.jsxs("g",{className:"rig-arm-back",stroke:"#231c18",strokeWidth:"3.6",strokeLinejoin:"round",strokeLinecap:"round",children:[D.jsx("path",{d:"M122 204 Q100 248 96 294 L120 298 Q128 260 140 222 Z",fill:"url(#vJacketShade)"}),D.jsx("path",{d:"M96 284 L122 288",stroke:"#f7f4eb",strokeWidth:"5.5"}),D.jsx("circle",{cx:"108",cy:"306",r:"12.5",fill:"url(#vSkin)"})]}),D.jsxs("g",{className:"rig-leg-front",stroke:"#231c18",strokeWidth:"3.6",strokeLinejoin:"round",strokeLinecap:"round",children:[D.jsx("path",{d:"M164 308 L198 308 L200 416 L166 416 Z",fill:"url(#vPants)"}),D.jsx("rect",{x:"164",y:"406",width:"38",height:"13",rx:"5",fill:"#222a30"}),D.jsx("path",{d:"M162 418 L206 418 Q222 418 222 432 Q222 440 212 440 L162 440 Q156 440 158 428 Z",fill:"#f8f5ec"}),D.jsx("path",{d:"M164 432 L219 432",stroke:"#d13e26",strokeWidth:"4"}),D.jsx("path",{d:"M180 418 L188 425 M194 418 L201 425",stroke:"#231c18",strokeWidth:"2.4"})]}),D.jsxs("g",{className:"rig-torso",children:[D.jsxs("g",{stroke:"#231c18",strokeWidth:"3.6",strokeLinejoin:"round",children:[D.jsx("path",{d:"M118 190 Q164 176 208 192 L220 318 Q166 330 112 316 Z",fill:"url(#vJacket)"}),D.jsx("path",{d:"M122 194 Q146 184 162 186 L154 316 Q128 316 116 310 Z",fill:"rgba(255,245,212,0.22)",stroke:"none"}),D.jsx("path",{d:"M142 180 Q168 196 192 180 L190 202 Q168 214 146 202 Z",fill:"#f8f5ec"}),D.jsx("path",{d:"M165 202 L179 202 L182 322 L166 322 Z",fill:"#f8f5ec"}),D.jsx("circle",{cx:"174",cy:"226",r:"4",fill:"#f3c14b",strokeWidth:"2.2"}),D.jsx("circle",{cx:"174",cy:"254",r:"4",fill:"#f3c14b",strokeWidth:"2.2"}),D.jsx("circle",{cx:"175",cy:"282",r:"4",fill:"#f3c14b",strokeWidth:"2.2"}),D.jsx("path",{d:"M114 303 Q166 314 218 304",stroke:"#f8f5ec",strokeWidth:"5.5",fill:"none"}),D.jsx("path",{d:"M138 188 Q144 236 130 282",stroke:"#2c3a44",strokeWidth:"9",strokeLinecap:"round",fill:"none"})]}),D.jsxs("g",{className:"rig-arm-front",stroke:"#231c18",strokeWidth:"3.6",strokeLinejoin:"round",strokeLinecap:"round",children:[D.jsx("path",{d:"M196 198 Q226 232 232 276 Q233 288 216 292 Q204 268 190 228 Z",fill:"url(#vJacket)"}),D.jsx("path",{d:"M206 276 L232 272",stroke:"#f8f5ec",strokeWidth:"5.5"}),D.jsxs("g",{transform:"translate(222, 298)",children:[D.jsx("ellipse",{cx:"0",cy:"0",rx:"12.5",ry:"13.5",fill:"url(#vSkin)"}),D.jsx("path",{d:"M-5 0 L-6 9 M1 2 L1 10 M6 0 L7 8",stroke:"#9e6240",strokeWidth:"1.5",opacity:"0.55"})]})]}),D.jsxs("g",{className:"rig-head",style:{transform:`translate(${l*.5}px, ${d*.4}px)`},children:[D.jsx("rect",{x:"152",y:"158",width:"28",height:"28",rx:"9",fill:"url(#vSkin)",stroke:"#231c18",strokeWidth:"3.6"}),D.jsx("ellipse",{cx:"166",cy:"171",rx:"12",ry:"5",fill:"rgba(140,80,50,0.22)"}),D.jsx("circle",{cx:"116",cy:"126",r:"12",fill:"#e2a378",stroke:"#231c18",strokeWidth:"3.6"}),D.jsx("path",{d:"M114 122 Q119 126 115 131",stroke:"#a66946",strokeWidth:"2",fill:"none"}),D.jsx("path",{d:"M118 110 Q120 62 168 62 Q216 62 216 112 Q216 166 168 176 Q118 166 118 110 Z",fill:"url(#vSkin)",stroke:"#231c18",strokeWidth:"3.6"}),D.jsx("ellipse",{cx:"142",cy:"140",rx:"9",ry:"4.5",fill:"rgba(229,112,88,0.22)"}),D.jsx("ellipse",{cx:"202",cy:"140",rx:"8",ry:"4.5",fill:"rgba(229,112,88,0.22)"}),D.jsxs("g",{className:"rig-eyes",children:[D.jsx("ellipse",{cx:"152",cy:"122",rx:"9.5",ry:"11.5",fill:"#ffffff",stroke:"#231c18",strokeWidth:"2.4"}),D.jsx("ellipse",{cx:"195",cy:"122",rx:"8.8",ry:"11.2",fill:"#ffffff",stroke:"#231c18",strokeWidth:"2.4"}),D.jsxs("g",{style:{transform:`translate(${l*.78}px, ${d*.78}px)`},children:[D.jsx("ellipse",{cx:"154",cy:"123",rx:"5.8",ry:"7.2",fill:"#2c1d18"}),D.jsx("ellipse",{cx:"196.5",cy:"123",rx:"5.4",ry:"7",fill:"#2c1d18"}),D.jsx("circle",{cx:"156",cy:"119.5",r:"2.4",fill:"#ffffff"}),D.jsx("circle",{cx:"198",cy:"119.5",r:"2.3",fill:"#ffffff"})]})]}),D.jsx("path",{d:"M140 104 Q152 98 164 103",fill:"none",stroke:"#3b241a",strokeWidth:"3.8",strokeLinecap:"round"}),D.jsx("path",{d:"M184 103 Q195 98 205 104",fill:"none",stroke:"#3b241a",strokeWidth:"3.8",strokeLinecap:"round"}),D.jsx("path",{d:"M178 131 Q182 137 176 140",fill:"none",stroke:"#a66946",strokeWidth:"2",strokeLinecap:"round"}),e?D.jsx("ellipse",{className:"rig-mouth-talk",cx:"175",cy:"153",rx:"8.5",ry:"6",fill:"#a63c32",stroke:"#231c18",strokeWidth:"2.6"}):D.jsx("path",{d:"M162 151 Q175 162 187 151",fill:"none",stroke:"#231c18",strokeWidth:"3.2",strokeLinecap:"round"}),D.jsxs("g",{className:"rig-hair",stroke:"#231c18",strokeWidth:"3.6",strokeLinejoin:"round",children:[D.jsx("path",{d:"M110 118 Q100 72 132 50 Q158 32 188 38 Q220 42 228 74 Q236 94 222 118 Q214 98 202 90 Q192 108 184 82 Q168 106 156 82 Q138 108 126 90 Q118 104 110 118 Z",fill:"url(#vHair)"}),D.jsx("path",{d:"M134 62 Q168 48 202 62",fill:"none",stroke:"rgba(255,228,186,0.34)",strokeWidth:"4.5",strokeLinecap:"round"})]})]})]})]})]})]})}function wE({chapter:s,onClose:e,onNavigateChapter:n,chapters:r}){if(dt.useEffect(()=>{if(!s)return;const u=h=>{h.key==="Escape"&&e()};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[s,e]),!s||!s.details)return null;const{details:a}=s,l=()=>{switch(a.kind){case"projects":return D.jsx(Dl,{size:22,strokeWidth:2.6});case"education":return D.jsx(fE,{size:22,strokeWidth:2.6});case"skills":return D.jsx(cE,{size:22,strokeWidth:2.6});case"experience":return D.jsx(oE,{size:22,strokeWidth:2.6});case"connect":return D.jsx(ng,{size:22,strokeWidth:2.6});default:return D.jsx(xE,{size:22,strokeWidth:2.6})}},d=u=>{const h=u.toLowerCase();return h.includes("github")?D.jsx(Dl,{size:20,strokeWidth:2.6}):h.includes("linkedin")?D.jsx(pE,{size:20,strokeWidth:2.6}):h.includes("resume")?D.jsx(dE,{size:20,strokeWidth:2.6}):D.jsx(ng,{size:20,strokeWidth:2.6})};return D.jsx("div",{className:"deck-backdrop",onClick:e,children:D.jsxs("div",{className:"deck-shell",onClick:u=>u.stopPropagation(),children:[D.jsxs("header",{className:"deck-header",style:{"--chapter-accent":s.color},children:[D.jsxs("div",{className:"deck-header-left",children:[D.jsx("div",{className:"deck-icon-badge",style:{backgroundColor:s.color},children:l()}),D.jsxs("div",{children:[D.jsxs("div",{className:"deck-kicker",children:[s.badge," • ",s.label.toUpperCase()," • ",s.hindi]}),D.jsx("h2",{className:"deck-title",children:a.subtitle})]})]}),D.jsx("button",{className:"deck-close-btn",onClick:e,"aria-label":"Close cards",children:D.jsx(ME,{size:20,strokeWidth:3})})]}),D.jsxs("div",{className:"deck-body",children:[a.kind==="about"&&D.jsxs(D.Fragment,{children:[D.jsxs("div",{className:"deck-bio-banner drop-card",style:{"--drop-delay":"0s"},children:[D.jsx(vE,{size:18,strokeWidth:2.6,style:{flexShrink:0,color:"#d85537"}}),D.jsx("p",{children:a.bio})]}),D.jsx("div",{className:"deck-grid-2",children:a.cards.map((u,h)=>D.jsxs("article",{className:"deck-card drop-card",style:{"--drop-delay":`${.08+h*.08}s`},children:[D.jsx("span",{className:"deck-card-pill",style:{backgroundColor:u.accent},children:u.tag}),D.jsx("h3",{children:u.title}),D.jsx("p",{children:u.desc})]},u.title))})]}),a.kind==="education"&&D.jsx("div",{className:"deck-stack",children:a.cards.map((u,h)=>D.jsxs("article",{className:"deck-card drop-card deck-edu-card",style:{"--drop-delay":`${h*.12}s`},children:[D.jsxs("div",{className:"deck-card-top",children:[D.jsx("span",{className:"deck-card-pill",style:{backgroundColor:u.accent},children:u.period}),D.jsx("span",{className:"deck-score-chip",children:u.score})]}),D.jsx("h3",{children:u.institution}),D.jsx("div",{className:"deck-degree",children:u.degree}),D.jsx("ul",{className:"deck-bullets",children:u.points.map((m,_)=>D.jsx("li",{children:m},_))})]},u.institution+h))}),a.kind==="projects"&&D.jsxs(D.Fragment,{children:[D.jsxs("div",{className:"deck-github-bar drop-card",style:{"--drop-delay":"0s"},children:[D.jsxs("div",{className:"deck-gh-info",children:[D.jsx(Dl,{size:20,strokeWidth:2.5}),D.jsxs("span",{children:[D.jsx("strong",{children:"git branch:"})," ",D.jsx("code",{children:"main"})," • ",a.cards.length," Featured Repos (editable in ",D.jsx("code",{children:"portfolioData.js"}),")"]})]}),D.jsxs("a",{href:a.githubProfile,target:"_blank",rel:"noreferrer",className:"deck-link-btn primary",children:["GitHub Profile ",D.jsx(tg,{size:15,strokeWidth:2.8})]})]}),D.jsxs("div",{className:"gh-contrib-card drop-card",style:{"--drop-delay":"0.05s"},children:[D.jsxs("div",{className:"gh-contrib-head",children:[D.jsx("span",{className:"gh-branch-pill",children:"⑂ main"}),D.jsx("span",{className:"gh-contrib-title",children:"Coding & Commit Activity (Sample Preview)"}),D.jsxs("span",{className:"gh-legend",children:["Less ",D.jsx("i",{className:"gh-cell lvl-0"}),D.jsx("i",{className:"gh-cell lvl-1"}),D.jsx("i",{className:"gh-cell lvl-2"}),D.jsx("i",{className:"gh-cell lvl-3"}),D.jsx("i",{className:"gh-cell lvl-4"})," More"]})]}),D.jsx("div",{className:"gh-contrib-grid","aria-hidden":"true",children:[0,1,2,3,1,0,2,4,3,2,1,3,4,2,0,1,3,2,4,3,1,2,4,3,2,1,0,2,1,2,4,2,3,1,3,2,4,1,2,4,3,1,2,3,4,2,1,3,4,2,3,1,2,4,3,2,2,0,3,4,2,2,1,3,2,4,3,2,4,0,3,2,1,4,3,2,2,4,3,2,4,3,1,3].map((u,h)=>D.jsx("span",{className:`gh-cell lvl-${u}`,style:{animationDelay:`${.12+h%14*.03}s`}},h))})]}),D.jsx("div",{className:"deck-grid-2",children:a.cards.map((u,h)=>{const m={Python:"#3572A5",PyTorch:"#ee4c2c",FastAPI:"#009688",React:"#61dafb","Three.js":"#231c18",JavaScript:"#f1e05a","Node.js":"#43853d",OpenCV:"#5c3ee8",NumPy:"#4dabcf",Streamlit:"#ff4b4b",MongoDB:"#47a248",Git:"#f05032",Vite:"#646cff","CSS Animation":"#264de4"};return D.jsxs("article",{className:"deck-card deck-project-card drop-card-heavy",style:{"--drop-delay":`${.12+h*.12}s`,"--tilt":h%2===0?"-1.4deg":"1.4deg"},children:[D.jsxs("div",{className:"deck-card-top",children:[D.jsx("span",{className:"deck-card-pill",style:{backgroundColor:u.accent},children:u.status}),D.jsxs("span",{className:"deck-repo-meta",children:["⑂ main • ",u.stars]})]}),D.jsx("h3",{children:u.title}),D.jsx("p",{children:u.description}),D.jsx("div",{className:"deck-tech-row",children:u.tech.map(_=>D.jsxs("span",{className:"deck-tech-chip",children:[D.jsx("span",{className:"lang-dot",style:{backgroundColor:m[_]||"#3c99d4"}}),_]},_))}),D.jsxs("div",{className:"deck-card-actions",children:[D.jsxs("a",{href:u.githubUrl,target:"_blank",rel:"noreferrer",className:"deck-link-btn",children:[D.jsx(Dl,{size:15,strokeWidth:2.6})," Source Code"]}),u.liveUrl&&D.jsxs("a",{href:u.liveUrl,target:"_blank",rel:"noreferrer",className:"deck-link-btn primary",children:[D.jsx(uE,{size:15,strokeWidth:2.6})," Live Demo"]})]})]},u.title)})})]}),a.kind==="skills"&&D.jsx("div",{className:"deck-grid-3",children:a.cards.map((u,h)=>D.jsxs("article",{className:"deck-card drop-card",style:{"--drop-delay":`${h*.1}s`},children:[D.jsx("span",{className:"deck-card-pill",style:{backgroundColor:u.accent},children:u.group}),D.jsx("div",{className:"deck-skill-list",children:u.skills.map(m=>D.jsxs("div",{className:"deck-skill-item",children:[D.jsxs("div",{className:"deck-skill-label",children:[D.jsx("span",{children:m.name}),D.jsxs("span",{children:[m.level,"%"]})]}),D.jsx("div",{className:"deck-skill-track",children:D.jsx("div",{className:"deck-skill-fill",style:{"--target-w":`${m.level}%`,backgroundColor:u.accent}})})]},m.name))})]},u.group))}),a.kind==="experience"&&D.jsx("div",{className:"deck-stack",children:a.cards.map((u,h)=>D.jsxs("article",{className:"deck-card drop-card",style:{"--drop-delay":`${h*.11}s`},children:[D.jsxs("div",{className:"deck-card-top",children:[D.jsx("span",{className:"deck-card-pill",style:{backgroundColor:u.accent},children:u.period}),D.jsx("span",{className:"deck-repo-meta",children:u.org})]}),D.jsx("h3",{children:u.role}),D.jsx("ul",{className:"deck-bullets",children:u.points.map((m,_)=>D.jsx("li",{children:m},_))})]},u.role))}),a.kind==="connect"&&D.jsx("div",{className:"deck-grid-2",children:a.cards.map((u,h)=>D.jsxs("a",{href:u.href,target:u.href.startsWith("http")?"_blank":void 0,rel:"noreferrer",className:"deck-card deck-connect-card drop-card",style:{"--drop-delay":`${h*.09}s`},children:[D.jsxs("div",{className:"deck-connect-top",children:[D.jsx("span",{className:"deck-connect-icon",style:{backgroundColor:u.accent},children:d(u.label)}),D.jsx(tg,{size:18,strokeWidth:2.8})]}),D.jsx("h3",{children:u.label}),D.jsx("div",{className:"deck-connect-handle",children:u.handle}),D.jsx("p",{children:u.desc})]},u.label))})]}),D.jsxs("footer",{className:"deck-footer",children:[D.jsx("div",{className:"deck-jump-pills",children:r.map(u=>D.jsxs("button",{className:`deck-jump-btn ${u.id===s.id?"active":""}`,onClick:()=>n(u.id),children:[D.jsx("span",{className:"chapter-dot",style:{backgroundColor:u.color}}),u.label]},u.id))}),D.jsx("button",{className:"deck-link-btn primary",onClick:e,children:"Return to Road"})]})]})})}function TE({profile:s,chapters:e,onExitToGlobe:n}){const[r,a]=dt.useState(0),[l,d]=dt.useState(!1),[u,h]=dt.useState(1),[m,_]=dt.useState(!0),[v,x]=dt.useState(!1),[S,E]=dt.useState(""),[w,y]=dt.useState(!1),[g,P]=dt.useState(null),[L,C]=dt.useState({x:0,y:0}),V=e[r],k=e.find(B=>B.id===g)||null,U=dt.useRef(0),O=dt.useRef(0),b=dt.useRef(!1),A=dt.useRef(null),z=dt.useRef(null),te=dt.useRef(null),Q=dt.useRef(null),le=dt.useRef(null),de=dt.useRef(null),se=dt.useRef(null),ce=dt.useRef(null);dt.useEffect(()=>{const B=O.current;O.current=r,r!==B&&h(r>B?1:-1)},[r]),dt.useEffect(()=>{let B=0,ge=performance.now();const Z=fe=>{const Me=Math.min((fe-ge)/1e3,.05);ge=fe;const ve=O.current-U.current,Ce=.36,Ne=ve*(1-Math.exp(-1.7*Me)),qe=Math.abs(Ne)>Ce*Me?Math.sign(ve)*Ce*Me:Ne;U.current+=qe,Math.abs(O.current-U.current)<.003&&(U.current=O.current);const vt=U.current,lt=Math.abs(O.current-vt)>.012;lt!==b.current&&(b.current=lt,d(lt));const Pt=window.innerWidth,X=vt*Pt*.96;A.current&&(A.current.style.transform=`translate3d(${-vt*100}vw, 0, 0)`),z.current&&(z.current.style.backgroundPositionX=`${-X*.88}px`),te.current&&(te.current.style.backgroundPositionX=`${-X}px`),Q.current&&(Q.current.style.transform=`translate3d(${-vt*100}vw, 0, 0)`),le.current&&(le.current.style.backgroundPositionX=`${-X*1.24}px`),de.current&&(de.current.style.transform=`translate3d(${-vt*65}px, 0, 0)`);const en=`${vt/Math.max(1,e.length-1)*100}%`;se.current&&(se.current.style.width=en),ce.current&&(ce.current.style.left=en),B=requestAnimationFrame(Z)};return B=requestAnimationFrame(Z),()=>cancelAnimationFrame(B)},[e.length]);const G=dt.useMemo(()=>Array.from({length:24},(B,ge)=>({id:ge,left:`${(ge*17+4)%98}%`,top:`${(ge*11+5)%80}%`,size:6+ge%4*3,delay:`${ge*.55%7}s`,duration:`${6+ge%5*1.6}s`,isSakura:ge%3===0})),[]);dt.useEffect(()=>{const B=ge=>{C({x:ge.clientX/window.innerWidth*2-1,y:ge.clientY/window.innerHeight*2-1})};return window.addEventListener("pointermove",B,{passive:!0}),()=>window.removeEventListener("pointermove",B)},[]),dt.useEffect(()=>{if(g)return;const B=ge=>{ge.key==="ArrowRight"?a(Z=>Math.min(e.length-1,Z+1)):ge.key==="ArrowLeft"&&a(Z=>Math.max(0,Z-1))};return window.addEventListener("keydown",B),()=>window.removeEventListener("keydown",B)},[g,e.length]),dt.useEffect(()=>{var B;if(!v||l||g||!V){(B=window.speechSynthesis)==null||B.cancel();return}if(typeof window<"u"&&"speechSynthesis"in window){window.speechSynthesis.cancel();const ge=new SpeechSynthesisUtterance(V.dialogue);ge.rate=.96,window.speechSynthesis.speak(ge)}return()=>{var ge;return(ge=window.speechSynthesis)==null?void 0:ge.cancel()}},[v,l,g,V]),dt.useEffect(()=>{if(l||!V){E(""),y(!1);return}let B=0;const ge=V.dialogue;E(""),y(!0);const Z=setInterval(()=>{B++,E(ge.slice(0,B)),B>=ge.length&&(clearInterval(Z),y(!1))},20);return()=>clearInterval(Z)},[l,V]),dt.useEffect(()=>{if(!m||l||w||g||r>=e.length-1)return;const B=setTimeout(()=>{a(ge=>ge+1)},5600);return()=>clearTimeout(B)},[m,l,w,g,r,e.length]);const ue=()=>{if(w){E(V.dialogue),y(!1);return}r<e.length-1?a(B=>B+1):P(V.id)},ae=()=>{r>0&&a(B=>B-1)},F=B=>{_(!1),P(B)};return D.jsxs("div",{className:`road-world ${l?"is-walking":"is-stopped"}`,children:[D.jsxs("div",{className:"panorama-viewport","aria-hidden":"true",children:[D.jsx("div",{ref:A,className:"panorama-strip",style:{width:`${e.length*100}vw`},children:e.map(B=>D.jsxs("div",{className:"panorama-panel",children:[D.jsx("img",{src:B.bg,alt:"",className:"panorama-img"}),D.jsx("div",{className:"panorama-blend-seam"})]},B.id))}),D.jsx("div",{className:"world-bg-sunbeam"})]}),D.jsx("div",{ref:de,className:"world-motes-parallax","aria-hidden":"true",children:G.map(B=>D.jsx("span",{className:B.isSakura?"world-petal":"world-mote",style:{left:B.left,top:B.top,width:B.size,height:B.isSakura?B.size*.72:B.size,animationDelay:B.delay,animationDuration:B.duration}},B.id))}),D.jsx("div",{ref:z,className:"road-fence-layer","aria-hidden":"true"}),D.jsx("div",{ref:te,className:"road-surface-layer","aria-hidden":"true"}),D.jsx("div",{ref:Q,className:"road-signs-strip",style:{width:`${e.length*100}vw`},children:e.map((B,ge)=>D.jsx("div",{className:"road-sign-slot",children:D.jsxs("button",{className:"road-signpost",onClick:()=>{a(ge),F(B.id)},title:`Open ${B.label} cards`,children:[D.jsxs("div",{className:"sign-board",style:{borderColor:"#231c18"},children:[D.jsx("span",{className:"sign-dot",style:{backgroundColor:B.color}}),D.jsxs("span",{children:[B.badge," ",B.signText]})]}),D.jsx("div",{className:"sign-post-wood"})]})},B.id))}),D.jsx("div",{className:"road-actor-anchor",children:D.jsx(EE,{isWalking:l,isTalking:w&&!g,isPresenting:!l&&!g,direction:u,gaze:L})}),D.jsx("div",{ref:le,className:"road-fg-grass","aria-hidden":"true"}),D.jsxs("header",{className:"world-hud-top",children:[D.jsxs("div",{className:"world-brand",children:[D.jsx("div",{className:"world-brand-name",children:s.name}),D.jsx("div",{className:"world-brand-role",children:s.title})]}),D.jsx("nav",{className:"world-chapter-nav","aria-label":"Road chapters",children:e.map((B,ge)=>D.jsxs("button",{className:`chapter-pill ${ge===r?"active":""}`,onClick:()=>a(ge),children:[D.jsx("span",{className:"chapter-dot",style:{backgroundColor:B.color}}),D.jsx("span",{children:B.label})]},B.id))}),D.jsxs("div",{className:"world-controls",children:[D.jsxs("button",{className:`hud-btn ${v?"btn-auto-on":""}`,onClick:()=>x(B=>!B),title:"Toggle spoken guide voice",children:[v?D.jsx(yE,{size:14,strokeWidth:2.8}):D.jsx(SE,{size:14,strokeWidth:2.8}),v?"Voice: ON":"Voice"]}),D.jsxs("button",{className:`hud-btn ${m?"btn-auto-on":""}`,onClick:()=>_(B=>!B),children:[m?D.jsx(mE,{size:14,strokeWidth:2.8}):D.jsx(gE,{size:14,strokeWidth:2.8}),m?"Auto: ON":"Auto: OFF"]}),D.jsxs("button",{className:"hud-btn",onClick:n,children:[D.jsx(_E,{size:14,strokeWidth:2.8}),"Globe"]})]})]}),D.jsx("div",{className:"road-minimap","aria-hidden":"true",children:D.jsxs("div",{className:"road-minimap-track",children:[D.jsx("div",{ref:se,className:"road-minimap-fill",style:{width:"0%"}}),D.jsx("div",{ref:ce,className:"road-minimap-pin",style:{left:"0%"}})]})}),!l&&!g&&D.jsxs("aside",{className:"stop-card clickable-card",onClick:()=>F(V.id),role:"button",tabIndex:0,onKeyDown:B=>B.key==="Enter"&&F(V.id),children:[D.jsxs("div",{className:"stop-card-top-row",children:[D.jsxs("div",{className:"stop-card-tag",style:{backgroundColor:V.color},children:[D.jsx("span",{children:V.badge}),D.jsx("span",{children:"•"}),D.jsx("span",{children:V.label.toUpperCase()})]}),D.jsx("span",{className:"stop-card-hint",children:"Click to Expand"})]}),D.jsxs("div",{className:"stop-card-hindi",children:[V.hindi," • ",V.landmark]}),D.jsx("ul",{className:"stop-card-list",children:V.highlights.map((B,ge)=>D.jsx("li",{style:{animationDelay:`${.08+ge*.09}s`},className:"stop-card-item-anim",children:B},ge))}),V.id==="projects"&&D.jsxs("div",{className:"mini-gh-heatmap","aria-hidden":"true",children:[D.jsxs("div",{className:"mini-gh-meta",children:[D.jsx("span",{children:"main • activity preview"}),D.jsx("span",{className:"mini-gh-dot-label",children:"● Active"})]}),D.jsx("div",{className:"mini-gh-grid",children:[0,2,3,1,4,2,3,0,2,4,3,2,1,3,2,4,4,2,0,3,2,1,3,4,2,1,2,3].map((B,ge)=>D.jsx("span",{className:`gh-cell lvl-${B}`},ge))})]}),D.jsxs("button",{className:"stop-card-cta",style:{backgroundColor:V.color},onClick:B=>{B.stopPropagation(),F(V.id)},children:[D.jsx(hE,{size:16,strokeWidth:2.6}),V.ctaLabel]})]},V.id),D.jsxs("div",{className:"dialogue-dock",children:[D.jsx("div",{className:"dialogue-speaker",children:s.name.toUpperCase()}),D.jsxs("div",{className:"dialogue-box compact",children:[D.jsxs("div",{className:"dialogue-left",children:[D.jsx("p",{className:"dialogue-text",children:l?`Walking to ${V.landmark} (${V.label})...`:S}),m&&!l&&!w&&!g&&r<e.length-1&&D.jsx("div",{className:"dialogue-timer-track",children:D.jsx("div",{className:"dialogue-timer-fill"},`timer-${r}`)})]}),D.jsxs("div",{className:"dialogue-actions",children:[D.jsx("button",{className:"dialogue-arrow-btn",onClick:ae,disabled:r===0,"aria-label":"Walk back",children:D.jsx(aE,{size:20,strokeWidth:3})}),D.jsx("button",{className:"dialogue-next-btn",onClick:ue,"aria-label":r<e.length-1?"Walk forward":"Open contact cards",children:D.jsx(lE,{size:22,strokeWidth:3})})]})]})]}),D.jsx(wE,{chapter:k,chapters:e,onClose:()=>P(null),onNavigateChapter:B=>{const ge=e.findIndex(Z=>Z.id===B);ge!==-1&&a(ge),P(B)}})]})}function AE(){const s=dt.useRef(null),e=dt.useRef(null),[n,r]=dt.useState("title");dt.useEffect(()=>{if(!s.current)return;const d=new nE(s.current,Wp,{});return e.current=d,()=>{d.dispose(),e.current=null}},[]);const a=()=>{r("journey")},l=()=>{r("title")};return D.jsxs(D.Fragment,{children:[D.jsx("div",{ref:s,className:"canvas-wrap"}),n==="title"&&D.jsxs("main",{className:"hero-overlay",children:[D.jsxs("div",{className:"hero-sub-badge",children:[D.jsx("span",{className:"hero-dot"}),D.jsxs("span",{children:[rl.name," • ",rl.title]})]}),D.jsx("div",{className:"namaste-stage",children:D.jsx("h1",{className:"namaste-title",children:rl.greeting})}),D.jsx("div",{className:"hero-cta-wrap",children:D.jsx("button",{className:"btn-begin",onClick:a,children:"BEGIN"})})]}),n==="journey"&&D.jsx(TE,{profile:rl,chapters:Wp,onExitToGlobe:l})]})}R_.createRoot(document.getElementById("root")).render(D.jsx(S_.StrictMode,{children:D.jsx(AE,{})}));
