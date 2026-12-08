"use strict";var v=Object.defineProperty;var de=Object.getOwnPropertyDescriptor;var pe=Object.getOwnPropertyNames;var fe=Object.prototype.hasOwnProperty;var ge=(e,t)=>{for(var r in t)v(e,r,{get:t[r],enumerable:!0})},me=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of pe(t))!fe.call(e,i)&&i!==r&&v(e,i,{get:()=>t[i],enumerable:!(n=de(t,i))||n.enumerable});return e};var he=e=>me(v({},"__esModule",{value:!0}),e);var Fe={};ge(Fe,{default:()=>ue});module.exports=he(Fe);var d=require("@raycast/api"),le=require("react");var j=require("@raycast/utils"),H=require("react");var l=require("fs"),Q=require("os"),h=require("path");var U=require("@raycast/api"),N=require("child_process"),b=require("fs"),I=require("os"),c=require("path");function we(e){try{return(0,b.statSync)(e).isFile()}catch{return!1}}var m=process.platform==="win32",ye="net.imput.helium",be=[(0,c.join)("imput","Helium"),"Helium"],Te=["chrome.exe","helium.exe"],Se=["HKCU\\Software\\Clients\\StartMenuInternet","HKLM\\Software\\Clients\\StartMenuInternet"];function B(){let{heliumPath:e}=(0,U.getPreferenceValues)(),t=e?.trim();return t||void 0}function M(){return(0,U.getPreferenceValues)().userDataPath?.trim()||void 0}function $(e=process.env,t=(0,I.homedir)()){return F([e.LOCALAPPDATA,(0,c.join)(t,"AppData","Local"),e.PROGRAMFILES,e["PROGRAMFILES(X86)"]])}function Ae(e=process.env,t=(0,I.homedir)()){return F([(0,c.join)(t,"AppData","Local"),e.LOCALAPPDATA,e.PROGRAMFILES,e["PROGRAMFILES(X86)"]])}function F(e){let t=e.filter(r=>!!r).flatMap(r=>be.map(n=>(0,c.join)(r,n)));return[...new Set(t)]}function q(e=Pe){for(let t of Se)for(let r of xe(e(t)))if((0,b.existsSync)(r))return r}function Pe(e){try{return(0,N.execFileSync)("reg",["query",e,"/s"],{encoding:"utf8",stdio:["ignore","pipe","ignore"],timeout:3e3})}catch{return""}}function xe(e){let t=[],r=!1;for(let n of e.split(/\r?\n/)){if(/^HKEY_/.test(n)){r=/StartMenuInternet\\Helium/i.test(n)&&/\\shell\\open\\command$/i.test(n);continue}if(!r)continue;let i=n.split(/REG_SZ\s+/)[1]?.trim();if(!i)continue;let o=i.match(/^"([^"]+)"/);t.push(o?o[1]:i.split(/\s+/)[0])}return t}function W(e={}){let t="override"in e?e.override:B();if(t&&we(t))return t;for(let n of $(e.env,e.home))for(let i of Te){let o=(0,c.join)(n,"Application",i);if((0,b.existsSync)(o))return o}return(e.registryLookup??(()=>q()))()}var R;function L(){return R||(R={value:W()}),R.value}function G(){let e=L();if(!e)throw console.error("[Helium] Executable not found. Probed:",{preference:B(),localAppData:process.env.LOCALAPPDATA,roots:$(),registry:q()}),new Error("Helium was not found. Checked the standard install locations and the Windows registry. If Helium is installed elsewhere (for example a portable build), set its full path to chrome.exe in this extension's preferences.");return e}function K(){return m?L():B()??ye}function x(e={}){let t="userDataPath"in e?e.userDataPath?.trim():M();if(t){try{if((0,b.statSync)(t).isDirectory())return t}catch{}throw new Error("The User Data Directory preference must point to an existing Helium User Data folder.")}let r=e.env??process.env,n="override"in e||e.env?W(e):L(),i=[];n&&i.push((0,c.join)((0,c.dirname)((0,c.dirname)(n)),"User Data"));for(let s of Ae(r,e.home))i.push((0,c.join)(s,"User Data"));let o=i.find(s=>(0,b.existsSync)(s));return o||i[0]}var ke=(0,h.join)("Library","Application Support","net.imput.helium");var k={name:"DuckDuckGo",keyword:"duckduckgo.com",searchUrl:"https://duckduckgo.com/?q={searchTerms}",suggestionsUrl:"https://duckduckgo.com/ac/?q={searchTerms}&type=list"};function O(e=(0,Q.homedir)()){return m?x()??(0,h.join)(e,"AppData","Local","imput","Helium","User Data"):(0,h.join)(e,ke)}function He(e,t=O()){for(let r of Ee(t)){let n=(0,h.join)(t,r,e);if((0,l.existsSync)(n))return n}}function Ee(e=O()){let t=new Set,r=Ce((0,h.join)(e,"Local State")),n=_(_(r)?.profile),i=ve(n?.last_used);i&&t.add(i);for(let s of Re(n?.last_active_profiles))t.add(s);let o=_(n?.info_cache);if(o)for(let s of Object.keys(o))t.add(s);t.add("Default");try{for(let s of(0,l.readdirSync)(e)){let g=(0,h.join)(e,s);(0,l.statSync)(g).isDirectory()&&(0,l.existsSync)((0,h.join)(g,"Preferences"))&&t.add(s)}}catch{}return[...t]}function V(e=O()){return He("History",e)}function Ce(e){if(!(!e||!(0,l.existsSync)(e)))try{return JSON.parse((0,l.readFileSync)(e,"utf8"))}catch{return}}function _(e){return e&&typeof e=="object"&&!Array.isArray(e)?e:void 0}function ve(e){return typeof e=="string"?e:void 0}function Re(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function Ue(e=10){return`
    SELECT
      id,
      url,
      title,
      datetime(last_visit_time / 1000000 + (strftime('%s', '1601-01-01')), 'unixepoch', 'localtime') AS lastVisitedAt
    FROM urls
    ORDER BY last_visit_time DESC
    LIMIT ${e};
  `}function Ie(e,t=25){let r=e.trim().split(/\s+/).filter(o=>o.length>0).map(o=>o.replace(/'/g,"''")),n="";return r.length>0&&(n=`WHERE ${r.map(s=>`(url LIKE '%${s}%' OR title LIKE '%${s}%')`).join(" AND ")}`),`
    SELECT
      id,
      url,
      title,
      datetime(last_visit_time / 1000000 + (strftime('%s', '1601-01-01')), 'unixepoch', 'localtime') AS lastVisitedAt
    FROM urls
    ${n}
    GROUP BY url
    ORDER BY last_visit_time DESC
    LIMIT ${t};
  `}function z(e,t=25){let r=(0,H.useMemo)(()=>V(),[]),n=!!r,i=r??__filename,o=(0,H.useMemo)(()=>n?!e||e.trim().length===0?Ue(t):Ie(e,t):"",[e,t,n]),{data:s,isLoading:g,permissionView:T,revalidate:P}=(0,j.useSQL)(i,o,{execute:n&&o.trim().length>0,onError(y){console.error("[Helium] History search unavailable:",y)}});return{data:(0,H.useMemo)(()=>s?s.map(y=>({id:`history-${y.id}`,url:y.url,title:y.title||y.url,lastVisitedAt:y.lastVisitedAt})):[],[s]),isLoading:n?g:!1,isAvailable:n,permissionView:T,revalidate:P}}var f=require("@raycast/api"),ae=require("@raycast/utils");var E=require("@chrismessina/raycast-kit"),re=require("@chrismessina/raycast-kit/plural"),a=require("@raycast/api");var J=require("@raycast/utils");async function Y(e){let t=e.replace(/\\/g,"\\\\").replace(/"/g,'\\"'),r=`
    tell application "Helium"
      if not running then
        activate
        delay 1
      end if

      set winExists to false
      repeat with w in every window
        if index of w is 1 then
          set winExists to true
          exit repeat
        end if
      end repeat

      if not winExists then
        make new window
        activate
        try
          set URL of active tab of window 1 to "${t}"
        on error
          tell window 1
            set newTab to make new tab with properties {URL:"${t}"}
          end tell
        end try
      else
        activate

        tell window 1
          set newTab to make new tab with properties {URL:"${t}"}
        end tell
      end if
    end tell
    return true
  `;await(0,J.runAppleScript)(r)}var X=require("child_process"),Z=require("fs");function Le(e){let t=G(),r=x(),n=r&&(0,Z.existsSync)(r)?[`--user-data-dir=${r}`]:[];return new Promise((i,o)=>{let s=(0,X.spawn)(t,[...n,...e],{detached:!0,stdio:"ignore",windowsHide:!1});s.once("error",g=>o(new Error(`Could not start Helium at ${t}: ${g.message}`))),s.once("spawn",()=>{s.unref(),i()})})}async function ee(e){await Le([e])}async function te(e){return m?ee(e):Y(e)}var Oe=require("@chrismessina/raycast-kit"),D=require("@raycast/api");function u(e,t,r){return{macOS:{modifiers:e,key:r},Windows:{modifiers:t,key:r}}}var S={newTab:u(["cmd"],["ctrl"],"n"),closeTab:u(["cmd","shift"],["ctrl","shift"],"w"),deduplicateTabs:u(["cmd","shift","ctrl"],["ctrl","shift","alt"],"w"),openInNewTab:u(["cmd","shift"],["ctrl","shift"],"o"),openInDefaultBrowser:u(["cmd","opt"],["ctrl","alt"],"o"),copyUrl:u(["cmd","shift"],["ctrl","shift"],"c"),copyTitle:u(["cmd","opt"],["ctrl","alt"],"c"),copyQuery:u(["cmd","opt"],["ctrl","alt"],"c"),copyAsMarkdown:u(["cmd","ctrl"],["alt","shift"],"c"),createQuicklink:u(["cmd","shift"],["ctrl","shift"],"q")};var A=require("react/jsx-runtime");function ne({title:e,url:t,icon:r,shortcut:n}){return m?(0,A.jsx)(a.Action,{title:e,icon:r??a.Icon.Globe,shortcut:n,onAction:async()=>{try{await te(t),await(0,a.closeMainWindow)()}catch(i){await(0,E.showError)(i,{title:"Failed to open in Helium"})}}}):(0,A.jsx)(a.Action.Open,{title:e,target:t,application:K(),icon:r,shortcut:n})}function ie({subject:e="List",revalidate:t}){return(0,A.jsx)(a.Action,{title:`Reload ${e}`,icon:a.Icon.ArrowClockwise,shortcut:a.Keyboard.Shortcut.Common.Refresh,onAction:async()=>{let r=await(0,a.showToast)({style:a.Toast.Style.Animated,title:`Reloading ${e.toLowerCase()}\u2026`});try{await Promise.resolve(t()),await(0,a.showToast)({style:a.Toast.Style.Success,title:`${e} reloaded`})}catch(n){(0,E.failToast)(r,n,{title:`Failed to reload ${e.toLowerCase()}`})}}})}function oe({url:e,name:t}){return(0,A.jsx)(a.Action.CreateQuicklink,{icon:a.Icon.Quicklink,quicklink:{link:e,name:t},shortcut:S.createQuicklink})}var Me=require("@raycast/api"),$e=require("@raycast/utils");var De={name:k.name,searchUrl:k.searchUrl,suggestionsUrl:k.suggestionsUrl,suggestionsParser:Ne};function Ne(e){return Array.isArray(e)?e.map(t=>t.phrase).filter(t=>!!t):[]}function C(e){let t=e.trim();return/^\S+?:\/\//i.test(t)?t:`https://${t}`}function se(e){try{let t=C(e);return new URL(t).hostname}catch{return e}}var p=require("react/jsx-runtime");function ce({entry:e,revalidate:t}){let r=se(e.url);return(0,p.jsx)(f.List.Item,{title:e.title,subtitle:r,keywords:[e.url,e.title],icon:(0,ae.getFavicon)(e.url,{fallback:f.Icon.Globe}),accessories:[{text:new Date(e.lastVisitedAt).toLocaleDateString()}],actions:(0,p.jsxs)(f.ActionPanel,{children:[(0,p.jsx)(ne,{title:"Open in Helium",url:C(e.url)}),(0,p.jsx)(f.Action.CopyToClipboard,{title:"Copy URL",content:e.url,shortcut:S.copyUrl}),(0,p.jsx)(f.Action.CopyToClipboard,{title:"Copy as Markdown",content:`[${e.title}](${e.url})`,shortcut:S.copyAsMarkdown}),(0,p.jsx)(oe,{url:e.url,name:e.title}),(0,p.jsx)(ie,{subject:"History",revalidate:t})]})})}var w=require("react/jsx-runtime");function ue(e){let[t,r]=(0,le.useState)(e.fallbackText??""),{data:n,isAvailable:i,isLoading:o,permissionView:s,revalidate:g}=z(t,25);if(s)return s;let T=t.trim().length>0;return(0,w.jsxs)(d.List,{isLoading:o,searchText:t,onSearchTextChange:r,searchBarPlaceholder:"Search browsing history...",throttle:!0,children:[!i&&!o&&(0,w.jsx)(d.List.EmptyView,{icon:d.Icon.Clock,title:"History unavailable",description:"No readable Helium History database was found"}),i&&n.length===0&&!o&&T&&(0,w.jsx)(d.List.EmptyView,{icon:d.Icon.Clock,title:"No history found"}),i&&n.length===0&&!o&&!T&&(0,w.jsx)(d.List.EmptyView,{icon:d.Icon.Clock,title:"No recent history"}),n.length>0&&(0,w.jsx)(d.List.Section,{title:T?"History":"Recent History",subtitle:`${n.length} entr${n.length!==1?"ies":"y"}`,children:n.map(P=>(0,w.jsx)(ce,{entry:P,revalidate:g},P.id))})]})}
