"use strict";var N=Object.defineProperty;var Ye=Object.getOwnPropertyDescriptor;var Ze=Object.getOwnPropertyNames;var et=Object.prototype.hasOwnProperty;var tt=(e,t)=>{for(var n in t)N(e,n,{get:t[n],enumerable:!0})},rt=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ze(t))!et.call(e,i)&&i!==n&&N(e,i,{get:()=>t[i],enumerable:!(r=Ye(t,i))||r.enumerable});return e};var nt=e=>rt(N({},"__esModule",{value:!0}),e);var At={};tt(At,{default:()=>Ve});module.exports=nt(At);var b=require("@raycast/api"),E=require("react");var ve=require("@raycast/utils"),L=require("react");var Ee=require("@chrismessina/raycast-kit"),x=require("@raycast/api");var M=require("@raycast/api"),Q=require("child_process"),A=require("fs"),F=require("os"),w=require("path");function it(e){try{return(0,A.statSync)(e).isFile()}catch{return!1}}var f=process.platform==="win32",ot="net.imput.helium",st=[(0,w.join)("imput","Helium"),"Helium"],at=["chrome.exe","helium.exe"],ct=["HKCU\\Software\\Clients\\StartMenuInternet","HKLM\\Software\\Clients\\StartMenuInternet"];function $(){let{heliumPath:e}=(0,M.getPreferenceValues)(),t=e?.trim();return t||void 0}function W(){return(0,M.getPreferenceValues)().userDataPath?.trim()||void 0}function J(e=process.env,t=(0,F.homedir)()){return z([e.LOCALAPPDATA,(0,w.join)(t,"AppData","Local"),e.PROGRAMFILES,e["PROGRAMFILES(X86)"]])}function ut(e=process.env,t=(0,F.homedir)()){return z([(0,w.join)(t,"AppData","Local"),e.LOCALAPPDATA,e.PROGRAMFILES,e["PROGRAMFILES(X86)"]])}function z(e){let t=e.filter(n=>!!n).flatMap(n=>st.map(r=>(0,w.join)(n,r)));return[...new Set(t)]}function V(e=lt){for(let t of ct)for(let n of dt(e(t)))if((0,A.existsSync)(n))return n}function lt(e){try{return(0,Q.execFileSync)("reg",["query",e,"/s"],{encoding:"utf8",stdio:["ignore","pipe","ignore"],timeout:3e3})}catch{return""}}function dt(e){let t=[],n=!1;for(let r of e.split(/\r?\n/)){if(/^HKEY_/.test(r)){n=/StartMenuInternet\\Helium/i.test(r)&&/\\shell\\open\\command$/i.test(r);continue}if(!n)continue;let i=r.split(/REG_SZ\s+/)[1]?.trim();if(!i)continue;let s=i.match(/^"([^"]+)"/);t.push(s?s[1]:i.split(/\s+/)[0])}return t}function X(e={}){let t="override"in e?e.override:$();if(t&&it(t))return t;for(let r of J(e.env,e.home))for(let i of at){let s=(0,w.join)(r,"Application",i);if((0,A.existsSync)(s))return s}return(e.registryLookup??(()=>V()))()}var D;function G(){return D||(D={value:X()}),D.value}function I(){let e=G();if(!e)throw console.error("[Helium] Executable not found. Probed:",{preference:$(),localAppData:process.env.LOCALAPPDATA,roots:J(),registry:V()}),new Error("Helium was not found. Checked the standard install locations and the Windows registry. If Helium is installed elsewhere (for example a portable build), set its full path to chrome.exe in this extension's preferences.");return e}function Y(){return f?G():$()??ot}function q(e={}){let t="userDataPath"in e?e.userDataPath?.trim():W();if(t){try{if((0,A.statSync)(t).isDirectory())return t}catch{}throw new Error("The User Data Directory preference must point to an existing Helium User Data folder.")}let n=e.env??process.env,r="override"in e||e.env?X(e):G(),i=[];r&&i.push((0,w.join)((0,w.dirname)((0,w.dirname)(r)),"User Data"));for(let a of ut(n,e.home))i.push((0,w.join)(a,"User Data"));let s=i.find(a=>(0,A.existsSync)(a));return s||i[0]}var k=require("@raycast/utils");function Z(e){return!e||e.trim()===""||e.trim()==="not_running"?[]:e.split("").map(t=>t.split("")).filter(t=>t.length>=2&&t[0]).map(([t,n,r=""])=>({heliumId:t,url:n,title:r}))}function ee(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}async function te(){let t=await(0,k.runAppleScript)(`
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
  `,{timeout:5e3});return Z(t)}async function re(e){let n=`
    tell application "Helium"
      if not running then return "not_running"
      set foundTab to false
      repeat with w in windows
        repeat with t in tabs of w
          try
            if (id of t as text) is "${ee(e)}" then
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
  `;try{return(await(0,k.runAppleScript)(n,{timeout:5e3})).trim()==="success"}catch(r){return console.error("switchToHeliumTabById error:",r),!1}}async function ne(e){let n=`
    tell application "Helium"
      if not running then return "not_running"
      set foundTab to false
      repeat with w in windows
        repeat with t in tabs of w
          try
            if (id of t as text) is "${ee(e)}" then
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
  `;try{return(await(0,k.runAppleScript)(n,{timeout:5e3})).trim()==="success"}catch(r){return console.error("closeHeliumTabById error:",r),!1}}async function ie(){await(0,k.runAppleScript)(`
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
  `)}async function oe(e){let t=e.replace(/\\/g,"\\\\").replace(/"/g,'\\"'),n=`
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
  `;await(0,k.runAppleScript)(n)}var me=require("child_process"),ge=require("fs");var ae=require("@raycast/api"),ce=require("path"),ue=require("fs/promises"),le=require("child_process");async function se(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,ce.join)(ae.environment.assetsPath,"compiled_raycast_rust","helium-windows.exe");return await(0,ue.chmod)(n,"755"),new Promise((r,i)=>{let s=(0,le.spawn)(n,[e],{stdio:["pipe","pipe","pipe"]}),a=[],c=[];s.stdout?.on("data",l=>{a.push(l.toString())}),s.stderr?.on("data",l=>{c.push(l.toString())}),s.on("exit",l=>{if(l===0)try{let u=a.join("").trim();u.length!=0?r(JSON.parse(u)):r(null)}catch(u){let g=new H("Failed to deserialize result from JSON: "+u.message);g.stdout=a.join("").trim(),g.stderr=c.join("").trim(),i(g)}else{let u=new H(c.join("").trim()||a.join("").trim()||"Could not get any data");u.stdout=a.join("").trim(),u.stderr=c.join("").trim(),i(u)}}),s.on("error",l=>{i(l)});try{let l=JSON.stringify(t);s.stdin.write(l),s.stdin.end()}catch(l){i(new H("Failed to serialize input to JSON: "+l.message))}})}var de={switch_tab:async(e,t)=>await se("switch_tab",e,t),new_tab:async e=>await se("new_tab",e)},pe=de.switch_tab,fe=de.new_tab;var H=class extends Error{constructor(t){super(t),this.name="RustError"}};var ft="chrome://new-tab-page/";function we(e){let t=I(),n=q(),r=n&&(0,ge.existsSync)(n)?[`--user-data-dir=${n}`]:[];return new Promise((i,s)=>{let a=(0,me.spawn)(t,[...r,...e],{detached:!0,stdio:"ignore",windowsHide:!1});a.once("error",c=>s(new Error(`Could not start Helium at ${t}: ${c.message}`))),a.once("spawn",()=>{a.unref(),i()})})}async function he(e){await we([e])}async function ye(e){return await pe(I(),e),!0}async function be(){!W()&&await fe(I())||await we([ft])}var C=!f,gt="Closing Helium tabs is only available on macOS";async function Te(e){return f?he(e):oe(e)}async function Se(){return f?be():ie()}async function Pe(){return f?[]:te()}async function Ae(e){return f?ye(e.title):re(e.id)}async function K(e){if(f)throw new Error(gt);return ne(e)}function xe(e){return e.map(t=>({id:String(t.id),url:t.url,title:t.title||"",favicon:t.favicon}))}function ke(e,t){let n=new Map;for(let r of t)r.favicon&&!n.has(r.url)&&n.set(r.url,r.favicon);return e.map(r=>({id:r.heliumId,url:r.url,title:r.title||"",favicon:n.get(r.url)}))}function Ce(){return x.environment.canAccess(x.BrowserExtension)}async function B(){if(f)return Ce()?xe(await x.BrowserExtension.getTabs()):[];let[e,t]=await Promise.all([Pe(),Ce()?wt(x.BrowserExtension.getTabs(),250,[]).catch(()=>[]):Promise.resolve([])]);return ke(e,t)}async function He(){try{return await B()}catch(e){return await(0,Ee.showError)(e,{title:"Failed to Get Tabs"}),[]}}async function wt(e,t,n){let r;try{return await Promise.race([e,new Promise(i=>{r=setTimeout(()=>i(n),t)})])}finally{r&&clearTimeout(r)}}function Re(){let[e,t]=(0,L.useState)(),n=(0,ve.useCachedPromise)(B,[],{initialData:[],keepPreviousData:!0,failureToastOptions:{title:"Failed to Get Tabs"},onData:t}),r=(0,L.useCallback)(async()=>{let i=await B();return t(i),await n.mutate(Promise.resolve(i),{optimisticUpdate:()=>i,rollbackOnError:!1,shouldRevalidateAfter:!1}),i},[n.mutate]);return{data:n.data??[],freshTabs:e,isLoading:n.isLoading,mutate:n.mutate,revalidate:r}}var h=require("@chrismessina/raycast-kit"),v=require("@chrismessina/raycast-kit/plural"),o=require("@raycast/api");var Ue=new Set;function Ie(e,t){return t.size===0?e:e.filter(n=>!t.has(n.id))}function Be(e,t){let n=new Set(t.map(i=>i.id)),r=[];for(let i of e)n.has(i)||(e.delete(i),r.push(i));return r}function Le(e,t){let n=new Set(t.map(r=>r.id));return[...e].filter(r=>n.has(r))}function y(e,t,n){return{macOS:{modifiers:e,key:n},Windows:{modifiers:t,key:n}}}var S={newTab:y(["cmd"],["ctrl"],"n"),closeTab:y(["cmd","shift"],["ctrl","shift"],"w"),deduplicateTabs:y(["cmd","shift","ctrl"],["ctrl","shift","alt"],"w"),openInNewTab:y(["cmd","shift"],["ctrl","shift"],"o"),openInDefaultBrowser:y(["cmd","opt"],["ctrl","alt"],"o"),copyUrl:y(["cmd","shift"],["ctrl","shift"],"c"),copyTitle:y(["cmd","opt"],["ctrl","alt"],"c"),copyQuery:y(["cmd","opt"],["ctrl","alt"],"c"),copyAsMarkdown:y(["cmd","ctrl"],["alt","shift"],"c"),createQuicklink:y(["cmd","shift"],["ctrl","shift"],"q")};var m=require("react/jsx-runtime");function O({title:e,url:t,icon:n,shortcut:r}){return f?(0,m.jsx)(o.Action,{title:e,icon:n??o.Icon.Globe,shortcut:r,onAction:async()=>{try{await Te(t),await(0,o.closeMainWindow)()}catch(i){await(0,h.showError)(i,{title:"Failed to open in Helium"})}}}):(0,m.jsx)(o.Action.Open,{title:e,target:t,application:Y(),icon:n,shortcut:r})}function Oe({tab:e}){return(0,m.jsx)(o.Action,{title:"Switch to Tab",icon:o.Icon.ArrowRight,onAction:async()=>{try{if(await Ae(e)){await(0,o.closeMainWindow)();return}await(0,h.showError)(new Error("The tab may have been closed. Refresh the list and try again."),{title:"Tab not found"})}catch(t){await(0,h.showError)(t,{title:"Failed to switch to tab"})}}})}function _e(){return(0,m.jsx)(o.Action,{title:"Open New Tab",icon:o.Icon.PlusCircle,shortcut:S.newTab,onAction:async()=>{try{await Se(),await(0,o.closeMainWindow)()}catch(e){await(0,h.showError)(e,{title:"Failed to open new tab"})}}})}function Ne({subject:e="List",revalidate:t}){return(0,m.jsx)(o.Action,{title:`Reload ${e}`,icon:o.Icon.ArrowClockwise,shortcut:o.Keyboard.Shortcut.Common.Refresh,onAction:async()=>{let n=await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Reloading ${e.toLowerCase()}\u2026`});try{await Promise.resolve(t()),await(0,o.showToast)({style:o.Toast.Style.Success,title:`${e} reloaded`})}catch(r){(0,h.failToast)(n,r,{title:`Failed to reload ${e.toLowerCase()}`})}}})}function De({tab:e,mutate:t,revalidate:n,pendingCloseIdsRef:r}){return C?(0,m.jsx)(o.Action,{title:"Close Tab",icon:o.Icon.XMarkCircle,shortcut:S.closeTab,onAction:async()=>{r.current.add(e.id);let i=await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Closing tab"});try{if(await t(void 0,{optimisticUpdate(c){return c?c.filter(l=>l.id!==e.id):[]},rollbackOnError:!1,shouldRevalidateAfter:!1}),!await K(e.id))throw new Error("Tab not found or failed to close");let a=await qe(n,[e.id]);a&&r.current.delete(e.id),await(0,o.showToast)({style:o.Toast.Style.Success,title:a?"Tab closed":"Tab close pending"})}catch(s){r.current.delete(e.id);try{await Promise.resolve(n())}catch{await t(void 0,{optimisticUpdate(a){return a?a.some(c=>c.id===e.id)?a:[e,...a]:[e]},rollbackOnError:!1,shouldRevalidateAfter:!1})}(0,h.failToast)(i,s,{title:"Failed to close tab"})}}}):null}function Me({tab:e}){return(0,m.jsx)(O,{title:"Open in New Tab",url:e.url,icon:o.Icon.PlusSquare,shortcut:o.Keyboard.Shortcut.Common.Open})}function Fe({tab:e}){return(0,m.jsx)(o.Action.CopyToClipboard,{title:"Copy URL",content:e.url,shortcut:S.copyUrl})}function $e({tab:e}){return(0,m.jsx)(o.Action.CopyToClipboard,{title:"Copy Title",content:e.title||"",shortcut:S.copyTitle})}function We({tabs:e,mutate:t,revalidate:n,pendingCloseIdsRef:r}={}){return C?(0,m.jsx)(o.Action,{title:"Deduplicate Tabs",icon:o.Icon.Filter,shortcut:S.deduplicateTabs,onAction:async()=>{let i;try{let s=e??await He(),a=new Set,c=[];for(let d of s)a.has(d.url)?c.push(d):a.add(d.url);if(c.length===0){await(0,o.showToast)({style:o.Toast.Style.Success,title:"No duplicate tabs"});return}i=await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Closing ${(0,v.countOf)(c.length,"duplicate tab")}`});let l=c.map(d=>d.id),u=t&&n&&r?{mutate:t,revalidate:n,pendingCloseIdsRef:r}:void 0;if(u)for(let d of l)u.pendingCloseIdsRef.current.add(d);let g=[];try{u&&await u.mutate(void 0,{optimisticUpdate(d){if(!d)return[];let U=new Set(l);return d.filter(Xe=>!U.has(Xe.id))},rollbackOnError:!1,shouldRevalidateAfter:!1});for(let d of c)try{await K(d.id)?g.push(d.id):u&&u.pendingCloseIdsRef.current.delete(d.id)}catch{u&&u.pendingCloseIdsRef.current.delete(d.id)}}finally{if(u&&await qe(u.revalidate,g))for(let U of g)u.pendingCloseIdsRef.current.delete(U)}let R=g.length,j=`Closed ${R}/${c.length} duplicate ${(0,v.plural)(c.length,"tab")}`;R===c.length?(i.style=o.Toast.Style.Success,i.title=j):(0,h.failToast)(i,new Error(`${(0,v.countOf)(c.length-R,"tab")} could not be closed. Refresh and try again.`),{title:R>0?j:"Failed to close duplicates"})}catch(s){i?(0,h.failToast)(i,s,{title:"Failed to deduplicate tabs"}):await(0,h.showError)(s,{title:"Failed to deduplicate tabs"})}}}):null}function Ge({url:e,name:t}){return(0,m.jsx)(o.Action.CreateQuicklink,{icon:o.Icon.Quicklink,quicklink:{link:e,name:t},shortcut:S.createQuicklink})}async function qe(e,t,n=3,r=150){if(t.length===0)return!0;for(let i=0;i<n;i+=1){try{let s=await Promise.resolve(e());if(Array.isArray(s)&&Le(t,s).length===0)return!0}catch{return!1}i<n-1&&await ht(r)}return!1}function ht(e){return new Promise(t=>setTimeout(t,e))}var T=require("@raycast/api"),je=require("@raycast/utils");var St=require("@raycast/api"),Pt=require("@raycast/utils");var Ke=require("path");var er=(0,Ke.join)("Library","Application Support","net.imput.helium");var _={name:"DuckDuckGo",keyword:"duckduckgo.com",searchUrl:"https://duckduckgo.com/?q={searchTerms}",suggestionsUrl:"https://duckduckgo.com/ac/?q={searchTerms}&type=list"};var yt={name:_.name,searchUrl:_.searchUrl,suggestionsUrl:_.suggestionsUrl,suggestionsParser:bt};function bt(e){return Array.isArray(e)?e.map(t=>t.phrase).filter(t=>!!t):[]}var p=require("react/jsx-runtime");function Qe({tab:e,tabs:t,mutate:n,revalidate:r,pendingCloseIdsRef:i}){return(0,p.jsx)(T.List.Item,{id:e.id,title:{value:e.title||"Untitled",tooltip:e.title||"Untitled"},subtitle:{value:e.url,tooltip:e.url},keywords:[e.url,e.title||""],icon:e.favicon||(0,je.getFavicon)(e.url,{fallback:T.Icon.Globe}),actions:(0,p.jsxs)(T.ActionPanel,{children:[(0,p.jsxs)(T.ActionPanel.Section,{children:[(0,p.jsx)(Oe,{tab:e}),(0,p.jsx)(_e,{}),(0,p.jsx)(De,{tab:e,mutate:n,revalidate:r,pendingCloseIdsRef:i}),(0,p.jsx)(Me,{tab:e})]}),(0,p.jsxs)(T.ActionPanel.Section,{children:[(0,p.jsx)(Fe,{tab:e}),(0,p.jsx)($e,{tab:e}),(0,p.jsx)(Ge,{url:e.url,name:e.title||"Untitled"}),(0,p.jsx)(We,{tabs:t,mutate:n,revalidate:r,pendingCloseIdsRef:i}),(0,p.jsx)(Ne,{subject:"Tabs",revalidate:r})]})]})})}function Je(e,t){if(!t)return e;let n=t.toLowerCase().split(/\s+/).filter(r=>r.length>0);return n.length===0?e:e.filter(r=>{let i=r.title?.toLowerCase(),s=r.url.toLowerCase();return n.every(a=>i&&i.includes(a)||s.includes(a))})}var P=require("react/jsx-runtime"),ze="https://www.raycast.com/browser-extension";function Ve(){let[e,t]=(0,E.useState)(""),{data:n,freshTabs:r,isLoading:i,mutate:s,revalidate:a}=Re(),c=(0,E.useRef)(Ue);(0,E.useEffect)(()=>{r&&Be(c.current,r)},[r]);let l=Ie(n,c.current),u=l?Je(l,e):[];return(0,P.jsxs)(b.List,{isLoading:i,searchBarPlaceholder:"Search tabs by title or URL...",searchText:e,onSearchTextChange:t,children:[u.length===0&&!i&&(0,P.jsx)(b.List.EmptyView,{icon:b.Icon.Window,title:"No Tabs Found",description:C?"Make sure your browser is running with open tabs":"On Windows, tabs come from Raycast's browser extension \u2014 install it in Helium and make sure Helium is running. It reports tabs from every browser it is installed in, so tabs from other browsers can appear here too.",actions:C?void 0:(0,P.jsxs)(b.ActionPanel,{children:[(0,P.jsx)(O,{title:"Get Raycast Browser Extension",icon:b.Icon.Download,url:ze}),(0,P.jsx)(b.Action.CopyToClipboard,{title:"Copy Link",content:ze})]})}),u.map(g=>(0,P.jsx)(Qe,{tab:g,tabs:l,mutate:s,revalidate:a,pendingCloseIdsRef:c},g.id))]})}
