"use strict";(Array.isArray(globalThis.webpackChunkwebsite)?globalThis.webpackChunkwebsite:globalThis.webpackChunkwebsite=[]).push([[3425],{3623(e,t,r){r.d(t,{A:()=>u});var a=r(7804),s=r(2739),o=r(3235),l=r(9424);const i=o.h.div`
  background-color: var(--card, var(--color-theme-bg));
  border: 1px solid var(--line, rgba(0, 0, 0, 0.08));
  box-shadow: var(--shadow, 0 8px 16px rgb(0 0 0 / 8%));
  border-radius: 18px;
  max-width: 1120px;
  margin: 20px auto;
  padding-bottom: 20px;
  position: relative;
  color: var(--ink, inherit);
`,n=o.h.a`
  position: absolute;
  right: 20px;
  padding: 3px 8px 4px 8px;
  background: #333333;
  border-radius: 0 0 6px 6px;
  text-decoration: initial;
  color: #fff;
  transition: all 0.3s;
  font-size: 14px;
  &:hover {
    background-color: #3f51b4;
  }
`,d=o.h.div`
  padding: 0 16px 80px;
`,p=o.h.footer`
  text-align: center;
  margin-top: 40px;
  a {
    margin: 0 5px;
  }
  p {
    font-size: 12px;
    text-align: center;
  }
`,h=o.h.div`
  border-bottom: 1px solid var(--line, var(--color-border-default));
  border-radius: 18px 18px 0 0;
  padding: 22px 22px 28px;
  > h3 {
    margin: 0;
    padding-bottom: 14px;
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted, #6e655c);
  }
`;class u extends a.Component{constructor(e){super(e),this.editorUrl=void 0,this.getMdStr=void 0,this.example=void 0,this.state={mdStr:""}}componentDidMount(){this.getMdStr&&this.getMdStr().then(e=>{this.setState({mdStr:e.default.source,mdObj:e.default})})}render(){const{source:e,components:t,data:r}=this.state.mdObj||{};return(0,l.jsxs)(d,{className:"wmde-markdown-var",children:[(0,l.jsxs)(i,{children:[this.editorUrl&&(0,l.jsx)(n,{target:"_blank",rel:"noreferrer",href:`https://github.com/uiwjs/react-color/edit/main${this.editorUrl}`,children:"Edit this page"}),this.example&&(0,l.jsxs)(h,{children:[(0,l.jsx)("h3",{children:"Example"}),this.example]}),(0,l.jsx)(s.A,{data:{data:r,components:t,source:e},style:{border:0,boxShadow:"0 0 0"}}),this.editorUrl&&(0,l.jsx)(n,{target:"_blank",rel:"noreferrer",href:`https://github.com/uiwjs/react-color/edit/main${this.editorUrl}`,children:"Edit this page"})]}),(0,l.jsxs)(p,{children:[(0,l.jsx)("a",{href:"https://uiwjs.github.io/npm-unpkg/#/pkg/@uiw/react-color/file/README.md",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/badge/Open%20in-unpkg-blue",alt:"Open in unpkg"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/issues",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/issues/uiwjs/react-color",alt:"Github Issues"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/stargazers",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/stars/uiwjs/react-color.svg",alt:"Github Stars"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/releases",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/release/uiwjs/react-color.svg",alt:"Github Release"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/dub/l/vibe-d.svg",alt:"License MIT"})}),(0,l.jsx)("a",{href:"https://www.npmjs.com/package/@uiw/react-color",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/npm/v/@uiw/react-color.svg",alt:"npm"})}),(0,l.jsxs)("p",{children:["Copyright \xa9 2021"," ",(0,l.jsx)("a",{href:"https://github.com/uiwjs",target:"__blank",children:"uiwjs"}),". All rights reserved."]})]})]})}}},3425(e,t,r){r.r(t),r.d(t,{Component:()=>d});var a=r(7804),s=r(8088),o=r(3623),l=r(7980),i=r(9424);function n(){const{hsva:e,dispatch:t}=(0,a.useContext)(l.o);return(0,i.jsx)("div",{style:{width:256},children:(0,i.jsx)(s.A,{hsva:e,onChange:r=>{t({hsva:{...e,...r.hsva}})}})})}class d extends o.A{constructor(...e){super(...e),this.editorUrl="/packages/color-editable-input-hsla/README.md",this.getMdStr=()=>Promise.all([r.e(3968),r.e(5547)]).then(()=>r(5547)),this.example=(0,i.jsx)(n,{})}}},8088(e,t,r){var a=r(8102),s=r(9257),o=r(7804),l=r(6436),i=r(2945),n=r(9424),d=["prefixCls","hsva","hProps","sProps","lProps","aProps","className","onChange"],p=o.forwardRef((e,t)=>{var r=e.prefixCls,o=void 0===r?"w-color-editable-input-hsla":r,p=e.hsva,h=e.hProps,u=void 0===h?{}:h,c=e.sProps,g=void 0===c?{}:c,b=e.lProps,m=void 0===b?{}:b,v=e.aProps,x=void 0===v?{}:v,f=e.className,j=e.onChange,A=s.A(e,d),w=p?(0,i.E)(p):{h:0,s:0,l:0,a:0},y=(e,t,r)=>{"number"===typeof e&&("h"===t&&(e<0&&(e=0),e>360&&(e=360),j&&j((0,i.y)((0,i.Y)((0,a.A)({},w,{h:e}))))),"s"===t&&(e<0&&(e=0),e>100&&(e=100),j&&j((0,i.y)((0,i.Y)((0,a.A)({},w,{s:e}))))),"l"===t&&(e<0&&(e=0),e>100&&(e=100),j&&j((0,i.y)((0,i.Y)((0,a.A)({},w,{l:e}))))),"a"===t&&(e<0&&(e=0),e>1&&(e=1),j&&j((0,i.y)((0,i.Y)((0,a.A)({},w,{a:e}))))))},C=0!=x&&(0,a.A)({label:"A",value:Math.round(100*w.a)/100},x,{onChange:(e,t)=>y(t,"a")});return(0,n.jsx)(l.A,(0,a.A)({ref:t,hsva:p,rProps:(0,a.A)({label:"H",value:Math.round(w.h),onBlur:void 0},u,{onChange:(e,t)=>y(t,"h")}),gProps:(0,a.A)({label:"S",value:Math.round(w.s)+"%"},g,{onChange:(e,t)=>y(t,"s")}),bProps:(0,a.A)({label:"L",value:Math.round(w.l)+"%"},m,{onChange:(e,t)=>y(t,"l")}),aProps:C,className:[o,f||""].filter(Boolean).join(" ")},A))});p.displayName="EditableInputHSLA";const h=p;r.d(t,["A",0,h])},6436(e,t,r){var a=r(8102),s=r(9257),o=r(7804),l=r(5991),i=r(2945),n=r(9424),d=["prefixCls","hsva","placement","rProps","gProps","bProps","aProps","className","style","onChange"],p=o.forwardRef((e,t)=>{var r=e.prefixCls,o=void 0===r?"w-color-editable-input-rgba":r,p=e.hsva,h=e.placement,u=void 0===h?"bottom":h,c=e.rProps,g=void 0===c?{}:c,b=e.gProps,m=void 0===b?{}:b,v=e.bProps,x=void 0===v?{}:v,f=e.aProps,j=void 0===f?{}:f,A=e.className,w=e.style,y=e.onChange,C=s.A(e,d),S=p?(0,i.s)(p):{r:0,g:0,b:0};function k(e){var t=Number(e.target.value);t&&t>255&&(e.target.value="255"),t&&t<0&&(e.target.value="0")}var P=(e,t,r)=>{"number"===typeof e&&("a"===t&&(e<0&&(e=0),e>100&&(e=100),y&&y((0,i.y)((0,i.S)((0,a.A)({},S,{a:e/100}))))),e>255&&(e=255,r.target.value="255"),e<0&&(e=0,r.target.value="0"),"r"===t&&y&&y((0,i.y)((0,i.S)((0,a.A)({},S,{r:e})))),"g"===t&&y&&y((0,i.y)((0,i.S)((0,a.A)({},S,{g:e})))),"b"===t&&y&&y((0,i.y)((0,i.S)((0,a.A)({},S,{b:e})))))},N=S.a?Math.round(100*S.a)/100:0;return(0,n.jsxs)("div",(0,a.A)({ref:t,className:[o,A||""].filter(Boolean).join(" ")},C,{style:(0,a.A)({fontSize:11,display:"flex"},w),children:[(0,n.jsx)(l.A,(0,a.A)({label:"R",value:S.r||0,onBlur:k,placement:u,onChange:(e,t)=>P(t,"r",e)},g,{style:(0,a.A)({},g.style)})),(0,n.jsx)(l.A,(0,a.A)({label:"G",value:S.g||0,onBlur:k,placement:u,onChange:(e,t)=>P(t,"g",e)},m,{style:(0,a.A)({marginLeft:5},m.style)})),(0,n.jsx)(l.A,(0,a.A)({label:"B",value:S.b||0,onBlur:k,placement:u,onChange:(e,t)=>P(t,"b",e)},x,{style:(0,a.A)({marginLeft:5},x.style)})),j&&(0,n.jsx)(l.A,(0,a.A)({label:"A",value:Math.round(100*N),onBlur:e=>{var t=Number(e.target.value);t&&t>100&&(e.target.value="100"),t&&t<0&&(e.target.value="0")},placement:u,onChange:(e,t)=>P(t,"a",e)},j,{style:(0,a.A)({marginLeft:5},j.style)}))]}))});p.displayName="EditableInputRGBA";const h=p;r.d(t,["A",0,h])},5991(e,t,r){var a=r(8102),s=r(9257),o=r(7804),l=r(9424),i=["prefixCls","placement","label","value","className","style","labelStyle","inputStyle","onChange","onBlur","onFocus","renderInput"],n=o.forwardRef((e,t)=>{var r=e.prefixCls,n=void 0===r?"w-color-editable-input":r,d=e.placement,p=void 0===d?"bottom":d,h=e.label,u=e.value,c=e.className,g=e.style,b=e.labelStyle,m=e.inputStyle,v=e.onChange,x=e.onBlur,f=e.onFocus,j=e.renderInput,A=s.A(e,i),w=(0,o.useState)(u),y=w[0],C=w[1],S=(0,o.useRef)(!1),k=(0,o.useRef)(A.id||n+"-"+Math.random().toString(36).slice(2,11)),P=A.id||k.current;(0,o.useEffect)(()=>{e.value!==y&&(S.current||C(e.value))},[e.value]);var N={};"bottom"===p&&(N.flexDirection="column"),"top"===p&&(N.flexDirection="column-reverse"),"left"===p&&(N.flexDirection="row-reverse");var _=(0,a.A)({"--editable-input-label-color":"rgb(153, 153, 153)","--editable-input-box-shadow":"rgb(204 204 204) 0px 0px 0px 1px inset","--editable-input-color":"#666",position:"relative",alignItems:"center",display:"flex",fontSize:11},N,g),M=(0,a.A)({width:"100%",paddingTop:2,paddingBottom:2,paddingLeft:3,paddingRight:3,fontSize:11,background:"transparent",boxSizing:"border-box",border:"none",color:"var(--editable-input-color)",boxShadow:"var(--editable-input-box-shadow)"},m),B=(0,a.A)({value:y,onChange:function(e,t){var r=(t||e.target.value).trim().replace(/^#/,"");/^#?(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})$/i.test(r)&&v&&v(e,r);var a=(e=>{var t=String(e).replace(/%/g,"").trim();return t?Number(t):NaN})(r);isNaN(a)||v&&v(e,a),C(r)},onBlur:function(t){S.current=!1,C(e.value),x&&x(t)},autoComplete:"off",onFocus:function(e){S.current=!0,f&&f(e)}},A,{id:P,style:M,onFocusCapture:e=>{var t=e.target;t.setSelectionRange(t.value.length,t.value.length)}});return(0,l.jsxs)("div",{className:[n,c||""].filter(Boolean).join(" "),style:_,children:[j?j(B,t):(0,l.jsx)("input",(0,a.A)({ref:t},B)),h&&(0,l.jsx)("label",{htmlFor:P,style:(0,a.A)({color:"var(--editable-input-label-color)",textTransform:"capitalize"},b),children:h})]})});n.displayName="EditableInput";const d=n;r.d(t,["A",0,d])}}]);
//# sourceMappingURL=3425.0da1c39a.chunk.js.map