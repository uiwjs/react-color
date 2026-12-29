"use strict";(Array.isArray(globalThis.webpackChunkwebsite)?globalThis.webpackChunkwebsite:globalThis.webpackChunkwebsite=[]).push([[3229],{3623(e,t,a){a.d(t,{A:()=>p});var r=a(7804),s=a(2739),i=a(3235),l=a(9424);const o=i.h.div`
  background-color: var(--card, var(--color-theme-bg));
  border: 1px solid var(--line, rgba(0, 0, 0, 0.08));
  box-shadow: var(--shadow, 0 8px 16px rgb(0 0 0 / 8%));
  border-radius: 18px;
  max-width: 1120px;
  margin: 20px auto;
  padding-bottom: 20px;
  position: relative;
  color: var(--ink, inherit);
`,n=i.h.a`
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
`,d=i.h.div`
  padding: 0 16px 80px;
`,h=i.h.footer`
  text-align: center;
  margin-top: 40px;
  a {
    margin: 0 5px;
  }
  p {
    font-size: 12px;
    text-align: center;
  }
`,c=i.h.div`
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
`;class p extends r.Component{constructor(e){super(e),this.editorUrl=void 0,this.getMdStr=void 0,this.example=void 0,this.state={mdStr:""}}componentDidMount(){this.getMdStr&&this.getMdStr().then(e=>{this.setState({mdStr:e.default.source,mdObj:e.default})})}render(){const{source:e,components:t,data:a}=this.state.mdObj||{};return(0,l.jsxs)(d,{className:"wmde-markdown-var",children:[(0,l.jsxs)(o,{children:[this.editorUrl&&(0,l.jsx)(n,{target:"_blank",rel:"noreferrer",href:`https://github.com/uiwjs/react-color/edit/main${this.editorUrl}`,children:"Edit this page"}),this.example&&(0,l.jsxs)(c,{children:[(0,l.jsx)("h3",{children:"Example"}),this.example]}),(0,l.jsx)(s.A,{data:{data:a,components:t,source:e},style:{border:0,boxShadow:"0 0 0"}}),this.editorUrl&&(0,l.jsx)(n,{target:"_blank",rel:"noreferrer",href:`https://github.com/uiwjs/react-color/edit/main${this.editorUrl}`,children:"Edit this page"})]}),(0,l.jsxs)(h,{children:[(0,l.jsx)("a",{href:"https://uiwjs.github.io/npm-unpkg/#/pkg/@uiw/react-color/file/README.md",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/badge/Open%20in-unpkg-blue",alt:"Open in unpkg"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/issues",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/issues/uiwjs/react-color",alt:"Github Issues"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/stargazers",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/stars/uiwjs/react-color.svg",alt:"Github Stars"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color/releases",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/github/release/uiwjs/react-color.svg",alt:"Github Release"})}),(0,l.jsx)("a",{href:"https://github.com/uiwjs/react-color",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/dub/l/vibe-d.svg",alt:"License MIT"})}),(0,l.jsx)("a",{href:"https://www.npmjs.com/package/@uiw/react-color",target:"__blank",children:(0,l.jsx)("img",{src:"https://img.shields.io/npm/v/@uiw/react-color.svg",alt:"npm"})}),(0,l.jsxs)("p",{children:["Copyright \xa9 2021"," ",(0,l.jsx)("a",{href:"https://github.com/uiwjs",target:"__blank",children:"uiwjs"}),". All rights reserved."]})]})]})}}},3229(e,t,a){a.r(t),a.d(t,{Component:()=>d});var r=a(7804),s=a(6436),i=a(3623),l=a(7980),o=a(9424);function n(){const{hsva:e,dispatch:t}=(0,r.useContext)(l.o);return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"10px 0 10px 0"},children:[(0,o.jsx)(s.A,{style:{maxWidth:180,marginRight:15},hsva:e,onChange:a=>{t({hsva:{...e,...a.hsva}})}}),(0,o.jsx)(s.A,{style:{maxWidth:180},hsva:e,placement:"top",onChange:a=>{t({hsva:{...e,...a.hsva}})}})]}),(0,o.jsxs)("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"center"},children:[(0,o.jsx)(s.A,{style:{maxWidth:180,marginRight:15},hsva:e,placement:"left",onChange:a=>{t({hsva:{...e,...a.hsva}})}}),(0,o.jsx)(s.A,{style:{maxWidth:180},hsva:e,placement:"right",onChange:a=>{t({hsva:{...e,...a.hsva}})}})]})]})}class d extends i.A{constructor(...e){super(...e),this.editorUrl="/packages/color-editable-input-rgba/README.md",this.getMdStr=()=>Promise.all([a.e(3968),a.e(2215)]).then(()=>a(2215)),this.example=(0,o.jsx)(n,{})}}},6436(e,t,a){var r=a(8102),s=a(9257),i=a(7804),l=a(5991),o=a(2945),n=a(9424),d=["prefixCls","hsva","placement","rProps","gProps","bProps","aProps","className","style","onChange"],h=i.forwardRef((e,t)=>{var a=e.prefixCls,i=void 0===a?"w-color-editable-input-rgba":a,h=e.hsva,c=e.placement,p=void 0===c?"bottom":c,u=e.rProps,g=void 0===u?{}:u,x=e.gProps,b=void 0===x?{}:x,m=e.bProps,v=void 0===m?{}:m,f=e.aProps,j=void 0===f?{}:f,y=e.className,A=e.style,w=e.onChange,C=s.A(e,d),k=h?(0,o.s)(h):{r:0,g:0,b:0};function S(e){var t=Number(e.target.value);t&&t>255&&(e.target.value="255"),t&&t<0&&(e.target.value="0")}var N=(e,t,a)=>{"number"===typeof e&&("a"===t&&(e<0&&(e=0),e>100&&(e=100),w&&w((0,o.y)((0,o.S)((0,r.A)({},k,{a:e/100}))))),e>255&&(e=255,a.target.value="255"),e<0&&(e=0,a.target.value="0"),"r"===t&&w&&w((0,o.y)((0,o.S)((0,r.A)({},k,{r:e})))),"g"===t&&w&&w((0,o.y)((0,o.S)((0,r.A)({},k,{g:e})))),"b"===t&&w&&w((0,o.y)((0,o.S)((0,r.A)({},k,{b:e})))))},_=k.a?Math.round(100*k.a)/100:0;return(0,n.jsxs)("div",(0,r.A)({ref:t,className:[i,y||""].filter(Boolean).join(" ")},C,{style:(0,r.A)({fontSize:11,display:"flex"},A),children:[(0,n.jsx)(l.A,(0,r.A)({label:"R",value:k.r||0,onBlur:S,placement:p,onChange:(e,t)=>N(t,"r",e)},g,{style:(0,r.A)({},g.style)})),(0,n.jsx)(l.A,(0,r.A)({label:"G",value:k.g||0,onBlur:S,placement:p,onChange:(e,t)=>N(t,"g",e)},b,{style:(0,r.A)({marginLeft:5},b.style)})),(0,n.jsx)(l.A,(0,r.A)({label:"B",value:k.b||0,onBlur:S,placement:p,onChange:(e,t)=>N(t,"b",e)},v,{style:(0,r.A)({marginLeft:5},v.style)})),j&&(0,n.jsx)(l.A,(0,r.A)({label:"A",value:Math.round(100*_),onBlur:e=>{var t=Number(e.target.value);t&&t>100&&(e.target.value="100"),t&&t<0&&(e.target.value="0")},placement:p,onChange:(e,t)=>N(t,"a",e)},j,{style:(0,r.A)({marginLeft:5},j.style)}))]}))});h.displayName="EditableInputRGBA";const c=h;a.d(t,["A",0,c])},5991(e,t,a){var r=a(8102),s=a(9257),i=a(7804),l=a(9424),o=["prefixCls","placement","label","value","className","style","labelStyle","inputStyle","onChange","onBlur","onFocus","renderInput"],n=i.forwardRef((e,t)=>{var a=e.prefixCls,n=void 0===a?"w-color-editable-input":a,d=e.placement,h=void 0===d?"bottom":d,c=e.label,p=e.value,u=e.className,g=e.style,x=e.labelStyle,b=e.inputStyle,m=e.onChange,v=e.onBlur,f=e.onFocus,j=e.renderInput,y=s.A(e,o),A=(0,i.useState)(p),w=A[0],C=A[1],k=(0,i.useRef)(!1),S=(0,i.useRef)(y.id||n+"-"+Math.random().toString(36).slice(2,11)),N=y.id||S.current;(0,i.useEffect)(()=>{e.value!==w&&(k.current||C(e.value))},[e.value]);var _={};"bottom"===h&&(_.flexDirection="column"),"top"===h&&(_.flexDirection="column-reverse"),"left"===h&&(_.flexDirection="row-reverse");var R=(0,r.A)({"--editable-input-label-color":"rgb(153, 153, 153)","--editable-input-box-shadow":"rgb(204 204 204) 0px 0px 0px 1px inset","--editable-input-color":"#666",position:"relative",alignItems:"center",display:"flex",fontSize:11},_,g),B=(0,r.A)({width:"100%",paddingTop:2,paddingBottom:2,paddingLeft:3,paddingRight:3,fontSize:11,background:"transparent",boxSizing:"border-box",border:"none",color:"var(--editable-input-color)",boxShadow:"var(--editable-input-box-shadow)"},b),M=(0,r.A)({value:w,onChange:function(e,t){var a=(t||e.target.value).trim().replace(/^#/,"");/^#?(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})$/i.test(a)&&m&&m(e,a);var r=(e=>{var t=String(e).replace(/%/g,"").trim();return t?Number(t):NaN})(a);isNaN(r)||m&&m(e,r),C(a)},onBlur:function(t){k.current=!1,C(e.value),v&&v(t)},autoComplete:"off",onFocus:function(e){k.current=!0,f&&f(e)}},y,{id:N,style:B,onFocusCapture:e=>{var t=e.target;t.setSelectionRange(t.value.length,t.value.length)}});return(0,l.jsxs)("div",{className:[n,u||""].filter(Boolean).join(" "),style:R,children:[j?j(M,t):(0,l.jsx)("input",(0,r.A)({ref:t},M)),c&&(0,l.jsx)("label",{htmlFor:N,style:(0,r.A)({color:"var(--editable-input-label-color)",textTransform:"capitalize"},x),children:c})]})});n.displayName="EditableInput";const d=n;a.d(t,["A",0,d])}}]);
//# sourceMappingURL=3229.327c79b0.chunk.js.map