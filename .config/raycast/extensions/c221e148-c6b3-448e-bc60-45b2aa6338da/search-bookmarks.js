"use strict";var B=Object.defineProperty;var Re=Object.getOwnPropertyDescriptor;var Ce=Object.getOwnPropertyNames;var Be=Object.prototype.hasOwnProperty;var Ee=(e,t)=>{for(var n in t)B(e,n,{get:t[n],enumerable:!0})},Ie=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Ce(t))!Be.call(e,o)&&o!==n&&B(e,o,{get:()=>t[o],enumerable:!(r=Re(t,o))||r.enumerable});return e};var Ue=e=>Ie(B({},"__esModule",{value:!0}),e);var it={};Ee(it,{default:()=>ve});module.exports=Ue(it);var u=require("@raycast/api"),C=require("@raycast/utils"),Se=require("react");var Y=require("fs");var g=require("fs"),j=require("os"),y=require("path");var I=require("@raycast/api"),M=require("child_process"),k=require("fs"),U=require("os"),m=require("path");function Le(e){try{return(0,k.statSync)(e).isFile()}catch{return!1}}var f=process.platform==="win32",Oe="net.imput.helium",Ne=[(0,m.join)("imput","Helium"),"Helium"],De=["chrome.exe","helium.exe"],_e=["HKCU\\Software\\Clients\\StartMenuInternet","HKLM\\Software\\Clients\\StartMenuInternet"];function L(){let{heliumPath:e}=(0,I.getPreferenceValues)(),t=e?.trim();return t||void 0}function W(){return(0,I.getPreferenceValues)().userDataPath?.trim()||void 0}function $(e=process.env,t=(0,U.homedir)()){return K([e.LOCALAPPDATA,(0,m.join)(t,"AppData","Local"),e.PROGRAMFILES,e["PROGRAMFILES(X86)"]])}function Fe(e=process.env,t=(0,U.homedir)()){return K([(0,m.join)(t,"AppData","Local"),e.LOCALAPPDATA,e.PROGRAMFILES,e["PROGRAMFILES(X86)"]])}function K(e){let t=e.filter(n=>!!n).flatMap(n=>Ne.map(r=>(0,m.join)(n,r)));return[...new Set(t)]}function q(e=Me){for(let t of _e)for(let n of We(e(t)))if((0,k.existsSync)(n))return n}function Me(e){try{return(0,M.execFileSync)("reg",["query",e,"/s"],{encoding:"utf8",stdio:["ignore","pipe","ignore"],timeout:3e3})}catch{return""}}function We(e){let t=[],n=!1;for(let r of e.split(/\r?\n/)){if(/^HKEY_/.test(r)){n=/StartMenuInternet\\Helium/i.test(r)&&/\\shell\\open\\command$/i.test(r);continue}if(!n)continue;let o=r.split(/REG_SZ\s+/)[1]?.trim();if(!o)continue;let s=o.match(/^"([^"]+)"/);t.push(s?s[1]:o.split(/\s+/)[0])}return t}function G(e={}){let t="override"in e?e.override:L();if(t&&Le(t))return t;for(let r of $(e.env,e.home))for(let o of De){let s=(0,m.join)(r,"Application",o);if((0,k.existsSync)(s))return s}return(e.registryLookup??(()=>q()))()}var E;function O(){return E||(E={value:G()}),E.value}function Q(){let e=O();if(!e)throw console.error("[Helium] Executable not found. Probed:",{preference:L(),localAppData:process.env.LOCALAPPDATA,roots:$(),registry:q()}),new Error("Helium was not found. Checked the standard install locations and the Windows registry. If Helium is installed elsewhere (for example a portable build), set its full path to chrome.exe in this extension's preferences.");return e}function J(){return f?O():L()??Oe}function H(e={}){let t="userDataPath"in e?e.userDataPath?.trim():W();if(t){try{if((0,k.statSync)(t).isDirectory())return t}catch{}throw new Error("The User Data Directory preference must point to an existing Helium User Data folder.")}let n=e.env??process.env,r="override"in e||e.env?G(e):O(),o=[];r&&o.push((0,m.join)((0,m.dirname)((0,m.dirname)(r)),"User Data"));for(let a of Fe(n,e.home))o.push((0,m.join)(a,"User Data"));let s=o.find(a=>(0,k.existsSync)(a));return s||o[0]}var $e=(0,y.join)("Library","Application Support","net.imput.helium");function V(e=(0,j.homedir)()){return f?H()??(0,y.join)(e,"AppData","Local","imput","Helium","User Data"):(0,y.join)(e,$e)}function X(e,t=V()){for(let n of Ke(t)){let r=(0,y.join)(t,n,e);if((0,g.existsSync)(r))return r}}function Ke(e=V()){let t=new Set,n=qe((0,y.join)(e,"Local State")),r=N(N(n)?.profile),o=Ge(r?.last_used);o&&t.add(o);for(let a of Qe(r?.last_active_profiles))t.add(a);let s=N(r?.info_cache);if(s)for(let a of Object.keys(s))t.add(a);t.add("Default");try{for(let a of(0,g.readdirSync)(e)){let l=(0,y.join)(e,a);(0,g.statSync)(l).isDirectory()&&(0,g.existsSync)((0,y.join)(l,"Preferences"))&&t.add(a)}}catch{}return[...t]}function qe(e){if(!(!e||!(0,g.existsSync)(e)))try{return JSON.parse((0,g.readFileSync)(e,"utf8"))}catch{return}}function N(e){return e&&typeof e=="object"&&!Array.isArray(e)?e:void 0}function Ge(e){return typeof e=="string"?e:void 0}function Qe(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function z(e,t,n){if(e.type==="url"&&e.url){n.push({id:e.guid??e.id??e.url,url:e.url,title:e.name?.trim()||"Untitled",folder:t||void 0});return}if(Array.isArray(e.children))for(let r of e.children){let o=r.type==="folder"&&r.name?t?`${t}/${r.name}`:r.name:t;z(r,o,n)}}function Je(e){let t=e?.roots;if(!t||typeof t!="object")return[];let n=[];for(let r of Object.values(t))r&&typeof r=="object"&&z(r,"",n);return n}async function Z(){let e=X("Bookmarks");if(!e)return[];try{let t=await Y.promises.readFile(e,"utf8");return Je(JSON.parse(t))}catch(t){throw console.error("Error reading Helium bookmarks file:",t),new Error("Failed to read bookmarks from the Helium profile")}}var T=require("@chrismessina/raycast-kit"),x=require("@chrismessina/raycast-kit/plural"),i=require("@raycast/api");var R=require("@raycast/utils");function ee(e){return!e||e.trim()===""||e.trim()==="not_running"?[]:e.split("").map(t=>t.split("")).filter(t=>t.length>=2&&t[0]).map(([t,n,r=""])=>({heliumId:t,url:n,title:r}))}function je(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}async function te(){let t=await(0,R.runAppleScript)(`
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
  `,{timeout:5e3});return ee(t)}async function re(e){let n=`
    tell application "Helium"
      if not running then return "not_running"
      set foundTab to false
      repeat with w in windows
        repeat with t in tabs of w
          try
            if (id of t as text) is "${je(e)}" then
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
  `;try{return(await(0,R.runAppleScript)(n,{timeout:5e3})).trim()==="success"}catch(r){return console.error("closeHeliumTabById error:",r),!1}}async function ne(e){let t=e.replace(/\\/g,"\\\\").replace(/"/g,'\\"'),n=`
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
  `;await(0,R.runAppleScript)(n)}var oe=require("child_process"),ie=require("fs");function Xe(e){let t=Q(),n=H(),r=n&&(0,ie.existsSync)(n)?[`--user-data-dir=${n}`]:[];return new Promise((o,s)=>{let a=(0,oe.spawn)(t,[...r,...e],{detached:!0,stdio:"ignore",windowsHide:!1});a.once("error",l=>s(new Error(`Could not start Helium at ${t}: ${l.message}`))),a.once("spawn",()=>{a.unref(),o()})})}async function se(e){await Xe([e])}var ae=!f,ze="Closing Helium tabs is only available on macOS";async function D(e){return f?se(e):ne(e)}async function ce(){return f?[]:te()}async function le(e){if(f)throw new Error(ze);return re(e)}var pe=require("@chrismessina/raycast-kit"),A=require("@raycast/api");function ue(e){return e.map(t=>({id:String(t.id),url:t.url,title:t.title||"",favicon:t.favicon}))}function de(e,t){let n=new Map;for(let r of t)r.favicon&&!n.has(r.url)&&n.set(r.url,r.favicon);return e.map(r=>({id:r.heliumId,url:r.url,title:r.title||"",favicon:n.get(r.url)}))}function fe(){return A.environment.canAccess(A.BrowserExtension)}async function Ze(){if(f)return fe()?ue(await A.BrowserExtension.getTabs()):[];let[e,t]=await Promise.all([ce(),fe()?et(A.BrowserExtension.getTabs(),250,[]).catch(()=>[]):Promise.resolve([])]);return de(e,t)}async function me(){try{return await Ze()}catch(e){return await(0,pe.showError)(e,{title:"Failed to Get Tabs"}),[]}}async function et(e,t,n){let r;try{return await Promise.race([e,new Promise(o=>{r=setTimeout(()=>o(n),t)})])}finally{r&&clearTimeout(r)}}function we(e,t){let n=new Set(t.map(r=>r.id));return[...e].filter(r=>n.has(r))}function h(e,t,n){return{macOS:{modifiers:e,key:n},Windows:{modifiers:t,key:n}}}var b={newTab:h(["cmd"],["ctrl"],"n"),closeTab:h(["cmd","shift"],["ctrl","shift"],"w"),deduplicateTabs:h(["cmd","shift","ctrl"],["ctrl","shift","alt"],"w"),openInNewTab:h(["cmd","shift"],["ctrl","shift"],"o"),openInDefaultBrowser:h(["cmd","opt"],["ctrl","alt"],"o"),copyUrl:h(["cmd","shift"],["ctrl","shift"],"c"),copyTitle:h(["cmd","opt"],["ctrl","alt"],"c"),copyQuery:h(["cmd","opt"],["ctrl","alt"],"c"),copyAsMarkdown:h(["cmd","ctrl"],["alt","shift"],"c"),createQuicklink:h(["cmd","shift"],["ctrl","shift"],"q")};var w=require("react/jsx-runtime");function tt({title:e,url:t,icon:n,shortcut:r}){return f?(0,w.jsx)(i.Action,{title:e,icon:n??i.Icon.Globe,shortcut:r,onAction:async()=>{try{await D(t),await(0,i.closeMainWindow)()}catch(o){await(0,T.showError)(o,{title:"Failed to open in Helium"})}}}):(0,w.jsx)(i.Action.Open,{title:e,target:t,application:J(),icon:n,shortcut:r})}function ge({subject:e="List",revalidate:t}){return(0,w.jsx)(i.Action,{title:`Reload ${e}`,icon:i.Icon.ArrowClockwise,shortcut:i.Keyboard.Shortcut.Common.Refresh,onAction:async()=>{let n=await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Reloading ${e.toLowerCase()}\u2026`});try{await Promise.resolve(t()),await(0,i.showToast)({style:i.Toast.Style.Success,title:`${e} reloaded`})}catch(r){(0,T.failToast)(n,r,{title:`Failed to reload ${e.toLowerCase()}`})}}})}function he({tabs:e,mutate:t,revalidate:n,pendingCloseIdsRef:r}={}){return ae?(0,w.jsx)(i.Action,{title:"Deduplicate Tabs",icon:i.Icon.Filter,shortcut:b.deduplicateTabs,onAction:async()=>{let o;try{let s=e??await me(),a=new Set,l=[];for(let d of s)a.has(d.url)?l.push(d):a.add(d.url);if(l.length===0){await(0,i.showToast)({style:i.Toast.Style.Success,title:"No duplicate tabs"});return}o=await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing ${(0,x.countOf)(l.length,"duplicate tab")}`});let _=l.map(d=>d.id),p=t&&n&&r?{mutate:t,revalidate:n,pendingCloseIdsRef:r}:void 0;if(p)for(let d of _)p.pendingCloseIdsRef.current.add(d);let P=[];try{p&&await p.mutate(void 0,{optimisticUpdate(d){if(!d)return[];let v=new Set(_);return d.filter(He=>!v.has(He.id))},rollbackOnError:!1,shouldRevalidateAfter:!1});for(let d of l)try{await le(d.id)?P.push(d.id):p&&p.pendingCloseIdsRef.current.delete(d.id)}catch{p&&p.pendingCloseIdsRef.current.delete(d.id)}}finally{if(p&&await rt(p.revalidate,P))for(let v of P)p.pendingCloseIdsRef.current.delete(v)}let S=P.length,F=`Closed ${S}/${l.length} duplicate ${(0,x.plural)(l.length,"tab")}`;S===l.length?(o.style=i.Toast.Style.Success,o.title=F):(0,T.failToast)(o,new Error(`${(0,x.countOf)(l.length-S,"tab")} could not be closed. Refresh and try again.`),{title:S>0?F:"Failed to close duplicates"})}catch(s){o?(0,T.failToast)(o,s,{title:"Failed to deduplicate tabs"}):await(0,T.showError)(s,{title:"Failed to deduplicate tabs"})}}}):null}function be({bookmark:e}){return(0,w.jsx)(i.Action,{title:"Open Bookmark",icon:i.Icon.ArrowRight,onAction:async()=>{try{await D(e.url),await(0,i.closeMainWindow)()}catch(t){await(0,T.showError)(t,{title:"Failed to open bookmark"})}}})}function ye({bookmark:e}){return(0,w.jsx)(tt,{title:"Open in New Tab",url:e.url,icon:i.Icon.PlusSquare,shortcut:b.openInNewTab})}function Te({bookmark:e}){return(0,w.jsx)(i.Action.CopyToClipboard,{title:"Copy URL",content:e.url,shortcut:b.copyUrl})}function ke({bookmark:e}){return(0,w.jsx)(i.Action.CopyToClipboard,{title:"Copy Title",content:e.title,shortcut:b.copyTitle})}function Ae({bookmark:e}){return(0,w.jsx)(i.Action.CopyToClipboard,{title:"Copy as Markdown",content:`[${e.title}](${e.url})`,shortcut:b.copyAsMarkdown})}function xe({url:e,name:t}){return(0,w.jsx)(i.Action.CreateQuicklink,{icon:i.Icon.Quicklink,quicklink:{link:e,name:t},shortcut:b.createQuicklink})}async function rt(e,t,n=3,r=150){if(t.length===0)return!0;for(let o=0;o<n;o+=1){try{let s=await Promise.resolve(e());if(Array.isArray(s)&&we(t,s).length===0)return!0}catch{return!1}o<n-1&&await nt(r)}return!1}function nt(e){return new Promise(t=>setTimeout(t,e))}function Pe(e,t){if(!t)return e;let n=t.toLowerCase().split(/\s+/).filter(r=>r.length>0);return n.length===0?e:e.filter(r=>{let o=r.title?.toLowerCase(),s=r.url.toLowerCase();return n.every(a=>o&&o.includes(a)||s.includes(a))})}var c=require("react/jsx-runtime");function ve(){let[e,t]=(0,Se.useState)(""),{data:n,isLoading:r,error:o,revalidate:s}=(0,C.usePromise)(Z),a=n?Pe(n,e):[];return o?(0,c.jsx)(u.List,{children:(0,c.jsx)(u.List.EmptyView,{icon:u.Icon.XMarkCircle,title:"Failed to Load Bookmarks",description:"There was an error reading your bookmarks file. Make sure Helium is installed and you have bookmarks saved."})}):(0,c.jsxs)(u.List,{isLoading:r,searchBarPlaceholder:"Search bookmarks by title or URL...",onSearchTextChange:t,throttle:!0,children:[a.length===0&&!r&&(0,c.jsx)(u.List.EmptyView,{icon:u.Icon.Bookmark,title:e?"No Bookmarks Found":"No Bookmarks",description:e?"Try a different search query":"You don't have any bookmarks yet. Start bookmarking pages in Helium!"}),a.map(l=>(0,c.jsx)(ot,{bookmark:l,revalidate:s},l.id))]})}function ot({bookmark:e,revalidate:t}){let n=[];return e.folder&&n.push({text:e.folder,icon:u.Icon.Folder}),(0,c.jsx)(u.List.Item,{title:e.title||"Untitled",subtitle:e.url,keywords:[e.url,e.title],icon:(0,C.getFavicon)(e.url,{fallback:u.Icon.Bookmark}),accessories:n,actions:(0,c.jsxs)(u.ActionPanel,{children:[(0,c.jsxs)(u.ActionPanel.Section,{children:[(0,c.jsx)(be,{bookmark:e}),(0,c.jsx)(ye,{bookmark:e})]}),(0,c.jsx)(Te,{bookmark:e}),(0,c.jsx)(ke,{bookmark:e}),(0,c.jsx)(Ae,{bookmark:e}),(0,c.jsx)(xe,{url:e.url,name:e.title||"Untitled"}),(0,c.jsx)(u.Action.Open,{title:"Open in Default Browser",target:e.url,icon:u.Icon.Globe,shortcut:b.openInDefaultBrowser}),(0,c.jsx)(he,{}),(0,c.jsx)(ge,{subject:"Bookmarks",revalidate:t})]})})}
