import{F as l,G as n,am as b,r as x,H as $,I as z,j as B,aj as I,aq as m}from"./index-CZc1KQV4.js";import{a as M,g as _,s as U,b as w,d as S}from"./Typography-P4MkTCQi.js";import{b as j}from"./Modal-Bpeudcen.js";function N(o){return String(o).match(/[\d.\-+]*\s*(.*)/)[1]||""}function A(o){return parseFloat(o)}function F(o){return _("MuiIconButton",o)}const O=M("MuiIconButton",["root","disabled","colorInherit","colorPrimary","colorSecondary","colorError","colorInfo","colorSuccess","colorWarning","edgeStart","edgeEnd","sizeSmall","sizeMedium","sizeLarge"]),T=["edge","children","className","color","disabled","disableFocusRipple","size"],E=o=>{const{classes:t,disabled:a,color:e,edge:i,size:s}=o,r={root:["root",a&&"disabled",e!=="default"&&`color${l(e)}`,i&&`edge${l(i)}`,`size${l(s)}`]};return S(r,F,t)},X=U(j,{name:"MuiIconButton",slot:"Root",overridesResolver:(o,t)=>{const{ownerState:a}=o;return[t.root,a.color!=="default"&&t[`color${l(a.color)}`],a.edge&&t[`edge${l(a.edge)}`],t[`size${l(a.size)}`]]}})(({theme:o,ownerState:t})=>n({textAlign:"center",flex:"0 0 auto",fontSize:o.typography.pxToRem(24),padding:8,borderRadius:"50%",overflow:"visible",color:(o.vars||o).palette.action.active,transition:o.transitions.create("background-color",{duration:o.transitions.duration.shortest})},!t.disableRipple&&{"&:hover":{backgroundColor:o.vars?`rgba(${o.vars.palette.action.activeChannel} / ${o.vars.palette.action.hoverOpacity})`:b(o.palette.action.active,o.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:"transparent"}}},t.edge==="start"&&{marginLeft:t.size==="small"?-3:-12},t.edge==="end"&&{marginRight:t.size==="small"?-3:-12}),({theme:o,ownerState:t})=>{var a;const e=(a=(o.vars||o).palette)==null?void 0:a[t.color];return n({},t.color==="inherit"&&{color:"inherit"},t.color!=="inherit"&&t.color!=="default"&&n({color:e==null?void 0:e.main},!t.disableRipple&&{"&:hover":n({},e&&{backgroundColor:o.vars?`rgba(${e.mainChannel} / ${o.vars.palette.action.hoverOpacity})`:b(e.main,o.palette.action.hoverOpacity)},{"@media (hover: none)":{backgroundColor:"transparent"}})}),t.size==="small"&&{padding:5,fontSize:o.typography.pxToRem(18)},t.size==="large"&&{padding:12,fontSize:o.typography.pxToRem(28)},{[`&.${O.disabled}`]:{backgroundColor:"transparent",color:(o.vars||o).palette.action.disabled}})}),L=x.forwardRef(function(t,a){const e=$({props:t,name:"MuiIconButton"}),{edge:i=!1,children:s,className:r,color:d="default",disabled:u=!1,disableFocusRipple:p=!1,size:f="medium"}=e,g=z(e,T),c=n({},e,{edge:i,color:d,disabled:u,disableFocusRipple:p,size:f}),v=E(c);return B.jsx(X,n({className:w(v.root,r),centerRipple:!0,focusRipple:!p,disabled:u,ref:a,ownerState:c},g,{children:s}))}),Y=L;function P(o){return _("MuiSkeleton",o)}M("MuiSkeleton",["root","text","rectangular","rounded","circular","pulse","wave","withChildren","fitContent","heightAuto"]);const W=["animation","className","component","height","style","variant","width"];let h=o=>o,C,y,R,k;const K=o=>{const{classes:t,variant:a,animation:e,hasChildren:i,width:s,height:r}=o;return S({root:["root",a,e,i&&"withChildren",i&&!s&&"fitContent",i&&!r&&"heightAuto"]},P,t)},q=I(C||(C=h`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`)),G=I(y||(y=h`
  0% {
    transform: translateX(-100%);
  }

  50% {
    /* +0.5s of delay between each loop */
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
`)),H=U("span",{name:"MuiSkeleton",slot:"Root",overridesResolver:(o,t)=>{const{ownerState:a}=o;return[t.root,t[a.variant],a.animation!==!1&&t[a.animation],a.hasChildren&&t.withChildren,a.hasChildren&&!a.width&&t.fitContent,a.hasChildren&&!a.height&&t.heightAuto]}})(({theme:o,ownerState:t})=>{const a=N(o.shape.borderRadius)||"px",e=A(o.shape.borderRadius);return n({display:"block",backgroundColor:o.vars?o.vars.palette.Skeleton.bg:b(o.palette.text.primary,o.palette.mode==="light"?.11:.13),height:"1.2em"},t.variant==="text"&&{marginTop:0,marginBottom:0,height:"auto",transformOrigin:"0 55%",transform:"scale(1, 0.60)",borderRadius:`${e}${a}/${Math.round(e/.6*10)/10}${a}`,"&:empty:before":{content:'"\\00a0"'}},t.variant==="circular"&&{borderRadius:"50%"},t.variant==="rounded"&&{borderRadius:(o.vars||o).shape.borderRadius},t.hasChildren&&{"& > *":{visibility:"hidden"}},t.hasChildren&&!t.width&&{maxWidth:"fit-content"},t.hasChildren&&!t.height&&{height:"auto"})},({ownerState:o})=>o.animation==="pulse"&&m(R||(R=h`
      animation: ${0} 2s ease-in-out 0.5s infinite;
    `),q),({ownerState:o,theme:t})=>o.animation==="wave"&&m(k||(k=h`
      position: relative;
      overflow: hidden;

      /* Fix bug in Safari https://bugs.webkit.org/show_bug.cgi?id=68196 */
      -webkit-mask-image: -webkit-radial-gradient(white, black);

      &::after {
        animation: ${0} 2s linear 0.5s infinite;
        background: linear-gradient(
          90deg,
          transparent,
          ${0},
          transparent
        );
        content: '';
        position: absolute;
        transform: translateX(-100%); /* Avoid flash during server-side hydration */
        bottom: 0;
        left: 0;
        right: 0;
        top: 0;
      }
    `),G,(t.vars||t).palette.action.hover)),V=x.forwardRef(function(t,a){const e=$({props:t,name:"MuiSkeleton"}),{animation:i="pulse",className:s,component:r="span",height:d,style:u,variant:p="text",width:f}=e,g=z(e,W),c=n({},e,{animation:i,component:r,variant:p,hasChildren:!!g.children}),v=K(c);return B.jsx(H,n({as:r,ref:a,className:w(v.root,s),ownerState:c},g,{style:n({width:f,height:d},u)}))}),Z=V;export{Y as M,Z as S};
