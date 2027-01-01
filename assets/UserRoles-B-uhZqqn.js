import{c as e}from"./rolldown-runtime-CY1IXT4p.js";import{i as t,t as n}from"./react-D3MXj3B4.js";import{F as r,L as i,N as a,P as o,Q as s,U as c,X as l,Z as u,c as d,g as f,i as p,l as m,lt as h,n as g,s as _,t as v,u as y}from"./emotion-css.esm-IQfnehDB.js";import{H as b,Tt as x,V as S,z as C}from"./vendor-_6sURTLx.js";import{t as w}from"./actions-GzpIxyMi.js";var T=e(n()),E=a(T.jsx(`path`,{d:`M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z`}),`Person`);function D(e){return u(`MuiAvatar`,e)}l(`MuiAvatar`,[`root`,`colorDefault`,`circular`,`rounded`,`square`,`img`,`fallback`]);var O=e(t()),k=e(t(),1),A=e=>{let{classes:t,variant:n,colorDefault:r}=e;return c({root:[`root`,n,r&&`colorDefault`],img:[`img`],fallback:[`fallback`]},D,t)},j=i(`div`,{name:`MuiAvatar`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],n.colorDefault&&t.colorDefault]}})(r(({theme:e})=>({position:`relative`,display:`flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0,width:40,height:40,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(20),lineHeight:1,borderRadius:`50%`,overflow:`hidden`,userSelect:`none`,variants:[{props:{variant:`rounded`},style:{borderRadius:(e.vars||e).shape.borderRadius}},{props:{variant:`square`},style:{borderRadius:0}},{props:{colorDefault:!0},style:{color:(e.vars||e).palette.background.default,...e.vars?{backgroundColor:e.vars.palette.Avatar.defaultBg}:{backgroundColor:e.palette.grey[400],...e.applyStyles(`dark`,{backgroundColor:e.palette.grey[600]})}}}]}))),M=i(`img`,{name:`MuiAvatar`,slot:`Img`})({width:`100%`,height:`100%`,textAlign:`center`,objectFit:`cover`,color:`transparent`,textIndent:1e4}),N=i(E,{name:`MuiAvatar`,slot:`Fallback`})({width:`75%`,height:`75%`});function P({crossOrigin:e,referrerPolicy:t,src:n,srcSet:r}){let[i,a]=O.useState(!1);return O.useEffect(()=>{if(!n&&!r)return;a(!1);let i=!0,o=new Image;return o.onload=()=>{i&&a(`loaded`)},o.onerror=()=>{i&&a(`error`)},o.crossOrigin=e,o.referrerPolicy=t,o.src=n,r&&(o.srcset=r),()=>{i=!1}},[e,t,n,r]),i}var F=O.forwardRef(function(e,t){let n=o({props:e,name:`MuiAvatar`}),{alt:r,children:i,className:a,component:c=`div`,slots:l={},slotProps:u={},imgProps:d,sizes:p,src:m,srcSet:h,variant:g=`circular`,..._}=n,v=null,y={...n,component:c,variant:g},b=P({...d,...typeof u.img==`function`?u.img(y):u.img,src:m,srcSet:h}),x=m||h,S=x&&b!==`error`;y.colorDefault=!S,delete y.ownerState;let C=A(y),[w,E]=f(`root`,{ref:t,className:s(C.root,a),elementType:j,externalForwardedProps:{slots:l,slotProps:u,component:c,..._},ownerState:y}),[D,O]=f(`img`,{className:C.img,elementType:M,externalForwardedProps:{slots:l,slotProps:{img:{...d,...u.img}}},additionalProps:{alt:r,src:m,srcSet:h,sizes:p},ownerState:y}),[k,F]=f(`fallback`,{className:C.fallback,elementType:N,externalForwardedProps:{slots:l,slotProps:u},shouldForwardComponentProp:!0,ownerState:y});return v=S?T.jsx(D,{...O}):i||i===0?i:x&&r?r[0]:T.jsx(k,{...F}),T.jsx(w,{...E,children:v})}),I=a(T.jsx(`path`,{d:`M21.95 10.99c-1.79-.03-3.7-1.95-2.68-4.22-2.98 1-5.77-1.59-5.19-4.56C6.95.71 2 6.58 2 12c0 5.52 4.48 10 10 10 5.89 0 10.54-5.08 9.95-11.01M8.5 15c-.83 0-1.5-.67-1.5-1.5S7.67 12 8.5 12s1.5.67 1.5 1.5S9.33 15 8.5 15m2-5C9.67 10 9 9.33 9 8.5S9.67 7 10.5 7s1.5.67 1.5 1.5-.67 1.5-1.5 1.5m4.5 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1`}),`Cookie`),L={SUPER_ADMIN_ROLE:`superAdmin`,ADMIN_ROLE:`admin`,USER_ROLE:`user`,GUEST_ROLE:`guest`},R=`store_user`,z=()=>{let e=[];try{let t=localStorage.getItem(R);if(t&&typeof t==`string`){let n=JSON.parse(t);if(n&&n?.length>0)return e=n}return e}catch(t){return console.log(`Error on retrieving users from localstorage: `,t),e}},B=e=>{try{localStorage.setItem(R,JSON.stringify(e))}catch(e){console.log(`Error storing users data`,e)}},V=e=>v`
    background: ${e.background};
    padding: 10px;
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    .cont {
        display: flex;
        width: 100%;
        border-radius: 3px;
        max-width: 1280px;
        background: ${e.shadow};
        border: 1px solid ${e.accentNeutral};
        flex: 1;
        flex-direction: column;
    }
    .user-row {
        display: flex;
        align-items: center;
        margin: 5px;
        justify-content: space-between;
        border: 1px solid ${e.accentNeutral};
        padding: 10px;
        border-radius: 3px;
        height: 30px;

        p {
            color: ${e.contrast};
            font-size: 10px;
            letter-spacing: 1px;
            text-transform: uppercase;
            display: flex;
            align-items: center;
        }
        .avatar {
            color: ${e.contrast};
            font-size: 10px;
            letter-spacing: 1px;
            display: flex;
            align-items: center;
            gap: 4px;
            text-transform: uppercase;
        }

        select {
            margin-left: 4px;
            font-size: 12px;
            color: ${e.contrast};
            padding: 4px;
            border-radius: 3px;
            background: ${e.deep};
        }

        .user-role {
            display: flex;
            align-items: center;
            font-size: 10px;
            text-transform: uppercase;
            color: ${e.contrast};
            p {
                margin-left: 4px;
            }
        }

        .name-input {
            display: flex;
            align-items: center;
            padding: 4px;
            border: 1px solid ${e.accentNeutral};
            border-radius: 3px;
            background: ${e.deep};
            color: ${e.contrast};
            height: 26px;
            font-size: 12px;
        }

        .action-buttons {
            display: flex;
            align-items: center;
            gap: 4px;
            width: 80px;
            button {
                display: flex;
                align-items: center;
                flex: 1;
                background: ${e.shadow};
                border: 1px solid ${e.accentNeutral};
                border-radius: 3px;
                cursor: pointer;
                color: ${e.contrast};
                max-width: 25px;
                &:hover {
                    background: ${e.background};
                }
                .cookie-icon {
                    font-size: 15px;
                    color: ${e.contrast};
                }
            }
        }
    }
`,H=(e,t)=>v`
    padding: 4px;
    border-radius: 3px;
    font-size: 10px;
    text-transform: uppercase;
    color: ${t?e.primary:e.contrast} !important;
    color: ${e.deep};
    cursor: pointer;
    display: flex;
    align-items: center;
    border: 1px solid transparent;
    &:hover {
        border: 1px solid ${e.accentNeutral};
    }
    &:after {
        content: "";
        margin-left: 4px;
        display: flex;
        width: 10px;
        height: 10px;
        border-radius: 3px;
        background: ${t?e.primary:e.shadow};
        border: 1px solid ${e.primary};
    }
`,U=({name:e})=>d(F,{children:function(e){return e?.split(` `)?.map(e=>e[0]?.toUpperCase())?.slice(0,3)?.join(``)}(e)}),W=e=>{let{user:t,onUserAdd:n,onUserChange:r,onUserRemove:i,onUserCookie:a,onUserSelect:o}=e,{name:s,role:c,active:l,id:u}=t,f=c===L.SUPER_ADMIN_ROLE,_=p(),[v,b]=k.useState(!1);return m(`div`,{className:`user-row`,children:[v?d(`p`,{children:d(`input`,{className:`name-input`,value:s,onChange:e=>{let n=e?.target?.value;n.trim()===``&&(n=`Qryn ${c}`);let i={...t,name:h.sanitize(n)};r(e,i)},onKeyDown:e=>{e.key===`Enter`&&b(()=>!1)}})}):m(`div`,{onClick:()=>{f||b(e=>!e)},className:`avatar`,children:[d(U,{name:s}),d(`span`,{children:s})]}),m(`div`,{className:`user-role`,children:[`Role:`,` `,f?d(`p`,{children:`Super Admin`}):m(`select`,{onChange:e=>{let n=e?.target?.value,i={...t,role:n};r(e,i)},defaultValue:c,children:[d(`option`,{value:`user`,children:`User`}),d(`option`,{value:`admin`,children:`Admin`}),d(`option`,{value:`guest`,children:`Guest`})]})]}),m(`p`,{children:[`Active`,` `,!f&&d(y,{checked:l,size:`small`,inputProps:{"aria-label":`controlled`},onChange:e=>{let n=e?.target?.checked,i={...t,active:n};r(e,i)}})]}),m(`div`,{onClick:e=>o(e,t),className:g(H(_,t.selected)),children:[`Current User`,` `]}),m(`div`,{className:`action-buttons`,children:[d(`button`,{title:`generate cookie from user`,onClick:e=>a(e,t),children:d(I,{className:`cookie-icon`})}),d(`button`,{title:`add user`,onClick:n,children:`+`}),!f&&d(`button`,{title:`remove user`,onClick:e=>i(e,u),children:`-`})]})]})},G=()=>{let e=S(),t=b(e=>e.currentUser),n=k.useMemo(()=>z(),[]),[r,i]=k.useState(n?.length>0?n:[{id:x(),name:`Qryn Admin`,role:`superAdmin`,active:!0,selected:!0}]),[a,o]=C([`user-cookie`]),s=()=>{i(e=>{let t=[...e,{id:x(),name:`Qryn User`,role:`user`,active:!0,selected:!1}];return B(t),t})},c=(t,n)=>{t.preventDefault(),i(e=>{let t=[...e].map(e=>e.id===n.id?{...n,selected:!0}:{...e,selected:!1});return B(t),t}),e(w({...n,selected:!0}))},l=(e,t)=>{e.preventDefault();let n=[...r].filter(e=>e.id!==t);i(()=>(B(n),n))},u=(n,a)=>{n.preventDefault();let o=[...r].map(e=>e.id===a.id?a:e);a.id===t.id&&e(w(a)),i(()=>o),B(o)},f=(e,t)=>{e.preventDefault();try{o(`user-cookie`,btoa(JSON.stringify(t)))}catch(e){console.log(e,`Error on setting user cookie`)}};return d(_,{children:r?.length>0&&r.map((e,t)=>d(W,{user:e,onUserAdd:s,onUserChange:u,onUserRemove:l,onUserCookie:f,onUserSelect:c},t))})},K=()=>{let e=p();return d(`div`,{className:g(V(e)),children:d(`div`,{className:`cont`,children:d(G,{})})})};export{K as default,z as getUsersFromLocal,B as setLocalUsers};