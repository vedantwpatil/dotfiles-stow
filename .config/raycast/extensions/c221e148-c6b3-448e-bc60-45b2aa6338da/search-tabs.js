"use strict";var O=Object.defineProperty;var je=Object.getOwnPropertyDescriptor;var Je=Object.getOwnPropertyNames;var Xe=Object.prototype.hasOwnProperty;var ze=(e,t)=>{for(var o in t)O(e,o,{get:t[o],enumerable:!0})},Ve=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Je(t))!Xe.call(e,i)&&i!==o&&O(e,i,{get:()=>t[i],enumerable:!(r=je(t,i))||r.enumerable});return e};var Ye=e=>Ve(O({},"__esModule",{value:!0}),e);var ft={};ze(ft,{default:()=>qe});module.exports=Ye(ft);var m=require("@raycast/api"),Ge=require("@raycast/utils"),C=require("react");var ve=require("@raycast/utils"),U=require("react");var Se=require("@chrismessina/raycast-kit"),x=require("@raycast/api");var L=require("@raycast/api"),K=require("child_process"),g=require("fs"),N=require("os"),h=require("path");function Ze(e){try{return(0,g.statSync)(e).isFile()}catch{return!1}}var w=process.platform==="win32",et="net.imput.helium",tt=[(0,h.join)("imput","Helium"),"Helium"],rt=["chrome.exe","helium.exe"],ot=["HKCU\\Software\\Clients\\StartMenuInternet","HKLM\\Software\\Clients\\StartMenuInternet"];function _(){let{heliumPath:e}=(0,L.getPreferenceValues)(),t=e?.trim();return t||void 0}function D(){return(0,L.getPreferenceValues)().userDataPath?.trim()||void 0}function G(e=process.env,t=(0,N.homedir)()){return q([e.LOCALAPPDATA,(0,h.join)(t,"AppData","Local"),e.PROGRAMFILES,e["PROGRAMFILES(X86)"]])}function it(e=process.env,t=(0,N.homedir)()){return q([(0,h.join)(t,"AppData","Local"),e.LOCALAPPDATA,e.PROGRAMFILES,e["PROGRAMFILES(X86)"]])}function q(e){let t=e.filter(o=>!!o).flatMap(o=>tt.map(r=>(0,h.join)(o,r)));return[...new Set(t)]}function Q(e=nt){for(let t of ot)for(let o of at(e(t)))if((0,g.existsSync)(o))return o}function nt(e){try{return(0,K.execFileSync)("reg",["query",e,"/s"],{encoding:"utf8",stdio:["ignore","pipe","ignore"],timeout:3e3})}catch{return""}}function at(e){let t=[],o=!1;for(let r of e.split(/\r?\n/)){if(/^HKEY_/.test(r)){o=/StartMenuInternet\\Helium/i.test(r)&&/\\shell\\open\\command$/i.test(r);continue}if(!o)continue;let i=r.split(/REG_SZ\s+/)[1]?.trim();if(!i)continue;let a=i.match(/^"([^"]+)"/);t.push(a?a[1]:i.split(/\s+/)[0])}return t}function j(e={}){let t="override"in e?e.override:_();if(t&&Ze(t))return t;for(let r of G(e.env,e.home))for(let i of rt){let a=(0,h.join)(r,"Application",i);if((0,g.existsSync)(a))return a}return(e.registryLookup??(()=>Q()))()}var B;function F(){return B||(B={value:j()}),B.value}function H(){let e=F();if(!e)throw console.error("[Helium] Executable not found. Probed:",{preference:_(),localAppData:process.env.LOCALAPPDATA,roots:G(),registry:Q()}),new Error("Helium was not found. Checked the standard install locations and the Windows registry. If Helium is installed elsewhere (for example a portable build), set its full path to chrome.exe in this extension's preferences.");return e}function J(){return w?F():_()??et}function X(e={}){let t="userDataPath"in e?e.userDataPath?.trim():D();if(t){try{if((0,g.statSync)(t).isDirectory())return t}catch{}throw new Error("The User Data Directory preference must point to an existing Helium User Data folder.")}let o=e.env??process.env,r="override"in e||e.env?j(e):F(),i=[];r&&i.push((0,h.join)((0,h.dirname)((0,h.dirname)(r)),"User Data"));for(let s of it(o,e.home))i.push((0,h.join)(s,"User Data"));let a=i.find(s=>(0,g.existsSync)(s));return a||i[0]}var A=require("@raycast/utils");function z(e){return!e||e.trim()===""||e.trim()==="not_running"?[]:e.split("").map(t=>t.split("")).filter(t=>t.length>=2&&t[0]).map(([t,o,r=""])=>({heliumId:t,url:o,title:r}))}function V(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}async function Y(){let t=await(0,A.runAppleScript)(`
    set fieldSep to character id 31
    set recordSep to character id 30
    tell application "Helium"
      if not running then return ""
      set output to {}
      repeat with w in windows
        try
          set tabIds to id of tabs of w
          set tabUrls to URL of tabs of w
          set tabTitles to title of tabs of w
          repeat with i from 1 to count of tabIds
            set end of output to (item i of tabIds as text) & fieldSep & (item i of tabUrls as text) & fieldSep & (item i of tabTitles as text)
          end repeat
        end try
      end repeat
      set AppleScript's text item delimiters to recordSep
      set s to output as text
      set AppleScript's text item delimiters to ""
      return s
    end tell
  `,{timeout:5e3});return z(t)}async function Z(e){let o=`
    tell application "Helium"
      if not running then return "not_running"
      set foundTab to false
      repeat with w in windows
        repeat with t in tabs of w
          try
            if (id of t as text) is "${V(e)}" then
              select t
              set foundTab to true
              exit repeat
            end if
          end try
        end repeat
        if foundTab then exit repeat
      end repeat
      if foundTab then
        return "success"
      else
        return "not_found"
      end if
    end tell
  `;try{return(await(0,A.runAppleScript)(o,{timeout:5e3})).trim()==="success"}catch(r){return console.error("switchToHeliumTabById error:",r),!1}}async function ee(e){let o=`
    tell application "Helium"
      if not running then return "not_running"
      set foundTab to false
      repeat with w in windows
        repeat with t in tabs of w
          try
            if (id of t as text) is "${V(e)}" then
              close t
              set foundTab to true
              exit repeat
            end if
          end try
        end repeat
        if foundTab then exit repeat
      end repeat
      if foundTab then
        return "success"
      else
        return "not_found"
      end if
    end tell
  `;try{return(await(0,A.runAppleScript)(o,{timeout:5e3})).trim()==="success"}catch(r){return console.error("closeHeliumTabById error:",r),!1}}async function te(){await(0,A.runAppleScript)(`
    tell application "Helium"
      if not running then
        activate
        delay 1
      end if

      if (count of windows) is 0 then
        make new window
      else
        tell window 1 to make new tab
      end if

      activate
    end tell
    return true
  `)}async function re(e){let t=e.replace(/\\/g,"\\\\").replace(/"/g,'\\"'),o=`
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
  `;await(0,A.runAppleScript)(o)}var de=require("child_process"),pe=require("fs");var ie=require("@raycast/api"),ne=require("path"),ae=require("fs/promises"),se=require("child_process");async function oe(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let o=(0,ne.join)(ie.environment.assetsPath,"compiled_raycast_rust","helium-windows.exe");return await(0,ae.chmod)(o,"755"),new Promise((r,i)=>{let a=(0,se.spawn)(o,[e],{stdio:["pipe","pipe","pipe"]}),s=[],c=[];a.stdout?.on("data",d=>{s.push(d.toString())}),a.stderr?.on("data",d=>{c.push(d.toString())}),a.on("exit",d=>{if(d===0)try{let u=s.join("").trim();u.length!=0?r(JSON.parse(u)):r(null)}catch(u){let l=new v("Failed to deserialize result from JSON: "+u.message);l.stdout=s.join("").trim(),l.stderr=c.join("").trim(),i(l)}else{let u=new v(c.join("").trim()||s.join("").trim()||"Could not get any data");u.stdout=s.join("").trim(),u.stderr=c.join("").trim(),i(u)}}),a.on("error",d=>{i(d)});try{let d=JSON.stringify(t);a.stdin.write(d),a.stdin.end()}catch(d){i(new v("Failed to serialize input to JSON: "+d.message))}})}var ce={switch_tab:async(e,t)=>await oe("switch_tab",e,t),new_tab:async e=>await oe("new_tab",e)},le=ce.switch_tab,ue=ce.new_tab;var v=class extends Error{constructor(t){super(t),this.name="RustError"}};var ct="chrome://new-tab-page/";function fe(e){let t=H(),o=X(),r=o&&(0,pe.existsSync)(o)?[`--user-data-dir=${o}`]:[];return new Promise((i,a)=>{let s=(0,de.spawn)(t,[...r,...e],{detached:!0,stdio:"ignore",windowsHide:!1});s.once("error",c=>a(new Error(`Could not start Helium at ${t}: ${c.message}`))),s.once("spawn",()=>{s.unref(),i()})})}async function me(e){await fe([e])}async function we(e){return await le(H(),e),!0}async function be(){!D()&&await ue(H())||await fe([ct])}var S=!w,ut="Closing Helium tabs is only available on macOS";async function he(e){return w?me(e):re(e)}async function Te(){return w?be():te()}async function ye(){return w?[]:Y()}async function ge(e){return w?we(e.title):Z(e.id)}async function M(e){if(w)throw new Error(ut);return ee(e)}function xe(e){return e.map(t=>({id:String(t.id),url:t.url,title:t.title||"",favicon:t.favicon}))}function Pe(e,t){let o=new Map;for(let r of t)r.favicon&&!o.has(r.url)&&o.set(r.url,r.favicon);return e.map(r=>({id:r.heliumId,url:r.url,title:r.title||"",favicon:o.get(r.url)}))}function Ae(){return x.environment.canAccess(x.BrowserExtension)}async function E(){if(w)return Ae()?xe(await x.BrowserExtension.getTabs()):[];let[e,t]=await Promise.all([ye(),Ae()?dt(x.BrowserExtension.getTabs(),250,[]).catch(()=>[]):Promise.resolve([])]);return Pe(e,t)}async function Ce(){try{return await E()}catch(e){return await(0,Se.showError)(e,{title:"Failed to Get Tabs"}),[]}}async function dt(e,t,o){let r;try{return await Promise.race([e,new Promise(i=>{r=setTimeout(()=>i(o),t)})])}finally{r&&clearTimeout(r)}}function ke(){let[e,t]=(0,U.useState)(),o=(0,ve.useCachedPromise)(E,[],{initialData:[],keepPreviousData:!0,failureToastOptions:{title:"Failed to Get Tabs"},onData:t}),r=(0,U.useCallback)(async()=>{let i=await E();return t(i),await o.mutate(Promise.resolve(i),{optimisticUpdate:()=>i,rollbackOnError:!1,shouldRevalidateAfter:!1}),i},[o.mutate]);return{data:o.data??[],freshTabs:e,isLoading:o.isLoading,mutate:o.mutate,revalidate:r}}var T=require("@chrismessina/raycast-kit"),k=require("@chrismessina/raycast-kit/plural"),n=require("@raycast/api");var Re=new Set;function Ie(e,t){return t.size===0?e:e.filter(o=>!t.has(o.id))}function He(e,t){let o=new Set(t.map(i=>i.id)),r=[];for(let i of e)o.has(i)||(e.delete(i),r.push(i));return r}function Ee(e,t){let o=new Set(t.map(r=>r.id));return[...e].filter(r=>o.has(r))}function y(e,t,o){return{macOS:{modifiers:e,key:o},Windows:{modifiers:t,key:o}}}var P={newTab:y(["cmd"],["ctrl"],"n"),closeTab:y(["cmd","shift"],["ctrl","shift"],"w"),deduplicateTabs:y(["cmd","shift","ctrl"],["ctrl","shift","alt"],"w"),openInNewTab:y(["cmd","shift"],["ctrl","shift"],"o"),openInDefaultBrowser:y(["cmd","opt"],["ctrl","alt"],"o"),copyUrl:y(["cmd","shift"],["ctrl","shift"],"c"),copyTitle:y(["cmd","opt"],["ctrl","alt"],"c"),copyQuery:y(["cmd","opt"],["ctrl","alt"],"c"),copyAsMarkdown:y(["cmd","ctrl"],["alt","shift"],"c"),createQuicklink:y(["cmd","shift"],["ctrl","shift"],"q")};var b=require("react/jsx-runtime");function W({title:e,url:t,icon:o,shortcut:r}){return w?(0,b.jsx)(n.Action,{title:e,icon:o??n.Icon.Globe,shortcut:r,onAction:async()=>{try{await he(t),await(0,n.closeMainWindow)()}catch(i){await(0,T.showError)(i,{title:"Failed to open in Helium"})}}}):(0,b.jsx)(n.Action.Open,{title:e,target:t,application:J(),icon:o,shortcut:r})}function Ue({tab:e}){return(0,b.jsx)(n.Action,{title:"Switch to Tab",icon:n.Icon.ArrowRight,onAction:async()=>{try{if(await ge(e)){await(0,n.closeMainWindow)();return}await(0,T.showError)(new Error("The tab may have been closed. Refresh the list and try again."),{title:"Tab not found"})}catch(t){await(0,T.showError)(t,{title:"Failed to switch to tab"})}}})}function Oe(){return(0,b.jsx)(n.Action,{title:"Open New Tab",icon:n.Icon.PlusCircle,shortcut:P.newTab,onAction:async()=>{try{await Te(),await(0,n.closeMainWindow)()}catch(e){await(0,T.showError)(e,{title:"Failed to open new tab"})}}})}function Be({subject:e="List",revalidate:t}){return(0,b.jsx)(n.Action,{title:`Reload ${e}`,icon:n.Icon.ArrowClockwise,shortcut:n.Keyboard.Shortcut.Common.Refresh,onAction:async()=>{let o=await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Reloading ${e.toLowerCase()}\u2026`});try{await Promise.resolve(t()),await(0,n.showToast)({style:n.Toast.Style.Success,title:`${e} reloaded`})}catch(r){(0,T.failToast)(o,r,{title:`Failed to reload ${e.toLowerCase()}`})}}})}function Le({tab:e,mutate:t,revalidate:o,pendingCloseIdsRef:r}){return S?(0,b.jsx)(n.Action,{title:"Close Tab",icon:n.Icon.XMarkCircle,shortcut:P.closeTab,onAction:async()=>{r.current.add(e.id);let i=await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Closing tab"});try{if(await t(void 0,{optimisticUpdate(c){return c?c.filter(d=>d.id!==e.id):[]},rollbackOnError:!1,shouldRevalidateAfter:!1}),!await M(e.id))throw new Error("Tab not found or failed to close");let s=await We(o,[e.id]);s&&r.current.delete(e.id),await(0,n.showToast)({style:n.Toast.Style.Success,title:s?"Tab closed":"Tab close pending"})}catch(a){r.current.delete(e.id);try{await Promise.resolve(o())}catch{await t(void 0,{optimisticUpdate(s){return s?s.some(c=>c.id===e.id)?s:[e,...s]:[e]},rollbackOnError:!1,shouldRevalidateAfter:!1})}(0,T.failToast)(i,a,{title:"Failed to close tab"})}}}):null}function Ne({tab:e}){return(0,b.jsx)(W,{title:"Open in New Tab",url:e.url,icon:n.Icon.PlusSquare,shortcut:n.Keyboard.Shortcut.Common.Open})}function _e({tab:e}){return(0,b.jsx)(n.Action.CopyToClipboard,{title:"Copy URL",content:e.url,shortcut:P.copyUrl})}function De({tab:e}){return(0,b.jsx)(n.Action.CopyToClipboard,{title:"Copy Title",content:e.title||"",shortcut:P.copyTitle})}function Fe({tabs:e,mutate:t,revalidate:o,pendingCloseIdsRef:r}={}){return S?(0,b.jsx)(n.Action,{title:"Deduplicate Tabs",icon:n.Icon.Filter,shortcut:P.deduplicateTabs,onAction:async()=>{let i;try{let a=e??await Ce(),s=new Set,c=[];for(let f of a)s.has(f.url)?c.push(f):s.add(f.url);if(c.length===0){await(0,n.showToast)({style:n.Toast.Style.Success,title:"No duplicate tabs"});return}i=await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Closing ${(0,k.countOf)(c.length,"duplicate tab")}`});let d=c.map(f=>f.id),u=t&&o&&r?{mutate:t,revalidate:o,pendingCloseIdsRef:r}:void 0;if(u)for(let f of d)u.pendingCloseIdsRef.current.add(f);let l=[];try{u&&await u.mutate(void 0,{optimisticUpdate(f){if(!f)return[];let I=new Set(d);return f.filter(Qe=>!I.has(Qe.id))},rollbackOnError:!1,shouldRevalidateAfter:!1});for(let f of c)try{await M(f.id)?l.push(f.id):u&&u.pendingCloseIdsRef.current.delete(f.id)}catch{u&&u.pendingCloseIdsRef.current.delete(f.id)}}finally{if(u&&await We(u.revalidate,l))for(let I of l)u.pendingCloseIdsRef.current.delete(I)}let R=l.length,$=`Closed ${R}/${c.length} duplicate ${(0,k.plural)(c.length,"tab")}`;R===c.length?(i.style=n.Toast.Style.Success,i.title=$):(0,T.failToast)(i,new Error(`${(0,k.countOf)(c.length-R,"tab")} could not be closed. Refresh and try again.`),{title:R>0?$:"Failed to close duplicates"})}catch(a){i?(0,T.failToast)(i,a,{title:"Failed to deduplicate tabs"}):await(0,T.showError)(a,{title:"Failed to deduplicate tabs"})}}}):null}function Me({url:e,name:t}){return(0,b.jsx)(n.Action.CreateQuicklink,{icon:n.Icon.Quicklink,quicklink:{link:e,name:t},shortcut:P.createQuicklink})}async function We(e,t,o=3,r=150){if(t.length===0)return!0;for(let i=0;i<o;i+=1){try{let a=await Promise.resolve(e());if(Array.isArray(a)&&Ee(t,a).length===0)return!0}catch{return!1}i<o-1&&await pt(r)}return!1}function pt(e){return new Promise(t=>setTimeout(t,e))}function $e(e,t){if(!t)return e;let o=t.toLowerCase().split(/\s+/).filter(r=>r.length>0);return o.length===0?e:e.filter(r=>{let i=r.title?.toLowerCase(),a=r.url.toLowerCase();return o.every(s=>i&&i.includes(s)||a.includes(s))})}var p=require("react/jsx-runtime"),Ke="https://www.raycast.com/browser-extension";function qe(){let[e,t]=(0,C.useState)(""),{data:o,freshTabs:r,isLoading:i,mutate:a,revalidate:s}=ke(),c=(0,C.useRef)(Re);(0,C.useEffect)(()=>{r&&He(c.current,r)},[r]);let d=Ie(o,c.current),u=d?$e(d,e):[];return(0,p.jsxs)(m.List,{isLoading:i,searchBarPlaceholder:"Search tabs by title or URL...",searchText:e,onSearchTextChange:t,children:[u.length===0&&!i&&(0,p.jsx)(m.List.EmptyView,{icon:m.Icon.Window,title:"No Tabs Found",description:S?"Make sure your browser is running with open tabs":"On Windows, tabs come from Raycast's browser extension \u2014 install it in Helium and make sure Helium is running. It reports tabs from every browser it is installed in, so tabs from other browsers can appear here too.",actions:S?void 0:(0,p.jsxs)(m.ActionPanel,{children:[(0,p.jsx)(W,{title:"Get Raycast Browser Extension",icon:m.Icon.Download,url:Ke}),(0,p.jsx)(m.Action.CopyToClipboard,{title:"Copy Link",content:Ke})]})}),u.map(l=>(0,p.jsx)(m.List.Item,{id:l.id,title:{value:l.title||"Untitled",tooltip:l.title||"Untitled"},subtitle:{value:l.url,tooltip:l.url},keywords:[l.url,l.title||""],icon:l.favicon||(0,Ge.getFavicon)(l.url,{fallback:m.Icon.Globe}),actions:(0,p.jsxs)(m.ActionPanel,{children:[(0,p.jsxs)(m.ActionPanel.Section,{children:[(0,p.jsx)(Ue,{tab:l}),(0,p.jsx)(Oe,{}),(0,p.jsx)(Le,{tab:l,mutate:a,revalidate:s,pendingCloseIdsRef:c}),(0,p.jsx)(Ne,{tab:l})]}),(0,p.jsxs)(m.ActionPanel.Section,{children:[(0,p.jsx)(_e,{tab:l}),(0,p.jsx)(De,{tab:l}),(0,p.jsx)(Me,{url:l.url,name:l.title||"Untitled"}),(0,p.jsx)(Fe,{tabs:d,mutate:a,revalidate:s,pendingCloseIdsRef:c}),(0,p.jsx)(Be,{subject:"Tabs",revalidate:s})]})]})},l.id))]})}
