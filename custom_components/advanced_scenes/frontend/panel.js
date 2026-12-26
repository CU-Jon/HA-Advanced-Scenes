/*! Lit, lit-element, lit-html and @lit/reactive-element
BSD 3-Clause License

Copyright (c) 2017 Google LLC. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.*/
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Z=globalThis,X=Z.ShadowRoot&&(Z.ShadyCSS===void 0||Z.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,gt=Symbol(),Mt=new WeakMap,V=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==gt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(X&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=Mt.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&Mt.set(t,i))}return i}toString(){return this.cssText}},Lt=n=>new V(typeof n=="string"?n:n+"",void 0,gt),mt=(n,...i)=>{let t=n.length===1?n[0]:i.reduce((e,s,r)=>e+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[r+1],n[0]);return new V(t,n,gt)},Nt=(n,i)=>{if(X)n.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),s=Z.litNonce;s!==void 0&&e.setAttribute("nonce",s),e.textContent=t.cssText,n.appendChild(e)}},ft=X?n=>n:n=>n instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return Lt(t)})(n):n;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:ce,defineProperty:he,getOwnPropertyDescriptor:pe,getOwnPropertyNames:de,getOwnPropertySymbols:ue,getPrototypeOf:ge}=Object,tt=globalThis,Ot=tt.trustedTypes,me=Ot?Ot.emptyScript:"",fe=tt.reactiveElementPolyfillSupport,J=(n,i)=>n,vt={toAttribute(n,i){switch(i){case Boolean:n=n?me:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,i){let t=n;switch(i){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},Dt=(n,i)=>!ce(n,i),jt={attribute:!0,type:String,converter:vt,reflect:!1,useDefault:!1,hasChanged:Dt};Symbol.metadata??=Symbol("metadata"),tt.litPropertyMetadata??=new WeakMap;var A=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=jt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),s=this.getPropertyDescriptor(i,e,t);s!==void 0&&he(this.prototype,i,s)}}static getPropertyDescriptor(i,t,e){let{get:s,set:r}=pe(this.prototype,i)??{get(){return this[t]},set(a){this[t]=a}};return{get:s,set(a){let h=s?.call(this);r?.call(this,a),this.requestUpdate(i,h,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??jt}static _$Ei(){if(this.hasOwnProperty(J("elementProperties")))return;let i=ge(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(J("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(J("properties"))){let t=this.properties,e=[...de(t),...ue(t)];for(let s of e)this.createProperty(s,t[s])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,s]of t)this.elementProperties.set(e,s)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let s=this._$Eu(t,e);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let s of e)t.unshift(ft(s))}else i!==void 0&&t.push(ft(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Nt(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,e);if(s!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:vt).toAttribute(t,e.type);this._$Em=i,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(i,t){let e=this.constructor,s=e._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let r=e.getPropertyOptions(s),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:vt;this._$Em=s;let h=a.fromAttribute(t,r.type);this[s]=h??this._$Ej?.get(s)??h,this._$Em=null}}requestUpdate(i,t,e,s=!1,r){if(i!==void 0){let a=this.constructor;if(s===!1&&(r=this[i]),e??=a.getPropertyOptions(i),!((e.hasChanged??Dt)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(i)&&!this.hasAttribute(a._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:s,wrapped:r},a){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,a??t??this[i]),r!==!0||a!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[s,r]of e){let{wrapped:a}=r,h=this[s];a!==!0||this._$AL.has(s)||h===void 0||this.C(s,void 0,r,h)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[J("elementProperties")]=new Map,A[J("finalized")]=new Map,fe?.({ReactiveElement:A}),(tt.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var bt=globalThis,Ht=n=>n,et=bt.trustedTypes,zt=et?et.createPolicy("lit-html",{createHTML:n=>n}):void 0,yt="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,xt="?"+S,ve=`<${xt}>`,L=document,K=()=>L.createComment(""),G=n=>n===null||typeof n!="object"&&typeof n!="function",_t=Array.isArray,Jt=n=>_t(n)||typeof n?.[Symbol.iterator]=="function",$t=`[ 	
\f\r]`,F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,It=/-->/g,Bt=/>/g,U=RegExp(`>|${$t}(?:([^\\s"'>=/]+)(${$t}*=${$t}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),qt=/'/g,Wt=/"/g,Ft=/^(?:script|style|textarea|title)$/i,wt=n=>(i,...t)=>({_$litType$:n,strings:i,values:t}),o=wt(1),Ce=wt(2),Pe=wt(3),w=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Vt=new WeakMap,M=L.createTreeWalker(L,129);function Kt(n,i){if(!_t(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return zt!==void 0?zt.createHTML(i):i}var Gt=(n,i)=>{let t=n.length-1,e=[],s,r=i===2?"<svg>":i===3?"<math>":"",a=F;for(let h=0;h<t;h++){let c=n[h],u,f,p=-1,g=0;for(;g<c.length&&(a.lastIndex=g,f=a.exec(c),f!==null);)g=a.lastIndex,a===F?f[1]==="!--"?a=It:f[1]!==void 0?a=Bt:f[2]!==void 0?(Ft.test(f[2])&&(s=RegExp("</"+f[2],"g")),a=U):f[3]!==void 0&&(a=U):a===U?f[0]===">"?(a=s??F,p=-1):f[1]===void 0?p=-2:(p=a.lastIndex-f[2].length,u=f[1],a=f[3]===void 0?U:f[3]==='"'?Wt:qt):a===Wt||a===qt?a=U:a===It||a===Bt?a=F:(a=U,s=void 0);let m=a===U&&n[h+1].startsWith("/>")?" ":"";r+=a===F?c+ve:p>=0?(e.push(u),c.slice(0,p)+yt+c.slice(p)+S+m):c+S+(p===-2?h:m)}return[Kt(n,r+(n[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},Y=class n{constructor({strings:i,_$litType$:t},e){let s;this.parts=[];let r=0,a=0,h=i.length-1,c=this.parts,[u,f]=Gt(i,t);if(this.el=n.createElement(u,e),M.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=M.nextNode())!==null&&c.length<h;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(yt)){let g=f[a++],m=s.getAttribute(p).split(S),y=/([.?@])?(.*)/.exec(g);c.push({type:1,index:r,name:y[2],strings:m,ctor:y[1]==="."?st:y[1]==="?"?nt:y[1]==="@"?rt:O}),s.removeAttribute(p)}else p.startsWith(S)&&(c.push({type:6,index:r}),s.removeAttribute(p));if(Ft.test(s.tagName)){let p=s.textContent.split(S),g=p.length-1;if(g>0){s.textContent=et?et.emptyScript:"";for(let m=0;m<g;m++)s.append(p[m],K()),M.nextNode(),c.push({type:2,index:++r});s.append(p[g],K())}}}else if(s.nodeType===8)if(s.data===xt)c.push({type:2,index:r});else{let p=-1;for(;(p=s.data.indexOf(S,p+1))!==-1;)c.push({type:7,index:r}),p+=S.length-1}r++}}static createElement(i,t){let e=L.createElement("template");return e.innerHTML=i,e}};function N(n,i,t=n,e){if(i===w)return i;let s=e!==void 0?t._$Co?.[e]:t._$Cl,r=G(i)?void 0:i._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(n),s._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=s:t._$Cl=s),s!==void 0&&(i=N(n,s._$AS(n,i.values),s,e)),i}var it=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,s=(i?.creationScope??L).importNode(t,!0);M.currentNode=s;let r=M.nextNode(),a=0,h=0,c=e[0];for(;c!==void 0;){if(a===c.index){let u;c.type===2?u=new j(r,r.nextSibling,this,i):c.type===1?u=new c.ctor(r,c.name,c.strings,this,i):c.type===6&&(u=new at(r,this,i)),this._$AV.push(u),c=e[++h]}a!==c?.index&&(r=M.nextNode(),a++)}return M.currentNode=L,s}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},j=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=N(this,i,t),G(i)?i===d||i==null||i===""?(this._$AH!==d&&this._$AR(),this._$AH=d):i!==this._$AH&&i!==w&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Jt(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==d&&G(this._$AH)?this._$AA.nextSibling.data=i:this.T(L.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,s=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=Y.createElement(Kt(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new it(s,this),a=r.u(this.options);r.p(t),this.T(a),this._$AH=r}}_$AC(i){let t=Vt.get(i.strings);return t===void 0&&Vt.set(i.strings,t=new Y(i)),t}k(i){_t(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,s=0;for(let r of i)s===t.length?t.push(e=new n(this.O(K()),this.O(K()),this,this.options)):e=t[s],e._$AI(r),s++;s<t.length&&(this._$AR(e&&e._$AB.nextSibling,s),t.length=s)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Ht(i).nextSibling;Ht(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},O=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,s,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=i,this.name=t,this._$AM=s,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=d}_$AI(i,t=this,e,s){let r=this.strings,a=!1;if(r===void 0)i=N(this,i,t,0),a=!G(i)||i!==this._$AH&&i!==w,a&&(this._$AH=i);else{let h=i,c,u;for(i=r[0],c=0;c<r.length-1;c++)u=N(this,h[e+c],t,c),u===w&&(u=this._$AH[c]),a||=!G(u)||u!==this._$AH[c],u===d?i=d:i!==d&&(i+=(u??"")+r[c+1]),this._$AH[c]=u}a&&!s&&this.j(i)}j(i){i===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},st=class extends O{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===d?void 0:i}},nt=class extends O{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==d)}},rt=class extends O{constructor(i,t,e,s,r){super(i,t,e,s,r),this.type=5}_$AI(i,t=this){if((i=N(this,i,t,0)??d)===w)return;let e=this._$AH,s=i===d&&e!==d||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,r=i!==d&&(e===d||s);s&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},at=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){N(this,i)}},Yt={M:yt,P:S,A:xt,C:1,L:Gt,R:it,D:Jt,V:N,I:j,H:O,N:nt,U:rt,B:st,F:at},$e=bt.litHtmlPolyfillSupport;$e?.(Y,j),(bt.litHtmlVersions??=[]).push("3.3.3");var Qt=(n,i,t)=>{let e=t?.renderBefore??i,s=e._$litPart$;if(s===void 0){let r=t?.renderBefore??null;e._$litPart$=s=new j(i.insertBefore(K(),r),r,void 0,t??{})}return s._$AI(n),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var At=globalThis,C=class extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Qt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};C._$litElement$=!0,C.finalized=!0,At.litElementHydrateSupport?.({LitElement:C});var be=At.litElementPolyfillSupport;be?.({LitElement:C});(At.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ot={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},lt=n=>(...i)=>({_$litDirective$:n,values:i}),D=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:ye}=Yt,Zt=n=>n;var Xt=()=>document.createComment(""),H=(n,i,t)=>{let e=n._$AA.parentNode,s=i===void 0?n._$AB:i._$AA;if(t===void 0){let r=e.insertBefore(Xt(),s),a=e.insertBefore(Xt(),s);t=new ye(r,a,n,n.options)}else{let r=t._$AB.nextSibling,a=t._$AM,h=a!==n;if(h){let c;t._$AQ?.(n),t._$AM=n,t._$AP!==void 0&&(c=n._$AU)!==a._$AU&&t._$AP(c)}if(r!==s||h){let c=t._$AA;for(;c!==r;){let u=Zt(c).nextSibling;Zt(e).insertBefore(c,s),c=u}}}return t},P=(n,i,t=n)=>(n._$AI(i,t),n),xe={},te=(n,i=xe)=>n._$AH=i,ee=n=>n._$AH,ct=n=>{n._$AR(),n._$AA.remove()};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ie=(n,i,t)=>{let e=new Map;for(let s=i;s<=t;s++)e.set(n[s],s);return e},St=lt(class extends D{constructor(n){if(super(n),n.type!==ot.CHILD)throw Error("repeat() can only be used in text expressions")}dt(n,i,t){let e;t===void 0?t=i:i!==void 0&&(e=i);let s=[],r=[],a=0;for(let h of n)s[a]=e?e(h,a):a,r[a]=t(h,a),a++;return{values:r,keys:s}}render(n,i,t){return this.dt(n,i,t).values}update(n,[i,t,e]){let s=ee(n),{values:r,keys:a}=this.dt(i,t,e);if(!Array.isArray(s))return this.ut=a,r;let h=this.ut??=[],c=[],u,f,p=0,g=s.length-1,m=0,y=r.length-1;for(;p<=g&&m<=y;)if(s[p]===null)p++;else if(s[g]===null)g--;else if(h[p]===a[m])c[m]=P(s[p],r[m]),p++,m++;else if(h[g]===a[y])c[y]=P(s[g],r[y]),g--,y--;else if(h[p]===a[y])c[y]=P(s[p],r[y]),H(n,c[y+1],s[p]),p++,y--;else if(h[g]===a[m])c[m]=P(s[g],r[m]),H(n,s[p],s[g]),g--,m++;else if(u===void 0&&(u=ie(a,m,y),f=ie(h,p,g)),u.has(h[p]))if(u.has(h[g])){let x=f.get(a[m]),k=x!==void 0?s[x]:null;if(k===null){let v=H(n,s[p]);P(v,r[m]),c[m]=v}else c[m]=P(k,r[m]),H(n,s[p],k),s[x]=null;m++}else ct(s[g]),g--;else ct(s[p]),p++;for(;m<=y;){let x=H(n,c[y+1]);P(x,r[m]),c[m++]=x}for(;p<=g;){let x=s[p++];x!==null&&ct(x)}return this.ut=a,te(n,c),w}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var se="important",_e=" !"+se,Et=lt(class extends D{constructor(n){if(super(n),n.type!==ot.ATTRIBUTE||n.name!=="style"||n.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(n){return Object.keys(n).reduce((i,t)=>{let e=n[t];return e==null?i:i+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${e};`},"")}update(n,[i]){let{style:t}=n.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(i)),this.render(i);for(let e of this.ft)i[e]==null&&(this.ft.delete(e),e.includes("-")?t.removeProperty(e):t[e]=null);for(let e in i){let s=i[e];if(s!=null){this.ft.add(e);let r=typeof s=="string"&&s.endsWith(_e);e.includes("-")||r?t.setProperty(e,r?s.slice(0,-11):s,r?se:""):t[e]=s}}return w}});var ne=mt`
  :host {
    --accent: color-mix(in srgb, var(--primary-color, #007ca7) 72%, var(--ink));
    --ink: var(--primary-text-color, #1e3039);
    --muted: var(--secondary-text-color, #526770);
    --paper: var(--card-background-color, #fff);
    --line: var(--divider-color, #d9e1e5);
    --wash: color-mix(in srgb, var(--accent) 10%, var(--paper));
    --edge: color-mix(in srgb, var(--ink) 18%, var(--paper));
    --radius: var(--ha-card-border-radius, 16px);
    display: block;
    height: 100%;
    overflow: auto;
    scroll-padding: 115px 0 130px;
    background: var(--primary-background-color, #f4f7f9);
    color: var(--ink);
    font: 400 15px/1.5 var(--ha-font-family-body, Roboto, system-ui, sans-serif);
    overflow-wrap: anywhere;
    accent-color: var(--accent);
  }
  * {
    box-sizing: border-box;
  }
  header {
    background: var(--paper);
    border-bottom: 1px solid var(--line);
    position: sticky;
    top: 0;
    z-index: 2;
  }
  .bar,
  .actions,
  .line,
  nav,
  footer,
  .heading,
  .target,
  .message,
  .check,
  .channels {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .bar {
    height: 58px;
    font-size: 19px;
    padding: 0 18px 0 10px;
  }
  .bar strong {
    font-weight: 500;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  nav,
  main {
    max-width: 1150px;
    margin: auto;
    padding: 0 clamp(14px, 3vw, 36px);
  }
  nav {
    gap: 20px;
  }
  nav button {
    border-radius: 0;
    padding: 0 6px;
    min-height: 46px;
    border-bottom: 3px solid transparent;
    color: var(--muted);
  }
  nav [aria-current="page"] {
    color: var(--accent);
    border-color: currentColor;
  }
  main {
    padding-bottom: 48px;
  }
  progress {
    width: 72px;
    height: 5px;
  }
  .heading {
    margin: 30px 0 22px;
    flex-wrap: wrap;
    gap: 18px;
  }
  .heading .grow {
    min-width: min(100%, 290px);
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }
  h1 {
    font-size: 27px;
    letter-spacing: -0.6px;
    font-weight: 600;
  }
  h2 {
    font-size: 19px;
    font-weight: 550;
    line-height: 1.32;
  }
  h3 {
    font-size: 16px;
    margin-top: 16px;
  }
  p {
    color: var(--muted);
    margin: 7px 0 12px;
  }
  .heading p {
    margin: 3px 0 0;
  }
  small {
    display: block;
    font-size: 13px;
    line-height: 1.4;
    font-weight: 400;
    color: var(--muted);
    margin-top: 3px;
  }
  button,
  input,
  select {
    font: inherit;
    color: inherit;
    min-width: 0;
  }
  button,
  summary,
  label.check,
  input[type="checkbox"],
  input[type="range"],
  input[type="color"],
  select {
    cursor: pointer;
  }
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 42px;
    background: transparent;
    border: 0;
    border-radius: 22px;
    padding: 6px 14px;
    font-size: 14px;
    color: var(--accent);
    font-weight: 600;
  }
  button:not(:disabled):hover,
  .picker label:hover,
  summary:hover {
    background: var(--wash);
  }
  button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  button.primary {
    background: var(--accent);
    color: var(--text-primary-color, #fff);
    padding-inline: 19px;
  }
  button.primary:not(:disabled):hover {
    background: var(--accent);
    filter: brightness(0.9);
  }
  button.soft {
    background: var(--wash);
  }
  button.tool {
    width: 40px;
    padding: 4px;
    color: var(--muted);
    flex-shrink: 0;
  }
  button.tool:hover {
    color: var(--accent);
  }
  :focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
  ha-icon {
    --mdc-icon-size: 20px;
    display: inline-flex;
    width: var(--mdc-icon-size);
    height: var(--mdc-icon-size);
    flex-shrink: 0;
  }
  .grid,
  .editor,
  .identity {
    display: grid;
    gap: 16px;
    align-items: start;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 325px), 1fr));
  }
  .grid {
    margin-top: 18px;
    align-items: stretch;
  }
  .editor {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  }
  .identity {
    grid-template-columns: 2fr 1fr 1fr;
    gap: 8px 16px;
  }
  .identity details {
    grid-column: 1/-1;
  }
  section,
  dialog {
    border-radius: var(--radius);
    border: 1px solid var(--line);
    background: var(--paper);
    padding: 22px;
    min-width: 0;
    color: var(--ink);
  }
  main > section {
    margin-bottom: 16px;
  }
  .empty {
    padding: clamp(30px, 7vw, 78px) 20px;
    text-align: center;
  }
  .empty p {
    max-width: 430px;
    margin: 10px auto 22px;
  }
  .actions {
    flex-wrap: wrap;
  }
  .empty .actions {
    justify-content: center;
  }
  .art,
  .tile {
    display: grid;
    place-items: center;
    background: var(--wash);
    color: var(--accent);
    flex-shrink: 0;
    border-radius: 15px;
    width: 48px;
    height: 48px;
  }
  .art {
    margin: 0 auto 20px;
    border-radius: 50%;
    width: 88px;
    height: 88px;
    box-shadow:
      12px -4px 0 -4px color-mix(in srgb, #eead50 24%, transparent),
      -12px 7px 0 -4px color-mix(in srgb, #8396f9 24%, transparent);
  }
  .art ha-icon {
    --mdc-icon-size: 42px;
  }
  .tile ha-icon {
    --mdc-icon-size: 25px;
  }
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding: 24px 18px 14px;
  }
  .card p {
    margin: 16px 0;
  }
  .bottom {
    margin-top: auto;
    padding-top: 11px;
    border-top: 1px solid var(--line);
    gap: 0;
  }
  .stripe {
    position: absolute;
    inset: 0 0 auto;
    display: flex;
    height: 5px;
  }
  .stripe i {
    flex: 1;
  }
  .line + .line {
    margin-top: 10px;
  }
  .message {
    position: sticky;
    top: 108px;
    z-index: 1;
    background: var(--wash);
    border-left: 4px solid var(--accent);
    padding: 8px 14px;
    border-radius: 8px;
    margin: 12px 0;
    justify-content: space-between;
  }
  .error {
    color: var(--error-color, #b62826);
    border-color: currentColor;
  }
  input:not([type="range"], [type="checkbox"]),
  select {
    display: block;
    background: var(--paper);
    border: 1px solid var(--edge);
    border-radius: 10px;
    padding: 10px 12px;
    width: 100%;
    font-size: 16px;
    height: 46px;
  }
  input[type="search"].search {
    max-width: 440px;
    width: 60%;
  }
  input::placeholder {
    color: var(--muted);
  }
  label {
    display: grid;
    gap: 6px;
    font-size: 14px;
    font-weight: 500;
    min-width: 0;
    margin: 10px 0;
  }
  option {
    background: var(--paper);
    color: var(--ink);
  }
  .check {
    display: flex;
  }
  input[type="checkbox"] {
    width: 19px;
    height: 19px;
    flex-shrink: 0;
    margin: 4px;
  }
  input[type="range"] {
    width: 100%;
    margin: 10px 2px;
  }
  input[type="range"].kelvin {
    appearance: none;
    height: 10px;
    border-radius: 8px;
    background: linear-gradient(90deg, #fcaa4d, #fff1cb, #c5dcff, #93bfff);
  }
  .line input[type="number"] {
    width: 96px;
    flex-shrink: 0;
  }
  .channels {
    align-items: end;
    flex-wrap: wrap;
    gap: 6px;
  }
  .channels label {
    flex: 1;
    min-width: 58px;
    margin: 0;
  }
  .channels input[type="number"] {
    padding-inline: 6px;
  }
  .channels input[type="color"] {
    width: 56px;
    padding: 3px;
    flex-shrink: 0;
  }
  .control,
  section > details:not(:only-child) {
    margin-top: 14px;
    padding-top: 8px;
    border-top: 1px solid var(--line);
  }
  summary {
    padding: 12px 2px;
    font-weight: 500;
    min-height: 42px;
  }
  summary::marker {
    color: var(--accent);
  }
  .settings label {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(126px, 40%);
    align-items: center;
    gap: 12px;
    margin: 0;
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
  }
  .settings label:last-child {
    border: 0;
  }
  .settings select {
    font-size: 14px;
  }
  .scroll {
    max-height: 52vh;
    overflow: auto;
    padding: 4px;
  }
  .target {
    padding: 5px 10px;
    border-radius: 12px;
    gap: 6px;
    border: 1px solid transparent;
  }
  .active {
    background: var(--wash);
    border-color: color-mix(in srgb, var(--accent) 30%, transparent);
  }
  .entity {
    width: 100%;
    text-align: left;
    border-radius: 9px;
    justify-content: space-between;
    font-weight: 500;
    color: var(--ink);
    padding: 6px;
    flex-wrap: wrap;
  }
  .entity span {
    min-width: 0;
  }
  .dot {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    border: 1px solid var(--edge);
    flex-shrink: 0;
  }
  footer {
    margin-top: 18px;
    position: sticky;
    bottom: 0;
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: 0 -3px 18px #0001;
    padding: 12px;
    flex-wrap: wrap;
    z-index: 1;
  }
  dialog {
    width: min(550px, 94vw);
    max-height: 88dvh;
    box-shadow: 0 20px 50px #0003;
    color-scheme: inherit;
  }
  dialog::backdrop {
    background: #081c2c75;
  }
  dialog .message {
    top: 0;
  }
  dialog > .line {
    margin-bottom: 12px;
  }
  .picker label {
    padding: 8px;
    margin: 0;
    border-bottom: 1px solid var(--line);
  }
  .picker {
    margin: 10px 0;
    min-height: 140px;
  }
  code {
    display: block;
    white-space: pre-wrap;
    font-size: 13px;
    padding: 9px;
    background: var(--wash);
    border-radius: 8px;
    margin: 4px 0 10px;
    user-select: all;
  }
  ol {
    padding-left: 24px;
  }
  .result {
    border-top: 1px solid var(--line);
  }
  @media (max-width: 800px) {
    .editor,
    .identity {
      grid-template-columns: 1fr;
    }
    .editor .scroll {
      max-height: 32vh;
    }
    .identity label {
      margin: 4px 0;
    }
    .heading {
      margin: 18px 0;
    }
    section {
      padding: 16px;
    }
    nav {
      gap: 8px;
      justify-content: space-between;
    }
    nav button {
      font-size: 13px;
    }
    footer {
      gap: 5px;
    }
    .heading .grow {
      min-width: 100%;
    }
  }
  @media (max-width: 560px) {
    nav button ha-icon,
    footer button ha-icon,
    .bottom button.soft ha-icon {
      display: none;
    }
    nav {
      gap: 0;
    }
    nav button {
      padding-inline: 3px;
    }
    footer {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
    footer .grow {
      display: none;
    }
    footer button,
    .actions button,
    .line button {
      padding-inline: 9px;
    }
    .bar {
      height: 52px;
    }
    h1 {
      font-size: 24px;
    }
    h2 {
      font-size: 17px;
    }
    .card {
      padding-inline: 12px;
    }
    .bottom .tool {
      width: 36px;
    }
    .settings label {
      grid-template-columns: 1fr;
    }
    .settings input,
    .settings select {
      width: 100%;
    }
    dialog {
      padding: 14px;
    }
    .message {
      top: 101px;
    }
    .line {
      gap: 6px;
    }
    .editor section {
      padding: 13px;
    }
    .line button {
      font-size: 13px;
    }
    .identity {
      gap: 4px;
    }
    .entity {
      flex-direction: column;
      align-items: start;
    }
    .bar strong {
      font-size: 17px;
    }
  }
`;var ht=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),z=["rgb_color","color_temp_kelvin","hs_color","xy_color","rgbw_color","rgbww_color","color_name","white"];function kt(n){return n.rgb_color?"rgb("+n.rgb_color.join(",")+")":n.hs_color?"hsl("+n.hs_color[0]+" "+n.hs_color[1]+"% 60%)":n.color_temp_kelvin?n.color_temp_kelvin>4500?"#bcdfff":"#ffc879":n.power==="off"?"var(--secondary-text-color)":"var(--accent)"}var Q={rgb_color:"RGB",color_temp_kelvin:"Temperature",hs_color:"Hue & saturation",xy_color:"XY",rgbw_color:"RGBW",rgbww_color:"RGBWW",color_name:"Named color",white:"White channel"},re=[["sequence","Command sequence",["brightness_first","color_first","combined","single"],"Combined sends attributes together after power. Single sends everything in one call."],["power_delay_ms","After power (ms)",1e4],["step_delay_ms","Between attributes (ms)",1e4],["repeats","Extra attribute passes",3,"Repeat the resolved values, including after a relative adjustment."],["force_power","Always send power",["false","true"],"Also send power when the reported state already matches."],["trust_attributes","Trust reported values",["false","true"],"Skip matching attributes only for reliable devices."],["brightness_mode","Brightness",["apply","ignore"]],["color_mode","Color",["apply","ignore","rgb"]],["force_color_temp_change","Force color temperature change",["false","true"],"For lights that stay in color mode when switching to white. Set Color to Apply. Sends a nearby white first, even if the reported temperature matches."],["color_temp_offset_mireds","Temperature offset (mireds)",100,"Default 3. The intermediate white stays within the light’s range."],["color_temp_delay_ms","Temperature adjustment delay (ms)",1e4,"Wait between the two temperatures. Start with 200 ms."],["transition","Transition (seconds)",6553],["transition_mode","Apply transition",["last","each","disabled"]]],E=n=>String(n)==="false"?"No":String(n)==="true"?"Yes":String(n).replaceAll("_"," ").replace(/^./,i=>i.toUpperCase()),b=n=>n.currentTarget.value,pt=n=>n.results.filter(i=>["unavailable","error"].includes(i.status)).length;var I=n=>o`<ha-icon aria-hidden="true" .icon=${"mdi:"+n}></ha-icon>`,B=(n,i,t=E)=>n.map(e=>o`<option .value=${e} ?selected=${e===String(i)}>
        ${t(e)}
      </option>`),ae=()=>({id:ht(),name:"",targets:[]}),we=["manufacturer","model","integration","device_id","entity_id"],Ct=class extends C{constructor(){super(...arguments);this.page="Scenes";this.selected=new Set;this.picked=new Set;this.query="";this.filter="";this.runs=[];this.busy=!1;this.error="";this.info="";this.confirmText="";this.dirty=!1;this.loaded=!1;this.unload=t=>{this.dirty&&(t.preventDefault(),t.returnValue=!0)}}static{this.styles=ne}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this.unload)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("beforeunload",this.unload)}set hass(t){let e=this.ha;this.ha=t,this.loaded?(!e||e.language!==t.language||this.scene?.targets.some(s=>e.states[s.entity_id]!==t.states[s.entity_id]))&&this.requestUpdate():(this.loaded=!0,this.load())}get hass(){return this.ha}get lib(){return this.data.library}ws(t,e={}){return this.ha.callWS({type:"advanced_scenes/editor",op:t,...e})}async task(t){if(!this.busy){this.info=this.error="",this.busy=!0,this.requestUpdate();try{await t()}catch(e){this.error=e.message||String(e)}finally{this.busy=!1,this.requestUpdate()}}}load(){return this.task(async()=>{this.data=await this.ws("load"),this.reset(),this.page==="Activity"&&(this.runs=await this.ws("activity"))})}reset(){this.dirty=!1,this.scene=void 0,this.profile=void 0,this.defaults=void 0,this.modal=void 0,this.filter=this.query="",this.selected.clear(),this.info=this.error="",this.requestUpdate()}change(){this.dirty=!0,this.info="",this.requestUpdate()}show(t){this.modal=t,this.error="",this.requestUpdate(),this.updateComplete.then(()=>{let e=this.shadowRoot?.querySelector("dialog");e&&!e.open&&e.showModal()})}close(){this.modal=void 0,this.error="",this.requestUpdate()}confirm(t,e){this.confirmText=t,this.confirmAction=e,this.show("confirm")}leave(t){this.dirty?this.confirm("Discard your unsaved changes?",t):t()}go(t){this.leave(()=>{this.reset(),this.page=t,t==="Activity"&&this.load(),t==="Defaults"&&(this.defaults=structuredClone(this.lib.settings)),this.scrollTop=0})}edit(t,e=!1){this.reset(),this.page="Scenes",this.scene=structuredClone(t),e&&(this.scene.id=ht(),this.scene.name+=" copy",this.dirty=!0),this.scene.targets.length&&this.selected.add(this.scene.targets[0].entity_id),this.scrollTop=0}editProfile(t){this.reset(),this.profile=t?structuredClone(t):{id:ht(),name:"",match:{},settings:{}},this.scrollTop=0}save(t){return this.task(async()=>{this.data=await this.ws("save",{library:t}),this.reset(),this.page==="Defaults"&&(this.defaults=structuredClone(this.lib.settings)),this.info="Changes saved",this.scrollTop=0})}commit(){let t=structuredClone(this.lib),e=(s,r)=>{let a=s.findIndex(h=>h.id===r.id);a===-1?s.push(r):s[a]=r};this.scene&&e(t.scenes,this.scene),this.profile&&e(t.profiles,this.profile),this.defaults&&(t.settings=this.defaults),this.save(t)}removeItem(t){this.confirm("Delete “"+t.name+"”? This cannot be undone.",()=>{let e=structuredClone(this.lib);"targets"in t?e.scenes=e.scenes.filter(s=>s.id!==t.id):e.profiles=e.profiles.filter(s=>s.id!==t.id),this.save(e)})}download(t){let e=t?{...this.lib,scenes:[t]}:this.lib,s=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:"application/json"})),r=document.createElement("a");r.href=s,r.download=(t?.name||"advanced-scenes")+".json",r.click(),setTimeout(()=>URL.revokeObjectURL(s),2e3)}file(t){let e=t.target.files?.[0];e&&this.task(async()=>{if(e.size>8e6)throw Error("Choose a file under 8 MB.");this.pending=await this.ws("import",{library:JSON.parse(await e.text())}),this.show("merge")})}native(t){this.task(async()=>{let{warnings:e,...s}=await this.ws("native",{entity_id:t});this.edit(s),this.dirty=!0,this.info=["Imported a draft. Check values before saving.",...e].join(" ")})}capture(t){this.task(async()=>{let e=await this.ws("capture",{targets:t.map(s=>s.entity_id)});for(let s of e.targets){let r=this.scene.targets.findIndex(c=>c.entity_id===s.entity_id),{settings:a,profile:h}=this.scene.targets[r];this.scene.targets[r]={...s,...a&&{settings:a},...h&&{profile:h}}}this.change(),this.info=["Captured "+e.targets.length+" states.",...e.warnings].join(" ")})}run(t,e){this.task(async()=>{this.report=await this.ws("run",{scene:t,dry_run:e}),this.show("report")})}activate(t){this.task(async()=>{let e=this.data.entities[t.id];if(!e||!this.ha.states[e]||this.ha.states[e].state==="unavailable")throw Error("Scene unavailable. Check the entity registry and refresh.");await this.ha.callService("scene","turn_on",{entity_id:e}),this.info=t.name+" activated"})}btn(t,e,s="",r="",a=!1){return o`<button
      class=${r}
      @click=${e}
      ?disabled=${a||this.busy}
    >
      ${s?I(s):d}${t}
    </button>`}tool(t,e,s){return o`<button
      class="tool"
      title=${t}
      aria-label=${t}
      @click=${s}
      ?disabled=${this.busy}
    >
      ${I(e)}
    </button>`}name(t){return this.ha.states[t]?.attributes.friendly_name||t}state(t){return this.ha.states[t]?.state||"missing"}message(){return this.error||this.info?o`<div role="alert" class="message ${this.error?"error":""}">
          <span>${this.error||this.info}</span>${this.tool("Dismiss","close",()=>{this.info=this.error="",this.requestUpdate()})}
        </div>`:d}render(){return o`<header>
        <div class="bar">
          <ha-menu-button .hass=${this.ha}></ha-menu-button
          ><strong>Advanced Scenes</strong
          ><span class="grow"></span
          >${this.busy?o`<progress aria-label="Working"></progress>`:this.tool("Refresh","refresh",()=>this.leave(()=>this.load()))}
        </div>
        <nav>
          ${["Scenes","Profiles","Defaults","Activity"].map((t,e)=>o`<button aria-current=${t===this.page?"page":"false"} ?disabled=${this.busy||!this.data} @click=${()=>this.go(t)}>${I(["palette-outline","tune-variant","cog-outline","pulse"][e])}${t}</button>`)}
        </nav>
      </header>
      <main aria-busy=${this.busy} ?inert=${this.busy}>
        ${this.modal?d:this.message()}
        ${this.data?this.scene?this.editor(this.scene):this.profile?this.profileEditor(this.profile):this.page==="Scenes"?this.scenes():this.page==="Profiles"?this.profiles():this.page==="Defaults"?this.global():this.activity():d}
      </main>
      ${this.modal?this.dialog():d}`}heading(t,e,s=d){return o`<div class="heading">
      <div class="grow">
        <h1>${t}</h1>
        <p>${e}</p>
      </div>
      <div class="actions">${s}</div>
    </div>`}scenes(){let t=this.lib.scenes.filter(e=>[e.name,...e.targets.map(s=>s.entity_id)].join(" ").toLowerCase().includes(this.filter.toLowerCase()));return o`${this.heading("Scenes","Manage independent scenes and activate them anywhere in Home Assistant.",o`${this.btn("Import",()=>this.show("import"),"tray-arrow-down")}${this.btn("New scene",()=>this.edit(ae()),"plus","primary")}`)}
    ${this.lib.scenes.length?o`<div class="line">
              <input
                class="search"
                type="search"
                placeholder="Find a scene or entity"
                aria-label="Search scenes"
                .value=${this.filter}
                @input=${e=>{this.filter=b(e),this.requestUpdate()}}
              /><span class="grow"></span
              >${this.btn("Export all",()=>this.download(),"tray-arrow-up")}
            </div>
            <div class="grid">
              ${St(t,e=>e.id,e=>o`<section class="card">
                    <div class="stripe">
                      ${e.targets.slice(0,12).map(s=>o`<i style=${Et({background:kt(s)})}></i>`)}
                    </div>
                    <div class="line">
                      <span class="tile"
                        ><ha-icon
                          .icon=${e.icon||"mdi:palette-outline"}
                        ></ha-icon
                      ></span>
                      <div class="grow">
                        <h2>${e.name}</h2>
                        <small
                          >${this.data.entities[e.id]} · ${e.targets.length}
                          targets</small
                        >
                      </div>
                      ${this.tool("Edit "+e.name,"pencil-outline",()=>this.edit(e))}
                    </div>
                    <p>
                      ${e.targets.slice(0,3).map(s=>this.name(s.entity_id)).join(" · ")}${e.targets.length>3?" +"+(e.targets.length-3):""}
                    </p>
                    <div class="line bottom">
                      ${this.btn("Activate",()=>this.activate(e),"play","soft")}<span
                        class="grow"
                      ></span
                      >${this.tool("Dry run","file-search-outline",()=>this.run(e,!0))}${this.tool("Duplicate","content-copy",()=>this.edit(e,!0))}${this.tool("Export","tray-arrow-up",()=>this.download(e))}${this.tool("Delete","delete-outline",()=>this.removeItem(e))}
                    </div>
                  </section>`)}
            </div>
            ${t.length?"":o`<p>No matching scenes.</p>`}`:o`<section class="empty">
            <div class="art">${I("palette-outline")}</div>
            <h2>Create your first scene</h2>
            <p>
              Start with a few devices, capture their current settings, or bring
              in an existing scene.
            </p>
            <div class="actions">
              ${this.btn("Start from scratch",()=>this.edit(ae()),"plus","primary")}${this.btn("Import scenes",()=>this.show("import"),"tray-arrow-down")}
            </div>
          </section>`}`}settings(t,e=!1){let s=t.settings??{},r=(a,h,c=!1)=>{t.settings??={},h===""?delete t.settings[a]:t.settings[a]=c?Number(h):h==="false"?!1:h==="true"?!0:h,this.change()};return o`<div class="settings">
      ${re.map(([a,h,c,u])=>{let f=s[a]??"",p=e?this.data.defaults[a]:this.lib.settings[a]??this.data.defaults[a];return o`<label
          ><span>${h}${u?o`<small>${u}</small>`:d}</span>
          ${typeof c=="number"?o`<input
                  type="number"
                  min=${a==="color_temp_offset_mireds"?1:0}
                  max=${c}
                  step=${a==="transition"?.1:1}
                  .value=${String(f)}
                  placeholder=${e?String(p):"Inherit"}
                  @change=${g=>r(a,b(g),!0)}
                />`:o`<select @change=${g=>r(a,b(g))}>
                  ${B(["",...c],f,g=>g?E(g):e?"Default · "+E(p):"Inherit")}
                </select>`}</label
        >`})}
    </div>`}assignment(t){return o`<label
      >Profile<select
        @change=${e=>{b(e)?t.profile=b(e):delete t.profile,this.change()}}
      >
        ${B(["",...this.lib.profiles.map(e=>e.id)],t.profile||"",e=>this.lib.profiles.find(s=>s.id===e)?.name||"Automatic")}
      </select></label
    >`}profiles(){return o`${this.heading("Compatibility profiles","Match lights automatically or assign a profile in the scene editor.",o`${this.btn("Export all",()=>this.download(),"tray-arrow-up")}${this.btn("New profile",()=>this.editProfile(),"plus","primary")}`)}
    ${this.lib.profiles.length?o`<div class="grid">
            ${this.lib.profiles.map(t=>o`<section class="card">
                  <h2>${t.name}</h2>
                  <p>
                    ${Object.entries(t.match).map(([e,s])=>E(e)+" · "+s).join(", ")||"Manual assignment"}
                  </p>
                  <small>Profile ID</small><code>${t.id}</code>
                  <div class="bottom line">
                    ${this.btn("Edit",()=>this.editProfile(t),"pencil-outline","soft")}<span
                      class="grow"
                    ></span
                    >${this.tool("Delete","delete-outline",()=>this.removeItem(t))}
                  </div>
                </section>`)}
          </div>`:o`<section class="empty">
            <div class="art">${I("tune-variant")}</div>
            <h2>Fine-tune a set of lights</h2>
            <p>
              Start with one manufacturer, model, integration, device or light.
              Leave all filters empty for manual assignment.
            </p>
          </section>`}`}profileEditor(t){return o`${this.heading("Edit profile","Every filled filter must match. Leave all filters blank for manual assignment.")}
      <section>
        <label
          >Profile name<input
            .value=${t.name}
            @input=${e=>{t.name=b(e),this.change()}}
        /></label>
        <h2>Automatic matching</h2>
        <div class="grid">
          ${we.map(e=>{let s=[...new Set(Object.values(this.data.metadata).map(r=>r[e]).filter(Boolean))];return o`<label
              >${E(e)}<input
                list=${e}
                placeholder="Any"
                .value=${t.match[e]||""}
                @input=${r=>{b(r)?t.match[e]=b(r):delete t.match[e],this.change()}}
              /><datalist id=${e}>
                ${s.map(r=>o`<option .value=${r}></option>`)}
              </datalist></label
            >`})}
        </div>
        <p>
          ${Object.keys(t.match).length?Object.values(this.data.metadata).filter(e=>Object.entries(t.match).every(([s,r])=>e[s]?.toLowerCase()===r.trim().toLowerCase())).length+" matching lights":"Manual assignment only"}
        </p>
      </section>
      <section>
        <h2>Command settings</h2>
        ${this.settings(t)}
      </section>
      ${this.footer("Save profile",!t.name.trim())}`}global(){return this.defaults??=structuredClone(this.lib.settings),o`${this.heading("Execution defaults","Leave values blank to use built-in defaults. Profiles and scene settings can override each field.")}
      <section>${this.settings({settings:this.defaults},!0)}</section>
      ${this.footer("Save defaults",!1,o`${this.btn("Reset",()=>{this.defaults={},this.change()},"restore")}`)}`}footer(t,e,s=d){return o`<footer>
      ${s}<span class="grow"></span
      >${this.btn("Cancel",()=>this.go(this.page))}${this.btn(t,()=>this.commit(),"check","primary",e)}
    </footer>`}editor(t){let e=t.targets.filter(a=>this.selected.has(a.entity_id)),s=!!t.name.trim()&&!!t.targets.length,r=this.lib.scenes.some(a=>a.id===t.id);return o`${this.heading(r?"Edit scene":"New scene",this.data.entities[t.id]||"New targets start with power on. Other attributes are left untouched.",o`${this.btn("Export draft",()=>this.download(t),"tray-arrow-up","",!s)}`)}
      <section class="identity">
        <label
          >Scene name<input
            placeholder="Evening reading"
            maxlength="120"
            .value=${t.name}
            @input=${a=>{t.name=b(a),this.change()}}
        /></label>
        <label
          >Icon<input
            placeholder="mdi:palette-outline"
            .value=${t.icon||""}
            @input=${a=>{b(a)?t.icon=b(a):delete t.icon,this.change()}}
        /></label>
        ${this.assignment(t)}
        <details>
          <summary>Scene execution settings</summary>
          ${this.settings(t)}
        </details>
      </section>
      <div class="editor">
        <section>
          <div class="line">
            <h2 class="grow">Targets · ${t.targets.length}</h2>
            ${this.btn("Add entities",()=>{this.picked.clear(),this.replacing=void 0,this.query="",this.show("add")},"plus","soft")}
          </div>
          ${t.targets.length?o`<div class="line">
                    <label class="check grow"
                      ><input
                        type="checkbox"
                        .checked=${t.targets.length===e.length}
                        .indeterminate=${!!e.length&&e.length<t.targets.length}
                        @change=${()=>{this.selected=e.length===t.targets.length?new Set:new Set(t.targets.map(a=>a.entity_id)),this.requestUpdate()}}
                      />Select all</label
                    >${this.btn("Capture all",()=>this.capture(t.targets),"camera-outline")}
                  </div>
                  <div class="scroll">
                    ${St(t.targets,a=>a.entity_id,a=>{let h=a.entity_id,c=this.state(h),u=z.find(f=>a[f]!=null);return o`<div
                          class="target ${this.selected.has(h)?"active":""}"
                        >
                          <input
                            type="checkbox"
                            .checked=${this.selected.has(h)}
                            aria-label=${"Select "+h}
                            @change=${()=>{this.selected.delete(h)||this.selected.add(h),this.requestUpdate()}}
                          />
                          <button
                            class="grow entity"
                            @click=${()=>{this.selected=new Set([h]),this.requestUpdate()}}
                          >
                            <span
                              >${this.name(h)}<small
                                >${h} · ${c}</small
                              ></span
                            >
                            <small
                              >${E(a.power)}${a.power!=="off"?[a.brightness!=null?Math.round(a.brightness*100/255)+"%":a.brightness_pct!=null?a.brightness_pct+"%":"",u?Q[u]:""].filter(Boolean).map(f=>" · "+f):d}</small
                            ></button
                          ><i
                            class="dot"
                            style=${Et({background:kt(a)})}
                          ></i>
                        </div>`})}
                  </div>`:o`<p>
                  Choose lights, groups and other on/off entities. Individual
                  targets take precedence over groups.
                </p>`}
        </section>
        <section>
          ${e.length?this.controls(e):o`<h2>Device controls</h2>
                  <p>
                    Select one target to edit its settings. Check multiple
                    targets to change them together.
                  </p>`}
        </section>
      </div>
      ${this.footer("Save scene",!s,o`${this.btn("Dry run",()=>this.run(t,!0),"file-search-outline","",!s)}${this.btn("Live preview",()=>this.confirm("Apply this draft to real devices now? Changes will remain until you change the devices again.",()=>this.run(t,!1)),"play","soft",!s)}`)}`}controls(t){let e=this.scene,s=t[0],r=t.filter(l=>l.entity_id.startsWith("light.")),a=(l,$=r)=>$.every(R=>JSON.stringify(R[l])===JSON.stringify($[0][l]))?$[0]?.[l]:null,h=a("power",t),c=r.map(l=>this.ha.states[l.entity_id]?.attributes||{}),u=c.map(l=>l.supported_color_modes||[]),f=(...l)=>u.every($=>!$.length||$.includes("unknown")||$.some(R=>l.includes(R))),p=u.every(l=>!l.includes("onoff")),g=f("rgb","hs","xy","rgbw","rgbww"),m=Math.max(1e3,...c.map(l=>l.min_color_temp_kelvin||1e3)),y=Math.min(4e4,...c.map(l=>l.max_color_temp_kelvin||4e4)),x=z.filter(l=>r.some($=>$[l]!=null)||(l==="color_temp_kelvin"?f("color_temp","rgbww")&&m<=y:["rgbw_color","rgbww_color","white"].includes(l)?f(l.split("_")[0]):g)),k=r.map(l=>z.find($=>l[$]!=null)||""),v=k.every(l=>l===k[0])?k[0]:"mixed",T=a(v),_=(l,$=[],R=r)=>{for(let W of R){for(let le of $)delete W[le];Object.assign(W,l)}this.change()},Pt=l=>{let $={rgb_color:[255,175,90],color_temp_kelvin:Math.min(y,Math.max(m,3e3)),hs_color:[32,85],xy_color:[.4,.4],rgbw_color:[255,120,0,0],rgbww_color:[255,120,0,0,0],color_name:"coral",white:200};_(l?{[l]:$[l]}:{},l==="white"?[...z,"brightness","brightness_pct"]:z)},dt=a("brightness"),Tt=a("brightness_pct"),q=dt!=null||Tt!=null,ut=dt!=null?Math.round(dt*100/255):Tt??75,Rt=l=>_({brightness_pct:Number(b(l))},["brightness"]),oe=(c[0]?.effect_list||[]).filter(l=>c.every($=>$.effect_list?.includes(l))),Ut=[...new Set([...oe,...r.map(l=>l.effect).filter(Boolean)])];return o`<div class="line">
        <h2 class="grow">
          ${t.length===1?this.name(s.entity_id):t.length+" selected"}
        </h2>
        ${t.length===1?this.tool("Replace target","swap-horizontal",()=>{this.picked.clear(),this.replacing=s,this.query="",this.show("add")}):d}
        ${this.tool("Capture selected states","camera-outline",()=>this.capture(t))}${this.tool("Remove selected targets","delete-outline",()=>{e.targets=e.targets.filter(l=>!t.includes(l)),this.selected.clear(),this.change()})}
      </div>
      ${t.length>1?o`<p>Changes apply to the selection. Light controls apply only to lights.</p>`:o`<small>${s.entity_id} · ${this.state(s.entity_id)}</small>`}
      <label
        >Power<select
          @change=${l=>_({power:b(l)},[],t)}
        >
          ${h===null?o`<option disabled selected>Mixed</option>`:d}${B(["on","off","keep"],h,l=>l==="keep"?"Leave unchanged":E(l))}
        </select></label
      >
      ${h==="keep"?o`<small>Attributes apply only if the device is already on.</small>`:d}
      ${r.length&&h!=="off"?o`
              ${p&&!k.includes("white")?o`<div class="control">
                      <label class="check"
                        ><input
                          type="checkbox"
                          .checked=${q}
                          .indeterminate=${!q&&r.some(l=>l.brightness!=null||l.brightness_pct!=null)}
                          @change=${()=>_(q?{}:{brightness_pct:75},["brightness","brightness_pct"])}
                        />Brightness ${q?"· "+ut+"%":""}</label
                      >
                      ${q?o`<div class="line"><input type="range" aria-label="Brightness percentage" min="0" max="100" .value=${String(ut)} @input=${Rt} /><input type="number" min="0" max="100" aria-label="Brightness value" .value=${String(ut)} @change=${Rt} /></div>`:null}
                    </div>`:d}
              ${x.length?o`<label
                      >Color<select
                        @change=${l=>Pt(b(l))}
                      >
                        ${v==="mixed"?o`<option disabled selected>Mixed</option>`:d}${B(["",...x],v,l=>Q[l]||"Leave unchanged")}
                      </select></label
                    >`:d}
              ${v&&v!=="mixed"?T==null?this.btn("Set common "+Q[v],()=>Pt(v),"palette-outline"):v==="white"||v==="color_temp_kelvin"?o`<div class="line">
                          <input
                            class=${v==="white"?"":"kelvin"}
                            type="range"
                            aria-label=${Q[v]}
                            min=${v==="white"?1:m}
                            max=${v==="white"?255:y}
                            .value=${String(T)}
                            @input=${l=>_({[v]:Number(b(l))})}
                          /><input
                            aria-label=${v==="white"?"White level":"Kelvin"}
                            type="number"
                            .value=${String(T)}
                            @change=${l=>_({[v]:Number(b(l))})}
                          />
                        </div>`:v==="color_name"?o`<input
                            aria-label="Color name"
                            .value=${T}
                            @input=${l=>_({[v]:b(l)})}
                          />`:o`<div class="channels">
                            ${v==="rgb_color"?o`<input
                                    type="color"
                                    aria-label="Pick color"
                                    .value=${"#"+T.map(l=>l.toString(16).padStart(2,"0")).join("")}
                                    @input=${l=>_({[v]:b(l).slice(1).match(/../g).map($=>parseInt($,16))})}
                                  />`:d}
                            ${T.map((l,$)=>o`<label
                                  >${(v==="rgbww_color"?["R","G","B","CW","WW"]:v.split("_")[0].toUpperCase())[$]}<input
                                    type="number"
                                    min="0"
                                    max=${v==="xy_color"?1:v==="hs_color"?[360,100][$]:255}
                                    step=${v==="xy_color"?.001:1}
                                    .value=${String(l)}
                                    @change=${R=>{let W=[...T];W[$]=Number(b(R)),_({[v]:W})}}
                                /></label>`)}
                          </div>`:d}
              ${Ut.length?o`<label
                      >Effect<select
                        @change=${l=>_(b(l)?{effect:b(l)}:{},["effect"])}
                      >
                        ${B(["",...Ut],a("effect")||"",l=>l||"Leave unchanged")}
                      </select></label
                    >`:null}
            `:d}
      ${r.length?o`<details>
              <summary>Light execution settings</summary>
              ${t.length===1?o`${this.assignment(s)}${this.settings(s)}`:o`<label
                      >Assign a shared profile<select
                        @change=${l=>_(b(l)?{profile:b(l)}:{},["profile"])}
                      >
                        ${a("profile")===null?o`<option selected disabled>Mixed</option>`:d}${B(["",...this.lib.profiles.map(l=>l.id)],a("profile")||"",l=>this.lib.profiles.find($=>$.id===l)?.name||"Automatic")}
                      </select></label
                    >`}
            </details>`:d}`}add(){let t=[...this.picked].map(e=>({entity_id:e,power:"on"}));this.replacing?this.replacing.entity_id=t[0].entity_id:this.scene.targets.push(...t),this.selected=new Set(this.picked),this.close(),this.change()}dialog(){let t={add:this.replacing?"Replace target":"Add entities",import:"Import scenes",merge:"Review import",confirm:"Confirm",report:this.report?.dry_run?"Dry run":"Live preview"}[this.modal];return o`<dialog aria-label=${t} @cancel=${()=>this.close()}>
      <div class="line">
        <h2 class="grow">${t}</h2>
        ${this.tool("Close","close",()=>this.close())}
      </div>
      ${this.message()}
      ${this.modal==="confirm"?o`<p>${this.confirmText}</p>
              <div class="actions">
                ${this.btn("Cancel",()=>this.close())}${this.btn("Continue",()=>{this.close(),this.confirmAction?.()},"","primary")}
              </div>`:this.modal==="report"?this.runDetails(this.report):this.modal==="merge"?this.merge():this.modal==="import"?o`<label
                      >Advanced Scenes JSON<input
                        type="file"
                        accept=".json,application/json"
                        @change=${this.file}
                    /></label>
                    <h3>Copy a native scene</h3>
                    <p>
                      Open a draft without changing the original. Only supported
                      states and attributes are copied.
                    </p>
                    <div class="scroll">
                      ${Object.entries(this.data.native).map(([e,s])=>o`<button
                            class="entity"
                            @click=${()=>this.native(e)}
                          >
                            <span>${s}<small>${e}</small></span
                            >${I("chevron-right")}
                          </button>`)}${Object.keys(this.data.native).length?"":"No loaded native scenes found."}
                    </div>`:this.picker()}
    </dialog>`}merge(){let t=this.pending.scenes.slice(this.lib.scenes.length),e=this.pending.profiles.slice(this.lib.profiles.length);return o`<p>
        Add ${t.length} scenes and ${e.length} profiles. Existing
        scenes and global defaults are preserved. Imported matching profiles can
        affect existing lights.
      </p>
      <div class="scroll">
        ${t.map(s=>o`<h3>${s.name}</h3>
              <p>
                ${s.targets.map(r=>r.entity_id+" · "+r.power+(this.ha.states[r.entity_id]?"":" (missing)")).join(", ")}
              </p>`)}
        ${e.map(s=>o`<h3>${s.name}</h3>
              <code>${JSON.stringify(s.match)}</code
              ><code>${JSON.stringify(s.settings)}</code>`)}
      </div>
      ${this.btn("Import copies",()=>this.save(this.pending),"tray-arrow-down","primary")}`}picker(){let t=new Set(this.scene.targets.map(s=>s.entity_id)),e=Object.keys(this.ha.states).filter(s=>this.data.domains.includes(s.split(".")[0])&&(!this.replacing||this.replacing.entity_id.split(".")[0]===s.split(".")[0])&&!t.has(s)&&(s+" "+this.name(s)).toLowerCase().includes(this.query.toLowerCase())).sort();return o`${this.replacing?o`<p>Choose another ${this.replacing.entity_id.split(".")[0]} for ${this.replacing.entity_id}. Its scene settings will carry over. Check support with a dry run.</p>`:d}<input
        autofocus
        aria-label="Search entities"
        type="search"
        placeholder="Search by name or entity ID"
        .value=${this.query}
        @input=${s=>{this.query=b(s),this.requestUpdate()}}
      />
      <div class="scroll picker">
        ${e.slice(0,200).map(s=>o`<label class="check"
              ><input
                type=${this.replacing?"radio":"checkbox"}
                .checked=${this.picked.has(s)}
                @change=${()=>{this.replacing&&this.picked.clear(),this.picked.delete(s)||this.picked.add(s),this.requestUpdate()}}
              /><span class="grow">${this.name(s)}<small>${s}</small></span
              ><small>${this.state(s)}</small></label
            >`)}${e.length>200?"Showing 200 results. Narrow the search.":e.length?"":"No matching entities."}
      </div>
      <div class="actions">
        ${this.btn(this.replacing?"Replace":"Add selected ("+this.picked.size+")",()=>this.add(),this.replacing?"swap-horizontal":"plus","primary",!this.picked.size)}
      </div>`}activity(){return o`${this.heading("Activity","The last 30 runs since setup. Sent means Home Assistant completed the call. Physical output cannot be verified.",this.btn("Refresh activity",()=>this.load(),"refresh"))}
    ${this.runs.length?this.runs.map(t=>o`<section>
                <details>
                  <summary>
                    ${t.name} · ${t.dry_run?"Dry run":"Live"} ·
                    ${t.results.length} devices · ${t.duration_ms} ms
                    ${pt(t)?"· "+pt(t)+" failed":""}<small
                      >${new Date(t.started).toLocaleString()}</small
                    >
                  </summary>
                  ${this.runDetails(t)}
                </details>
              </section>`):o`<section class="empty">
            <h2>No activity yet</h2>
            <p>
              Run a scene, try a dry run, or call an Advanced Scenes action.
            </p>
          </section>`}`}runDetails(t){return o`<p>
        ${t.dry_run?"No commands sent. Delays shown are planned waits.":"Commands were sent to real devices."}
        ${pt(t)} failed or unavailable.
      </p>
      ${t.results.map(e=>o`<details
            class="result"
            ?open=${t.results.length<4||!!e.error}
          >
            <summary>
              ${e.entity_id} · ${E(e.status)} · ${e.duration_ms} ms
            </summary>
            <small
              >From ${e.source} · Initially ${e.initial} · Queued ${e.queue_ms}
              ms</small
            >
            <p>
              ${e.profiles?.join(" → ")||"No profile"} ${e.notes.join(" · ")}
            </p>
            ${e.error?o`<p class="error">${e.error}</p>`:d}
            <ol>
              ${e.commands.map(s=>o`<li><small>${s.delay_ms?"Wait "+s.delay_ms+" ms · ":""}${s.at_ms!==void 0?"+"+s.at_ms+" ms · "+s.duration_ms+" ms call":""}</small><code>${e.entity_id.split(".")[0]}.${s.service} ${JSON.stringify(s.data)}</code></li>`)}
            </ol>
            ${e.settings?o`<details>
                    <summary>Effective settings</summary>
                    <code>${JSON.stringify(e.settings,null,2)}</code>
                  </details>`:d}
          </details>`)}`}};customElements.get("advanced-scenes-panel")||customElements.define("advanced-scenes-panel",Ct);
