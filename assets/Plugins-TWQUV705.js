import{c as e}from"./rolldown-runtime-CY1IXT4p.js";import{c as t,i as n,j as r,l as i,n as a,s as o,t as s,u as c}from"./emotion-css.esm-CCwZ03vo.js";import{i as l,t as u}from"./react-D3MXj3B4.js";import{t as d}from"./PluginManagerFactory-D1yia8Ib.js";import{H as f}from"./vendor-CMCbMeP7.js";import{t as p}from"./useWebVitals-CBCYDall.js";var m=e(l(),1),h=e=>s`
    max-width: 1440px;
    padding: 10px;
    margin: 10px;
    width: 100%;
    display: -webkit-box;
    display: -webkit-flex;
    display: -ms-flexbox;
    display: flex;
    -webkit-flex: 1;
    -ms-flex: 1;
    flex: 1;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
    flex: 1;
    height: 100%;
    overflow: hidden;
    max-width: 1440px;
    align-self: center;
    .plugin-section {
        padding: 4px;
        font-size: 14px;
        color: ${e.contrast};
    }
    .page-header {
        border-bottom: 1px solid ${e.shadow};
        margin-bottom: 0.5em;
        padding: 1em 0.25em;
        display: flex;
        gap: 0.25em;
        align-items: baseline;
        h1 {
            font-size: 1.5em;
            color: ${e.contrast};
        }
        h3 {
            font-size: 1.25em;
            color: ${e.contrastNeutral};
        }
    }
    .cards-container {
        display: flex;
        flex-direction: row;
        flex: 1;
        gap: 1em;
    }
`,g=e=>s`
    padding: 10px;
    margin: 4px;
    background: ${e.shadow};
    border: 1px solid ${e.accentNeutral};
    color: ${e.contrast};
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    width: 350px;
    border-radius: 3px;
    height: fit-content;

    .image {
        display: flex;
        align-items: center;
    }

    .title {
        font-size: 16px;
        padding: 4px;
        align-self: flex-start;
        display: flex;
        align-items: center;
        width: 100%;
        .plugin-name {
            flex: 1;
            margin-left: 10px;
        }
        .switch {
            display: flex;
            align-items: center;
            justify-self: end;
        }
    }
    .text {
        font-size: 12px;
        padding: 4px;
        line-height: 1.5;
    }
    .icon {
        font-size: 60px;
        opacity: 0.25;
    }
`;s`
    display: flex;
    align-items: center;
    justify-content: space-between;
`;var _=e(u()),v=r(_.jsx(`path`,{d:`M10.5 4.5c.28 0 .5.22.5.5v2h6v6h2c.28 0 .5.22.5.5s-.22.5-.5.5h-2v6h-2.12c-.68-1.75-2.39-3-4.38-3s-3.7 1.25-4.38 3H4v-2.12c1.75-.68 3-2.39 3-4.38S5.76 9.8 4.01 9.12L4 7h6V5c0-.28.22-.5.5-.5m0-2C9.12 2.5 8 3.62 8 5H4c-1.1 0-1.99.9-1.99 2v3.8h.29c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-.3c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7v.3H17c1.1 0 2-.9 2-2v-4c1.38 0 2.5-1.12 2.5-2.5S20.38 11 19 11V7c0-1.1-.9-2-2-2h-4c0-1.38-1.12-2.5-2.5-2.5`}),`ExtensionOutlined`),y=e=>{let{name:n,active:r,section:i}=e,a=d(),[s,l]=m.useState(r),u=(e,t,n)=>{l(()=>!n),a.togglePlugin(e,t,!n)};return t(o,{children:t(c,{size:`small`,checked:s,onChange:()=>u(i,n,s),inputProps:{"aria-label":`controlled`}})})},b=e=>{let{theme:n,name:r,description:s,section:c,active:l,visible:u}=e;return u?t(o,{children:i(`div`,{className:a(g(n)),children:[i(`div`,{className:`title`,children:[t(`div`,{className:`image`,children:t(v,{className:`icon`})}),i(`div`,{className:`plugin-name`,children:[` `,r]}),t(`div`,{className:`switch`,children:t(y,{active:l,name:r,section:c})})]}),t(`div`,{className:`text`,children:s})]})}):t(o,{})},x=({components:e,section:r})=>{let i=f(e=>e.currentUser.role),a=m.useMemo(()=>e?.filter(e=>e.roles.includes(i)),[i,e]),[o,s]=m.useState(a);m.useEffect(()=>{if(i&&e){let t=e?.filter(e=>e.roles.includes(i));s(t)}},[i,e]);let c=n();return t(`div`,{style:{display:`flex`,gap:`.5em`},children:o?.length>0&&o?.map((e,n)=>t(b,{theme:c,name:e.name,active:e.active,visible:e.visible,section:r,description:e.description},n))})};function S(){let e=n();p({page:`Plugins`});let r=d(),[o]=m.useState(r.getAll()),s=m.useMemo(()=>Object.keys(o)?.length>0?Object.entries(o):[],[o]);return i(`div`,{className:a(h(e)),children:[i(`div`,{className:`page-header`,children:[t(`h1`,{children:`Plugins`}),t(`h3`,{children:`(need to reload page to activate)`})]}),t(`div`,{className:`cards-container`,children:s?.length>0&&s?.map(([e,n],r)=>t(x,{components:n,section:e},r))})]})}export{S as default};