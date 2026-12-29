"use strict";(Array.isArray(globalThis.webpackChunkwebsite)?globalThis.webpackChunkwebsite:globalThis.webpackChunkwebsite=[]).push([[9914],{3623(e,t,r){r.d(t,{A:()=>p});var a=r(7804),i=r(2739),s=r(3235),l=r(9424);const o=s.h.div`
  background-color: var(--card, var(--color-theme-bg));
  border: 1px solid var(--line, rgba(0, 0, 0, 0.08));
  box-shadow: var(--shadow, 0 8px 16px rgb(0 0 0 / 8%));
  border-radius: 18px;
  max-width: 1120px;
  margin: 20px auto;
  padding-bottom: 20px;
  position: relative;
  color: var(--ink, inherit);
`,n=s.h.a`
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
`,d=s.h.div`
  padding: 0 16px 80px;
`,c=s.h.footer`
  text-align: center;
  margin-top: 40px;
  a {
    margin: 0 5px;
  }
  p {
    font-size: 12px;
    text-align: center;
  }
`,h=s.h.div`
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
`;class p extends a.Component{constructor(e){super(e),this.editorUrl=void 0,this.getMdStr=void 0,this.example=void 0,this.state={mdStr:""}}componentDidMount(){this.getMdStr&&this.getMdStr().then(e=>{this.setState({mdStr:e.default.source,mdObj:e.default})})}render(){const{source:e,components:t,data:r}=this.state.mdObj||{};return(0,l.jsxs)(d,{className:"wmde-markdown-var",children:[(0,l.jsxs)(o,{children:[this.editorUrl&&(0,l.jsx)(n,{target:"_blank",rel:"noreferrer",href:`https://github.com/uiwjs/react-color/edit/main${this.editorUrl}`,children:"Edit this page"}),this.example&&(0,l.jsxs)(h,{children:[(0,l.jsx)("h3",{children:"Example"}),this.example]}),(0,l.jsx)(i.A,{data:{data:r,components:t,source:e},style:{border:0,boxShadow:"0 0 0"}}),this.editorUrl&&(0,l.jsx)(n,{target:"_blank",rel:"noreferrer",href:`https://github.com/uiwjs/react-color/edit/main${this.editorUrl}`,children:"Edit this page"})]}),(0,l.jsxs)(c,{children:[(0,l.jsx)("a",{href:"https://uiwjs.github.io/npm-unpkg/#/pkg/@uiw/react-color/file/README.md",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/badge/Open%20in-unpkg-blue",alt:"Open in unpkg"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/issues",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/issues/uiwjs/react-color",alt:"Github Issues"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/stargazers",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/stars/uiwjs/react-color.svg",alt:"Github Stars"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/releases",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/release/uiwjs/react-color.svg",alt:"Github Release"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/dub/l/vibe-d.svg",alt:"License MIT"})}),(0,l.jsx)("a",{href:"https://www.npmjs.com/package/@uiw/react-color",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/npm/v/@uiw/react-color.svg",alt:"npm"})}),(0,l.jsxs)("p",{children:["Copyright \xa9 2021"," ",(0,l.jsx)("a",{href:"https://github.com/uiwjs",target:"__blank",children:"uiwjs"}),". All rights reserved."]})]})]})}}},9914(e,t,r){r.r(t),r.d(t,{Component:()=>c});var a=r(7804),i=r(5991),s=r(2945),l=r(3623),o=r(7980),n=r(9424);function d(){const{hsva:e,dispatch:t}=(0,a.useContext)(o.o);return(0,n.jsxs)("div",{children:[(0,n.jsx)(i.A,{label:"Hex",value:(0,s.D)(e),onChange:(e,r)=>{(0,s.Am)(e.target.value)&&t({hsva:(0,s.R)(e.target.value)})},onBlur:e=>{const t=e.target.value;t.replace(/^#/,"").length>6&&(e.target.value=t.slice(0,t.startsWith("#")?7:6))},placement:"top",style:{width:68,alignItems:"flex-start"}}),(0,n.jsx)(i.A,{label:"Hex",placement:"right",value:(0,s.D)(e),onChange:e=>{(0,s.Am)(e.target.value)&&t({hsva:(0,s.R)(e.target.value)})},labelStyle:{position:"relative",display:"block"},style:{width:84,marginTop:8}}),(0,n.jsx)("br",{}),(0,n.jsx)(i.A,{label:"Hex",value:(0,s.D)(e),onChange:e=>{(0,s.Am)(e.target.value)&&t({hsva:(0,s.R)(e.target.value)})},placement:"left",style:{width:84}}),(0,n.jsx)(i.A,{label:"Alpha",value:e.a,onChange:(r,a)=>{let i=Number(a)>1?1:a;t({hsva:{...e,a:i}})},onBlur:e=>{Number(e.target.value)>1&&(e.target.value="1")},labelStyle:{position:"relative",display:"block"},style:{width:68,marginTop:8}})]})}class c extends l.A{constructor(...e){super(...e),this.editorUrl="/packages/color-editable-input/README.md",this.getMdStr=()=>Promise.all([r.e(3968),r.e(4696)]).then(()=>r(4696)),this.example=(0,n.jsx)(d,{})}}},5991(e,t,r){var a=r(8102),i=r(9257),s=r(7804),l=r(9424),o=["prefixCls","placement","label","value","className","style","labelStyle","inputStyle","onChange","onBlur","onFocus","renderInput"],n=s.forwardRef((e,t)=>{var r=e.prefixCls,n=void 0===r?"w-color-editable-input":r,d=e.placement,c=void 0===d?"bottom":d,h=e.label,p=e.value,u=e.className,g=e.style,b=e.labelStyle,x=e.inputStyle,m=e.onChange,v=e.onBlur,f=e.onFocus,j=e.renderInput,w=i.A(e,o),k=(0,s.useState)(p),y=k[0],A=k[1],S=(0,s.useRef)(!1),C=(0,s.useRef)(w.id||n+"-"+Math.random().toString(36).slice(2,11)),_=w.id||C.current;(0,s.useEffect)(()=>{e.value!==y&&(S.current||A(e.value))},[e.value]);var N={};"bottom"===c&&(N.flexDirection="column"),"top"===c&&(N.flexDirection="column-reverse"),"left"===c&&(N.flexDirection="row-reverse");var R=(0,a.A)({"--editable-input-label-color":"rgb(153, 153, 153)","--editable-input-box-shadow":"rgb(204 204 204) 0px 0px 0px 1px inset","--editable-input-color":"#666",position:"relative",alignItems:"center",display:"flex",fontSize:11},N,g),D=(0,a.A)({width:"100%",paddingTop:2,paddingBottom:2,paddingLeft:3,paddingRight:3,fontSize:11,background:"transparent",boxSizing:"border-box",border:"none",color:"var(--editable-input-color)",boxShadow:"var(--editable-input-box-shadow)"},x),E=(0,a.A)({value:y,onChange:function(e,t){var r=(t||e.target.value).trim().replace(/^#/,"");/^#?(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})$/i.test(r)&&m&&m(e,r);var a=(e=>{var t=String(e).replace(/%/g,"").trim();return t?Number(t):NaN})(r);isNaN(a)||m&&m(e,a),A(r)},onBlur:function(t){S.current=!1,A(e.value),v&&v(t)},autoComplete:"off",onFocus:function(e){S.current=!0,f&&f(e)}},w,{id:_,style:D,onFocusCapture:e=>{var t=e.target;t.setSelectionRange(t.value.length,t.value.length)}});return(0,l.jsxs)("div",{className:[n,u||""].filter(Boolean).join(" "),style:R,children:[j?j(E,t):(0,l.jsx)("input",(0,a.A)({ref:t},E)),h&&(0,l.jsx)("label",{htmlFor:_,style:(0,a.A)({color:"var(--editable-input-label-color)",textTransform:"capitalize"},b),children:h})]})});n.displayName="EditableInput";const d=n;r.d(t,["A",0,d])}}]);
//# sourceMappingURL=9914.39c7acea.chunk.js.map