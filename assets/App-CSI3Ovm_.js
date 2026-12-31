import{c as e}from"./rolldown-runtime-CY1IXT4p.js";import{F as t,M as n,N as r,V as i,X as a,c as o,i as s,it as c,j as l,l as u,n as d,s as f,t as p}from"./emotion-css.esm-Bk0M3n2v.js";import{Z as m,et as h,i as g,it as _,m as v,n as y,ot as b,r as ee,t as x,tt as S,u as C,ut as w}from"./consts-D0SQHch9.js";import{i as T,t as E}from"./react-D3MXj3B4.js";import{n as D,p as O}from"./DeleteOutlineOutlined-FJ_p6FmD.js";import{H as k,V as A}from"./vendor-DxV-XBXS.js";import{a as j,c as M,r as N,y as P}from"./Button-CcUgQmrp.js";import{a as F}from"./store-CMdXRfts.js";import{t as I}from"./notifications-kgQqExxC.js";import{t as L}from"./useWebVitals-B21MvKFJ.js";var R=e(T()),z=e(T(),1),B=e(E()),V=e=>{let{absolute:t,children:n,classes:r,flexItem:a,light:o,orientation:s,textAlign:c,variant:l}=e;return i({root:[`root`,t&&`absolute`,l,o&&`light`,s===`vertical`&&`vertical`,a&&`flexItem`,n&&`withChildren`,n&&s===`vertical`&&`withChildrenVertical`,c===`right`&&s!==`vertical`&&`textAlignRight`,c===`left`&&s!==`vertical`&&`textAlignLeft`],wrapper:[`wrapper`,s===`vertical`&&`wrapperVertical`]},_,r)},H=t(`div`,{name:`MuiDivider`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,n.absolute&&t.absolute,t[n.variant],n.light&&t.light,n.orientation===`vertical`&&t.vertical,n.flexItem&&t.flexItem,n.children&&t.withChildren,n.children&&n.orientation===`vertical`&&t.withChildrenVertical,n.textAlign===`right`&&n.orientation!==`vertical`&&t.textAlignRight,n.textAlign===`left`&&n.orientation!==`vertical`&&t.textAlignLeft]}})(r(({theme:e})=>({margin:0,flexShrink:0,borderWidth:0,borderStyle:`solid`,borderColor:(e.vars||e).palette.divider,borderBottomWidth:`thin`,variants:[{props:{absolute:!0},style:{position:`absolute`,bottom:0,left:0,width:`100%`}},{props:{light:!0},style:{borderColor:e.alpha((e.vars||e).palette.divider,.08)}},{props:{variant:`inset`},style:{marginLeft:72}},{props:{variant:`middle`,orientation:`horizontal`},style:{marginLeft:e.spacing(2),marginRight:e.spacing(2)}},{props:{variant:`middle`,orientation:`vertical`},style:{marginTop:e.spacing(1),marginBottom:e.spacing(1)}},{props:{orientation:`vertical`},style:{height:`100%`,borderBottomWidth:0,borderRightWidth:`thin`}},{props:{flexItem:!0},style:{alignSelf:`stretch`,height:`auto`}},{props:({ownerState:e})=>!!e.children,style:{display:`flex`,textAlign:`center`,border:0,borderTopStyle:`solid`,borderLeftStyle:`solid`,"&::before, &::after":{content:`""`,alignSelf:`center`}}},{props:({ownerState:e})=>e.children&&e.orientation!==`vertical`,style:{"&::before, &::after":{width:`100%`,borderTop:`thin solid ${(e.vars||e).palette.divider}`,borderTopStyle:`inherit`}}},{props:({ownerState:e})=>e.orientation===`vertical`&&e.children,style:{flexDirection:`column`,"&::before, &::after":{height:`100%`,borderLeft:`thin solid ${(e.vars||e).palette.divider}`,borderLeftStyle:`inherit`}}},{props:({ownerState:e})=>e.textAlign===`right`&&e.orientation!==`vertical`,style:{"&::before":{width:`90%`},"&::after":{width:`10%`}}},{props:({ownerState:e})=>e.textAlign===`left`&&e.orientation!==`vertical`,style:{"&::before":{width:`10%`},"&::after":{width:`90%`}}}]}))),U=t(`span`,{name:`MuiDivider`,slot:`Wrapper`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.wrapper,n.orientation===`vertical`&&t.wrapperVertical]}})(r(({theme:e})=>({display:`inline-block`,paddingLeft:`calc(${e.spacing(1)} * 1.2)`,paddingRight:`calc(${e.spacing(1)} * 1.2)`,whiteSpace:`nowrap`,variants:[{props:{orientation:`vertical`},style:{paddingTop:`calc(${e.spacing(1)} * 1.2)`,paddingBottom:`calc(${e.spacing(1)} * 1.2)`}}]}))),W=R.forwardRef(function(e,t){let r=n({props:e,name:`MuiDivider`}),{absolute:i=!1,children:o,className:s,orientation:c=`horizontal`,component:l=o||c===`vertical`?`div`:`hr`,flexItem:u=!1,light:d=!1,role:f=l===`hr`?void 0:`separator`,textAlign:p=`center`,variant:m=`fullWidth`,...h}=r,g={...r,absolute:i,component:l,flexItem:u,light:d,orientation:c,role:f,textAlign:p,variant:m},_=V(g);return B.jsx(H,{as:l,className:a(_.root,s),role:f,ref:t,ownerState:g,"aria-orientation":f===`separator`&&(l!==`hr`||c===`vertical`)?c:void 0,...h,children:o?B.jsx(U,{className:_.wrapper,ownerState:g,children:o}):null})});W&&(W.muiSkipListHighlight=!0);var G=l(B.jsx(`path`,{d:`M19.3 16.9c.4-.7.7-1.5.7-2.4 0-2.5-2-4.5-4.5-4.5S11 12 11 14.5s2 4.5 4.5 4.5c.9 0 1.7-.3 2.4-.7l3.2 3.2 1.4-1.4zm-3.8.1c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5M12 20v2C6.48 22 2 17.52 2 12S6.48 2 12 2c4.84 0 8.87 3.44 9.8 8h-2.07c-.64-2.46-2.4-4.47-4.73-5.41V5c0 1.1-.9 2-2 2h-2v2c0 .55-.45 1-1 1H8v2h2v3H9l-4.79-4.79C4.08 10.79 4 11.38 4 12c0 4.41 3.59 8 8 8`}),`TravelExplore`),K=l(B.jsx(`path`,{d:`M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11`}),`Extension`),q=l(B.jsx(`path`,{d:`M12 5.9c1.16 0 2.1.94 2.1 2.1s-.94 2.1-2.1 2.1S9.9 9.16 9.9 8s.94-2.1 2.1-2.1m0 9c2.97 0 6.1 1.46 6.1 2.1v1.1H5.9V17c0-.64 3.13-2.1 6.1-2.1M12 4C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m0 9c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4`}),`PersonOutlineOutlined`),J=l(B.jsx(`path`,{d:`M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z`}),`Storage`);function Y(e){let{c:t}=e,n=A(),r=F(),{hash:i}=M(),a=`Link Copied To Clipboard`;return u(h,{onClick:function(){n(w(!0)),setTimeout(()=>{if(navigator?.clipboard&&window.isSecureContext)navigator?.clipboard?.writeText(window.location.href).then(function(){let e=r.add(i,{data:{href:window.location.href},description:`From Shared URL`},10);n(y(e)),n(P({type:x.success,message:a}))},function(e){console.log(`error on copy`,e)});else{let e=document.createElement(`textarea`);return e.value=window.location.href,e.style.position=`fixed`,e.style.left=`-999999px`,e.style.top=`-999999px`,document.body.appendChild(e),e.focus(),e.select(),new Promise((t,o)=>{let s=r.add(i,{data:window.location.href,description:`From Shared URL`},10);n(y(s)),document.execCommand(`copy`)?t():o(),e.remove(),n(P({type:x.success,message:a}))})}},200)},disabled:!1,style:{fontSize:`12px`},children:[` `,o(ee,{fontSize:`small`,className:t}),o(`span`,{children:`Copy Link`})]})}var X=l(B.jsx(`path`,{d:`M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z`}),`Menu`);c.button`
    border: none;
    background: ${e=>e.theme.neutral};
    border: 1px solid ${e=>e.theme.accentNeutral};
    color: ${e=>e.theme.contrast};
    padding: 3px 12px;
    border-radius: 3px;
    font-size: 12px;
    cursor: pointer;
    user-select: none;
    line-height: 20px;
    display: flex;
    align-items: center;
    margin-left: 10px;
    height: 26px;
`;var Z=e=>({color:`${e.contrast}`,overflow:`visible`,fontSize:`12px`,background:`${e.shadow}`,border:`1px solid ${e.accentNeutral}`,mt:1.5,"& .MuiAvatar-root":{width:32,height:32,ml:-.5,mr:1},"&:before":{content:`""`,display:`block`,position:`absolute`,top:0,right:14,width:10,height:10,borderLeft:`1px solid ${e.accentNeutral}`,borderTop:`1px solid ${e.accentNeutral}`,bgcolor:`${e.shadow}`,transform:`translateY(-50%) rotate(45deg)`,zIndex:0},"& .icon":{fontSize:`16px`,marginRight:`4px`,color:`${e.contrast}`},"& .item":{fontSize:`12px`,color:`${e.contrast}`}}),Q=e=>({display:`flex`,justifyContent:`center`,alignItems:`center`,marginLeft:2,paddingLeft:0,cursor:`pointer`,paddingRight:0,width:`30px`,height:`30px`,background:`none`,borderRadius:`3px`,color:`${e.accentNeutral}`,border:`1px solid ${e.accentNeutral}`});function te(){let{key:e}=M(),t=k(e=>e.showDataSourceSetting),n=k(e=>e.currentUser.role),r=A(),i=s(),[a,c]=z.useState(null),l=z.useMemo(()=>!!a,[a]),[d,p]=z.useState(n||`superAdmin`);z.useEffect(()=>{p(n)},[n]),z.useEffect(()=>{_()},[e]);let g=e=>{e.stopPropagation(),e.preventDefault(),c(()=>e.currentTarget)},_=e=>{e?.stopPropagation(),e?.preventDefault(),c(()=>void 0)};return u(f,{children:[o(b,{sx:{display:`flex`,alignItems:`center`,textAlign:`center`},children:o(D,{title:`Settings`,children:o(`button`,{onClick:g,style:Q(i),"aria-controls":l?`account-menu`:void 0,"aria-haspopup":`true`,"aria-expanded":l?`true`:void 0,children:o(X,{style:{width:`14px`,height:`14px`}})})})}),u(S,{id:`account-menu`,anchorEl:a,open:l,onClose:_,onClick:g,PaperProps:{elevation:0,sx:Z(i)},TransitionComponent:O,transformOrigin:{horizontal:`right`,vertical:`top`},anchorOrigin:{horizontal:`right`,vertical:`top`},children:[o(Y,{c:`icon`}),o(W,{}),u(h,{onClick:()=>{_(),r(v(!0))},className:`item`,children:[o(m,{className:`icon`}),` General Settings`]}),o(W,{}),o(N,{to:``,children:u(h,{className:`item`,children:[o(G,{className:`icon`}),`Search`]})}),o(N,{to:`/plugins`,children:u(h,{className:`item`,children:[o(K,{className:`icon`}),`Plugins`]})}),o(N,{to:`/users`,children:u(h,{className:`item`,children:[o(q,{className:`icon`}),`Users`]})}),t&&(d===`admin`||d===`superAdmin`)&&o(N,{to:`datasources`,children:u(h,{className:`item`,children:[o(J,{className:`icon`}),`Datasources`]})})]})]})}var ne=new URL(`qryn-logo-Ch2-Iq6y.png`,import.meta.url).href,re=()=>{let e=M().pathname.split(`/`).map((e,t)=>e===``&&t===0?{name:`home`,link:``}:{name:`/${e}`,link:e});return o(f,{children:e.map(({name:e,link:t},n)=>o(`a`,{href:t,className:`bread-link`,children:e},n))})},ie=e=>p`
    background: ${e.shadow};
    height: 30px;
    padding: 4px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid ${e.accentNeutral};
    .logo-section {
        padding-top: 4px;
        margin: 0;
        .version {
            color: ${e.contrast};
            font-size: 10px;
            margin-left: 5px;
            margin-top: 4px;
        }
        .path {
            color: ${e.contrast};

            margin-top: 4px;
            margin-left: 20px;
            flex: 1;
            font-weight: bold;
            text-transform: uppercase;
            font-size: 10px;
            letter-spacing: 1px;
            .bread-link {
                cursor: pointer;
                &:hover {
                    color: ${e.primary};
                }
            }
        }
    }
`,ae=()=>{let e=s();return u(`div`,{className:d(ie(e)),children:[u(`div`,{className:`logo-section`,children:[o(`img`,{src:ne,style:{height:`20px`},alt:`Qryn View`,height:`20px`,className:`logo`}),o(`p`,{className:`version`,children:`3.6.13`}),o(`p`,{className:`path`,children:o(re,{})})]}),o(`div`,{style:{display:`flex`,alignItems:`center`},children:o(g,{section:`Status Bar`,localProps:e})}),o(te,{})]})},$=e=>p`
    background: ${e.background};
    display: flex;
    flex-direction: column;
    height: 100vh;
    flex: 1;
`;function oe(){let e=s(),t=k(e=>e.settingsDialogOpen);return L({page:`App`}),u(`div`,{className:d($(e)),children:[o(ae,{}),o(j,{}),o(I,{}),o(C,{open:t})]})}export{$ as MainAppStyles,oe as default};