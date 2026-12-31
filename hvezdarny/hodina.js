(()=>{function au({pri:i,kroky:t={},zmena:e=()=>{}}){let n=v=>document.getElementById(v),s=[...document.querySelectorAll(".cast")],r=-1,a=v=>[...v.querySelectorAll("[data-krok]")].filter(b=>!b.closest("[hidden]")),o=v=>a(v).filter(b=>!b.classList.contains("odkryto")),l=v=>a(v).filter(b=>b.classList.contains("odkryto")),c=v=>+v.dataset.krok,h=v=>t[v.id]?t[v.id].zbyva():o(v).length>0;function d(){let v=s[r];n("dal-text").textContent=h(v)?t[v.id]?.popis?.()??"Uk\xE1zat":"Dal\u0161\xED",n("dal").disabled=r===s.length-1&&!h(v),n("zpet").disabled=r===0&&!(t[v.id]?t[v.id].jdeZpet():l(v).length),n("kolikata").textContent=`${r+1} / ${s.length}`,e(v.id)}function u(v,b=!0){if(v<0||v>=s.length||v===r)return;s[r]?.classList.remove("je"),r=v;let S=s[v];S.classList.add("je"),n("nadpis").textContent=S.dataset.nadpis,n("nazev-casti").textContent=S.dataset.nazev,document.querySelectorAll("#obsah button").forEach((T,E)=>T.toggleAttribute("aria-current",E===v)),b&&history.replaceState(null,"",`#${S.id}`),i(S.id),d()}function f(){let v=s[r];if(!h(v))return u(r+1);if(t[v.id])t[v.id].dal();else{let b=o(v),S=Math.min(...b.map(c));b.filter(T=>c(T)===S).forEach(T=>T.classList.add("odkryto"))}d()}function g(){let v=s[r];if(t[v.id]?t[v.id].jdeZpet():l(v).length){if(t[v.id])t[v.id].zpet();else{let b=l(v),S=Math.max(...b.map(c));b.filter(T=>c(T)===S).forEach(T=>T.classList.remove("odkryto"))}d()}else u(r-1)}let _=n("obsah");s.forEach((v,b)=>{let S=document.createElement("button");S.type="button",S.innerHTML=`<span>${b+1}</span>`,S.append(v.dataset.nazev[0].toUpperCase()+v.dataset.nazev.slice(1)),S.addEventListener("click",()=>{p(!1),u(b)}),_.querySelector("div").append(S)});let p=v=>{_.hidden=!v,n("kolikata").setAttribute("aria-expanded",v),v&&_.querySelector("[aria-current]")?.focus()};n("kolikata").addEventListener("click",()=>p(_.hidden)),document.addEventListener("pointerdown",v=>{!_.hidden&&!v.target.closest("#obsah, #kolikata")&&p(!1)}),n("dal").addEventListener("click",f),n("zpet").addEventListener("click",g),document.addEventListener("pointerup",v=>{v.target.matches?.("input[type=range]")&&v.target.blur()}),document.addEventListener("keydown",v=>{if(v.ctrlKey||v.metaKey||v.altKey)return;if(v.key==="Escape")return p(!1);let b=document.activeElement?.matches("input[type=range]");(v.key==="PageDown"||v.key==="ArrowRight"&&!b)&&(v.preventDefault(),f()),(v.key==="PageUp"||v.key==="ArrowLeft"&&!b)&&(v.preventDefault(),g())}),window.addEventListener("hashchange",()=>m());let m=()=>{let v=s.findIndex(b=>`#${b.id}`===location.hash);u(v<0?0:v,!1)};return m(),{obnov:d,jdi:v=>u(s.findIndex(b=>b.id===v))}}var Hp="https://ovajoalbyofenjbbyhcy.supabase.co/rest/v1/rpc/",Vp="sb_publishable_XWQ96Yv5YfvUtJ001hiXsw_HZpxJcAp",Sa="FYZIKA_ODPOVEDI",Jl="20261230c";var Ma,ou,lu=[],cu=()=>{try{return JSON.parse(localStorage.getItem(Sa))}catch{return null}},tc=()=>Ma===void 0?Ma=cu():Ma;function ec(i,t=!0){if(Ma=i,t)try{i?localStorage.setItem(Sa,JSON.stringify(i)):localStorage.removeItem(Sa)}catch{}lu.forEach(e=>e())}async function Ql(i,t){let e=new AbortController,n=setTimeout(()=>e.abort(),1e4);try{let s=await fetch(Hp+i,{method:"POST",headers:{apikey:Vp,"Content-Type":"application/json"},body:JSON.stringify(t),signal:e.signal});if(!s.ok)throw new Error(`datab\xE1ze odpov\u011Bd\u011Bla ${s.status}`);return await s.json()}finally{clearTimeout(n)}}var bi=()=>!!tc()?.data,hu=i=>tc()?.data?.[location.pathname.split("/").slice(-2)[0]]?.[i];async function uu(i){try{let t=await Ql("fyzika_odemkni",{p_pin:i});if(t?.stav!=="ok")return["spatne","pockej"].includes(t?.stav)?t.stav:"sit";let e=await Ql("fyzika_odpovedi_vse",{p_klic:t.klic});return e?(ec({klic:t.klic,verze:Jl,data:e}),"ok"):"sit"}catch{return"sit"}}async function Wp(){let i=tc();if(!(!i||i.verze===Jl))try{let t=await Ql("fyzika_odpovedi_vse",{p_klic:i.klic});ec(t?{...i,verze:Jl,data:t}:null)}catch{}}function du(i){if(lu.push(i),ou)return;ou=!0;let t=()=>{let e=cu();!!e?.data!==bi()&&ec(e,!1)};window.addEventListener("storage",e=>{(e.key===Sa||e.key===null)&&t()}),window.addEventListener("pageshow",e=>{e.persisted&&t()}),Wp()}var mu='<svg class="zamek" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0v2Z"/></svg>',qp={spatne:"PIN nesed\xED. Zkus to znovu.",pockej:"Moc \u0161patn\xFDch pokus\u016F. Zkus to za 15 minut.",sit:"Nejde se p\u0159ipojit. Zkontroluj internet a zkus to znovu.",cekam:"Ov\u011B\u0159uju\u2026"},Ue,kn="",sr=!1,nc;function rr(i=""){Ue.querySelectorAll(".tecky i").forEach((t,e)=>t.classList.toggle("plna",e<kn.length)),Ue.querySelector(".tecky").setAttribute("aria-label",`Zad\xE1no ${kn.length} z ${6} \u010D\xEDslic`),Ue.querySelector(".zprava").textContent=qp[i]||"",Ue.classList.toggle("ceka",sr)}async function fu(i){if(sr||kn.length>=6)return;if(kn+=i,kn.length<6)return rr();sr=!0,rr("cekam");let t=await uu(kn);if(sr=!1,kn="",!Ue.open)return;if(t!=="ok")return rr(t);let e=nc;Ue.close(),e()}var pu=()=>{sr||(kn=kn.slice(0,-1),rr())};function Xp(){Ue=document.createElement("dialog"),Ue.className="pin",Ue.tabIndex=-1,Ue.setAttribute("aria-labelledby","pin-nadpis"),Ue.innerHTML=`<h2 id="pin-nadpis">Zadej PIN</h2><p>Odpov\u011Bdi odemyk\xE1 u\u010Ditel. Tohle za\u0159\xEDzen\xED si je pak pamatuje.</p><div class="tecky" role="img">${"<i></i>".repeat(6)}</div><p class="zprava" role="status"></p><div class="klavesy">${[1,2,3,4,5,6,7,8,9].map(i=>`<button type="button" data-c="${i}">${i}</button>`).join("")}<button type="button" class="uber">Smazat</button><button type="button" data-c="0">0</button><button type="button" class="zavri">Zav\u0159\xEDt</button></div>`,Ue.addEventListener("click",i=>{let t=i.target.closest("button");t&&(t.dataset.c?fu(t.dataset.c):t.className==="uber"?pu():Ue.close())}),Ue.addEventListener("close",()=>{kn="",nc=()=>{}}),window.addEventListener("keydown",i=>{if(!(!Ue.open||i.ctrlKey||i.metaKey||i.altKey)){if(i.stopPropagation(),/^\d$/.test(i.key))i.repeat||fu(i.key);else if(i.key==="Backspace")pu();else if(["Escape","Tab","Enter"," "].includes(i.key))return;i.preventDefault()}},!0),document.body.append(Ue)}function gu(i=()=>{}){Ue||Xp(),!Ue.open&&(kn="",nc=i,rr(),Ue.showModal(),Ue.focus())}function vu(i,t){let e=i.querySelector(".otazky"),n=i.querySelector(".odpoved"),s=0,r=t.map(()=>!1),a=h=>r[h]&&bi();t.forEach((h,d)=>{let u=document.createElement("button");u.type="button",u.innerHTML=`<span>${d+1}</span><span>${h.o}</span>`,u.addEventListener("click",()=>{s=d,l(),c.zmena()}),e.append(u)});let o=n.querySelector("button");o.addEventListener("click",()=>{if(!bi())return gu(()=>{r[s]=!0,l(),c.zmena()});r[s]=!r[s],l(),c.zmena()});function l(){[...e.children].forEach((g,_)=>{g.toggleAttribute("aria-current",_===s),g.classList.toggle("hotova",a(_))}),e.scrollHeight>e.clientHeight+2&&e.children[s].scrollIntoView({block:"nearest"}),n.querySelector("h2").innerHTML=t[s].o;let h=a(s)&&hu(i.id)?.[s],{vzdy:d="",nech:u}=t[s],f=typeof h=="string"&&h?h:"<p>Odpov\u011B\u010F se nena\u010Detla.</p>";n.querySelector(".text").innerHTML=a(s)?u?`<div class="sobrazkem"><div>${d}</div><div>${f}</div></div>`:f:d,n.classList.toggle("odkryta",a(s)),o.innerHTML=a(s)?"Skr\xFDt odpov\u011B\u010F":`${bi()?"":mu}Uk\xE1zat odpov\u011B\u010F`}l();let c={zmena(){},popis:()=>a(s)||!bi()?"Dal\u0161\xED ot\xE1zka":"Uk\xE1zat",zbyva:()=>bi()&&!a(s)||s<t.length-1,dal(){bi()&&!a(s)?r[s]=!0:s++,l()},jdeZpet:()=>a(s)||s>0,zpet(){a(s)?r[s]=!1:s--,l()}};return du(()=>{l(),c.zmena()}),c}var xu=i=>i.replace(/(^|[\s>(])([aiouksvz]) (?=[^\s=])/gi,"$1$2\xA0"),$p=i=>i.replace(/(\d) (?=(?:[mk]?[VAWsg]|k?Hz|Ω|%)(?![A-Za-zÀ-ž]))/g,"$1\xA0"),Kp=i=>i.replace(/(\d) (?=\d{3}(?!\d)(?![^<>]*>))/g,"$1\xA0"),ar=i=>Kp($p(xu(xu(i)))),_u=i=>i.map(t=>({...t,o:ar(t.o)}));function yu(i,t,e){let n=[...i.querySelectorAll("[data-kotva]")],s=r=>document.createElementNS("http://www.w3.org/2000/svg",r);for(let r of n)r.dataset.dx&&(r.cara=s("path"),r.tecka=s("circle"),t.append(r.cara,r.tecka));return function(a,o,l=()=>!0){let c=parseFloat(e.fontSize);i.classList.toggle("otoceno",a.natoceni()>.5);for(let h of n){let d=h.dataset.v.split(" ").includes(o)&&l(h);if(h.hidden=!d,h.cara&&(h.cara.style.display=h.tecka.style.display=d?"":"none"),!d)continue;let[u,f]=a.bod(h.dataset.kotva),g=h.offsetWidth/2,_=h.offsetHeight/2,p=.6*c,m=u+(h.dataset.dx||0)*c,v=f+(h.dataset.dy||0)*c;if((h.cara||u>0&&f>0&&u<i.clientWidth&&f<i.clientHeight)&&(m=Math.max(g+p,Math.min(i.clientWidth-g-p,m)),v=Math.max(_+p,Math.min(i.clientHeight-_-p,v))),h.style.transform=`translate(${m.toFixed(1)}px, ${v.toFixed(1)}px) translate(-50%, -50%)`,!h.cara)continue;let b=Math.abs(m-u)>g,S=b?m+Math.sign(u-m)*g:m,T=b?v:v+Math.sign(f-v)*_;h.cara.setAttribute("d",`M${S},${T} L${u},${f}`),h.tecka.setAttribute("cx",u),h.tecka.setAttribute("cy",f),h.tecka.setAttribute("r",.38*c)}}}var oe=i=>document.getElementById(i),or="\xA0",Yp=getComputedStyle(document.documentElement),Ki=matchMedia("(prefers-reduced-motion: reduce)"),Re=(i,t)=>{let e=oe(i);e.innerHTML!==t&&(e.innerHTML=t)},Zi=(i,t)=>{let e=oe(i);e.value=t,e.style.setProperty("--dil",(e.value-e.min)/(e.max-e.min))},Yi=(i,t)=>{for(let e of oe(i).querySelectorAll("button"))e.setAttribute("aria-pressed",e.dataset.h===t)},Mu=(i,t,e)=>Ki.matches||Math.abs(t-i)<=e?t:i+Math.sign(t-i)*e,wi=(i,t,e)=>{let n=null;return{na(s){n=s},stuj(){n=null},jede:()=>n!==null,snimek(s){return n===null?!1:(i[t]=Mu(i[t],n,s*e),i[t]===n&&(n=null),n!==null)}}},wa=i=>ar(i).replace(/(\d) (?=[a-zA-Zá-žÁ-Ž°])/g,`$1${or}`);function Su({nazev:i,vytvorModel:t,stav:e,VRSTVY:n,MISTA:s,GLOB:r,VRS:a,LEGENDA:o,OTAZKY:l,OBRAZKY:c,obrazovky:h,naGlobu:d}){let u=Object.assign(e,{misto:null,toci:!Ki.matches,rozlozeno:0,vrstva:null,rychle:!1}),f=U=>new Set([...document.querySelectorAll(`#${U} [data-krok].odkryto`)].map(F=>+F.dataset.krok)).size,g="",_=0,p=!1,m=0,v=null,b=null;try{b=t(oe("platno"))}catch{document.body.classList.add("bez-modelu")}let S=oe("scena"),T=yu(S,oe("vodice"),Yp),E=U=>{u.misto=U,b?.let(U)},x={glob:{model:!0,toci:"glo-toci",bezi:()=>!u.misto,krok(U){U?E(s[U-1]):(u.misto=null,u.toci=!Ki.matches,b?.vychozi()),d?.krok?.(U,V)},prekresli(){let[U,F]=r[u.misto||""];Re("glo-nadpis",U),Re("glo-text",wa(F)),Yi("glo-mista",u.misto),oe("glo-toci").textContent=u.misto?`Zp\xE1tky na ${i}`:u.toci?"Zastavit":"Ot\xE1\u010Det",d?.prekresli?.(V)},snimek:U=>{let F=b?.letiNekam()?b.krokLetu(U,Ki.matches):!1;return d?.snimek?.(U,V)&&(F=!0),F},viditelny:U=>b.videt(U.dataset.kotva)&&!(b.letiNekam()&&u.misto)&&(!u.misto||u.misto===U.dataset.kotva)&&(d?.popisky?.(V)??!0)},vrstvy:{model:!0,krok(U){U?(v=1,u.vrstva=U===1?null:n[U-2].id):(u.rozlozeno=0,u.vrstva=null,v=null)},prekresli(){w();for(let k of S.querySelectorAll("[data-v=vrstvy]"))k.classList.toggle("je",k.dataset.typ===u.vrstva);Yi("vrs-vyber",u.vrstva);let[U,F,D]=a[u.vrstva||""];Re("vrs-nadpis",U),Re("vrs-text",wa(F)),Re("vrs-jak",wa(D))},snimek(U){if(v===null)return!1;u.rozlozeno=Mu(u.rozlozeno,v,U/1.8);let F=u.rozlozeno!==v;return F||(v=null),w(),F},viditelny:()=>u.rozlozeno>.75},srovnani:{model:!0,toci:"sro-toci",krok(U){U||(u.rychle=!1)},prekresli(){oe("sro-rychle")&&(oe("sro-rychle").textContent=u.rychle?"Zpomalit \u010Das":"Zrychlit \u010Das 250kr\xE1t")}},...h},w=()=>{Zi("vrs-r",Math.round(u.rozlozeno*100)),Re("vrs-rv",`${Math.round(u.rozlozeno*100)}${or}%`)},z=()=>x[g].pohled?.()||g,I=()=>{p||(p=!0,m=performance.now(),requestAnimationFrame(O))};function O(U){p=!1;let F=Math.min(Math.max(U-m,0),100)/1e3,D=x[g]||{};m=U;let k=!!D.snimek?.(F);D.model&&b?(D.toci&&u.toci&&(D.bezi?.()??!0)&&(b.otoc(F),k=!0),b.ukaz(u),b.kresli(),T(b,g,G=>D.viditelny?.(G)??(!G.dataset.typ||G.dataset.typ===z()))):D.model&&Re("nahrada",`<img class="nahradni" src="data/nahled-${z()}.webp" alt=""><p>3D model se tady nespustil, m\xEDsto n\u011Bj je obr\xE1zek.</p>`),k&&!p&&!document.hidden&&(p=!0,requestAnimationFrame(O))}document.addEventListener("visibilitychange",()=>{document.hidden||I()}),b?.ovladani.addEventListener("change",I);function B(){let U=x[g];if(!U)return I();if(U.prekresli?.(),U.toci&&(g!=="glob"&&(oe(U.toci).textContent=u.toci?"Zastavit":U.stojici||"Ot\xE1\u010Det"),oe(U.toci).style.visibility=b?"":"hidden"),U.model){let F=o[z()];oe("legenda").textContent=wa(typeof F=="function"?F(u):F);for(let D of document.querySelectorAll(`#${g} [data-jen-3d]`))D.style.visibility=b?"":"hidden"}I()}let V={stav:u,model:b,prekresli:B,kresli:I,nejbliz:null,cast:()=>g,odkryto:()=>_};V.klik=(U,F)=>oe(U)?.addEventListener("click",D=>{let k=D.target.closest("button");k&&(F(k.dataset.h),B())}),V.posuvnik=(U,F)=>oe(U)?.addEventListener("input",D=>{F(+D.target.value),B()}),oe("popisky").addEventListener("click",()=>{let U=S.classList.toggle("bez-popisku");oe("popisky").setAttribute("aria-pressed",!U)}),oe("narovnat").addEventListener("click",()=>{g==="glob"&&(u.misto=null),b&&(b.vychozi(),B())}),V.klik("glo-mista",U=>{E(U),d?.misto?.(U,V)});for(let[U,F]of Object.entries(x))F.toci&&oe(F.toci)&&oe(F.toci).addEventListener("click",()=>{U==="glob"&&u.misto?(u.misto=null,u.toci=!0,b?.vychozi()):u.toci=!u.toci,B()});oe("sro-rychle")?.addEventListener("click",()=>{u.rychle=!u.rychle,u.toci=!0,B()}),V.posuvnik("vrs-r",U=>{u.rozlozeno=U/100,v=null}),oe("vrs-vyber")&&(oe("vrs-vyber").innerHTML=n.map(U=>`<button type="button" data-h="${U.id}" class="${U.jiste?"":"nejiste"}" style="--c:#${U.barva.toString(16).padStart(6,"0")}"><i></i>${U.nazev}</button>`).join("")),V.klik("vrs-vyber",U=>{u.vrstva=u.vrstva===U&&u.rozlozeno===1?null:U,u.vrstva&&u.rozlozeno<1&&(v=1)});for(let[U,F]of Object.entries(c))oe(U).innerHTML=F;let P={list:vu(oe("list"),l)};function X(){if(b&&x[g]?.model&&S.clientWidth){let U=u.misto;b.velikost(S.clientWidth,S.clientHeight),g==="glob"&&U&&(b.let(U),b.krokLetu(0,!0))}I()}return V.spust=()=>{let U=au({kroky:P,pri(F){g=F,_=f(F);let D=x[F];D?.model?(oe(`misto-${F}`).append(oe("obr-model")),D.krok?.(_),b?.pohled(z()),X(),F==="glob"&&u.misto&&(E(u.misto),b?.krokLetu(0,!0))):D?.krok?.(_),B()},zmena(F){let D=f(F);D!==_&&(_=D,x[F]?.krok?.(D)),B()}});for(let F of Object.values(P))F.zmena=U.obnov;document.fonts.ready.then(()=>{b?.prekresli(),I()}),new ResizeObserver(X).observe(S),window.__hodina=V},V}var Rn=(i,t=0)=>{let[e,n]=Math.abs(i).toFixed(t).split(".");return(i<0&&+Math.abs(i).toFixed(t)?"\u2212":"")+e.replace(/\B(?=(\d{3})+(?!\d))/g,"\xA0")+(n?`,${n}`:"")};var Zp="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",ms=(()=>{let i=atob(Zp),t=i.length/5,e=new DataView(Uint8Array.from(i,n=>n.charCodeAt(0)).buffer);return Array.from({length:t},(n,s)=>({ra:e.getUint16(s*5,!0)/65535*360,de:e.getInt16(s*5+2,!0)/32767*90,m:e.getUint8(s*5+4)/25-2}))})(),Ea={And:[[[30.97,42.33],[17.43,35.62],[9.83,30.86],[2.1,29.09]],[[14.3,23.42],[11.83,24.27],[9.64,29.31],[9.83,30.86],[9.22,33.72],[354.53,43.27],[345.48,42.33]],[[354.53,43.27],[355.1,44.33],[354.39,46.46]],[[17.43,35.62],[14.19,38.5],[12.45,41.08],[17.38,47.24],[24.5,48.63]],[[355.1,44.33],[356.51,46.42]]],Ant:[[[142.31,-35.95],[156.79,-31.07],[164.18,-37.14]]],Aps:[[[221.97,-79.04],[245.09,-78.7],[250.77,-77.52],[248.36,-78.9]]],Aqr:[[[311.92,-9.5],[313.16,-8.98],[322.89,-5.57],[331.45,-.32],[335.41,-1.39],[337.21,-.02],[338.84,-.12],[343.15,-7.58],[349.48,-9.18],[347.36,-21.17]],[[322.89,-5.57],[331.61,-13.87]],[[331.45,-.32],[334.21,-7.78]],[[337.21,-.02],[336.32,1.38]],[[350.74,-20.1],[349.48,-9.18],[355.44,-17.82]]],Aql:[[[296.56,10.61],[297.7,8.87],[298.83,6.41],[302.83,-.82],[298.12,1.01],[291.37,3.11],[286.35,13.86],[297.7,8.87],[291.37,3.11],[286.56,-4.88]]],Ara:[[[261.35,-56.38],[262.77,-60.68],[252.45,-59.04],[254.66,-55.99],[254.9,-53.16],[262.96,-49.88],[261.32,-55.53]]],Ari:[[[42.5,27.26],[31.79,23.46],[28.66,20.81],[28.38,19.29]]],Aur:[[[89.88,44.95],[79.17,46],[76.63,41.23],[74.25,33.17],[81.57,28.61],[89.93,37.21],[89.88,44.95],[89.88,54.28],[79.17,46],[75.49,43.82],[75.62,41.08]]],Boo:[[[206.82,17.46],[208.67,18.4],[213.92,19.18],[217.96,30.37],[218.02,38.31],[225.49,40.39],[228.88,33.31],[221.25,27.07],[213.92,19.18],[220.29,13.73]],[[218.02,38.31],[214.1,46.09],[213.37,51.79],[216.3,51.85],[214.1,46.09]]],Cae:[[[67.71,-44.95],[70.14,-41.86],[70.51,-37.14],[76.1,-35.48]]],Cam:[[[74.32,53.75],[75.85,60.44],[73.51,66.34],[57.59,71.33],[57.38,65.53],[52.27,59.94]],[[73.51,66.34],[94.71,69.32],[105.02,76.98]]],Cnc:[[[134.62,11.86],[131.17,18.15],[130.82,21.47],[131.67,28.77]],[[131.17,18.15],[124.13,9.19]]],CVn:[[[194,38.31],[188.44,41.36]]],CMa:[[[95.67,-17.96],[101.29,-16.72],[105.76,-23.83],[107.1,-26.39],[105.43,-27.93],[104.66,-28.97],[95.08,-30.06]],[[111.02,-29.3],[107.1,-26.39]],[[101.29,-16.72],[104.03,-17.05],[105.94,-15.63],[103.55,-12.04],[104.03,-17.05]]],CMi:[[[114.83,5.22],[111.79,8.29]]],Cap:[[[304.41,-12.51],[305.25,-14.78],[307.22,-17.81],[311.52,-25.27],[312.96,-26.92],[321.67,-22.41],[326.76,-16.13],[325.02,-16.66],[320.56,-16.83],[316.49,-17.23],[304.41,-12.51]]],Car:[[[99.44,-43.2],[95.99,-52.7],[138.3,-69.72],[153.43,-70.04],[160.74,-64.39],[158.01,-61.69],[154.27,-61.33],[139.27,-59.28],[125.63,-59.51],[119.19,-52.98],[122.38,-47.34],[131.18,-54.71],[139.27,-59.28]],[[160.74,-64.39],[166.64,-62.42],[167.14,-61.95],[168.15,-60.32],[167.15,-58.98],[163.37,-58.85],[158.01,-61.69]]],Cas:[[[28.6,63.67],[21.45,60.24],[14.18,60.72],[10.13,56.54],[2.29,59.15]]],Cen:[[[170.25,-54.49],[182.09,-50.72],[187.01,-50.23],[190.38,-48.96],[204.97,-53.47],[208.88,-47.29],[207.4,-42.47],[207.38,-41.69],[211.67,-36.37],[218.88,-42.16],[224.79,-42.1]],[[207.38,-41.69],[200.15,-36.71]],[[219.9,-60.84],[204.97,-53.47],[210.96,-60.37]],[[187.01,-50.23],[182.91,-52.37],[172.94,-59.44]]],Cep:[[[307.4,62.99],[311.32,61.84],[319.64,62.59],[325.88,58.78],[333.76,57.04],[332.71,58.2],[337.29,58.42],[342.42,66.2],[354.84,77.63],[322.17,70.56],[319.64,62.59]],[[322.17,70.56],[342.42,66.2]]],Cet:[[[40.83,3.24],[38.97,5.59],[37.04,8.46],[41.24,10.11],[44.93,8.91],[45.57,4.09],[40.83,3.24],[39.87,.33],[34.84,-2.98],[27.87,-10.34],[26.02,-15.94],[10.9,-17.99],[4.86,-8.82],[17.15,-10.18],[21.01,-8.18],[27.87,-10.34]]],Cha:[[[124.63,-76.92],[158.87,-78.61],[161.32,-80.47],[184.59,-79.31],[179.91,-78.22],[158.87,-78.61]]],Cir:[[[229.38,-58.8],[220.63,-64.98],[230.84,-59.32]]],Col:[[[95.53,-33.44],[87.74,-35.77],[84.91,-34.07],[82.8,-35.47]],[[87.74,-35.77],[89.79,-42.82]]],Com:[[[197.5,17.53],[197.97,27.88],[186.73,28.27]]],CrA:[[[284.68,-37.11],[286.6,-37.06],[287.37,-37.9],[287.51,-39.34],[287.09,-40.5],[285.78,-42.1],[282.4,-43.43],[278.38,-42.31]]],CrB:[[[233.23,31.36],[231.96,29.11],[233.67,26.71],[235.69,26.3],[237.4,26.07],[239.4,26.88],[240.36,29.85]]],Crv:[[[182.1,-24.73],[182.53,-22.62],[183.95,-17.54],[187.47,-16.52],[188.6,-23.4],[182.53,-22.62]]],Crt:[[[174.17,-9.8],[171.15,-10.86],[169.84,-14.78],[164.94,-18.3],[167.91,-22.83],[170.84,-18.78],[171.22,-17.68],[176.19,-18.35],[179,-17.15]],[[169.84,-14.78],[171.22,-17.68]]],Cru:[[[191.93,-59.69],[183.79,-58.75]],[[186.65,-63.1],[187.79,-57.11]]],Cyg:[[[318.23,30.23],[311.55,33.97],[305.56,40.26],[296.24,45.13],[292.43,51.73],[289.28,53.37]],[[310.36,45.28],[305.56,40.26],[299.08,35.08],[292.68,27.96]]],Del:[[[308.3,11.3],[309.39,14.6],[309.91,15.91],[311.66,16.12],[310.86,15.07],[309.39,14.6]]],Dor:[[[64.01,-51.49],[68.5,-55.05],[83.41,-62.49],[86.19,-65.74],[88.53,-63.09],[83.41,-62.49],[76.38,-57.47],[68.5,-55.05]]],Dra:[[[268.38,56.87],[269.15,51.49],[262.61,52.3],[263.07,55.17],[268.38,56.87],[288.14,67.66],[275.19,71.34],[257.2,65.71],[246,61.51],[240.47,58.57],[231.23,58.97],[211.1,64.38],[188.37,69.79],[172.85,69.33]],[[275.19,71.34],[275.26,72.73]],[[288.14,67.66],[297.04,70.27]]],Equ:[[[318.96,5.25],[318.62,10.01],[317.59,10.13]]],Eri:[[[76.96,-5.09],[71.38,-3.25],[69.08,-3.35],[62.97,-6.84],[59.51,-13.51],[56.54,-12.1],[55.81,-9.76],[53.23,-9.46],[44.11,-8.9],[41.03,-13.86],[41.28,-18.57],[45.6,-23.62],[49.88,-21.76],[53.45,-21.63],[56.71,-23.25],[68.89,-30.56],[66.01,-34.02],[64.47,-33.8],[57.36,-36.2],[54.27,-40.27],[49.98,-43.07],[44.57,-40.3],[40.17,-39.86],[36.75,-47.7],[34.13,-51.51],[28.99,-51.61],[24.43,-57.24]]],For:[[[48.02,-28.99],[42.27,-32.41],[31.12,-29.3]]],Gem:[[[93.72,22.51],[95.74,22.51],[100.98,25.13],[107.78,30.25],[113.65,31.89],[116.33,28.03],[113.98,26.9],[110.03,21.98],[106.03,20.57],[99.43,16.4],[101.32,12.9]],[[110.03,21.98],[109.52,16.54]]],Gru:[[[345.22,-52.75],[342.14,-51.32],[340.67,-46.88],[337.44,-43.75],[332.06,-46.96],[340.67,-46.88]],[[337.32,-43.5],[333.9,-41.35],[331.53,-39.54],[328.48,-37.36]]],Her:[[[245.48,19.15],[247.56,21.49],[250.32,31.6],[250.72,38.92],[248.53,42.44],[244.94,46.31],[242.19,44.93],[238.17,42.45]],[[250.32,31.6],[255.07,30.93]],[[250.72,38.92],[258.76,36.81]],[[269.06,37.25],[260.92,37.15],[258.76,36.81],[255.07,30.93],[258.76,24.84],[266.61,27.72],[269.44,29.25],[271.89,28.76]],[[258.66,14.39],[247.56,21.49]]],Hor:[[[63.5,-42.29],[40.64,-50.8],[39.35,-52.54],[40.17,-54.55],[45.9,-59.74],[44.7,-64.07]]],Hya:[[[131.69,6.42],[132.11,5.84],[130.81,3.4],[129.69,3.34],[129.41,5.7],[131.69,6.42],[133.85,5.95],[138.59,2.31],[144.96,-1.14],[141.9,-8.66],[147.87,-14.85],[152.65,-12.35],[156.52,-16.84],[162.41,-16.19],[173.25,-31.86],[178.23,-33.91],[199.73,-23.17],[211.59,-26.68],[222.57,-27.96]]],Hyi:[[[6.44,-77.25],[56.81,-74.24],[39.9,-68.27],[35.44,-68.66],[28.73,-67.65],[29.69,-61.57]]],Ind:[[[309.39,-47.29],[311.01,-51.92],[313.7,-58.45],[329.48,-54.99],[319.97,-53.45],[309.39,-47.29]]],Lac:[[[335.89,52.23],[337.82,50.28],[337.38,47.71],[335.26,46.54],[337.62,43.12],[340.13,44.28],[337.38,47.71],[336.13,49.48],[335.89,52.23]],[[337.62,43.12],[333.47,39.71],[333.99,37.75]]],Leo:[[[152.09,11.97],[151.83,16.76],[154.99,19.84],[168.53,20.52],[177.26,14.57],[168.56,15.43],[152.09,11.97]],[[154.99,19.84],[154.17,23.42],[148.19,26.01],[146.46,23.77]]],LMi:[[[151.86,35.24],[156.48,33.8],[163.33,34.21],[156.97,36.71],[151.86,35.24],[143.56,36.4]]],Lep:[[[91.54,-14.94],[89.1,-14.17],[86.74,-14.82],[83.18,-17.82],[78.23,-16.21],[76.37,-22.37],[82.06,-20.76],[86.12,-22.45],[87.83,-20.88]],[[78.31,-12.94],[78.23,-16.21],[79.89,-13.18]]],Lib:[[[226.02,-25.28],[222.72,-16.04],[229.25,-9.38],[233.88,-14.79],[234.26,-28.14],[234.66,-29.78]],[[222.72,-16.04],[233.88,-14.79]]],Lup:[[[237.74,-33.63],[234.94,-34.41],[230.45,-36.26],[230.34,-40.65],[224.63,-43.13],[220.48,-47.39],[228.07,-52.1],[229.63,-47.88],[230.67,-44.69],[233.79,-41.17],[240.03,-38.4],[241.65,-36.8]],[[230.34,-40.65],[233.79,-41.17]]],Lyn:[[[94.91,59.01],[104.32,58.42],[111.68,49.21],[125.71,43.19],[135.16,41.78],[139.71,36.8],[140.26,34.39]]],Lyr:[[[281.19,37.61],[281.09,39.61],[279.23,38.78],[281.19,37.61],[283.63,36.9],[284.74,32.69],[282.52,33.36],[281.19,37.61]]],Men:[[[92.56,-74.75],[82.97,-76.34],[73.8,-74.94],[75.68,-71.31]]],Mic:[[[312.49,-33.78],[312.12,-43.99],[320.19,-40.81],[319.48,-32.17],[315.32,-32.26],[312.49,-33.78]]],Mon:[[[115.31,-9.55],[122.15,-2.98],[107.97,-.49],[97.2,-7.03],[93.71,-6.27]],[[107.97,-.49],[101.97,2.41],[95.94,4.59],[98.23,7.33],[100.24,9.9]]],Mus:[[[176.4,-66.73],[184.39,-67.96],[189.3,-69.14],[191.57,-68.11],[195.57,-71.55],[188.12,-72.13],[189.3,-69.14]]],Nor:[[[241.62,-45.17],[246.8,-47.55],[244.96,-50.16],[240.8,-49.23],[241.62,-45.17]]],Oct:[[[216.73,-83.67],[341.51,-81.38],[325.37,-77.39],[216.73,-83.67]]],Oph:[[[269.76,-9.77],[266.97,2.71],[265.87,4.57],[263.73,12.56],[254.42,9.38],[247.73,1.98],[243.59,-3.69],[244.58,-4.69],[249.29,-10.57],[257.59,-15.72]],[[254.42,9.38],[249.29,-10.57],[247.78,-16.61],[246.76,-18.46],[246.03,-20.04],[246.4,-23.45]],[[265.87,4.57],[257.59,-15.72],[260.5,-25],[261.84,-29.87]]],Ori:[[[91.89,14.77],[88.6,20.28],[90.98,20.14],[92.98,14.21],[90.6,9.65],[88.79,7.41],[81.28,6.35],[73.72,10.15]],[[74.64,1.71],[73.56,2.44],[72.8,5.61],[72.46,6.96],[72.65,8.9],[73.72,10.15],[74.09,13.51],[76.14,15.4],[77.42,15.6]],[[78.63,-8.2],[81.12,-2.4],[83,-.3],[81.28,6.35],[83.78,9.93],[88.79,7.41],[85.19,-1.94],[86.94,-9.67]],[[85.19,-1.94],[84.05,-1.2],[83,-.3]]],Pav:[[[306.41,-56.74],[311.24,-66.2],[302.18,-66.18],[283.05,-62.19],[275.81,-61.49],[272.15,-63.67],[266.43,-64.72],[280.76,-71.43],[300.15,-72.91],[311.24,-66.2],[321.61,-65.37]]],Peg:[[[332.5,33.18],[340.75,30.22],[345.94,28.08],[2.1,29.09],[3.31,15.18],[346.19,15.21],[341.67,12.17],[340.37,10.83],[332.55,6.2],[326.05,9.88]],[[346.19,15.21],[345.94,28.08],[342.5,24.6],[341.63,23.57],[331.75,25.35],[326.16,25.64]]],Per:[[[56.08,32.29],[58.53,31.88],[59.74,35.79],[59.46,40.01],[56.3,42.58],[55.73,47.79],[54.12,48.19],[51.08,49.86],[46.2,53.51],[42.67,55.9],[43.56,52.76],[47.27,49.61],[47.37,44.86],[47.04,40.96],[47.82,39.61],[46.29,38.84],[44.69,39.66],[44.92,41.03],[47.04,40.96]],[[61.65,50.35],[63.72,48.41],[62.17,47.71],[55.73,47.79]],[[47.27,49.61],[41.05,49.23],[25.92,50.69]]],Phe:[[[6.57,-42.31],[16.52,-46.72],[22.09,-43.32],[22.81,-49.07],[17.1,-55.25],[16.52,-46.72],[2.35,-45.75],[6.57,-42.31]]],Pic:[[[102.05,-61.94],[87.46,-56.17],[86.82,-51.07]]],Psc:[[[18.44,24.58],[17.92,30.09],[19.87,27.26],[18.44,24.58],[17.86,21.03],[22.87,15.35],[26.35,9.16],[30.51,2.76],[28.39,3.19],[25.36,5.49],[22.55,6.14],[18.43,7.58],[15.74,7.89],[12.17,7.59],[359.83,6.86],[354.99,5.63],[351.99,6.38],[350.09,5.38],[349.29,3.28],[351.73,1.26],[355.51,1.78],[356.6,3.49],[354.99,5.63]],[[349.29,3.28],[345.97,3.82]]],PsA:[[[340.16,-27.04],[344.41,-29.62],[343.99,-32.54],[343.13,-32.88],[337.88,-32.35],[332.1,-32.99],[326.24,-33.03],[326.93,-30.9],[332.1,-32.99],[340.16,-27.04]]],Pup:[[[99.44,-43.2],[109.29,-37.1],[113.85,-28.37],[114.71,-26.8],[117.32,-24.86],[119.21,-22.88],[121.89,-24.3],[120.9,-40],[122.38,-47.34]],[[117.32,-24.86],[117.02,-25.94],[115.95,-28.95],[113.85,-28.37]]],Pyx:[[[120.9,-40],[130.03,-35.31],[130.9,-33.19],[132.63,-27.71]]],Ret:[[[63.61,-62.47],[64.12,-59.3],[59.69,-61.4],[56.05,-64.81],[63.61,-62.47]]],Sge:[[[295.02,18.01],[296.85,18.53],[299.69,19.49]],[[295.26,17.48],[296.85,18.53]]],Sgr:[[[274.41,-36.76],[276.04,-34.38],[275.25,-29.83],[276.99,-25.42],[273.44,-21.06]],[[290.66,-44.46],[290.97,-40.62],[285.65,-29.88],[281.41,-26.99],[276.99,-25.42]],[[298.82,-41.87],[299.93,-35.28],[298.96,-26.3],[294.18,-24.88],[291.32,-24.51],[288.89,-25.26],[283.82,-26.3],[281.41,-26.99],[275.25,-29.83],[271.45,-30.42],[276.04,-34.38],[285.65,-29.88],[286.74,-27.67],[283.82,-26.3],[286.17,-21.74],[287.44,-21.02],[289.41,-18.95],[290.42,-17.85],[290.43,-15.96]],[[286.17,-21.74],[284.43,-21.11],[283.54,-22.74],[283.82,-26.3]]],Sco:[[[239.71,-26.11],[240.08,-22.62],[241.36,-19.81]],[[240.08,-22.62],[245.3,-25.59],[247.35,-26.43],[248.97,-28.22],[252.54,-34.29],[252.97,-38.05],[253.65,-42.36],[258.04,-43.24],[264.33,-43],[266.9,-40.13],[265.62,-39.03],[263.4,-37.1]]],Scl:[[[14.65,-29.36],[357.23,-28.13],[349.71,-32.53],[353.24,-37.82]]],Sct:[[[278.8,-8.24],[281.79,-4.75],[280.57,-9.05],[277.3,-14.57],[278.8,-8.24]]],Ser:[[[257.59,-15.72],[264.4,-15.4],[269.76,-9.77],[270.77,-8.18],[275.33,-2.9],[284.05,4.2]]],Sex:[[[151.98,-.37],[148.13,-8.11],[157.37,-2.74],[157.57,-.64]]],Tau:[[[84.41,21.14],[68.98,16.51],[67.17,15.87],[64.95,15.63],[65.73,17.54],[67.15,19.18],[81.57,28.61]],[[64.95,15.63],[60.17,12.49],[51.79,9.73],[60.79,5.99]],[[51.79,9.73],[51.2,9.03],[54.22,.4]]],Tel:[[[272.81,-45.95],[276.74,-45.97],[277.21,-49.07]]],Tri:[[[28.27,29.58],[32.39,34.99],[34.33,33.85],[28.27,29.58]]],TrA:[[[252.17,-69.03],[238.79,-63.43],[229.73,-68.68],[252.17,-69.03]]],Tuc:[[[334.63,-60.26],[349.36,-58.24],[7.89,-62.96],[5.02,-64.87],[359.98,-65.58],[336.83,-64.97],[334.63,-60.26]]],UMa:[[[183.86,57.03],[165.93,61.75],[165.46,56.38],[178.46,53.69],[183.86,57.03],[193.51,55.96],[200.98,54.93],[206.89,49.31]],[[178.46,53.69],[176.51,47.78],[169.62,33.09],[169.55,31.53]],[[176.51,47.78],[167.42,44.5],[155.58,41.5]],[[167.42,44.5],[154.27,42.91]],[[165.93,61.75],[142.88,63.06],[127.57,60.72],[147.75,59.04],[165.46,56.38]],[[165.46,56.38],[148.03,54.06],[143.21,51.68],[134.8,48.04]],[[135.91,47.16],[143.21,51.68]]],UMi:[[[236.01,77.79],[244.38,75.76],[230.18,71.83],[222.68,74.16],[236.01,77.79],[251.49,82.04],[263.05,86.59],[37.95,89.26]]],Vel:[[[131.18,-54.71],[140.53,-55.01],[149.22,-54.57],[161.69,-49.42],[153.68,-42.12],[142.68,-40.47],[137,-43.43],[122.38,-47.34]]],Vir:[[[176.46,6.53],[177.67,1.76],[184.98,-.67],[190.42,-1.45],[197.49,-5.54],[201.3,-11.16],[214,-6],[220.77,-5.66]],[[195.54,10.96],[193.9,3.4],[190.42,-1.45]],[[197.49,-5.54],[203.67,-.6],[210.41,1.54],[221.56,1.89]]],Vol:[[[135.61,-66.4],[126.43,-66.14],[121.98,-68.62],[109.21,-67.96],[107.19,-70.5],[121.98,-68.62],[135.61,-66.4]]],Vul:[[[289.05,21.39],[292.18,24.66],[298.37,24.08],[300.28,27.75],[303.94,27.81]]]};var Ei=Math.PI/180,jp=(i,t,e)=>Math.max(t,Math.min(e,i)),vn=50,Jp=15,ji=(i,t)=>{let e=i*Ei,n=t*Ei,s=Math.sin(e),r=Math.cos(e),a=Math.sin(n),o=Math.cos(n);return[-a,o,0,r*o,r*a,s,s*o,s*a,-r]},Pn=(i,t)=>{let e=i*Ei,n=t*Ei;return[Math.cos(n)*Math.cos(e),Math.cos(n)*Math.sin(e),Math.sin(n)]},Ti=(i,[t,e,n])=>[0,3,6].map(s=>i[s]*t+i[s+1]*e+i[s+2]*n),lr=([i,t,e])=>({vyska:Math.asin(jp(t,-1,1))/Ei,azimut:(Math.atan2(i,-e)/Ei+360)%360}),Aa=(i,t)=>{let e=i*Ei,n=t*Ei;return[Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n)]},Qp={de:20},Ai=.17,ai=.075;var oi=i=>lr(Ti(ji(vn,i*Jp),Pn(0,Qp.de))),Ta=(i,t)=>{let e=oi(i),n=Aa(e.azimut-t,e.vyska);return Math.abs(n[0])<Ai&&-n[2]>-Ai},bu=i=>{let t=Math.round((i%24+24)%24*60)%1440;return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},wu=i=>["sever","severov\xFDchod","v\xFDchod","jihov\xFDchod","jih","jihoz\xE1pad","z\xE1pad","severoz\xE1pad"][Math.round(i/45)%8],Eu=(i,t)=>({smernice:-t/i}),ic=(i,t)=>t*t/(4*i);var Ca=.05,Ra=[.05,.1,.2,.5,1,2,5,10],Au=i=>(i/Ca)**2,Pa={ondrejov:{d:2},vlt:{d:8.2},keck:{d:10,dilku:36,hrana:.9},elt:{d:39,dilku:798,hrana:.725}};function Tu({dilku:i,hrana:t},e){let n=t*Math.sqrt(3)+.012,s=[],r=24;for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++)s.push([n*(a+o/2),n*o*Math.sqrt(3)/2]);return s.map(([a,o])=>[a,o,Math.hypot(a,o)]).sort((a,o)=>a[2]-o[2]).slice(e,e+i)}var sc=26,Ia=(i,t,e,n)=>{let s=i*2.39996,r=Math.sqrt((i+.5)/sc),a=e*(n?.12:1),o=.55*Math.sin(1.7*t+3*s)+.45*Math.sin(2.9*t+7*r+s),l=.55*Math.cos(1.3*t+5*s+1)+.45*Math.sin(2.3*t+9*r+2*s);return[a*o,a*l]},rc=[{id:"jizerka",mez:5.72,asi:1900},{id:"mesto",mez:3.75,asi:200},{id:"velkomesto",mez:1.85,asi:20}],La=80,Cu=(i,t=vn,e=La)=>{let n=ji(t,e),s=[];for(let r of ms){if(r.m>i)break;let a=Ti(n,Pn(r.ra,r.de));a[1]>0&&s.push({...lr(a),m:r.m,d:a})}return s},cr=ms.filter(i=>i.de>89)[0];var zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},md=0,Gc=1,gd=2;var na=1,xd=2,Ks=3,Gi=0,Ie=1,Ze=2,ls=0,Ys=1,ia=2,Hc=3,Vc=4,vd=5;var cs=100,_d=101,yd=102,Md=103,Sd=104,bd=200,wd=201,Ed=202,Ad=203,Wc=204,qc=205,Td=206,Cd=207,Rd=208,Pd=209,Id=210,Ld=211,Dd=212,Nd=213,Ud=214,co=0,ho=1,uo=2,Ds=3,fo=4,po=5,mo=6,go=7,Xc=0,Od=1,Fd=2,ei=0,$c=1,Kc=2,Yc=3,Zc=4,jc=5,Jc=6,Qc=7;var th=300,hs=301,Zs=302,Yo=303,Zo=304,ns=1e3,Zn=1001,xo=1002,Ye=1003,kd=1004;var sa=1005;var cn=1006,jo=1007;var xi=1008;var fn=1009,eh=1010,nh=1011,js=1012,Jo=1013,Vn=1014,Nn=1015,Wn=1016,Qo=1017,tl=1018,us=1020,ih=35902,sh=35899,rh=1021,ah=1022,qn=1023,pi=1026,vi=1027,el=1028,nl=1029,Hi=1030,il=1031;var sl=1033,ra=33776,aa=33777,oa=33778,la=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,ca=37490,pl=37491,ml=37808,gl=37809,xl=37810,vl=37811,_l=37812,yl=37813,Ml=37814,Sl=37815,bl=37816,wl=37817,El=37818,Al=37819,Tl=37820,Cl=37821,Rl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,ha=36285,Nl=36286;var br=2300,vo=2301,ao=2302,Pc=2303,Ic=2400,Lc=2401,Dc=2402;var zd=3200;var Ul=0,Bd=1,_i="",ze="srgb",wr="srgb-linear",Er="linear",me="srgb";var oo=7680;var Gd=519,Hd=512,Vd=513,Wd=514,oh=515,qd=516,Xd=517,lh=518,ch=519,$d=35044;var hh="300 es",Ln=2e3,Ns=2001;function tm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){let i=Us("canvas");return i.style.display="block",i}var Ru={},Os=null;function uh(...i){let t="THREE."+i.shift();Os?Os("log",t,...i):console.log(t,...i)}function Yd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=Yd(i);let t="THREE."+i.shift();if(Os)Os("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=Yd(i);let t="THREE."+i.shift();if(Os)Os("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vr(...i){let t=i.join(" ");t in Ru||(Ru[t]=!0,kt(...i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jd={[co]:co,[uo]:mo,[fo]:fo,[Ds]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:Ds},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,_r=Math.PI/180,Fs=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function nm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function im(i,t,e){return i!==t?(e-i)/(t-i):0}function yr(i,t,e){return(1-e)*i+e*t}function sm(i,t,e,n){return yr(i,t,1-Math.exp(-e*n))}function rm(i,t=1){return t-Math.abs(dh(i,t*2)-t)}function am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cm(i,t){return i+Math.random()*(t-i)}function hm(i){return i*(.5-Math.random())}function um(i){i!==void 0&&(Pu=i);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dm(i){return i*_r}function fm(i){return i*Fs}function pm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ph(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(i,t){if(t.constructor===Float32Array)return i;let e=ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qd(i,t){if(t.constructor===Float32Array)return i;let e=ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mh={DEG2RAD:_r,RAD2DEG:Fs,generateUUID:ds,clamp:Qt,euclideanModulo:dh,mapLinear:nm,inverseLerp:im,lerp:yr,damp:sm,pingpong:rm,smoothstep:am,smootherstep:om,randInt:lm,randFloat:cm,randFloatSpread:hm,seededRandom:um,degToRad:dm,radToDeg:fm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:fh,setQuaternionFromProperEuler:gm,normalize:Qd,denormalize:Jd},Mh=class Mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var xt=Mh,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sh=class Sh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sh.prototype.isVector3=!0;var L=Sh,ac=new L,Iu=new Sn,bh=class bh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],b=s[4],S=s[7],T=s[2],E=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*p+o*b+l*E,r[6]=a*m+o*S+l*x,r[1]=c*_+h*v+d*T,r[4]=c*p+h*b+d*E,r[7]=c*m+h*S+d*x,r[2]=u*_+f*v+g*T,r[5]=u*p+f*b+g*E,r[8]=u*m+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bh.prototype.isMatrix3=!0;var Bt=bh,oc=new Bt,Lu=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ie=xm();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=Us("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var _m=0,cc=new L,rn=class i extends Hn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=cn,a=xi,o=qn,l=fn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ds(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=th;rn.DEFAULT_ANISOTROPY=1;var wh=class wh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(f+1)/2,T=(m+1)/2,E=(h+u)/4,x=(d+_)/4,w=(g+p)/4;return b>S&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=x/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wh.prototype.isVector4=!0;var Ee=wh,yo=class extends Hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ko=class Ko{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,Mm)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(n,_n),Ci.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(n,_n)),Ci.normalize(),Da.crossVectors(_n,Ci),s[0]=Ci.x,s[4]=Da.x,s[8]=_n.x,s[1]=Ci.y,s[5]=Da.y,s[9]=_n.y,s[2]=Ci.z,s[6]=Da.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],b=n[7],S=n[11],T=n[15],E=s[0],x=s[4],w=s[8],z=s[12],I=s[1],O=s[5],B=s[9],V=s[13],P=s[2],X=s[6],U=s[10],F=s[14],D=s[3],k=s[7],G=s[11],Y=s[15];return r[0]=a*E+o*I+l*P+c*D,r[4]=a*x+o*O+l*X+c*k,r[8]=a*w+o*B+l*U+c*G,r[12]=a*z+o*V+l*F+c*Y,r[1]=h*E+d*I+u*P+f*D,r[5]=h*x+d*O+u*X+f*k,r[9]=h*w+d*B+u*U+f*G,r[13]=h*z+d*V+u*F+f*Y,r[2]=g*E+_*I+p*P+m*D,r[6]=g*x+_*O+p*X+m*k,r[10]=g*w+_*B+p*U+m*G,r[14]=g*z+_*V+p*F+m*Y,r[3]=v*E+b*I+S*P+T*D,r[7]=v*x+b*O+S*X+T*k,r[11]=v*w+b*B+S*U+T*G,r[15]=v*z+b*V+S*F+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],v=l*f-c*u,b=o*f-c*d,S=o*u-l*d,T=a*f-c*h,E=a*u-l*h,x=a*d-o*h;return e*(_*v-p*b+m*S)-n*(g*v-p*T+m*E)+s*(g*b-_*T+m*x)-r*(g*S-_*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=e*o-n*a,b=e*l-s*a,S=e*c-r*a,T=n*l-s*o,E=n*c-r*o,x=s*c-r*l,w=h*_-d*g,z=h*p-u*g,I=h*m-f*g,O=d*p-u*_,B=d*m-f*_,V=u*m-f*p,P=v*V-b*B+S*O+T*I-E*z+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/P;return t[0]=(o*V-l*B+c*O)*X,t[1]=(s*B-n*V-r*O)*X,t[2]=(_*x-p*E+m*T)*X,t[3]=(u*E-d*x-f*T)*X,t[4]=(l*I-a*V-c*z)*X,t[5]=(e*V-s*I+r*z)*X,t[6]=(p*S-g*x-m*b)*X,t[7]=(h*x-u*S+f*b)*X,t[8]=(a*B-o*I+c*w)*X,t[9]=(n*I-e*B-r*w)*X,t[10]=(g*E-_*S+m*v)*X,t[11]=(d*S-h*E-f*v)*X,t[12]=(o*z-a*O-l*w)*X,t[13]=(e*O-n*z+s*w)*X,t[14]=(_*b-g*T-p*v)*X,t[15]=(h*T-d*b+u*v)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,v=l*c,b=l*h,S=l*d,T=n.x,E=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(f+S)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(u+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+b)*x,s[9]=(p-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,d=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Ln)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ns)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Ln)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ns)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ko.prototype.isMatrix4=!0;var ce=Ko,xs=new L,zn=new ce,ym=new L(0,0,0),Mm=new L(1,1,1),Ci=new L,Da=new L,_n=new L,Nu=new ce,Uu=new Sn,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,Ou=new L,vs=new Sn,li=new ce,Na=new L,hr=new L,bm=new L,wm=new Sn,Fu=new L(1,0,0),ku=new L(0,1,0),zu=new L(0,0,1),Bu={type:"added"},Em={type:"removed"},_s={type:"childadded",child:null},hc={type:"childremoved",child:null},Je=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new mi,n=new Sn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Bt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(hr,Na,this.up):li.lookAt(Na,hr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(li),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),_s.child=t,this.dispatchEvent(_s),_s.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Em),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Je.DEFAULT_UP=new L(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Be=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=dh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uc(a,r,t+1/3),this.g=uc(a,r,t),this.b=uc(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ie.workingToColorSpace(sn.copy(this),t),Math.round(Qt(sn.r*255,0,255))*65536+Math.round(Qt(sn.g*255,0,255))*256+Math.round(Qt(sn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=ze){ie.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Ua);let n=yr(Ri.h,Ua.h,e),s=yr(Ri.s,Ua.s,e),r=yr(Ri.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Yt;Yt.NAMES=tf;var Cr=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new L,ci=new L,dc=new L,hi=new L,ys=new L,Ms=new L,Gu=new L,fc=new L,pc=new L,mc=new L,gc=new Ee,xc=new Ee,vc=new Ee,Di=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),ci.subVectors(n,e),dc.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ci),l=Bn.dot(dc),c=ci.dot(ci),h=ci.dot(dc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return gc.setScalar(0),xc.setScalar(0),vc.setScalar(0),gc.fromBufferAttribute(t,e),xc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gc,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ci.subVectors(t,e),Bn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Bn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),Ms.subVectors(r,n),fc.subVectors(t,n);let l=ys.dot(fc),c=Ms.dot(fc);if(l<=0&&c<=0)return e.copy(n);pc.subVectors(t,s);let h=ys.dot(pc),d=Ms.dot(pc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ys,a);mc.subVectors(t,r);let f=ys.dot(mc),g=Ms.dot(mc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ms,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Gu.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Gu,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),Fa.subVectors(this.max,ur),Ss.subVectors(t.a,ur),bs.subVectors(t.b,ur),ws.subVectors(t.c,ur),Pi.subVectors(bs,Ss),Ii.subVectors(ws,bs),Ji.subVectors(Ss,ws);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Ji.z,Ji.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Ji.z,0,-Ji.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Ji.y,Ji.x,0];return!_c(e,Ss,bs,ws,Fa)||(e=[1,0,0,0,1,0,0,0,1],!_c(e,Ss,bs,ws,Fa))?!1:(ka.crossVectors(Pi,Ii),e=[ka.x,ka.y,ka.z],_c(e,Ss,bs,ws,Fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new L,new L,new L,new L,new L,new L,new L,new L],Gn=new L,Oa=new jn,Ss=new L,bs=new L,ws=new L,Pi=new L,Ii=new L,Ji=new L,ur=new L,Fa=new L,ka=new L,Qi=new L;function _c(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new L,za=new xt,Tm=0,Ge=class extends Hn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$d,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?ph(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qd(t,this.array)}};var Rr=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cm=new jn,dr=new L,yc=new L,Jn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(yc)),this.expandByPoint(dr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rm=0,In=new ce,Mc=new Je,Es=new L,yn=new jn,fr=new jn,Ke=new L,Fe=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?Pr:Rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(yn.min,fr.min),yn.expandByPoint(Ke),Ke.addVectors(yn.max,fr.max),yn.expandByPoint(Ke)):(yn.expandByPoint(fr.min),yn.expandByPoint(fr.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),Ke.add(Es)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new L,l[z]=new L;let h=new L,d=new L,u=new L,f=new xt,g=new xt,_=new xt,p=new L,m=new L;function v(z,I,O){c[z]=c[I]=c[O]=1,h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,O),f.fromBufferAttribute(r,z),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,O),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(B),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(B),o[z].add(p),o[I].add(p),o[O].add(p),l[z].add(m),l[I].add(m),l[O].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let z=0,I=b.length;z<I;++z){let O=b[z],B=O.start,V=O.count;for(let P=B,X=B+V;P<X;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new L,T=new L,E=new L,x=new L;function w(z){E.fromBufferAttribute(s,z),x.copy(E);let I=o[z];S.copy(I),S.sub(E.multiplyScalar(E.dot(I))).normalize(),T.crossVectors(x,I);let B=T.dot(l[z])<0?-1:1;a.setXYZW(z,S.x,S.y,S.z,B)}for(let z=0,I=n.count;z<I;++z)c[z]&&w(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Ge(u,h,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=new L,Pm=new L,Im=new Bt,Mn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Im.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lm=0,Qn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Ys,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=qc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new L,bc=new L,Ba=new L,Ga=new L,Ni=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bc.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ba),o=Ga.dot(this.direction),l=-Ga.dot(Ba),c=Ga.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bc).addScaledVector(Ba,u),f}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,b=n.z-a.z,S=Math.abs(l),T=Math.abs(c),E=Math.abs(h),x,w,z,I,O,B,V,P,X,U,F,D;if(S>=T&&S>=E?(z=l,B=d,X=g,D=m,l>=0?(x=c,w=h,I=u,O=f,V=_,P=p,U=v,F=b):(x=h,w=c,I=f,O=u,V=p,P=_,U=b,F=v)):T>=E?(z=c,B=u,X=_,D=v,c>=0?(x=h,w=l,I=f,O=d,V=p,P=g,U=b,F=m):(x=l,w=h,I=d,O=f,V=g,P=p,U=m,F=b)):(z=h,B=f,X=p,D=b,h>=0?(x=l,w=c,I=d,O=u,V=g,P=_,U=m,F=v):(x=c,w=l,I=u,O=d,V=_,P=g,U=v,F=m)),z===0)return null;let k=x/z,G=w/z,Y=1/z,ot=I-k*B,wt=O-G*B,K=V-k*X,at=P-G*X,vt=U-k*D,bt=F-G*D,ft=vt*at-bt*K,Ut=ot*bt-wt*vt,Te=K*wt-at*ot;if(s){if(ft<0||Ut<0||Te<0)return null}else if((ft<0||Ut<0||Te<0)&&(ft>0||Ut>0||Te>0))return null;let Ft=ft+Ut+Te;if(Ft===0)return null;let re=Y*(ft*B+Ut*X+Te*D);return(Ft>0?re<0:re>0)?null:this.at(re/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new ce,ts=new Ni,Ha=new Jn,Vu=new L,Va=new L,Wa=new L,qa=new L,wc=new L,Xa=new L,Wu=new L,$a=new L,ke=class extends Je{constructor(t=new Fe,e=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(wc.fromBufferAttribute(d,t),a?Xa.addScaledVector(wc,h):Xa.addScaledVector(wc.sub(e),h))}e.add(Xa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Ha.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ha,Vu)===null||ts.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=v,T=b;S<T;S+=3){let E=o.getX(S),x=o.getX(S+1),w=o.getX(S+2);s=Ka(this,m,t,n,c,h,d,E,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),b=o.getX(p+1),S=o.getX(p+2);s=Ka(this,a,t,n,c,h,d,v,b,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=v,T=b;S<T;S+=3){let E=S,x=S+1,w=S+2;s=Ka(this,m,t,n,c,h,d,E,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,b=p+1,S=p+2;s=Ka(this,a,t,n,c,h,d,v,b,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Dm(i,t,e,n,s,r,a,o){let l;if(t.side===Ie?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;$a.copy(o),$a.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($a);return c<e.near||c>e.far?null:{distance:c,point:$a.clone(),object:i}}function Ka(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Va),i.getVertexPosition(l,Wa),i.getVertexPosition(c,qa);let h=Dm(i,t,e,n,Va,Wa,qa,Wu);if(h){let d=new L;Di.getBarycoord(Wu,Va,Wa,qa,d),s&&(h.uv=Di.getInterpolatedAttribute(s,o,l,c,d,new xt)),r&&(h.uv1=Di.getInterpolatedAttribute(r,o,l,c,d,new xt)),a&&(h.normal=Di.getInterpolatedAttribute(a,o,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Di.getNormal(Va,Wa,qa,u.normal),h.face=u,h.barycoord=d}return h}var Ir=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,h=Ye,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new ce,qu=new ce,Ya=[],Xu=new jn,Nm=new ce,pr=new ke,mr=new Jn,Dr=class extends ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),Xu.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),mr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),qu.multiplyMatrices(n,As),pr.matrixWorld=qu,pr.raycast(t,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=r,l.object=this,e.push(l)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(s*this.count),s,this.count,el,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},es=new Jn,Um=new xt(.5,.5),Za=new L,Ui=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],b=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,m-g,T-v).normalize(),s[1].setComponents(c+a,f+h,m+g,T+v).normalize(),s[2].setComponents(c+o,f+d,m+_,T+b).normalize(),s[3].setComponents(c-o,f-d,m-_,T-b).normalize(),n)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,f-u,m-p,T-S).normalize();else if(s[4].setComponents(c-l,f-u,m-p,T-S).normalize(),e===Ln)s[5].setComponents(c+l,f+u,m+p,T+S).normalize();else if(e===Ns)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=Um.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$u=new ce,So=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix($u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var bo=class extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wo=new L,Eo=new L,Ku=new ce,gr=new Ni,ja=new Jn,Ec=new L,Yu=new L,Ao=class extends Je{constructor(t=new Fe,e=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wo.fromBufferAttribute(e,s-1),Eo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wo.distanceTo(Eo);t.setAttribute("lineDistance",new xe(n,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;Ku.copy(s).invert(),gr.copy(t.ray).applyMatrix4(Ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),v=h.getX(_+1),b=Ja(this,t,gr,l,m,v,_);b&&e.push(b)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=Ja(this,t,gr,l,_,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=Ja(this,t,gr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Ja(this,t,gr,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ja(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(wo.fromBufferAttribute(o,s),Eo.fromBufferAttribute(o,r),e.distanceSqToSegment(wo,Eo,Ec,Yu)>n)return;Ec.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ec);if(!(c<t.near||c>t.far))return{distance:c,point:Yu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zu=new L,ju=new L,Nr=class extends Ao{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zu.fromBufferAttribute(e,s),ju.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zu.distanceTo(ju);t.setAttribute("lineDistance",new xe(n,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bs=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ju=new ce,Nc=new Ni,Qa=new Jn,to=new L,ss=class extends Je{constructor(t=new Fe,e=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;Ju.copy(s).invert(),Nc.copy(t.ray).applyMatrix4(Ju);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let p=c.getX(g);to.fromBufferAttribute(d,p),Qu(to,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)to.fromBufferAttribute(d,g),Qu(to,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qu(i,t,e,n,s,r,a){let o=Nc.distanceSqToPoint(i);if(o<e){let l=new L;Nc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ur=class extends rn{constructor(t=[],e=hs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends rn{constructor(t,e,n=Vn,s,r,a,o=Ye,l=Ye,c,h=pi,d=1){if(h!==pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Or=class extends gi{constructor(t,e=Vn,n=hs,s,r,a=Ye,o=Ye,l,c=pi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2));function g(_,p,m,v,b,S,T,E,x,w,z){let I=S/x,O=T/w,B=S/2,V=T/2,P=E/2,X=x+1,U=w+1,F=0,D=0,k=new L;for(let G=0;G<U;G++){let Y=G*O-V;for(let ot=0;ot<X;ot++){let wt=ot*I-B;k[_]=wt*v,k[p]=Y*b,k[m]=P,c.push(k.x,k.y,k.z),k[_]=0,k[p]=0,k[m]=E>0?1:-1,h.push(k.x,k.y,k.z),d.push(ot/x),d.push(1-G/w),F+=1}}for(let G=0;G<w;G++)for(let Y=0;Y<x;Y++){let ot=u+Y+X*G,wt=u+Y+X*(G+1),K=u+(Y+1)+X*(G+1),at=u+(Y+1)+X*G;l.push(ot,wt,at),l.push(wt,K,at),D+=6}o.addGroup(f,D,z),f+=D,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gs=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=n/2,m=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function v(){let S=new L,T=new L,E=0,x=(e-t)/n;for(let w=0;w<=r;w++){let z=[],I=w/r,O=I*(e-t)+t;for(let B=0;B<=s;B++){let V=B/s,P=V*l+o,X=Math.sin(P),U=Math.cos(P);T.x=O*X,T.y=-I*n+p,T.z=O*U,d.push(T.x,T.y,T.z),S.set(X,x,U).normalize(),u.push(S.x,S.y,S.z),f.push(V,1-I),z.push(g++)}_.push(z)}for(let w=0;w<s;w++)for(let z=0;z<r;z++){let I=_[z][w],O=_[z+1][w],B=_[z+1][w+1],V=_[z][w+1];(t>0||z!==0)&&(h.push(I,O,V),E+=3),(e>0||z!==r-1)&&(h.push(O,B,V),E+=3)}c.addGroup(m,E,0),m+=E}function b(S){let T=g,E=new xt,x=new L,w=0,z=S===!0?t:e,I=S===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*I,0),u.push(0,I,0),f.push(.5,.5),g++;let O=g;for(let B=0;B<=s;B++){let P=B/s*l+o,X=Math.cos(P),U=Math.sin(P);x.x=z*U,x.y=p*I,x.z=z*X,d.push(x.x,x.y,x.z),u.push(0,I,0),E.x=X*.5+.5,E.y=U*.5*I+.5,f.push(E.x,E.y),g++}for(let B=0;B<s;B++){let V=T+B,P=O+B;S===!0?h.push(P,P+1,V):h.push(P+1,P,V),w+=3}c.addGroup(m,w,S===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ce;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hs=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},To=class extends Hs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var td=new L,ed=new L,Ac=new gh,Tc=new gh,Cc=new gh,Co=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),c=ed);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=td),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ac.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,p),Tc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,p),Cc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Tc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Cc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ac.calc(l),Tc.calc(l),Cc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Om(i,t){let e=1-i;return e*e*t}function Fm(i,t){return 2*(1-i)*i*t}function km(i,t){return i*i*t}function Mr(i,t,e,n){return Om(i,t)+Fm(i,e)+km(i,n)}function zm(i,t){let e=1-i;return e*e*e*t}function Bm(i,t){let e=1-i;return 3*e*e*i*t}function Gm(i,t){return 3*(1-i)*i*i*t}function Hm(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return zm(i,t)+Bm(i,e)+Gm(i,n)+Hm(i,s)}var kr=class extends En{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(t,s.x,r.x,a.x,o.x),Sr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends En{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(t,s.x,r.x,a.x,o.x),Sr(t,s.y,r.y,a.y,o.y),Sr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zr=class extends En{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends En{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends En{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends En{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y),Mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(nd(o,l.x,c.x,h.x,d.x),nd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},id=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Co,CubicBezierCurve:kr,CubicBezierCurve3:Ro,EllipseCurve:Hs,LineCurve:zr,LineCurve3:Po,QuadraticBezierCurve:Br,QuadraticBezierCurve3:Io,SplineCurve:Gr}),Lo=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new id[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new id[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hr=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Br(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new kr(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Hs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},as=class extends Hr{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hr().fromJSON(s))}return this}};function Vm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ef(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Km(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Vr(r,a,e,o,l,c,0),a}function ef(i,t,e,n,s){let r;if(s===r0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=sd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=sd(a/n|0,i[a],i[a+1],r);return r&&Vs(r,r.next)&&(qr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||Pe(e.prev,e,e.next)===0)){if(qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?qm(i,n,s,r):Wm(i)){t.push(l.i,i.i,c.i),qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xm(os(i),t),Vr(i,t,e,n,s,r,2)):a===2&&$m(i,t,e,n,s,r):Vr(os(i),t,e,n,s,r,1);break}}}function Wm(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&xr(s,o,r,l,a,c,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),_=Math.max(o,l,c),p=Math.max(h,d,u),m=Uc(f,g,t,e,n),v=Uc(_,p,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=m&&S&&S.z<=v;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&xr(o,h,l,d,c,u,b.x,b.y)&&Pe(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&xr(o,h,l,d,c,u,S.x,S.y)&&Pe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&xr(o,h,l,d,c,u,b.x,b.y)&&Pe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&xr(o,h,l,d,c,u,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Xm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vs(n,s)&&sf(n,e,e.next,s)&&Wr(n,s)&&Wr(s,n)&&(t.push(n.i,e.i,s.i),qr(e),qr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function $m(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&n0(a,o)){let l=rf(a,o);a=os(a,a.next),l=os(l,l.next),Vr(a,t,e,n,s,r,0),Vr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Km(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ef(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(e0(c))}s.sort(Ym);for(let r=0;r<s.length;r++)e=Zm(s[r],e);return e}function Ym(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zm(i,t){let e=jm(i,t);if(!e)return t;let n=rf(e,i);return os(n,n.next),os(e,e.next)}function jm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Vs(i,e))return e;do{if(Vs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Wr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Jm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Jm(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Qm(i,t,e,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t0(s)}function t0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Uc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function e0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function xr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&nf(i,t,e,n,s,r,a,o)}function n0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!i0(i,t)&&(Wr(i,t)&&Wr(t,i)&&s0(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Vs(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vs(i,t){return i.x===t.x&&i.y===t.y}function sf(i,t,e,n){let s=no(Pe(i,t,e)),r=no(Pe(i,t,n)),a=no(Pe(e,n,i)),o=no(Pe(e,n,t));return!!(s!==r&&a!==o||s===0&&eo(i,e,t)||r===0&&eo(i,n,t)||a===0&&eo(e,i,n)||o===0&&eo(e,t,n))}function eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function no(i){return i>0?1:i<0?-1:0}function i0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wr(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function s0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rf(i,t){let e=Oc(i.i,i.x,i.y),n=Oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sd(i,t,e,n){let s=Oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Fc=class{static triangulate(t,e,n=2){return Vm(t,e,n)}},Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rd(t),ad(n,t);let a=t.length;e.forEach(rd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ad(n,e[l]);let o=Fc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ws=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let b=0;b<c;b++){let S=b*d-r;g.push(S,-v,0),_.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,S=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;f.push(b,S,E),f.push(S,T,E)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xr=class i extends Fe{constructor(t=new as([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;Ls.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Ls.isClockWise(v)===!0&&(g[p]=v.reverse())}let _=Ls.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){let v=_[p],b=v[0]+d,S=v[1]+d,T=v[2]+d;n.push(b,S,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return a0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function a0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var dn=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],b=m/n,S=a+b*o,T=t*Math.cos(S),E=Math.sqrt(t*t-T*T),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let z=w/e,I=s+z*r;d.x=-E*Math.cos(I),d.y=T,d.z=E*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(z+x,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let b=h[m][v+1],S=h[m][v],T=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&f.push(b,S,E),(m!==n-1||l<Math.PI)&&f.push(S,T,E)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ti=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,f=new L,g=new L;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,b=(s+1)*(_-1)+p,S=(s+1)*_+p;l.push(m,v,S),l.push(v,b,S)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(od(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(od(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var af={clone:fs,merge:an},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$r=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var No=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=t,o=2*e-n;break;case Dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=t,l=2*n-e;break;case Dc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,b=(-1-f)*p+(1.5+f)*_+.5*g,S=f*p-f*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[c+T]+b*a[l+T]+S*a[d+T];return r}},Fo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ko=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*u+g*2,v=d[m],b=d[m+1],S=t*u+g*2,T=h[S],E=h[S+1],x=u0(n,e,v,T,s);r[g]=of(x,_,b,E,p)}return r}};function of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function h0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function u0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=of(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=h0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&em(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=vo;var Fi=class extends An{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=br;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="color";var Go=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="number";var Ho=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends An{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=br;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="vector";var lo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(hd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new Wo,qs=class{constructor(t){this.manager=t!==void 0?t:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=new WeakMap,qo=class extends qs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=lo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Cs.get(a);d===void 0&&(d=[],Cs.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Us("img");function l(){h(),e&&e(this);let d=Cs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Cs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),lo.remove(`image:${t}`);let u=Cs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Cs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Yr=class extends qs{constructor(t){super(t)}load(t,e,n,s){let r=new rn,a=new qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Zr=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Rc=new ce,ud=new L,dd=new L,Xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},so=new L,ro=new Sn,Yn=new L,jr=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(so,ro,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new L,fd=new xt,pd=new xt,ln=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,fd,pd),e.subVectors(pd,fd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jr=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kc=class extends Xo{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ta=class extends Zr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Rs=-90,Ps=1,Xs=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Rs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new ln(Rs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new ln(Rs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new ln(Rs,Ps,t,e);o.layers=this.layers,this.add(o);let l=new ln(Rs,Ps,t,e);l.layers=this.layers,this.add(l);let c=new ln(Rs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$o=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",d0=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",f0="[^"+vh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",_h),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),v0=new RegExp("^"+p0+m0+g0+x0+"$"),_0=["material","materials","bones","map"],zc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(t){let e=v0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=zc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a1=new Float32Array(1);var $s=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Eh=class Eh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Eh.prototype.isMatrix2=!0;var Bc=Eh;var ea=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function yh(i,t,e,n){let s=y0(n);switch(e){case rh:return i*t;case el:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case cl:case hl:case dl:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case ca:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y0(i){switch(i){case fn:case eh:return{byteLength:1,components:1};case js:case nh:case Wn:return{byteLength:2,components:1};case Qo:case tl:return{byteLength:2,components:4};case Vn:case Jo:case Nn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,O0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,F0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ox=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Px=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ix=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ux=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$x=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:b0,alphahash_pars_fragment:w0,alphamap_fragment:E0,alphamap_pars_fragment:A0,alphatest_fragment:T0,alphatest_pars_fragment:C0,aomap_fragment:R0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:O0,bumpmap_pars_fragment:F0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:G0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:q0,common:X0,defaultnormal_vertex:$0,displacementmap_pars_vertex:K0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:j0,colorspace_fragment:J0,colorspace_pars_fragment:Q0,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:fg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:vg,lights_physical_fragment:_g,lights_physical_pars_fragment:yg,lights_fragment_begin:Mg,lights_fragment_maps:Sg,lights_fragment_end:bg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Cg,map_fragment:Rg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Ug,morphcolor_vertex:Og,morphnormal_vertex:Fg,morphtarget_pars_vertex:kg,morphtarget_vertex:zg,normal_fragment_begin:Bg,normal_fragment_maps:Gg,normal_pars_fragment:Hg,normal_pars_vertex:Vg,normal_vertex:Wg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Yg,opaque_fragment:Zg,packing:jg,premultiplied_alpha_fragment:Jg,project_vertex:Qg,dithering_fragment:tx,dithering_pars_fragment:ex,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ax,shadowmask_pars_fragment:ox,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:fx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:xx,uv_pars_fragment:vx,uv_pars_vertex:_x,uv_vertex:yx,worldpos_vertex:Mx,background_vert:Sx,background_frag:bx,backgroundCube_vert:wx,backgroundCube_frag:Ex,cube_vert:Ax,cube_frag:Tx,depth_vert:Cx,depth_frag:Rx,distance_vert:Px,distance_frag:Ix,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Nx,linedashed_frag:Ux,meshbasic_vert:Ox,meshbasic_frag:Fx,meshlambert_vert:kx,meshlambert_frag:zx,meshmatcap_vert:Bx,meshmatcap_frag:Gx,meshnormal_vert:Hx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:qx,meshphysical_vert:Xx,meshphysical_frag:$x,meshtoon_vert:Kx,meshtoon_frag:Yx,points_vert:Zx,points_frag:jx,shadow_vert:Jx,shadow_frag:Qx,sprite_vert:tv,sprite_frag:ev},yt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},ii={basic:{uniforms:an([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:an([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:an([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:an([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:an([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:an([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:an([yt.points,yt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:an([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:an([yt.common,yt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:an([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:an([yt.sprite,yt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:an([yt.common,yt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:an([yt.lights,yt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ii.physical={uniforms:an([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Ol={r:0,b:0,g:0},nv=new ce,If=new Bt;If.set(-1,0,0,0,1,0,0,0,1);function iv(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let S=v.backgroundBlurriness>0;b=t.get(b,S)}return b}function g(v){let b=!1,S=f(v);S===null?p(a,o):S&&S.isColor&&(p(S,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,b){let S=f(b);S&&S.isCubeTexture?(c===void 0&&(c=new ke(new wn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:fs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(If),c.material.toneMapped=ie.getTransfer(S.colorSpace)!==me,(h!==S||d!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ke(new Ws(2,2),new Dn({name:"BackgroundMaterial",uniforms:fs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(S.colorSpace)!==me,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(Ol,xh(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:_,dispose:m}}function sv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(O,B,V,P,X){let U=!1,F=d(O,P,V,B);r!==F&&(r=F,c(r.object)),U=f(O,P,V,X),U&&g(O,P,V,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(O,B,V,P),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function d(O,B,V,P){let X=P.wireframe===!0,U=n[B.id];U===void 0&&(U={},n[B.id]=U);let F=O.isInstancedMesh===!0?O.id:0,D=U[F];D===void 0&&(D={},U[F]=D);let k=D[V.id];k===void 0&&(k={},D[V.id]=k);let G=k[X];return G===void 0&&(G=u(l()),k[X]=G),G}function u(O){let B=[],V=[],P=[];for(let X=0;X<e;X++)B[X]=0,V[X]=0,P[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:P,object:O,attributes:{},index:null}}function f(O,B,V,P){let X=r.attributes,U=B.attributes,F=0,D=V.getAttributes();for(let k in D)if(D[k].location>=0){let Y=X[k],ot=U[k];if(ot===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(ot=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(ot=O.instanceColor)),Y===void 0||Y.attribute!==ot||ot&&Y.data!==ot.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(O,B,V,P){let X={},U=B.attributes,F=0,D=V.getAttributes();for(let k in D)if(D[k].location>=0){let Y=U[k];Y===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(Y=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(Y=O.instanceColor));let ot={};ot.attribute=Y,Y&&Y.data&&(ot.data=Y.data),X[k]=ot,F++}r.attributes=X,r.attributesNum=F,r.index=P}function _(){let O=r.newAttributes;for(let B=0,V=O.length;B<V;B++)O[B]=0}function p(O){m(O,0)}function m(O,B){let V=r.newAttributes,P=r.enabledAttributes,X=r.attributeDivisors;V[O]=1,P[O]===0&&(i.enableVertexAttribArray(O),P[O]=1),X[O]!==B&&(i.vertexAttribDivisor(O,B),X[O]=B)}function v(){let O=r.newAttributes,B=r.enabledAttributes;for(let V=0,P=B.length;V<P;V++)B[V]!==O[V]&&(i.disableVertexAttribArray(V),B[V]=0)}function b(O,B,V,P,X,U,F){F===!0?i.vertexAttribIPointer(O,B,V,X,U):i.vertexAttribPointer(O,B,V,P,X,U)}function S(O,B,V,P){_();let X=P.attributes,U=V.getAttributes(),F=B.defaultAttributeValues;for(let D in U){let k=U[D];if(k.location>=0){let G=X[D];if(G===void 0&&(D==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),D==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let Y=G.normalized,ot=G.itemSize,wt=t.get(G);if(wt===void 0)continue;let K=wt.buffer,at=wt.type,vt=wt.bytesPerElement,bt=at===i.INT||at===i.UNSIGNED_INT||G.gpuType===Jo;if(G.isInterleavedBufferAttribute){let ft=G.data,Ut=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Te=G.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Ft=0;Ft<k.locationSize;Ft++)m(k.location+Ft,ft.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ft=0;Ft<k.locationSize;Ft++)p(k.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ft=0;Ft<k.locationSize;Ft++)b(k.location+Ft,ot/k.locationSize,at,Y,Ut*vt,(Te+ot/k.locationSize*Ft)*vt,bt)}else{if(G.isInstancedBufferAttribute){for(let ft=0;ft<k.locationSize;ft++)m(k.location+ft,G.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ft=0;ft<k.locationSize;ft++)p(k.location+ft);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ft=0;ft<k.locationSize;ft++)b(k.location+ft,ot/k.locationSize,at,Y,ot*vt,ot/k.locationSize*ft*vt,bt)}}else if(F!==void 0){let Y=F[D];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(k.location,Y);break;case 3:i.vertexAttrib3fv(k.location,Y);break;case 4:i.vertexAttrib4fv(k.location,Y);break;default:i.vertexAttrib1fv(k.location,Y)}}}}v()}function T(){z();for(let O in n){let B=n[O];for(let V in B){let P=B[V];for(let X in P){let U=P[X];for(let F in U)h(U[F].object),delete U[F];delete P[X]}}delete n[O]}}function E(O){if(n[O.id]===void 0)return;let B=n[O.id];for(let V in B){let P=B[V];for(let X in P){let U=P[X];for(let F in U)h(U[F].object),delete U[F];delete P[X]}}delete n[O.id]}function x(O){for(let B in n){let V=n[B];for(let P in V){let X=V[P];if(X[O.id]===void 0)continue;let U=X[O.id];for(let F in U)h(U[F].object),delete U[F];delete X[O.id]}}}function w(O){for(let B in n){let V=n[B],P=O.isInstancedMesh===!0?O.id:0,X=V[P];if(X!==void 0){for(let U in X){let F=X[U];for(let D in F)h(F[D].object),delete F[D];delete X[U]}delete V[P],Object.keys(V).length===0&&delete n[B]}}}function z(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function rv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function av(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==Nn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:E}}function ov(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,b=v*4,S=m.clippingState||null;l.value=S,S=h(g,u,b,f);for(let T=0;T!==b;++T)S[T]=e[T];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,S=f;b!==_;++b,S+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var fa=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new wn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:ls});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=cn),new Xs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},cf=256,lv=3,cv=20,Lf=256,Df=16,hv=3,uv=new L,dv=new Yt,kl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new ke(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=uv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(dv));let p=new Xs(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cf,fh(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Zs?this._setSize(t.image.length===0?cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hf(t,!1,!1),n=Math.log2(t)-lv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===hs||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fv(),this._integrationMaterial=pv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Df);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-hv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function hf(i,t,e){return new fa(i,{minFilter:xi,generateMipmaps:t,type:Wn,colorSpace:wr,depthBuffer:e})}function pa(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ie,blending:ls,depthTest:!1,depthWrite:!1})}function fv(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pv(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Df}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mv(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function uf(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function df(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Yo||f===Zo)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new fa(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Yo||f===Zo,_=f===hs||f===Zs;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new kl(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new kl(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Yo?u.mapping=hs:f===Zo&&(u.mapping=Zs),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function xv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vr("WebGLRenderer: "+n+" extension not supported."),s}}}function vv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?Pr:Rr,S=new b(Math.ceil(v/3)*6,1),T=S.array;if(_!==null){let x=_.array;m=_.version;for(let w=0,z=0;w<v;w+=3){let I=x[w+0],O=x[w+1],B=x[w+2];T[z++]=I,T[z++]=O,T[z++]=O,T[z++]=B,T[z++]=B,T[z++]=I}}else{m=p.version;for(let x=0,w=0;x<v;x+=3){let z=x+0,I=x+1,O=x+2;T[w++]=z,T[w++]=I,T[w++]=I,T[w++]=O,T[w++]=O,T[w++]=z}}S.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function _v(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mv(i,t,e){let n=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let z=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let S=o.attributes.position.count*b,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*T*4*d),x=new Ar(E,S,T,d);x.type=Nn,x.needsUpdate=!0;let w=b*4;for(let I=0;I<d;I++){let O=p[I],B=m[I],V=v[I],P=S*T*4*I;for(let X=0;X<O.count;X++){let U=X*w;f===!0&&(s.fromBufferAttribute(O,X),E[P+U+0]=s.x,E[P+U+1]=s.y,E[P+U+2]=s.z,E[P+U+3]=0),g===!0&&(s.fromBufferAttribute(B,X),E[P+U+4]=s.x,E[P+U+5]=s.y,E[P+U+6]=s.z,E[P+U+7]=0),_===!0&&(s.fromBufferAttribute(V,X),E[P+U+8]=s.x,E[P+U+9]=s.y,E[P+U+10]=s.z,E[P+U+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new xt(S,T)},n.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bv={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function wv(i,t,e,n,s,r){let a=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Fe;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let d=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,d),f=new Jr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,b=[],S=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){b=T,S=b.length>0&&b[0].isRenderPass===!0;let E=a.width,x=a.height;b.length>0&&o===null&&(o=new bn(E,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(E,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(z=>z.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new gi(E,x),r===!0&&(c.format=vi,c.type=us)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let z=0;z<b.length;z++){let I=b[z];I.setSize&&I.setSize(E,x),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===ei&&b.length===0)return!1;if(v=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return S===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=ei,!0},this.hasRenderPass=function(){return S},this.end=function(T,E){T.toneMapping=m,p=!0;let x=a,w=o;for(let z=0;z<b.length;z++){let I=b[z];I.enabled!==!1&&(I.render(T,w,x,E),I.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,d.defines={},ie.getTransfer(g)===me&&(d.defines.SRGB_TRANSFER="");let z=bv[_];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Nf=new rn,Uf=new gi(1,1),Of=new Or(1),Ff=new Ar,kf=new Mo,zf=new Ur,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),xf=new Float32Array(4);function Qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=pf[t];e===void 0&&(e=new Int32Array(t),pf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),We(e,n)}}function Pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;gf.set(n),i.uniformMatrix3fv(this.addr,!1,gf),We(e,n)}}function Iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;mf.set(n),i.uniformMatrix4fv(this.addr,!1,mf),We(e,n)}}function Lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Ov(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Gl(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function Bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl(Uf):r=Nf,e.setTexture2D(t||r,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gl(Of):r=zf,e.setTextureCube(t||r,s)}function Vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ff,s)}function Wv(i){switch(i){case 5126:return Ev;case 35664:return Av;case 35665:return Tv;case 35666:return Cv;case 35674:return Rv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Ov;case 36294:return Fv;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Vv}}function qv(i,t){i.uniform1fv(this.addr,t)}function Xv(i,t){let e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function $v(i,t){let e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function Kv(i,t){let e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Yv(i,t){let e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zv(i,t){let e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jv(i,t){let e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jv(i,t){i.uniform1iv(this.addr,t)}function Qv(i,t){i.uniform2iv(this.addr,t)}function t_(i,t){i.uniform3iv(this.addr,t)}function e_(i,t){i.uniform4iv(this.addr,t)}function n_(i,t){i.uniform1uiv(this.addr,t)}function i_(i,t){i.uniform2uiv(this.addr,t)}function s_(i,t){i.uniform3uiv(this.addr,t)}function r_(i,t){i.uniform4uiv(this.addr,t)}function a_(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gl(Uf):a=Nf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function o_(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kf,r[a])}function l_(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gl(Of):a=zf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function c_(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ff,r[a])}function h_(i){switch(i){case 5126:return qv;case 35664:return Xv;case 35665:return $v;case 35666:return Kv;case 35674:return Yv;case 35675:return Zv;case 35676:return jv;case 5124:case 35670:return Jv;case 35667:case 35671:return Qv;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wv(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function u_(i,t,e){let n=i.name,s=n.length;for(Ah.lastIndex=0;;){let r=Ah.exec(n),a=Ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vf(e,c===void 0?new Ch(o,i,t):new Rh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Ph(o),vf(e,d)),e=d}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);u_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d_=37297,f_=0;function p_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yf=new Bt;function m_(i){ie._getMatrix(yf,ie.workingColorSpace,i);let t=`mat3( ${yf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+p_(i.getShaderSource(t),o)}else return r}function g_(i,t){let e=m_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x_={[$c]:"Linear",[Kc]:"Reinhard",[Yc]:"Cineon",[Zc]:"ACESFilmic",[Jc]:"AgX",[Qc]:"Neutral",[jc]:"Custom"};function v_(i,t){let e=x_[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new L;function __(){ie.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function M_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function da(i){return i!==""}function Sf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(b_,w_)}function w_(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(E_,A_)}function A_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var T_={[na]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function C_(i){return T_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[Zs]:"ENVMAP_MODE_REFRACTION"};function P_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Fd]:"ENVMAP_BLENDING_ADD"};function L_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":I_[i.combine]||"ENVMAP_BLENDING_NONE"}function D_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=C_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(e),d=L_(e),u=y_(e),f=M_(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(da).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(da).join(`
`),p.length>0&&(p+=`
`)):(_=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?te.tonemapping_pars_fragment:"",e.toneMapping!==ei?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=Ih(a),a=Sf(a,e),a=bf(a,e),o=Ih(o),o=Sf(o,e),o=bf(o,e),a=wf(a),o=wf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,b=m+p+o,S=_f(s,s.VERTEX_SHADER,v),T=_f(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(T)||"",P=O.trim(),X=B.trim(),U=V.trim(),F=!0,D=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,T);else{let k=Mf(s,S,"vertex"),G=Mf(s,T,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+k+`
`+G)}else P!==""?kt("WebGLProgram: Program Info Log:",P):(X===""||U==="")&&(D=!1);D&&(I.diagnostics={runnable:F,programLog:P,vertexShader:{log:X,prefix:_},fragmentShader:{log:U,prefix:p}})}s.deleteShader(S),s.deleteShader(T),x=new Js(s,g),w=S_(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,d_)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var N_=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};function U_(i){return i===Hi||i===ca||i===ha}function O_(i,t,e,n,s,r){let a=new Tr,o=new Lh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,z,I,O,B){let V=I.fog,P=O.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||X,U),D=u[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&kt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=G!==void 0?G.length:0,ot=0;P.morphAttributes.position!==void 0&&(ot=1),P.morphAttributes.normal!==void 0&&(ot=2),P.morphAttributes.color!==void 0&&(ot=3);let wt,K,at,vt;if(D){let _t=ii[D];wt=_t.vertexShader,K=_t.fragmentShader}else{wt=x.vertexShader,K=x.fragmentShader;let _t=o.getVertexShaderStage(x),ge=o.getFragmentShaderStage(x);o.update(x,_t,ge),at=_t.id,vt=ge.id}let bt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Te=O.isBatchedMesh===!0,Ft=!!x.map,re=!!x.matcap,pe=!!F,jt=pe&&F.isPMREMTexture===!0,De=!!x.aoMap,we=!!x.lightMap,Qe=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Cn=!!x.displacementMap,et=!!x.emissiveMap,St=!!x.metalnessMap,Rt=!!x.roughnessMap,Lt=x.anisotropy>0,R=x.clearcoat>0,Xt=x.diffuseRoughness>0,Nt=x.dispersion>0,$t=x.retroreflectivity>0,ht=x.iridescence>0,_e=x.sheen>0,Pt=x.transmission>0,Vt=Lt&&!!x.anisotropyMap,A=R&&!!x.clearcoatMap,y=R&&!!x.clearcoatNormalMap,W=R&&!!x.clearcoatRoughnessMap,nt=Xt&&!!x.diffuseRoughnessMap,tt=ht&&!!x.iridescenceMap,lt=ht&&!!x.iridescenceThicknessMap,mt=_e&&!!x.sheenColorMap,j=_e&&!!x.sheenRoughnessMap,J=!!x.specularMap,ut=!!x.specularColorMap,C=!!x.specularIntensityMap,Q=Pt&&!!x.transmissionMap,Z=Pt&&!!x.thicknessMap,dt=!!x.gradientMap,st=!!x.alphaMap,ct=x.alphaTest>0,Dt=!!x.alphaHash,Jt=!!x.extensions,it=ei;x.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Ot=jt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Zt={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:K,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Te,batchingColor:Te&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ft,matcap:re,envMap:pe,envMapMode:pe&&F.mapping,envMapPMREM:jt,envMapMaxLod:jt?Ot.length-1:null,envMapSize:jt?Ot[0].width:null,aoMap:De,lightMap:we,bumpMap:Qe,normalMap:ve,displacementMap:Cn,emissiveMap:et,normalMapObjectSpace:ve&&x.normalMapType===Bd,normalMapTangentSpace:ve&&x.normalMapType===Ul,packedNormalMap:ve&&x.normalMapType===Ul&&U_(x.normalMap.format),metalnessMap:St,roughnessMap:Rt,anisotropy:Lt,anisotropyMap:Vt,clearcoat:R,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:Xt,diffuseRoughnessMap:nt,dispersion:Nt,retroreflection:$t,iridescence:ht,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:_e,sheenColorMap:mt,sheenRoughnessMap:j,specularMap:J,specularColorMap:ut,specularIntensityMap:C,transmission:Pt,transmissionMap:Q,thicknessMap:Z,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Ys&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:Dt,combine:x.combine,mapUv:Ft&&f(x.map.channel),aoMapUv:De&&f(x.aoMap.channel),lightMapUv:we&&f(x.lightMap.channel),bumpMapUv:Qe&&f(x.bumpMap.channel),normalMapUv:ve&&f(x.normalMap.channel),displacementMapUv:Cn&&f(x.displacementMap.channel),emissiveMapUv:et&&f(x.emissiveMap.channel),metalnessMapUv:St&&f(x.metalnessMap.channel),roughnessMapUv:Rt&&f(x.roughnessMap.channel),anisotropyMapUv:Vt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ut&&f(x.specularColorMap.channel),specularIntensityMapUv:C&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:st&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||Lt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!P.attributes.uv&&(Ft||st),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ot,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ft&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:et&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ze,flipSided:x.side===Ie,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)w.push(z),w.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=u[x.type],z;if(w){let I=ii[w];z=af.clone(I.uniforms)}else z=x.uniforms;return z}function b(x,w){let z=h.get(w);return z!==void 0?++z.usedTimes:(z=new D_(i,w,x,s),c.push(z),h.set(w,z)),z}function S(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:E}}function F_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,f,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let b=o(u,f,g,_,p,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,f,g,_,p,m){let v=o(u,f,g,_,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||k_),n.length>1&&n.sort(f||Af),s.length>1&&s.sort(f||Af)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function z_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tf,i.set(n,[a])):s>=r.length?(a=new Tf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H_=0;function V_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W_(i){let t=new B_,e=G_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ce,a=new ce;function o(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,v=0,b=0,S=0,T=0,E=0,x=0,w=0,z=0,I=0;c.sort(V_);for(let B=0,V=c.length;B<V;B++){let P=c[B],X=P.color,U=P.intensity,F=P.distance,D=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hi?D=P.shadow.map.texture:D=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=X.r*U,d+=X.g*U,u+=X.b*U;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],U);I++}else if(P.isSunLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,Y=e.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=D;let ot=G.getViewportCount();for(let wt=0;wt<ot;wt++)n.sunShadowMatrix[_+wt]=G.getMatrix(wt),n.sunShadowCascade[_+wt]=G._cascadeData[wt];_+=ot,g++}n.sun[f]=k,f++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,Y=e.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=k,p++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(X).multiplyScalar(U),k.distance=F,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[v]=k;let G=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,G.updateMatrices(P),P.castShadow&&z++),n.spotLightMatrix[v]=G.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=D,x++}v++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(X).multiplyScalar(U),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=k,b++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let G=P.shadow,Y=e.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=P.shadow.matrix,E++}n.point[m]=k,m++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(U),k.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[S]=k,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let O=n.hash;(O.sunLength!==f||O.directionalLength!==p||O.pointLength!==m||O.spotLength!==v||O.rectAreaLength!==b||O.hemiLength!==S||O.numSunShadows!==g||O.numDirectionalShadows!==T||O.numPointShadows!==E||O.numSpotShadows!==x||O.numSpotMaps!==w||O.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=I,O.sunLength=f,O.directionalLength=p,O.pointLength=m,O.spotLength=v,O.rectAreaLength=b,O.hemiLength=S,O.numSunShadows=g,O.numDirectionalShadows=T,O.numPointShadows=E,O.numSpotShadows=x,O.numSpotMaps=w,O.numLightProbes=I,n.version=H_++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let S=c[v];if(S.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(S.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Cf(i){let t=new W_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function q_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cf(i),t.set(s,[o])):r>=a.length?(o=new Cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,K_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Y_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Rf=new ce,ua=new L,Th=new L;function Z_(i,t,e){let n=new Ui,s=new xt,r=new xt,a=new Ee,o=new No,l=new Uo,c={},h=e.maxTextureSize,d={[Gi]:Ie,[Ie]:Gi,[Ze]:Ze},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:X_,fragmentShader:$_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ke(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let m=this.type;this.render=function(E,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===xd&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let z=i.getRenderTarget(),I=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ls),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=m!==this.type;V&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(X=>X.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,X=E.length;P<X;P++){let U=E[P],F=U.shadow;if(F===void 0){kt("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let D=F.getFrameExtents();s.multiply(D),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,F.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||V===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ks){if(U.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bn(s.x,s.y,{format:Hi,type:Wn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new gi(s.x,s.y,Nn),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=pi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye}else U.isPointLight?(F.map=new fa(s.x),F.map.depthTexture=new Or(s.x,Vn)):(F.map=new bn(s.x,s.y),F.map.depthTexture=new gi(s.x,s.y,Vn)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=pi,this.type===na?(F.map.depthTexture.compareFunction=k?lh:oh,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let G=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,w);let Y=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let ot=0;ot<G;ot++){let wt=F.getCamera(ot);if(U.isPointLight){let K=F.camera,at=F.matrix,vt=U.distance||K.far;vt!==K.far&&(K.far=vt,K.updateProjectionMatrix()),ua.setFromMatrixPosition(U.matrixWorld),K.position.copy(ua),Th.copy(K.position),Th.add(K_[ot]),K.up.copy(Y_[ot]),K.lookAt(Th),K.updateMatrixWorld(),at.makeTranslation(-ua.x,-ua.y,-ua.z),Rf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Rf,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(F.map),i.clear());let K=F.getViewport(ot);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(a)}n=F.getFrustum(ot),S(x,w,wt,U,Y,this.type)}F.isPointLightShadow!==!0&&this.type===Ks&&v(F,w),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(z,I,O)};function v(E,x){let w=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new bn(s.x,s.y,{format:Hi,type:Wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,f,_,null)}function b(E,x,w,z){let I=null,O=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)I=O;else if(I=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=I.uuid,V=x.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let X=P[V];X===void 0&&(X=I.clone(),P[V]=X,x.addEventListener("dispose",T)),I=X}if(I.visible=x.visible,I.wireframe=x.wireframe,z===Ks?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=w}return I}function S(E,x,w,z,I,O){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===Ks)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let P=t.update(E),X=E.material;if(Array.isArray(X)){let U=P.groups;for(let F=0,D=U.length;F<D;F++){let k=U[F],G=X[k.materialIndex];if(G&&G.visible){let Y=b(E,G,z,O);E.onBeforeShadow(i,E,x,w,P,Y,k),i.renderBufferDirect(w,null,P,Y,E,k),E.onAfterShadow(i,E,x,w,P,Y,k)}}}else if(X.visible){let U=b(E,X,z,O);E.onBeforeShadow(i,E,x,w,P,U,null),i.renderBufferDirect(w,null,P,U,E,null),E.onAfterShadow(i,E,x,w,P,U,null)}}let V=E.children;for(let P=0,X=V.length;P<X;P++)S(V[P],x,w,z,I,O)}function T(E){E.target.removeEventListener("dispose",T);for(let w in c){let z=c[w],I=E.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function j_(i,t){function e(){let C=!1,Q=new Ee,Z=null,dt=new Ee(0,0,0,0);return{setMask:function(st){Z!==st&&!C&&(i.colorMask(st,st,st,st),Z=st)},setLocked:function(st){C=st},setClear:function(st,ct,Dt,Jt,it){it===!0&&(st*=Jt,ct*=Jt,Dt*=Jt),Q.set(st,ct,Dt,Jt),dt.equals(Q)===!1&&(i.clearColor(st,ct,Dt,Jt),dt.copy(Q))},reset:function(){C=!1,Z=null,dt.set(-1,0,0,0)}}}function n(){let C=!1,Q=!1,Z=null,dt=null,st=null;return{setReversed:function(ct){if(Q!==ct){let Dt=t.get("EXT_clip_control");ct?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Q=ct;let Jt=st;st=null,this.setClear(Jt)}},getReversed:function(){return Q},setTest:function(ct){ct?ft(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(ct){Z!==ct&&!C&&(i.depthMask(ct),Z=ct)},setFunc:function(ct){if(Q&&(ct=jd[ct]),dt!==ct){switch(ct){case co:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=ct}},setLocked:function(ct){C=ct},setClear:function(ct){st!==ct&&(st=ct,Q&&(ct=1-ct),i.clearDepth(ct))},reset:function(){C=!1,Z=null,dt=null,st=null,Q=!1}}}function s(){let C=!1,Q=null,Z=null,dt=null,st=null,ct=null,Dt=null,Jt=null,it=null;return{setTest:function(Ot){C||(Ot?ft(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Ot){Q!==Ot&&!C&&(i.stencilMask(Ot),Q=Ot)},setFunc:function(Ot,Zt,_t){(Z!==Ot||dt!==Zt||st!==_t)&&(i.stencilFunc(Ot,Zt,_t),Z=Ot,dt=Zt,st=_t)},setOp:function(Ot,Zt,_t){(ct!==Ot||Dt!==Zt||Jt!==_t)&&(i.stencilOp(Ot,Zt,_t),ct=Ot,Dt=Zt,Jt=_t)},setLocked:function(Ot){C=Ot},setClear:function(Ot){it!==Ot&&(i.clearStencil(Ot),it=Ot)},reset:function(){C=!1,Q=null,Z=null,dt=null,st=null,ct=null,Dt=null,Jt=null,it=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,b=null,S=null,T=null,E=null,x=null,w=new Yt(0,0,0),z=0,I=!1,O=null,B=null,V=null,P=null,X=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,D=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=D>=1):k.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=D>=2);let G=null,Y={},ot=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),K=new Ee().fromArray(ot),at=new Ee().fromArray(wt);function vt(C,Q,Z,dt){let st=new Uint8Array(4),ct=i.createTexture();i.bindTexture(C,ct),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<Z;Dt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(Q+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ct}let bt={};bt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Ds),Qe(!1),ve(Gc),ft(i.CULL_FACE),De(ls);function ft(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ut(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Te(C,Q){return u[C]!==Q?(i.bindFramebuffer(C,Q),u[C]=Q,C===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),C===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ft(C,Q){let Z=g,dt=!1;if(C){Z=f.get(Q),Z===void 0&&(Z=[],f.set(Q,Z));let st=C.textures;if(Z.length!==st.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Dt=st.length;ct<Dt;ct++)Z[ct]=i.COLOR_ATTACHMENT0+ct;Z.length=st.length,dt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,dt=!0);dt&&i.drawBuffers(Z)}function re(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let pe={[cs]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};pe[Md]=i.MIN,pe[Sd]=i.MAX;let jt={[bd]:i.ZERO,[wd]:i.ONE,[Ed]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Td]:i.DST_ALPHA,[Ad]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Nd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function De(C,Q,Z,dt,st,ct,Dt,Jt,it,Ot){if(C===ls){p===!0&&(Ut(i.BLEND),p=!1);return}if(p===!1&&(ft(i.BLEND),p=!0),C!==vd){if(C!==m||Ot!==I){if((v!==cs||T!==cs)&&(i.blendEquation(i.FUNC_ADD),v=cs,T=cs),Ot)switch(C){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",C);break}b=null,S=null,E=null,x=null,w.set(0,0,0),z=0,m=C,I=Ot}return}st=st||Q,ct=ct||Z,Dt=Dt||dt,(Q!==v||st!==T)&&(i.blendEquationSeparate(pe[Q],pe[st]),v=Q,T=st),(Z!==b||dt!==S||ct!==E||Dt!==x)&&(i.blendFuncSeparate(jt[Z],jt[dt],jt[ct],jt[Dt]),b=Z,S=dt,E=ct,x=Dt),(Jt.equals(w)===!1||it!==z)&&(i.blendColor(Jt.r,Jt.g,Jt.b,it),w.copy(Jt),z=it),m=C,I=!1}function we(C,Q){C.side===Ze?Ut(i.CULL_FACE):ft(i.CULL_FACE);let Z=C.side===Ie;Q&&(Z=!Z),Qe(Z),C.blending===Ys&&C.transparent===!1?De(ls):De(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;o.setTest(dt),dt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),et(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(C){O!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),O=C)}function ve(C){C!==md?(ft(i.CULL_FACE),C!==B&&(C===Gc?i.cullFace(i.BACK):C===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),B=C}function Cn(C){C!==V&&(F&&i.lineWidth(C),V=C)}function et(C,Q,Z){C?(ft(i.POLYGON_OFFSET_FILL),(P!==Q||X!==Z)&&(P=Q,X=Z,a.getReversed()&&(Q=-Q,Z=-Z),i.polygonOffset(Q,Z))):Ut(i.POLYGON_OFFSET_FILL)}function St(C){C?ft(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Rt(C){C===void 0&&(C=i.TEXTURE0+U-1),G!==C&&(i.activeTexture(C),G=C)}function Lt(C,Q,Z){Z===void 0&&(G===null?Z=i.TEXTURE0+U-1:Z=G);let dt=Y[Z];dt===void 0&&(dt={type:void 0,texture:void 0},Y[Z]=dt),(dt.type!==C||dt.texture!==Q)&&(G!==Z&&(i.activeTexture(Z),G=Z),i.bindTexture(C,Q||bt[C]),dt.type=C,dt.texture=Q)}function R(){let C=Y[G];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function $t(){try{i.texSubImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function ht(){try{i.texSubImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function _e(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Vt(){try{i.texStorage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function A(){try{i.texStorage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function y(){try{i.texImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function W(){try{i.texImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function nt(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function tt(C,Q){d[C]!==Q&&(i.pixelStorei(C,Q),d[C]=Q)}function lt(C){K.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function mt(C){at.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),at.copy(C))}function j(C,Q){let Z=c.get(Q);Z===void 0&&(Z=new WeakMap,c.set(Q,Z));let dt=Z.get(C);dt===void 0&&(dt=i.getUniformBlockIndex(Q,C.name),i.uniformBlockBinding(Q,dt,dt),Z.set(C,dt))}function J(C,Q,Z){let st=c.get(Q).get(C);l[st]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,Z),l[st]=Z)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,Y={},u={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,b=null,S=null,T=null,E=null,x=null,w=new Yt(0,0,0),z=0,I=!1,O=null,B=null,V=null,P=null,X=null,K.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Ut,bindFramebuffer:Te,drawBuffers:Ft,useProgram:re,setBlending:De,setMaterial:we,setFlipSided:Qe,setCullFace:ve,setLineWidth:Cn,setPolygonOffset:et,setScissorTest:St,activeTexture:Rt,bindTexture:Lt,unbindTexture:R,compressedTexImage2D:Xt,compressedTexImage3D:Nt,texImage2D:y,texImage3D:W,pixelStorei:tt,getParameter:nt,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:Vt,texStorage3D:A,texSubImage2D:$t,texSubImage3D:ht,compressedTexSubImage2D:_e,compressedTexSubImage3D:Pt,scissor:lt,viewport:mt,reset:ut}}function J_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return p?new OffscreenCanvas(A,y):Us("canvas")}function v(A,y,W){let nt=1,tt=Vt(A);if((tt.width>W||tt.height>W)&&(nt=W/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(nt*tt.width),mt=Math.floor(nt*tt.height);u===void 0&&(u=m(lt,mt));let j=y?m(lt,mt):u;return j.width=lt,j.height=mt,j.getContext("2d").drawImage(A,0,0,lt,mt),kt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+mt+")."),j}else return"data"in A&&kt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function b(A){return A.generateMipmaps}function S(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,y,W,nt,tt,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let mt;nt&&(mt=t.get("EXT_texture_norm16"),mt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&mt&&(j=mt.R16_EXT),W===i.SHORT&&mt&&(j=mt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),y===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&mt&&(j=mt.RG16_EXT),W===i.SHORT&&mt&&(j=mt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_SHORT&&mt&&(j=mt.RGB16_EXT),W===i.SHORT&&mt&&(j=mt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let J=lt?Er:ie.getTransfer(tt);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=J===me?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&mt&&(j=mt.RGBA16_EXT),W===i.SHORT&&mt&&(j=mt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(A,y){let W;return A?y===null||y===Vn||y===us?W=i.DEPTH24_STENCIL8:y===Nn?W=i.DEPTH32F_STENCIL8:y===js&&(W=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Vn||y===us?W=i.DEPTH_COMPONENT24:y===Nn?W=i.DEPTH_COMPONENT32F:y===js&&(W=i.DEPTH_COMPONENT16),W}function w(A,y){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ye&&A.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function z(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),_.register(A,y,y)}function I(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function O(A){V(A.target)}function B(A){P(A.target)}function V(A){A.removeEventListener("dispose",O),I(A),U(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function P(A){A.removeEventListener("dispose",B),I(A),D(A)}function X(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):V(y))}g.clear(),d.clear()}function U(A){let y=n.get(A);if(y.__webglInit===void 0)return;let W=A.source,nt=f.get(W);if(nt){let tt=nt[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&F(A),Object.keys(nt).length===0&&f.delete(W)}n.remove(A)}function F(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let W=A.source,nt=f.get(W);delete nt[y.__cacheKey],a.memory.textures--}function D(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&V(W),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let lt=0;lt<y.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)i.deleteFramebuffer(y.__webglFramebuffer[tt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let nt=A.textures;for(let tt=0,lt=nt.length;tt<lt;tt++){let mt=n.get(nt[tt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(nt[tt])}n.remove(A)}let k=0;function G(){k=0}function Y(){return k}function ot(A){k=A}function wt(){let A=k;return A>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,A}function K(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function at(A,y){let W=n.get(A);if(A.isVideoTexture&&_e(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let nt=A.image;if(nt===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(W,A,y);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function vt(A,y){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){we(W,A,y);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function bt(A,y){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){we(W,A,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function ft(A,y){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Qe(W,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let Ut={[ns]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},Te={[Ye]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Ft={[Hd]:i.NEVER,[ch]:i.ALWAYS,[Vd]:i.LESS,[oh]:i.LEQUAL,[Wd]:i.EQUAL,[lh]:i.GEQUAL,[qd]:i.GREATER,[Xd]:i.NOTEQUAL};function re(A,y){if(y.type===Nn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===jo||y.magFilter===sa||y.magFilter===xi||y.minFilter===cn||y.minFilter===jo||y.minFilter===sa||y.minFilter===xi)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ut[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ut[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ut[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Te[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Te[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ye||y.minFilter!==sa&&y.minFilter!==xi||y.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function pe(A,y){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",O),z(y));let nt=y.source,tt=f.get(nt);tt===void 0&&(tt={},f.set(nt,tt));let lt=K(y);if(lt!==A.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),tt[lt].usedTimes++;let mt=tt[A.__cacheKey];mt!==void 0&&(tt[A.__cacheKey].usedTimes--,mt.usedTimes===0&&F(y)),A.__cacheKey=lt,A.__webglTexture=tt[lt].texture}return W}function jt(A,y,W){return Math.floor(Math.floor(A/W)/y)}function De(A,y,W,nt){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,nt,y.data);else{lt.sort((C,Q)=>C.start-Q.start);let mt=0;for(let C=1;C<lt.length;C++){let Q=lt[mt],Z=lt[C],dt=Q.start+Q.count,st=jt(Z.start,y.width,4),ct=jt(Q.start,y.width,4);Z.start<=dt+1&&st===ct&&jt(Z.start+Z.count-1,y.width,4)===st?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++mt,lt[mt]=Z)}lt.length=mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let C=0,Q=lt.length;C<Q;C++){let Z=lt[C],dt=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),ct=dt%y.width,Dt=Math.floor(dt/y.width),Jt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,ct,Dt,Jt,it,W,nt,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function we(A,y,W){let nt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=pe(A,y),lt=y.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+W);let mt=n.get(lt);if(lt.version!==mt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let it=ie.getPrimaries(ie.workingColorSpace),Ot=y.colorSpace===_i?null:ie.getPrimaries(y.colorSpace),Zt=y.colorSpace===_i||it===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=v(y.image,!1,s.maxTextureSize);J=Pt(y,J);let ut=r.convert(y.format,y.colorSpace),C=r.convert(y.type),Q=E(y.internalFormat,ut,C,y.normalized,y.colorSpace,y.isVideoTexture);re(nt,y);let Z,dt=y.mipmaps,st=y.isVideoTexture!==!0,ct=mt.__version===void 0||tt===!0,Dt=lt.dataReady,Jt=w(y,J);if(y.isDepthTexture)Q=x(y.format===vi,y.type),ct&&(st?e.texStorage2D(i.TEXTURE_2D,1,Q,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,ut,C,null));else if(y.isDataTexture)if(dt.length>0){st&&ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Q,dt[0].width,dt[0].height);for(let it=0,Ot=dt.length;it<Ot;it++)Z=dt[it],st?Dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ut,C,Z.data):e.texImage2D(i.TEXTURE_2D,it,Q,Z.width,Z.height,0,ut,C,Z.data);y.generateMipmaps=!1}else st?(ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Q,J.width,J.height),Dt&&De(y,J,ut,C)):e.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,ut,C,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){st&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Q,dt[0].width,dt[0].height,J.depth);for(let it=0,Ot=dt.length;it<Ot;it++)if(Z=dt[it],y.format!==qn)if(ut!==null)if(st){if(Dt)if(y.layerUpdates.size>0){let Zt=yh(Z.width,Z.height,y.format,y.type);for(let _t of y.layerUpdates){let ge=Z.data.subarray(_t*Zt/Z.data.BYTES_PER_ELEMENT,(_t+1)*Zt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,_t,Z.width,Z.height,1,ut,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,ut,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Q,Z.width,Z.height,J.depth,0,Z.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,ut,C,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Q,Z.width,Z.height,J.depth,0,ut,C,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{st&&ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Q,dt[0].width,dt[0].height);for(let it=0,Ot=dt.length;it<Ot;it++)Z=dt[it],y.format!==qn?ut!==null?st?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ut,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Q,Z.width,Z.height,0,Z.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ut,C,Z.data):e.texImage2D(i.TEXTURE_2D,it,Q,Z.width,Z.height,0,ut,C,Z.data)}else if(y.isDataArrayTexture)if(st){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Q,J.width,J.height,J.depth),Dt)if(y.layerUpdates.size>0){let it=yh(J.width,J.height,y.format,y.type);for(let Ot of y.layerUpdates){let Zt=J.data.subarray(Ot*it/J.data.BYTES_PER_ELEMENT,(Ot+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,J.width,J.height,1,ut,C,Zt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,C,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ut,C,J.data);else if(y.isData3DTexture)st?(ct&&e.texStorage3D(i.TEXTURE_3D,Jt,Q,J.width,J.height,J.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,C,J.data)):e.texImage3D(i.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ut,C,J.data);else if(y.isFramebufferTexture){if(ct)if(st)e.texStorage2D(i.TEXTURE_2D,Jt,Q,J.width,J.height);else{let it=J.width,Ot=J.height;for(let Zt=0;Zt<Jt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,Q,it,Ot,0,ut,C,null),it>>=1,Ot>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),J.parentNode!==it){it.appendChild(J),d.add(y),it.onpaint=Ot=>{let Zt=Ot.changedElements;for(let _t of d)Zt.includes(_t.image)&&(_t.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Zt=i.RGBA,_t=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Zt,_t,ge,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(st&&ct){let it=Vt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,Q,it.width,it.height)}for(let it=0,Ot=dt.length;it<Ot;it++)Z=dt[it],st?Dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ut,C,Z):e.texImage2D(i.TEXTURE_2D,it,Q,ut,C,Z);y.generateMipmaps=!1}else if(st){if(ct){let it=Vt(J);e.texStorage2D(i.TEXTURE_2D,Jt,Q,it.width,it.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,C,J)}else e.texImage2D(i.TEXTURE_2D,0,Q,ut,C,J);b(y)&&y.mipmapsAutoUpdate===!0&&S(nt),mt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Qe(A,y,W){if(y.image.length!==6)return;let nt=pe(A,y),tt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let lt=n.get(tt);if(tt.version!==lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);let mt=ie.getPrimaries(ie.workingColorSpace),j=y.colorSpace===_i?null:ie.getPrimaries(y.colorSpace),J=y.colorSpace===_i||mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=y.isCompressedTexture||y.image[0].isCompressedTexture,C=y.image[0]&&y.image[0].isDataTexture,Q=[];for(let _t=0;_t<6;_t++)!ut&&!C?Q[_t]=v(y.image[_t],!0,s.maxCubemapSize):Q[_t]=C?y.image[_t].image:y.image[_t],Q[_t]=Pt(y,Q[_t]);let Z=Q[0],dt=r.convert(y.format,y.colorSpace),st=r.convert(y.type),ct=E(y.internalFormat,dt,st,y.normalized,y.colorSpace),Dt=y.isVideoTexture!==!0,Jt=lt.__version===void 0||nt===!0,it=tt.dataReady,Ot=w(y,Z);re(i.TEXTURE_CUBE_MAP,y);let Zt;if(y.isDepthTexture){if(ct=x(y.format===vi,y.type),Jt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,Z.width,Z.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,Z.width,Z.height,0,dt,st,null)}else if(ut){Dt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ct,Z.width,Z.height);for(let _t=0;_t<6;_t++){Zt=Q[_t].mipmaps;for(let ge=0;ge<Zt.length;ge++){let Xe=Zt[ge];y.format!==qn?dt!==null?Dt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,0,0,Xe.width,Xe.height,dt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,ct,Xe.width,Xe.height,0,Xe.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,0,0,Xe.width,Xe.height,dt,st,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,ct,Xe.width,Xe.height,0,dt,st,Xe.data)}}}else{if(Zt=y.mipmaps,Dt&&Jt){Zt.length>0&&Ot++;let _t=Vt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ct,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(C){Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Q[_t].width,Q[_t].height,dt,st,Q[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,Q[_t].width,Q[_t].height,0,dt,st,Q[_t].data);for(let ge=0;ge<Zt.length;ge++){let Mi=Zt[ge].image[_t].image;Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,0,0,Mi.width,Mi.height,dt,st,Mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,ct,Mi.width,Mi.height,0,dt,st,Mi.data)}}else{Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,dt,st,Q[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,dt,st,Q[_t]);for(let ge=0;ge<Zt.length;ge++){let Xe=Zt[ge];Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,0,0,dt,st,Xe.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,ct,dt,st,Xe.image[_t])}}}b(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),lt.__version=tt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ve(A,y,W,nt,tt,lt){let mt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),J=E(W.internalFormat,mt,j,W.normalized,W.colorSpace),ut=n.get(y),C=n.get(W);if(C.__renderTarget=y,!ut.__hasExternalTextures){let Q=Math.max(1,y.width>>lt),Z=Math.max(1,y.height>>lt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,J,Q,Z,y.depth,0,mt,j,null):e.texImage2D(tt,lt,J,Q,Z,0,mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ht(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,C.__webglTexture,0,$t(y)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,C.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(A,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let nt=y.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,lt=x(y.stencilBuffer,tt),mt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(y),lt,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(y),lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,lt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,A)}else{let nt=y.textures;for(let tt=0;tt<nt.length;tt++){let lt=nt[tt],mt=r.convert(lt.format,lt.colorSpace),j=r.convert(lt.type),J=E(lt.internalFormat,mt,j,lt.normalized,lt.colorSpace);ht(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(y),J,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(A,y,W){let nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(y.depthTexture);tt.__renderTarget=y;let lt=nt?y.depthTexture.image[0]:y.depthTexture.image;(!tt.__webglTexture||lt.width!==y.width||lt.height!==y.height)&&(lt.width=y.width,lt.height=y.height,y.depthTexture.needsUpdate=!0),nt?ft(y.depthTexture,0):at(y.depthTexture,0);let mt=tt.__webglTexture,j=$t(y),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ut=y.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===pi)ht(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,mt,0);else if(y.depthTexture.format===vi)ht(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(A){let y=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){let tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=nt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)et(y.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?et(y.__webglFramebuffer[0],A,0):et(y.__webglFramebuffer,A,0);else if(W){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=i.createRenderbuffer(),Cn(y.__webglDepthbuffer[nt],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Cn(y.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(A,y,W){let nt=n.get(A);y!==void 0&&ve(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&St(A)}function Lt(A){let y=A.texture,W=n.get(A),nt=n.get(y);A.addEventListener("dispose",B),z(A);let tt=A.textures,lt=A.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=y.version,a.memory.textures++),lt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let J=0;J<y.mipmaps.length;J++)W.__webglFramebuffer[j][J]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(mt)for(let j=0,J=tt.length;j<J;j++){let ut=n.get(tt[j]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ht(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let J=tt[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let ut=r.convert(J.format,J.colorSpace),C=r.convert(J.type),Q=E(J.internalFormat,ut,C,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Z=$t(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Cn(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),re(i.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)ve(W.__webglFramebuffer[j][J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else ve(W.__webglFramebuffer[j],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let j=0,J=tt.length;j<J;j++){let ut=tt[j],C=n.get(ut),Q=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,C.__webglTexture),re(Q,ut),ve(W.__webglFramebuffer,A,ut,i.COLOR_ATTACHMENT0+j,Q,0),b(ut)&&S(Q)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),re(j,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)ve(W.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,j,J);else ve(W.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,j,0);b(y)?S(j):y.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&St(A)}function R(A){let y=A.textures;for(let W=0,nt=y.length;W<nt;W++){let tt=y[W];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let lt=T(A),mt=n.get(tt).__webglTexture;e.bindTexture(lt,mt),S(lt),e.unbindTexture()}}}let Xt=[];function Nt(A){if(A.samples>0){if(ht(A)===!1){let y=A.textures,W=A.width,nt=A.height,tt=i.COLOR_BUFFER_BIT,lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(A),j=y.length>1;if(j)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let C=n.get(y[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,tt,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Xt.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let C=n.get(y[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function $t(A){return Math.min(s.maxSamples,A.samples)}function ht(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _e(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Pt(A,y){let W=A.colorSpace,nt=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==wr&&W!==_i&&(ie.getTransfer(W)===me?(nt!==qn||tt!==fn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",W)),y}function Vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=G,this.getTextureUnits=Y,this.setTextureUnits=ot,this.setTexture2D=at,this.setTexture2DArray=vt,this.setTexture3D=bt,this.setTextureCube=ft,this.rebindTextures=Rt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ht,this.dispose=X}function Q_(i,t){function e(n,s=_i){let r,a=ie.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===ah)return i.RGB;if(n===qn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===ca||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Al||n===Tl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===ha||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:ty,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Hn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Nh,m={},v=e.getContextAttributes(),b=null,S=null,T=[],E=[],x=new xt,w=null,z=null,I=new ln;I.viewport=new Ee;let O=new ln;O.viewport=new Ee;let B=[I,O],V=new $o,P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let at=T[K];return at===void 0&&(at=new zs,T[K]=at),at.getTargetRaySpace()},this.getControllerGrip=function(K){let at=T[K];return at===void 0&&(at=new zs,T[K]=at),at.getGripSpace()},this.getHand=function(K){let at=T[K];return at===void 0&&(at=new zs,T[K]=at),at.getHandSpace()};function U(K){let at=E.indexOf(K.inputSource);if(at===-1)return;let vt=T[at];vt!==void 0&&(vt.update(K.inputSource,K.frame,c||a),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",D);for(let K=0;K<T.length;K++){let at=E[K];at!==null&&(E[K]=null,T[K].disconnect(at))}P=null,X=null,p.reset();for(let K in m)delete m[K];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,S=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),z!==null){let K=z.camera;K.fov=z.fov,K.zoom=z.zoom,K.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,bt=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?vi:pi,bt=v.stencil?us:Vn);let Ut={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new bn(u.textureWidth,u.textureHeight,{format:qn,type:fn,depthTexture:new gi(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new bn(f.framebufferWidth,f.framebufferHeight,{format:qn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(K){for(let at=0;at<K.removed.length;at++){let vt=K.removed[at],bt=E.indexOf(vt);bt>=0&&(E[bt]=null,T[bt].disconnect(vt))}for(let at=0;at<K.added.length;at++){let vt=K.added[at],bt=E.indexOf(vt);if(bt===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=E.length){E.push(vt),bt=Ut;break}else if(E[Ut]===null){E[Ut]=vt,bt=Ut;break}if(bt===-1)break}let ft=T[bt];ft&&ft.connect(vt)}}function k(K,at){at===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(at.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let at=K.near,vt=K.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),V.near=O.near=I.near=at,V.far=O.far=I.far=vt,(P!==V.near||X!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,X=V.far),V.layers.mask=K.layers.mask|6,I.layers.mask=V.layers.mask&-5,O.layers.mask=V.layers.mask&-3;let bt=K.parent,ft=V.cameras;k(V,bt);for(let Ut=0;Ut<ft.length;Ut++)k(ft[Ut],bt);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&K.isPerspectiveCamera&&(z={camera:K,fov:K.fov,zoom:K.zoom}),G(K,V,bt)};function G(K,at,vt){vt===null?K.matrix.copy(at.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(at.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Fs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(K){return m[K]};let Y=null;function ot(K,at){if(h=at.getViewerPose(c||a),g=at,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let bt=!1;vt.length!==V.cameras.length&&(V.cameras.length=0,bt=!0);for(let Ft=0;Ft<vt.length;Ft++){let re=vt[Ft],pe=null;if(f!==null)pe=f.getViewport(re);else{let De=d.getViewSubImage(u,re);pe=De.viewport,Ft===0&&(t.setRenderTargetTextures(S,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(S))}let jt=B[Ft];jt===void 0&&(jt=new ln,jt.layers.enable(Ft),jt.viewport=new Ee,B[Ft]=jt),jt.matrix.fromArray(re.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(re.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(pe.x,pe.y,pe.width,pe.height),Ft===0&&(V.matrix.copy(jt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),bt===!0&&V.cameras.push(jt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ft=d.getDepthInformation(vt[0]);Ft&&Ft.isValid&&Ft.texture&&p.init(Ft,s.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<vt.length;Ft++){let re=vt[Ft].camera;if(re){let pe=m[re];pe||(pe=new Fr,m[re]=pe);let jt=d.getCameraImage(re);pe.sourceTexture=jt}}}}for(let vt=0;vt<T.length;vt++){let bt=E[vt],ft=T[vt];bt!==null&&ft!==void 0&&ft.update(bt,at,c||a)}Y&&Y(K,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let wt=new Pf;wt.setAnimationLoop(ot),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}},ny=new ce,Bf=new Bt;Bf.set(-1,0,0,0,1,0,0,0,1);function iy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,xh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ie&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ie&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,S=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Bf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ie&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sy(i,t,e,n){let s={},r={};function a(v,b){let S=b.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,b){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));let T=b.program;n.updateUBOMapping(v,T);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let b=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],S=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,x=S.length;E<x;E++){let w=S[E];if(Array.isArray(w))for(let z=0,I=w.length;z<I;z++)h(w[z],E,z,T);else h(w,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,S,T){if(u(v,b,S,T)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let z=0;z<x.length;z++){let I=x[z],O=_(I,!0);d(I,v.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function d(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function u(v,b,S,T){let E=v.value,x=b+"_"+S;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let w=T[x],z=!1;for(let I=0;I<E.length;I++)f(E[I],w,I)===!0&&(z=!0);return z}return f(E,T,x)}function f(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let T=b[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let b=v.uniforms,S=0,T=16;for(let x=0,w=b.length;x<w;x++){let z=Array.isArray(b[x])?b[x]:[b[x]];for(let I=0,O=z.length;I<O;I++){let B=z[I],V=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(b[x])||Array.isArray(B.value),X=S;for(let F=0,D=V.length;F<D;F++){let k=V[F],G=_(k,P),Y=S%T,ot=Y%G.boundary,wt=Y+ot;S+=ot,wt!==0&&T-wt<G.storage&&(S+=T-wt),F===0&&(X=S),S+=G.storage}let U=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new U((S-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let E=S%T;return E>0&&(S+=T-E),v.__size=S,v.__cache={},this}function _(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function ay(){return ni===null&&(ni=new Ir(ry,16,16,Hi,Wn),ni.name="DFG_LUT",ni.minFilter=cn,ni.magFilter=cn,ni.wrapS=Zn,ni.wrapT=Zn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var zl=class{constructor(t={}){let{canvas:e=Kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=fn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([sl,il,nl]),m=new Set([fn,Vn,js,us,Qo,tl]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],w=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,B=null,V=null,P=null,X=null;this._outputColorSpace=ze;let U=0,F=0,D=null,k=-1,G=null,Y=new Ee,ot=new Ee,wt=null,K=new Yt(0),at=0,vt=e.width,bt=e.height,ft=1,Ut=null,Te=null,Ft=new Ee(0,0,vt,bt),re=new Ee(0,0,vt,bt),pe=!1,jt=new Ui,De=new So,we=!1,Qe=!1,ve=new ce,Cn=new L,et=new Ee,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Lt(){return D===null?ft:1}let R=n;function Xt(M,N){return e.getContext(M,N)}let Nt,$t,ht,_e,Pt,Vt,A,y,W,nt,tt,lt,mt,j,J,ut,C,Q,Z,dt,st,ct,Dt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),R===null){let N="webgl2";if(R=Xt(N,M),R===null)throw Xt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(M){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Wt("WebGLRenderer: "+M.message),M}function Jt(){Nt=new xv(R),Nt.init(),st=new Q_(R,Nt),$t=new av(R,Nt,t,st),ht=new j_(R,Nt),$t.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),V=R.createFramebuffer(),P=R.createFramebuffer(),X=R.createFramebuffer(),_e=new yv(R),Pt=new F_,Vt=new J_(R,Nt,ht,Pt,$t,st,_e),A=new gv(I),y=new S0(R),ct=new sv(R,y),W=new vv(R,y,_e,ct),nt=new Sv(R,W,y,ct,_e),Q=new Mv(R,$t,Vt),J=new ov(Pt),tt=new O_(I,A,Nt,$t,ct,J),lt=new iy(I,Pt),mt=new z_,j=new q_(Nt),C=new iv(I,A,ht,nt,g,l),ut=new Z_(I,nt,$t),Dt=new sy(R,_e,$t,ht),Z=new rv(R,Nt,_e),dt=new _v(R,Nt,_e),_e.programs=tt.programs,I.capabilities=$t,I.extensions=Nt,I.properties=Pt,I.renderLists=mt,I.shadowMap=ut,I.state=ht,I.info=_e}_!==fn&&(z=new wv(_,e.width,e.height,o,s,r));let it=new Uh(I,R);this.xr=it,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let M=Nt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Nt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(M){M!==void 0&&(ft=M,this.setSize(vt,bt,!1))},this.getSize=function(M){return M.set(vt,bt)},this.setSize=function(M,N,$=!0){if(it.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=M,bt=N,e.width=Math.floor(M*ft),e.height=Math.floor(N*ft),$===!0&&(e.style.width=M+"px",e.style.height=N+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(vt*ft,bt*ft).floor()},this.setDrawingBufferSize=function(M,N,$){vt=M,bt=N,ft=$,e.width=Math.floor(M*$),e.height=Math.floor(N*$),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(_===fn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Y)},this.getViewport=function(M){return M.copy(Ft)},this.setViewport=function(M,N,$,H){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,N,$,H),ht.viewport(Y.copy(Ft).multiplyScalar(Lt()).round())},this.getScissor=function(M){return M.copy(re)},this.setScissor=function(M,N,$,H){M.isVector4?re.set(M.x,M.y,M.z,M.w):re.set(M,N,$,H),ht.scissor(ot.copy(re).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(M){ht.setScissorTest(pe=M)},this.setOpaqueSort=function(M){Ut=M},this.setTransparentSort=function(M){Te=M},this.getClearColor=function(M){return M.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,$=!0){let H=0;if(M){let q=!1;if(D!==null){let gt=D.texture.format;q=p.has(gt)}if(q){let gt=D.texture.type,Et=m.has(gt),pt=C.getClearColor(),Mt=C.getClearAlpha(),Ct=pt.r,Kt=pt.g,ee=pt.b;Et?(v[0]=Ct,v[1]=Kt,v[2]=ee,v[3]=Mt,R.clearBufferuiv(R.COLOR,0,v)):(b[0]=Ct,b[1]=Kt,b[2]=ee,b[3]=Mt,R.clearBufferiv(R.COLOR,0,b))}else H|=R.COLOR_BUFFER_BIT}N&&(H|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&R.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),C.dispose(),mt.dispose(),j.dispose(),Vt.dispose(),Pt.dispose(),A.dispose(),nt.dispose(),W.dispose(),ct.dispose(),Dt.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Zh),it.removeEventListener("sessionend",jh),qi.stop()};function Ot(M){M.preventDefault(),uh("WebGLRenderer: Context Lost."),O=!0}function Zt(){uh("WebGLRenderer: Context Restored."),O=!1;let M=_e.autoReset,N=ut.enabled,$=ut.autoUpdate,H=ut.needsUpdate,q=ut.type;Jt(),_e.autoReset=M,ut.enabled=N,ut.autoUpdate=$,ut.needsUpdate=H,ut.type=q}function _t(M){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ge(M){let N=M.target;N.removeEventListener("dispose",ge),Xe(N)}function Xe(M){Mi(M),Pt.remove(M)}function Mi(M){let N=Pt.get(M).programs;N!==void 0&&(N.forEach(function($){tt.releaseProgram($)}),M.isShaderMaterial&&tt.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,$,H,q,gt){N===null&&(N=St);let Et=q.isMesh&&q.matrixWorld.determinantAffine()<0,pt=zp(M,N,$,H,q);ht.setMaterial(H,Et);let Mt=$.index,Ct=1;if(H.wireframe===!0){if(Mt=W.getWireframeAttribute($),Mt===void 0)return;Ct=2}let Kt=$.drawRange,ee=$.attributes.position,At=Kt.start*Ct,ne=(Kt.start+Kt.count)*Ct;gt!==null&&(At=Math.max(At,gt.start*Ct),ne=Math.min(ne,(gt.start+gt.count)*Ct)),Mt!==null?(At=Math.max(At,0),ne=Math.min(ne,Mt.count)):ee!=null&&(At=Math.max(At,0),ne=Math.min(ne,ee.count));let Ne=ne-At;if(Ne<0||Ne===1/0)return;ct.setup(q,H,pt,$,Mt);let Me,ye=Z;if(Mt!==null&&(Me=y.get(Mt),ye=dt,ye.setIndex(Me)),q.isMesh)H.wireframe===!0?(ht.setLineWidth(H.wireframeLinewidth*Lt()),ye.setMode(R.LINES)):ye.setMode(R.TRIANGLES);else if(q.isLine){let tn=H.linewidth;tn===void 0&&(tn=1),ht.setLineWidth(tn*Lt()),q.isLineSegments?ye.setMode(R.LINES):q.isLineLoop?ye.setMode(R.LINE_LOOP):ye.setMode(R.LINE_STRIP)}else q.isPoints?ye.setMode(R.POINTS):q.isSprite&&ye.setMode(R.TRIANGLES);if(q.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))ye.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let tn=q._multiDrawStarts,Tt=q._multiDrawCounts,on=q._multiDrawCount,de=Mt?y.get(Mt).bytesPerElement:1,Xi=Pt.get(H).currentProgram.getUniforms();for(let en=0;en<on;en++)Xi.setValue(R,"_gl_DrawID",en),ye.render(tn[en]/de,Tt[en])}else if(q.isInstancedMesh)ye.renderInstances(At,Ne,q.count);else if($.isInstancedBufferGeometry){let tn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Tt=Math.min($.instanceCount,tn);ye.renderInstances(At,Ne,Tt)}else ye.render(At,Ne)};function Yh(M,N,$,H){B!==null&&M.isNodeMaterial&&B.setObject(H,M),we===!0&&J.setState(M,$,!1),M.transparent===!0&&M.side===Ze&&M.forceSinglePass===!1?(M.side=Ie,M.needsUpdate=!0,ir(M,N,H),M.side=Gi,M.needsUpdate=!0,ir(M,N,H),M.side=Ze):ir(M,N,H)}this.compile=function(M,N,$=null){$===null&&($=M),B!==null&&B.renderStart(M,N,$),E=j.get($),E.init(N),w.push(E),$.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),M!==$&&M.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Qe=this.localClippingEnabled,we=J.init(this.clippingPlanes,Qe),we===!0&&J.setGlobalState(this.clippingPlanes,N),B!==null&&ut.render(E.state.shadowsArray,$,N);let H=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let gt=q.material;if(gt)if(Array.isArray(gt))for(let Et=0;Et<gt.length;Et++){let pt=gt[Et];Yh(pt,$,N,q),H.add(pt)}else Yh(gt,$,N,q),H.add(gt)}),E=w.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(M,N,$=null){let H=this.compile(M,N,$);return new Promise(q=>{function gt(){if(H.forEach(function(Et){let Mt=Pt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(Et)}),H.size===0){q(M);return}setTimeout(gt,10)}Nt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Zl=null;function Fp(M){Zl&&Zl(M)}function Zh(){qi.stop()}function jh(){qi.start()}let qi=new Pf;qi.setAnimationLoop(Fp),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(M){Zl=M,it.setAnimationLoop(M),M===null?qi.stop():qi.start()},it.addEventListener("sessionstart",Zh),it.addEventListener("sessionend",jh),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(M,N);let $=it.enabled===!0&&it.isPresenting===!0,H=z!==null&&(D===null||$)&&z.begin(I,D);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,N,D),E=j.get(M,w.length),E.init(N),E.state.textureUnits=Vt.getTextureUnits(),w.push(E),ve.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?De.setFromArrayCamera(N):jt.setFromProjectionMatrix(ve,Ln,N.reversedDepth),Qe=this.localClippingEnabled,we=J.init(this.clippingPlanes,Qe),T=mt.get(M,x.length),T.init(),x.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=I.xr.getDepthSensingMesh();Et!==null&&jl(Et,N,-1/0,I.sortObjects)}jl(M,N,0,I.sortObjects),T.finish(),B!==null&&B.updateLights(E.state.lightsArray),I.sortObjects===!0&&T.sort(Ut,Te),Rt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Rt&&C.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),we===!0&&J.beginShadows();let q=E.state.shadowsArray;if(ut.render(q,M,N),we===!0&&J.endShadows(),(H&&z.hasRenderPass())===!1){let Et=T.opaque,pt=T.transmissive;if(E.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(pt.length>0)for(let Ct=0,Kt=Mt.length;Ct<Kt;Ct++){let ee=Mt[Ct];Qh(Et,pt,M,ee)}Rt&&C.render(M);for(let Ct=0,Kt=Mt.length;Ct<Kt;Ct++){let ee=Mt[Ct];Jh(T,M,ee,ee.viewport)}}else pt.length>0&&Qh(Et,pt,M,N),Rt&&C.render(M),Jh(T,M,N)}D!==null&&F===0&&(Vt.updateMultisampleRenderTarget(D),Vt.updateRenderTargetMipmap(D)),H&&z.end(I),M.isScene===!0&&M.onAfterRender(I,M,N),ct.resetDefaultState(),k=-1,G=null,w.pop(),w.length>0?(E=w[w.length-1],Vt.setTextureUnits(E.state.textureUnits),we===!0&&J.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function jl(M,N,$,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Et=N.isArrayCamera?De:jt;if(!M.frustumCulled||M.intersectsFrustum(Et)){H&&et.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ve);let pt=nt.update(M),Mt=M.material;Mt.visible&&T.push(M,pt,Mt,$,et.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Et=N.isArrayCamera?De:jt;if(!M.frustumCulled||M.intersectsFrustum(Et)){let pt=nt.update(M),Mt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),et.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),et.copy(pt.boundingSphere.center)),et.applyMatrix4(M.matrixWorld).applyMatrix4(ve)),Array.isArray(Mt)){let Ct=pt.groups;for(let Kt=0,ee=Ct.length;Kt<ee;Kt++){let At=Ct[Kt],ne=Mt[At.materialIndex];ne&&ne.visible&&T.push(M,pt,ne,$,et.z,At,N)}}else Mt.visible&&T.push(M,pt,Mt,$,et.z,null,N)}}}let gt=M.children;for(let Et=0,pt=gt.length;Et<pt;Et++)jl(gt[Et],N,$,H)}function Jh(M,N,$,H){let{opaque:q,transmissive:gt,transparent:Et}=M;E.setupLightsView($),we===!0&&J.setGlobalState(I.clippingPlanes,$),H&&ht.viewport(Y.copy(H)),q.length>0&&_a(q,N,$),gt.length>0&&_a(gt,N,$),Et.length>0&&_a(Et,N,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Qh(M,N,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let At=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:At?Wn:fn,minFilter:xi,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let gt=E.state.transmissionRenderTarget[H.id],Et=H.viewport||Y;gt.setSize(Et.z*I.transmissionResolutionScale,Et.w*I.transmissionResolutionScale);let pt=I.getRenderTarget(),Mt=I.getActiveCubeFace(),Ct=I.getActiveMipmapLevel();I.setRenderTarget(gt),I.getClearColor(K),at=I.getClearAlpha(),at<1&&I.setClearColor(16777215,.5),I.clear(),Rt&&C.render($);let Kt=I.toneMapping;I.toneMapping=ei;let ee=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),we===!0&&J.setGlobalState(I.clippingPlanes,H),_a(M,$,H),Vt.updateMultisampleRenderTarget(gt),Vt.updateRenderTargetMipmap(gt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let ne=0,Ne=N.length;ne<Ne;ne++){let Me=N[ne],{object:ye,geometry:tn,material:Tt,group:on}=Me;if(Tt.side===Ze&&ye.layers.test(H.layers)){let de=Tt.side;Tt.side=Ie,Tt.needsUpdate=!0,tu(ye,$,H,tn,Tt,on),Tt.side=de,Tt.needsUpdate=!0,At=!0}}At===!0&&(Vt.updateMultisampleRenderTarget(gt),Vt.updateRenderTargetMipmap(gt))}I.setRenderTarget(pt,Mt,Ct),I.setClearColor(K,at),ee!==void 0&&(H.viewport=ee),I.toneMapping=Kt}function _a(M,N,$){let H=N.isScene===!0?N.overrideMaterial:null;for(let q=0,gt=M.length;q<gt;q++){let Et=M[q],{object:pt,geometry:Mt,group:Ct}=Et,Kt=Et.material;Kt.allowOverride===!0&&H!==null&&(Kt=H),pt.layers.test($.layers)&&tu(pt,N,$,Mt,Kt,Ct)}}function tu(M,N,$,H,q,gt){B!==null&&q.isNodeMaterial&&B.setObject(M,q),M.onBeforeRender(I,N,$,H,q,gt),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(I,N,$,H,M,gt),q.transparent===!0&&q.side===Ze&&q.forceSinglePass===!1?(q.side=Ie,q.needsUpdate=!0,I.renderBufferDirect($,N,H,q,M,gt),q.side=Gi,q.needsUpdate=!0,I.renderBufferDirect($,N,H,q,M,gt),q.side=Ze):I.renderBufferDirect($,N,H,q,M,gt),M.onAfterRender(I,N,$,H,q,gt)}function eu(M){let N=0;for(let $ of M)$.texture!==null&&N++;return N}function ir(M,N,$){N.isScene!==!0&&(N=St);let H=Pt.get(M),q=E.state.lights,gt=E.state.shadowsArray,Et=q.state.version,pt=tt.getParameters(M,q.state,gt,N,$,E.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(pt),Ct=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Kt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=A.get(M.envMap||H.environment,Kt),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ct===void 0&&(M.addEventListener("dispose",ge),Ct=new Map,H.programs=Ct,H.programVariants=new Map);let ee=Ct.get(Mt);if(ee!==void 0){if(H.currentProgram===ee&&H.lightsStateVersion===Et)return iu(M,pt),ee}else pt.uniforms=tt.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,$,pt),M.onBeforeCompile(pt,I),ee=tt.acquireProgram(pt,Mt),Ct.set(Mt,ee),H.uniforms=pt.uniforms;let At=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=J.uniform),iu(M,pt),H.needsLights=Gp(M),H.lightsStateVersion=Et,H.needsLights&&(At.ambientLightColor.value=q.state.ambient,At.lightProbe.value=q.state.probe,At.sunLights.value=q.state.sun,At.sunLightShadows.value=q.state.sunShadow,At.directionalLights.value=q.state.directional,At.directionalLightShadows.value=q.state.directionalShadow,At.spotLights.value=q.state.spot,At.spotLightShadows.value=q.state.spotShadow,At.rectAreaLights.value=q.state.rectArea,At.ltc_1.value=q.state.rectAreaLTC1,At.ltc_2.value=q.state.rectAreaLTC2,At.pointLights.value=q.state.point,At.pointLightShadows.value=q.state.pointShadow,At.hemisphereLights.value=q.state.hemi,At.sunShadowMatrix.value=q.state.sunShadowMatrix,At.sunShadowCascade.value=q.state.sunShadowCascade,At.directionalShadowMatrix.value=q.state.directionalShadowMatrix,At.spotLightMatrix.value=q.state.spotLightMatrix,At.spotLightMap.value=q.state.spotLightMap,At.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=eu(E.state.lightProbeGridArray),H.currentProgram=ee,H.uniformsList=null,ee}function kp(M,N,$,H,q){let gt=Pt.get(M),Et=gt.currentProgram.id+","+H+","+q,pt=gt.programVariants.get(Et);return pt===void 0?(pt=ir(M,N,$),gt.programVariants.set(Et,pt)):(gt.currentProgram=pt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=q),pt}function nu(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Js.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function iu(M,N){let $=Pt.get(M);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function zp(M,N,$,H,q){N.isScene!==!0&&(N=St),Vt.resetTextureUnits();let gt=N.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,pt=D===null?I.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ie.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ct=A.get(H.envMap||Et,Mt),Kt=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ee=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!$.morphAttributes.position,ne=!!$.morphAttributes.normal,Ne=!!$.morphAttributes.color,Me=ei;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Me=I.toneMapping);let ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,tn=ye!==void 0?ye.length:0,Tt=Pt.get(H),on=E.state.lights;if(we===!0&&(Qe===!0||M!==G)){let Ce=M===G&&H.id===k;J.setState(H,M,Ce)}let de=!1,Xi=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==on.state.version||q.isBatchedMesh&&Tt.batching===!1||!q.isBatchedMesh&&Tt.batching===!0||q.isBatchedMesh&&Tt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Tt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Tt.instancing===!1||!q.isInstancedMesh&&Tt.instancing===!0||q.isSkinnedMesh&&Tt.skinning===!1||!q.isSkinnedMesh&&Tt.skinning===!0||q.isInstancedMesh&&Tt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Tt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Tt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Tt.instancingMorph===!1&&q.morphTexture!==null||Tt.envMap!==Ct||H.fog===!0&&Tt.fog!==gt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Kt||Tt.vertexTangents!==ee||Tt.morphTargets!==At||Tt.morphNormals!==ne||Tt.morphColors!==Ne||Tt.morphTargetsCount!==tn||Tt.numLightProbeGrids!==eu(E.state.lightProbeGridArray)?de=!0:(Tt.outputColorSpace!==pt||Tt.toneMapping!==Me)&&(Xi=!0):(de=!0,Tt.__version=H.version);let en=Tt.currentProgram;(de===!0||Xi===!0)&&(en=Xi===!0?kp(H,N,q,pt,Me):ir(H,N,q),B&&H.isNodeMaterial&&B.onUpdateProgram(H,en,Tt));let ya=!1,Si=!1,$i=!1,ae=en.getUniforms(),je=Tt.uniforms;if(ht.useProgram(en.program)&&(ya=!0,Si=!0,$i=!0),H.id!==k&&(k=H.id,Si=!0),ya||G!==M){ht.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ae.setValue(R,"projectionMatrix",M.projectionMatrix),ae.setValue(R,"viewMatrix",M.matrixWorldInverse);let $e=ae.map.cameraPosition;$e!==void 0&&$e.setValue(R,Cn.setFromMatrixPosition(M.matrixWorld)),$t.logarithmicDepthBuffer&&ae.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ae.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),G!==M&&(G=M,Si=!0,$i=!0)}if(Tt.needsLights&&(on.state.sunShadowMap.length>0&&ae.setValue(R,"sunShadowMap",on.state.sunShadowMap,Vt),on.state.directionalShadowMap.length>0&&ae.setValue(R,"directionalShadowMap",on.state.directionalShadowMap,Vt),on.state.spotShadowMap.length>0&&ae.setValue(R,"spotShadowMap",on.state.spotShadowMap,Vt),on.state.pointShadowMap.length>0&&ae.setValue(R,"pointShadowMap",on.state.pointShadowMap,Vt)),q.isSkinnedMesh){ae.setOptional(R,q,"bindMatrix"),ae.setOptional(R,q,"bindMatrixInverse");let Ce=q.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ae.setValue(R,"boneTexture",Ce.boneTexture,Vt))}q.isBatchedMesh&&(ae.setOptional(R,q,"batchingTexture"),ae.setValue(R,"batchingTexture",q._matricesTexture,Vt),ae.setOptional(R,q,"batchingIdTexture"),ae.setValue(R,"batchingIdTexture",q._indirectTexture,Vt),ae.setOptional(R,q,"batchingColorTexture"),q._colorsTexture!==null&&ae.setValue(R,"batchingColorTexture",q._colorsTexture,Vt));let Fn=$.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&Q.update(q,$,en),(Si||Tt.receiveShadow!==q.receiveShadow)&&(Tt.receiveShadow=q.receiveShadow,ae.setValue(R,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(je.envMapIntensity.value=N.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=ay()),Si){if(ae.setValue(R,"toneMappingExposure",I.toneMappingExposure),Tt.needsLights&&Bp(je,$i),gt&&H.fog===!0&&lt.refreshFogUniforms(je,gt),lt.refreshMaterialUniforms(je,H,ft,bt,E.state.transmissionRenderTarget[M.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Ce=S,$e=0;for(let ri of E.state.lightProbeGridArray)ri.texture!==null&&(Ce.textures[$e]=ri.texture,Ce.min[$e]=ri.boundingBox.min,Ce.max[$e]=ri.boundingBox.max,Ce.resolution[$e]=ri.resolution,$e++);for(let ri in Ce)Ce[ri].length=$e;je.probesSH.value=Ce.textures,je.probesMin.value=Ce.min,je.probesMax.value=Ce.max,je.probesResolution.value=Ce.resolution}Js.upload(R,nu(Tt),je,Vt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Js.upload(R,nu(Tt),je,Vt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ae.setValue(R,"center",q.center),ae.setValue(R,"modelViewMatrix",q.modelViewMatrix),ae.setValue(R,"normalMatrix",q.normalMatrix),ae.setValue(R,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Ce=H.uniformsGroups;for(let $e=0,ri=Ce.length;$e<ri;$e++){let ru=Ce[$e];Dt.update(ru,en),Dt.bind(ru,en)}}return en}function Bp(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Gp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,N,$){let H=Pt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Pt.get(M.texture).__webglTexture=N,Pt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let $=Pt.get(M);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,$=0){D=M,U=N,F=$;let H=null,q=!1,gt=!1;if(M){let pt=Pt.get(M);if(pt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(R.FRAMEBUFFER,pt.__webglFramebuffer),Y.copy(M.viewport),ot.copy(M.scissor),wt=M.scissorTest,ht.viewport(Y),ht.scissor(ot),ht.setScissorTest(wt),k=-1;return}else if(pt.__webglFramebuffer===void 0)Vt.setupRenderTarget(M);else if(pt.__hasExternalTextures)Vt.rebindTextures(M,Pt.get(M.texture).__webglTexture,Pt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Kt=M.depthTexture;if(pt.__boundDepthTexture!==Kt){if(Kt!==null&&Pt.has(Kt)&&(M.width!==Kt.image.width||M.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(M)}}let Mt=M.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(gt=!0);let Ct=Pt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?H=Ct[N][$]:H=Ct[N],q=!0):M.samples>0&&Vt.useMultisampledRTT(M)===!1?H=Pt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ct)?H=Ct[$]:H=Ct,Y.copy(M.viewport),ot.copy(M.scissor),wt=M.scissorTest}else Y.copy(Ft).multiplyScalar(ft).floor(),ot.copy(re).multiplyScalar(ft).floor(),wt=pe;if($!==0&&(H=V),ht.bindFramebuffer(R.FRAMEBUFFER,H)&&ht.drawBuffers(M,H),ht.viewport(Y),ht.scissor(ot),ht.setScissorTest(wt),q){let pt=Pt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,$)}else if(gt){let pt=N;for(let Mt=0;Mt<M.textures.length;Mt++){let Ct=Pt.get(M.textures[Mt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Mt,Ct.__webglTexture,$,pt)}}else if(M!==null&&$!==0){let pt=Pt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,pt.__webglTexture,$)}k=-1};function su(M){let N=Pt.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=$t.textureFormatReadable(M.format),N.__typeReadable=$t.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,$,H,q,gt,Et,pt=0){if(!(M&&M.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){ht.bindFramebuffer(R.FRAMEBUFFER,Mt);try{let Ct=M.textures[pt],Kt=Ct.format,ee=Ct.type;M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+pt);let At=su(Ct);if(At.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&$>=0&&$<=M.height-q&&R.readPixels(N,$,H,q,st.convert(Kt),st.convert(ee),gt)}finally{let Ct=D!==null?Pt.get(D).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(M,N,$,H,q,gt,Et,pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(N>=0&&N<=M.width-H&&$>=0&&$<=M.height-q){ht.bindFramebuffer(R.FRAMEBUFFER,Mt);let Ct=M.textures[pt],Kt=Ct.format,ee=Ct.type;M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+pt);let At=su(Ct);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.bufferData(R.PIXEL_PACK_BUFFER,gt.byteLength,R.STREAM_READ),R.readPixels(N,$,H,q,st.convert(Kt),st.convert(ee),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let Ne=D!==null?Pt.get(D).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Ne);let Me=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Zd(R,Me,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,gt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(ne),R.deleteSync(Me),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,$=0){let H=Math.pow(2,-$),q=Math.floor(M.image.width*H),gt=Math.floor(M.image.height*H),Et=N!==null?N.x:0,pt=N!==null?N.y:0;Vt.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,Et,pt,q,gt),ht.unbindTexture()},this.copyTextureToTexture=function(M,N,$=null,H=null,q=0,gt=0){let Et,pt,Mt,Ct,Kt,ee,At,ne,Ne,Me=M.isCompressedTexture?M.mipmaps[gt]:M.image;if($!==null)Et=$.max.x-$.min.x,pt=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,Ct=$.min.x,Kt=$.min.y,ee=$.isBox3?$.min.z:0;else{let ae=Math.pow(2,-q);Et=Math.floor(Me.width*ae),pt=Math.floor(Me.height*ae),M.isDataArrayTexture?Mt=Me.depth:M.isData3DTexture?Mt=Math.floor(Me.depth*ae):Mt=1,Ct=0,Kt=0,ee=0}H!==null?(At=H.x,ne=H.y,Ne=H.z):(At=0,ne=0,Ne=0);let ye=st.convert(N.format),tn=st.convert(N.type),Tt;N.isData3DTexture?(Vt.setTexture3D(N,0),Tt=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Vt.setTexture2DArray(N,0),Tt=R.TEXTURE_2D_ARRAY):(Vt.setTexture2D(N,0),Tt=R.TEXTURE_2D),ht.activeTexture(R.TEXTURE0),ht.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let on=ht.getParameter(R.UNPACK_ROW_LENGTH),de=ht.getParameter(R.UNPACK_IMAGE_HEIGHT),Xi=ht.getParameter(R.UNPACK_SKIP_PIXELS),en=ht.getParameter(R.UNPACK_SKIP_ROWS),ya=ht.getParameter(R.UNPACK_SKIP_IMAGES);ht.pixelStorei(R.UNPACK_ROW_LENGTH,Me.width),ht.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Me.height),ht.pixelStorei(R.UNPACK_SKIP_PIXELS,Ct),ht.pixelStorei(R.UNPACK_SKIP_ROWS,Kt),ht.pixelStorei(R.UNPACK_SKIP_IMAGES,ee);let Si=M.isDataArrayTexture||M.isData3DTexture,$i=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let ae=Pt.get(M),je=Pt.get(N),Fn=Pt.get(ae.__renderTarget),Ce=Pt.get(je.__renderTarget);ht.bindFramebuffer(R.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let $e=0;$e<Mt;$e++)Si&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.get(M).__webglTexture,q,ee+$e),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,gt,Ne+$e)),R.blitFramebuffer(Ct,Kt,Ct+Et,Kt+pt,At,ne,At+Et,ne+pt,R.DEPTH_BUFFER_BIT,R.NEAREST);ht.bindFramebuffer(R.READ_FRAMEBUFFER,null),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Pt.has(M)){let ae=Pt.get(M),je=Pt.get(N);ht.bindFramebuffer(R.READ_FRAMEBUFFER,P),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,X);for(let Fn=0;Fn<Mt;Fn++)Si?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ae.__webglTexture,q,ee+Fn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ae.__webglTexture,q),$i?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,je.__webglTexture,gt,Ne+Fn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,je.__webglTexture,gt),q!==0?R.blitFramebuffer(Ct,Kt,Ct+Et,Kt+pt,At,ne,At+Et,ne+pt,R.COLOR_BUFFER_BIT,R.NEAREST):$i?R.copyTexSubImage3D(Tt,gt,At,ne,Ne+Fn,Ct,Kt,Et,pt):R.copyTexSubImage2D(Tt,gt,At,ne,Ct,Kt,Et,pt);ht.bindFramebuffer(R.READ_FRAMEBUFFER,null),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else $i?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(Tt,gt,At,ne,Ne,Et,pt,Mt,ye,tn,Me.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Tt,gt,At,ne,Ne,Et,pt,Mt,ye,Me.data):R.texSubImage3D(Tt,gt,At,ne,Ne,Et,pt,Mt,ye,tn,Me):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,gt,At,ne,Et,pt,ye,tn,Me.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,gt,At,ne,Me.width,Me.height,ye,Me.data):R.texSubImage2D(R.TEXTURE_2D,gt,At,ne,Et,pt,ye,tn,Me);ht.pixelStorei(R.UNPACK_ROW_LENGTH,on),ht.pixelStorei(R.UNPACK_IMAGE_HEIGHT,de),ht.pixelStorei(R.UNPACK_SKIP_PIXELS,Xi),ht.pixelStorei(R.UNPACK_SKIP_ROWS,en),ht.pixelStorei(R.UNPACK_SKIP_IMAGES,ya),gt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&R.generateMipmap(Tt),ht.unbindTexture()},this.initRenderTarget=function(M){Pt.get(M).__webglFramebuffer===void 0&&Vt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Vt.setTextureCube(M,0):M.isData3DTexture?Vt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Vt.setTexture2DArray(M,0):Vt.setTexture2D(M,0),ht.unbindTexture()},this.resetState=function(){U=0,F=0,D=null,ht.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Gf={type:"change"},Fh={type:"start"},Vf={type:"end"},Hl=new Ni,Hf=new Mn,oy=Math.cos(70*mh.DEG2RAD),qe=new L,pn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6,Vl=class extends ea{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zi.ROTATE,MIDDLE:zi.DOLLY,RIGHT:zi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Sn,this._lastTargetPosition=new L,this._quat=new Sn().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $s,this._sphericalDelta=new $s,this._scale=1,this._panOffset=new L,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new L,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cy.bind(this),this._onPointerDown=ly.bind(this),this._onPointerUp=hy.bind(this),this._onContextMenu=xy.bind(this),this._onMouseWheel=fy.bind(this),this._onKeyDown=py.bind(this),this._onTouchStart=my.bind(this),this._onTouchMove=gy.bind(this),this._onMouseDown=uy.bind(this),this._onMouseMove=dy.bind(this),this._interceptControlDown=vy.bind(this),this._interceptControlUp=_y.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gf),this.update(),this.state=fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pn:n>Math.PI&&(n-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=qe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<oy?this.object.lookAt(this.target):(Hf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(Hf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(Gf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;qe.copy(s).sub(this.target);let r=qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ly(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vf),this.state=fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function uy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Fh)}function dy(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fy(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(Fh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vf))}function py(i){this.enabled!==!1&&this._handleKeyDown(i)}function my(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=fe.NONE;break}this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=fe.NONE;break}this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Fh)}function gy(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function xy(i){this.enabled!==!1&&i.preventDefault()}function vy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _y(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var kh=Math.PI/180;function Wl(i,t,e=1){let n=(t+180)*kh,s=(90-i)*kh;return new L(-e*Math.cos(n)*Math.sin(s),e*Math.cos(s),e*Math.sin(n)*Math.sin(s))}function Wf(i,{hvezd:t=900}={}){let e=new zl({canvas:i,antialias:!0});e.outputColorSpace=ze;let n=new Cr,s=new ln(28,1,.1,400),r=new Vl(s,i);n.background=new Yt(725538),r.enablePan=!1,r.minPolarAngle=.12,r.maxPolarAngle=Math.PI-.12;let a=()=>r.dispatchEvent({type:"change"});i.addEventListener("webglcontextrestored",a);let o=new Qr(16777215,3),l=new ta(16777215,.55);n.add(o,o.target,l);{let p=7,m=()=>(p=p*16807%2147483647)/2147483647,v=new Float32Array(t*3),b=new Float32Array(t*3),S=new L;for(let E=0;E<t;E++){let x=m()*2-1,w=m()*2*Math.PI,z=Math.sqrt(1-x*x),I=.25+.6*m()**3;S.set(z*Math.cos(w),x,z*Math.sin(w)).multiplyScalar(180),S.toArray(v,E*3),b.fill(I,E*3,E*3+3)}let T=new Fe;T.setAttribute("position",new Ge(v,3)),T.setAttribute("color",new Ge(b,3)),n.add(new ss(T,new Bs({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let c=new Yr,h=new L,d=new L,u=new L,f=1,g=1,_={renderer:e,scena:n,kamera:s,ovladani:r,slunce:o,okoli:l,prekresli:a,svetlo:[-.75,.45],odkud:null,obrazek(p,m,v="map",b=!0){return _.textura(p,b,S=>{m[v]=S,v==="map"&&m.color.set(16777215),m.needsUpdate=!0})&&m},textura(p,m,v){return c.load(p,b=>{m&&(b.colorSpace=ze),b.wrapS=ns,b.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),v(b),a()},void 0,()=>{}),!0},latka:(p,m)=>new $r({color:p,roughness:1,metalness:0,...m}),koule(p,m,v,b=96){let S=new ke(new dn(m,b,b/2),v);return p.add(S),S},skupina(p=n){let m=new Be;return p.add(m),m},velikost(p,m){f=p,g=m,e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(p,m,!1),s.aspect=p/m,s.updateProjectionMatrix()},pohled(p,m,v,[b,S]=[.45,1.3]){r.minDistance=0,r.maxDistance=1/0,s.position.copy(p).multiplyScalar(v).add(m),r.target.copy(m),r.minDistance=v*b,r.maxDistance=v*S,r.update()},odstup(p,m){let v=Math.tan(s.fov*kh/2);return Math.max(p/v,m/(v*s.aspect))},naPlatne(p){return h.copy(p).project(s),[(h.x*.5+.5)*f,(-h.y*.5+.5)*g]},kresli(){if(_.odkud)o.position.copy(r.target).addScaledVector(_.odkud,60),o.target.position.copy(r.target);else if(o.visible){h.copy(s.position).sub(r.target);let p=h.length();d.setFromMatrixColumn(s.matrixWorld,0),u.setFromMatrixColumn(s.matrixWorld,1),o.position.copy(r.target).add(h).addScaledVector(d,p*_.svetlo[0]).addScaledVector(u,p*_.svetlo[1]),o.target.position.copy(r.target)}e.render(n,s)}};return _}function qf(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=new Yt(i),s=`#${n.clone().lerp(new Yt(16777215),.62).getHexString()}`;e.fillStyle=`#${n.getHexString()}`,e.fillRect(0,0,64,64),e.strokeStyle=s,e.lineWidth=13;for(let a of[-64,0,64])e.beginPath(),e.moveTo(a-8,72),e.lineTo(a+72,-8),e.stroke();let r=new rs(t);return r.wrapS=r.wrapT=ns,r.colorSpace=ze,r}function zh(i,t,e,n,s,r=!0){let a=new Be,o=(h,d,u)=>{let f=r?-Math.PI/2:Math.PI/2,g=new dn(h,64,64,f,Math.PI),_=g.attributes.uv;for(let m=0;m<_.count;m++)_.setX(m,(f+_.getX(m)*Math.PI)/(2*Math.PI));let p=new ke(g,u?Object.assign(d.clone(),{side:Ie}):d);return a.add(p),p};o(t,n),e&&o(e,s,!0);let l=new as;if(l.absarc(0,0,t,0,2*Math.PI),e){let h=new as;h.absarc(0,0,e,0,2*Math.PI,!0),l.holes.push(h)}let c=new ke(new Xr(l,96),Object.assign(s.clone(),{side:Ze}));return c.rotation.y=Math.PI/2,a.add(c),i.add(a),a}var ql=2,ma=Math.PI/180,Xf=new L(0,1,0),yy=250,$f=i=>i*i*(3-2*i),Bh=(i,t,e)=>$f(Math.max(0,Math.min(1,(i-t)/(e-t))));function Kf(i,t){let e=Wf(i),{latka:n,obrazek:s,koule:r,skupina:a,ovladani:o,kamera:l}=e,c=new L,h=new L,d=ql/t.polomer,u=s(t.mapa,n(t.barva));t.svahy&&s(t.svahy,u,"normalMap",!1);let f=Object.fromEntries(["glob","vrstvy","srovnani",...Object.keys(t.dalsi||{})].map(D=>[D,a()])),g={rozlozeno:0,vrstva:null},_="glob",p=null,m=a(f.glob);r(m,ql,u,128),f.glob.rotation.z=-(t.sklon||0)*ma;let v=Object.fromEntries(t.vrstvy.map(D=>{let k=D.jiste?n(D.barva):n(16777215,{map:qf(D.barva)}),G=D.r0?zh(f.vrstvy,D.r*d,D.r0*d,D.povrch?u:k,k):a(f.vrstvy);return D.jiste||k.map.repeat.set(D.r0?5:9,D.r0?5:9),D.r0||r(G,D.r*d,k,64),[D.id,G]})),b=t.vrstvy[0],S=a(f.vrstvy),T=zh(f.vrstvy,b.r*d,b.r*d-.03,b.povrch?u:n(b.barva),n(b.barva),!1);r(S,b.r*d+.002,b.povrch?u:n(b.barva),128);let E=Math.max(...t.srovnani.map(D=>D.km)),x=Object.fromEntries(t.srovnani.map(D=>{let k=a(f.srovnani),G=1.7*D.km/E,Y=r(k,G,D.mapa===t.mapa?u:s(D.mapa,n(D.barva)));return k.position.x=D.x,k.rotation.z=-(D.naklon||0)*ma,Y.rotation.y=(D.natoceni||0)*ma,[D.id,{g:k,k:Y,r:G,den:D.den,mapa:D.mapa,barva:D.barva,pruhy:null}]})),w=D=>.35*(t.rychlost||24)*(g.rychle?yy:1)/D.den,z=D=>!!g.rychle&&Math.abs(w(D))>6,I=D=>{let k=e.latka(D.barva);D.pruhy=e.koule(D.g,D.r,k),e.textura(D.mapa,!0,({image:G})=>{let Y=document.createElement("canvas"),ot=Y.getContext("2d",{willReadFrequently:!0}),wt=128,K=256;Y.width=wt,Y.height=K,ot.drawImage(G,0,0,wt,K);let at=ot.getImageData(0,0,wt,K);for(let vt=0;vt<K;vt++)for(let bt=0;bt<3;bt++){let ft=0;for(let Ut=0;Ut<wt;Ut++)ft+=at.data[(vt*wt+Ut)*4+bt];for(let Ut=0;Ut<wt;Ut++)at.data[(vt*wt+Ut)*4+bt]=ft/wt}ot.putImageData(at,0,0),k.map=new rs(Y),k.map.colorSpace=ze,k.color.set(16777215),k.needsUpdate=!0})},O={glob:{smer:Wl(...t.celo,1),mira:[2.25,2.25],pridej:1,meze:[.42,1.25]},vrstvy:{smer:new L(.62,.3,1),mira:[2.35,2.5],pridej:1.5,svetlo:[.3,.55]},srovnani:{smer:new L(0,.06,1),mira:t.miraSrovnani,pridej:1.2},...t.dalsi};for(let D of Object.values(O))D.smer.normalize();let B=()=>new L(...O[_].cil||[0,0,0]),V=t.rozlozeno||[.35,3.4],P=()=>{let{mira:[D,k],pridej:G=1.2}=O[_];return(_==="vrstvy"?e.odstup(D+V[0]*g.rozlozeno,k+V[1]*Bh(g.rozlozeno,.1,1)):e.odstup(D,k))+G},X=D=>Wl(D.sirka,D.delka,1).normalize(),U={...Object.fromEntries(Object.entries(t.mista).map(([D,k])=>[D,()=>m.localToWorld(Wl(k.sirka,k.delka,ql))])),...Object.fromEntries(t.vrstvy.map(D=>[`v-${D.id}`,()=>{let k=(D.r+D.r0)/2*d*(D.dole?-1:1);return c.set(v[D.id].position.x,D.r0?k:-D.r*d,0)}])),...Object.fromEntries(t.srovnani.map(D=>[D.id,()=>c.set(D.x,-x[D.id].r,0)]))},F={V:e,platno:i,stav:g,kamera:l,ovladani:o,pohledy:f,kotvy:U,glob:m,povrch:u,telesa:x,prekresli:e.prekresli,kresli:e.kresli,jaky:()=>_,natoceni:()=>0,R:ql,velikost(D,k){e.velikost(D,k),F.vychozi()},pohled(D){_=D;let k=O[D];for(let[G,Y]of Object.entries(f))Y.visible=G===D;D==="glob"&&(m.rotation.y=0),e.svetlo=k.svetlo||[-.75,.45],e.odkud=k.odkud||null,e.okoli.intensity=k.okoli??.55,[o.minPolarAngle,o.maxPolarAngle]=k.uhly||[.12,Math.PI-.12],F.vychozi()},vychozi(){p=null,e.pohled(O[_].smer,B(),P(),O[_].meze||[.5,1.25])},let(D){let k=t.mista[D],G=e.odstup(...O.glob.mira)+1;if(!k)return;let Y=l.position.clone(),ot=X(k).applyAxisAngle(Xf,m.rotation.y).applyQuaternion(f.glob.quaternion);if(Math.abs(ot.y)>.97){let wt=.97*Math.sign(ot.y),K=Math.sqrt(1-wt*wt)/Math.hypot(ot.x,ot.z);ot.set(ot.x*K,wt,ot.z*K)}p={a:Y.clone().normalize(),da:Y.length(),b:ot,db:Math.max(3.1,G*k.vzd),t:0},o.minDistance=2.6},letiNekam:()=>!!p,krokLetu(D,k){if(!p)return!1;p.t=k?1:Math.min(1,p.t+D/1.6);let G=$f(p.t),Y=p.a.angleTo(p.b);c.copy(p.a).cross(p.b),c.lengthSq()<1e-8&&c.set(0,1,0),c.normalize(),h.copy(p.a).applyAxisAngle(c,Y*G);let ot=Math.sin(Math.PI*G)*Math.min(1.6,Y);return l.position.copy(h).multiplyScalar(p.da+(p.db-p.da)*G+ot),l.up.set(0,1,0),p.t===1&&(p=null),o.update(),!!p},otoc(D){if(_==="glob"&&(m.rotation.y+=D*.09*(t.smer||1)),_==="srovnani")for(let k of Object.values(x))k.k.rotation.y+=D*w(k)},ukaz(D){let k=D.rozlozeno!==g.rozlozeno;if(Object.assign(g,D),_==="vrstvy"){let G=g.rozlozeno,Y=Bh(G,0,.35),ot=Bh(G,.2,1);S.visible=!G,T.visible=G>0&&Y<.98,T.position.set(Y*5.5,Y*.6,0),T.scale.setScalar(1-.25*Y);for(let at of t.vrstvy){let vt=v[at.id];vt.position.x=ot*t.posuny[at.id],vt.visible=G>0;let bt=g.vrstva===at.id?.3:0;vt.traverse(ft=>{ft.material&&ft.material!==u&&ft.material.emissive.setHex(bt?at.barva:0).multiplyScalar(bt)})}let wt=P(),K=l.position.distanceTo(o.target);o.maxDistance=wt*1.25,o.minDistance=wt*.5,Math.abs(K-wt)>.01&&k&&l.position.sub(o.target).setLength(wt).add(o.target)}if(_==="srovnani")for(let G of Object.values(x)){let Y=z(G);Y&&!G.pruhy&&I(G),G.k.visible=!Y,G.pruhy&&(G.pruhy.visible=Y)}t.ukaz?.(F,g),e.scena.updateMatrixWorld()},bod:D=>e.naPlatne(U[D]()),videt(D){return t.mista[D]?(h.copy(U[D]()),c.copy(l.position).sub(h).normalize(),h.normalize().dot(c)>.12):!0},kontrola(){let D=c.copy(l.position).applyQuaternion(f.glob.quaternion.clone().invert()).applyAxisAngle(Xf,-m.rotation.y).normalize(),k=G=>{let Y=!1;return G.traverse(ot=>{ot.material&&ot.material!==u&&ot.material.emissive?.getHex()&&(Y=!0)}),Y};return{pohled:_,viditelne:Object.keys(f).filter(G=>f[G].visible),stred:[Math.asin(D.y)/ma,Math.atan2(-D.z,D.x)/ma],leti:!!p,natoceni:m.rotation.y,planety:Object.fromEntries(Object.entries(x).map(([G,Y])=>[G,Y.k.rotation.y])),splynule:Object.keys(x).filter(G=>!x[G].k.visible),polomery:Object.fromEntries(Object.entries(x).map(([G,Y])=>[G,Y.r])),vrstvy:Object.fromEntries(t.vrstvy.map(G=>[G.id,{x:v[G.id].position.x,r:G.r*d,videt:v[G.id].visible,sviti:k(v[G.id])}])),cely:S.visible,...t.kontrola?.(F)}}};for(let D of Object.values(f))D.visible=!1;return F}var Qf=i=>Math.max(0,Math.min(1,i)),Yf=i=>{let t=Qf(i);return t*t*(3-2*t)},Zf=(i,t,e)=>i+(t-i)*e,tr=Math.PI/180,jf=2*Math.PI,Gh=new L(0,1,0),ga={ondrejov:2.6,vlt:9.6,keck:20.9,elt:48.5},Hh={ondrejov:1.3,vlt:4.4,keck:5.7,elt:20.6},Vh={vse:[21.4,37,34],ondrejov:[1.72,2.5],vlt:[5,6],keck:[6.4,7],elt:[23.6,23]},Jf=4.6;function tp(i){let t={kopule:{smer:new L(.42,.5,1),cil:[.1,.3,0],mira:[1.36,1.72],pridej:1,meze:[.45,1.5],okoli:.75},velke:{smer:new L(-.12,.1,1),cil:[34,19.6,0],mira:Vh.vse.slice(0,2),pridej:1,meze:[.03,1.3],okoli:.95},planetarium:{smer:new L(0,.09,1),cil:[0,.42,0],mira:[.68,1.2],pridej:1,meze:[.45,1.5],okoli:.9}},e=Kf(i,{polomer:1,barva:2771584,mapa:"../mesic/data/koule-zeme.webp",mista:{},celo:[0,0],vrstvy:[{id:"nic",r:1,r0:0,barva:5592405,jiste:!0}],posuny:{nic:0},rychlost:1,srovnani:[],miraSrovnani:[1,1],dalsi:t,ukaz(et,St){({kopule:()=>D(St),velke:()=>wt(St),planetarium:()=>Cn(St)})[et.jaky()]?.()},kontrola:()=>({kopule:{dalekohled:a.set(0,1,0).applyQuaternion(B.quaternion).toArray(),sterbina:b.rotation.y,uzaver:I[1].position.x,paprsek:V.visible,delka:V.scale.y},velke:Object.fromEntries(Object.entries(G).map(([et,St])=>[et,{dilku:St.userData.dilku,prumer:St.userData.prumer}])),planetarium:{polarka:a.fromArray(Pn(cr.ra,cr.de)).applyMatrix3(at.value).toArray(),hvezd:re.geometry.attributes.position.count}})}),{V:n,pohledy:s,kotvy:r}=e,a=new L,o=(et,St)=>new is({color:et,...St}),l=(et,St,Rt,Lt=0,R=0,Xt=0)=>{let Nt=new ke(St,Rt);return Nt.position.set(Lt,R,Xt),et.add(Nt),Nt},c=(et,St,Rt,Lt,R)=>{let Xt=Rt.clone().sub(St),Nt=l(et,new He(Lt,Lt,Xt.length(),14),R);return Nt.position.copy(St).addScaledVector(Xt,.5),Nt.quaternion.setFromUnitVectors(Gh,Xt.normalize()),Nt},h=(et,St)=>n.latka(et,{roughness:.35,metalness:.2,...St}),d={};function u(et,St,Rt,Lt){let R=t[et];if(d[et]===St)return;let Xt=d[et]===void 0,Nt=n.odstup(...R.mira)+R.pridej;d[et]=St,R.mira[0]=Lt[0],R.mira[1]=Lt[1],R.pridej=Lt[2]??R.pridej;let $t=e.ovladani,ht=e.kamera,_e=n.odstup(...R.mira)+R.pridej,Pt=ht.position.clone().sub($t.target),Vt=Xt?_e:Pt.length()/Nt*_e;R.cil[0]=Rt[0],R.cil[1]=Rt[1],R.cil[2]=Rt[2],$t.target.set(...Rt),$t.minDistance=0,$t.maxDistance=1/0,ht.position.copy($t.target).add(Pt.setLength(Vt)),$t.minDistance=_e*R.meze[0],$t.maxDistance=_e*R.meze[1],$t.update()}let f=(et,St,Rt,Lt,R=1,Xt=16765503)=>{let Nt=new Be,$t=o(Xt);return l(Nt,new He(.24,.18,1.35,16),$t,0,.68),l(Nt,new dn(.15,16,12),$t,0,1.57),Nt.position.set(St,Rt,Lt),Nt.scale.setScalar(R),et.add(Nt),Nt},g=s.kopule,_=n.latka(15327956),p=h(14673646,{side:Ze}),m=h(8885414),v=n.latka(2503501,{side:Ze}),b=new Be,S=new Be,T=.12;g.add(b),l(g,new He(3.1,3.1,.04,80),n.latka(3104060),0,-.68),l(g,new He(.98,.98,.66,80,1,!0),_,0,-.33),l(g,new He(.95,.95,.66,80,1,!0),n.latka(5923704,{side:Ie}),0,-.33),l(g,new ti(.99,.035,12,90).rotateX(Math.PI/2),m,0,.01),l(g,new He(.95,.95,.02,80),n.latka(8018755),0,-.3),l(g,new wn(.22,.4,.04),n.latka(8014380),.5,-.46,.86).rotation.y=.53;for(let et of[-.5,-1.1,1.25,2.2,3.6])l(g,new wn(.16,.18,.03),n.latka(16767370,{emissive:7031312}),.972*Math.sin(et),-.3,.972*Math.cos(et)).rotation.y=et;f(g,-.75,-.66,1.15,.17);let E=Math.PI/2,x=Math.asin(Ai),w=108*tr,z=(et,St,Rt,Lt,R,Xt,Nt)=>{let $t=new ke(new dn(St,48,24,E-Xt,Xt-R,Rt,Lt-Rt).rotateZ(-E),Nt);return et.add($t),$t};z(b,1,.001,E-x,0,Math.PI,p),z(b,1,E+x,Math.PI-.001,0,Math.PI,p),z(b,1,E-x,E+x,w,Math.PI,p);let I=[-1,1].map(et=>z(S,1.02,et>0?E-x-.03:E,et>0?E:E+x+.03,.02,w+.05,h(12175062,{side:Ze})));b.add(S);for(let et of[-1,1])l(b,new ti(Math.sqrt(1-Ai**2)+.006,.012,8,80,Math.PI).rotateY(E),m,et*(Ai+.004));let O=a.fromArray(Aa(0,vn)).clone(),B=new Be;c(g,new L(0,-.3,-.02),new L(0,T-.1,-.02),.09,m),c(g,new L(0,T,0).addScaledVector(O,-.24),new L(0,T,0).addScaledVector(O,.26),.04,h(3885667)),g.add(B),B.position.y=T,l(B,new He(ai,ai,.78,40,1,!0),h(16119802,{side:Ze}),0,.12),l(B,new He(ai*.55,ai*.45,.14,28),h(3885667),0,-.33);for(let et of[-.2,.1,.5])l(B,new ti(ai+.004,.01,8,40).rotateX(Math.PI/2),h(4023224),0,et);l(B,new Gs(ai-.004,32).rotateX(-E),n.latka(10473727,{emissive:1788538}),0,.46);let V=new Be;g.add(V);let P=l(V,new He(ai*.9,ai*.9,1,32,1,!0).translate(0,.5,0),o(16769658,{transparent:!0,opacity:.34,side:Ze,depthWrite:!1})),X=l(g,new dn(.045,20,14),o(16771488));l(X,new dn(.085,20,14),o(16769658,{transparent:!0,opacity:.28,depthWrite:!1}));let U=new L,F=1.95;function D(et){let St=oi(et.cas),Rt=Yf(et.otevr);U.fromArray(Aa(St.azimut,St.vyska)),B.quaternion.setFromUnitVectors(Gh,U),b.rotation.y=Math.PI-et.kopAz*tr,I.forEach((Nt,$t)=>{Nt.position.x=($t?1:-1)*Rt*(Ai+.045)});let Lt=Rt>.97&&Ta(et.cas,et.kopAz),R=.52;X.position.copy(U).multiplyScalar(F),X.position.y+=T,V.visible=Rt>.6,V.position.copy(U).multiplyScalar(Lt?R:.985),V.position.y+=Lt?T:T*.9,V.quaternion.copy(B.quaternion),V.scale.y=Lt?F-R-.05:F-1.03,P.material.color.setHex(Lt?16769658:16743004);let Xt=et.pruhl;for(let Nt of[p,...I.map($t=>$t.material)])Nt.transparent=Xt>.01,Nt.opacity=1-.78*Xt,Nt.depthWrite=Xt<.01}r["k-hvezda"]=()=>a.copy(X.position),r["k-sterbina"]=()=>b.localToWorld(a.set(Ai,Math.sin(62*tr),Math.cos(62*tr))),r["k-osa"]=()=>a.set(0,T,0).addScaledVector(O,.26),r["k-dalekohled"]=()=>a.copy(U).multiplyScalar(.42).setY(U.y*.42+T);let k=s.velke,G={},Y=et=>new He(et,et,.12,6).rotateX(E).rotateZ(Math.PI/6),ot=[12375794,11127018,13624055];l(k,new wn(72,.2,16),n.latka(1845828),33,-.1,0);for(let[et,St]of Object.entries(Pa)){let Rt=new Be;if(Rt.position.set(ga[et],Hh[et],0),Rt.rotation.x=-.1,k.add(Rt),G[et]=Rt,Rt.userData={dilku:St.dilku||1,prumer:St.d},f(k,ga[et]-St.d/2-(et==="ondrejov"?.6:1.1),0,1.6),St.dilku){let Lt=Tu(St,et==="elt"?61:1),R=new Dr(Y(St.hrana*.975),h(16777215,{roughness:.3}),Lt.length),Xt=new ce,Nt=new Yt;Lt.forEach(([$t,ht,_e],Pt)=>{R.setMatrixAt(Pt,Xt.makeTranslation($t,ht,_e*_e/(et==="elt"?140:36))),R.setColorAt(Pt,Nt.setHex(ot[Pt*7%3]))}),Rt.add(R)}else{let Lt=l(Rt,new He(St.d/2,St.d/2,.16,90).rotateX(E),h(ot[0],{roughness:.25}));l(Rt,new ti(St.d/2,.03*Math.sqrt(St.d),12,100),m,0,0,.08),l(Rt,new Gs(St.d*.07,40),o(1845828),0,0,.09),Lt.renderOrder=0}}function wt(et){let St=Yf(et.blizko),Rt=et.kdo,Lt=Vh.vse;if(!Rt||Rt==="vse")return u("velke","vse",[34,19.6,0],[Lt[0],Lt[1],1]);let[R,Xt]=Vh[Rt];u("velke",`${Rt}${et.blizko}`,[Zf(34,ga[Rt],St),Zf(19.6,Hh[Rt]-({elt:1.6,ondrejov:.22}[Rt]||0),St),0],[Lt[0]*(R/Lt[0])**St,Lt[1]*(Xt/Lt[1])**St,1])}for(let et of Object.keys(Pa))r[`z-${et}`]=()=>a.set(ga[et],et==="elt"?.05:Hh[et]+Pa[et].d/2+.1,.4);r["z-clovek"]=()=>a.set(ga.ondrejov-1.6,1.8,1.6);let K=s.planetarium,at={value:new Bt},vt={value:1};l(K,new dn(1.012,96,48,0,jf,0,E),o(1055544,{side:Ie})),l(K,new He(1.012,1.012,.16,96,1,!0),n.latka(2832984,{side:Ie}),0,-.08),l(K,new He(1.012,1.012,.02,96),n.latka(3745823),0,-.17),l(K,new ti(1.005,.008,8,120).rotateX(E),o(6258613),0,0);for(let et=0;et<3;et++){let St=9+et*4,Rt=.42+et*.17;for(let Lt=0;Lt<St;Lt++){let R=Lt/St*jf+.2,Xt=new Be;Xt.position.set(Rt*Math.sin(R),-.16,Rt*Math.cos(R)),Xt.rotation.y=R+Math.PI,l(Xt,new wn(.075,.03,.07),n.latka(11022918),0,.03),l(Xt,new wn(.075,.09,.018),n.latka(12663634),0,.075,-.036).rotation.x=-.35,K.add(Xt)}}l(K,new He(.035,.06,.16,24),m,0,-.09);let bt=new Be;K.add(bt),l(bt,new dn(.062,32,24),h(3819104),0,.04,0);for(let et=0;et<40;et++){let St=1-2*(et+.5)/40,Rt=Math.sqrt(1-St*St),Lt=et*2.39996;l(bt,new dn(.0065,8,6),o(16771488),.061*Rt*Math.cos(Lt),.04+.061*St,.061*Rt*Math.sin(Lt))}let ft="uniform mat3 obzor; uniform float bod; attribute float vel; varying float sviti; varying float jas; void main() { vec3 q = obzor * position; vec4 w = modelMatrix * vec4(q, 1.0); sviti = min(q.y - 0.004, dot(cameraPosition - w.xyz, -normalize(q))); jas = vel; gl_Position = projectionMatrix * viewMatrix * w; gl_PointSize = bod * (2.6 + 8.4 * vel); }",Ut=(et,St)=>new Dn({uniforms:{obzor:at,bod:vt},vertexShader:ft,fragmentShader:`varying float sviti; varying float jas; void main() { if (sviti < 0.0) discard; ${et} }`,transparent:!0,depthWrite:!1,...St}),Te=ms.filter(et=>et.m<=Jf),Ft=new Fe;Ft.setAttribute("position",new Ge(new Float32Array(Te.flatMap(et=>Pn(et.ra,et.de))),3)),Ft.setAttribute("vel",new Ge(new Float32Array(Te.map(et=>Qf((Jf-et.m)/5.5)**1.25)),1));let re=new ss(Ft,Ut("float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard; gl_FragColor = vec4(1.0, 0.96, 0.86, (1.0 - r * r * r) * (0.72 + 0.28 * jas));",{blending:ia}));re.frustumCulled=!1,K.add(re);let pe=["UMa","UMi","Cas","Ori","Cyg","Lyr","Leo","Boo","Gem","Tau","Aql","Peg","And","Aur","Per","Cep"].flatMap(et=>Ea[et].flatMap(St=>St.slice(1).flatMap((Rt,Lt)=>[Pn(...St[Lt]),Pn(...Rt)]))),jt=new Fe;jt.setAttribute("position",new Ge(new Float32Array(pe.flat()),3)),jt.setAttribute("vel",new Ge(new Float32Array(pe.length),1));let De=new Nr(jt,Ut("gl_FragColor = vec4(0.56, 0.75, 1.0, 0.42);"));De.frustumCulled=!1,K.add(De);let we=Array.from({length:7},()=>l(K,new He(.004,.002,1,8,1,!0).translate(0,.5,0),o(16771488,{transparent:!0,opacity:.28,depthWrite:!1}))),Qe=ms.slice(0,60),ve=l(K,new ti(.035,.0045,8,40),o(16765503));function Cn(et){let St=ji(et.sirka,et.obloha);at.value.set(...St),vt.value=Math.max(.8,(i.clientHeight||500)/520)*Math.min(window.devicePixelRatio||1,2);let Rt=Ti(St,Pn(cr.ra,cr.de));ve.position.set(...Rt),ve.lookAt(0,0,0),ve.visible=Rt[1]>-.02;let Lt=0;for(let R of Qe){if(Lt===we.length)break;let Xt=Ti(St,Pn(R.ra,R.de));if(Xt[1]<.12||Xt[2]>.15)continue;let Nt=we[Lt++];Nt.visible=!0,Nt.position.set(0,.04,0),a.set(Xt[0],Xt[1]-.04,Xt[2]),Nt.scale.y=a.length(),Nt.quaternion.setFromUnitVectors(Gh,a.normalize())}for(;Lt<we.length;Lt++)we[Lt].visible=!1;bt.rotation.set(0,0,0),bt.rotateX((et.sirka-90)*tr),bt.rotateY(et.obloha*tr)}return r["p-polarka"]=()=>a.copy(ve.position),r["p-sever"]=()=>a.set(0,0,-1),r["p-stroj"]=()=>a.set(0,.04,.06),r["p-divaci"]=()=>a.set(.62,-.1,.42),e}var My=1.44,Sy=7.7,by=79,bb=2*by*My/Sy;var wb=2*1.2*Math.cbrt(197);var wy=1e-10,Ey=1e-15,Eb=Math.round(wy/Ey);var It=i=>(+i).toFixed(1),se=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),Wh="#15233b";var hn=(i,t,e,n,s="")=>`<svg class="schema ${s}" viewBox="0 0 ${i} ${t}" role="img" aria-label="${e}" style="overflow:hidden">${n}</svg>`,Gt=(i,t=Wh,e=6,n="")=>`<path d="${i}" fill="none" stroke="${t}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${n}/>`,le=(i,t,e="none",n=4)=>`<path d="${i}" fill="${t}" stroke="${e}" stroke-width="${n}" stroke-linejoin="round"/>`,Ht=(i,t,e,n,s="none",r=3)=>`<circle cx="${It(i)}" cy="${It(t)}" r="${It(e)}" fill="${n}" stroke="${s}" stroke-width="${r}"/>`,zt=(i,t,e,n=Wh,s="middle",r="")=>`<text x="${It(i)}" y="${It(t)}" text-anchor="${s}" fill="${n}" ${r}>${e}</text>`;var Ay=(i,t,e,n,s=1)=>`<path d="M0 0L${-18*s} ${-10*s}V${10*s}Z" fill="${n}" transform="translate(${It(i)} ${It(t)}) rotate(${It(e)})"/>`,ep=(i,t,e,n,s=Wh,r=5,a=1)=>{let o=Math.atan2(n-t,e-i);return`${Gt(`M${It(i)} ${It(t)}L${It(e-15*a*Math.cos(o))} ${It(n-15*a*Math.sin(o))}`,s,r)}${Ay(e,n,o*180/Math.PI,s,a)}`};var Pb=Array.from({length:7},(i,t)=>{let e=(t*24-72)*Math.PI/180,n=.17;return[-n,n].map(s=>[[88*Math.sin(e),-30],[100*Math.sin(Math.max(-1.5,Math.min(1.5,e+s))),-4]])}).flat();var np=[[14.809,50.859],[14.982,50.859],[14.996,50.958],[14.96,50.992],[15.003,51.021],[15.108,50.98],[15.144,51.011],[15.27,50.953],[15.255,50.899],[15.342,50.832],[15.356,50.776],[15.442,50.8],[15.673,50.734],[15.792,50.742],[15.849,50.675],[15.972,50.678],[16,50.636],[15.982,50.604],[16.087,50.646],[16.177,50.624],[16.231,50.661],[16.332,50.644],[16.425,50.568],[16.353,50.492],[16.213,50.452],[16.198,50.406],[16.263,50.364],[16.342,50.369],[16.371,50.318],[16.44,50.298],[16.537,50.207],[16.566,50.143],[16.659,50.092],[16.818,50.187],[16.962,50.232],[17.016,50.219],[16.864,50.408],[16.893,50.433],[17.188,50.379],[17.21,50.337],[17.336,50.313],[17.354,50.253],[17.386,50.273],[17.43,50.239],[17.469,50.266],[17.631,50.263],[17.707,50.312],[17.736,50.29],[17.739,50.202],[17.581,50.153],[17.631,50.106],[17.732,50.096],[17.764,50.025],[17.84,49.974],[18.031,50.003],[18.002,50.047],[18.294,49.908],[18.369,49.932],[18.481,49.896],[18.546,49.913],[18.592,49.852],[18.567,49.805],[18.618,49.714],[18.794,49.662],[18.834,49.51],[18.733,49.481],[18.556,49.489],[18.524,49.445],[18.387,49.39],[18.384,49.342],[18.189,49.277],[18.117,49.202],[18.074,49.047],[17.916,49.01],[17.862,48.922],[17.534,48.812],[17.455,48.843],[17.376,48.819],[17.167,48.86],[17.026,48.746],[16.944,48.605],[16.872,48.719],[16.674,48.735],[16.623,48.784],[16.454,48.802],[16.357,48.728],[16.087,48.743],[15.885,48.843],[15.817,48.873],[15.68,48.858],[15.273,48.986],[15.244,48.952],[15.144,48.937],[15.136,48.993],[14.982,49.008],[14.953,48.78],[14.802,48.777],[14.704,48.674],[14.676,48.576],[14.46,48.643],[14.406,48.586],[14.316,48.557],[14.042,48.601],[14.006,48.64],[14.035,48.662],[13.992,48.701],[13.815,48.767],[13.725,48.868],[13.621,48.909],[13.61,48.946],[13.426,48.959],[13.3,49.094],[13.178,49.118],[13.002,49.295],[12.886,49.339],[12.778,49.332],[12.645,49.43],[12.624,49.51],[12.501,49.619],[12.498,49.67],[12.382,49.743],[12.454,49.78],[12.519,49.912],[12.462,49.932],[12.451,49.981],[12.246,50.045],[12.188,50.102],[12.184,50.172],[12.08,50.242],[12.112,50.276],[12.076,50.315],[12.148,50.312],[12.177,50.27],[12.242,50.253],[12.228,50.237],[12.3,50.161],[12.336,50.259],[12.512,50.389],[12.692,50.394],[12.818,50.443],[12.951,50.405],[12.998,50.433],[13.009,50.492],[13.16,50.497],[13.232,50.582],[13.286,50.568],[13.369,50.629],[13.448,50.597],[13.556,50.707],[13.833,50.724],[13.884,50.742],[13.891,50.781],[14.233,50.879],[14.348,50.881],[14.38,50.921],[14.24,50.982],[14.287,51.036],[14.398,51.012],[14.481,51.038],[14.575,50.975],[14.55,50.913],[14.629,50.921],[14.614,50.845],[14.758,50.81],[14.809,50.859]];var lp="#0b1222",he='font-weight="700"',xa="\xA0",be="#ffd23f",si="#c9d6e8",un="#8fc0ff",yi="#ffb066",Xn="#ff8a70";var mn="#7be0a4",cp="#dfe6ee",Ty="#3d63b8",Un=Math.PI/180,ue=(i,t="")=>`style="font-size:${i}px" ${t}`,Le=i=>ue(i,`class="obrys-tma" ${he}`),Kn=i=>{let t=Math.sin(i*12.9898+4.1)*43758.5453;return t-Math.floor(t)},hp=(i,t,e)=>Math.max(t,Math.min(e,i));var Tn=(i,t,e=40,n=[],s=0)=>se(e,r=>{let a=Kn(r+s)*i,o=Kn(r*3+71+s)*t;return n.some(([l,c,h,d])=>a>l&&a<h&&o>c&&o<d)?"":Ht(a,o,1.4+r%3*.7,si)}),gn=(i,t,e,n,s=14)=>`<defs><clipPath id="${i}"><rect width="${t}" height="${e}" rx="${s}"/></clipPath></defs><g clip-path="url(#${i})">${n}</g>`,xn=(i,t,e=lp)=>`<rect width="${i}" height="${t}" fill="${e}"/>`,qt=(i,t,e,n,s,r=0,a="")=>`<rect x="${It(i)}" y="${It(t)}" width="${It(e)}" height="${It(n)}" rx="${r}" fill="${s}" ${a}/>`,Vi=i=>`M${i.map(([t,e])=>`${It(t)} ${It(e)}`).join("L")}`,nr='stroke-dasharray="14 12"',$n=(i,t,e,n=lp)=>hn(420,280,i,gn(`h-${e}`,420,280,`${xn(420,280,n)}${t}`,12)),Xl=(i,t,e,n=be)=>`<g transform="translate(${It(i)} ${It(t)}) scale(${It(e*100)/100})">${Ht(0,-88,15,n)}${le("M-19 -68Q0 -76 19 -68L15 -30H12L10 0H2L0 -28L-2 0H-10L-12 -30H-15Z",n)}</g>`,Kl=(i,t,e,n=50)=>{let s=Math.cos(n*Un),r=Math.sin(n*Un),a=(o,l)=>`${It(o*Math.cos((180+l)*Un))} ${It(-70+o*Math.sin((180+l)*Un))}`;return`<g transform="translate(${i} ${t}) scale(${e})">${le("M-100 -70A100 100 0 0 1 100 -70Z",cp)}${le(`M0 -70L${a(103,n-9)}A103 103 0 0 1 ${a(103,n+9)}Z`,"#1b2b49")}${Gt(`M${It(-16*s)} ${It(-70-16*r)}L${It(-112*s)} ${It(-70-112*r)}`,Ty,17)}${Gt(`M${It(-104*s)} ${It(-70-104*r)}L${It(-113*s)} ${It(-70-113*r)}`,"#bfe0ff",21,'style="stroke-linecap:butt"')}${qt(-98,-70,196,70,"#e9e2d4")}${qt(-104,-76,208,12,"#8794a6",5)}${qt(-16,-44,32,44,"#7a4a2c",3)}${qt(44,-46,26,22,"#ffd98a",3)}${qt(-70,-46,26,22,"#ffd98a",3)}</g>`},up=(i,t,e,n=26,s=5)=>`<g transform="translate(${i} ${t}) scale(${e})">${le("M-150 0V-20A150 150 0 0 1 150 -20V0Z","#14213f","#8fa3c4",7)}${se(n,r=>{let a=(12+156*Kn(r+s))*Un,o=138-46*Kn(r*5+s)**2;return Ht(-o*Math.cos(a),-20-o*Math.sin(a),2+r%3,"#fff3cf")})}${se(5,r=>Gt(`M0 -30L${It(-134*Math.cos((30+r*30)*Un))} ${It(-20-134*Math.sin((30+r*30)*Un))}`,"#ffe27a",2.4,'opacity=".55"'))}${qt(-8,-22,16,22,"#8794a6")}${Ht(0,-34,15,"#5c6b8a")}${se(6,r=>{let a=r<3?-118+r*32:54+(r-3)*32;return`${qt(a,-14,20,12,"#c13b52",3)}${Ht(a+10,-25,7,"#f0c9a0")}`})}</g>`,$l=(i,t,e,n="#aab6c8")=>`<g transform="translate(${i} ${t}) scale(${e})">${le("M-90 24a32 32 0 0 1 8 -63a52 52 0 0 1 96 -14a44 44 0 0 1 60 38a24 24 0 0 1 -6 39Z",n)}</g>`,dp=i=>hn(1320,510,i?"Vlevo hv\u011Bzd\xE1rna v noci s dalekohledem, vpravo planet\xE1rium ve dne za de\u0161t\u011B":"Vlevo hv\u011Bzd\xE1rna pod no\u010Dn\xED oblohou, vpravo budova s kopul\xED, na kterou pr\u0161\xED",gn("h-ota",1320,510,`${xn(1320,510)}${Tn(640,380,44,[[150,60,520,420]])}${qt(664,0,660,510,"#8fa4be")}${se(3,t=>$l(780+t*210,66+t%2*18,1.05,t%2?"#6f8098":"#7d8ea6"))}${se(44,t=>{let e=680+640*Kn(t+9),n=120+290*Kn(t*7+2);return Math.hypot(e-1e3,n-430)<250?"":Gt(`M${It(e)} ${It(n)}l-7 24`,"#d6e4f5",3)})}${le("M0 510V430Q330 380 664 430V510Z","#24402f")}${qt(664,430,660,80,"#5d7a56")}${qt(658,0,8,510,"#fff")}${Gt("M250 171L82 -30M282 151L132 -30",be,4,nr)}${Kl(400,432,1.45,50)}${up(1e3,446,1.45)}`+(i?`${zt(330,484,"Hv\u011Bzd\xE1rna: skute\u010Dn\xE1 obloha","#fff","middle",ue(38,he))}${zt(994,488,"Planet\xE1rium: prom\xEDtan\xE1 obloha","#fff","middle",ue(38,he))}`:""))),fp={y:500,cocka:{x:190,f:640,fo:96,r:168},zrc:{x:960,f:660,d:445,fo:62,r:168,male:68}},ip=(i,t,e)=>`<g transform="translate(${It(i)} ${It(t)}) rotate(${e})">${le("M-34 0Q0 -34 38 0Q0 34 -34 0Z","#fff","#15233b",5)}${Ht(-6,0,15,"#4a78c8")}${Ht(-6,0,7,"#15233b")}</g>`;function Cy(i,t=!0){let{y:e,cocka:n,zrc:s}=fp;if(i==="cocka")return[-150,-80,0,80,150].map(l=>{let c=Eu(n.f,l).smernice,h=n.x+n.f+n.fo,d=l+c*(h-n.x);return t?[[20,e+l],[n.x,e+l],[h,e+d],[h+118,e+d]]:[[20,e+l],[n.x,e+l],[h+118,e+l+c*(h+118-n.x)]]});let r=s.x-s.d,a=s.x-s.f,o=a-r;return[-150,-92,92,150].map(l=>{let c=s.x-ic(s.f,l),h=(l-c+r)/(a-c+l),d=[c+h*(a-c),l-h*l],u=(o-s.fo-d[1])/(o-d[1]),f=[d[0]+u*(r-d[0]),o-s.fo];return t?[[20,l],[c,l],d,f,[f[0],f[1]-46]].map(([g,_])=>[g,e+_]):[[20,e+l],[c,e+l],[a,e]]})}function pp(i,t){let{y:e,cocka:n,zrc:s}=fp,r=Cy(i,t>=(i==="cocka"?2:4)).map(h=>Gt(Vi(h),be,4.5)).join(""),a=(h,d,u,f,g="middle")=>zt(h,d,u,f,g,ue(38,he));if(i==="cocka"){let h=n.x+n.f+n.fo;return hn(1120,905,"\u010Co\u010Dkov\xFD dalekohled v \u0159ezu: velk\xE1 \u010Do\u010Dka vp\u0159edu l\xE1me sv\u011Btlo do ohniska, mal\xE1 \u010Do\u010Dka u oka obraz zv\u011Bt\u0161\xED",gn("h-dal",1120,905,`${xn(1120,905)}${Tn(1120,200,26,[[0,60,1120,170]])}${le(`M${n.x-30} ${e-190}H${n.x+420}L${h+20} ${e-62}V${e+62}L${n.x+420} ${e+190}H${n.x-30}Z`,"#1c2b4a","#6b7fa3",6)}${r}${le(`M${n.x} ${e-178}Q${n.x+46} ${e} ${n.x} ${e+178}Q${n.x-46} ${e} ${n.x} ${e-178}Z`,"rgb(143 192 255 / .62)","#dbeaff",4)}${t>=2?`${le(`M${h} ${e-52}Q${h+24} ${e} ${h} ${e+52}Q${h-24} ${e} ${h} ${e-52}Z`,"rgb(123 224 164 / .6)","#d6ffe6",4)}${ip(h+158,e,0)}`:""}${Ht(n.x+n.f,e,9,Xn)}${a(n.x+40,e-222,"velk\xE1 \u010Do\u010Dka",un)}${a(n.x+n.f-20,e+250,"ohnisko",Xn)}${Gt(`M${n.x+n.f-10} ${e+212}L${n.x+n.f-1} ${e+22}`,Xn,3)}${t>=2?a(h-20,e-134,"mal\xE1 \u010Do\u010Dka",mn):""}${a(30,838,"sv\u011Btlo od hv\u011Bzdy \u2192",be,"start")}`))}let o=s.x-s.d,l=34,c=h=>s.x-ic(s.f,h);return hn(1120,905,"Zrcadlov\xFD dalekohled v \u0159ezu: dut\xE9 zrcadlo vzadu odr\xE1\u017E\xED sv\u011Btlo zp\xE1tky, mal\xE9 \u0161ikm\xE9 zrc\xE1tko ho po\u0161le do strany k oku",gn("h-dal",1120,905,`${xn(1120,905)}${le(`M130 ${e-190}H1010V${e+190}H130Z`,"#1c2b4a")}${Gt(`M130 ${e-190}H${o-64}M${o+64} ${e-190}H1010V${e+190}H130`,"#6b7fa3",6)}${r}${le(`${Vi(Array.from({length:21},(h,d)=>{let u=-s.r+d*s.r/10;return[c(u),e+u]}))}L${s.x+l} ${e+s.r}V${e-s.r}Z`,"#9fc6f5","#fff",4)}${t>=4?`${Gt(`M${o-s.male} ${e-s.male}L${o+s.male} ${e+s.male}`,mn,14)}${Gt(`M${o-34} ${e-(s.f-s.d)-s.fo}h68`,mn,12)}${ip(o,e-(s.f-s.d)-s.fo-84,-90)}`:""}${a(1e3,e+250,"velk\xE9 dut\xE9 zrcadlo",un,"end")}${t>=4?`${a(o-90,e+250,"\u0161ikm\xE9 zrc\xE1tko",mn)}${Gt(`M${o-60} ${e+214}L${o-6} ${e+20}`,mn,3)}`:`${Ht(s.x-s.f,e,9,Xn)}${a(s.x-s.f+20,e+250,"ohnisko",Xn)}${Gt(`M${s.x-s.f+14} ${e+212}L${s.x-s.f+1} ${e+22}`,Xn,3)}`}${a(30,838,"sv\u011Btlo od hv\u011Bzdy \u2192",be,"start")}`))}var er=i=>i<1?`${Rn(i*100)}${xa}cm`:`${Rn(i)}${xa}m`,mp=i=>{let t=Ra[i],e=300,n=e*Ca/t,s=400,r=400,a=Au(t);return hn(1120,905,`Zrcadlo o pr\u016Fm\u011Bru ${er(t)} zachyt\xED ${Rn(a)}kr\xE1t v\xEDc sv\u011Btla ne\u017E d\u011Btsk\xFD dalekohled`,gn("h-sve",1120,905,`${xn(1120,905)}${Tn(1120,905,50,[[60,60,740,740],[640,60,1120,905],[0,740,1120,905]])}${Ht(s,r,e,"#33507f","#bcd6f2",6)}${se(110,o=>{let l=e*.94*Math.sqrt((o+.5)/110),c=o*2.39996;return Ht(s+l*Math.cos(c),r+l*Math.sin(c),5,"#ffe9a0")})}${i?Ht(s,r+e-n,n,Xn,n>12?"#fff":"none",4)+(n<20?ep(s+200,r+e+6,s+n+12,r+e-n+4,Xn,7,1.6):""):""}${zt(s,772,i?`pr\u016Fm\u011Br ${er(t)}`:`d\u011Btsk\xFD dalekohled: ${er(t)}`,"#fff","middle",ue(44,he))}${i?zt(s,832,`\u010Derven\xFD: d\u011Btsk\xFD dalekohled, ${er(Ca)}`,Xn,"middle",ue(32,he)):""}${i?`${zt(920,350,`${Rn(a)}kr\xE1t`,be,"middle",ue(a>999?64:82,he))}${zt(920,412,"v\xEDc sv\u011Btla",be,"middle",ue(44,he))}`:zt(920,380,"z\xE1klad",si,"middle",ue(44,he))}`))};function gp(i){let n=i>=2?34:0,s=660;return hn(1120,905,i>=4?"Naho\u0159e prohnut\xE1 \u010Do\u010Dka dr\u017Een\xE1 za okraj, dole zrcadlo podep\u0159en\xE9 zezadu na mnoha m\xEDstech":"Velk\xE1 \u010Do\u010Dka dr\u017Een\xE1 jen za okraj",gn("h-pro",1120,905,`${xn(1120,905)}${qt(68,210,34,120,"#8794a6",6)}${qt(558,210,34,120,"#8794a6",6)}`+se(5,r=>i<3||r%4===0?Gt(`M${140+r*95} 80V${250-(i<3&&r%4?50:0)}`,be,5):"")+(i>=3?[[-1,"#ff5a4d",262],[-1,"#5b8cff",178],[1,"#ff5a4d",262],[1,"#5b8cff",178]].map(([r,a,o])=>Gt(`M${330+r*190} 258L330 ${It(258+o)}`,a,6)).join("")+Ht(330,520,9,"#ff5a4d")+Ht(330,436,9,"#5b8cff"):"")+le(`M100 250Q330 ${184+n*1.6} 560 250Q330 ${316+n*2.6} 100 250Z`,"rgb(143 192 255 / .62)","#dbeaff",5)+(i>=2?`${Gt("M100 250Q330 316 560 250",si,3,nr)}`:"")+`${zt(620,160,"\u010Do\u010Dka",un,"start",ue(46,he))}${zt(620,214,"dr\u017E\xED jen za okraj",si,"start",ue(36,he))}${i>=2?zt(620,264,"uprost\u0159ed se prohne",yi,"start",ue(36,he)):""}${i>=3?zt(620,314,"barvy se nesejdou spolu",Xn,"start",ue(36,he)):""}`+(i>=4?`${Gt("M40 552H1080","#33456b",3)}${le(`M100 ${s}Q330 ${s+62} 560 ${s}V${s+74}H100Z`,"#9fc6f5","#fff",5)}${se(9,r=>Gt(`M${122+r*52} ${s+80}v52`,"#c5cfdd",12))}${qt(90,s+132,480,26,"#8794a6",6)}${zt(620,s+14,"zrcadlo",un,"start",ue(46,he))}${zt(620,s+68,"podep\u0159en\xE9 po cel\xE9 plo\u0161e",mn,"start",ue(36,he))}${zt(620,s+118,"v\u0161echny barvy stejn\u011B",mn,"start",ue(36,he))}`:"")))}var xp=Array.from({length:100},(i,t)=>{let e=(t+.5)/100;return{p:e,h:288.15/.0065*(1-e**(1/5.255))}}),Ry=i=>xp.filter(t=>t.h>i).length,qh=i=>780-i*.0445,Py=16400;function vp(i){let t=qh(i),e=Ry(i),n=330;return hn(1120,905,`Hora vysok\xE1 ${Rn(i)} metr\u016F, nad n\xED zb\xFDv\xE1 ${e} procent vzduchu`,gn("h-hor",1120,905,`<defs><linearGradient id="h-vzd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1222"/><stop offset=".55" stop-color="#1b3763"/><stop offset="1" stop-color="#4f86c6"/></linearGradient></defs>${xn(1120,905,"url(#h-vzd)")}${Tn(1120,330,34,[[560,60,1120,330]])}${se(3,s=>$l(70+s*470,qh(1700)+s%2*12,.62,"rgb(225 233 244 / .55)"))}${xp.map((s,r)=>{let a=50+520*Kn(r*3+1),o=Math.max(20+40*Kn(r),qh(Math.min(s.h,Py)));return s.h<i&&Math.abs(a-n)<(o-t)*.9+40?"":Ht(a,o,8,s.h>i?be:"#5c6f92")}).join("")}${le(`M${n-60-(780-t)*1.15} 780L${n-52} ${It(t)}H${n+52}L${n+60+(780-t)*1.15} 780Z`,"#5a4a42")}${qt(0,778,1120,127,"#2f5d3c")}${Kl(n,It(t+2),.5,62)}${Gt(`M${n+66} ${It(t)}H690`,"#fff",3,nr)}${zt(708,t+13,`${Rn(i)}${xa}m`,"#fff","start",Le(42))}${zt(852,210,`${e}${xa}%`,be,"middle",Le(104))}${zt(852,268,"vzduchu zb\xFDv\xE1 nad tebou",be,"middle",Le(36))}${zt(560,856,"Jedna te\u010Dka je setina v\u0161eho vzduchu.","#fff","middle",ue(34,he))}`))}function _p(i,t,e){let n=e>=4,s=e>=2,r=s?t:0,a=330,o=(h,d)=>s?r*26*Math.sin(i*1.6+h*1.7+d/46)*Math.exp(-(((d-430)/120)**2)):0,l=860,c=330;return hn(1120,905,n?"Pru\u017En\xE9 zrcadlo vrac\xED paprsky do jednoho m\xEDsta, hv\u011Bzda je zase bod":s?"Paprsky hv\u011Bzdy se v neklidn\xE9m vzduchu krout\xED a obraz se rozma\u017Ee":"Bez vzduchu je hv\u011Bzda ostr\xFD bod",gn("h-chv",1120,905,`${xn(1120,905)}${Tn(600,200,16,[[230,0,430,200]])}`+(s?`${qt(40,296,580,268,"#1f3a66",18,`opacity="${It(.35+.5*r)}"`)}${se(5,h=>Gt(`M60 ${330+h*50}${se(9,d=>`q15 ${It(-16*r*Math.cos(i+h+d))} 30 0t30 0`)}`,"#5f8fcb",3,'opacity=".6"'))}`:"")+`${se(5,h=>Gt(Vi(Array.from({length:31},(d,u)=>{let f=96+u*20;return[a+(h-2)*34*hp((f-60)/220,0,1)+o(h,f),f]})),be,4))}${Ht(a,76,11,"#fff3cf")}`+(e>=3?`${Gt("M520 716L452 128","#ffb23f",9)}${Ht(449,104,13,"#ffb23f","#fff",3)}${zt(474,92,"um\u011Bl\xE1 hv\u011Bzda",yi,"start",Le(34))}`:"")+`${le(n?`M${a-92} 712${se(6,h=>`q15 ${It(-15*r*Math.sin(i*1.6+h))} 30 0`)}V748H${a-92}Z`:`M${a-92} 712Q${a} 748 ${a+92} 712V748H${a-92}Z`,"#9fc6f5","#fff",4)}${n?se(6,h=>Gt(`M${a-76+h*30} 752v30`,mn,9)):se(2,h=>Gt(`M${a-60+h*120} 752v30`,"#8794a6",9))}${qt(a-104,786,208,16,"#8794a6",6)}${s?zt(54,616,"neklidn\xFD",un,"start",Le(36))+zt(54,660,"vzduch",un,"start",Le(36)):zt(54,420,"bez",un,"start",Le(36))+zt(54,464,"vzduchu",un,"start",Le(36))}${zt(a,852,n?"pru\u017En\xE9 zrcadlo":"zrcadlo",n?mn:"#9fc6f5","middle",ue(36,he))}${Ht(l,c,206,"#05080f","#8794a6",8)}${se(sc,h=>{let[d,u]=Ia(h,i,r*128,n);return Ht(l+d,c+u,15,"rgb(255 243 207 / .34)")})}${Ht(l+Ia(0,i,r*60,n)[0],c+Ia(0,i,r*60,n)[1],11,"#fff")}${zt(l,596,"takhle ji vid\xED",si,"middle",ue(36,he))}${zt(l,642,"dalekohled",si,"middle",ue(36,he))}`))}var sp=[180,34],$h=({azimut:i,vyska:t})=>{let e=(i-sp[0])*Un,n=t*Un,s=sp[1]*Un,r=Math.sin(s)*Math.sin(n)+Math.cos(s)*Math.cos(n)*Math.cos(e),a=560/(1+r);return r<-.2?null:[560+a*Math.cos(n)*Math.sin(e),430-a*(Math.cos(s)*Math.sin(n)-Math.sin(s)*Math.cos(n)*Math.cos(e))]},Iy=Cu(rc[0].mez).map(i=>({m:i.m,b:$h(i)})).filter(i=>i.b&&i.b[0]>8&&i.b[0]<1112&&i.b[1]>8&&i.b[1]<700),Ly=Ea.Ori.map(i=>Vi(i.map(([t,e])=>$h(lr(Ti(ji(vn,La),Pn(t,e))))))).join(""),rp=$h(lr(Ti(ji(vn,La),Pn(85,-1))));var Dy=(i,t,e,n)=>se(i,s=>{let r=1120/i,a=t[0]+(t[1]-t[0])*Kn(s*3+i),o=s*r;return qt(o,800-a,r+1,a+110,s%2?e:"#141d31")+se(Math.floor(a/34)*2,l=>Kn(s*17+l)<n?qt(o+r*(l%2?.56:.2),814-a+Math.floor(l/2)*34,r*.2,16,"#ffd98a"):"")});function yp(i,t){let e=rc[i],n=[0,.5,.92][i],s=Iy.filter(r=>r.m<=e.mez);return hn(1120,905,`Zimn\xED obloha ${["v Jizersk\xFDch hor\xE1ch","z m\u011Bsta","z velkom\u011Bsta"][i]}: v dobr\xFDch podm\xEDnk\xE1ch je vid\u011Bt asi ${Rn(e.asi)} hv\u011Bzd`,gn("h-tma",1120,905,`<defs><linearGradient id="h-zar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d5a4c" stop-opacity="${It(n*.75)}"/><stop offset="1" stop-color="#ffb667" stop-opacity="${It(n)}"/></linearGradient></defs>${xn(1120,905,"#060a14")}${qt(0,0,1120,905,"url(#h-zar)")}${s.map(r=>Ht(r.b[0],r.b[1],hp(6.6-r.m*1.02,1.1,9),"#fff6de")).join("")}${Gt(Ly,un,2.5,'opacity=".55"')}${zt(rp[0]+118,rp[1]-6,"Orion",un,"start",Le(34))}`+(i?Dy(i===1?15:13,i===1?[40,90]:[90,210],"#1b2740",i===1?.35:.6):se(34,r=>le(`M${r*34-16} 905L${r*34+14} ${It(728+60*Kn(r))}L${r*34+44} 905Z`,"#0d1a17")))+(t>=4?`<g transform="translate(250 560) scale(1.5)">${le("M0 0C-14 -30 -44 -44 -86 -34C-70 -26 -66 -12 -70 4C-54 -6 -42 -4 -34 8C-24 -2 -12 0 0 16C12 0 24 -2 34 8C42 -4 54 -6 70 4C66 -12 70 -26 86 -34C44 -44 14 -30 0 0Z","#2b1f1a","#ffd98a",2)}${Ht(0,-8,11,"#2b1f1a")}</g>`:"")+`${zt(560,880,["Jizersk\xE9 hory","m\u011Bsto","velkom\u011Bsto"][i],"#fff","middle",Le(44))}${zt(1090,80,`asi ${Rn(e.asi)}${xa}hv\u011Bzd`,be,"end",Le(56))}`))}var Ny={ondrejov:["Ond\u0159ejov",14.78,49.91],klet:["Kle\u0165",14.284,48.863],petrin:["Pet\u0159\xEDn, Praha",14.398,50.081],brno:["Brno",16.584,49.204],upice:["\xDApice",16.012,50.507],valmez:["Vala\u0161sk\xE9 Mezi\u0159\xED\u010D\xED",17.974,49.464]},Uy={praha:["Praha",14.427,50.106],brno:["Brno",16.584,49.204],liberec:["Liberec",15.05,50.76],hradec:["Hradec Kr\xE1lov\xE9",15.839,50.177],ostrava:["Ostrava",18.141,49.846],plzen:["Plze\u0148",13.36,49.72],budejovice:["\u010Cesk\xE9 Bud\u011Bjovice",14.468,48.973]},Xh=(i,t)=>[60+(i-12.09)/6.77*1e3,700-(t-48.55)/6.77*1e3/Math.cos(49.8*Un)];function Mp(i){let t=([r,a,o],l,c,h,d="start",u=32,f=11)=>{let[g,_]=Xh(a,o);return`${Ht(g,_,f,l,"#fff",3)}${zt(g+c,_+h,r,l,d,Le(u))}`},e=Ny,n=Uy,s=r=>i===r?[be,17]:[un,11];return hn(1120,905,"Mapa \u010Ceska: hv\u011Bzd\xE1rny a planet\xE1ria",gn("h-map",1120,905,`${xn(1120,905)}${le(`${Vi(np.map(([r,a])=>Xh(r,a)))}Z`,"#22355c","#8fa3c4",4)}${(()=>{let[r,a]=Xh(15.35,50.84);return`<ellipse cx="${It(r)}" cy="${It(a)}" rx="${i==="jizerka"?30:20}" ry="${i==="jizerka"?21:14}" fill="#05070c" stroke="${i==="jizerka"?be:si}" stroke-width="4"/>${zt(r+40,a-14,"Jizersk\xE9 hory",i==="jizerka"?be:si,"start",Le(32))}`})()}${t(n.liberec,yi,-20,4,"end")}${t(n.hradec,yi,20,30)}${t(n.ostrava,yi,-20,12,"end")}${t(n.plzen,yi,20,12)}${t(n.budejovice,yi,18,36)}${t(e.upice,un,20,4)}${t(e.valmez,un,-20,0,"end")}${t(e.brno,i==="brno"?be:mn,24,34,"start",i==="brno"?40:32,i==="brno"?17:11)}${t(e.petrin,i==="praha"?be:mn,-24,-8,"end",i==="praha"?40:32,i==="praha"?17:11).replace("Pet\u0159\xEDn, Praha","Praha")}${t(e.ondrejov,s("ondrejov")[0],26,20,"start",i==="ondrejov"?40:32,s("ondrejov")[1])}${t(e.klet,s("klet")[0],i==="klet"?-34:-24,12,"end",i==="klet"?40:32,s("klet")[1])}${Ht(70,822,11,un,"#fff",3)}${zt(94,834,"hv\u011Bzd\xE1rna",un,"start",ue(32,he))}${Ht(330,822,11,yi,"#fff",3)}${zt(354,834,"planet\xE1rium",yi,"start",ue(32,he))}${Ht(620,822,11,mn,"#fff",3)}${zt(644,834,"oboj\xED",mn,"start",ue(32,he))}`))}var Sp={zeiss:$n("P\u0159\xEDstroj s koul\xED plnou otvor\u016F sv\xEDt\xED na b\xEDlou kopuli",`${le("M30 280V230A180 180 0 0 1 390 230V280Z","#1a2849","#8fa3c4",5)}${se(9,i=>{let t=(18+i*18)*Un;return Gt(`M210 176L${It(210-168*Math.cos(t))} ${It(226-168*Math.sin(t))}`,"#ffe27a",3,'opacity=".7"')+Ht(210-168*Math.cos(t),226-168*Math.sin(t),5,"#fff3cf")})}${Gt("M176 280L204 206M244 280L216 206","#8794a6",10)}${Ht(210,176,40,"#46557a","#aeb8c2",5)}${se(9,i=>Ht(210+24*Math.cos(i*.7),176+24*Math.sin(i*.7),4.5,"#ffe9a0"))}${Ht(210,176,4.5,"#ffe9a0")}`,"zei"),praha:$n("Budova pra\u017Esk\xE9ho planet\xE1ria s velkou kopul\xED mezi stromy",`${qt(0,0,420,280,"#bcd9f2")}${qt(0,226,420,54,"#5f9a5a")}${le("M96 190A114 114 0 0 1 324 190Z","#d9e0e8","#5d6873",5)}${qt(66,188,288,46,"#f2ede2",4,'stroke="#5d6873" stroke-width="5"')}${se(7,i=>qt(84+i*38,200,22,34,"#7fa6cc",2))}${Ht(34,184,34,"#4a8a4f")}${qt(29,206,10,30,"#7a5234")}${Ht(390,178,38,"#4a8a4f")}${qt(385,206,10,32,"#7a5234")}`,"prk"),led:$n("Kopule slo\u017Een\xE1 ze sv\xEDt\xEDc\xEDch bod\u016F, pod n\xED sed\xED lid\xE9",`${se(9,i=>se(12+i*5,(t,e=12+i*5)=>{let n=(t+.5)/e*Math.PI,s=70+i*17,r=210-s*Math.cos(n),a=244-s*Math.sin(n),o=Math.hypot(r-268,a-118);return Ht(r,a,4.6,o<26?"#ffe9a0":o<46?"#ffb066":(i*7+t*3)%11===0?"#fff":"#27549b")}))}${se(7,i=>`${Ht(66+i*48,244,13,"#c9a27a")}${qt(52+i*48,256,28,30,"#c13b52",6)}`)}`,"led")},Oy=[["rentgen",.03,"#c9a2ff",170],["UV z\xE1\u0159en\xED",.28,"#a58bff",370],["sv\u011Btlo",1,be,570],["r\xE1diov\xE9 vlny",1,mn,850]];function bp(i){let n=(s,r,a)=>`<g transform="translate(${s} ${r}) scale(${a})">${Gt("M-46 0L0 -74L46 0","#8794a6",11)}${le("M-112 -146Q-20 -20 104 -128Z","#dfe6ee","#8794a6",5)}${Gt("M-104 -140L4 -196L98 -126","#8794a6",5)}${Ht(4,-198,11,"#8794a6")}</g>`;return hn(1120,905,"Kter\xE9 z\xE1\u0159en\xED z vesm\xEDru projde vzduchem a\u017E k zemi: sv\u011Btlo a r\xE1diov\xE9 vlny ano, rentgen a v\u011Bt\u0161ina ultrafialov\xE9ho ne",gn("h-rad",1120,905,`<defs><linearGradient id="h-atm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f86c6" stop-opacity="0"/><stop offset="1" stop-color="#4f86c6" stop-opacity=".85"/></linearGradient></defs>${xn(1120,905)}${Tn(1120,170,24,[[0,60,1120,170]])}${qt(0,250,1120,440,"url(#h-atm)")}${qt(0,690,1120,215,"#2f5d3c")}`+Oy.map(([s,r,a,o],l)=>{let c=l===2?i>=1:l===3?i>=2:i>=3,h=250+r*370+(r<1?20:0);return c?`${Gt(`M${o} 150${se(Math.max(2,Math.round(((l===2&&i>=4?440:h)-170)/(l===3?70:34))),()=>l===3?"q22 17.5 0 35t0 35":"q13 8.5 0 17t0 17")}`,a,7)}${r<1?Gt(`M${o-22} ${It(h+4)}l44 44m0 -44l-44 44`,Xn,9):""}${zt(o,112,s,a,"middle",Le(40))}`:""}).join("")+`${zt(40,664,"vzduch","#fff","start",Le(38))}${i>=1?Kl(570,780,.78,88):""}${i>=2?n(850,790,1.02):""}${i>=3?`<g transform="translate(270 214)">${qt(-20,-24,40,48,"#dfe6ee",5)}${qt(-74,-14,46,28,"#4a78c8")}${qt(28,-14,46,28,"#4a78c8")}</g>`:""}${i>=4?`${$l(570,474,1.25,"#c7d2e2")}${$l(850,520,1.2,"rgb(180 194 214 / .75)")}`:""}${i>=1?zt(570,846,"hv\u011Bzd\xE1rna","#fff","middle",ue(36,he)):""}${i>=2?zt(850,846,"radioteleskop","#fff","middle",ue(36,he)):""}`))}var ap=.45,op=i=>Array.from({length:i},(t,e)=>{let n=e/i*2*Math.PI,s=230,r=s*(1-ap**2)/(1+ap*Math.cos(n));return[r*Math.cos(n),r*Math.sin(n)]});function wp(i){let t=op(14),e=930,n=420,s=op(90).map(([r,a])=>[e+r,n+a]);return hn(1120,905,"Vlevo Tycho Brahe m\u011B\u0159\xED polohu Marsu bez dalekohledu, vpravo Kepler z t\u011Bch m\u011B\u0159en\xED skl\xE1d\xE1 dr\xE1hu",gn("h-prh",1120,905,`${xn(1120,905)}${Tn(540,520,30,[[0,60,540,130],[120,200,420,520]])}${qt(0,760,1120,145,"#24402f")}${Gt("M548 40V760","#33456b",3)}${Gt("M208 486L432 212",be,4,nr)}${Ht(444,196,12,"#ff7a4d")}${zt(466,176,"Mars","#ff9d78","middle",Le(34))}<g transform="translate(150 758)">${Xl(0,0,2.7,"#c9a2ff")}</g><g transform="translate(232 560)">${Gt("M104 200V-118M56 200H152","#8a5a34",13)}${Gt("M-34 -58L112 -210A190 190 0 0 1 154 -80L-34 -58","#d9b98a",11)}${Gt("M-34 -58L132 -152","#d9b98a",6)}</g>${zt(274,822,"Tycho Brahe","#fff","middle",ue(40,he))}${zt(274,868,"m\u011B\u0159\xED",si,"middle",ue(34,he))}`+(i>=3?`${i>=4?Gt(`${Vi(s)}Z`,be,6):""}${t.map(([r,a])=>Ht(e+r,n+a,11,"#ff7a4d","#fff",2)).join("")}${Ht(e,n,26,"#ffd25a")}${zt(e,n+74,"Slunce","#ffd25a","middle",Le(34))}${zt(836,822,"Johannes Kepler","#fff","middle",ue(40,he))}${zt(836,868,"po\u010D\xEDt\xE1",si,"middle",ue(34,he))}${zt(e-104,112,i>=4?"elipsa":"polohy Marsu",i>=4?be:"#ff9d78","middle",Le(40))}`:"")))}var Ep={studna:$n("\u010Clov\u011Bk na dn\u011B studny vid\xED naho\u0159e jen kousek modr\xE9 oblohy",`${qt(0,0,420,280,"#5b4636")}${qt(140,0,140,280,"#241a14")}${se(8,i=>se(2,t=>se(2,e=>qt((t?282:98)+e*20-i%2*4,i*36+2,17,31,"#8d8478",3))))}${qt(144,0,132,34,"#7fb6ee")}${le("M144 34H276L236 236H184Z","rgb(127 182 238 / .22)")}${Xl(210,270,1.05)}`,"stu"),kamera:$n("Kamera velk\xE1 jako mal\xE9 auto, vedle n\xED \u010Dlov\u011Bk",`${qt(0,232,420,48,"#24304a")}${qt(108,88,178,140,"#3a4660",12)}<ellipse cx="108" cy="158" rx="30" ry="76" fill="#8794a6"/><ellipse cx="102" cy="158" rx="21" ry="60" fill="#1b4a7a"/><ellipse cx="96" cy="146" rx="8" ry="24" fill="#8fc0ff"/>${qt(140,222,26,14,"#8794a6")}${qt(230,222,26,14,"#8794a6")}${Xl(346,234,1.42)}`,"kam"),kopule:$n("Ob\u0159\xED kopule vedle dvacetipatrov\xE9ho domu",`${Tn(420,150,18)}${qt(0,238,420,42,"#5a4a42")}${le("M40 238V176A122 122 0 0 1 284 176V238Z",cp)}${le("M138 238V60A122 122 0 0 1 186 60V238Z","#1b2b49")}${qt(326,56,54,182,"#6b7fa3")}${se(24,i=>se(3,t=>qt(332+t*16,61+i*7.3,9,4,"#ffd98a")))}`,"kop"),obyvak:$n("Ob\xFDvac\xED pokoj, na strop\u011B ob\xEDhaj\xED planety kolem Slunce",`${qt(0,0,420,280,"#e9d9b8")}${le("M0 0H420L340 122H80Z","#2a4a80")}${[44,78,112].map(i=>`<ellipse cx="210" cy="58" rx="${i}" ry="${It(i*.42)}" fill="none" stroke="#8fc0ff" stroke-width="3"/>`).join("")}${Ht(210,58,12,"#ffd25a")}${Ht(254,58,5,"#c9d6e8")}${Ht(146,38,6,"#7be0a4")}${Ht(296,86,8,"#ff9d78")}${qt(80,122,260,158,"#f3e8cf")}${qt(150,212,120,10,"#8a5a34",3)}${Gt("M162 222V270M258 222V270","#8a5a34",9)}${Xl(308,276,1.15,"#3d63b8")}`,"oby")},Ap={zivot:$n("Vzd\xE1len\xE1 planeta s ovzdu\u0161\xEDm u sv\xE9 hv\u011Bzdy, u n\xED otazn\xEDk",`${Tn(420,280,26,[[60,40,400,250]])}${Ht(72,72,44,"#ffb066")}${Ht(262,152,74,"rgb(143 192 255 / .35)")}${Ht(262,152,60,"#4a86a8")}${le("M222 128Q250 104 280 122Q300 150 268 158Q234 160 222 128Z","#6fb07a")}${zt(262,182,"?","#fff","middle",Le(96))}`,"ziv"),hmota:$n("Galaxie obklopen\xE1 nezn\xE1m\xFDm temn\xFDm oblakem",`${Tn(420,280,22,[[80,30,340,250]])}<ellipse cx="210" cy="140" rx="150" ry="104" fill="#3b2f63"/><ellipse cx="210" cy="140" rx="150" ry="104" fill="none" stroke="#a58bff" stroke-width="4" ${nr}/><ellipse cx="210" cy="140" rx="86" ry="22" fill="#c9d6e8" transform="rotate(-18 210 140)"/><ellipse cx="210" cy="140" rx="24" ry="17" fill="#ffe9a0"/>${zt(300,104,"?","#fff","middle",Le(66))}`,"hmo"),druzice:$n("Sn\xEDmek oblohy p\u0159e\u0161krtan\xFD stopami dru\u017Eic",`${Tn(420,280,60)}${[[-20,60,440,150],[-20,210,440,40],[60,300,360,-20],[-20,130,440,236]].map(([i,t,e,n])=>Gt(`M${i} ${t}L${e} ${n}`,"#e8eefb",4)).join("")}`,"dru"),zablesk:$n("Na obloze se najednou objevil nezn\xE1m\xFD z\xE1blesk",`${Tn(420,280,46,[[130,60,290,220],[290,120,380,240]])}${se(8,i=>{let t=i*Math.PI/4,e=i%2?50:84;return Gt(`M${It(210+24*Math.cos(t))} ${It(140+24*Math.sin(t))}L${It(210+e*Math.cos(t))} ${It(140+e*Math.sin(t))}`,"#ffe27a",7)})}${Ht(210,140,22,"#fff")}${zt(336,220,"?","#fff","middle",ue(84,he))}`,"zab")},Tp=()=>hn(700,800,"Naho\u0159e hv\u011Bzd\xE1rna pod skute\u010Dnou oblohou, dole planet\xE1rium s prom\xEDtnutou oblohou",gn("h-zap",700,800,`${xn(700,800)}${Tn(700,260,34,[[120,60,640,400]])}${qt(0,366,700,40,"#24402f")}${Gt("M242 176L82 -20M272 154L128 -20",be,4,nr)}${Kl(380,370,1.32,50)}${zt(350,398,"hv\u011Bzd\xE1rna","#fff","middle",Le(36))}${up(350,726,1.72)}${zt(350,776,"planet\xE1rium","#fff","middle",ue(36,he))}`)),Cp=()=>{let e=[44,190],n=660,s=(a,o,l)=>`${Ht(a,o,27,"#fff","#15233b",4)}${zt(a,o+13,l,"#15233b","middle",ue(36,he))}`,r=1150;return hn(1240,338,"Dva dalekohledy v \u0159ezu. A m\xE1 vp\u0159edu velkou \u010Do\u010Dku C, B m\xE1 vzadu velk\xE9 zrcadlo D.",gn("h-lis",1240,338,`${xn(1240,338)}${le(`M${e[0]+40} 92H360L520 144V196L360 248H${e[0]+40}Z`,"#1c2b4a","#6b7fa3",5)}${[-56,0,56].map(a=>Gt(Vi([[10,170+a],[130,170+a],[530,170-a*.143],[580,170-a*.143]]),be,4)).join("")}${le("M130 98Q152 170 130 242Q108 170 130 98Z","rgb(143 192 255 / .75)","#dbeaff",4)}${le("M530 146Q542 170 530 194Q518 170 530 146Z","rgb(143 192 255 / .75)","#dbeaff",3)}${le(`M${n+40} 92H${r+26}V248H${n+40}Z`,"#1c2b4a")}${Gt(`M${n+40} 92H846M910 92H${r+26}V248H${n+40}`,"#6b7fa3",5)}${[-56,56].map(a=>{let l=[r-6-272.136-0*a,a*.33299999999999996];return Gt(Vi([[n,170+a],[r-6,170+a],[878+l[1],170+l[1]],[878-a*.1,24]]),be,4)}).join("")}${le(`M${r-10} 98Q${r+10} 170 ${r-10} 242H${r+16}V98Z`,"#9fc6f5","#fff",4)}${Gt("M848 140L908 200","#c5cfdd",10)}${s(300,298,"A")}${s(906,298,"B")}${Gt("M130 88V62","#fff",3)}${s(130,36,"C")}${Gt(`M${r+4} 88V62`,"#fff",3)}${s(r+4,36,"D")}`))};var Rp=i=>`<ul>${i.map(t=>`<li>${ar(t)}</li>`).join("")}</ul>`,Yl='<span class="mezera">\u2026\u2026\u2026</span>',Pp=_u([{o:"Popi\u0161 dalekohledy. N\xE1pov\u011Bda: \u010Do\u010Dkov\xFD dalekohled, zrcadlov\xFD dalekohled, objektiv (spojn\xE1 \u010Do\u010Dka), dut\xE9 zrcadlo.",vzdy:Cp(),nech:!0},{o:"Dopl\u0148 do v\u011Bt chyb\u011Bj\xEDc\xED slova.",vzdy:Rp([`V\xA0planet\xE1riu se hv\u011Bzdn\xE1 obloha prom\xEDt\xE1 na ${Yl}.`,`Nejv\u011Bt\u0161\xED dalekohled v\xA0\u010Cesku je na hv\u011Bzd\xE1rn\u011B v ${Yl}.`,`Prvn\xED pou\u017Eiteln\xFD zrcadlov\xFD dalekohled sestrojil ${Yl}.`,`V\xA0Praze pracovali astronomov\xE9 Tycho Brahe a ${Yl}.`])},{o:"Rozhodni, zda je tvrzen\xED pravdiv\xE9 (ANO), nebo nepravdiv\xE9 (NE).",vzdy:Rp(["V\xA0planet\xE1riu se d\xEDv\xE1me dalekohledem na skute\u010Dnou oblohu.","Velk\xE9 hv\u011Bzd\xE1rny se stav\u011Bj\xED daleko od sv\u011Btel m\u011Bst.","Nejv\u011Bt\u0161\xED dalekohledy sv\u011Bta jsou \u010Do\u010Dkov\xE9.","Galileo pozoroval oblohu \u010Do\u010Dkov\xFDm dalekohledem."])},{o:"Trocha matematiky: Zornice oka m\xE1 v\xA0noci pr\u016Fm\u011Br asi 7\xA0mm, zrcadlo v\xA0Ond\u0159ejov\u011B 2\xA0m. Kolikr\xE1t v\u011Bt\u0161\xED je pr\u016Fm\u011Br zrcadla? Kolikr\xE1t v\xEDc sv\u011Btla zachyt\xED? (Plocha roste s\xA0druhou mocninou pr\u016Fm\u011Bru.)"},{o:"Pro\u010D se velk\xE9 hv\u011Bzd\xE1rny stav\u011Bj\xED vysoko na hor\xE1ch, daleko od m\u011Bst?"}]);var rt={cas:-4,kopAz:200,otevr:0,pruhl:0,sleduj:!1,skrz:!1,druh:"cocka",prumer:0,kdo:"vse",blizko:0,vyska:500,cil:500,t:0,neklid:60,kde:2,mesto:"ondrejov",sirka:vn,obloha:80},va={cas:wi(rt,"cas",.55),kopAz:wi(rt,"kopAz",45),otevr:wi(rt,"otevr",.6),pruhl:wi(rt,"pruhl",1.6),blizko:wi(rt,"blizko",.7),vyska:wi(rt,"vyska",1400),sirka:wi(rt,"sirka",22)},Fy={kopule:"Kopule, dalekohled i\xA0\u010Dlov\u011Bk jsou zjednodu\u0161en\xE9, hv\u011Bzda je ve skute\u010Dnosti nesm\xEDrn\u011B daleko.",velke:"Zrcadla i\xA0lid\xE9 jsou ve stejn\xE9m m\u011B\u0159\xEDtku. Stojany v\xA0modelu chyb\xED.",planetarium:"Polohy hv\u011Bzd jsou skute\u010Dn\xE9. Bli\u017E\u0161\xED polovina kopule je vynechan\xE1 a\xA0sv\xEDt\xED jen p\xE1r paprsk\u016F."},Wi=(...i)=>i.forEach(t=>va[t].stuj()),ps=(i,...t)=>t.map(e=>va[e].snimek(i)).some(Boolean),On=(i,t)=>va[i].na(t),Kh=()=>oi(rt.cas).azimut,Ip=()=>{let i=oi(rt.cas);Zi("hve-c",Math.round(rt.cas*4)),Re("hve-cv",bu(rt.cas)),oe("hve-sleduj").textContent=rt.sleduj?"Zastavit kopuli":"Pustit kopuli",ky("hve-skrz",rt.skrz),oe("misto-hvezdarna").dataset.vidi=rt.otevr>.97&&Ta(rt.cas,rt.kopAz)?"ano":"ne",oe("misto-hvezdarna").dataset.strana=wu(i.azimut)},ky=(i,t)=>oe(i).setAttribute("aria-pressed",t),zy=()=>{let i=Ae.odkryto(),t=rt.druh==="cocka"?Math.max(1,Math.min(2,i)):Math.max(3,i);Yi("dal-druh",rt.druh),Re("obr-dalekohledy",pp(rt.druh,t))},By=()=>{Zi("sve-d",rt.prumer),Re("sve-dv",er(Ra[rt.prumer])),Re("obr-svetlo",mp(rt.prumer))},Lp=()=>Yi("vel-kdo",rt.oko),Dp=()=>{let i=Math.round(rt.vyska/5)*5;Zi("hor-v",Math.round(i/100)*100),Re("hor-vv",`${Rn(i)}${or}m`),Re("obr-hory",vp(i))},Np=()=>{let i=Ae.odkryto();Zi("chv-s",rt.neklid),Re("chv-sv",rt.neklid<15?"klid":rt.neklid<50?"m\xEDrn\xFD":rt.neklid<80?"siln\xFD":"bou\u0159liv\xFD"),oe("chv-posuv").style.visibility=i>=2?"visible":"hidden",Re("obr-chveni",_p(rt.t,rt.neklid/100,i))},Gy=()=>{Yi("tma-kde",String(rt.kde)),Re("obr-tma",yp(rt.kde,Ae.odkryto()))},Hy=()=>{Yi("ces-kde",rt.mesto),Re("obr-cesko",Mp(rt.mesto))},Vy=i=>i<1?"na rovn\xEDku":i>89?"na severn\xEDm p\xF3lu":`${Rn(Math.round(i))}${or}stup\u0148\u016F${Math.abs(i-vn)<1?", \u010Cesko":""}`,Up=()=>{Zi("pla-s",Math.round(rt.sirka)),Re("pla-sv",Vy(rt.sirka))},Op=i=>(rt.oko=i,i==="vse"?On("blizko",0):(rt.kdo!==i&&(rt.kdo=i,va.blizko.stuj(),rt.blizko=0),On("blizko",1))),Ae=Su({nazev:"model",vytvorModel:tp,stav:rt,VRSTVY:[],MISTA:[],GLOB:{},VRS:{},LEGENDA:Fy,OTAZKY:Pp,OBRAZKY:{...Object.fromEntries([["z",Ep],["n",Ap],["p",Sp]].flatMap(([i,t])=>Object.entries(t).map(([e,n])=>[`${i}-${e}`,n]))),"obr-zapis":Tp()},obrazovky:{glob:{},vrstvy:{},srovnani:{},otazka:{prekresli(){let i=Ae.odkryto();oe("otazka").classList.toggle("znam",i>0),Re("obr-otazka",dp(i>0))}},hvezdarna:{model:!0,pohled:()=>"kopule",krok(i){Wi("cas","kopAz","otevr"),rt.sleduj=i>=4,i<3&&(rt.cas=-4),i<1&&(rt.otevr=0),i<2&&(rt.kopAz=200),On("otevr",i>=1?1:0),i>=2&&On("kopAz",oi(-4).azimut),i===3&&(rt.kopAz=oi(-4).azimut,rt.cas=-4,On("cas",-2)),i>=4&&(rt.cas=-2,On("kopAz",oi(-2).azimut),On("cas",1))},prekresli(){On("pruhl",rt.skrz?1:0),Ip()},viditelny:i=>({"k-sterbina":Ae.odkryto()===1&&rt.otevr>.95,"k-osa":rt.skrz&&rt.pruhl>.9})[i.dataset.kotva]??!0,snimek(i){let t=ps(i,"otevr","pruhl"),e;return rt.sleduj?(e=ps(i,"kopAz"),e||(e=ps(i,"cas"),rt.kopAz=Kh(),va.kopAz.stuj())):e=ps(i,"kopAz","cas"),Ip(),t||e}},dalekohledy:{krok(i){rt.druh=i>=3?"zrcadlo":"cocka"},prekresli:()=>zy()},svetlo:{krok(i){rt.prumer=[0,0,1,5,7][i]},prekresli:()=>By()},proc:{prekresli:()=>Re("obr-proc",gp(Ae.odkryto()))},velke:{model:!0,krok(i){Op(["vse","ondrejov","vlt","keck","elt"][i])},prekresli:()=>Lp(),viditelny:i=>rt.blizko<.05||i.dataset.kotva===`z-${rt.kdo}`&&rt.blizko>.95,snimek(i){let t=ps(i,"blizko");return Lp(),t}},hory:{krok(i){i<2?(Wi("vyska"),rt.vyska=500):On("vyska",[0,0,1070,2635,4200][i])},prekresli:()=>Dp(),snimek(i){let t=ps(i,"vyska");return Dp(),t}},chveni:{krok(){rt.neklid=60},prekresli:()=>Np(),snimek(i){let t=Ae.odkryto()>=2&&rt.neklid>0&&!Ki.matches;return t&&(rt.t+=i,Np()),t}},tma:{krok(i){rt.kde=[2,2,1,0,2][i]},prekresli:()=>Gy()},cesko:{krok(i){rt.mesto=["","ondrejov","praha","klet","brno"][i]},prekresli:()=>Hy()},planetarium:{model:!0,toci:"pla-toci",stojici:"Ot\xE1\u010Det oblohu",krok(i){rt.toci=i===2&&!Ki.matches,i<2?(Wi("sirka"),rt.sirka=vn,rt.obloha=80):On("sirka",[0,0,vn,0,90][i])},prekresli:()=>Up(),viditelny:i=>({"p-stroj":Ae.odkryto()===1,"p-sever":rt.sirka>14&&rt.sirka<80})[i.dataset.kotva]??!0,snimek(i){let t=ps(i,"sirka");return rt.toci&&Ae.model&&(rt.obloha=(rt.obloha+i*6)%360),Up(),t}},radio:{prekresli:()=>Re("obr-radio",bp(Ae.odkryto()))},praha:{prekresli:()=>Re("obr-praha",wp(Ae.odkryto()))}}});Ae.posuvnik("hve-c",i=>{rt.cas=i/4,Wi("cas"),rt.sleduj&&(Wi("kopAz"),rt.kopAz=Kh())});Ae.posuvnik("sve-d",i=>{rt.prumer=i});Ae.posuvnik("hor-v",i=>{rt.vyska=i,Wi("vyska")});Ae.posuvnik("chv-s",i=>{rt.neklid=i});Ae.posuvnik("pla-s",i=>{rt.sirka=i,Wi("sirka")});Ae.klik("hve-sleduj",()=>{rt.sleduj=!rt.sleduj,Wi("kopAz"),rt.sleduj&&On("kopAz",Kh())});Ae.klik("hve-skrz",()=>{rt.skrz=!rt.skrz});Ae.klik("dal-druh",i=>{i&&(rt.druh=i)});Ae.klik("vel-kdo",i=>{i&&Op(i)});Ae.klik("tma-kde",i=>{i&&(rt.kde=Number(i))});Ae.klik("ces-kde",i=>{i&&(rt.mesto=i)});Ae.klik("pla-domu",()=>On("sirka",vn));Ae.spust();})();
/*! Hvězdy do 6. velikosti a spojnice souhvězdí: d3-celestial 0.7.35, Copyright (c) 2015, Olaf Frohn, BSD-3-Clause; polohy podle katalogu Hipparcos. */
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
