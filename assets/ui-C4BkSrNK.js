import{c as e}from"./rolldown-runtime-CY1IXT4p.js";import{c as t,l as n,lt as r,n as i,ot as a,t as o,u as s}from"./emotion-css.esm-IQfnehDB.js";import{t as c}from"./Button-B2T0pVmK.js";import{i as l}from"./react-D3MXj3B4.js";var u=a.div`
    overflow-x: hidden;
    border-radius: 3px;
    background: ${({theme:e})=>e.background};
    color: ${({theme:e})=>e.contrast};
    width: 100%;
    height: 100%;
    overflow-y: auto;
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 100%;
    align-items: center;

    .cont {
        max-width: 1440px;
        padding: 10px;
        margin: 10px;
        width: 100%;
        background: ${({theme:e})=>e.shadow};
        display: flex;
        flex-direction: column;
        flex: 1;
        overflow-x: hidden;
    }
    .ds-header {
        padding: 10px;
        padding-bottom: 20px;
        font-size: 24px;
        display: flex;

        margin: 10px;
        justify-content: space-between;
        align-items: center;
        padding-left: 0px;
        .logo {
            margin-right: 10px;
        }
    }
    .ds-cont {
        margin-bottom: 10px;
        border: 1px solid ${({theme:e})=>e.accentNeutral};
        border-radius: 3px;
        color: ${({theme:e})=>e.contrast};
    }

    .ds-item {
        padding: 10px;
        //    margin-bottom: 10px;
        border-radius: 3px 3px 0px 0px;
        padding-bottom: 14px;
        display: flex;
        color: ${({theme:e})=>e.contrast};
        .logo {
            padding: 10px;
            padding-right: 20px;
            padding-left: 0px;
        }
        .ds-text {
            display: flex;
            flex-direction: column;
            flex: 1;
        }
        .ds-type {
            font-size: 18px;
            padding: 10px;
            padding-left: 0px;
            color: ${({theme:e})=>e.contrast};
        }
        small {
            font-size: 12px;
        }
        .setting-icon {
            justify-self: flex-end;
            cursor: pointer;
        }
        .ds-settings {
            background: ${({theme:e})=>e.shadow};
        }
    }
    .plugins-cont {
        display: flex;
        flex: 1;
        margin: 0px 10px;
        flex-direction: column;
        padding: 10px 20px;
        border: 1px solid ${({theme:e})=>e.accentNeutral};
        border-radius: 3px;
        height: fit-content;
        .title {
            font-size: 14px;
            padding: 10px 0px;
        }
    }
`,d=a.div`
    color: ${({theme:e})=>e.contrast};
    display: flex;
    align-items: center;
    font-size: 12px;
    padding: 0px 10px;
    //flex: 0;
    white-space: nowrap;
    ${({width:e})=>e===null?``:`width:${e}px;`}
    border-radius: 3px 0px 0px 3px;
    display: flex;
    align-items: center;
    height: 26px;
`,f=a.input`
    display: flex;
    flex: 1;
    background: ${({theme:e})=>e.deep};
    color: ${({theme:e})=>e.contrast};
    border: 1px solid
        ${({error:e,theme:t})=>e?`#b62c14`:t.accentNeutral};
    border-radius: 3px;
    justify-self: flex-end;
    height: 26px;
    padding-left: 8px;
`,p=a.textarea`
    display: flex;
    flex: 1;
    background: ${({theme:e})=>e.deep};
    color: ${({theme:e})=>e.contrast};
    border: 1px solid ${({theme:e})=>e.accentNeutral};
    border-radius: 3px;
    justify-self: flex-end;
    padding-left: 8px;
`,m=a.div`
    display: flex;
    flex-direction: row;
    margin-top: 5px;
    align-items: center;
    ${({width:e})=>e&&e===`normal`?``:`flex:1;`}
    //flex: 1;
    select {
        background: ${({theme:e})=>e.deep};
        color: ${({theme:e})=>e.contrast};
        border: 1px solid ${({theme:e})=>e.accentNeutral};
        border-radius: 3px;
        font-size: 12px;
        height: 30px;
        display: flex;
        align-items: center;
        padding: 1px 2px 1px 8px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        option {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
    }
`,h=a.div`
    display: flex;
    margin: 15px 0px;
    margin-left: 14px;
    flex-wrap: wrap;
    align-items: center;
    flex: 1;
    &.internal {
        max-width: 400px;
    }
`;a.div`
    display: flex;
    margin: 15px 0px;
    margin-left: 14px;
    align-items: center;
`;var g=a.div`
    padding: 10px;
`,_=a.div`
    margin: 10px 0px;
    padding-bottom: 10px;
    border-bottom: 1px solid ${({theme:e})=>e.background};
`,v=a.div`
    padding: 10px;
    border-bottom: 1px solid ${({theme:e})=>e.shadow};
    border-radius: 3px;
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;
    .edit-buttons {
        display: flex;
        align-items: center;
        &:disabled {
            display: none;
        }
    }
`,y=a.div`
    padding: 10px;
    border-radius: 0px 0px 3px 3px;
    border-top: 1px solid ${({theme:e})=>e.accentNeutral};
`,b=a(c)`
    background: ${({primary:e,theme:t})=>e?t.primary:t.neutral};

    border: 1px solid ${({theme:e})=>e.accentNeutral};
    color: ${({primary:e,theme:t})=>e?t.maxContrast:t.contrast};
    margin-left: 5px;
    transition: 0.25s all;
    justify-content: center;
    padding: 3px 12px;
    height: 26px;
    display: flex;
    &:hover {
        background: ${({theme:e,disabled:t})=>t?e.neutral:e.primaryLight};
        color: ${({primary:e,theme:t})=>e?t.contrast:t.maxContrast};
    }
    &:disabled {
        background: ${({theme:e})=>e.neutral};
        border: 1px solid ${({theme:e})=>e.accentNeutral};
        cursor: not-allowed;
        color: ${({theme:e})=>e.contrast};
    }
    @media screen and (max-width: 1070px) {
        display: flex;

        margin: 0;
    }
`,x=e=>{let{value:n,onClick:r,primary:i,title:a,disabled:o}=e;return t(b,{disabled:o,title:a,onClick:r,primary:i,children:n})},S=e=>{let{value:i,label:a,onChange:o,locked:s,type:c,placeholder:l,error:u,labelWidth:p}=e;return n(m,{children:[t(d,{width:p||null,children:a}),t(f,{className:`ds-input`,disabled:s,error:u||!1,onChange:o,type:c,value:r.sanitize(i),placeholder:l})]})},C=e(l(),1),w=e=>o`
    display: flex;
    min-width: 100px;
    flex: ${+!!e};
    -ms-flex: ${+!!e};
`,T=({value:e,locked:a,onChange:o,opts:s,label:c,labelWidth:l,name:u,fullWidth:f,width:p})=>{let[h,g]=C.useState(``),_=C.useRef(null),v=C.useMemo(()=>s&&s[0]&&typeof s[0]==`string`?s?.map(e=>({value:e,name:e})):s,[s]);return C.useEffect(()=>{let t=v?.find(t=>t.name===e)?.value;t&&_?.current?.value!==t&&(g(t),_.current.value=t)},[e]),n(m,{width:p,children:[c?.length>0&&t(d,{width:l||null,children:c}),t(`select`,{ref:_,className:i(w(f)),disabled:a,defaultValue:r.sanitize(h),onChange:e=>o(e,u),children:v?.map((e,n)=>t(`option`,{value:r.sanitize(e.value),children:e.name},n))})]})},E=e=>{let{value:r,onChange:i,locked:a,label:o}=e;return n(m,{children:[t(d,{children:o}),t(s,{disabled:a,size:`small`,checked:r,onChange:i})]})};export{y as a,m as c,u as d,v as f,x as i,d as l,T as n,h as o,p,S as r,g as s,E as t,_ as u};