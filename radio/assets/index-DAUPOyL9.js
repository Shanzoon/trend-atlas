(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>`./assets/`+e,t=[[`honey`,`汉妮`,`小雷，你那边有人吗？眨两下眼！`],[`wren`,`雷恩`,`有。还在戳我。`],[`honey`,`汉妮`,`家人们，我们也被人养了！`]];function n(){let n=document.createElement(`button`);n.type=`button`,n.className=`crosstalk`,n.textContent=`听一段串台对白`,n.setAttribute(`aria-controls`,`signal-line`),n.setAttribute(`aria-pressed`,`false`),document.querySelector(`.caption`).append(n);let r=document.querySelector(`#signal-line`),i=new Audio,a=document.querySelector(`.receiver`),o=null,s;function c(){o!==null&&(clearTimeout(s),i.pause(),r.textContent=o,o=null,a.querySelector(`.transmitting`)?.classList.remove(`transmitting`),n.textContent=`听一段串台对白`,n.setAttribute(`aria-pressed`,`false`))}function l(n){let[o,u,d]=t[n];a.querySelector(`.transmitting`)?.classList.remove(`transmitting`),a.querySelector(`.portrait.`+o).classList.add(`transmitting`),r.textContent=u+`：“`+d+`”`,document.querySelector(`#mute`).getAttribute(`aria-pressed`)!==`true`&&(i.src=e(`voice/radio-`+(n+1)+`.wav`),i.play().catch(()=>{})),s=setTimeout(n+1<t.length?()=>l(n+1):c,1700+d.length*85)}n.onclick=()=>{o===null?(window.dispatchEvent(new CustomEvent(`yard-audio`,{detail:{source:`crosstalk`}})),o=r.textContent,n.textContent=`停止串台对白`,n.setAttribute(`aria-pressed`,`true`),l(0)):c()},a.addEventListener(`click`,e=>{e.target.closest(`.portrait, #connect`)&&c()},!0),document.querySelector(`#reply`).addEventListener(`click`,c),document.querySelector(`#enc-listen`).addEventListener(`click`,c),window.addEventListener(`pagehide`,c),window.addEventListener(`yard-audio`,e=>{e.detail?.source!==`crosstalk`&&c()})}var r=[{name:`草丛`,at:[106,340],note:`雷恩用肩膀顶开一片叶子。对面，“祈祷先生”慢慢把两条前肢合在了一起。`,scale:`一片叶子的背面，刚好躲下三个人。`},{name:`淹水花盆`,at:[184,174],note:`雨水漫过了土。汉妮把手机举到头顶，冲一根漂过来的冰棍棒喊：“喂，靠岸！”`,scale:`花盆蓄的一汪水，要当湖渡。`},{name:`蚂蚁窝`,at:[351,112],note:`糖粒一颗接一颗，从她们头顶飘过去。低头才发现，下面排着一支沉默的搬运队。`,scale:`一撮隆起的泥土，下面藏着一座城。`},{name:`垃圾桶`,at:[354,335],note:`牛奶盒的日期已经过了。蹲在盒顶的老鼠对此十分满意。它让三个人称它为“过期大王”。`,scale:`一个瘪掉的牛奶盒，够垒一座王座。`},{name:`狗屋`,at:[520,265],note:`前面的地板隔几秒就抬起一次。艾瑞丝做了个噤声的手势。那块地板刚刚摇了摇尾巴。`,scale:`狗翻一次身，脚下就换一片地形。`},{name:`厨房`,at:[617,144],note:`她们翻过厨房门槛。脚边亮起一圈蓝光，“清洁者9000”已经规划好了今天的清扫路线。`,scale:`一块地砖，够扫地机追上你好几次。`}],i=[`M106 340 C123 317 166 307 162 281 S130 241 148 219 S170 192 184 174`,`M184 174 C213 180 231 171 259 150 S312 126 351 112`,`M351 112 C379 129 403 149 398 176 S347 217 350 243 S373 289 354 335`,`M354 335 C378 360 422 363 445 335 S478 279 520 265`,`M520 265 C546 282 570 268 583 252 S597 184 608 170 L617 144`],a=`
<svg class="atlas-plate" viewBox="0 0 720 440" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
<defs>
  <pattern id="atlas-grass" width="34" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
    <path d="m4 17 2 6 1-10m15-7 1 5 3-8" fill="none" stroke="#6e887b" stroke-width="1.2"/>
  </pattern>
  <pattern id="atlas-tiles" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0v25" fill="none" stroke="#8fa296" stroke-width=".85"/></pattern>
  <g id="atlas-leaf"><path d="M0 0Q-23-28-9-50Q4-32 0 0ZM0 0Q4-44 27-49Q28-21 0 0ZM0 0Q23-20 43-14Q28 5 0 0Z" fill="#8ca99a" stroke="#4e6c59" stroke-width="1.3"/><path d="m-7-41 7 41 23-41M0 0l34-12" fill="none" stroke="#5e7d6c"/></g>
</defs>
<rect width="720" height="440" fill="#dbe5d8"/>
<path d="M0 23 104 36 284 29 401 39 491 21 513 0H0Z M0 413 97 398 181 415 279 397 399 422 501 405 635 423 720 404V440H0Z" fill="#bbcdbb"/>
<!-- The lawn edge crosses the boundary of the drawing. -->
<path d="M0 155Q37 164 65 193T144 222Q183 216 198 238T224 297Q260 318 257 353T298 411L312 440H0Z" fill="#adc7af"/>
<path d="M0 159Q39 168 64 197T144 227Q178 221 194 242T220 301Q257 324 252 354T294 415L308 440H0Z" fill="url(#atlas-grass)"/>
<path d="M0 141Q38 149 74 179T151 207Q197 205 211 235T242 292Q275 318 269 352T309 406L330 440" fill="none" stroke="#a1b8a6" stroke-width="1.3"/>
<g transform="translate(89 304)"><use href="#atlas-leaf" transform="rotate(-34) scale(.65)"/><use href="#atlas-leaf" transform="translate(26 6) rotate(40) scale(.50)"/></g>
<!-- A flooded terracotta pot: wall, waterline and a stray ice pop stick. -->
<g transform="translate(184 141) rotate(-11)">
 <circle r="67" fill="#c6bda3" stroke="#506c60" stroke-width="2"/><circle r="60" fill="#abc8c3" stroke="#506c60" stroke-width="1.6"/>
 <circle r="49" fill="none" stroke="#8aaea6" stroke-width="1.1" stroke-dasharray="113 29 64 103"/>
 <path d="M-51-14q11-6 22 0t21 0M18 17q8-4 15 0t14 0M-41 35q8-4 15 0t13 0" fill="none" stroke="#719c95" stroke-width="1.4"/>
 <rect x="-5" y="-36" width="10" height="47" rx="5" fill="#ded9bf" stroke="#607966" transform="rotate(39)"/>
</g>
<!-- Nest elevations. -->
<g fill="none" stroke="#8d9f83" stroke-width="1.1">
 <path id="atlas-mound" d="M286 111C279 87 301 76 318 60S344 31 372 46s37 26 31 50-14 26-35 33-68 12-82-18Z" fill="#c5d2b8"/>
 <use href="#atlas-mound" transform="translate(69 18) scale(.8)"/>
 <use href="#atlas-mound" transform="translate(139 37) scale(.6)"/>
 <use href="#atlas-mound" transform="translate(203 51) scale(.41)"/>
 <path d="M331 90q6-21 20-24t17 14q-4 14-21 17t-16-7Z" fill="#8d9d80"/>
 <path d="M340 85q4-8 13-9t7 7q-3 8-12 9t-8-7Z" fill="#536d59"/>
</g>
<!-- The bin lid and its pressed ribs. -->
<g transform="translate(334 294) rotate(-17)" stroke="#506a5a" fill="#b6c7b5">
 <rect x="-32" y="-39" width="64" height="79" rx="8" stroke-width="2"/>
 <rect x="-26" y="-33" width="52" height="65" rx="5"/>
 <path d="M-20-22v37m8-39v42m8-42v15m0 12v16m8-43v15m0 12v16m8-43v42m8-40v36" fill="none" stroke-width="1"/>
 <rect x="-9" y="-9" width="18" height="12" rx="2" fill="#819986"/><path d="M-23 40v4h7v-4m29 0v4h7v-4" fill="#516858"/>
</g>
<!-- The kennel roof and a water bowl. -->
<g transform="translate(491 225) rotate(12)" stroke="#516e5e">
 <path d="M-44 44V-42h86v86Z" fill="#b7c7b0" stroke-width="2"/>
 <path d="M-51 39v-76h99v76Z" fill="#cbd1b7" stroke-width="2"/>
 <path d="M-3-38v78" stroke-width="2.4"/><path d="M-46-29h38m-38 8h38m-38 8h38m-38 8h38m-38 8h38m-38 8h38m-38 8h38m-38 8h38m11-54h39m-39 8h39m-39 8h39m-39 8h39m-39 8h39m-39 8h39m-39 8h39m-39 8h39" fill="none" stroke-width=".7"/>
 <circle cx="57" cy="22" r="14" fill="#a4bbac"/><circle cx="57" cy="22" r="9" fill="#bad3ca"/>
</g>
<!-- A cutaway kitchen floor plan, counter, four hobs and swing of the back door. -->
<g transform="translate(522 -10)" stroke="#5d7565" fill="#e4e8da">
 <path d="M0 0h198v178H0Z"/><path d="M3 0h195v175H3Z" fill="url(#atlas-tiles)" stroke="none"/>
 <path d="M0 0v177h65m47 0h86" fill="none" stroke="#5b7264" stroke-width="6"/>
 <path d="M66 175v-45a45 45 0 0 1 45 45" fill="none" stroke-width="1.4"/>
 <path d="M8 7h184v45H43v53H8Z" fill="#bacab9" stroke-width="1.6"/>
 <rect x="53" y="13" width="48" height="32" rx="5" fill="#d9e3d4"/>
 <rect x="58" y="17" width="37" height="23" rx="4" fill="#b1c3b8"/><circle cx="76" cy="28" r="2"/>
 <g fill="none"><circle cx="126" cy="19" r="6"/><circle cx="145" cy="19" r="6"/><circle cx="126" cy="37" r="7"/><circle cx="145" cy="37" r="7"/></g>
 <circle cx="143" cy="110" r="19" fill="#c4d1c2"/><circle cx="143" cy="110" r="15" fill="none"/><circle cx="145" cy="104" r="4" fill="#809888"/>
</g>
<g class="atlas-leg-base">${i.map(e=>`<path d="${e}"/>`).join(``)}</g>
<g class="atlas-leg-ink">${i.map(e=>`<path d="${e}" pathLength="1" stroke-dashoffset="1"/>`).join(``)}</g>
<g transform="translate(36 46)" fill="#4b6253"><path d="M0-13 5 5 0 1-5 5Z"/><text y="17" text-anchor="middle" font-size="9" font-family="monospace">N</text></g>
</svg>`;function o(){let e=document.querySelector(`#field`);e.classList.add(`field-atlas`),e.setAttribute(`aria-labelledby`,`fieldtitle`),e.innerHTML=`
    <div class="atlas-inner">
      <header class="atlas-heading">
        <h2 id="fieldtitle">从草丛，打回厨房。</h2>
        <p>艾瑞丝从后门走到草坪，只要几步。<br>缩小以后，三个人得用整整六章走回来。</p>
      </header>
      <div class="atlas-spread">
        <figure class="atlas-map">
          <div class="atlas-sheet">${a}
            <nav class="atlas-pins" aria-label="后院示意图，跳至各站手记">
              ${r.map(({name:e,at:t},n)=>`
                <a class="atlas-pin" href="#yard-stop-${n+1}" style="left:${t[0]/720*100}%;top:${t[1]/440*100}%" aria-label="第${n+1}站，${e}">
                  <span>${String(n+1).padStart(2,`0`)}</span>
                </a>`).join(``)}
            </nav>
          </div>
          <figcaption><strong class="atlas-reading">01　草丛</strong><span>点图上编号可跳到对应手记</span></figcaption>
        </figure>
        <ol class="atlas-journal" aria-label="六站行路手记">
          ${r.map(({name:e,note:t,scale:n},r)=>`
            <li id="yard-stop-${r+1}" tabindex="-1">
              <span class="atlas-position" aria-hidden="true">${String(r+1).padStart(2,`0`)}</span>
              <div><h3>${e}</h3><p>${t}</p><small>${n}</small></div>
            </li>`).join(``)}
        </ol>
      </div>
    </div>`;let t=[...e.querySelectorAll(`.atlas-journal li`)],n=[...e.querySelectorAll(`.atlas-pin`)],i=[...e.querySelectorAll(`.atlas-leg-ink path`)],o=e.querySelector(`.atlas-reading`),s=matchMedia(`(prefers-reduced-motion: reduce)`),c=0,l=-1,u=0;function d(){c=0;let e=t.map(e=>e.getBoundingClientRect().top),a=0;for(;a+1<e.length&&e[a+1]<=u;)a++;l!==a&&(l=a,o.textContent=String(a+1).padStart(2,`0`)+`　`+r[a].name,n.forEach((e,n)=>{n===a?e.setAttribute(`aria-current`,`location`):e.removeAttribute(`aria-current`),t[n].classList.toggle(`atlas-current`,n===a)}));let d=e[a+1],f=d===void 0||s.matches?0:Math.min(1,Math.max(0,(u-e[a])/(d-e[a])));i.forEach((e,t)=>{let n=(t<a?0:t===a?1-f:1).toFixed(3);e.getAttribute(`stroke-dashoffset`)!==n&&e.setAttribute(`stroke-dashoffset`,n)})}function f(){c||=requestAnimationFrame(d)}function p(){u=(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)+parseFloat(getComputedStyle(t[0]).scrollMarginTop)+1,f()}let m=new ResizeObserver(p);new IntersectionObserver(([t])=>{t.isIntersecting?(p(),m.observe(e),window.addEventListener(`scroll`,f,{passive:!0}),window.addEventListener(`resize`,p),s.addEventListener(`change`,f)):(m.disconnect(),window.removeEventListener(`scroll`,f),window.removeEventListener(`resize`,p),s.removeEventListener(`change`,f),cancelAnimationFrame(c),d())}).observe(e),p()}var s=[{file:`silhouettes-sheet`,title:`四种轮廓`,caption:`齐短发、高马尾、波浪卷和偏分。四种发型各配一套衣服，手机始终跟着她。`,alt:`四组服装草图并排，依次探索哥特主播、运动街头、娃娃哥特和后院朋克`},{file:`selection-sheet`,title:`哥特主播`,caption:`这一稿留下了齐整的金色发梢和蓬起的白袖。转过身，裙褶、扣带和细腰仍能勾出同一个人。`,alt:`汉妮的手绘造型提案，包含正侧背视图、面部表情与服装色样`},{file:`equipment-sheet`,title:`从扣件到衣褶`,caption:`亮漆鞋头、罗纹袜、哑光白袖和银扣各画一遍。让硬的地方发亮，让软的地方堆起来。`,alt:`整张服装与配件结构稿，展示厚底鞋、堆堆袜、分层衣装、金属扣、手机及拾荒装备设想`},{file:`motion-sheet`,title:`开播与闪避`,caption:`自拍时，她把手机举过眼睛。侧闪时，她得腾出双手，画稿在腰侧添了一句「把链条收起来」。`,alt:`六幅动作草图，依次展示自拍、镜头外待机、跨步、格挡、侧闪和胜利自拍`}],c=t=>e(`atelier/`+t+`.webp`);function l(e){return`
    <figure class="atelier-plate">
      <button class="atelier-examine" type="button" data-plate="${e.file}" aria-label="放大《${e.title}》">
        <img loading="lazy" src="${c(e.file)}" width="1536" height="1024" alt="${e.alt}">
      </button>
      <figcaption><strong>${e.title}</strong><span>${e.caption}</span></figcaption>
    </figure>`}function u(){let e=document.querySelector(`#atelier`);e.setAttribute(`aria-labelledby`,`atelier-title`),e.innerHTML=`
    <header class="atelier-cover">
      <div class="atelier-cover-page">
        <div class="atelier-cover-copy">
          <h2 id="atelier-title"><span lang="en">Honey.</span><b>汉妮</b></h2>
          <p class="atelier-persona">20 岁 · 女大学生 / 颜值主播</p>
          <p class="atelier-bio">轮到她举手机，眼神和站姿都会变。就算缩小到要绕着草根走，她也想给直播间找个好角度。</p>
        </div>
        <img class="atelier-concept" src="${c(`honey-concept`)}" loading="lazy" width="1448" height="1086" alt="汉妮原概念画。金色齐短发、银色十字耳饰的肖像旁，是她穿白色大袖和黑色百褶裙的正背面全身像。">
      </div>
    </header>
    <div class="atelier-book">
      <div class="atelier-book-head"><h3>汉妮的设定簿</h3><p>服装与动作设计提案</p></div>
      <div class="atelier-pages">${l(s[0])}${l(s[1])}</div>
      <div class="atelier-still">
        <div class="atelier-still-copy">
          <h3>挂在肩上的直播间。</h3>
          <p>兔子、星星、笑脸，全挤在小小的手机壳上。链条从肩头斜过黑裙，把这一小片彩色留在腰间。</p>
        </div>
        <div class="atelier-handsets" data-scroll-entry>
          <img class="atelier-handset-back" src="${c(`chain-screen`)}" loading="lazy" width="385" height="1280" alt="手机正面的黑屏与银链">
          <img class="atelier-handset-front" src="${c(`chain-front`)}" loading="lazy" width="485" height="1280" alt="汉妮的彩色贴纸手机壳与链条挂扣">
        </div>
      </div>
      <div class="atelier-pages">${l(s[2])}${l(s[3])}</div>
    </div>
    <dialog class="atelier-dialog" aria-labelledby="atelier-sheet-title">
      <div class="atelier-dialog-tools">
        <b id="atelier-sheet-title"></b>
        <button type="button" class="atelier-zoom" aria-pressed="false">查看原尺寸</button>
        <button type="button" class="atelier-close">关闭 ×</button>
      </div>
      <div class="atelier-sheet-scroll"><img class="atelier-sheet" alt=""></div>
    </dialog>`;let t=e.querySelector(`.atelier-dialog`),n=t.querySelector(`img`),r=t.querySelector(`.atelier-zoom`);function i(e){n.classList.toggle(`original`,e),r.textContent=e?`适应窗口`:`查看原尺寸`,r.setAttribute(`aria-pressed`,String(e)),n.parentElement.scrollTo(0,0)}for(let r of e.querySelectorAll(`[data-plate]`))r.onclick=()=>{let e=r.querySelector(`img`);t.querySelector(`b`).textContent=r.closest(`figure`).querySelector(`strong`).textContent,n.src=e.src,n.alt=e.alt,i(!1),t.showModal()};r.onclick=()=>i(!n.classList.contains(`original`)),t.querySelector(`.atelier-close`).onclick=()=>t.close()}function d(){let t=document.getElementById(`iris`);t.setAttribute(`aria-labelledby`,`iris-name`),t.innerHTML=`
    <div class="iris-salon">
      <div class="iris-person">
        <h2 id="iris-name"><span lang="en">Iris</span>艾瑞丝</h2>
        <p class="iris-role">22 岁 · 女大学生 · 后院主人</p>
        <p class="iris-bio">三个人被困在了她家的后院。汉妮看见螳螂举起前肢，以为它在比心。艾瑞丝倒认识这位老邻居，笑着请汉妮再往前站一点。</p>
        <p class="iris-bio">这位大小姐待客总是很周到。有时得等到她说完第二句话，才知道第一句是什么意思。</p>
      </div>
      <figure class="iris-silhouette">
        <img src="${e(`print/iris-body.webp`)}" alt="艾瑞丝的完整造型，长黑发，白色高领上衣，酒红色开衩长裙和高跟鞋" width="333" height="1022" loading="lazy">
      </figure>
      <aside class="iris-letter" aria-labelledby="iris-letter-title">
        <h3 id="iris-letter-title">留在后门的便条</h3>
        <div><span>正面</span><p>进厨房以前，记得把鞋底的泥蹭干净。尤其是你，雷恩。</p></div>
        <div class="iris-back-fold" data-scroll-entry><section class="iris-back-sheet"><span>背面</span><p>刚才沿着泥印数了一遍。从花盆到后门，一直都是三双脚印。还好。</p></section></div>
        <p class="iris-sign" lang="en">Iris</p>
      </aside>
    </div>
    <div class="iris-wardrobe">
      <div class="iris-wardrobe-head"><h3>外套留在了初稿里。</h3>
        <p>宽松的袖子和衣摆会跟着手臂一起动。为了减少几层布料在动作中互相牵扯，现稿去掉了外套，留下长手套和开衩裙。</p></div>
      <div class="iris-proofs">
        <figure><img src="${e(`iris/coat-study.webp`)}" alt="初稿全页，艾瑞丝将宽大外套搭在双臂，背面被衣摆遮住" width="1008" height="756" loading="lazy"><figcaption>初稿 <span>宽袖外套</span></figcaption></figure>
        <figure><img src="${e(`iris/dress-study.webp`)}" alt="当前全页，去掉了宽袖外套，能看清白色长手套、长发和裙身" width="1008" height="756" loading="lazy"><figcaption>现稿 <span>长手套与开衩裙</span></figcaption></figure>
      </div>
    </div>`}var f=[{type:`full`,title:`全身`,art:`print/wren-body.webp`,studio:`sculpt/studio-full.webp`,alt:`斜肩上衣、白色袜套和厚底鞋的全身造型`,note:`斜落的领口把肩线分成一高一低，宽松的白袜套把视线落到厚底鞋上。棚拍用 85 毫米镜头收进整个人，先看剪影。`},{type:`portrait`,title:`肖像`,art:`print/wren.webp`,studio:`sculpt/studio-portrait.webp`,alt:`佩戴红绿发夹的头肩肖像`,note:`两枚发夹钉住额边的碎发。模型保持默认站姿，相机轻轻倾斜 10°，给这个歪头看人的角度让出空间。`},{type:`eyes`,title:`眼部`,art:`print/wren.webp`,studio:`sculpt/studio-portrait.webp`,alt:`刘海、鼻贴和略微低垂的灰眼睛`,note:`三维刘海真的会投下阴影。美术单独调亮灰色虹膜，又给 23 个眼白面补光，眼皮底下终于露出那一点亮。`}];function p(){let t=document.getElementById(`sculpt`);t.setAttribute(`aria-labelledby`,`sculpt-title`),t.innerHTML=`
    <div class="wren-cover">
      <div class="wren-spread">
        <div class="wren-story">
          <h2 id="sculpt-title"><span lang="en">WREN</span>雷恩</h2>
          <p class="wren-role">20 岁 · 女大学生 · 女校王子</p>
          <p class="wren-bio">汉妮举着手机往螳螂跟前凑，雷恩劈头一句：“那叫磨刀。手机给我，人往后退。”轮到自己被人照顾，她倒有点手足无措。收到草莓牛奶先高兴得跳起来，又赶紧清清嗓子。</p>
          <blockquote>“给你留了一口。吸管在你那边。”</blockquote>
          <button type="button" data-call-wren>接通雷恩 <span aria-hidden="true">↗</span></button>
        </div>
        <figure class="wren-cover-art"><img src="${e(`sculpt/concept-cut.webp`)}" width="672" height="840" alt="雷恩微微仰头，眼皮半垂，鼻梁上贴着创可贴" loading="lazy"></figure>
      </div>
    </div>
    <div class="wren-darkroom">
      <div class="wren-dark-inner">
        <header class="wren-dark-head"><h3>怎么留住她的眼神？</h3>
          <p>左边是概念画，右边是 2026 年 11 月的 Blender 棚拍试片。电台里跟你说话的雷恩使用 12 月更新的互动模型。</p></header>
        <div class="wren-contact">${f.map(t=>`
          <figure class="wren-print wren-print-${t.type}"${t.type===`portrait`?` data-scroll-entry`:``}>
            <div class="wren-pair">
              <div><img src="${e(t.art)}" alt="原画中的${t.alt}" loading="lazy"></div>
              <div><img src="${e(t.studio)}" alt="三维棚拍中的${t.alt}" loading="lazy"></div>
            </div>
            <figcaption><h4>${t.title}</h4><p>${t.note}</p></figcaption>
          </figure>`).join(``)}</div>
      </div>
    </div>`}var m=.62,h=.84;function g(e){return e<m?`watch`:e<=h?`dodge`:`late`}function _(){let t=document.querySelector(`#encounter`),n=t.querySelector(`#enc-dodge`),r=t.querySelector(`#enc-result`),i=t.querySelector(`#enc-listen`),a=[...t.querySelectorAll(`#enc-lines li`)],o=new Audio,s=i.textContent,c=0,l=null,u=2600,d=t.querySelector(`.enc-meter`);d.style.setProperty(`--opens`,`62%`),d.style.setProperty(`--window`,`21.999999999999996%`);function f(){o.pause(),o.readyState&&(o.currentTime=0),i.textContent=s,i.setAttribute(`aria-pressed`,`false`),a.forEach(e=>e.classList.remove(`speaking`))}function p(){let e=o.currentTime<2.47?0:o.currentTime<4.96?1:2;a.forEach((t,n)=>t.classList.toggle(`speaking`,!o.paused&&n===e))}i.onclick=async()=>{if(!o.paused)f();else{window.dispatchEvent(new CustomEvent(`yard-audio`,{detail:{source:`encounter`}})),o.src||=e(`encounter/mantis.wav`);try{await o.play(),i.textContent=`■ 停止试音`,i.setAttribute(`aria-pressed`,`true`),p()}catch(e){e.name!==`AbortError`&&(i.textContent=`试音未能播放，点此重试`)}}},o.addEventListener(`timeupdate`,p),o.addEventListener(`ended`,f),window.addEventListener(`yard-audio`,e=>{e.detail?.source!==`encounter`&&f()});function m(e,i){cancelAnimationFrame(c),l=null,t.dataset.beat=i,r.textContent=e,n.textContent=`再试一次`}function h(e){let n=Math.min(1,Math.max(0,(e-l)/u));d.style.setProperty(`--cursor`,n*100+`%`);let i=g(n);t.dataset.beat!==i&&(t.dataset.beat=i,r.textContent={watch:`前肢正在抬起……`,dodge:`现在！`,late:`它已经出手了。`}[i]),n===1?m(`镰刀擦过衣角。下次早一点。`,`miss`):c=requestAnimationFrame(h)}n.onclick=()=>{if(l===null){l=performance.now(),n.textContent=`闪避`,h(l);return}let e=g((performance.now()-l)/u);e===`watch`?m(`早了。它还在等你先动。`,`miss`):e===`dodge`?m(`躲开了。镰刀从头顶掠过去。`,`hit`):m(`慢了一拍。再看一次前肢。`,`miss`)};function _(){f(),l!==null&&m(`已暂停，可以重新开始。`,`paused`)}new IntersectionObserver(([e])=>{e.isIntersecting||_()}).observe(t),document.addEventListener(`visibilitychange`,()=>{document.hidden&&_()}),window.addEventListener(`pagehide`,_)}var v=[{id:`pot`,title:`淹水花盆`,time:`00:43`,reporter:`汉妮`,intro:`我把直播关了。嘘，水面那边有个东西一直没关。`,alt:`夜色中，巨型陶盆滴水，绿色瓶盖在蓝色积水中漂着，远处亮着厨房的灯。`,sounds:[{id:`pot`,title:`盆底的滴答`,at:[.676,.56],note:`花盆底孔每落下一滴水，整片水面都替它回声。`,caption:`啵……滴。`,hint:`追着水纹找，最亮的一颗水珠在盆底。`},{id:`cap`,title:`一艘铁皮船`,at:[.26,.71],note:`瓶盖碰上盆沿，空心的船舱响了三下。汉妮给它起名叫「顺流」。`,caption:`叮、当……叮。`,hint:`左边的绿瓶盖正绕着同一圈水纹打转。`}]},{id:`colony`,title:`蚁道夜市`,time:`02:16`,reporter:`艾瑞丝`,intro:`这么晚还在送货？我以前总以为，夜里后院就归我一个人。`,alt:`蓝色月色下，蚂蚁抬着一大块方糖走向金黄色洞口，红银相间的糖纸挂在树根上。`,sounds:[{id:`colony`,title:`糖队的脚步`,at:[.49,.67],note:`方糖举过头顶，搬运队沿着蚁道打出六拍。`,caption:`嗒嗒嗒，嗒嗒嗒。`,hint:`那块糖怎么自己在走？把探头放低，靠近它底下。`},{id:`foil`,title:`被风偷走的糖纸`,at:[.126,.46],note:`红糖纸卡在树根上。风一吹就抖起来，像有人在旁边拆一封信。`,caption:`沙啦、沙啦。`,hint:`在左边树根上，有一点不属于泥土的红。`}]},{id:`door`,title:`厨房门缝`,time:`05:08`,reporter:`雷恩`,intro:`别急着进去。屋里的风和外面的风，在门底下碰到一起了。`,alt:`黎明时蓝绿色厨房门底透出金光，银钥匙、旧创可贴与三行微小鞋印躺在地上。`,sounds:[{id:`door`,title:`门缝里的合音`,at:[.866,.437],note:`风从厨房门底吹过钥匙圈，一高一低像在叫人回家。`,caption:`呜——嗡——`,hint:`顺着光向右，银钥匙的圆孔里藏着回声。`},{id:`bandage`,title:`创可贴的叹气`,at:[.187,.74],note:`创可贴翘起一只角，风一过，它又黏回地上。三双鞋印从这里重新出发。`,caption:`嘶……啪。`,hint:`回头看左下角，有件粉色的小东西还留在原地。`}]}],y=`backyard-fm.nightshift.v1`,b=v.flatMap(e=>e.sounds.map(e=>e.id)),x=t=>e(`night-shift/`+t),S=e=>Math.max(0,Math.min(1,e));function ee(){try{let e=JSON.parse(localStorage.getItem(y));return{found:new Set(b.filter(t=>Array.isArray(e?.found)&&e.found.includes(t))),scene:v.findIndex(t=>t.id===e?.scene)}}catch{return{found:new Set,scene:-1}}}function C(e,t=!1){window.dispatchEvent(new CustomEvent(`yard-find`,{detail:{id:e.id,title:e.title,note:e.note,restored:t}}))}function w(){let e=document.querySelector(`#night-shift`);e.setAttribute(`aria-labelledby`,`night-title`),e.innerHTML=`
    <div class="landscape-inner">
      <header class="landscape-title"><h2 id="night-title">灯灭以后。</h2><p>微缩后院的三个夜间切面</p></header>
      <div class="landscape-plates">
        ${v.map(e=>`<figure class="landscape-plate plate-${e.id}"${e.id===`door`?``:` data-scroll-entry`}>
          <img src="${x(e.id+`.webp`)}" width="1536" height="1024" loading="lazy" alt="${e.alt}">
          <figcaption>
            <div class="plate-byline"><time datetime="${e.time}">${e.time}</time><span>${e.reporter}记录</span></div>
            <h3>${e.title}</h3><p>${e.sounds[0].note}</p>
          </figcaption>
        </figure>`).join(``)}
      </div>
      <div class="landscape-audio"><p>水滴、脚步、门缝里的风，合在一起就是这座院子的晨间报时。</p><button type="button" class="ns-enter">试听外勤录音 ↗</button></div>
    </div>
    <dialog class="ns-radio" aria-labelledby="ns-location">
      <div class="ns-toolbar"><b>BACKYARD FM <i> / 外勤录音室</i></b>
        <div><button type="button" class="ns-volume" aria-pressed="true">声音开</button><button type="button" class="ns-close" aria-label="退出外勤">退出 ×</button></div>
      </div>
      <div class="ns-workbench">
        <div class="ns-view">
          <div class="ns-screen" tabindex="0" role="group" aria-label="场景拾音探头" aria-describedby="ns-control-help">
            <img class="ns-image" draggable="false" alt="" width="1536" height="1024">
            <div class="ns-markers" aria-hidden="true"></div>
            <div class="ns-probe" aria-hidden="true"><i></i></div>
            <div class="ns-timestamp" aria-hidden="true"></div>
          </div>
          <p class="ns-controls" id="ns-control-help">点按或拖动探头找声源；键盘用方向键移动，回车采录。</p>
          <nav class="ns-nav" aria-label="切换外勤地点"></nav>
        </div>
        <div class="ns-log">
          <div class="ns-log-top"><span>现场手记</span><span class="ns-progress"></span></div>
          <h3 id="ns-location"></h3>
          <p class="ns-quote"></p>
          <div class="ns-detection"><span class="ns-meter" aria-hidden="true"></span><span class="ns-signal" role="status"></span></div>
          <p class="ns-find-note" aria-live="polite"></p>
          <div class="ns-tools"><button type="button" class="ns-record" disabled>采录声音</button><button type="button" class="ns-hint">给我一个方位</button></div>
          <div class="ns-transmit"><h4>晨间报时</h4><p>滴水作底，脚步进拍，门缝的和音收尾。这是三个人一起带回来的早安。</p><button class="ns-play" type="button">播放晨间报时 · 12 秒</button></div>
        </div>
      </div>
    </dialog>`;let t=t=>e.querySelector(t),n=t(`.ns-radio`),r=t(`.ns-screen`),i=t(`.ns-record`),a=ee(),o=a.scene<0?0:a.scene,s=null,c=!1,l=1,u=[],d=[.5,.5],f=new Audio,p=!1,m=()=>v[o],h=t(`.ns-nav`);for(let[e,t]of v.entries()){let n=document.createElement(`button`);n.type=`button`,n.innerHTML=`<i>${t.time}</i>${t.title}`,n.onclick=()=>j(e),h.append(n),a.found.has(t.id)&&C(t.sounds[0],!0)}function g(){try{localStorage.setItem(y,JSON.stringify({scene:m().id,found:[...a.found]}))}catch{}}function _(){window.dispatchEvent(new CustomEvent(`yard-audio`,{detail:{source:`night`}}))}function b(){p=!1,f.pause(),f.readyState&&(f.currentTime=0),t(`.ns-play`).textContent=`播放晨间报时 · 12 秒`}function w(){m().sounds.forEach((e,t)=>{let n=Math.hypot(d[0]-e.at[0],(d[1]-e.at[1])*2/3);u[t]&&(u[t].volume=c||p?0:.87*S(1-n/.56)**2)})}function T(){!c&&n.open&&(_(),w(),u.forEach(e=>{e.play().catch(()=>{})}))}function E(){for(let e of u)e.pause(),e.removeAttribute(`src`),e.load();u=[]}function D(e){c=e,t(`.ns-volume`).setAttribute(`aria-pressed`,String(!c)),t(`.ns-volume`).textContent=c?`声音关`:`声音开`,b(),c?u.forEach(e=>e.pause()):T()}function O(){let e=v.filter(e=>a.found.has(e.id)).length;t(`.ns-progress`).textContent=`主轨 ${e}/3 · 旁轨 ${a.found.size-e}/3`,[...h.children].forEach((e,t)=>{e.setAttribute(`aria-current`,t===o?`location`:`false`),e.classList.toggle(`ns-logged`,a.found.has(v[t].id))})}function k(){t(`.ns-markers`).replaceChildren();for(let e of m().sounds){if(!a.found.has(e.id))continue;let n=document.createElement(`span`);n.style.left=e.at[0]*100+`%`,n.style.top=e.at[1]*100+`%`,n.textContent=`✓`,t(`.ns-markers`).append(n)}}function A(e,n){d=[S(e),S(n)],r.style.setProperty(`--ns-x`,d[0]*100+`%`),r.style.setProperty(`--ns-y`,d[1]*100+`%`);let o=m().sounds.map(e=>[e,Math.hypot(d[0]-e.at[0],(d[1]-e.at[1])*2/3)]),[c,u]=o[0][1]<=o[1][1]?o[0]:o[1];l=u,s=l<.12?c:null;let f=Math.round(S(1-l/.48)*100);t(`.ns-meter`).style.setProperty(`--ns-level`,f+`%`);let p=s?s.caption:f>42?`信号正在靠近`:`远处有微弱的声音`;t(`.ns-signal`).textContent!==p&&(t(`.ns-signal`).textContent=p),r.classList.toggle(`ns-locked`,!!s),i.disabled=!s,i.textContent=s&&a.found.has(s.id)?`回听这段`:`● 录下这段`,w()}function j(e){o=e,b(),E();let n=m();t(`.ns-image`).src=x(n.id+`.webp`),t(`.ns-image`).alt=n.alt,t(`.ns-timestamp`).textContent=n.time,t(`#ns-location`).textContent=n.title,t(`.ns-quote`).textContent=n.reporter+`：“`+n.intro+`”`,t(`.ns-find-note`).textContent=n.sounds.find(e=>!a.found.has(e.id))?.hint||`两段录音都已归档。将探头移到标记处可以回听。`;for(let e of n.sounds){let t=new Audio(x(e.id+`.wav`));t.loop=!0,u.push(t)}A(.5,.47),k(),O(),g(),T()}function M(){if(!s)return;b();let e=s,n=!a.found.has(e.id);a.found.add(e.id),n&&e.id===m().id&&C(e),t(`.ns-find-note`).textContent=(n?`已收录`:`回听`)+`《`+e.title+`》。`+e.note,n&&m().sounds.every(e=>a.found.has(e.id))&&o<v.length-1&&(t(`.ns-find-note`).textContent+=` 此站收齐，可以移步下一站。`);let r=u[m().sounds.indexOf(e)];r?.readyState&&(r.currentTime=0),A(...e.at),T(),k(),O(),g()}i.onclick=M,t(`.ns-hint`).onclick=()=>{let e=m().sounds.filter(e=>!a.found.has(e.id))[0]||m().sounds[+(s===m().sounds[0])];A(...e.at),t(`.ns-find-note`).textContent=e.hint};function N(e){let t=r.getBoundingClientRect();A((e.clientX-t.left)/t.width,(e.clientY-t.top)/t.height)}r.onpointerdown=e=>{r.setPointerCapture(e.pointerId),N(e)},r.onpointermove=e=>{r.hasPointerCapture(e.pointerId)&&N(e)},r.onkeydown=e=>{let t={ArrowRight:[.028,0],ArrowLeft:[-.028,0],ArrowUp:[0,-.04],ArrowDown:[0,.04]};if(t[e.key]){e.preventDefault();let[n,r]=t[e.key];A(d[0]+n,d[1]+r)}else(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),M())},t(`.ns-volume`).onclick=()=>D(!c),t(`.ns-play`).onclick=async()=>{if(p)b(),T();else{c&&D(!1),_(),p=!0,w(),f.src=x(`dawn.wav`);try{await f.play(),p&&(t(`.ns-play`).textContent=`停止报时`)}catch{p&&(b(),t(`.ns-play`).textContent=`重试播放报时`,w())}}},f.onended=()=>{b(),w()};function P(){b(),E()}function F(){n.open||(n.showModal(),j(o))}return t(`.ns-enter`).onclick=F,t(`.ns-close`).onclick=()=>n.close(),n.addEventListener(`close`,P),window.addEventListener(`yard-audio`,e=>{n.open&&e.detail?.source!==`night`&&D(!0)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&n.open&&D(!0)}),window.addEventListener(`pagehide`,P),O(),F}var T=[`起手`,`出招`,`收招`],E=[{id:`sweep`,name:`横扫`,cuts:[0,.3,.7,1],frames:[[`螳螂偏头，右侧前肢平展。`,`一侧的花瓣镰举平。另一只仍扣在领口。`],[`镰尖从左向右扫出一道弧。`,`红色弧线绕过半边托盘。`],[`它的头转回来，前肢折叠。`,`草籽落回盘面。它把伸出去的镰臂慢慢折回胸前。`]]},{id:`charge`,name:`突进`,cuts:[0,.36,.5,1],frames:[[`侧面的螳螂压低身体，头几乎贴住托盘。`,`头低过草尖，两片镰臂都朝向前方。`],[`螳螂的身体向前伸展，后方拖出直线。`,`后足一蹬，它沿着盘面窜了出去。`],[`螳螂停在托盘另一侧，一粒纽扣滚过。`,`它越过刚才的位置，等脚边的纽扣滚过，才重新站直。`]]},{id:`cleave`,name:`重劈`,cuts:[0,.44,.57,1],frames:[[`双镰高举，在头顶张成花瓣形。`,`两片镰臂举过头顶，在最高处停了一拍。`],[`双镰齐落，地面溅起种子。`,`两片花瓣一起落下。陶盘震动，散在地上的种子弹了起来。`],[`它弓着背，镰尖撑住盘面。`,`镰尖垂在地上。三卷底片里，这一招的收势最久。`]]}];function D(){document.getElementById(`mantis-file`).innerHTML=`
    <section class="mf-archive" aria-labelledby="mf-title">
      <header class="mf-intro">
        <h3 id="mf-title">礼拜堂的三卷底片。</h3>
        <div><p>倒扣的花盆成了礼拜堂，陶盆的托盘成了门前的广场。祈祷先生穿着礼服守在这里。谁要过去敲晚钟，得先认清它的见面礼。</p>
        <small>据《草间礼拜堂》关卡动作绘制 · 特刊分镜</small></div>
      </header>
      ${E.map(({id:t,name:n,cuts:r,frames:i})=>`
        <section class="mf-reel" aria-labelledby="mf-${t}">
          <h4 id="mf-${t}">${n}</h4>
          <div class="mf-film" data-reel="${t}" data-scroll-entry>${i.map(([n,i],a)=>`
            <figure style="--frame-in:${r[a]};--frame-out:${r[a+1]}">
              <span class="mf-print" data-scroll-entry><img src="${e(`mantis-file/${t}-${a}.webp`)}" loading="lazy" decoding="async" width="1020" height="506" alt="${n}"></span>
            <figcaption><b>${T[a]}</b>${i}</figcaption></figure>
          `).join(``)}</div>
        </section>
      `).join(``)}
      <figure class="mf-coda"><img src="${e(`mantis-file/counter.webp`)}" width="1400" height="700" loading="lazy" decoding="async" alt="横扫的弧迹留在左侧，螳螂从领结下探出另一只镰臂。">
        <figcaption><h4>另一只镰，还藏着一拍。</h4>
          <p>祈祷先生的生命降到一半后，横扫后会接一记对侧短刺。雷恩若用钮扣盾弹开第一击，这一拍就被截断。若让两击都落空，它收镰的空当会更长。</p>
        </figcaption>
      </figure>
    </section>`}var O=24e3,k=60/92,A=4*k,j=Math.round(8*A*O),M=2*Math.PI,N=[{name:`陶盆水滴`,role:`旋律`,level:78,pan:-.26},{name:`汽水拉环`,role:`低音`,level:84,pan:.03},{name:`草籽摇铃`,role:`节拍`,level:58,pan:.37}],P=[[[1,.59,.36],[2.72,.29,.19],[3.89,.12,.095],[5.14,.07,.044]],[[1,.61,.69],[2.006,.29,.34],[2.997,.14,.24],[4.2,.09,.13],[6.17,.035,.08]]];function F(e,t){let n=440*2**((t-69)/12),r=new Float32Array(Math.ceil((e===0?1.1:1.7)*O));for(let[t,i,a]of P[e]){let o=M*n*t;for(let t=0;t<r.length;t++){let n=t/O,s=e===0?.0027*(1-Math.exp(-65*n)):5e-4*Math.sin(37*n);r[t]+=i*Math.exp(-n/a)*Math.sin(o*(n+s))}}for(let e=0;e<r.length;e++)r[e]*=Math.min(1,e/55,(r.length-e)/260);return r}function te(e){let t=new Float32Array(Math.ceil(O*(e?.105:.22))),n=e?2251:811,r=0;for(let i=0;i<t.length;i++){n=1664525*n+0x3c6ef35f>>>0;let a=n/0x80000000-1,o=i/O,s=(a-r)*.48;r=a;let c=e?1:.28+.72*Math.sin(o*97)**2,l=(1-Math.exp(-230*o))*Math.exp(-o/(e?.018:.067));t[i]=(s*.58+.16*Math.sin(M*(e?850:565)*o)*Math.exp(-o*54))*l*c}return t}function ne(){let e=N.map(()=>new Float32Array(j)),t=new Map;function n(n,r,i,a){let o=n+`/`+i;t.has(o)||t.set(o,n===2?te(i===1):F(n,i));let s=t.get(o),c=Math.round(r*O);for(let t=0;t<s.length;t++)e[n][(c+t)%j]+=s[t]*a}let r=[38,38,34,36,41,38,34,36],i=[[[.5,74],[1.75,77],[3,81]],[[1,79],[2.5,77]],[[.25,74],[1.5,72],[3.25,77]],[[.75,76],[2.5,72]],[[.5,77],[1.75,81],[3,84]],[[.75,81],[2,79],[3.25,77]],[[.25,74],[2,72],[2.75,69]],[[.5,72],[1.5,76],[3.5,69]]];for(let e=0;e<8;e++){let t=e*A,a=r[e];for(let[r,a]of i[e]){let e=t+r*k;n(0,e,a,.39),n(0,e+k*.75,a,.075)}for(let[e,r,i]of[[0,0,.57],[1.5,12,.24],[2.75,7,.39]])n(1,t+e*k,a+r,i);e%2&&n(1,t+3.65*k,r[(e+1)%8]-2,.23);for(let e=0;e<8;e++){let r=e===2||e===6;n(2,t+(e*.5+(e%2?.045:.01))*k,+!r,r?.91:.25+e%3*.09)}(e===3||e===7)&&n(2,t+3.78*k,1,.43)}return e}function re(e,t,n){let r=(N[e].pan+1)*Math.PI/4;return n*(t?Math.sin(r):Math.cos(r))*.82}function ie(e,t){let n=new ArrayBuffer(2003524),r=new DataView(n),i=(e,t)=>[...t].forEach((t,n)=>r.setUint8(e+n,t.charCodeAt(0)));i(0,`RIFF`),r.setUint32(4,n.byteLength-8,!0),i(8,`WAVE`),i(12,`fmt `),r.setUint32(16,16,!0),r.setUint16(20,1,!0),r.setUint16(22,2,!0),r.setUint32(24,O,!0),r.setUint32(28,O*4,!0),r.setUint16(32,4,!0),r.setUint16(34,16,!0),i(36,`data`),r.setUint32(40,j*4,!0);for(let n=0;n<2;n++){let i=t.map((e,t)=>re(t,n,e));for(let t=0;t<j;t++){let a=e[0][t]*i[0]+e[1][t]*i[1]+e[2][t]*i[2];r.setInt16(44+4*t+2*n,Math.round(Math.max(-1,Math.min(1,a))*32767),!0)}}return new Blob([n],{type:`audio/wav`})}function ae(){let t=document.getElementById(`mix-tape`);t.setAttribute(`aria-labelledby`,`tape-title`),t.innerHTML=`
    <div class="tape-spread">
      <figure class="tape-sleeve">
        <img alt="透绿磁带里缠着后院草叶，窗孔中卡着一颗露珠和一只银色拉环。" loading="lazy" width="1200" height="1200">
        <figcaption><span>BACKYARD FM</span><span>FIELD MIX / SIDE B</span></figcaption>
      </figure>
      <div class="tape-studio">
        <h2 id="tape-title">后院母带<span>.</span></h2>
        <p class="tape-intro">水珠敲陶盆，拉环压着低音，草籽在拍子后面轻轻响。推好三条音轨，把这八小节带走。</p>
        <div class="tape-faders"></div>
        <div class="tape-transport">
          <button type="button" class="tape-play" aria-pressed="false"><i aria-hidden="true"></i><span>播放循环</span></button>
          <span class="tape-clock"><span>00:00</span> / 00:21</span>
        </div>
        <button type="button" class="tape-save">导出我的混音 <span aria-hidden="true">↓</span></button>
        <p class="tape-feedback" role="status"></p>
      </div>
    </div>`,t.querySelector(`img`).src=e(`mix-tape/sleeve.webp`);let n=t.querySelector(`.tape-faders`),r=N.map(e=>e.level/100),i=t.querySelector(`.tape-play`),a=t.querySelector(`.tape-save`),o=t.querySelector(`.tape-clock span`),s=t.querySelector(`.tape-feedback`),c,l,u,d=[],f=[],p=0,m=0,h=0,g=!1,_=0;N.forEach((e,t)=>{let i=document.createElement(`label`);i.className=`tape-fader`,i.innerHTML=`<span><strong>${e.name}</strong><small>${e.role}</small></span><input type="range" min="0" max="100" value="${e.level}" aria-label="${e.name}音量"><output>${e.level}%</output>`;let o=i.querySelector(`input`);o.oninput=()=>{r[t]=Number(o.value)/100,i.querySelector(`output`).value=o.value+`%`,o.setAttribute(`aria-valuetext`,o.value+`%`),f[t]&&f[t].gain.setTargetAtTime(r[t]*.82,l.currentTime,.018),a.disabled=r.every(e=>e===0)},n.append(i)});function v(e){o.textContent=`00:`+String(Math.floor(e)).padStart(2,`0`),t.style.setProperty(`--tape-position`,100*e*O/j+`%`)}function y(){v((p+l.currentTime-m)%(j/O)),h=requestAnimationFrame(y)}function b(){if(g=!1,_++,d.length){p=(p+l.currentTime-m)%(j/O),cancelAnimationFrame(h);for(let e of d)e.stop(),e.disconnect();d=[],l.suspend().catch(()=>{}),i.setAttribute(`aria-pressed`,`false`),i.querySelector(`span`).textContent=`继续播放`,t.classList.remove(`tape-running`),v(p)}}i.onclick=async()=>{if(d.length||g){b();return}g=!0;let e=++_;try{if(l??=new AudioContext,await l.resume(),e!==_){!g&&!d.length&&await l.suspend();return}c??=ne(),window.dispatchEvent(new CustomEvent(`yard-audio`,{detail:{source:`tape`}})),u||=c.map((e,t)=>{let n=l.createBuffer(1,j,O);n.copyToChannel(e,0);let i=l.createGain(),a=l.createStereoPanner();return i.gain.value=r[t]*.82,a.pan.value=N[t].pan,i.connect(a).connect(l.destination),f.push(i),n}),d=u.map((e,t)=>{let n=l.createBufferSource();return n.buffer=e,n.loop=!0,n.connect(f[t]),n}),m=l.currentTime,d.forEach(e=>e.start(m,p)),i.setAttribute(`aria-pressed`,`true`),i.querySelector(`span`).textContent=`暂停`,t.classList.add(`tape-running`),s.textContent=``,y()}catch{b(),s.textContent=`当前浏览器无法播放，可导出 WAV 收听。`}finally{e===_&&(g=!1)}},a.onclick=()=>{c??=ne();let e=ie(c,r),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`BACKYARD-FM-后院母带.wav`,document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),6e4),s.textContent=`已生成这一版混音 · 立体声 WAV`,window.dispatchEvent(new CustomEvent(`yard-find`,{detail:{id:`tape`,title:`后院母带`,note:`把陶盆水滴、汽水拉环和草籽摇铃混成八小节。`}}))},window.addEventListener(`yard-audio`,e=>{e.detail?.source!==`tape`&&b()}),window.addEventListener(`pagehide`,b),document.addEventListener(`visibilitychange`,()=>{document.hidden&&b()}),new IntersectionObserver(([e])=>{e.isIntersecting||b()}).observe(t)}var I={pot:{note:`水珠落进陶盆，倒影散成一圈圈波纹。`,title:`盆底的滴答`,image:`night-shift/pot.webp`},colony:{note:`蚁道的夜班还在继续，一块方糖缓缓移过洞口。`,title:`糖队的脚步`,image:`night-shift/colony.webp`},door:{note:`厨房亮着一线灯，风从钥匙圈的圆孔里经过。`,title:`门缝里的合音`,image:`night-shift/door.webp`},mantis:{note:`第一只镰臂收起，另一只已经从礼服下探出来。`,title:`祈祷先生的分镜`,image:`mantis-file/counter.webp`},tape:{note:`陶盆水滴、汽水拉环和草籽摇铃，在一盘磁带里合奏。`,title:`后院母带`,image:`mix-tape/sleeve.webp`}},L={title:`瓶盖广播站`,image:`after-hours/cap-station.webp`,note:`我们在瓶盖下拨正天线，把今晚的第一个频率留给你。`},R={title:`早安，后院`,image:`after-hours/first-light.webp`,note:`昨晚的夜班已经交接。三个人坐在窗台上，等第一杯茶冒起热气。`},z=`backyard-fm.afterhours.qsl.v1`,oe=e=>Object.hasOwn(I,e);function se(){return[`dawn`,`base`,...Object.keys(I)]}function B(){try{let e=JSON.parse(localStorage.getItem(z));return{found:Object.fromEntries(Object.entries(e?.found||{}).filter(([e,t])=>oe(e)&&typeof t==`string`)),callsign:typeof e?.callsign==`string`?e.callsign.slice(0,18):``}}catch{return{found:{},callsign:``}}}function ce(e,t,n,r,i,a){let o=``;for(let s of t)o&&e.measureText(o+s).width>i&&(e.fillText(o,n,r),r+=a,o=``),o+=s;e.fillText(o,n,r)}function le(e,t,n,r,i,a){let o=e.getContext(`2d`),s=`#172828`;o.fillStyle=`#f4ecd7`,o.fillRect(0,0,e.width,e.height),o.fillStyle=s,o.font=`italic 46px Archivo, sans-serif`,o.fillText(`BACKYARD FM.`,44,62),o.textAlign=`right`,o.font=`bold 23px monospace`,o.fillText(`AFTER HOURS   /   VOL. 02`,1395,58),o.textAlign=`left`;let c={x:44,y:88,w:1352,h:570},l=Math.max(c.w/t.width,c.h/t.height),u=c.w/l,d=c.h/l;o.drawImage(t,(t.width-u)/2,(t.height-d)/2,u,d,c.x,c.y,c.w,c.h),o.font=`italic 98px Archivo, sans-serif`,o.fillText(`QSL`,42,802),o.font=`bold 23px "PingFang SC", sans-serif`,o.fillText(`微缩后院 · 收听回执`,52,850),o.strokeStyle=s,o.lineWidth=2,o.beginPath(),o.moveTo(338,709),o.lineTo(338,865),o.stroke(),o.font=`bold 37px "PingFang SC", sans-serif`,o.fillText(n.title,382,738),o.font=`23px "PingFang SC", sans-serif`,ce(o,n.note,382,784,659,31),o.font=`bold 23px monospace`,o.fillText(`TO   `+(r.trim()||`匿名听众`),382,878,650),o.save(),o.translate(1260,791),o.rotate(-.12),o.strokeStyle=o.fillStyle=`#a33f32`,o.lineWidth=3.5;for(let e of[96,87])o.beginPath(),o.arc(0,0,e,0,2*Math.PI),o.stroke();o.textAlign=`center`,o.font=`bold 21px monospace`,o.fillText(`BY • FM`,0,-42),o.font=`italic 39px Archivo,sans-serif`,o.fillText(`COPY`,0,0),o.font=`bold 19px monospace`,o.fillText(a,0,30),o.font=`15px monospace`,o.fillText(`RX / `+String(i).padStart(2,`0`),0,59),o.restore()}function ue(){let t=document.querySelector(`#qsl`),n=t.querySelector(`select`),r=t.querySelector(`input`),i=t.querySelector(`canvas`),a=t.querySelector(`#card-print`),o=t.querySelector(`#card-status`),s=B(),c=0,l=0,u=``,d=!1,f=new Map,p=new Date,m=[p.getFullYear(),p.getMonth()+1,p.getDate()].map(e=>String(e).padStart(2,`0`)).join(`.`);r.value=s.callsign;function h(){try{s.found={...B().found,...s.found},localStorage.setItem(z,JSON.stringify(s))}catch{}}n.replaceChildren(...se().map(e=>{let t=e===`base`?L.title:e===`dawn`?R.title+` · 晨间版`:I[e].title;return new Option(t,e)}));function g(){let t=++l;a.removeAttribute(`href`),a.setAttribute(`aria-disabled`,`true`),cancelAnimationFrame(c),d&&(c=requestAnimationFrame(async()=>{let c=n.value,d=c===`dawn`?R:c===`base`?L:{...I[c],note:s.found[c]||I[c].note};try{if(!f.has(d.image)){let t=new Image;t.src=e(d.image),f.set(d.image,t.decode().then(()=>t).catch(e=>{throw f.delete(d.image),e}))}let[n]=await Promise.all([f.get(d.image),document.fonts.ready]);if(t!==l)return;le(i,n,d,r.value,Object.keys(s.found).length,m),i.setAttribute(`aria-label`,d.title+`收听卡，听众：`+(r.value||`匿名听众`));let p=await new Promise(e=>i.toBlob(e,`image/png`));if(t!==l||!p)return;u&&URL.revokeObjectURL(u),u=URL.createObjectURL(p),a.href=u,a.download=`BACKYARD-FM-`+c+`.png`,a.removeAttribute(`aria-disabled`),o.textContent=`PNG · 1440 × 930`}catch{t===l&&(o.textContent=`底片未能载入，请切换底片或重新打开。`)}}))}n.onchange=g,r.oninput=()=>{s.callsign=r.value,h(),g()},a.onclick=e=>{a.hasAttribute(`href`)?o.textContent=`已准备好收听卡，图片可保存或打印。`:e.preventDefault()},window.addEventListener(`yard-find`,({detail:e})=>{e&&oe(e.id)&&typeof e.note==`string`&&!Object.hasOwn(s.found,e.id)&&(s.found[e.id]=e.note.slice(0,88),h(),g())}),window.addEventListener(`storage`,e=>{e.key===z&&(s=B(),document.activeElement!==r&&(r.value=s.callsign),g())}),new IntersectionObserver(([e])=>{d=e.isIntersecting,d&&g()},{rootMargin:`250px`}).observe(t)}function de(){let e=document.documentElement,t=document.querySelector(`.ex-cover`),n=document.querySelector(`.sitehead`),r=[t,...document.querySelectorAll(`[data-scroll-entry]`)].map(e=>({element:e,property:e===t?`--cover-exit`:`--entry`,top:0,height:0,value:0,applied:null})),i=matchMedia(`(prefers-reduced-motion: no-preference)`),a=!1,o=0,s=!0,c=0,l=0;function u(){o=0,s&&(c=e.clientHeight,l=n.offsetHeight);let i=window.scrollY;for(let e of r){let n=e.top-i;if(s||n<c+128&&n+e.height>-128){let t=e.element.getBoundingClientRect();n=t.top,e.top=i+n,e.height=t.height}let r=e.element===t?(l-n)/e.height:(.9*c-n)/(.5*c);e.value=Math.round(Math.max(0,Math.min(1,r))*1e3)/1e3}s=!1;for(let e of r)e.value!==e.applied&&(e.element.style.setProperty(e.property,e.value),e.applied=e.value)}function d(){a&&!o&&(o=requestAnimationFrame(u))}function f(){s=!0,d()}let p=new ResizeObserver(f);function m({matches:t}){if(a=t,e.classList.toggle(`scroll-edition`,a),a)s=!0,u(),p.observe(document.querySelector(`main`)),p.observe(n),window.addEventListener(`scroll`,d,{passive:!0}),window.addEventListener(`resize`,f),window.addEventListener(`pageshow`,f);else{cancelAnimationFrame(o),o=0,p.disconnect(),window.removeEventListener(`scroll`,d),window.removeEventListener(`resize`,f),window.removeEventListener(`pageshow`,f);for(let e of r)e.element.style.removeProperty(e.property),e.applied=null}}m(i),i.addEventListener(`change`,m)}var fe=`modulepreload`,pe=function(e,t){return new URL(e,t).href},me={},V={},he=function(e){return e.pathname.endsWith(`.css`)},ge=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},_e=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=pe(t,n);let r=s(t),i=he(r);return ge(me,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?V[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:fe,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete V[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(V[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},H=e=>document.querySelector(e),U=[{id:`honey`,name:`汉妮`,freq:`89.1`,color:`#adeced`,bio:`20 岁，颜值主播。缩小以后，她还是第一个掏出手机的人。`,lines:[[`radio-1`,`小雷，你那边有人吗？眨两下眼！`],[`radio-3`,`家人们，我们也被人养了！`]]},{id:`iris`,name:`艾瑞丝`,freq:`96.4`,color:`#c5b1e6`,bio:`22 岁，后院主人。她认得这里的每一盆花，甚至给螳螂起了名字。`,lines:[[`radio2-1`,`雷恩，你看见我养的螳螂了吗？`],[`radio2-3`,`……我头上？你怎么现在才说。`]]},{id:`wren`,name:`雷恩`,freq:`103.7`,color:`#c8fa4c`,bio:`20 岁，女校王子。嘴上嫌你碍事，经过狗屋时却会走在你前面。`,lines:[[`welcome-1`,`喂，玻璃外面那个。再靠近一点。`],[`welcome-2`,`嗯。这个距离，刚好能戳回去。`],[`poke-2`,`看够了？……那换我看你。`],[`dance-1`,`这首我只会副歌。你别数拍子。`],[`roof-1`,`上来。天线旁边，看晚霞不用投币。`]]}],W=2,G=0,K=0,q=null,J=!1,Y=new Audio,X=H(`#broadcast`),Z=H(`#talk`),ve=[...document.querySelectorAll(`.portrait`)];function ye(e){W=e;let t=U[e];ve.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(e===n))),H(`#freq`).textContent=`FM `+t.freq,H(`.dial-scale i`).style.left=[12,46,80][e]+`%`,H(`#connect-label`).textContent=`接通`+t.name,H(`#signal-line`).textContent=`“`+t.lines[0][1]+`”`}ve.forEach((e,t)=>e.onclick=()=>ye(t));for(let e of[4,11,6,18,12,23,9,15,25,14,8,21,16,6,13,4]){let t=document.createElement(`i`);t.style.height=e+`px`,H(`.wave`).append(t)}function Q(){if(!X.open||Z.disabled)return;if(q){Y.pause(),q.act({sound:!J});return}let t=U[W],[n,r]=t.lines[K++%t.lines.length];H(`#line`).textContent=r,Y.pause(),J||(Y.src=e((W===2?`live/`:`voice/`)+n+`.wav`),Y.play().catch(()=>{}))}async function be(){window.dispatchEvent(new CustomEvent(`yard-audio`,{detail:{source:`radio`}}));let t=++G,n=U[W],r=W===2;if(K=0,H(`#call-freq`).textContent=`FM `+n.freq+`  //  `+n.name,H(`#caller`).textContent=n.id.toUpperCase(),H(`#bio`).textContent=n.bio,H(`#stage`).style.setProperty(`--station`,n.color),H(`#standin`).src=e(`print/`+n.id+`-body.webp`),H(`#standin`).alt=n.name+`全身造型`,H(`#line`).textContent=n.lines[0][1],H(`#frame-tag`).textContent=`CH.0`+(W+1)+` / `+(r?`正在接收三维影像…`:`角色电台`),Z.textContent=`再听一句 →`,Z.disabled=!1,X.showModal(),!r)Q();else{Q();try{let{startLive:e}=await _e(async()=>{let{startLive:e}=await import(`./live-BIsVXAD8.js`);return{startLive:e}},[],import.meta.url);if(t!==G||!X.open)return;let n=await e(H(`#scene`),e=>{H(`#line`).textContent=e});if(t!==G||!X.open){n.dispose();return}q=n,q.setLineIndex(K),H(`#frame-tag`).textContent=`LIVE 3D / 点击雷恩`,H(`#scene`).style.cursor=`pointer`,Z.textContent=`呼叫雷恩 →`}catch{t===G&&X.open&&(H(`#frame-tag`).textContent=`声音频道 / 三维影像离线`)}}}H(`#connect`).onclick=be,Z.onclick=Q,H(`#scene`).onclick=()=>{q&&Q()},H(`#mute`).onclick=()=>{J=!J,Y.muted=J,q?.setMuted(J),H(`#mute`).textContent=J?`声音关闭`:`声音开启`,H(`#mute`).setAttribute(`aria-pressed`,String(J))},X.addEventListener(`close`,()=>{G++,Y.pause(),q?.dispose(),q=null,H(`#scene`).style.cursor=``}),document.querySelectorAll(`#broadcast, #letter`).forEach(e=>{e.querySelector(`.close`).onclick=()=>e.close(),e.addEventListener(`click`,t=>{let n=e.getBoundingClientRect();t.target===e&&(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&e.close()})}),H(`#reply`).onclick=()=>{H(`#copy-state`).textContent=``,H(`#letter`).showModal(),H(`#draft`).focus()},H(`#copy`).onclick=async()=>{let e=H(`#draft`);if(!e.value.trim())H(`#copy-state`).textContent=`先写一句你想说的话。`,e.focus();else try{await navigator.clipboard.writeText(e.value),H(`#copy-state`).textContent=`已复制，可以发给邀请人了。`}catch{e.focus(),e.select(),H(`#copy-state`).textContent=`已选中回信，请使用系统复制。`}},ue(),w(),D(),ae(),n(),o(),u(),d(),p(),_(),de(),document.querySelector(`[data-call-wren]`).onclick=()=>{ye(2),be()};var $=H(`.contents`);document.addEventListener(`click`,e=>{(!$.contains(e.target)||e.target.closest(`.contents a`))&&($.open=!1)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&$.open&&($.open=!1,$.querySelector(`summary`).focus())});export{e as t};