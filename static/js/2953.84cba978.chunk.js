"use strict";(Array.isArray(globalThis.webpackChunkwebsite)?globalThis.webpackChunkwebsite:globalThis.webpackChunkwebsite=[]).push([[2953],{3623(e,r,t){t.d(r,{A:()=>p});var s=t(7804),i=t(2739),o=t(3235),a=t(9424);const l=o.Ay.div`
  background-color: var(--card, var(--color-theme-bg));
  border: 1px solid var(--line, rgba(0, 0, 0, 0.08));
  box-shadow: var(--shadow, 0 8px 16px rgb(0 0 0 / 8%));
  border-radius: 18px;
  max-width: 1120px;
  margin: 20px auto;
  padding-bottom: 20px;
  position: relative;
  color: var(--ink, inherit);
`,n=o.Ay.a`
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
`,c=o.Ay.div`
  padding: 0 16px 80px;
`,d=o.Ay.footer`
  text-align: center;
  margin-top: 40px;
  a {
    margin: 0 5px;
  }
  p {
    font-size: 12px;
    text-align: center;
  }
`,h=o.Ay.div`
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
`;class p extends s.Component{constructor(e){super(e),this.editorUrl=void 0,this.getMdStr=void 0,this.example=void 0,this.state={mdStr:""}}componentDidMount(){this.getMdStr&&this.getMdStr().then(e=>{this.setState({mdStr:e.default.source,mdObj:e.default})})}render(){const{source:e,components:r,data:t}=this.state.mdObj||{};return(0,a.jsxs)(c,{className:"wmde-markdown-var",children:[(0,a.jsxs)(l,{children:[this.editorUrl&&(0,a.jsx)(n,{target:"_blank",rel:"noreferrer",href:`https://github.com/uiwjs/react-color/edit/main${this.editorUrl}`,children:"Edit this page"}),this.example&&(0,a.jsxs)(h,{children:[(0,a.jsx)("h3",{children:"Example"}),this.example]}),(0,a.jsx)(i.A,{data:{data:t,components:r,source:e},style:{border:0,boxShadow:"0 0 0"}}),this.editorUrl&&(0,a.jsx)(n,{target:"_blank",rel:"noreferrer",href:`https://github.com/uiwjs/react-color/edit/main${this.editorUrl}`,children:"Edit this page"})]}),(0,a.jsxs)(d,{children:[(0,a.jsx)("a",{href:"https://uiwjs.github.io/npm-unpkg/#/pkg/@uiw/react-color/file/README.md",target:"__blank",children:(0,a.jsx)("img",{src:"https://img.shields.io/badge/Open%20in-unpkg-blue",alt:"Open in unpkg"})}),(0,a.jsx)("a",{href:"https://github.com/uiwjs/react-color/issues",target:"__blank",children:(0,a.jsx)("img",{src:"https://img.shields.io/github/issues/uiwjs/react-color",alt:"Github Issues"})}),(0,a.jsx)("a",{href:"https://github.com/uiwjs/react-color/stargazers",target:"__blank",children:(0,a.jsx)("img",{src:"https://img.shields.io/github/stars/uiwjs/react-color.svg",alt:"Github Stars"})}),(0,a.jsx)("a",{href:"https://github.com/uiwjs/react-color/releases",target:"__blank",children:(0,a.jsx)("img",{src:"https://img.shields.io/github/release/uiwjs/react-color.svg",alt:"Github Release"})}),(0,a.jsx)("a",{href:"https://github.com/uiwjs/react-color",target:"__blank",children:(0,a.jsx)("img",{src:"https://img.shields.io/dub/l/vibe-d.svg",alt:"License MIT"})}),(0,a.jsx)("a",{href:"https://www.npmjs.com/package/@uiw/react-color",target:"__blank",children:(0,a.jsx)("img",{src:"https://img.shields.io/npm/v/@uiw/react-color.svg",alt:"npm"})}),(0,a.jsxs)("p",{children:["Copyright \xa9 2021"," ",(0,a.jsx)("a",{href:"https://github.com/uiwjs",target:"__blank",children:"uiwjs"}),". All rights reserved."]})]})]})}}},2953(e,r,t){t.r(r),t.d(r,{Component:()=>d});var s=t(7804),i=t(6966),o=t(2945),a=t(3623),l=t(7980),n=t(9424);function c(){const{hsva:e,dispatch:r}=(0,s.useContext)(l.ob);return(0,n.jsx)("div",{style:{width:256},children:(0,n.jsx)(i.A,{colors:["#D0021B","#F5A623","#f8e61b","#8B572A","#7ED321","#417505","#BD10E0","#9013FE","#4A90E2","#50E3C2","#B8E986","#000000","#4A4A4A","#9B9B9B","#FFFFFF"],color:(0,o.D9)(e),onChange:e=>{r({hsva:{...e,...e}})}})})}class d extends a.A{constructor(...e){super(...e),this.editorUrl="/packages/color-swatch/README.md",this.getMdStr=()=>Promise.all([t.e(3968),t.e(2135)]).then(()=>t(2135)),this.example=(0,n.jsx)(c,{})}}},6966(e,r,t){var s=t(8102),i=t(9257),o=t(7804),a=t(2945),l=t(9424),n=["prefixCls","className","color","colors","style","rectProps","onChange","addonAfter","addonBefore","rectRender"],c=o.forwardRef((e,r)=>{var t=e.prefixCls,c=void 0===t?"w-color-swatch":t,d=e.className,h=e.color,p=e.colors,g=void 0===p?[]:p,u=e.style,x=e.rectProps,m=void 0===x?{}:x,b=e.onChange,j=e.addonAfter,v=e.addonBefore,w=e.rectRender,f=i.A(e,n),k=(0,s.A)({"--swatch-background-color":"rgb(144, 19, 254)",background:"var(--swatch-background-color)",height:15,width:15,marginRight:5,marginBottom:5,cursor:"pointer",position:"relative",outline:"none",borderRadius:2},m.style),A=(e,r)=>{b&&b((0,a.RV)(e),(0,a.yW)((0,a.RV)(e)),r)};return(0,l.jsxs)("div",(0,s.A)({ref:r},f,{className:[c,d||""].filter(Boolean).join(" "),style:(0,s.A)({display:"flex",flexWrap:"wrap",position:"relative"},u),children:[v&&o.isValidElement(v)&&v,g&&Array.isArray(g)&&g.map((e,r)=>{var t="",i="";"string"===typeof e&&(t=e,i=e),"object"===typeof e&&e.color&&(t=e.title||e.color,i=e.color);var n=h&&((0,a.Am)(h)&&(0,a.Am)(i)?(0,a.Av)(h,i):h.toLocaleLowerCase()===i.toLocaleLowerCase()),c=w&&w({title:t,color:i,checked:!!n,style:(0,s.A)({},k,{background:i}),onClick:e=>A(i,e)});if(c)return(0,l.jsx)(o.Fragment,{children:c},r);var d=m.children&&o.isValidElement(m.children)?o.cloneElement(m.children,{color:i,checked:n}):null;return(0,l.jsx)("div",(0,s.A)({tabIndex:0,title:t,onClick:e=>A(i,e)},m,{children:d,style:(0,s.A)({},k,{background:i})}),r)}),j&&o.isValidElement(j)&&j]}))});c.displayName="Swatch";const d=c;t.d(r,["A",0,d])}}]);
//# sourceMappingURL=2953.84cba978.chunk.js.map