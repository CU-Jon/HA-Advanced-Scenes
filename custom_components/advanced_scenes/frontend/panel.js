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
/*! Icon names from @mdi/svg by Pictogrammers
Pictogrammers Free License
--------------------------

This icon collection is released as free, open source, and GPL friendly by
the [Pictogrammers](http://pictogrammers.com/) icon group. You may use it
for commercial projects, open source projects, or anything really.

# Icons: Apache 2.0 (https://www.apache.org/licenses/LICENSE-2.0)
Some of the icons are redistributed under the Apache 2.0 license. All other
icons are either redistributed under their respective licenses or are
distributed under the Apache 2.0 license.

# Fonts: Apache 2.0 (https://www.apache.org/licenses/LICENSE-2.0)
All web and desktop fonts are distributed under the Apache 2.0 license. Web
and desktop fonts contain some icons that are redistributed under the Apache
2.0 license. All other icons are either redistributed under their respective
licenses or are distributed under the Apache 2.0 license.

# Code: MIT (https://opensource.org/licenses/MIT)
The MIT license applies to all non-font and non-icon files.
*/
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var te=globalThis,ie=te.ShadowRoot&&(te.ShadyCSS===void 0||te.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ve=Symbol(),De=new WeakMap,F=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==ve)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(ie&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=De.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&De.set(e,i))}return i}toString(){return this.cssText}},Oe=r=>new F(typeof r=="string"?r:r+"",void 0,ve),J=(r,...i)=>{let e=r.length===1?r[0]:i.reduce((t,s,n)=>t+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+r[n+1],r[0]);return new F(e,r,ve)},He=(r,i)=>{if(ie)r.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),s=te.litNonce;s!==void 0&&t.setAttribute("nonce",s),t.textContent=e.cssText,r.appendChild(t)}},$e=ie?r=>r:r=>r instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return Oe(e)})(r):r;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:ut,defineProperty:gt,getOwnPropertyDescriptor:mt,getOwnPropertyNames:ft,getOwnPropertySymbols:vt,getPrototypeOf:$t}=Object,se=globalThis,je=se.trustedTypes,bt=je?je.emptyScript:"",yt=se.reactiveElementPolyfillSupport,K=(r,i)=>r,be={toAttribute(r,i){switch(i){case Boolean:r=r?bt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,i){let e=r;switch(i){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},ze=(r,i)=>!ut(r,i),Ie={attribute:!0,type:String,converter:be,reflect:!1,useDefault:!1,hasChanged:ze};Symbol.metadata??=Symbol("metadata"),se.litPropertyMetadata??=new WeakMap;var A=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=Ie){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),s=this.getPropertyDescriptor(i,t,e);s!==void 0&&gt(this.prototype,i,s)}}static getPropertyDescriptor(i,e,t){let{get:s,set:n}=mt(this.prototype,i)??{get(){return this[e]},set(a){this[e]=a}};return{get:s,set(a){let c=s?.call(this);n?.call(this,a),this.requestUpdate(i,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Ie}static _$Ei(){if(this.hasOwnProperty(K("elementProperties")))return;let i=$t(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(K("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K("properties"))){let e=this.properties,t=[...ft(e),...vt(e)];for(let s of t)this.createProperty(s,e[s])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let s=this._$Eu(e,t);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let s of t)e.unshift($e(s))}else i!==void 0&&e.push($e(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return He(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,t);if(s!==void 0&&t.reflect===!0){let n=(t.converter?.toAttribute!==void 0?t.converter:be).toAttribute(e,t.type);this._$Em=i,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(i,e){let t=this.constructor,s=t._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let n=t.getPropertyOptions(s),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:be;this._$Em=s;let c=a.fromAttribute(e,n.type);this[s]=c??this._$Ej?.get(s)??c,this._$Em=null}}requestUpdate(i,e,t,s=!1,n){if(i!==void 0){let a=this.constructor;if(s===!1&&(n=this[i]),t??=a.getPropertyOptions(i),!((t.hasChanged??ze)(n,e)||t.useDefault&&t.reflect&&n===this._$Ej?.get(i)&&!this.hasAttribute(a._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:s,wrapped:n},a){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,a??e??this[i]),n!==!0||a!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[s,n]of t){let{wrapped:a}=n,c=this[s];a!==!0||this._$AL.has(s)||c===void 0||this.C(s,void 0,n,c)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[K("elementProperties")]=new Map,A[K("finalized")]=new Map,yt?.({ReactiveElement:A}),(se.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var xe=globalThis,qe=r=>r,re=xe.trustedTypes,Be=re?re.createPolicy("lit-html",{createHTML:r=>r}):void 0,we="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,_e="?"+E,xt=`<${_e}>`,M=document,Z=()=>M.createComment(""),Y=r=>r===null||typeof r!="object"&&typeof r!="function",Se=Array.isArray,Ge=r=>Se(r)||typeof r?.[Symbol.iterator]=="function",ye=`[ 	
\f\r]`,G=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,We=/-->/g,Ve=/>/g,U=RegExp(`>|${ye}(?:([^\\s"'>=/]+)(${ye}*=${ye}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Fe=/'/g,Je=/"/g,Ze=/^(?:script|style|textarea|title)$/i,Ae=r=>(i,...e)=>({_$litType$:r,strings:i,values:e}),o=Ae(1),Ut=Ae(2),Lt=Ae(3),_=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Ke=new WeakMap,L=M.createTreeWalker(M,129);function Ye(r,i){if(!Se(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Be!==void 0?Be.createHTML(i):i}var Qe=(r,i)=>{let e=r.length-1,t=[],s,n=i===2?"<svg>":i===3?"<math>":"",a=G;for(let c=0;c<e;c++){let h=r[c],u,m,p=-1,f=0;for(;f<h.length&&(a.lastIndex=f,m=a.exec(h),m!==null);)f=a.lastIndex,a===G?m[1]==="!--"?a=We:m[1]!==void 0?a=Ve:m[2]!==void 0?(Ze.test(m[2])&&(s=RegExp("</"+m[2],"g")),a=U):m[3]!==void 0&&(a=U):a===U?m[0]===">"?(a=s??G,p=-1):m[1]===void 0?p=-2:(p=a.lastIndex-m[2].length,u=m[1],a=m[3]===void 0?U:m[3]==='"'?Je:Fe):a===Je||a===Fe?a=U:a===We||a===Ve?a=G:(a=U,s=void 0);let g=a===U&&r[c+1].startsWith("/>")?" ":"";n+=a===G?h+xt:p>=0?(t.push(u),h.slice(0,p)+we+h.slice(p)+E+g):h+E+(p===-2?c:g)}return[Ye(r,n+(r[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},Q=class r{constructor({strings:i,_$litType$:e},t){let s;this.parts=[];let n=0,a=0,c=i.length-1,h=this.parts,[u,m]=Qe(i,e);if(this.el=r.createElement(u,t),L.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=L.nextNode())!==null&&h.length<c;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(we)){let f=m[a++],g=s.getAttribute(p).split(E),v=/([.?@])?(.*)/.exec(f);h.push({type:1,index:n,name:v[2],strings:g,ctor:v[1]==="."?ae:v[1]==="?"?oe:v[1]==="@"?le:D}),s.removeAttribute(p)}else p.startsWith(E)&&(h.push({type:6,index:n}),s.removeAttribute(p));if(Ze.test(s.tagName)){let p=s.textContent.split(E),f=p.length-1;if(f>0){s.textContent=re?re.emptyScript:"";for(let g=0;g<f;g++)s.append(p[g],Z()),L.nextNode(),h.push({type:2,index:++n});s.append(p[f],Z())}}}else if(s.nodeType===8)if(s.data===_e)h.push({type:2,index:n});else{let p=-1;for(;(p=s.data.indexOf(E,p+1))!==-1;)h.push({type:7,index:n}),p+=E.length-1}n++}}static createElement(i,e){let t=M.createElement("template");return t.innerHTML=i,t}};function N(r,i,e=r,t){if(i===_)return i;let s=t!==void 0?e._$Co?.[t]:e._$Cl,n=Y(i)?void 0:i._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(r),s._$AT(r,e,t)),t!==void 0?(e._$Co??=[])[t]=s:e._$Cl=s),s!==void 0&&(i=N(r,s._$AS(r,i.values),s,t)),i}var ne=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,s=(i?.creationScope??M).importNode(e,!0);L.currentNode=s;let n=L.nextNode(),a=0,c=0,h=t[0];for(;h!==void 0;){if(a===h.index){let u;h.type===2?u=new O(n,n.nextSibling,this,i):h.type===1?u=new h.ctor(n,h.name,h.strings,this,i):h.type===6&&(u=new he(n,this,i)),this._$AV.push(u),h=t[++c]}a!==h?.index&&(n=L.nextNode(),a++)}return L.currentNode=M,s}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},O=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=N(this,i,e),Y(i)?i===d||i==null||i===""?(this._$AH!==d&&this._$AR(),this._$AH=d):i!==this._$AH&&i!==_&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Ge(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==d&&Y(this._$AH)?this._$AA.nextSibling.data=i:this.T(M.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,s=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=Q.createElement(Ye(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===s)this._$AH.p(e);else{let n=new ne(s,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(i){let e=Ke.get(i.strings);return e===void 0&&Ke.set(i.strings,e=new Q(i)),e}k(i){Se(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,s=0;for(let n of i)s===e.length?e.push(t=new r(this.O(Z()),this.O(Z()),this,this.options)):t=e[s],t._$AI(n),s++;s<e.length&&(this._$AR(t&&t._$AB.nextSibling,s),e.length=s)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=qe(i).nextSibling;qe(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},D=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,s,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=i,this.name=e,this._$AM=s,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=d}_$AI(i,e=this,t,s){let n=this.strings,a=!1;if(n===void 0)i=N(this,i,e,0),a=!Y(i)||i!==this._$AH&&i!==_,a&&(this._$AH=i);else{let c=i,h,u;for(i=n[0],h=0;h<n.length-1;h++)u=N(this,c[t+h],e,h),u===_&&(u=this._$AH[h]),a||=!Y(u)||u!==this._$AH[h],u===d?i=d:i!==d&&(i+=(u??"")+n[h+1]),this._$AH[h]=u}a&&!s&&this.j(i)}j(i){i===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},ae=class extends D{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===d?void 0:i}},oe=class extends D{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==d)}},le=class extends D{constructor(i,e,t,s,n){super(i,e,t,s,n),this.type=5}_$AI(i,e=this){if((i=N(this,i,e,0)??d)===_)return;let t=this._$AH,s=i===d&&t!==d||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,n=i!==d&&(t===d||s);s&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},he=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){N(this,i)}},Xe={M:we,P:E,A:_e,C:1,L:Qe,R:ne,D:Ge,V:N,I:O,H:D,N:oe,U:le,B:ae,F:he},wt=xe.litHtmlPolyfillSupport;wt?.(Q,O),(xe.litHtmlVersions??=[]).push("3.3.3");var et=(r,i,e)=>{let t=e?.renderBefore??i,s=t._$litPart$;if(s===void 0){let n=e?.renderBefore??null;t._$litPart$=s=new O(i.insertBefore(Z(),n),n,void 0,e??{})}return s._$AI(r),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ee=globalThis,S=class extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=et(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return _}};S._$litElement$=!0,S.finalized=!0,Ee.litElementHydrateSupport?.({LitElement:S});var _t=Ee.litElementPolyfillSupport;_t?.({LitElement:S});(Ee.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ce={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},pe=r=>(...i)=>({_$litDirective$:r,values:i}),H=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,e,t){this._$Ct=i,this._$AM=e,this._$Ci=t}_$AS(i,e){return this.update(i,e)}update(i,e){return this.render(...e)}};/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:St}=Xe,tt=r=>r;var it=()=>document.createComment(""),j=(r,i,e)=>{let t=r._$AA.parentNode,s=i===void 0?r._$AB:i._$AA;if(e===void 0){let n=t.insertBefore(it(),s),a=t.insertBefore(it(),s);e=new St(n,a,r,r.options)}else{let n=e._$AB.nextSibling,a=e._$AM,c=a!==r;if(c){let h;e._$AQ?.(r),e._$AM=r,e._$AP!==void 0&&(h=r._$AU)!==a._$AU&&e._$AP(h)}if(n!==s||c){let h=e._$AA;for(;h!==n;){let u=tt(h).nextSibling;tt(t).insertBefore(h,s),h=u}}}return e},P=(r,i,e=r)=>(r._$AI(i,e),r),At={},st=(r,i=At)=>r._$AH=i,rt=r=>r._$AH,de=r=>{r._$AR(),r._$AA.remove()};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var nt=(r,i,e)=>{let t=new Map;for(let s=i;s<=e;s++)t.set(r[s],s);return t},ke=pe(class extends H{constructor(r){if(super(r),r.type!==ce.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,i,e){let t;e===void 0?e=i:i!==void 0&&(t=i);let s=[],n=[],a=0;for(let c of r)s[a]=t?t(c,a):a,n[a]=e(c,a),a++;return{values:n,keys:s}}render(r,i,e){return this.dt(r,i,e).values}update(r,[i,e,t]){let s=rt(r),{values:n,keys:a}=this.dt(i,e,t);if(!Array.isArray(s))return this.ut=a,n;let c=this.ut??=[],h=[],u,m,p=0,f=s.length-1,g=0,v=n.length-1;for(;p<=f&&g<=v;)if(s[p]===null)p++;else if(s[f]===null)f--;else if(c[p]===a[g])h[g]=P(s[p],n[g]),p++,g++;else if(c[f]===a[v])h[v]=P(s[f],n[v]),f--,v--;else if(c[p]===a[v])h[v]=P(s[p],n[v]),j(r,h[v+1],s[p]),p++,v--;else if(c[f]===a[g])h[g]=P(s[f],n[g]),j(r,s[p],s[f]),f--,g++;else if(u===void 0&&(u=nt(a,g,v),m=nt(c,p,f)),u.has(c[p]))if(u.has(c[f])){let x=m.get(a[g]),C=x!==void 0?s[x]:null;if(C===null){let $=j(r,s[p]);P($,n[g]),h[g]=$}else h[g]=P(C,n[g]),j(r,s[p],C),s[x]=null;g++}else de(s[f]),f--;else de(s[p]),p++;for(;g<=v;){let x=j(r,h[v+1]);P(x,n[g]),h[g++]=x}for(;p<=f;){let x=s[p++];x!==null&&de(x)}return this.ut=a,st(r,h),_}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var at="important",Et=" !"+at,Ce=pe(class extends H{constructor(r){if(super(r),r.type!==ce.ATTRIBUTE||r.name!=="style"||r.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce((i,e)=>{let t=r[e];return t==null?i:i+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${t};`},"")}update(r,[i]){let{style:e}=r.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(i)),this.render(i);for(let t of this.ft)i[t]==null&&(this.ft.delete(t),t.includes("-")?e.removeProperty(t):e[t]=null);for(let t in i){let s=i[t];if(s!=null){this.ft.add(t);let n=typeof s=="string"&&s.endsWith(Et);t.includes("-")||n?e.setProperty(t,n?s.slice(0,-11):s,n?at:""):e[t]=s}}return _}});var ot=J`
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
`;var ue="mdi:palette-outline",I=44,lt,Pe=class extends S{constructor(){super(...arguments);this.value="";this.native=!!customElements.get("ha-icon-picker");this.selector=!!customElements.get("ha-selector");this.icons=[];this.filtered=[];this.query="";this.open=!1;this.active=0;this.first=0}static{this.properties={value:{},hass:{attribute:!1}}}select(e){this.open=!1,this.value=e,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}})),this.requestUpdate()}nativeChange(e){e.stopPropagation(),this.select(e.detail.value||"")}async loadCustom(){let e=window.customIcons||{},s=(await Promise.allSettled(Object.entries(e).map(async([n,a])=>(await a.getIconList?.()||[]).map(({name:c})=>n+":"+c)))).flatMap(n=>n.status==="fulfilled"?n.value:[]);s.length&&(this.icons=[...this.icons,...s].sort(),this.filter(this.query))}begin(){this.open||(this.icons.length||(lt??="ab-testing abacus abjad-arabic abjad-hebrew abugida-devanagari abugida-thai access-point access-point-check access-point-minus access-point-network access-point-network-off access-point-off access-point-plus access-point-remove account account-alert account-alert-outline account-arrow-down account-arrow-down-outline account-arrow-left account-arrow-left-outline account-arrow-right account-arrow-right-outline account-arrow-up account-arrow-up-outline account-badge account-badge-outline account-box account-box-edit-outline account-box-minus-outline account-box-multiple account-box-multiple-outline account-box-outline account-box-plus-outline account-cancel account-cancel-outline account-card account-card-outline account-cash account-cash-outline account-check account-check-outline account-child account-child-circle account-child-outline account-circle account-circle-outline account-clock account-clock-outline account-cog account-cog-outline account-convert account-convert-outline account-cowboy-hat account-cowboy-hat-outline account-credit-card account-credit-card-outline account-details account-details-outline account-edit account-edit-outline account-eye account-eye-outline account-file account-file-outline account-file-text account-file-text-outline account-filter account-filter-outline account-group account-group-outline account-hard-hat account-hard-hat-outline account-heart account-heart-outline account-injury account-injury-outline account-key account-key-outline account-lock account-lock-open account-lock-open-outline account-lock-outline account-minus account-minus-outline account-multiple account-multiple-check account-multiple-check-outline account-multiple-minus account-multiple-minus-outline account-multiple-outline account-multiple-plus account-multiple-plus-outline account-multiple-remove account-multiple-remove-outline account-music account-music-outline account-network account-network-off account-network-off-outline account-network-outline account-off account-off-outline account-outline account-plus account-plus-outline account-question account-question-outline account-reactivate account-reactivate-outline account-remove account-remove-outline account-school account-school-outline account-search account-search-outline account-settings account-settings-outline account-star account-star-outline account-supervisor account-supervisor-circle account-supervisor-circle-outline account-supervisor-outline account-switch account-switch-outline account-sync account-sync-outline account-tag account-tag-outline account-tie account-tie-hat account-tie-hat-outline account-tie-outline account-tie-voice account-tie-voice-off account-tie-voice-off-outline account-tie-voice-outline account-tie-woman account-voice account-voice-off account-wrench account-wrench-outline adjust advertisements advertisements-off air-conditioner air-filter air-horn air-humidifier air-humidifier-off air-purifier air-purifier-off airbag airballoon airballoon-outline airplane airplane-alert airplane-check airplane-clock airplane-cog airplane-edit airplane-landing airplane-marker airplane-minus airplane-off airplane-plus airplane-remove airplane-search airplane-settings airplane-takeoff airport alarm alarm-bell alarm-check alarm-light alarm-light-off alarm-light-off-outline alarm-light-outline alarm-multiple alarm-note alarm-note-off alarm-off alarm-panel alarm-panel-outline alarm-plus alarm-snooze album alert alert-box alert-box-outline alert-circle alert-circle-check alert-circle-check-outline alert-circle-outline alert-decagram alert-decagram-outline alert-minus alert-minus-outline alert-octagon alert-octagon-outline alert-octagram alert-octagram-outline alert-outline alert-plus alert-plus-outline alert-remove alert-remove-outline alert-rhombus alert-rhombus-outline alien alien-outline align-horizontal-center align-horizontal-distribute align-horizontal-left align-horizontal-right align-vertical-bottom align-vertical-center align-vertical-distribute align-vertical-top all-inclusive all-inclusive-box all-inclusive-box-outline allergy alpha alpha-a alpha-a-box alpha-a-box-outline alpha-a-circle alpha-a-circle-outline alpha-b alpha-b-box alpha-b-box-outline alpha-b-circle alpha-b-circle-outline alpha-c alpha-c-box alpha-c-box-outline alpha-c-circle alpha-c-circle-outline alpha-d alpha-d-box alpha-d-box-outline alpha-d-circle alpha-d-circle-outline alpha-e alpha-e-box alpha-e-box-outline alpha-e-circle alpha-e-circle-outline alpha-f alpha-f-box alpha-f-box-outline alpha-f-circle alpha-f-circle-outline alpha-g alpha-g-box alpha-g-box-outline alpha-g-circle alpha-g-circle-outline alpha-h alpha-h-box alpha-h-box-outline alpha-h-circle alpha-h-circle-outline alpha-i alpha-i-box alpha-i-box-outline alpha-i-circle alpha-i-circle-outline alpha-j alpha-j-box alpha-j-box-outline alpha-j-circle alpha-j-circle-outline alpha-k alpha-k-box alpha-k-box-outline alpha-k-circle alpha-k-circle-outline alpha-l alpha-l-box alpha-l-box-outline alpha-l-circle alpha-l-circle-outline alpha-m alpha-m-box alpha-m-box-outline alpha-m-circle alpha-m-circle-outline alpha-n alpha-n-box alpha-n-box-outline alpha-n-circle alpha-n-circle-outline alpha-o alpha-o-box alpha-o-box-outline alpha-o-circle alpha-o-circle-outline alpha-p alpha-p-box alpha-p-box-outline alpha-p-circle alpha-p-circle-outline alpha-q alpha-q-box alpha-q-box-outline alpha-q-circle alpha-q-circle-outline alpha-r alpha-r-box alpha-r-box-outline alpha-r-circle alpha-r-circle-outline alpha-s alpha-s-box alpha-s-box-outline alpha-s-circle alpha-s-circle-outline alpha-t alpha-t-box alpha-t-box-outline alpha-t-circle alpha-t-circle-outline alpha-u alpha-u-box alpha-u-box-outline alpha-u-circle alpha-u-circle-outline alpha-v alpha-v-box alpha-v-box-outline alpha-v-circle alpha-v-circle-outline alpha-w alpha-w-box alpha-w-box-outline alpha-w-circle alpha-w-circle-outline alpha-x alpha-x-box alpha-x-box-outline alpha-x-circle alpha-x-circle-outline alpha-y alpha-y-box alpha-y-box-outline alpha-y-circle alpha-y-circle-outline alpha-z alpha-z-box alpha-z-box-outline alpha-z-circle alpha-z-circle-outline alphabet-aurebesh alphabet-cyrillic alphabet-greek alphabet-latin alphabet-piqad alphabet-tengwar alphabetical alphabetical-off alphabetical-variant alphabetical-variant-off altimeter ambulance ammunition ampersand amplifier amplifier-off anchor android android-studio angle-acute angle-obtuse angle-right angular angularjs animation animation-outline animation-play animation-play-outline ansible antenna anvil apache-kafka api api-off apple apple-finder apple-icloud apple-ios apple-keyboard-caps apple-keyboard-command apple-keyboard-control apple-keyboard-option apple-keyboard-shift apple-safari application application-array application-array-outline application-braces application-braces-outline application-brackets application-brackets-outline application-cog application-cog-outline application-edit application-edit-outline application-export application-import application-outline application-parentheses application-parentheses-outline application-settings application-settings-outline application-variable application-variable-outline approximately-equal approximately-equal-box apps apps-box arch archive archive-alert archive-alert-outline archive-arrow-down archive-arrow-down-outline archive-arrow-up archive-arrow-up-outline archive-cancel archive-cancel-outline archive-check archive-check-outline archive-clock archive-clock-outline archive-cog archive-cog-outline archive-edit archive-edit-outline archive-eye archive-eye-outline archive-lock archive-lock-open archive-lock-open-outline archive-lock-outline archive-marker archive-marker-outline archive-minus archive-minus-outline archive-music archive-music-outline archive-off archive-off-outline archive-outline archive-plus archive-plus-outline archive-refresh archive-refresh-outline archive-remove archive-remove-outline archive-search archive-search-outline archive-settings archive-settings-outline archive-star archive-star-outline archive-sync archive-sync-outline arm-flex arm-flex-outline arrange-bring-forward arrange-bring-to-front arrange-send-backward arrange-send-to-back arrow-all arrow-bottom-left arrow-bottom-left-bold-box arrow-bottom-left-bold-box-outline arrow-bottom-left-bold-outline arrow-bottom-left-thick arrow-bottom-left-thin arrow-bottom-left-thin-circle-outline arrow-bottom-right arrow-bottom-right-bold-box arrow-bottom-right-bold-box-outline arrow-bottom-right-bold-outline arrow-bottom-right-thick arrow-bottom-right-thin arrow-bottom-right-thin-circle-outline arrow-collapse arrow-collapse-all arrow-collapse-down arrow-collapse-horizontal arrow-collapse-left arrow-collapse-right arrow-collapse-up arrow-collapse-vertical arrow-decision arrow-decision-auto arrow-decision-auto-outline arrow-decision-outline arrow-down arrow-down-bold arrow-down-bold-box arrow-down-bold-box-outline arrow-down-bold-circle arrow-down-bold-circle-outline arrow-down-bold-hexagon-outline arrow-down-bold-outline arrow-down-box arrow-down-circle arrow-down-circle-outline arrow-down-drop-circle arrow-down-drop-circle-outline arrow-down-left arrow-down-left-bold arrow-down-right arrow-down-right-bold arrow-down-thick arrow-down-thin arrow-down-thin-circle-outline arrow-expand arrow-expand-all arrow-expand-down arrow-expand-horizontal arrow-expand-left arrow-expand-right arrow-expand-up arrow-expand-vertical arrow-horizontal-lock arrow-left arrow-left-bold arrow-left-bold-box arrow-left-bold-box-outline arrow-left-bold-circle arrow-left-bold-circle-outline arrow-left-bold-hexagon-outline arrow-left-bold-outline arrow-left-bottom arrow-left-bottom-bold arrow-left-box arrow-left-circle arrow-left-circle-outline arrow-left-drop-circle arrow-left-drop-circle-outline arrow-left-right arrow-left-right-bold arrow-left-right-bold-outline arrow-left-thick arrow-left-thin arrow-left-thin-circle-outline arrow-left-top arrow-left-top-bold arrow-oscillating arrow-oscillating-off arrow-projectile arrow-projectile-multiple arrow-right arrow-right-bold arrow-right-bold-box arrow-right-bold-box-outline arrow-right-bold-circle arrow-right-bold-circle-outline arrow-right-bold-hexagon-outline arrow-right-bold-outline arrow-right-bottom arrow-right-bottom-bold arrow-right-box arrow-right-circle arrow-right-circle-outline arrow-right-drop-circle arrow-right-drop-circle-outline arrow-right-thick arrow-right-thin arrow-right-thin-circle-outline arrow-right-top arrow-right-top-bold arrow-split-horizontal arrow-split-vertical arrow-top-left arrow-top-left-bold-box arrow-top-left-bold-box-outline arrow-top-left-bold-outline arrow-top-left-bottom-right arrow-top-left-bottom-right-bold arrow-top-left-thick arrow-top-left-thin arrow-top-left-thin-circle-outline arrow-top-right arrow-top-right-bold-box arrow-top-right-bold-box-outline arrow-top-right-bold-outline arrow-top-right-bottom-left arrow-top-right-bottom-left-bold arrow-top-right-thick arrow-top-right-thin arrow-top-right-thin-circle-outline arrow-u-down-left arrow-u-down-left-bold arrow-u-down-right arrow-u-down-right-bold arrow-u-left-bottom arrow-u-left-bottom-bold arrow-u-left-top arrow-u-left-top-bold arrow-u-right-bottom arrow-u-right-bottom-bold arrow-u-right-top arrow-u-right-top-bold arrow-u-up-left arrow-u-up-left-bold arrow-u-up-right arrow-u-up-right-bold arrow-up arrow-up-bold arrow-up-bold-box arrow-up-bold-box-outline arrow-up-bold-circle arrow-up-bold-circle-outline arrow-up-bold-hexagon-outline arrow-up-bold-outline arrow-up-box arrow-up-circle arrow-up-circle-outline arrow-up-down arrow-up-down-bold arrow-up-down-bold-outline arrow-up-drop-circle arrow-up-drop-circle-outline arrow-up-left arrow-up-left-bold arrow-up-right arrow-up-right-bold arrow-up-thick arrow-up-thin arrow-up-thin-circle-outline arrow-vertical-lock artboard artstation aspect-ratio assistant asterisk asterisk-circle-outline at atlassian atm atom atom-variant attachment attachment-check attachment-lock attachment-minus attachment-off attachment-plus attachment-remove atv audio-input-rca audio-input-stereo-minijack audio-input-xlr audio-video audio-video-off augmented-reality aurora auto-download auto-fix auto-mode auto-upload autorenew autorenew-off av-timer awning awning-outline aws axe axe-battle axis axis-arrow axis-arrow-info axis-arrow-lock axis-lock axis-x-arrow axis-x-arrow-lock axis-x-rotate-clockwise axis-x-rotate-counterclockwise axis-x-y-arrow-lock axis-y-arrow axis-y-arrow-lock axis-y-rotate-clockwise axis-y-rotate-counterclockwise axis-z-arrow axis-z-arrow-lock axis-z-rotate-clockwise axis-z-rotate-counterclockwise babel baby baby-bottle baby-bottle-outline baby-buggy baby-buggy-off baby-carriage baby-carriage-off baby-face baby-face-outline backburger backspace backspace-outline backspace-reverse backspace-reverse-outline backup-restore bacteria bacteria-outline badge-account badge-account-alert badge-account-alert-outline badge-account-horizontal badge-account-horizontal-outline badge-account-outline badminton bag-carry-on bag-carry-on-check bag-carry-on-off bag-checked bag-personal bag-personal-off bag-personal-off-outline bag-personal-outline bag-personal-plus bag-personal-plus-outline bag-personal-tag bag-personal-tag-outline bag-suitcase bag-suitcase-off bag-suitcase-off-outline bag-suitcase-outline baguette balcony balloon ballot ballot-outline ballot-recount ballot-recount-outline bandage bank bank-check bank-circle bank-circle-outline bank-minus bank-off bank-off-outline bank-outline bank-plus bank-remove bank-transfer bank-transfer-in bank-transfer-out barcode barcode-off barcode-scan barley barley-off barn barrel barrel-outline baseball baseball-bat baseball-diamond baseball-diamond-outline baseball-outline bash basket basket-check basket-check-outline basket-fill basket-minus basket-minus-outline basket-off basket-off-outline basket-outline basket-plus basket-plus-outline basket-remove basket-remove-outline basket-unfill basketball basketball-hoop basketball-hoop-outline bat bathtub bathtub-outline battery battery-10 battery-10-bluetooth battery-20 battery-20-bluetooth battery-30 battery-30-bluetooth battery-40 battery-40-bluetooth battery-50 battery-50-bluetooth battery-60 battery-60-bluetooth battery-70 battery-70-bluetooth battery-80 battery-80-bluetooth battery-90 battery-90-bluetooth battery-alert battery-alert-bluetooth battery-alert-variant battery-alert-variant-outline battery-arrow-down battery-arrow-down-outline battery-arrow-up battery-arrow-up-outline battery-bluetooth battery-bluetooth-variant battery-charging battery-charging-10 battery-charging-100 battery-charging-20 battery-charging-30 battery-charging-40 battery-charging-50 battery-charging-60 battery-charging-70 battery-charging-80 battery-charging-90 battery-charging-high battery-charging-low battery-charging-medium battery-charging-outline battery-charging-wireless battery-charging-wireless-10 battery-charging-wireless-20 battery-charging-wireless-30 battery-charging-wireless-40 battery-charging-wireless-50 battery-charging-wireless-60 battery-charging-wireless-70 battery-charging-wireless-80 battery-charging-wireless-90 battery-charging-wireless-alert battery-charging-wireless-outline battery-check battery-check-outline battery-clock battery-clock-outline battery-heart battery-heart-outline battery-heart-variant battery-high battery-lock battery-lock-open battery-low battery-medium battery-minus battery-minus-outline battery-minus-variant battery-negative battery-off battery-off-outline battery-outline battery-plus battery-plus-outline battery-plus-variant battery-positive battery-remove battery-remove-outline battery-sync battery-sync-outline battery-unknown battery-unknown-bluetooth beach beaker beaker-alert beaker-alert-outline beaker-check beaker-check-outline beaker-minus beaker-minus-outline beaker-outline beaker-plus beaker-plus-outline beaker-question beaker-question-outline beaker-remove beaker-remove-outline bed bed-clock bed-double bed-double-outline bed-empty bed-king bed-king-outline bed-outline bed-queen bed-queen-outline bed-single bed-single-outline bee bee-flower beehive-off-outline beehive-outline beekeeper beer beer-outline bell bell-alert bell-alert-outline bell-badge bell-badge-outline bell-cancel bell-cancel-outline bell-check bell-check-outline bell-circle bell-circle-outline bell-cog bell-cog-outline bell-minus bell-minus-outline bell-off bell-off-outline bell-outline bell-plus bell-plus-outline bell-remove bell-remove-outline bell-ring bell-ring-outline bell-sleep bell-sleep-outline bench bench-back beta betamax biathlon bicycle bicycle-basket bicycle-cargo bicycle-electric bicycle-penny-farthing bike bike-fast bike-pedal bike-pedal-clipless bike-pedal-mountain billboard billiards billiards-rack binoculars bio biohazard bird bitbucket bitcoin black-mesa blender blender-outline blender-software blinds blinds-horizontal blinds-horizontal-closed blinds-open blinds-vertical blinds-vertical-closed block-helper blood-bag bluetooth bluetooth-audio bluetooth-connect bluetooth-off bluetooth-settings bluetooth-transfer blur blur-linear blur-off blur-radial bolt bomb bomb-off bone bone-off book book-account book-account-outline book-alert book-alert-outline book-alphabet book-arrow-down book-arrow-down-outline book-arrow-left book-arrow-left-outline book-arrow-right book-arrow-right-outline book-arrow-up book-arrow-up-outline book-cancel book-cancel-outline book-check book-check-outline book-clock book-clock-outline book-cog book-cog-outline book-cross book-edit book-edit-outline book-education book-education-outline book-heart book-heart-outline book-information-variant book-lock book-lock-open book-lock-open-outline book-lock-outline book-marker book-marker-outline book-minus book-minus-multiple book-minus-multiple-outline book-minus-outline book-multiple book-multiple-outline book-music book-music-outline book-off book-off-outline book-open book-open-blank-variant book-open-blank-variant-outline book-open-outline book-open-page-variant book-open-page-variant-outline book-open-variant book-open-variant-outline book-outline book-play book-play-outline book-plus book-plus-multiple book-plus-multiple-outline book-plus-outline book-refresh book-refresh-outline book-remove book-remove-multiple book-remove-multiple-outline book-remove-outline book-search book-search-outline book-settings book-settings-outline book-sync book-sync-outline book-variant bookmark bookmark-box bookmark-box-multiple bookmark-box-multiple-outline bookmark-box-outline bookmark-check bookmark-check-outline bookmark-minus bookmark-minus-outline bookmark-multiple bookmark-multiple-outline bookmark-music bookmark-music-outline bookmark-off bookmark-off-outline bookmark-outline bookmark-plus bookmark-plus-outline bookmark-remove bookmark-remove-outline bookshelf boom-gate boom-gate-alert boom-gate-alert-outline boom-gate-arrow-down boom-gate-arrow-down-outline boom-gate-arrow-up boom-gate-arrow-up-outline boom-gate-outline boom-gate-up boom-gate-up-outline boombox boomerang bootstrap border-all border-all-variant border-bottom border-bottom-variant border-color border-horizontal border-inside border-left border-left-variant border-none border-none-variant border-outside border-radius border-right border-right-variant border-style border-top border-top-variant border-vertical bottle-soda bottle-soda-classic bottle-soda-classic-outline bottle-soda-outline bottle-tonic bottle-tonic-outline bottle-tonic-plus bottle-tonic-plus-outline bottle-tonic-skull bottle-tonic-skull-outline bottle-wine bottle-wine-outline bow-arrow bow-tie bowl bowl-mix bowl-mix-outline bowl-outline bowling box box-cutter box-cutter-off box-shadow boxing-glove braille brain bread-slice bread-slice-outline bridge briefcase briefcase-account briefcase-account-outline briefcase-arrow-left-right briefcase-arrow-left-right-outline briefcase-arrow-up-down briefcase-arrow-up-down-outline briefcase-check briefcase-check-outline briefcase-clock briefcase-clock-outline briefcase-download briefcase-download-outline briefcase-edit briefcase-edit-outline briefcase-eye briefcase-eye-outline briefcase-minus briefcase-minus-outline briefcase-off briefcase-off-outline briefcase-outline briefcase-plus briefcase-plus-outline briefcase-remove briefcase-remove-outline briefcase-search briefcase-search-outline briefcase-upload briefcase-upload-outline briefcase-variant briefcase-variant-off briefcase-variant-off-outline briefcase-variant-outline brightness-1 brightness-2 brightness-3 brightness-4 brightness-5 brightness-6 brightness-7 brightness-auto brightness-percent broadcast broadcast-off broom brush brush-off brush-outline brush-variant bucket bucket-outline buffet bug bug-check bug-check-outline bug-outline bug-pause bug-pause-outline bug-play bug-play-outline bug-stop bug-stop-outline bugle bulkhead-light bulldozer bullet bulletin-board bullhorn bullhorn-outline bullhorn-variant bullhorn-variant-outline bullseye bullseye-arrow bulma bunk-bed bunk-bed-outline bus bus-alert bus-articulated-end bus-articulated-front bus-clock bus-double-decker bus-electric bus-marker bus-multiple bus-school bus-side bus-sign bus-stop bus-stop-covered bus-stop-uncovered bus-wrench butterfly butterfly-outline button-cursor button-pointer cabin-a-frame cable-data cached cactus cake cake-layered cake-variant cake-variant-outline calculator calculator-variant calculator-variant-outline calendar calendar-account calendar-account-outline calendar-alert calendar-alert-outline calendar-arrow-left calendar-arrow-right calendar-badge calendar-badge-outline calendar-blank calendar-blank-multiple calendar-blank-outline calendar-check calendar-check-outline calendar-clock calendar-clock-outline calendar-collapse-horizontal calendar-collapse-horizontal-outline calendar-cursor calendar-cursor-outline calendar-edit calendar-edit-outline calendar-end calendar-end-outline calendar-expand-horizontal calendar-expand-horizontal-outline calendar-export calendar-export-outline calendar-filter calendar-filter-outline calendar-heart calendar-heart-outline calendar-import calendar-import-outline calendar-lock calendar-lock-open calendar-lock-open-outline calendar-lock-outline calendar-minus calendar-minus-outline calendar-month calendar-month-outline calendar-multiple calendar-multiple-check calendar-multiselect calendar-multiselect-outline calendar-outline calendar-plus calendar-plus-outline calendar-question calendar-question-outline calendar-range calendar-range-outline calendar-refresh calendar-refresh-outline calendar-remove calendar-remove-outline calendar-search calendar-search-outline calendar-star calendar-star-four-points calendar-star-outline calendar-start calendar-start-outline calendar-sync calendar-sync-outline calendar-text calendar-text-outline calendar-today calendar-today-outline calendar-week calendar-week-begin calendar-week-begin-outline calendar-week-outline calendar-weekend calendar-weekend-outline call-made call-merge call-missed call-received call-split camcorder camcorder-off camera camera-account camera-burst camera-control camera-document camera-document-off camera-enhance camera-enhance-outline camera-flip camera-flip-outline camera-front camera-front-variant camera-gopro camera-image camera-iris camera-lock camera-lock-open camera-lock-open-outline camera-lock-outline camera-marker camera-marker-outline camera-metering-center camera-metering-matrix camera-metering-partial camera-metering-spot camera-off camera-off-outline camera-outline camera-party-mode camera-plus camera-plus-outline camera-rear camera-rear-variant camera-retake camera-retake-outline camera-switch camera-switch-outline camera-timer camera-wireless camera-wireless-outline campfire cancel candelabra candelabra-fire candle candy candy-off candy-off-outline candy-outline candycane cannabis cannabis-off caps-lock car car-2-plus car-3-plus car-arrow-left car-arrow-right car-back car-battery car-brake-abs car-brake-alert car-brake-fluid-level car-brake-hold car-brake-low-pressure car-brake-parking car-brake-retarder car-brake-temperature car-brake-worn-linings car-child-seat car-clock car-clutch car-cog car-connected car-convertible car-coolant-level car-cruise-control car-defrost-front car-defrost-rear car-door car-door-lock car-door-lock-open car-electric car-electric-outline car-emergency car-esp car-estate car-hatchback car-info car-key car-lifted-pickup car-light-alert car-light-dimmed car-light-fog car-light-high car-limousine car-multiple car-off car-outline car-parking-lights car-pickup car-search car-search-outline car-seat car-seat-cooler car-seat-heater car-select car-settings car-shift-pattern car-side car-speed-limiter car-sports car-tire-alert car-traction-control car-turbocharger car-wash car-windshield car-windshield-outline car-wireless car-wrench carabiner caravan card card-account-details card-account-details-outline card-account-details-star card-account-details-star-outline card-account-mail card-account-mail-outline card-account-phone card-account-phone-outline card-bulleted card-bulleted-off card-bulleted-off-outline card-bulleted-outline card-bulleted-settings card-bulleted-settings-outline card-minus card-minus-outline card-multiple card-multiple-outline card-off card-off-outline card-outline card-plus card-plus-outline card-remove card-remove-outline card-search card-search-outline card-text card-text-outline cards cards-club cards-club-outline cards-diamond cards-diamond-outline cards-heart cards-heart-outline cards-outline cards-playing cards-playing-club cards-playing-club-multiple cards-playing-club-multiple-outline cards-playing-club-outline cards-playing-diamond cards-playing-diamond-multiple cards-playing-diamond-multiple-outline cards-playing-diamond-outline cards-playing-heart cards-playing-heart-multiple cards-playing-heart-multiple-outline cards-playing-heart-outline cards-playing-outline cards-playing-spade cards-playing-spade-multiple cards-playing-spade-multiple-outline cards-playing-spade-outline cards-spade cards-spade-outline cards-variant carrot cart cart-arrow-down cart-arrow-right cart-arrow-up cart-check cart-heart cart-minus cart-off cart-outline cart-percent cart-plus cart-remove cart-variant case-sensitive-alt cash cash-100 cash-check cash-clock cash-edit cash-fast cash-lock cash-lock-open cash-marker cash-minus cash-multiple cash-off cash-plus cash-refund cash-register cash-remove cash-sync cassette cast cast-audio cast-audio-variant cast-connected cast-education cast-off cast-variant castle cat cctv cctv-off ceiling-fan ceiling-fan-light ceiling-light ceiling-light-multiple ceiling-light-multiple-outline ceiling-light-outline cellphone cellphone-arrow-down cellphone-arrow-down-variant cellphone-basic cellphone-charging cellphone-check cellphone-cog cellphone-dock cellphone-information cellphone-key cellphone-link cellphone-link-off cellphone-lock cellphone-marker cellphone-message cellphone-message-off cellphone-nfc cellphone-nfc-off cellphone-off cellphone-play cellphone-remove cellphone-screenshot cellphone-settings cellphone-sound cellphone-text cellphone-wireless centos certificate certificate-outline chair-rolling chair-school chandelier charity charity-search chart-arc chart-areaspline chart-areaspline-variant chart-bar chart-bar-stacked chart-bell-curve chart-bell-curve-cumulative chart-box chart-box-multiple chart-box-multiple-outline chart-box-outline chart-box-plus-outline chart-bubble chart-donut chart-donut-variant chart-gantt chart-histogram chart-line chart-line-stacked chart-line-variant chart-multiline chart-multiple chart-pie chart-pie-outline chart-ppf chart-sankey chart-sankey-variant chart-scatter-plot chart-scatter-plot-hexbin chart-timeline chart-timeline-variant chart-timeline-variant-shimmer chart-tree chart-waterfall chat chat-alert chat-alert-outline chat-minus chat-minus-outline chat-outline chat-plus chat-plus-outline chat-processing chat-processing-outline chat-question chat-question-outline chat-remove chat-remove-outline chat-sleep chat-sleep-outline check check-all check-bold check-circle check-circle-outline check-decagram check-decagram-outline check-network check-network-outline check-outline check-underline check-underline-circle check-underline-circle-outline checkbook checkbook-arrow-left checkbook-arrow-right checkbox-blank checkbox-blank-badge checkbox-blank-badge-outline checkbox-blank-circle checkbox-blank-circle-outline checkbox-blank-off checkbox-blank-off-outline checkbox-blank-outline checkbox-intermediate checkbox-intermediate-variant checkbox-marked checkbox-marked-circle checkbox-marked-circle-auto-outline checkbox-marked-circle-minus-outline checkbox-marked-circle-outline checkbox-marked-circle-plus-outline checkbox-marked-outline checkbox-multiple-blank checkbox-multiple-blank-circle checkbox-multiple-blank-circle-outline checkbox-multiple-blank-outline checkbox-multiple-marked checkbox-multiple-marked-circle checkbox-multiple-marked-circle-outline checkbox-multiple-marked-outline checkbox-multiple-outline checkbox-outline checkerboard checkerboard-minus checkerboard-plus checkerboard-remove cheese cheese-off chef-hat chemical-weapon chess-bishop chess-king chess-knight chess-pawn chess-queen chess-rook chevron-double-down chevron-double-left chevron-double-right chevron-double-up chevron-down chevron-down-box chevron-down-box-outline chevron-down-circle chevron-down-circle-outline chevron-left chevron-left-box chevron-left-box-outline chevron-left-circle chevron-left-circle-outline chevron-right chevron-right-box chevron-right-box-outline chevron-right-circle chevron-right-circle-outline chevron-triple-down chevron-triple-left chevron-triple-right chevron-triple-up chevron-up chevron-up-box chevron-up-box-outline chevron-up-circle chevron-up-circle-outline chili-alert chili-alert-outline chili-hot chili-hot-outline chili-medium chili-medium-outline chili-mild chili-mild-outline chili-off chili-off-outline chip church church-outline cigar cigar-off circle circle-box circle-box-outline circle-double circle-edit-outline circle-expand circle-half circle-half-full circle-medium circle-multiple circle-multiple-outline circle-off-outline circle-opacity circle-outline circle-slice-1 circle-slice-2 circle-slice-3 circle-slice-4 circle-slice-5 circle-slice-6 circle-slice-7 circle-slice-8 circle-small circular-saw city city-switch city-variant city-variant-outline clipboard clipboard-account clipboard-account-outline clipboard-alert clipboard-alert-outline clipboard-arrow-down clipboard-arrow-down-outline clipboard-arrow-left clipboard-arrow-left-outline clipboard-arrow-right clipboard-arrow-right-outline clipboard-arrow-up clipboard-arrow-up-outline clipboard-check clipboard-check-multiple clipboard-check-multiple-outline clipboard-check-outline clipboard-clock clipboard-clock-outline clipboard-edit clipboard-edit-outline clipboard-file clipboard-file-outline clipboard-flow clipboard-flow-outline clipboard-list clipboard-list-outline clipboard-minus clipboard-minus-outline clipboard-multiple clipboard-multiple-outline clipboard-off clipboard-off-outline clipboard-outline clipboard-play clipboard-play-multiple clipboard-play-multiple-outline clipboard-play-outline clipboard-plus clipboard-plus-outline clipboard-pulse clipboard-pulse-outline clipboard-remove clipboard-remove-outline clipboard-search clipboard-search-outline clipboard-text clipboard-text-clock clipboard-text-clock-outline clipboard-text-multiple clipboard-text-multiple-outline clipboard-text-off clipboard-text-off-outline clipboard-text-outline clipboard-text-play clipboard-text-play-outline clipboard-text-search clipboard-text-search-outline clippy clock clock-alert clock-alert-outline clock-check clock-check-outline clock-digital clock-edit clock-edit-outline clock-end clock-fast clock-in clock-minus clock-minus-outline clock-out clock-outline clock-plus clock-plus-outline clock-remove clock-remove-outline clock-star-four-points clock-star-four-points-outline clock-start clock-time-eight clock-time-eight-outline clock-time-eleven clock-time-eleven-outline clock-time-five clock-time-five-outline clock-time-four clock-time-four-outline clock-time-nine clock-time-nine-outline clock-time-one clock-time-one-outline clock-time-seven clock-time-seven-outline clock-time-six clock-time-six-outline clock-time-ten clock-time-ten-outline clock-time-three clock-time-three-outline clock-time-twelve clock-time-twelve-outline clock-time-two clock-time-two-outline close close-box close-box-multiple close-box-multiple-outline close-box-outline close-circle close-circle-multiple close-circle-multiple-outline close-circle-outline close-network close-network-outline close-octagon close-octagon-outline close-outline close-thick closed-caption closed-caption-outline cloud cloud-alert cloud-alert-outline cloud-arrow-down cloud-arrow-down-outline cloud-arrow-left cloud-arrow-left-outline cloud-arrow-right cloud-arrow-right-outline cloud-arrow-up cloud-arrow-up-outline cloud-braces cloud-cancel cloud-cancel-outline cloud-check cloud-check-outline cloud-check-variant cloud-check-variant-outline cloud-circle cloud-circle-outline cloud-clock cloud-clock-outline cloud-cog cloud-cog-outline cloud-download cloud-download-outline cloud-key cloud-key-outline cloud-lock cloud-lock-open cloud-lock-open-outline cloud-lock-outline cloud-minus cloud-minus-outline cloud-off cloud-off-outline cloud-outline cloud-percent cloud-percent-outline cloud-plus cloud-plus-outline cloud-print cloud-print-outline cloud-question cloud-question-outline cloud-refresh cloud-refresh-outline cloud-refresh-variant cloud-refresh-variant-outline cloud-remove cloud-remove-outline cloud-search cloud-search-outline cloud-sync cloud-sync-outline cloud-tags cloud-upload cloud-upload-outline clouds clover clover-outline coach-lamp coach-lamp-variant coat-rack code-array code-block-braces code-block-brackets code-block-parentheses code-block-tags code-braces code-braces-box code-brackets code-equal code-greater-than code-greater-than-or-equal code-json code-less-than code-less-than-or-equal code-not-equal code-not-equal-variant code-parentheses code-parentheses-box code-string code-tags code-tags-check codepen coffee coffee-maker coffee-maker-check coffee-maker-check-outline coffee-maker-outline coffee-off coffee-off-outline coffee-outline coffee-to-go coffee-to-go-outline coffin cog cog-box cog-clockwise cog-counterclockwise cog-off cog-off-outline cog-outline cog-pause cog-pause-outline cog-play cog-play-outline cog-refresh cog-refresh-outline cog-stop cog-stop-outline cog-sync cog-sync-outline cog-transfer cog-transfer-outline cogs collage collapse-all collapse-all-outline color-helper comma comma-box comma-box-outline comma-circle comma-circle-outline comment comment-account comment-account-outline comment-alert comment-alert-outline comment-arrow-left comment-arrow-left-outline comment-arrow-right comment-arrow-right-outline comment-bookmark comment-bookmark-outline comment-check comment-check-outline comment-edit comment-edit-outline comment-eye comment-eye-outline comment-flash comment-flash-outline comment-minus comment-minus-outline comment-multiple comment-multiple-outline comment-off comment-off-outline comment-outline comment-plus comment-plus-outline comment-processing comment-processing-outline comment-question comment-question-outline comment-quote comment-quote-outline comment-remove comment-remove-outline comment-search comment-search-outline comment-text comment-text-multiple comment-text-multiple-outline comment-text-outline compare compare-horizontal compare-remove compare-vertical compass compass-off compass-off-outline compass-outline compass-rose compost cone cone-off connection console console-line console-network console-network-outline consolidate contactless-payment contactless-payment-circle contactless-payment-circle-outline contacts contacts-outline contain contain-end contain-start content-copy content-cut content-duplicate content-paste content-save content-save-alert content-save-alert-outline content-save-all content-save-all-outline content-save-check content-save-check-outline content-save-cog content-save-cog-outline content-save-edit content-save-edit-outline content-save-minus content-save-minus-outline content-save-move content-save-move-outline content-save-off content-save-off-outline content-save-outline content-save-plus content-save-plus-outline content-save-settings content-save-settings-outline contrast contrast-box contrast-circle controller controller-classic controller-classic-outline controller-off cookie cookie-alert cookie-alert-outline cookie-check cookie-check-outline cookie-clock cookie-clock-outline cookie-cog cookie-cog-outline cookie-edit cookie-edit-outline cookie-lock cookie-lock-outline cookie-minus cookie-minus-outline cookie-off cookie-off-outline cookie-outline cookie-plus cookie-plus-outline cookie-refresh cookie-refresh-outline cookie-remove cookie-remove-outline cookie-settings cookie-settings-outline coolant-temperature copyleft copyright cordova corn corn-off cosine-wave counter countertop countertop-outline cow cow-off cpu-32-bit cpu-64-bit cradle cradle-outline crane creation creation-outline creative-commons credit-card credit-card-check credit-card-check-outline credit-card-chip credit-card-chip-outline credit-card-clock credit-card-clock-outline credit-card-edit credit-card-edit-outline credit-card-fast credit-card-fast-outline credit-card-lock credit-card-lock-outline credit-card-marker credit-card-marker-outline credit-card-minus credit-card-minus-outline credit-card-multiple credit-card-multiple-outline credit-card-off credit-card-off-outline credit-card-outline credit-card-plus credit-card-plus-outline credit-card-refresh credit-card-refresh-outline credit-card-refund credit-card-refund-outline credit-card-remove credit-card-remove-outline credit-card-scan credit-card-scan-outline credit-card-search credit-card-search-outline credit-card-settings credit-card-settings-outline credit-card-sync credit-card-sync-outline credit-card-wireless credit-card-wireless-off credit-card-wireless-off-outline credit-card-wireless-outline cricket crop crop-free crop-landscape crop-portrait crop-rotate crop-square cross cross-bolnisi cross-celtic cross-outline crosshairs crosshairs-gps crosshairs-off crosshairs-question crowd crown crown-circle crown-circle-outline crown-outline cryengine crystal-ball cube cube-off cube-off-outline cube-outline cube-scan cube-send cube-unfolded cup cup-off cup-off-outline cup-outline cup-water cupboard cupboard-outline cupcake curling currency-bdt currency-brl currency-btc currency-cny currency-eth currency-eur currency-eur-off currency-fra currency-gbp currency-ils currency-inr currency-jpy currency-krw currency-kzt currency-mnt currency-ngn currency-php currency-rial currency-rub currency-rupee currency-sign currency-thb currency-try currency-twd currency-uah currency-usd currency-usd-off current-ac current-dc cursor-default cursor-default-click cursor-default-click-outline cursor-default-gesture cursor-default-gesture-outline cursor-default-outline cursor-move cursor-pointer cursor-text curtains curtains-closed cylinder cylinder-off dance-ballroom dance-pole data-matrix data-matrix-edit data-matrix-minus data-matrix-plus data-matrix-remove data-matrix-scan database database-alert database-alert-outline database-arrow-down database-arrow-down-outline database-arrow-left database-arrow-left-outline database-arrow-right database-arrow-right-outline database-arrow-up database-arrow-up-outline database-check database-check-outline database-clock database-clock-outline database-cog database-cog-outline database-edit database-edit-outline database-export database-export-outline database-eye database-eye-off database-eye-off-outline database-eye-outline database-import database-import-outline database-lock database-lock-outline database-marker database-marker-outline database-minus database-minus-outline database-off database-off-outline database-outline database-plus database-plus-outline database-refresh database-refresh-outline database-remove database-remove-outline database-search database-search-outline database-settings database-settings-outline database-sync database-sync-outline death-star death-star-variant deathly-hallows debian debug-step-into debug-step-out debug-step-over decagram decagram-outline decimal decimal-comma decimal-comma-decrease decimal-comma-increase decimal-decrease decimal-increase delete delete-alert delete-alert-outline delete-circle delete-circle-outline delete-clock delete-clock-outline delete-empty delete-empty-outline delete-forever delete-forever-outline delete-off delete-off-outline delete-outline delete-restore delete-sweep delete-sweep-outline delete-variant delta desk desk-lamp desk-lamp-off desk-lamp-on deskphone desktop-classic desktop-tower desktop-tower-monitor details dev-to developer-board deviantart devices dharmachakra diabetes dialpad diameter diameter-outline diameter-variant diamond diamond-outline diamond-stone diaper-outline dice-1 dice-1-outline dice-2 dice-2-outline dice-3 dice-3-outline dice-4 dice-4-outline dice-5 dice-5-outline dice-6 dice-6-outline dice-d10 dice-d10-outline dice-d12 dice-d12-outline dice-d20 dice-d20-outline dice-d4 dice-d4-outline dice-d6 dice-d6-outline dice-d8 dice-d8-outline dice-multiple dice-multiple-outline digital-ocean dip-switch directions directions-fork disc disc-alert disc-player dishwasher dishwasher-alert dishwasher-off disqus distribute-horizontal-center distribute-horizontal-left distribute-horizontal-right distribute-vertical-bottom distribute-vertical-center distribute-vertical-top diversify diving diving-flippers diving-helmet diving-scuba diving-scuba-flag diving-scuba-mask diving-scuba-tank diving-scuba-tank-multiple diving-snorkel division division-box dlna dna dns dns-outline dock-bottom dock-left dock-right dock-top dock-window docker doctor dog dog-service dog-side dog-side-off dolby dolly dolphin domain domain-off domain-plus domain-remove domain-switch dome-light domino-mask donkey door door-closed door-closed-cancel door-closed-lock door-open door-sliding door-sliding-lock door-sliding-open doorbell doorbell-video dot-net dots-circle dots-grid dots-hexagon dots-horizontal dots-horizontal-circle dots-horizontal-circle-outline dots-square dots-triangle dots-vertical dots-vertical-circle dots-vertical-circle-outline download download-box download-box-outline download-circle download-circle-outline download-lock download-lock-outline download-multiple download-multiple-outline download-network download-network-outline download-off download-off-outline download-outline drag drag-horizontal drag-horizontal-variant drag-variant drag-vertical drag-vertical-variant drama-masks draw draw-pen drawing drawing-box dresser dresser-outline drone dropbox drupal duck dumbbell dump-truck ear-hearing ear-hearing-loop ear-hearing-off earbuds earbuds-off earbuds-off-outline earbuds-outline earth earth-arrow-down earth-arrow-left earth-arrow-right earth-arrow-up earth-box earth-box-minus earth-box-off earth-box-plus earth-box-remove earth-minus earth-off earth-plus earth-remove egg egg-easter egg-fried egg-off egg-off-outline egg-outline eiffel-tower eight-track eject eject-circle eject-circle-outline eject-outline electric-switch electric-switch-closed electron-framework elephant elevation-decline elevation-rise elevator elevator-down elevator-passenger elevator-passenger-off elevator-passenger-off-outline elevator-passenger-outline elevator-up ellipse ellipse-outline email email-alert email-alert-outline email-arrow-left email-arrow-left-outline email-arrow-right email-arrow-right-outline email-box email-check email-check-outline email-edit email-edit-outline email-fast email-fast-outline email-heart-outline email-lock email-lock-outline email-mark-as-unread email-minus email-minus-outline email-multiple email-multiple-outline email-newsletter email-off email-off-outline email-open email-open-heart-outline email-open-multiple email-open-multiple-outline email-open-outline email-outline email-plus email-plus-outline email-remove email-remove-outline email-seal email-seal-outline email-search email-search-outline email-sync email-sync-outline email-variant ember emby emoticon emoticon-angry emoticon-angry-outline emoticon-confused emoticon-confused-outline emoticon-cool emoticon-cool-outline emoticon-cry emoticon-cry-outline emoticon-dead emoticon-dead-outline emoticon-devil emoticon-devil-outline emoticon-excited emoticon-excited-outline emoticon-frown emoticon-frown-outline emoticon-happy emoticon-happy-outline emoticon-kiss emoticon-kiss-outline emoticon-lol emoticon-lol-outline emoticon-minus emoticon-minus-outline emoticon-neutral emoticon-neutral-outline emoticon-outline emoticon-plus emoticon-plus-outline emoticon-poop emoticon-poop-outline emoticon-remove emoticon-remove-outline emoticon-sad emoticon-sad-outline emoticon-sick emoticon-sick-outline emoticon-tongue emoticon-tongue-outline emoticon-wink emoticon-wink-outline engine engine-off engine-off-outline engine-outline epsilon equal equal-box equalizer equalizer-outline eraser eraser-variant escalator escalator-box escalator-down escalator-up eslint et ethereum ethernet ethernet-cable ethernet-cable-off ethernet-off ev-plug-ccs1 ev-plug-ccs2 ev-plug-chademo ev-plug-tesla ev-plug-type1 ev-plug-type2 ev-station evernote excavator exclamation exclamation-thick exit-run exit-to-app expand-all expand-all-outline expansion-card expansion-card-variant exponent exponent-box export export-variant eye eye-arrow-left eye-arrow-left-outline eye-arrow-right eye-arrow-right-outline eye-check eye-check-outline eye-circle eye-circle-outline eye-closed eye-lock eye-lock-open eye-lock-open-outline eye-lock-outline eye-minus eye-minus-outline eye-off eye-off-outline eye-outline eye-plus eye-plus-outline eye-refresh eye-refresh-outline eye-remove eye-remove-outline eye-settings eye-settings-outline eyedropper eyedropper-minus eyedropper-off eyedropper-plus eyedropper-remove eyedropper-variant face-agent face-man face-man-outline face-man-profile face-man-shimmer face-man-shimmer-outline face-mask face-mask-outline face-recognition face-woman face-woman-outline face-woman-profile face-woman-shimmer face-woman-shimmer-outline facebook facebook-gaming facebook-messenger facebook-workplace factory family-tree fan fan-alert fan-auto fan-chevron-down fan-chevron-up fan-clock fan-minus fan-off fan-plus fan-remove fan-speed-1 fan-speed-2 fan-speed-3 fast-forward fast-forward-10 fast-forward-15 fast-forward-30 fast-forward-45 fast-forward-5 fast-forward-60 fast-forward-outline faucet faucet-variant fax feather feature-search feature-search-outline fedora fence fence-electric fencing ferris-wheel ferry file file-account file-account-outline file-alert file-alert-outline file-arrow-left-right file-arrow-left-right-outline file-arrow-up-down file-arrow-up-down-outline file-cabinet file-cad file-cad-box file-cancel file-cancel-outline file-certificate file-certificate-outline file-chart file-chart-check file-chart-check-outline file-chart-outline file-check file-check-outline file-clock file-clock-outline file-cloud file-cloud-outline file-code file-code-outline file-cog file-cog-outline file-compare file-delimited file-delimited-outline file-document file-document-alert file-document-alert-outline file-document-arrow-right file-document-arrow-right-outline file-document-check file-document-check-outline file-document-edit file-document-edit-outline file-document-minus file-document-minus-outline file-document-multiple file-document-multiple-outline file-document-outline file-document-plus file-document-plus-outline file-document-refresh file-document-refresh-outline file-document-remove file-document-remove-outline file-download file-download-outline file-edit file-edit-outline file-excel file-excel-box file-excel-box-outline file-excel-outline file-export file-export-outline file-eye file-eye-outline file-find file-find-outline file-gif-box file-hidden file-image file-image-marker file-image-marker-outline file-image-minus file-image-minus-outline file-image-outline file-image-plus file-image-plus-outline file-image-remove file-image-remove-outline file-import file-import-outline file-jpg-box file-key file-key-outline file-link file-link-outline file-lock file-lock-open file-lock-open-outline file-lock-outline file-marker file-marker-outline file-minus file-minus-outline file-move file-move-outline file-multiple file-multiple-outline file-music file-music-outline file-outline file-pdf-box file-percent file-percent-outline file-phone file-phone-outline file-plus file-plus-outline file-png-box file-powerpoint file-powerpoint-box file-powerpoint-box-outline file-powerpoint-outline file-presentation-box file-question file-question-outline file-refresh file-refresh-outline file-remove file-remove-outline file-replace file-replace-outline file-restore file-restore-outline file-rotate-left file-rotate-left-outline file-rotate-right file-rotate-right-outline file-search file-search-outline file-send file-send-outline file-settings file-settings-outline file-sign file-star file-star-four-points file-star-four-points-outline file-star-outline file-swap file-swap-outline file-sync file-sync-outline file-table file-table-box file-table-box-multiple file-table-box-multiple-outline file-table-box-outline file-table-outline file-tree file-tree-outline file-undo file-undo-outline file-upload file-upload-outline file-video file-video-outline file-word file-word-box file-word-box-outline file-word-outline file-xml-box film filmstrip filmstrip-box filmstrip-box-multiple filmstrip-off filter filter-check filter-check-outline filter-cog filter-cog-outline filter-menu filter-menu-outline filter-minus filter-minus-outline filter-multiple filter-multiple-outline filter-off filter-off-outline filter-outline filter-plus filter-plus-outline filter-remove filter-remove-outline filter-settings filter-settings-outline filter-variant filter-variant-minus filter-variant-plus filter-variant-remove finance find-replace fingerprint fingerprint-off fire fire-alert fire-circle fire-extinguisher fire-hydrant fire-hydrant-alert fire-hydrant-off fire-off fire-station fire-truck firebase firefox fireplace fireplace-off firewire firework firework-off fish fish-off fishbowl fishbowl-outline fit-to-page fit-to-page-outline fit-to-screen fit-to-screen-outline flag flag-checkered flag-minus flag-minus-outline flag-off flag-off-outline flag-outline flag-plus flag-plus-outline flag-remove flag-remove-outline flag-triangle flag-variant flag-variant-minus flag-variant-minus-outline flag-variant-off flag-variant-off-outline flag-variant-outline flag-variant-plus flag-variant-plus-outline flag-variant-remove flag-variant-remove-outline flare flash flash-alert flash-alert-outline flash-auto flash-off flash-off-outline flash-outline flash-red-eye flash-triangle flash-triangle-outline flashlight flashlight-off flask flask-empty flask-empty-minus flask-empty-minus-outline flask-empty-off flask-empty-off-outline flask-empty-outline flask-empty-plus flask-empty-plus-outline flask-empty-remove flask-empty-remove-outline flask-minus flask-minus-outline flask-off flask-off-outline flask-outline flask-plus flask-plus-outline flask-remove flask-remove-outline flask-round-bottom flask-round-bottom-empty flask-round-bottom-empty-outline flask-round-bottom-outline fleur-de-lis flip-horizontal flip-to-back flip-to-front flip-vertical floor-lamp floor-lamp-dual floor-lamp-dual-outline floor-lamp-outline floor-lamp-torchiere floor-lamp-torchiere-outline floor-lamp-torchiere-variant floor-lamp-torchiere-variant-outline floor-plan floppy floppy-variant flower flower-outline flower-pollen flower-pollen-outline flower-poppy flower-tulip flower-tulip-outline focus-auto focus-field focus-field-horizontal focus-field-vertical folder folder-account folder-account-outline folder-alert folder-alert-outline folder-arrow-down folder-arrow-down-outline folder-arrow-left folder-arrow-left-outline folder-arrow-left-right folder-arrow-left-right-outline folder-arrow-right folder-arrow-right-outline folder-arrow-up folder-arrow-up-down folder-arrow-up-down-outline folder-arrow-up-outline folder-cancel folder-cancel-outline folder-check folder-check-outline folder-clock folder-clock-outline folder-cog folder-cog-outline folder-download folder-download-outline folder-edit folder-edit-outline folder-eye folder-eye-outline folder-file folder-file-outline folder-google-drive folder-heart folder-heart-outline folder-hidden folder-home folder-home-outline folder-image folder-information folder-information-outline folder-key folder-key-network folder-key-network-outline folder-key-outline folder-lock folder-lock-open folder-lock-open-outline folder-lock-outline folder-marker folder-marker-outline folder-minus folder-minus-outline folder-move folder-move-outline folder-multiple folder-multiple-image folder-multiple-outline folder-multiple-plus folder-multiple-plus-outline folder-music folder-music-outline folder-network folder-network-outline folder-off folder-off-outline folder-open folder-open-outline folder-outline folder-play folder-play-outline folder-plus folder-plus-outline folder-pound folder-pound-outline folder-question folder-question-outline folder-refresh folder-refresh-outline folder-remove folder-remove-outline folder-search folder-search-outline folder-settings folder-settings-outline folder-star folder-star-multiple folder-star-multiple-outline folder-star-outline folder-swap folder-swap-outline folder-sync folder-sync-outline folder-table folder-table-outline folder-text folder-text-outline folder-upload folder-upload-outline folder-wrench folder-wrench-outline folder-zip folder-zip-outline font-awesome food food-apple food-apple-outline food-croissant food-drumstick food-drumstick-off food-drumstick-off-outline food-drumstick-outline food-fork-drink food-halal food-hot-dog food-kosher food-off food-off-outline food-outline food-steak food-steak-off food-takeout-box food-takeout-box-outline food-turkey food-variant food-variant-off foot-print football football-australian football-helmet forest forest-outline forklift form-dropdown form-select form-textarea form-textbox form-textbox-lock form-textbox-password format-align-bottom format-align-center format-align-justify format-align-left format-align-middle format-align-right format-align-top format-annotation-minus format-annotation-plus format-bold format-clear format-color-fill format-color-highlight format-color-marker-cancel format-color-text format-columns format-float-center format-float-left format-float-none format-float-right format-font format-font-size-decrease format-font-size-increase format-header-1 format-header-2 format-header-3 format-header-4 format-header-5 format-header-6 format-header-decrease format-header-equal format-header-increase format-header-pound format-horizontal-align-center format-horizontal-align-left format-horizontal-align-right format-indent-decrease format-indent-increase format-italic format-letter-case format-letter-case-lower format-letter-case-upper format-letter-ends-with format-letter-matches format-letter-spacing format-letter-spacing-variant format-letter-starts-with format-line-height format-line-spacing format-line-style format-line-weight format-list-bulleted format-list-bulleted-square format-list-bulleted-triangle format-list-bulleted-type format-list-checkbox format-list-checks format-list-group format-list-group-plus format-list-numbered format-list-numbered-rtl format-list-text format-overline format-page-break format-page-split format-paint format-paragraph format-paragraph-spacing format-pilcrow format-pilcrow-arrow-left format-pilcrow-arrow-right format-quote-close format-quote-close-outline format-quote-open format-quote-open-outline format-rotate-90 format-section format-size format-strikethrough format-strikethrough-variant format-subscript format-superscript format-text format-text-rotation-angle-down format-text-rotation-angle-up format-text-rotation-down format-text-rotation-down-vertical format-text-rotation-none format-text-rotation-up format-text-rotation-vertical format-text-variant format-text-variant-outline format-text-wrapping-clip format-text-wrapping-overflow format-text-wrapping-wrap format-textbox format-title format-underline format-underline-wavy format-vertical-align-bottom format-vertical-align-center format-vertical-align-top format-wrap-inline format-wrap-square format-wrap-tight format-wrap-top-bottom forum forum-minus forum-minus-outline forum-outline forum-plus forum-plus-outline forum-remove forum-remove-outline forward forwardburger fountain fountain-pen fountain-pen-tip fraction-one-half freebsd french-fries frequently-asked-questions fridge fridge-alert fridge-alert-outline fridge-bottom fridge-industrial fridge-industrial-alert fridge-industrial-alert-outline fridge-industrial-off fridge-industrial-off-outline fridge-industrial-outline fridge-off fridge-off-outline fridge-outline fridge-top fridge-variant fridge-variant-alert fridge-variant-alert-outline fridge-variant-off fridge-variant-off-outline fridge-variant-outline fruit-cherries fruit-cherries-off fruit-citrus fruit-citrus-off fruit-grapes fruit-grapes-outline fruit-pear fruit-pineapple fruit-watermelon fuel fuel-cell fullscreen fullscreen-exit function function-variant furigana-horizontal furigana-vertical fuse fuse-alert fuse-blade fuse-off gamepad gamepad-circle gamepad-circle-down gamepad-circle-left gamepad-circle-outline gamepad-circle-right gamepad-circle-up gamepad-down gamepad-left gamepad-outline gamepad-right gamepad-round gamepad-round-down gamepad-round-left gamepad-round-outline gamepad-round-right gamepad-round-up gamepad-square gamepad-square-outline gamepad-up gamepad-variant gamepad-variant-outline gamma gantry-crane garage garage-alert garage-alert-variant garage-lock garage-open garage-open-variant garage-variant garage-variant-lock gas-burner gas-cylinder gas-station gas-station-in-use gas-station-in-use-outline gas-station-off gas-station-off-outline gas-station-outline gate gate-alert gate-and gate-arrow-left gate-arrow-right gate-buffer gate-nand gate-nor gate-not gate-open gate-or gate-xnor gate-xor gatsby gauge gauge-empty gauge-full gauge-low gavel gender-female gender-male gender-male-female gender-male-female-variant gender-non-binary gender-transgender generator-mobile generator-portable generator-stationary gentoo gesture gesture-double-tap gesture-pinch gesture-spread gesture-swipe gesture-swipe-down gesture-swipe-horizontal gesture-swipe-left gesture-swipe-right gesture-swipe-up gesture-swipe-vertical gesture-tap gesture-tap-box gesture-tap-button gesture-tap-hold gesture-two-double-tap gesture-two-tap ghost ghost-off ghost-off-outline ghost-outline gift gift-off gift-off-outline gift-open gift-open-outline gift-outline git github gitlab glass-cocktail glass-cocktail-off glass-flute glass-fragile glass-mug glass-mug-off glass-mug-variant glass-mug-variant-off glass-pint-outline glass-stange glass-tulip glass-wine glasses globe-light globe-light-outline globe-model gmail gnome go-kart go-kart-track gog gold golf golf-cart golf-tee gondola goodreads google google-ads google-analytics google-assistant google-cardboard google-chrome google-circles google-circles-communities google-circles-extended google-circles-group google-classroom google-cloud google-downasaur google-drive google-earth google-fit google-glass google-hangouts google-keep google-lens google-maps google-my-business google-nearby google-play google-plus google-podcast google-spreadsheet google-street-view google-translate gradient-horizontal gradient-vertical grain graph graph-outline graphql grass grave-stone grease-pencil greater-than greater-than-or-equal greenhouse grid grid-large grid-off grill grill-outline group guitar-acoustic guitar-electric guitar-pick guitar-pick-outline guy-fawkes-mask gymnastics hail hair-dryer hair-dryer-outline halloween hamburger hamburger-check hamburger-minus hamburger-off hamburger-plus hamburger-remove hammer hammer-screwdriver hammer-sickle hammer-wrench hand-back-left hand-back-left-off hand-back-left-off-outline hand-back-left-outline hand-back-right hand-back-right-off hand-back-right-off-outline hand-back-right-outline hand-clap hand-clap-off hand-coin hand-coin-outline hand-cycle hand-extended hand-extended-outline hand-front-left hand-front-left-outline hand-front-right hand-front-right-outline hand-heart hand-heart-outline hand-okay hand-peace hand-peace-variant hand-pointing-down hand-pointing-left hand-pointing-right hand-pointing-up hand-saw hand-wash hand-wash-outline hand-water hand-wave hand-wave-outline handball handcuffs hands-pray handshake handshake-outline hanger hard-hat harddisk harddisk-plus harddisk-remove hat-fedora hazard-lights hdmi-port hdr hdr-off head head-alert head-alert-outline head-check head-check-outline head-cog head-cog-outline head-dots-horizontal head-dots-horizontal-outline head-flash head-flash-outline head-heart head-heart-outline head-lightbulb head-lightbulb-outline head-minus head-minus-outline head-outline head-plus head-plus-outline head-question head-question-outline head-remove head-remove-outline head-snowflake head-snowflake-outline head-sync head-sync-outline headphones headphones-bluetooth headphones-box headphones-off headphones-settings headset headset-dock headset-off heart heart-box heart-box-outline heart-broken heart-broken-outline heart-circle heart-circle-outline heart-cog heart-cog-outline heart-flash heart-half heart-half-full heart-half-outline heart-minus heart-minus-outline heart-multiple heart-multiple-outline heart-off heart-off-outline heart-outline heart-plus heart-plus-outline heart-pulse heart-remove heart-remove-outline heart-search heart-settings heart-settings-outline heat-pump heat-pump-outline heat-wave heating-coil helicopter help help-box help-box-multiple help-box-multiple-outline help-box-outline help-circle help-circle-outline help-network help-network-outline help-rhombus help-rhombus-outline hexadecimal hexagon hexagon-multiple hexagon-multiple-outline hexagon-outline hexagon-slice-1 hexagon-slice-2 hexagon-slice-3 hexagon-slice-4 hexagon-slice-5 hexagon-slice-6 hexagram hexagram-outline high-definition high-definition-box highway hiking history hockey-puck hockey-sticks hololens home home-account home-alert home-alert-outline home-analytics home-assistant home-automation home-battery home-battery-outline home-circle home-circle-outline home-city home-city-outline home-clock home-clock-outline home-edit home-edit-outline home-export-outline home-flood home-floor-0 home-floor-1 home-floor-2 home-floor-3 home-floor-a home-floor-b home-floor-g home-floor-l home-floor-negative-1 home-group home-group-minus home-group-plus home-group-remove home-heart home-import-outline home-lightbulb home-lightbulb-outline home-lightning-bolt home-lightning-bolt-outline home-lock home-lock-open home-map-marker home-minus home-minus-outline home-modern home-off home-off-outline home-outline home-percent home-percent-outline home-plus home-plus-outline home-remove home-remove-outline home-roof home-search home-search-outline home-silo home-silo-outline home-sound-in home-sound-in-outline home-sound-out home-sound-out-outline home-switch home-switch-outline home-thermometer home-thermometer-outline home-variant home-variant-outline hook hook-off hoop-house hops horizontal-rotate-clockwise horizontal-rotate-counterclockwise horse horse-human horse-variant horse-variant-fast horseshoe hospital hospital-box hospital-box-outline hospital-building hospital-marker hot-tub hours-12 hours-24 hub hub-outline hubspot hulu human human-baby-changing-table human-cane human-capacity-decrease human-capacity-increase human-child human-dolly human-edit human-female human-female-boy human-female-dance human-female-female human-female-female-child human-female-girl human-greeting human-greeting-proximity human-greeting-variant human-handsdown human-handsup human-male human-male-board human-male-board-poll human-male-boy human-male-child human-male-female human-male-female-child human-male-girl human-male-height human-male-height-variant human-male-male human-male-male-child human-non-binary human-pregnant human-queue human-scooter human-walker human-wheelchair human-white-cane humble-bundle hvac hvac-off hydraulic-oil-level hydraulic-oil-temperature hydro-power hydrogen-station ice-cream ice-cream-off ice-pop id-card identifier ideogram-cjk ideogram-cjk-variant image image-album image-area image-area-close image-auto-adjust image-broken image-broken-variant image-check image-check-outline image-edit image-edit-outline image-filter-black-white image-filter-center-focus image-filter-center-focus-strong image-filter-center-focus-strong-outline image-filter-center-focus-weak image-filter-drama image-filter-drama-outline image-filter-frames image-filter-hdr image-filter-hdr-outline image-filter-none image-filter-tilt-shift image-filter-vintage image-frame image-lock image-lock-outline image-marker image-marker-outline image-minus image-minus-outline image-move image-multiple image-multiple-outline image-off image-off-outline image-outline image-plus image-plus-outline image-refresh image-refresh-outline image-remove image-remove-outline image-search image-search-outline image-size-select-actual image-size-select-large image-size-select-small image-sync image-sync-outline image-text import inbox inbox-arrow-down inbox-arrow-down-outline inbox-arrow-up inbox-arrow-up-outline inbox-full inbox-full-outline inbox-multiple inbox-multiple-outline inbox-outline inbox-remove inbox-remove-outline incognito incognito-circle incognito-circle-off incognito-off induction infinity information information-box information-box-outline information-off information-off-outline information-outline information-slab-box information-slab-box-outline information-slab-circle information-slab-circle-outline information-slab-symbol information-symbol information-variant information-variant-box information-variant-box-outline information-variant-circle information-variant-circle-outline instagram instrument-triangle integrated-circuit-chip invert-colors invert-colors-off invoice invoice-arrow-left invoice-arrow-left-outline invoice-arrow-right invoice-arrow-right-outline invoice-check invoice-check-outline invoice-clock invoice-clock-outline invoice-edit invoice-edit-outline invoice-export-outline invoice-fast invoice-fast-outline invoice-import invoice-import-outline invoice-list invoice-list-outline invoice-minus invoice-minus-outline invoice-multiple invoice-multiple-outline invoice-outline invoice-plus invoice-plus-outline invoice-remove invoice-remove-outline invoice-send invoice-send-outline invoice-text invoice-text-arrow-left invoice-text-arrow-left-outline invoice-text-arrow-right invoice-text-arrow-right-outline invoice-text-check invoice-text-check-outline invoice-text-clock invoice-text-clock-outline invoice-text-edit invoice-text-edit-outline invoice-text-fast invoice-text-fast-outline invoice-text-minus invoice-text-minus-outline invoice-text-multiple invoice-text-multiple-outline invoice-text-outline invoice-text-plus invoice-text-plus-outline invoice-text-remove invoice-text-remove-outline invoice-text-send invoice-text-send-outline iobroker ip ip-network ip-network-outline ip-outline ipod iron iron-board iron-outline island island-variant iv-bag jabber jeepney jellyfish jellyfish-outline jira jquery jsfiddle jump-rope kabaddi kangaroo karate kayaking keg kettle kettle-alert kettle-alert-outline kettle-off kettle-off-outline kettle-outline kettle-pour-over kettle-steam kettle-steam-outline kettlebell key key-alert key-alert-outline key-arrow-right key-chain key-chain-variant key-change key-link key-minus key-outline key-plus key-remove key-star key-variant key-wireless keyboard keyboard-backspace keyboard-caps keyboard-close keyboard-close-outline keyboard-esc keyboard-f1 keyboard-f10 keyboard-f11 keyboard-f12 keyboard-f2 keyboard-f3 keyboard-f4 keyboard-f5 keyboard-f6 keyboard-f7 keyboard-f8 keyboard-f9 keyboard-off keyboard-off-outline keyboard-outline keyboard-return keyboard-settings keyboard-settings-outline keyboard-space keyboard-tab keyboard-tab-reverse keyboard-variant khanda kickstarter kite kite-outline kitesurfing klingon knife knife-military knob koala kodi kubernetes label label-multiple label-multiple-outline label-off label-off-outline label-outline label-percent label-percent-outline label-variant label-variant-outline ladder ladybug lambda lamp lamp-outline lamps lamps-outline lan lan-check lan-connect lan-disconnect lan-pending land-fields land-plots land-plots-circle land-plots-circle-variant land-plots-marker land-rows-horizontal land-rows-vertical landslide landslide-outline language-c language-cpp language-csharp language-css3 language-fortran language-go language-haskell language-html5 language-java language-javascript language-kotlin language-lua language-markdown language-markdown-outline language-php language-python language-r language-ruby language-ruby-on-rails language-rust language-swift language-typescript language-xaml laptop laptop-account laptop-off laravel laser-pointer lasso lastpass latitude launch lava-lamp layers layers-edit layers-minus layers-off layers-off-outline layers-outline layers-plus layers-remove layers-search layers-search-outline layers-triple layers-triple-outline lead-pencil leaf leaf-circle leaf-circle-outline leaf-maple leaf-maple-off leaf-off leak leak-off lectern led-off led-on led-outline led-strip led-strip-variant led-strip-variant-off led-variant-off led-variant-on led-variant-outline leek less-than less-than-or-equal library library-outline library-shelves license lifebuoy light-flood-down light-flood-up light-recessed light-switch light-switch-off lightbulb lightbulb-alert lightbulb-alert-outline lightbulb-auto lightbulb-auto-outline lightbulb-cfl lightbulb-cfl-off lightbulb-cfl-spiral lightbulb-cfl-spiral-off lightbulb-fluorescent-tube lightbulb-fluorescent-tube-outline lightbulb-group lightbulb-group-off lightbulb-group-off-outline lightbulb-group-outline lightbulb-multiple lightbulb-multiple-off lightbulb-multiple-off-outline lightbulb-multiple-outline lightbulb-night lightbulb-night-outline lightbulb-off lightbulb-off-outline lightbulb-on lightbulb-on-10 lightbulb-on-20 lightbulb-on-30 lightbulb-on-40 lightbulb-on-50 lightbulb-on-60 lightbulb-on-70 lightbulb-on-80 lightbulb-on-90 lightbulb-on-outline lightbulb-outline lightbulb-question lightbulb-question-outline lightbulb-spot lightbulb-spot-off lightbulb-variant lightbulb-variant-outline lighthouse lighthouse-on lightning-bolt lightning-bolt-circle lightning-bolt-outline line-scan lingerie link link-box link-box-outline link-box-variant link-box-variant-outline link-circle link-circle-outline link-edit link-lock link-off link-plus link-variant link-variant-minus link-variant-off link-variant-plus link-variant-remove linkedin linux linux-mint lipstick liquid-spot liquor list-box list-box-outline list-status litecoin loading location-enter location-exit lock lock-alert lock-alert-outline lock-check lock-check-outline lock-clock lock-minus lock-minus-outline lock-off lock-off-outline lock-open lock-open-alert lock-open-alert-outline lock-open-check lock-open-check-outline lock-open-minus lock-open-minus-outline lock-open-outline lock-open-plus lock-open-plus-outline lock-open-remove lock-open-remove-outline lock-open-variant lock-open-variant-outline lock-outline lock-pattern lock-percent lock-percent-open lock-percent-open-outline lock-percent-open-variant lock-percent-open-variant-outline lock-percent-outline lock-plus lock-plus-outline lock-question lock-remove lock-remove-outline lock-reset lock-smart locker locker-multiple login login-variant logout logout-variant longitude looks lotion lotion-outline lotion-plus lotion-plus-outline loupe lumx lungs mace magazine-pistol magazine-rifle magic-staff magnet magnet-on magnify magnify-close magnify-expand magnify-minus magnify-minus-cursor magnify-minus-outline magnify-plus magnify-plus-cursor magnify-plus-outline magnify-remove-cursor magnify-remove-outline magnify-scan mail mailbox mailbox-open mailbox-open-outline mailbox-open-up mailbox-open-up-outline mailbox-outline mailbox-up mailbox-up-outline manjaro map map-check map-check-outline map-clock map-clock-outline map-legend map-marker map-marker-account map-marker-account-outline map-marker-alert map-marker-alert-outline map-marker-check map-marker-check-outline map-marker-circle map-marker-distance map-marker-down map-marker-left map-marker-left-outline map-marker-minus map-marker-minus-outline map-marker-multiple map-marker-multiple-outline map-marker-off map-marker-off-outline map-marker-outline map-marker-path map-marker-plus map-marker-plus-outline map-marker-question map-marker-question-outline map-marker-radius map-marker-radius-outline map-marker-remove map-marker-remove-outline map-marker-remove-variant map-marker-right map-marker-right-outline map-marker-star map-marker-star-outline map-marker-up map-minus map-outline map-plus map-search map-search-outline mapbox margin marker marker-cancel marker-check mastodon material-design material-ui math-compass math-cos math-integral math-integral-box math-log math-norm math-norm-box math-sin math-tan matrix medal medal-outline medical-bag medical-cotton-swab medication medication-outline meditation memory memory-arrow-down menorah menorah-fire menu menu-close menu-down menu-down-outline menu-left menu-left-outline menu-open menu-right menu-right-outline menu-swap menu-swap-outline menu-up menu-up-outline merge message message-alert message-alert-outline message-arrow-left message-arrow-left-outline message-arrow-right message-arrow-right-outline message-badge message-badge-outline message-bookmark message-bookmark-outline message-bulleted message-bulleted-off message-check message-check-outline message-cog message-cog-outline message-draw message-fast message-fast-outline message-flash message-flash-outline message-image message-image-outline message-lock message-lock-outline message-minus message-minus-outline message-off message-off-outline message-outline message-plus message-plus-outline message-processing message-processing-outline message-question message-question-outline message-reply message-reply-outline message-reply-text message-reply-text-outline message-settings message-settings-outline message-star message-star-outline message-text message-text-clock message-text-clock-outline message-text-fast message-text-fast-outline message-text-lock message-text-lock-outline message-text-outline message-video meteor meter-electric meter-electric-outline meter-gas meter-gas-outline metronome metronome-tick micro-sd microphone microphone-message microphone-message-off microphone-minus microphone-off microphone-outline microphone-plus microphone-question microphone-question-outline microphone-settings microphone-variant microphone-variant-off microscope microsoft microsoft-access microsoft-azure microsoft-azure-devops microsoft-bing microsoft-dynamics-365 microsoft-edge microsoft-excel microsoft-internet-explorer microsoft-office microsoft-onedrive microsoft-onenote microsoft-outlook microsoft-powerpoint microsoft-sharepoint microsoft-teams microsoft-visual-studio microsoft-visual-studio-code microsoft-windows microsoft-windows-classic microsoft-word microsoft-xbox microsoft-xbox-controller microsoft-xbox-controller-battery-alert microsoft-xbox-controller-battery-charging microsoft-xbox-controller-battery-empty microsoft-xbox-controller-battery-full microsoft-xbox-controller-battery-low microsoft-xbox-controller-battery-medium microsoft-xbox-controller-battery-unknown microsoft-xbox-controller-menu microsoft-xbox-controller-off microsoft-xbox-controller-view microwave microwave-off middleware middleware-outline midi midi-port mine minecraft mini-sd minidisc minus minus-box minus-box-multiple minus-box-multiple-outline minus-box-outline minus-circle minus-circle-multiple minus-circle-multiple-outline minus-circle-off minus-circle-off-outline minus-circle-outline minus-network minus-network-outline minus-thick mirror mirror-rectangle mirror-variant mixed-martial-arts mixed-reality molecule molecule-co molecule-co2 monitor monitor-account monitor-arrow-down monitor-arrow-down-variant monitor-cellphone monitor-cellphone-star monitor-dashboard monitor-edit monitor-eye monitor-lock monitor-multiple monitor-off monitor-screenshot monitor-share monitor-shimmer monitor-small monitor-speaker monitor-speaker-off monitor-star monitor-vertical moon-first-quarter moon-full moon-last-quarter moon-new moon-waning-crescent moon-waning-gibbous moon-waxing-crescent moon-waxing-gibbous moped moped-electric moped-electric-outline moped-outline more mortar-pestle mortar-pestle-plus mosque mosque-outline mother-heart mother-nurse motion motion-outline motion-pause motion-pause-outline motion-play motion-play-outline motion-sensor motion-sensor-off motorbike motorbike-electric motorbike-off mouse mouse-bluetooth mouse-left-click mouse-left-click-outline mouse-move-down mouse-move-up mouse-move-vertical mouse-off mouse-outline mouse-right-click mouse-right-click-outline mouse-scroll-wheel mouse-variant mouse-variant-off move-resize move-resize-variant movie movie-check movie-check-outline movie-cog movie-cog-outline movie-edit movie-edit-outline movie-filter movie-filter-outline movie-minus movie-minus-outline movie-off movie-off-outline movie-open movie-open-check movie-open-check-outline movie-open-cog movie-open-cog-outline movie-open-edit movie-open-edit-outline movie-open-minus movie-open-minus-outline movie-open-off movie-open-off-outline movie-open-outline movie-open-play movie-open-play-outline movie-open-plus movie-open-plus-outline movie-open-remove movie-open-remove-outline movie-open-settings movie-open-settings-outline movie-open-star movie-open-star-outline movie-outline movie-play movie-play-outline movie-plus movie-plus-outline movie-remove movie-remove-outline movie-roll movie-search movie-search-outline movie-settings movie-settings-outline movie-star movie-star-outline mower mower-bag mower-bag-on mower-on muffin multicast multimedia multiplication multiplication-box mushroom mushroom-off mushroom-off-outline mushroom-outline music music-accidental-double-flat music-accidental-double-sharp music-accidental-flat music-accidental-natural music-accidental-sharp music-box music-box-multiple music-box-multiple-outline music-box-outline music-circle music-circle-outline music-clef-alto music-clef-bass music-clef-treble music-note music-note-bluetooth music-note-bluetooth-off music-note-eighth music-note-eighth-dotted music-note-half music-note-half-dotted music-note-minus music-note-off music-note-off-outline music-note-outline music-note-plus music-note-quarter music-note-quarter-dotted music-note-sixteenth music-note-sixteenth-dotted music-note-whole music-note-whole-dotted music-off music-rest-eighth music-rest-half music-rest-quarter music-rest-sixteenth music-rest-whole mustache nail nas nativescript nature nature-outline nature-people nature-people-outline navigation navigation-outline navigation-variant navigation-variant-outline near-me necklace needle needle-off netflix network network-off network-off-outline network-outline network-pos network-strength-1 network-strength-1-alert network-strength-2 network-strength-2-alert network-strength-3 network-strength-3-alert network-strength-4 network-strength-4-alert network-strength-4-cog network-strength-off network-strength-off-outline network-strength-outline new-box newspaper newspaper-check newspaper-minus newspaper-plus newspaper-remove newspaper-variant newspaper-variant-multiple newspaper-variant-multiple-outline newspaper-variant-outline nfc nfc-search-variant nfc-tap nfc-variant nfc-variant-off ninja nintendo-game-boy nintendo-switch nintendo-wii nintendo-wiiu nix nodejs noodles not-equal not-equal-variant note note-alert note-alert-outline note-check note-check-outline note-edit note-edit-outline note-minus note-minus-outline note-multiple note-multiple-outline note-off note-off-outline note-outline note-plus note-plus-outline note-remove note-remove-outline note-search note-search-outline note-text note-text-outline notebook notebook-check notebook-check-outline notebook-edit notebook-edit-outline notebook-heart notebook-heart-outline notebook-minus notebook-minus-outline notebook-multiple notebook-outline notebook-plus notebook-plus-outline notebook-remove notebook-remove-outline notification-clear-all npm nuke null numeric numeric-0 numeric-0-box numeric-0-box-multiple numeric-0-box-multiple-outline numeric-0-box-outline numeric-0-circle numeric-0-circle-outline numeric-1 numeric-1-box numeric-1-box-multiple numeric-1-box-multiple-outline numeric-1-box-outline numeric-1-circle numeric-1-circle-outline numeric-10 numeric-10-box numeric-10-box-multiple numeric-10-box-multiple-outline numeric-10-box-outline numeric-10-circle numeric-10-circle-outline numeric-2 numeric-2-box numeric-2-box-multiple numeric-2-box-multiple-outline numeric-2-box-outline numeric-2-circle numeric-2-circle-outline numeric-3 numeric-3-box numeric-3-box-multiple numeric-3-box-multiple-outline numeric-3-box-outline numeric-3-circle numeric-3-circle-outline numeric-4 numeric-4-box numeric-4-box-multiple numeric-4-box-multiple-outline numeric-4-box-outline numeric-4-circle numeric-4-circle-outline numeric-5 numeric-5-box numeric-5-box-multiple numeric-5-box-multiple-outline numeric-5-box-outline numeric-5-circle numeric-5-circle-outline numeric-6 numeric-6-box numeric-6-box-multiple numeric-6-box-multiple-outline numeric-6-box-outline numeric-6-circle numeric-6-circle-outline numeric-7 numeric-7-box numeric-7-box-multiple numeric-7-box-multiple-outline numeric-7-box-outline numeric-7-circle numeric-7-circle-outline numeric-8 numeric-8-box numeric-8-box-multiple numeric-8-box-multiple-outline numeric-8-box-outline numeric-8-circle numeric-8-circle-outline numeric-9 numeric-9-box numeric-9-box-multiple numeric-9-box-multiple-outline numeric-9-box-outline numeric-9-circle numeric-9-circle-outline numeric-9-plus numeric-9-plus-box numeric-9-plus-box-multiple numeric-9-plus-box-multiple-outline numeric-9-plus-box-outline numeric-9-plus-circle numeric-9-plus-circle-outline numeric-negative-1 numeric-off numeric-positive-1 nut nutrition nuxt oar ocarina oci ocr octagon octagon-outline octagram octagram-edit octagram-edit-outline octagram-minus octagram-minus-outline octagram-outline octagram-plus octagram-plus-outline octahedron octahedron-off odnoklassniki offer office-building office-building-cog office-building-cog-outline office-building-marker office-building-marker-outline office-building-minus office-building-minus-outline office-building-outline office-building-plus office-building-plus-outline office-building-remove office-building-remove-outline oil oil-lamp oil-level oil-temperature om omega one-up onepassword opacity open-in-app open-in-new open-source-initiative openid opera orbit orbit-variant order-alphabetical-ascending order-alphabetical-descending order-bool-ascending order-bool-ascending-variant order-bool-descending order-bool-descending-variant order-numeric-ascending order-numeric-descending origin ornament ornament-variant outdoor-lamp overscan owl pac-man package package-check package-down package-up package-variant package-variant-closed package-variant-closed-check package-variant-closed-minus package-variant-closed-plus package-variant-closed-remove package-variant-minus package-variant-plus package-variant-remove page-first page-last page-layout-body page-layout-footer page-layout-header page-layout-header-footer page-layout-sidebar-left page-layout-sidebar-right page-next page-next-outline page-previous page-previous-outline pail pail-minus pail-minus-outline pail-off pail-off-outline pail-outline pail-plus pail-plus-outline pail-remove pail-remove-outline palette palette-advanced palette-outline palette-swatch palette-swatch-outline palette-swatch-variant palm-tree pan pan-bottom-left pan-bottom-right pan-down pan-horizontal pan-left pan-right pan-top-left pan-top-right pan-up pan-vertical panda pandora panorama panorama-fisheye panorama-horizontal panorama-horizontal-outline panorama-outline panorama-sphere panorama-sphere-outline panorama-variant panorama-variant-outline panorama-vertical panorama-vertical-outline panorama-wide-angle panorama-wide-angle-outline paper-cut-vertical paper-roll paper-roll-outline paperclip paperclip-check paperclip-lock paperclip-minus paperclip-off paperclip-plus paperclip-remove parachute parachute-outline paragliding parking party-popper passport passport-alert passport-biometric passport-cancel passport-check passport-minus passport-plus passport-remove pasta patio-heater patreon pause pause-box pause-box-outline pause-circle pause-circle-outline pause-octagon pause-octagon-outline paw paw-off paw-off-outline paw-outline peace peanut peanut-off peanut-off-outline peanut-outline pen pen-lock pen-minus pen-off pen-plus pen-remove pencil pencil-box pencil-box-multiple pencil-box-multiple-outline pencil-box-outline pencil-circle pencil-circle-outline pencil-lock pencil-lock-outline pencil-minus pencil-minus-outline pencil-off pencil-off-outline pencil-outline pencil-plus pencil-plus-outline pencil-remove pencil-remove-outline pencil-ruler pencil-ruler-outline penguin pentagon pentagon-outline pentagram percent percent-box percent-box-outline percent-circle percent-circle-outline percent-outline periodic-table perspective-less perspective-more ph phone phone-alert phone-alert-outline phone-bluetooth phone-bluetooth-outline phone-cancel phone-cancel-outline phone-check phone-check-outline phone-classic phone-classic-off phone-clock phone-dial phone-dial-outline phone-forward phone-forward-outline phone-hangup phone-hangup-outline phone-in-talk phone-in-talk-outline phone-incoming phone-incoming-outgoing phone-incoming-outgoing-outline phone-incoming-outline phone-lock phone-lock-outline phone-log phone-log-outline phone-message phone-message-outline phone-minus phone-minus-outline phone-missed phone-missed-outline phone-off phone-off-outline phone-outgoing phone-outgoing-outline phone-outline phone-paused phone-paused-outline phone-plus phone-plus-outline phone-refresh phone-refresh-outline phone-remove phone-remove-outline phone-return phone-return-outline phone-ring phone-ring-outline phone-rotate-landscape phone-rotate-portrait phone-settings phone-settings-outline phone-sync phone-sync-outline phone-voip pi pi-box pi-hole piano piano-off pickaxe picture-in-picture-bottom-right picture-in-picture-bottom-right-outline picture-in-picture-top-right picture-in-picture-top-right-outline pier pier-crane pig pig-variant pig-variant-outline piggy-bank piggy-bank-outline pill pill-multiple pill-off pillar pin pin-off pin-off-outline pin-outline pine-tree pine-tree-box pine-tree-fire pine-tree-variant pine-tree-variant-outline pinterest pinwheel pinwheel-outline pipe pipe-disconnected pipe-leak pipe-valve pipe-wrench pirate pistol piston pitchfork pizza plane-car plane-train play play-box play-box-edit-outline play-box-lock play-box-lock-open play-box-lock-open-outline play-box-lock-outline play-box-multiple play-box-multiple-outline play-box-outline play-circle play-circle-outline play-network play-network-outline play-outline play-pause play-protected-content play-speed playlist-check playlist-edit playlist-minus playlist-music playlist-music-outline playlist-play playlist-plus playlist-remove playlist-star plex pliers plus plus-box plus-box-multiple plus-box-multiple-outline plus-box-outline plus-circle plus-circle-multiple plus-circle-multiple-outline plus-circle-outline plus-lock plus-lock-open plus-minus plus-minus-box plus-minus-variant plus-network plus-network-outline plus-outline plus-thick pocket podcast podium podium-bronze podium-gold podium-silver point-of-sale pokeball pokemon-go poker-chip polaroid police-badge police-badge-outline police-station poll polo polymer pool pool-thermometer popcorn post post-lamp post-outline postage-stamp pot pot-mix pot-mix-outline pot-outline pot-steam pot-steam-outline pound pound-box pound-box-outline power power-cycle power-off power-on power-plug power-plug-battery power-plug-battery-outline power-plug-off power-plug-off-outline power-plug-outline power-settings power-sleep power-socket power-socket-au power-socket-ch power-socket-de power-socket-eu power-socket-fr power-socket-it power-socket-jp power-socket-uk power-socket-us power-standby powershell prescription presentation presentation-play pretzel printer printer-3d printer-3d-nozzle printer-3d-nozzle-alert printer-3d-nozzle-alert-outline printer-3d-nozzle-heat printer-3d-nozzle-heat-outline printer-3d-nozzle-off printer-3d-nozzle-off-outline printer-3d-nozzle-outline printer-3d-off printer-alert printer-check printer-eye printer-off printer-off-outline printer-outline printer-pos printer-pos-alert printer-pos-alert-outline printer-pos-cancel printer-pos-cancel-outline printer-pos-check printer-pos-check-outline printer-pos-cog printer-pos-cog-outline printer-pos-edit printer-pos-edit-outline printer-pos-minus printer-pos-minus-outline printer-pos-network printer-pos-network-outline printer-pos-off printer-pos-off-outline printer-pos-outline printer-pos-pause printer-pos-pause-outline printer-pos-play printer-pos-play-outline printer-pos-plus printer-pos-plus-outline printer-pos-refresh printer-pos-refresh-outline printer-pos-remove printer-pos-remove-outline printer-pos-star printer-pos-star-outline printer-pos-stop printer-pos-stop-outline printer-pos-sync printer-pos-sync-outline printer-pos-wrench printer-pos-wrench-outline printer-search printer-settings printer-wireless priority-high priority-low professional-hexagon progress-alert progress-check progress-clock progress-close progress-download progress-helper progress-pencil progress-question progress-star progress-star-four-points progress-tag progress-upload progress-wrench projector projector-off projector-screen projector-screen-off projector-screen-off-outline projector-screen-outline projector-screen-variant projector-screen-variant-off projector-screen-variant-off-outline projector-screen-variant-outline propane-tank propane-tank-outline protocol publish publish-off pulse pump pump-off pumpkin purse purse-outline puzzle puzzle-check puzzle-check-outline puzzle-edit puzzle-edit-outline puzzle-heart puzzle-heart-outline puzzle-minus puzzle-minus-outline puzzle-outline puzzle-plus puzzle-plus-outline puzzle-remove puzzle-remove-outline puzzle-star puzzle-star-outline pyramid pyramid-off qi qqchat qrcode qrcode-edit qrcode-minus qrcode-plus qrcode-remove qrcode-scan quadcopter quality-high quality-low quality-medium queue-first-in-last-out quora rabbit rabbit-variant rabbit-variant-outline racing-helmet racquetball radar radiator radiator-disabled radiator-off radio radio-am radio-fm radio-handheld radio-off radio-tower radioactive radioactive-circle radioactive-circle-outline radioactive-off radiobox-blank radiobox-indeterminate-variant radiobox-marked radiology-box radiology-box-outline radius radius-outline railroad-light rake raspberry-pi raw raw-off ray-end ray-end-arrow ray-start ray-start-arrow ray-start-end ray-start-vertex-end ray-vertex razor-double-edge razor-single-edge react read receipt receipt-clock receipt-clock-outline receipt-outline receipt-send receipt-send-outline receipt-text receipt-text-arrow-left receipt-text-arrow-left-outline receipt-text-arrow-right receipt-text-arrow-right-outline receipt-text-check receipt-text-check-outline receipt-text-clock receipt-text-clock-outline receipt-text-edit receipt-text-edit-outline receipt-text-minus receipt-text-minus-outline receipt-text-outline receipt-text-plus receipt-text-plus-outline receipt-text-remove receipt-text-remove-outline receipt-text-send receipt-text-send-outline record record-circle record-circle-outline record-player record-rec rectangle rectangle-outline recycle recycle-variant reddit redhat redo redo-variant reflect-horizontal reflect-vertical refresh refresh-auto refresh-circle regex registered-trademark reiterate relation-many-to-many relation-many-to-one relation-many-to-one-or-many relation-many-to-only-one relation-many-to-zero-or-many relation-many-to-zero-or-one relation-one-or-many-to-many relation-one-or-many-to-one relation-one-or-many-to-one-or-many relation-one-or-many-to-only-one relation-one-or-many-to-zero-or-many relation-one-or-many-to-zero-or-one relation-one-to-many relation-one-to-one relation-one-to-one-or-many relation-one-to-only-one relation-one-to-zero-or-many relation-one-to-zero-or-one relation-only-one-to-many relation-only-one-to-one relation-only-one-to-one-or-many relation-only-one-to-only-one relation-only-one-to-zero-or-many relation-only-one-to-zero-or-one relation-zero-or-many-to-many relation-zero-or-many-to-one relation-zero-or-many-to-one-or-many relation-zero-or-many-to-only-one relation-zero-or-many-to-zero-or-many relation-zero-or-many-to-zero-or-one relation-zero-or-one-to-many relation-zero-or-one-to-one relation-zero-or-one-to-one-or-many relation-zero-or-one-to-only-one relation-zero-or-one-to-zero-or-many relation-zero-or-one-to-zero-or-one relative-scale reload reload-alert reminder remote remote-desktop remote-off remote-tv remote-tv-off rename rename-box rename-box-outline rename-outline reorder-horizontal reorder-vertical repeat repeat-off repeat-once repeat-variant replay reply reply-all reply-all-outline reply-circle reply-outline reproduction resistor resistor-nodes resize resize-bottom-right responsive restart restart-alert restart-off restore restore-alert rewind rewind-10 rewind-15 rewind-30 rewind-45 rewind-5 rewind-60 rewind-outline rhombus rhombus-medium rhombus-medium-outline rhombus-outline rhombus-split rhombus-split-outline ribbon rice rickshaw rickshaw-electric ring rivet road road-variant robber robot robot-angry robot-angry-outline robot-confused robot-confused-outline robot-dead robot-dead-outline robot-excited robot-excited-outline robot-happy robot-happy-outline robot-industrial robot-industrial-outline robot-love robot-love-outline robot-mower robot-mower-outline robot-off robot-off-outline robot-outline robot-vacuum robot-vacuum-alert robot-vacuum-off robot-vacuum-variant robot-vacuum-variant-alert robot-vacuum-variant-off rocket rocket-launch rocket-launch-outline rocket-outline rodent roller-shade roller-shade-closed roller-skate roller-skate-off rollerblade rollerblade-off rollupjs rolodex rolodex-outline roman-numeral-1 roman-numeral-10 roman-numeral-2 roman-numeral-3 roman-numeral-4 roman-numeral-5 roman-numeral-6 roman-numeral-7 roman-numeral-8 roman-numeral-9 room-service room-service-outline rotate-360 rotate-3d rotate-3d-variant rotate-left rotate-left-variant rotate-orbit rotate-right rotate-right-variant rounded-corner router router-network router-network-wireless router-wireless router-wireless-off router-wireless-settings routes routes-clock rowing rss rss-box rss-off rug rugby ruler ruler-square ruler-square-compass run run-fast rv-truck sack sack-outline sack-percent safe safe-square safe-square-outline safety-goggles sail-boat sail-boat-sink sale sale-outline salesforce sass satellite satellite-uplink satellite-variant sausage sausage-off saw-blade sawtooth-wave saxophone scale scale-balance scale-bathroom scale-off scale-unbalanced scan-helper scanner scanner-off scatter-plot scatter-plot-outline scent scent-off school school-outline scissors-cutting scooter scooter-electric scoreboard scoreboard-outline screen-rotation screen-rotation-lock screw-flat-top screw-lag screw-machine-flat-top screw-machine-round-top screw-round-top screwdriver script script-outline script-text script-text-key script-text-key-outline script-text-outline script-text-play script-text-play-outline sd seal seal-variant search-web seat seat-flat seat-flat-angled seat-individual-suite seat-legroom-extra seat-legroom-normal seat-legroom-reduced seat-outline seat-passenger seat-recline-extra seat-recline-normal seatbelt security security-network seed seed-off seed-off-outline seed-outline seed-plus seed-plus-outline seesaw segment select select-all select-arrow-down select-arrow-up select-color select-compare select-drag select-group select-inverse select-marker select-multiple select-multiple-marker select-off select-place select-remove select-search selection selection-drag selection-ellipse selection-ellipse-arrow-inside selection-ellipse-remove selection-marker selection-multiple selection-multiple-marker selection-off selection-remove selection-search semantic-web send send-check send-check-outline send-circle send-circle-outline send-clock send-clock-outline send-lock send-lock-outline send-outline send-variant send-variant-clock send-variant-clock-outline send-variant-outline serial-port server server-minus server-minus-outline server-network server-network-off server-network-outline server-off server-outline server-plus server-plus-outline server-remove server-security set-all set-center set-center-right set-left set-left-center set-left-right set-merge set-none set-right set-split set-square set-top-box settings-helper shaker shaker-outline shape shape-circle-plus shape-outline shape-oval-plus shape-plus shape-plus-outline shape-polygon-plus shape-rectangle-plus shape-square-plus shape-square-rounded-plus share share-all share-all-outline share-circle share-off share-off-outline share-outline share-variant share-variant-outline shark shark-fin shark-fin-outline shark-off sheep shield shield-account shield-account-outline shield-account-variant shield-account-variant-outline shield-airplane shield-airplane-outline shield-alert shield-alert-outline shield-bug shield-bug-outline shield-car shield-check shield-check-outline shield-cross shield-cross-outline shield-crown shield-crown-outline shield-edit shield-edit-outline shield-half shield-half-full shield-home shield-home-outline shield-key shield-key-outline shield-link-variant shield-link-variant-outline shield-lock shield-lock-open shield-lock-open-outline shield-lock-outline shield-moon shield-moon-outline shield-off shield-off-outline shield-outline shield-plus shield-plus-outline shield-refresh shield-refresh-outline shield-remove shield-remove-outline shield-search shield-star shield-star-outline shield-sun shield-sun-outline shield-sword shield-sword-outline shield-sync shield-sync-outline shimmer ship-wheel shipping-pallet shoe-ballet shoe-cleat shoe-formal shoe-heel shoe-print shoe-sneaker shopping shopping-music shopping-outline shopping-search shopping-search-outline shore shovel shovel-off shower shower-head shredder shuffle shuffle-disabled shuffle-variant shuriken sickle sigma sigma-lower sign-caution sign-direction sign-direction-minus sign-direction-plus sign-direction-remove sign-language sign-language-outline sign-pole sign-real-estate sign-text sign-yield signal signal-2g signal-3g signal-4g signal-5g signal-cellular-1 signal-cellular-2 signal-cellular-3 signal-cellular-outline signal-distance-variant signal-hspa signal-hspa-plus signal-off signal-variant signature signature-freehand signature-image signature-text silo silo-outline silverware silverware-clean silverware-fork silverware-fork-knife silverware-spoon silverware-variant sim sim-alert sim-alert-outline sim-off sim-off-outline sim-outline simple-icons sina-weibo sine-wave sitemap sitemap-outline size-l size-m size-s size-xl size-xs size-xxl size-xxs size-xxxl skate skate-off skateboard skateboarding skew-less skew-more ski ski-cross-country ski-water skip-backward skip-backward-outline skip-forward skip-forward-outline skip-next skip-next-circle skip-next-circle-outline skip-next-outline skip-previous skip-previous-circle skip-previous-circle-outline skip-previous-outline skull skull-crossbones skull-crossbones-outline skull-outline skull-scan skull-scan-outline skype skype-business slack slash-forward slash-forward-box sledding sleep sleep-off slide slope-downhill slope-uphill slot-machine slot-machine-outline smart-card smart-card-off smart-card-off-outline smart-card-outline smart-card-reader smart-card-reader-outline smog smoke smoke-detector smoke-detector-alert smoke-detector-alert-outline smoke-detector-off smoke-detector-off-outline smoke-detector-outline smoke-detector-variant smoke-detector-variant-alert smoke-detector-variant-off smoking smoking-off smoking-pipe smoking-pipe-off snail snake snapchat snowboard snowflake snowflake-alert snowflake-check snowflake-melt snowflake-off snowflake-thermometer snowflake-variant snowman snowmobile snowshoeing soccer soccer-field social-distance-2-meters social-distance-6-feet sofa sofa-outline sofa-single sofa-single-outline solar-panel solar-panel-large solar-power solar-power-variant solar-power-variant-outline soldering-iron solid sony-playstation sort sort-alphabetical-ascending sort-alphabetical-ascending-variant sort-alphabetical-descending sort-alphabetical-descending-variant sort-alphabetical-variant sort-ascending sort-bool-ascending sort-bool-ascending-variant sort-bool-descending sort-bool-descending-variant sort-calendar-ascending sort-calendar-descending sort-clock-ascending sort-clock-ascending-outline sort-clock-descending sort-clock-descending-outline sort-descending sort-numeric-ascending sort-numeric-ascending-variant sort-numeric-descending sort-numeric-descending-variant sort-numeric-variant sort-reverse-variant sort-variant sort-variant-lock sort-variant-lock-open sort-variant-off sort-variant-remove soundbar soundcloud source-branch source-branch-check source-branch-minus source-branch-plus source-branch-refresh source-branch-remove source-branch-sync source-commit source-commit-end source-commit-end-local source-commit-local source-commit-next-local source-commit-start source-commit-start-next-local source-fork source-merge source-pull source-repository source-repository-multiple soy-sauce soy-sauce-off spa spa-outline space-invaders space-station spade speaker speaker-bluetooth speaker-message speaker-multiple speaker-off speaker-pause speaker-play speaker-stop speaker-wireless spear speedometer speedometer-medium speedometer-slow spellcheck sphere sphere-off spider spider-outline spider-thread spider-web spirit-level spoon-sugar spotify spotlight spotlight-beam spray spray-bottle sprinkler sprinkler-fire sprinkler-variant sprout sprout-outline square square-circle square-circle-outline square-edit-outline square-medium square-medium-outline square-off square-off-outline square-opacity square-outline square-root square-root-box square-rounded square-rounded-badge square-rounded-badge-outline square-rounded-outline square-small square-wave squeegee ssh stack-exchange stack-overflow stackpath stadium stadium-outline stadium-variant stairs stairs-box stairs-down stairs-up stamper standard-definition star star-box star-box-multiple star-box-multiple-outline star-box-outline star-check star-check-outline star-circle star-circle-outline star-cog star-cog-outline star-crescent star-david star-face star-four-points star-four-points-box star-four-points-box-outline star-four-points-circle star-four-points-circle-outline star-four-points-outline star-four-points-small star-half star-half-full star-minus star-minus-outline star-off star-off-outline star-outline star-plus star-plus-outline star-remove star-remove-outline star-settings star-settings-outline star-shooting star-shooting-outline star-three-points star-three-points-outline state-machine steam steering steering-off step-backward step-backward-2 step-forward step-forward-2 stethoscope sticker sticker-alert sticker-alert-outline sticker-check sticker-check-outline sticker-circle-outline sticker-emoji sticker-minus sticker-minus-outline sticker-outline sticker-plus sticker-plus-outline sticker-remove sticker-remove-outline sticker-text sticker-text-outline stocking stomach stool stool-outline stop stop-circle stop-circle-outline storage-tank storage-tank-outline store store-24-hour store-alert store-alert-outline store-check store-check-outline store-clock store-clock-outline store-cog store-cog-outline store-edit store-edit-outline store-marker store-marker-outline store-minus store-minus-outline store-off store-off-outline store-outline store-plus store-plus-outline store-remove store-remove-outline store-search store-search-outline store-settings store-settings-outline storefront storefront-check storefront-check-outline storefront-edit storefront-edit-outline storefront-minus storefront-minus-outline storefront-outline storefront-plus storefront-plus-outline storefront-remove storefront-remove-outline stove strategy stretch-to-page stretch-to-page-outline string-lights string-lights-off subdirectory-arrow-left subdirectory-arrow-right submarine subtitles subtitles-outline subway subway-alert-variant subway-variant summit sun-angle sun-angle-outline sun-clock sun-clock-outline sun-compass sun-snowflake sun-snowflake-variant sun-thermometer sun-thermometer-outline sun-wireless sun-wireless-outline sunglasses surfing surround-sound surround-sound-2-0 surround-sound-2-1 surround-sound-3-1 surround-sound-5-1 surround-sound-5-1-2 surround-sound-7-1 svg swap-horizontal swap-horizontal-bold swap-horizontal-circle swap-horizontal-circle-outline swap-horizontal-hidden swap-horizontal-variant swap-vertical swap-vertical-bold swap-vertical-circle swap-vertical-circle-outline swap-vertical-variant swim switch sword sword-cross syllabary-hangul syllabary-hiragana syllabary-katakana syllabary-katakana-halfwidth symbol symfony synagogue synagogue-outline sync sync-alert sync-circle sync-off tab tab-minus tab-plus tab-remove tab-search tab-unselected table table-account table-alert table-arrow-down table-arrow-left table-arrow-right table-arrow-up table-border table-cancel table-chair table-check table-clock table-cog table-column table-column-plus-after table-column-plus-before table-column-remove table-column-width table-edit table-eye table-eye-off table-filter table-furniture table-headers-eye table-headers-eye-off table-heart table-key table-large table-large-plus table-large-remove table-lock table-merge-cells table-minus table-multiple table-network table-of-contents table-off table-picnic table-pivot table-plus table-question table-refresh table-remove table-row table-row-height table-row-plus-after table-row-plus-before table-row-remove table-search table-settings table-split-cell table-star table-sync table-tennis tablet tablet-cellphone tablet-dashboard taco tag tag-arrow-down tag-arrow-down-outline tag-arrow-left tag-arrow-left-outline tag-arrow-right tag-arrow-right-outline tag-arrow-up tag-arrow-up-outline tag-check tag-check-outline tag-edit tag-edit-outline tag-faces tag-heart tag-heart-outline tag-hidden tag-minus tag-minus-outline tag-multiple tag-multiple-outline tag-off tag-off-outline tag-outline tag-plus tag-plus-outline tag-remove tag-remove-outline tag-search tag-search-outline tag-text tag-text-outline tailwind tally-mark-1 tally-mark-2 tally-mark-3 tally-mark-4 tally-mark-5 tangram tank tanker-truck tape-drive tape-measure target target-account target-variant taxi tea tea-outline teamviewer teddy-bear telescope television television-ambient-light television-box television-classic television-classic-off television-guide television-off television-pause television-play television-shimmer television-speaker television-speaker-off television-stop temperature-celsius temperature-fahrenheit temperature-kelvin temple-buddhist temple-buddhist-outline temple-hindu temple-hindu-outline tennis tennis-ball tennis-ball-outline tent terraform terrain test-tube test-tube-empty test-tube-off text text-account text-box text-box-check text-box-check-outline text-box-edit text-box-edit-outline text-box-minus text-box-minus-outline text-box-multiple text-box-multiple-outline text-box-outline text-box-plus text-box-plus-outline text-box-remove text-box-remove-outline text-box-search text-box-search-outline text-long text-recognition text-search text-search-variant text-shadow text-short texture texture-box theater theme-light-dark thermometer thermometer-alert thermometer-auto thermometer-bluetooth thermometer-check thermometer-chevron-down thermometer-chevron-up thermometer-high thermometer-lines thermometer-low thermometer-minus thermometer-off thermometer-plus thermometer-probe thermometer-probe-off thermometer-water thermostat thermostat-auto thermostat-box thermostat-box-auto thermostat-cog thought-bubble thought-bubble-outline thumb-down thumb-down-outline thumb-up thumb-up-outline thumbs-up-down thumbs-up-down-outline ticket ticket-account ticket-confirmation ticket-confirmation-outline ticket-outline ticket-percent ticket-percent-outline tie tilde tilde-off timelapse timeline timeline-alert timeline-alert-outline timeline-check timeline-check-outline timeline-clock timeline-clock-outline timeline-minus timeline-minus-outline timeline-outline timeline-plus timeline-plus-outline timeline-question timeline-question-outline timeline-remove timeline-remove-outline timeline-text timeline-text-outline timer timer-10 timer-3 timer-alert timer-alert-outline timer-cancel timer-cancel-outline timer-check timer-check-outline timer-cog timer-cog-outline timer-edit timer-edit-outline timer-lock timer-lock-open timer-lock-open-outline timer-lock-outline timer-marker timer-marker-outline timer-minus timer-minus-outline timer-music timer-music-outline timer-off timer-off-outline timer-outline timer-pause timer-pause-outline timer-play timer-play-outline timer-plus timer-plus-outline timer-refresh timer-refresh-outline timer-remove timer-remove-outline timer-sand timer-sand-complete timer-sand-empty timer-sand-full timer-sand-paused timer-settings timer-settings-outline timer-star timer-star-outline timer-stop timer-stop-outline timer-sync timer-sync-outline timetable tire toaster toaster-off toaster-oven toggle-switch toggle-switch-off toggle-switch-off-outline toggle-switch-outline toggle-switch-variant toggle-switch-variant-off toilet toolbox toolbox-outline tools tooltip tooltip-account tooltip-cellphone tooltip-check tooltip-check-outline tooltip-edit tooltip-edit-outline tooltip-image tooltip-image-outline tooltip-minus tooltip-minus-outline tooltip-outline tooltip-plus tooltip-plus-outline tooltip-question tooltip-question-outline tooltip-remove tooltip-remove-outline tooltip-text tooltip-text-outline tooth tooth-outline toothbrush toothbrush-electric toothbrush-paste torch tortoise toslink touch-text-outline tournament tow-truck tower-beach tower-fire town-hall toy-brick toy-brick-marker toy-brick-marker-outline toy-brick-minus toy-brick-minus-outline toy-brick-outline toy-brick-plus toy-brick-plus-outline toy-brick-remove toy-brick-remove-outline toy-brick-search toy-brick-search-outline track-light track-light-off trackpad trackpad-lock tractor tractor-variant trademark traffic-cone traffic-light traffic-light-outline train train-bus train-car train-car-autorack train-car-box train-car-box-full train-car-box-open train-car-caboose train-car-centerbeam train-car-centerbeam-full train-car-container train-car-flatbed train-car-flatbed-car train-car-flatbed-tank train-car-gondola train-car-gondola-full train-car-hopper train-car-hopper-covered train-car-hopper-full train-car-intermodal train-car-passenger train-car-passenger-door train-car-passenger-door-open train-car-passenger-variant train-car-tank train-variant tram tram-side transcribe transcribe-close transfer transfer-down transfer-left transfer-right transfer-up transit-connection transit-connection-horizontal transit-connection-variant transit-detour transit-skip transit-transfer transition transition-masked translate translate-off translate-variant transmission-tower transmission-tower-export transmission-tower-import transmission-tower-off trash-can trash-can-outline tray tray-alert tray-arrow-down tray-arrow-up tray-full tray-minus tray-plus tray-remove treasure-chest treasure-chest-outline tree tree-outline trello trending-down trending-neutral trending-up triangle triangle-down triangle-down-outline triangle-outline triangle-small-down triangle-small-up triangle-wave triforce trophy trophy-award trophy-broken trophy-outline trophy-variant trophy-variant-outline truck truck-alert truck-alert-outline truck-cargo-container truck-check truck-check-outline truck-delivery truck-delivery-outline truck-fast truck-fast-outline truck-flatbed truck-minus truck-minus-outline truck-off-road truck-off-road-off truck-outline truck-plus truck-plus-outline truck-remove truck-remove-outline truck-snowflake truck-trailer trumpet tshirt-crew tshirt-crew-outline tshirt-v tshirt-v-outline tsunami tumble-dryer tumble-dryer-alert tumble-dryer-off tune tune-variant tune-vertical tune-vertical-variant tunnel tunnel-outline turbine turkey turnstile turnstile-outline turtle twitch twitter two-factor-authentication typewriter ubisoft ubuntu ufo ufo-outline ultra-high-definition umbraco umbrella umbrella-beach umbrella-beach-outline umbrella-closed umbrella-closed-outline umbrella-closed-variant umbrella-outline underwear-outline undo undo-variant unfold-less-horizontal unfold-less-vertical unfold-more-horizontal unfold-more-vertical ungroup unicode unicorn unicorn-variant unicycle unity unreal update upload upload-box upload-box-outline upload-circle upload-circle-outline upload-lock upload-lock-outline upload-multiple upload-multiple-outline upload-network upload-network-outline upload-off upload-off-outline upload-outline usb usb-c-port usb-flash-drive usb-flash-drive-outline usb-port vacuum vacuum-outline valve valve-closed valve-open van-passenger van-utility vanish vanish-quarter vanity-light variable variable-box vector-arrange-above vector-arrange-below vector-bezier vector-circle vector-circle-variant vector-combine vector-curve vector-difference vector-difference-ab vector-difference-ba vector-ellipse vector-intersection vector-line vector-link vector-point vector-point-edit vector-point-minus vector-point-plus vector-point-select vector-polygon vector-polygon-variant vector-polyline vector-polyline-edit vector-polyline-minus vector-polyline-plus vector-polyline-remove vector-radius vector-rectangle vector-selection vector-square vector-square-close vector-square-edit vector-square-minus vector-square-open vector-square-plus vector-square-remove vector-triangle vector-union vhs vibrate vibrate-off video video-2d video-3d video-3d-off video-3d-variant video-4k-box video-account video-box video-box-off video-check video-check-outline video-high-definition video-image video-input-antenna video-input-component video-input-hdmi video-input-scart video-input-svideo video-marker video-marker-outline video-minus video-minus-outline video-off video-off-outline video-outline video-plus video-plus-outline video-stabilization video-standard-definition video-switch video-switch-outline video-vintage video-wireless video-wireless-outline view-agenda view-agenda-outline view-array view-array-outline view-carousel view-carousel-outline view-column view-column-outline view-comfy view-comfy-outline view-compact view-compact-outline view-dashboard view-dashboard-edit view-dashboard-edit-outline view-dashboard-outline view-dashboard-variant view-dashboard-variant-outline view-day view-day-outline view-gallery view-gallery-outline view-grid view-grid-compact view-grid-outline view-grid-plus view-grid-plus-outline view-headline view-list view-list-outline view-module view-module-outline view-parallel view-parallel-outline view-quilt view-quilt-outline view-sequential view-sequential-outline view-split-horizontal view-split-vertical view-stream view-stream-outline view-week view-week-outline vimeo violin virtual-reality virus virus-off virus-off-outline virus-outline vlc voicemail volcano volcano-outline volleyball volume-equal volume-high volume-low volume-medium volume-minus volume-mute volume-off volume-plus volume-source volume-variant-off volume-vibrate vote vote-outline vpn vuejs vuetify walk wall wall-fire wall-sconce wall-sconce-flat wall-sconce-flat-outline wall-sconce-flat-variant wall-sconce-flat-variant-outline wall-sconce-outline wall-sconce-round wall-sconce-round-outline wall-sconce-round-variant wall-sconce-round-variant-outline wallet wallet-bifold wallet-bifold-outline wallet-giftcard wallet-membership wallet-outline wallet-plus wallet-plus-outline wallet-travel wallpaper wan wardrobe wardrobe-outline warehouse washing-machine washing-machine-alert washing-machine-off watch watch-export watch-export-variant watch-import watch-import-variant watch-variant watch-vibrate watch-vibrate-off water water-alert water-alert-outline water-boiler water-boiler-alert water-boiler-auto water-boiler-off water-check water-check-outline water-circle water-minus water-minus-outline water-off water-off-outline water-opacity water-outline water-percent water-percent-alert water-plus water-plus-outline water-polo water-pump water-pump-off water-remove water-remove-outline water-sync water-thermometer water-thermometer-outline water-well water-well-outline waterfall watering-can watering-can-outline watermark wave wave-arrow-down wave-arrow-up wave-undercurrent waveform waves waves-arrow-left waves-arrow-right waves-arrow-up waze weather-cloudy weather-cloudy-alert weather-cloudy-arrow-right weather-cloudy-clock weather-dust weather-fog weather-hail weather-hazy weather-hurricane weather-hurricane-outline weather-lightning weather-lightning-rainy weather-moonset weather-moonset-down weather-moonset-up weather-night weather-night-partly-cloudy weather-partly-cloudy weather-partly-lightning weather-partly-rainy weather-partly-snowy weather-partly-snowy-rainy weather-pouring weather-rainy weather-snowy weather-snowy-heavy weather-snowy-rainy weather-sunny weather-sunny-alert weather-sunny-off weather-sunset weather-sunset-down weather-sunset-up weather-tornado weather-windy weather-windy-variant web web-box web-cancel web-check web-clock web-minus web-off web-plus web-refresh web-remove web-sync webcam webcam-off webhook webpack webrtc wechat weight weight-gram weight-kilogram weight-lifter weight-pound whatsapp wheel-barrow wheelchair wheelchair-accessibility whistle whistle-outline white-balance-auto white-balance-incandescent white-balance-iridescent white-balance-sunny widgets widgets-outline wifi wifi-alert wifi-arrow-down wifi-arrow-left wifi-arrow-left-right wifi-arrow-right wifi-arrow-up wifi-arrow-up-down wifi-cancel wifi-check wifi-cog wifi-lock wifi-lock-open wifi-marker wifi-minus wifi-off wifi-plus wifi-refresh wifi-remove wifi-settings wifi-star wifi-strength-1 wifi-strength-1-alert wifi-strength-1-lock wifi-strength-1-lock-open wifi-strength-2 wifi-strength-2-alert wifi-strength-2-lock wifi-strength-2-lock-open wifi-strength-3 wifi-strength-3-alert wifi-strength-3-lock wifi-strength-3-lock-open wifi-strength-4 wifi-strength-4-alert wifi-strength-4-lock wifi-strength-4-lock-open wifi-strength-alert-outline wifi-strength-lock-open-outline wifi-strength-lock-outline wifi-strength-off wifi-strength-off-outline wifi-strength-outline wifi-sync wikipedia wind-power wind-power-outline wind-turbine wind-turbine-alert wind-turbine-check window-close window-closed window-closed-variant window-maximize window-minimize window-open window-open-variant window-restore window-shutter window-shutter-alert window-shutter-auto window-shutter-cog window-shutter-open window-shutter-settings windsock wiper wiper-wash wiper-wash-alert wizard-hat wordpress wrap wrap-disabled wrench wrench-check wrench-check-outline wrench-clock wrench-clock-outline wrench-cog wrench-cog-outline wrench-outline xamarin xml xmpp yahoo yeast yin-yang yoga youtube youtube-gaming youtube-studio youtube-subscription youtube-tv yurt z-wave zend zigbee zip-box zip-box-outline zip-disk zodiac-aquarius zodiac-aries zodiac-cancer zodiac-capricorn zodiac-gemini zodiac-leo zodiac-libra zodiac-pisces zodiac-sagittarius zodiac-scorpio zodiac-taurus zodiac-virgo".split(" ").map(e=>"mdi:"+e),this.icons=lt,this.loadCustom()),this.open=!0,this.filter(""))}filter(e){this.query=e;let t=e.toLowerCase().trim();if(this.filtered=this.icons,t){let s=t.split(/\s+/),n=[],a=[],c=[];for(let h of this.icons){let u=h.toLowerCase();if(!s.every(p=>u.includes(p)))continue;let m=u.slice(u.indexOf(":")+1);m===t||u===t?n.push(h):m.startsWith(t)?a.push(h):c.push(h)}this.filtered=[...n,...a,...c],!n.length&&/^[a-zA-Z0-9_-]{1,40}:[a-zA-Z0-9_.-]{1,120}$/.test(e)&&this.filtered.push(e)}this.active=0,this.first=0,this.list&&(this.list.scrollTop=0),this.requestUpdate()}get list(){return this.shadowRoot?.querySelector("#icons")}onScroll(){this.first=Math.max(0,Math.floor(this.list.scrollTop/I)-3),this.requestUpdate()}key(e){if(!e.isComposing){if(e.key==="Escape"&&this.open)e.preventDefault(),e.stopPropagation(),this.open=!1,this.requestUpdate();else if(e.key==="Enter"&&this.open)e.preventDefault(),this.filtered[this.active]&&this.select(this.filtered[this.active]);else if(["ArrowDown","ArrowUp","PageUp","PageDown"].includes(e.key)){if(e.preventDefault(),!this.open){this.begin();return}let t=(e.key.endsWith("Down")?1:-1)*(e.key.startsWith("Page")?5:1);this.active=Math.max(0,Math.min(this.filtered.length-1,this.active+t));let s=this.list,n=this.active*I;n<s.scrollTop?s.scrollTop=n:n+I>s.scrollTop+s.clientHeight&&(s.scrollTop=n+I-s.clientHeight),this.onScroll()}}}render(){return this.native?o`<ha-icon-picker
        label="Icon"
        .hass=${this.hass}
        .value=${this.value}
        placeholder=${ue}
        @value-changed=${this.nativeChange}
      ></ha-icon-picker>`:this.selector?o`<ha-selector
        label="Icon"
        .hass=${this.hass}
        .value=${this.value}
        .selector=${{icon:{placeholder:ue}}}
        @value-changed=${this.nativeChange}
      ></ha-selector>`:o` <label for="search">Icon</label>
      <div class="field">
        <ha-icon .icon=${this.value||ue}></ha-icon>
        <input
          role="combobox"
          id="search"
          autocomplete="off"
          aria-autocomplete="list"
          aria-expanded=${String(this.open)}
          aria-controls="icons"
          aria-activedescendant=${this.open&&this.filtered.length&&this.active>=this.first&&this.active<this.first+15?"item-"+this.active:d}
          placeholder=${this.open?"Search icons":ue}
          .value=${this.open?this.query:this.value}
          @focus=${this.begin}
          @click=${this.begin}
          @keydown=${this.key}
          @input=${e=>{this.begin(),this.filter(e.target.value)}}
          @blur=${()=>{this.open=!1,this.requestUpdate()}}
        />
        ${this.value?o`<button aria-label="Clear icon" @click=${()=>this.select("")}><ha-icon icon="mdi:close"></ha-icon></button>`:d}
        <button
          aria-label="Browse icons"
          @mousedown=${e=>e.preventDefault()}
          @click=${()=>{this.open?(this.open=!1,this.requestUpdate()):(this.shadowRoot?.querySelector("input")?.focus(),this.begin())}}
        >
          <ha-icon icon="mdi:chevron-down"></ha-icon>
        </button>
      </div>
      ${this.open?o`<div class="menu">
              <small role="status"
                >${this.filtered.length?this.filtered.length+" icons":"No matching icons"}</small
              >
              <div
                id="icons"
                role="listbox"
                aria-label="Icons"
                @mousedown=${e=>e.preventDefault()}
                @scroll=${this.onScroll}
              >
                <div style=${"height:"+this.filtered.length*I+"px"}>
                  ${this.filtered.slice(this.first,this.first+15).map((e,t)=>{let s=this.first+t;return o`<div
                        id=${"item-"+s}
                        role="option"
                        aria-selected=${String(this.active===s)}
                        aria-posinset=${s+1}
                        aria-setsize=${this.filtered.length}
                        style=${"top:"+s*I+"px"}
                        @click=${()=>this.select(e)}
                        title=${e}
                      >
                        <ha-icon .icon=${e}></ha-icon><span>${e}</span>
                      </div>`})}
                </div>
              </div>
            </div>`:d}`}static{this.styles=J`
    :host {
      display: block;
      min-width: 0;
      position: relative;
      margin: 10px 0;
    }
    ha-icon-picker,
    ha-selector {
      display: block;
      width: 100%;
      min-width: 0;
    }
    label {
      display: block;
      color: var(--muted);
      font-size: 14px;
      margin-bottom: 4px;
    }
    .field,
    [role="option"] {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 8px;
    }
    .field {
      border: 1px solid var(--edge);
      border-radius: 10px;
      height: 43px;
      padding-right: 2px;
    }
    .field:focus-within {
      outline: 2px solid var(--accent);
    }
    input,
    button {
      font: inherit;
      color: inherit;
      border: none;
      background: none;
      min-width: 0;
    }
    input {
      flex: 1;
      outline: none;
      width: 0;
      height: 100%;
    }
    button {
      padding: 0;
      min-width: 32px;
      height: 100%;
      color: var(--accent);
      cursor: pointer;
    }
    ha-icon {
      --mdc-icon-size: 20px;
      flex-shrink: 0;
    }
    .menu {
      position: absolute;
      top: calc(100% + 4px);
      right: 0;
      z-index: 3;
      width: max(100%, min(326px, 82vw));
      border: 1px solid var(--line);
      border-radius: 12px;
      background: var(--paper);
      box-shadow: 0 6px 22px #0003;
      overflow: hidden;
    }
    small {
      display: block;
      color: var(--muted);
      padding: 6px 10px;
    }
    #icons {
      max-height: min(264px, 38dvh);
      overflow: auto;
      overscroll-behavior: contain;
    }
    #icons > div {
      position: relative;
    }
    [role="option"] {
      position: absolute;
      left: 0;
      right: 0;
      height: 44px;
      cursor: pointer;
    }
    [role="option"]:hover,
    [aria-selected="true"] {
      background: var(--wash);
      color: var(--accent);
    }
    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `}};customElements.get("advanced-scenes-icon-picker")||customElements.define("advanced-scenes-icon-picker",Pe);var ge=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),r=>r.toString(16).padStart(2,"0")).join(""),z=["rgb_color","color_temp_kelvin","hs_color","xy_color","rgbw_color","rgbww_color","color_name","white"];function Te(r){return r.rgb_color?"rgb("+r.rgb_color.join(",")+")":r.hs_color?"hsl("+r.hs_color[0]+" "+r.hs_color[1]+"% 60%)":r.color_temp_kelvin?r.color_temp_kelvin>4500?"#bcdfff":"#ffc879":r.power==="off"?"var(--secondary-text-color)":"var(--accent)"}var X={rgb_color:"RGB",color_temp_kelvin:"Temperature",hs_color:"Hue & saturation",xy_color:"XY",rgbw_color:"RGBW",rgbww_color:"RGBWW",color_name:"Named color",white:"White channel"},ht=[["sequence","Command sequence",["brightness_first","color_first","combined","single"],"Combined sends attributes together after power. Single includes power in the first call. Forced changes add separate commands in both modes."],["power_delay_ms","After power (ms)",1e4],["step_delay_ms","Between attributes (ms)",1e4],["repeats","Extra attribute passes",3,"Repeat the resolved values, including after a relative adjustment."],["force_power","Always send power",["false","true"],"Also send power when the reported state already matches."],["trust_attributes","Trust reported values",["false","true"],"Skip matching attributes only for reliable devices."],["brightness_mode","Brightness",["apply","ignore"]],["color_mode","Color",["apply","ignore","rgb"]],["force_brightness_change","Force brightness change",["false","true"],"Send a nearby nonzero level first, even when the reported brightness matches."],["brightness_offset","Brightness offset (levels)",127,"Default 5 on the 1–255 scale. Steps down first when possible.",1],["brightness_delay_ms","Brightness adjustment delay (ms)",1e4,"Wait after the intermediate brightness. Start with 200 ms."],["force_color_change","Force color change",["false","true"],"For lights that stay white when switching to color. Send a nearby hue first, even when the reported color matches."],["color_offset_degrees","Hue offset (degrees)",180,"Default 10°. Subtract from the target hue and wrap around the color wheel.",1,.001],["color_delay_ms","Color adjustment delay (ms)",1e4,"Wait after the intermediate hue. Start with 200 ms."],["force_color_temp_change","Force color temperature change",["false","true"],"For lights that stay in color mode when switching to white. Set Color to Apply. Sends a nearby white first, even if the reported temperature matches."],["color_temp_offset_mireds","Temperature offset (mireds)",100,"Default 3. The intermediate white stays within the light’s range.",1],["color_temp_delay_ms","Temperature adjustment delay (ms)",1e4,"Wait between the two temperatures. Start with 200 ms."],["transition","Transition (seconds)",6553,void 0,0,.1],["transition_mode","Apply transition",["last","each","disabled"]]],k=r=>String(r)==="false"?"No":String(r)==="true"?"Yes":String(r).replaceAll("_"," ").replace(/^./,i=>i.toUpperCase()),y=r=>r.currentTarget.value,ee=r=>r.results.filter(i=>["unavailable","error"].includes(i.status)).length;var q=r=>o`<ha-icon aria-hidden="true" .icon=${"mdi:"+r}></ha-icon>`,B=(r,i,e=k)=>r.map(t=>o`<option .value=${t} ?selected=${t===String(i)}>
        ${e(t)}
      </option>`),ct=()=>({id:ge(),name:"",targets:[]}),kt=["manufacturer","model","integration","device_id","entity_id"],Re=class extends S{constructor(){super(...arguments);this.page="Scenes";this.selected=new Set;this.picked=new Set;this.query="";this.filter="";this.runs=[];this.onNavigation=()=>{this.previewPath&&location.pathname!==this.previewPath&&this.onExit()};this.leaving=!1;this.onExit=()=>{this.leaving=!0,this.report?.preview_id&&this.close()};this.busy=!1;this.error="";this.info="";this.confirmText="";this.dirty=!1;this.loaded=!1;this.unload=e=>{this.dirty&&(e.preventDefault(),e.returnValue=!0)}}static{this.styles=ot}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this.unload),window.addEventListener("pagehide",this.onExit),window.addEventListener("location-changed",this.onNavigation),window.addEventListener("popstate",this.onNavigation),this.leaving=!1}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("beforeunload",this.unload),window.removeEventListener("pagehide",this.onExit),window.removeEventListener("location-changed",this.onNavigation),window.removeEventListener("popstate",this.onNavigation),this.onExit()}set hass(e){let t=this.ha;this.ha=e,this.loaded?(!t||t.language!==e.language||this.scene?.targets.some(s=>t.states[s.entity_id]!==e.states[s.entity_id]))&&this.requestUpdate():(this.loaded=!0,this.load())}get hass(){return this.ha}get lib(){return this.data.library}ws(e,t={}){return this.ha.callWS({type:"advanced_scenes/editor",op:e,...t})}async task(e){if(!this.busy){this.info=this.error="",this.busy=!0,this.requestUpdate();try{await e()}catch(t){this.error=t.message||String(t)}finally{this.busy=!1,this.requestUpdate()}}}load(){return this.task(async()=>{this.data=await this.ws("load"),this.reset(),this.page==="Activity"&&(this.runs=await this.ws("activity"))})}reset(){this.dirty=!1,this.scene=void 0,this.profile=void 0,this.defaults=void 0,this.modal=void 0,this.filter=this.query="",this.selected.clear(),this.info=this.error="",this.requestUpdate()}change(){this.dirty=!0,this.info="",this.requestUpdate()}show(e){this.modal=e,this.error="",this.requestUpdate(),this.updateComplete.then(()=>{let t=this.shadowRoot?.querySelector("dialog");t&&!t.open&&t.showModal()})}close(){this.modal=void 0,this.error="",this.report?.preview_id&&this.task(()=>this.restore()),this.requestUpdate()}async restore(){let e=this.report.preview_id;this.report=void 0,this.previewPath=void 0,window.clearTimeout(this.previewTimer),this.info="Restoring previous states…",this.requestUpdate();let t=await this.ws("restore",{preview_id:e});if(t.error)throw Error(t.error);let s=ee(t),n=t.results.filter(c=>c.status==="skipped").length,a=t.results.length-s-n;this.info=t.results.length?`Preview ended. Restore commands sent to ${a} ${a===1?"device":"devices"}.${n?" Skipped "+n+" with newer changes.":""}`:"Preview ended. No devices needed restoration.",s&&(this.error=`Preview ended. Could not restore ${s} ${s===1?"device":"devices"}. Check Activity for details.`)}confirm(e,t){this.confirmText=e,this.confirmAction=t,this.show("confirm")}leave(e){this.dirty?this.confirm("Discard your unsaved changes?",e):e()}go(e){this.leave(()=>{this.reset(),this.page=e,e==="Activity"&&this.load(),e==="Defaults"&&(this.defaults=structuredClone(this.lib.settings)),this.scrollTop=0})}edit(e,t=!1){this.reset(),this.page="Scenes",this.scene=structuredClone(e),t&&(this.scene.id=ge(),this.scene.name+=" copy",this.dirty=!0),this.scene.targets.length&&this.selected.add(this.scene.targets[0].entity_id),this.scrollTop=0}editProfile(e){this.reset(),this.profile=e?structuredClone(e):{id:ge(),name:"",match:{},settings:{}},this.scrollTop=0}save(e){return this.task(async()=>{this.data=await this.ws("save",{library:e}),this.reset(),this.page==="Defaults"&&(this.defaults=structuredClone(this.lib.settings)),this.info="Changes saved",this.scrollTop=0})}commit(){let e=structuredClone(this.lib),t=(s,n)=>{let a=s.findIndex(c=>c.id===n.id);a===-1?s.push(n):s[a]=n};this.scene&&t(e.scenes,this.scene),this.profile&&t(e.profiles,this.profile),this.defaults&&(e.settings=this.defaults),this.save(e)}removeItem(e){this.confirm("Delete “"+e.name+"”? This cannot be undone.",()=>{let t=structuredClone(this.lib);"targets"in e?t.scenes=t.scenes.filter(s=>s.id!==e.id):t.profiles=t.profiles.filter(s=>s.id!==e.id),this.save(t)})}download(e){let t=e?{...this.lib,scenes:[e]}:this.lib,s=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),n=document.createElement("a");n.href=s,n.download=(e?.name||"advanced-scenes")+".json",n.click(),setTimeout(()=>URL.revokeObjectURL(s),2e3)}file(e){let t=e.target.files?.[0];t&&this.task(async()=>{if(t.size>8e6)throw Error("Choose a file under 8 MB.");this.pending=await this.ws("import",{library:JSON.parse(await t.text())}),this.show("merge")})}native(e){this.task(async()=>{let{warnings:t,...s}=await this.ws("native",{entity_id:e});this.edit(s),this.dirty=!0,this.info=["Imported a draft. Check values before saving.",...t].join(" ")})}capture(e){this.task(async()=>{let t=await this.ws("capture",{targets:e.map(s=>s.entity_id)});for(let s of t.targets){let n=this.scene.targets.findIndex(h=>h.entity_id===s.entity_id),{settings:a,profile:c}=this.scene.targets[n];this.scene.targets[n]={...s,...a&&{settings:a},...c&&{profile:c}}}this.change(),this.info=["Captured "+t.targets.length+" states.",...t.warnings].join(" ")})}run(e,t){this.task(async()=>{if(this.leaving=!1,this.previewPath=t?void 0:location.pathname,this.report=await this.ws("run",{scene:e,dry_run:t}),this.report.preview_id){if(this.leaving||!this.isConnected)return this.restore();this.previewTimer=window.setTimeout(()=>this.close(),((this.report.timeout??300)-1)*1e3)}this.show("report")})}activate(e){this.task(async()=>{let t=this.data.entities[e.id];if(!t||!this.ha.states[t]||this.ha.states[t].state==="unavailable")throw Error("Scene unavailable. Check the entity registry and refresh.");await this.ha.callService("scene","turn_on",{entity_id:t}),this.info=e.name+" activated"})}btn(e,t,s="",n="",a=!1){return o`<button
      class=${n}
      @click=${t}
      ?disabled=${a||this.busy}
    >
      ${s?q(s):d}${e}
    </button>`}tool(e,t,s){return o`<button
      class="tool"
      title=${e}
      aria-label=${e}
      @click=${s}
      ?disabled=${this.busy}
    >
      ${q(t)}
    </button>`}name(e){return this.ha.states[e]?.attributes.friendly_name||e}state(e){return this.ha.states[e]?.state||"missing"}message(){return this.error||this.info?o`<div role="alert" class="message ${this.error?"error":""}">
          <span>${this.error||this.info}</span>${this.tool("Dismiss","close",()=>{this.info=this.error="",this.requestUpdate()})}
        </div>`:d}render(){return o`<header>
        <div class="bar">
          <ha-menu-button .hass=${this.ha}></ha-menu-button
          ><strong>Advanced Scenes</strong
          ><span class="grow"></span
          >${this.busy?o`<progress aria-label="Working"></progress>`:this.tool("Refresh","refresh",()=>this.leave(()=>this.load()))}
        </div>
        <nav>
          ${["Scenes","Profiles","Defaults","Activity"].map((e,t)=>o`<button aria-current=${e===this.page?"page":"false"} ?disabled=${this.busy||!this.data} @click=${()=>this.go(e)}>${q(["palette-outline","tune-variant","cog-outline","pulse"][t])}${e}</button>`)}
        </nav>
      </header>
      <main aria-busy=${this.busy} ?inert=${this.busy}>
        ${this.modal?d:this.message()}
        ${this.data?this.scene?this.editor(this.scene):this.profile?this.profileEditor(this.profile):this.page==="Scenes"?this.scenes():this.page==="Profiles"?this.profiles():this.page==="Defaults"?this.global():this.activity():d}
      </main>
      ${this.modal?this.dialog():d}`}heading(e,t,s=d){return o`<div class="heading">
      <div class="grow">
        <h1>${e}</h1>
        <p>${t}</p>
      </div>
      <div class="actions">${s}</div>
    </div>`}scenes(){let e=this.lib.scenes.filter(t=>[t.name,...t.targets.map(s=>s.entity_id)].join(" ").toLowerCase().includes(this.filter.toLowerCase()));return o`${this.heading("Scenes","Manage independent scenes and activate them anywhere in Home Assistant.",o`${this.btn("Import",()=>this.show("import"),"tray-arrow-down")}${this.btn("New scene",()=>this.edit(ct()),"plus","primary")}`)}
    ${this.lib.scenes.length?o`<div class="line">
              <input
                class="search"
                type="search"
                placeholder="Find a scene or entity"
                aria-label="Search scenes"
                .value=${this.filter}
                @input=${t=>{this.filter=y(t),this.requestUpdate()}}
              /><span class="grow"></span
              >${this.btn("Export all",()=>this.download(),"tray-arrow-up")}
            </div>
            <div class="grid">
              ${ke(e,t=>t.id,t=>o`<section class="card">
                    <div class="stripe">
                      ${t.targets.slice(0,12).map(s=>o`<i style=${Ce({background:Te(s)})}></i>`)}
                    </div>
                    <div class="line">
                      <span class="tile"
                        ><ha-icon
                          .icon=${t.icon||"mdi:palette-outline"}
                        ></ha-icon
                      ></span>
                      <div class="grow">
                        <h2>${t.name}</h2>
                        <small
                          >${this.data.entities[t.id]} · ${t.targets.length}
                          targets</small
                        >
                      </div>
                      ${this.tool("Edit "+t.name,"pencil-outline",()=>this.edit(t))}
                    </div>
                    <p>
                      ${t.targets.slice(0,3).map(s=>this.name(s.entity_id)).join(" · ")}${t.targets.length>3?" +"+(t.targets.length-3):""}
                    </p>
                    <div class="line bottom">
                      ${this.btn("Activate",()=>this.activate(t),"play","soft")}<span
                        class="grow"
                      ></span
                      >${this.tool("Dry run","file-search-outline",()=>this.run(t,!0))}${this.tool("Duplicate","content-copy",()=>this.edit(t,!0))}${this.tool("Export","tray-arrow-up",()=>this.download(t))}${this.tool("Delete","delete-outline",()=>this.removeItem(t))}
                    </div>
                  </section>`)}
            </div>
            ${e.length?"":o`<p>No matching scenes.</p>`}`:o`<section class="empty">
            <div class="art">${q("palette-outline")}</div>
            <h2>Create your first scene</h2>
            <p>
              Start with a few devices, capture their current settings, or bring
              in an existing scene.
            </p>
            <div class="actions">
              ${this.btn("Start from scratch",()=>this.edit(ct()),"plus","primary")}${this.btn("Import scenes",()=>this.show("import"),"tray-arrow-down")}
            </div>
          </section>`}`}settings(e,t=!1){let s=e.settings??{},n=(a,c,h=!1)=>{e.settings??={},c===""?delete e.settings[a]:e.settings[a]=h?Number(c):c==="false"?!1:c==="true"?!0:c,this.change()};return o`<div class="settings">
      ${ht.map(([a,c,h,u,m=0,p=1])=>{let f=s[a]??"",g=t?this.data.defaults[a]:this.lib.settings[a]??this.data.defaults[a];return o`<label
          ><span>${c}${u?o`<small>${u}</small>`:d}</span>
          ${typeof h=="number"?o`<input
                  type="number"
                  min=${m}
                  max=${h}
                  step=${p}
                  .value=${String(f)}
                  placeholder=${t?String(g):"Inherit"}
                  @change=${v=>n(a,y(v),!0)}
                />`:o`<select @change=${v=>n(a,y(v))}>
                  ${B(["",...h],f,v=>v?k(v):t?"Default · "+k(g):"Inherit")}
                </select>`}</label
        >`})}
    </div>`}assignment(e){return o`<label
      >Profile<select
        @change=${t=>{y(t)?e.profile=y(t):delete e.profile,this.change()}}
      >
        ${B(["",...this.lib.profiles.map(t=>t.id)],e.profile||"",t=>this.lib.profiles.find(s=>s.id===t)?.name||"Automatic")}
      </select></label
    >`}profiles(){return o`${this.heading("Compatibility profiles","Match lights automatically or assign a profile in the scene editor.",o`${this.btn("Export all",()=>this.download(),"tray-arrow-up")}${this.btn("New profile",()=>this.editProfile(),"plus","primary")}`)}
    ${this.lib.profiles.length?o`<div class="grid">
            ${this.lib.profiles.map(e=>o`<section class="card">
                  <h2>${e.name}</h2>
                  <p>
                    ${Object.entries(e.match).map(([t,s])=>k(t)+" · "+s).join(", ")||"Manual assignment"}
                  </p>
                  <small>Profile ID</small><code>${e.id}</code>
                  <div class="bottom line">
                    ${this.btn("Edit",()=>this.editProfile(e),"pencil-outline","soft")}<span
                      class="grow"
                    ></span
                    >${this.tool("Delete","delete-outline",()=>this.removeItem(e))}
                  </div>
                </section>`)}
          </div>`:o`<section class="empty">
            <div class="art">${q("tune-variant")}</div>
            <h2>Fine-tune a set of lights</h2>
            <p>
              Start with one manufacturer, model, integration, device or light.
              Leave all filters empty for manual assignment.
            </p>
          </section>`}`}profileEditor(e){return o`${this.heading("Edit profile","Every filled filter must match. Leave all filters blank for manual assignment.")}
      <section>
        <label
          >Profile name<input
            .value=${e.name}
            @input=${t=>{e.name=y(t),this.change()}}
        /></label>
        <h2>Automatic matching</h2>
        <div class="grid">
          ${kt.map(t=>{let s=[...new Set(Object.values(this.data.metadata).map(n=>n[t]).filter(Boolean))];return o`<label
              >${k(t)}<input
                list=${t}
                placeholder="Any"
                .value=${e.match[t]||""}
                @input=${n=>{y(n)?e.match[t]=y(n):delete e.match[t],this.change()}}
              /><datalist id=${t}>
                ${s.map(n=>o`<option .value=${n}></option>`)}
              </datalist></label
            >`})}
        </div>
        <p>
          ${Object.keys(e.match).length?Object.values(this.data.metadata).filter(t=>Object.entries(e.match).every(([s,n])=>t[s]?.toLowerCase()===n.trim().toLowerCase())).length+" matching lights":"Manual assignment only"}
        </p>
      </section>
      <section>
        <h2>Command settings</h2>
        ${this.settings(e)}
      </section>
      ${this.footer("Save profile",!e.name.trim())}`}global(){return this.defaults??=structuredClone(this.lib.settings),o`${this.heading("Execution defaults","Leave values blank to use built-in defaults. Profiles and scene settings can override each field.")}
      <section>${this.settings({settings:this.defaults},!0)}</section>
      ${this.footer("Save defaults",!1,o`${this.btn("Reset",()=>{this.defaults={},this.change()},"restore")}`)}`}footer(e,t,s=d){return o`<footer>
      ${s}<span class="grow"></span
      >${this.btn("Cancel",()=>this.go(this.page))}${this.btn(e,()=>this.commit(),"check","primary",t)}
    </footer>`}editor(e){let t=e.targets.filter(a=>this.selected.has(a.entity_id)),s=!!e.name.trim()&&!!e.targets.length,n=this.lib.scenes.some(a=>a.id===e.id);return o`${this.heading(n?"Edit scene":"New scene",this.data.entities[e.id]||"New targets start with power on. Other attributes are left untouched.",o`${this.btn("Export draft",()=>this.download(e),"tray-arrow-up","",!s)}`)}
      <section class="identity">
        <label
          >Scene name<input
            placeholder="Evening reading"
            maxlength="120"
            .value=${e.name}
            @input=${a=>{e.name=y(a),this.change()}}
        /></label>
        <advanced-scenes-icon-picker
          .hass=${this.ha}
          .value=${e.icon||""}
          @value-changed=${a=>{a.detail.value?e.icon=a.detail.value:delete e.icon,this.change()}}
        ></advanced-scenes-icon-picker>
        ${this.assignment(e)}
        <details>
          <summary>Scene execution settings</summary>
          ${this.settings(e)}
        </details>
      </section>
      <div class="editor">
        <section>
          <div class="line">
            <h2 class="grow">Targets · ${e.targets.length}</h2>
            ${this.btn("Add entities",()=>{this.picked.clear(),this.replacing=void 0,this.query="",this.show("add")},"plus","soft")}
          </div>
          ${e.targets.length?o`<div class="line">
                    <label class="check grow"
                      ><input
                        type="checkbox"
                        .checked=${e.targets.length===t.length}
                        .indeterminate=${!!t.length&&t.length<e.targets.length}
                        @change=${()=>{this.selected=t.length===e.targets.length?new Set:new Set(e.targets.map(a=>a.entity_id)),this.requestUpdate()}}
                      />Select all</label
                    >${this.btn("Capture all",()=>this.capture(e.targets),"camera-outline")}
                  </div>
                  <div class="scroll">
                    ${ke(e.targets,a=>a.entity_id,a=>{let c=a.entity_id,h=this.state(c),u=z.find(m=>a[m]!=null);return o`<div
                          class="target ${this.selected.has(c)?"active":""}"
                        >
                          <input
                            type="checkbox"
                            .checked=${this.selected.has(c)}
                            aria-label=${"Select "+c}
                            @change=${()=>{this.selected.delete(c)||this.selected.add(c),this.requestUpdate()}}
                          />
                          <button
                            class="grow entity"
                            @click=${()=>{this.selected=new Set([c]),this.requestUpdate()}}
                          >
                            <span
                              >${this.name(c)}<small
                                >${c} · ${h}</small
                              ></span
                            >
                            <small
                              >${k(a.power)}${a.power!=="off"?[a.brightness!=null?Math.round(a.brightness*100/255)+"%":a.brightness_pct!=null?a.brightness_pct+"%":"",u?X[u]:""].filter(Boolean).map(m=>" · "+m):d}</small
                            ></button
                          ><i
                            class="dot"
                            style=${Ce({background:Te(a)})}
                          ></i>
                        </div>`})}
                  </div>`:o`<p>
                  Choose lights, groups and other on/off entities. Individual
                  targets take precedence over groups.
                </p>`}
        </section>
        <section>
          ${t.length?this.controls(t):o`<h2>Device controls</h2>
                  <p>
                    Select one target to edit its settings. Check multiple
                    targets to change them together.
                  </p>`}
        </section>
      </div>
      ${this.footer("Save scene",!s,o`${this.btn("Dry run",()=>this.run(e,!0),"file-search-outline","",!s)}${this.btn("Live preview",()=>this.confirm("Apply this draft to real devices? Closing the preview will restore their previous reported states. The preview ends automatically after five minutes.",()=>this.run(e,!1)),"play","soft",!s)}`)}`}controls(e){let t=this.scene,s=e[0],n=e.filter(l=>l.entity_id.startsWith("light.")),a=(l,b=n)=>b.every(R=>JSON.stringify(R[l])===JSON.stringify(b[0][l]))?b[0]?.[l]:null,c=a("power",e),h=n.map(l=>this.ha.states[l.entity_id]?.attributes||{}),u=h.map(l=>l.supported_color_modes||[]),m=(...l)=>u.every(b=>!b.length||b.includes("unknown")||b.some(R=>l.includes(R))),p=u.every(l=>!l.includes("onoff")),f=m("rgb","hs","xy","rgbw","rgbww"),g=Math.max(1e3,...h.map(l=>l.min_color_temp_kelvin||1e3)),v=Math.min(4e4,...h.map(l=>l.max_color_temp_kelvin||4e4)),x=z.filter(l=>n.some(b=>b[l]!=null)||(l==="color_temp_kelvin"?m("color_temp","rgbww")&&g<=v:["rgbw_color","rgbww_color","white"].includes(l)?m(l.split("_")[0]):f)),C=n.map(l=>z.find(b=>l[b]!=null)||""),$=C.every(l=>l===C[0])?C[0]:"mixed",T=a($),w=(l,b=[],R=n)=>{for(let V of R){for(let dt of b)delete V[dt];Object.assign(V,l)}this.change()},Ue=l=>{let b={rgb_color:[255,175,90],color_temp_kelvin:Math.min(v,Math.max(g,3e3)),hs_color:[32,85],xy_color:[.4,.4],rgbw_color:[255,120,0,0],rgbww_color:[255,120,0,0,0],color_name:"coral",white:200};w(l?{[l]:b[l]}:{},l==="white"?[...z,"brightness","brightness_pct"]:z)},me=a("brightness"),Le=a("brightness_pct"),W=me!=null||Le!=null,fe=me!=null?Math.round(me*100/255):Le??75,Me=l=>w({brightness_pct:Number(y(l))},["brightness"]),pt=(h[0]?.effect_list||[]).filter(l=>h.every(b=>b.effect_list?.includes(l))),Ne=[...new Set([...pt,...n.map(l=>l.effect).filter(Boolean)])];return o`<div class="line">
        <h2 class="grow">
          ${e.length===1?this.name(s.entity_id):e.length+" selected"}
        </h2>
        ${e.length===1?this.tool("Replace target","swap-horizontal",()=>{this.picked.clear(),this.replacing=s,this.query="",this.show("add")}):d}
        ${this.tool("Capture selected states","camera-outline",()=>this.capture(e))}${this.tool("Remove selected targets","delete-outline",()=>{t.targets=t.targets.filter(l=>!e.includes(l)),this.selected.clear(),this.change()})}
      </div>
      ${e.length>1?o`<p>Changes apply to the selection. Light controls apply only to lights.</p>`:o`<small>${s.entity_id} · ${this.state(s.entity_id)}</small>`}
      <label
        >Power<select
          @change=${l=>w({power:y(l)},[],e)}
        >
          ${c===null?o`<option disabled selected>Mixed</option>`:d}${B(["on","off","keep"],c,l=>l==="keep"?"Leave unchanged":k(l))}
        </select></label
      >
      ${c==="keep"?o`<small>Attributes apply only if the device is already on.</small>`:d}
      ${n.length&&c!=="off"?o`
              ${p&&!C.includes("white")?o`<div class="control">
                      <label class="check"
                        ><input
                          type="checkbox"
                          .checked=${W}
                          .indeterminate=${!W&&n.some(l=>l.brightness!=null||l.brightness_pct!=null)}
                          @change=${()=>w(W?{}:{brightness_pct:75},["brightness","brightness_pct"])}
                        />Brightness ${W?"· "+fe+"%":""}</label
                      >
                      ${W?o`<div class="line"><input type="range" aria-label="Brightness percentage" min="0" max="100" .value=${String(fe)} @input=${Me} /><input type="number" min="0" max="100" aria-label="Brightness value" .value=${String(fe)} @change=${Me} /></div>`:null}
                    </div>`:d}
              ${x.length?o`<label
                      >Color<select
                        @change=${l=>Ue(y(l))}
                      >
                        ${$==="mixed"?o`<option disabled selected>Mixed</option>`:d}${B(["",...x],$,l=>X[l]||"Leave unchanged")}
                      </select></label
                    >`:d}
              ${$&&$!=="mixed"?T==null?this.btn("Set common "+X[$],()=>Ue($),"palette-outline"):$==="white"||$==="color_temp_kelvin"?o`<div class="line">
                          <input
                            class=${$==="white"?"":"kelvin"}
                            type="range"
                            aria-label=${X[$]}
                            min=${$==="white"?1:g}
                            max=${$==="white"?255:v}
                            .value=${String(T)}
                            @input=${l=>w({[$]:Number(y(l))})}
                          /><input
                            aria-label=${$==="white"?"White level":"Kelvin"}
                            type="number"
                            .value=${String(T)}
                            @change=${l=>w({[$]:Number(y(l))})}
                          />
                        </div>`:$==="color_name"?o`<input
                            aria-label="Color name"
                            .value=${T}
                            @input=${l=>w({[$]:y(l)})}
                          />`:o`<div class="channels">
                            ${$==="rgb_color"?o`<input
                                    type="color"
                                    aria-label="Pick color"
                                    .value=${"#"+T.map(l=>l.toString(16).padStart(2,"0")).join("")}
                                    @input=${l=>w({[$]:y(l).slice(1).match(/../g).map(b=>parseInt(b,16))})}
                                  />`:d}
                            ${T.map((l,b)=>o`<label
                                  >${($==="rgbww_color"?["R","G","B","CW","WW"]:$.split("_")[0].toUpperCase())[b]}<input
                                    type="number"
                                    min="0"
                                    max=${$==="xy_color"?1:$==="hs_color"?[360,100][b]:255}
                                    step=${$==="xy_color"?.001:1}
                                    .value=${String(l)}
                                    @change=${R=>{let V=[...T];V[b]=Number(y(R)),w({[$]:V})}}
                                /></label>`)}
                          </div>`:d}
              ${Ne.length?o`<label
                      >Effect<select
                        @change=${l=>w(y(l)?{effect:y(l)}:{},["effect"])}
                      >
                        ${B(["",...Ne],a("effect")||"",l=>l||"Leave unchanged")}
                      </select></label
                    >`:null}
            `:d}
      ${n.length?o`<details>
              <summary>Light execution settings</summary>
              ${e.length===1?o`${this.assignment(s)}${this.settings(s)}`:o`<label
                      >Assign a shared profile<select
                        @change=${l=>w(y(l)?{profile:y(l)}:{},["profile"])}
                      >
                        ${a("profile")===null?o`<option selected disabled>Mixed</option>`:d}${B(["",...this.lib.profiles.map(l=>l.id)],a("profile")||"",l=>this.lib.profiles.find(b=>b.id===l)?.name||"Automatic")}
                      </select></label
                    >`}
            </details>`:d}`}add(){let e=[...this.picked].map(t=>({entity_id:t,power:"on"}));this.replacing?this.replacing.entity_id=e[0].entity_id:this.scene.targets.push(...e),this.selected=new Set(this.picked),this.close(),this.change()}dialog(){let e={add:this.replacing?"Replace target":"Add entities",import:"Import scenes",merge:"Review import",confirm:"Confirm",report:this.report?.dry_run?"Dry run":"Live preview"}[this.modal];return o`<dialog
      aria-label=${e}
      @cancel=${t=>{t.preventDefault(),this.close()}}
    >
      <div class="line">
        <h2 class="grow">${e}</h2>
        ${this.tool("Close","close",()=>this.close())}
      </div>
      ${this.message()}
      ${this.modal==="confirm"?o`<p>${this.confirmText}</p>
              <div class="actions">
                ${this.btn("Cancel",()=>this.close())}${this.btn("Continue",()=>{this.close(),this.confirmAction?.()},"","primary")}
              </div>`:this.modal==="report"?o`${this.report?.preview_id?o`<div class="actions">
                      ${this.btn("End preview and restore",()=>this.close(),"restore","primary")}
                      <small
                        >Close or press Escape to restore previous states.
                        Preview ends automatically after five minutes.</small
                      >
                    </div>`:d}${this.runDetails(this.report)}`:this.modal==="merge"?this.merge():this.modal==="import"?o`<label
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
                      ${Object.entries(this.data.native).map(([t,s])=>o`<button
                            class="entity"
                            @click=${()=>this.native(t)}
                          >
                            <span>${s}<small>${t}</small></span
                            >${q("chevron-right")}
                          </button>`)}${Object.keys(this.data.native).length?"":"No loaded native scenes found."}
                    </div>`:this.picker()}
    </dialog>`}merge(){let e=this.pending.scenes.slice(this.lib.scenes.length),t=this.pending.profiles.slice(this.lib.profiles.length);return o`<p>
        Add ${e.length} scenes and ${t.length} profiles. Existing
        scenes and global defaults are preserved. Imported matching profiles can
        affect existing lights.
      </p>
      <div class="scroll">
        ${e.map(s=>o`<h3>${s.name}</h3>
              <p>
                ${s.targets.map(n=>n.entity_id+" · "+n.power+(this.ha.states[n.entity_id]?"":" (missing)")).join(", ")}
              </p>`)}
        ${t.map(s=>o`<h3>${s.name}</h3>
              <code>${JSON.stringify(s.match)}</code
              ><code>${JSON.stringify(s.settings)}</code>`)}
      </div>
      ${this.btn("Import copies",()=>this.save(this.pending),"tray-arrow-down","primary")}`}picker(){let e=new Set(this.scene.targets.map(s=>s.entity_id)),t=Object.keys(this.ha.states).filter(s=>this.data.domains.includes(s.split(".")[0])&&(!this.replacing||this.replacing.entity_id.split(".")[0]===s.split(".")[0])&&!e.has(s)&&(s+" "+this.name(s)).toLowerCase().includes(this.query.toLowerCase())).sort();return o`${this.replacing?o`<p>Choose another ${this.replacing.entity_id.split(".")[0]} for ${this.replacing.entity_id}. Its scene settings will carry over. Check support with a dry run.</p>`:d}<input
        autofocus
        aria-label="Search entities"
        type="search"
        placeholder="Search by name or entity ID"
        .value=${this.query}
        @input=${s=>{this.query=y(s),this.requestUpdate()}}
      />
      <div class="scroll picker">
        ${t.slice(0,200).map(s=>o`<label class="check"
              ><input
                type=${this.replacing?"radio":"checkbox"}
                .checked=${this.picked.has(s)}
                @change=${()=>{this.replacing&&this.picked.clear(),this.picked.delete(s)||this.picked.add(s),this.requestUpdate()}}
              /><span class="grow">${this.name(s)}<small>${s}</small></span
              ><small>${this.state(s)}</small></label
            >`)}${t.length>200?"Showing 200 results. Narrow the search.":t.length?"":"No matching entities."}
      </div>
      <div class="actions">
        ${this.btn(this.replacing?"Replace":"Add selected ("+this.picked.size+")",()=>this.add(),this.replacing?"swap-horizontal":"plus","primary",!this.picked.size)}
      </div>`}activity(){return o`${this.heading("Activity","The last 30 runs since setup. Sent means Home Assistant completed the call. Physical output cannot be verified.",this.btn("Refresh activity",()=>this.load(),"refresh"))}
    ${this.runs.length?this.runs.map(e=>o`<section>
                <details>
                  <summary>
                    ${e.name} · ${e.dry_run?"Dry run":"Live"} ·
                    ${e.results.length} devices · ${e.duration_ms} ms
                    ${ee(e)?"· "+ee(e)+" failed":""}<small
                      >${new Date(e.started).toLocaleString()}</small
                    >
                  </summary>
                  ${this.runDetails(e)}
                </details>
              </section>`):o`<section class="empty">
            <h2>No activity yet</h2>
            <p>
              Run a scene, try a dry run, or call an Advanced Scenes action.
            </p>
          </section>`}`}runDetails(e){return o`<p>
        ${e.dry_run?"No commands sent. Delays shown are planned waits.":"Commands were sent to real devices."}
        ${ee(e)} failed or unavailable.
      </p>
      ${e.results.map(t=>o`<details
            class="result"
            ?open=${e.results.length<4||!!t.error}
          >
            <summary>
              ${t.entity_id} · ${k(t.status)} · ${t.duration_ms} ms
            </summary>
            <small
              >From ${t.source} · Initially ${t.initial} · Queued ${t.queue_ms}
              ms</small
            >
            <p>
              ${t.profiles?.join(" → ")||"No profile"} ${t.notes.join(" · ")}
            </p>
            ${t.error?o`<p class="error">${t.error}</p>`:d}
            <ol>
              ${t.commands.map(s=>o`<li><small>${s.delay_ms?"Wait "+s.delay_ms+" ms · ":""}${s.at_ms!==void 0?"+"+s.at_ms+" ms · "+s.duration_ms+" ms call":""}</small><code>${t.entity_id.split(".")[0]}.${s.service} ${JSON.stringify(s.data)}</code></li>`)}
            </ol>
            ${t.settings?o`<details>
                    <summary>Effective settings</summary>
                    <code>${JSON.stringify(t.settings,null,2)}</code>
                  </details>`:d}
          </details>`)}`}};customElements.get("advanced-scenes-panel")||customElements.define("advanced-scenes-panel",Re);
