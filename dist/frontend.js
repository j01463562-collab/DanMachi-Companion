// DanMachi Companion 1.1.0 for Lumiverse. Built from index.js and the files beside it.
const __OPT = {"id":"danmachi_companion","name":"DanMachi Companion","short":"DanMachi","about":"Bars, map, people and monsters for the DanMachi world card","words":["danmachi","orario","dungeon","map"],"icon":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 21V9l3-3 3 3V5l2-2 2 2v4l3-3 3 3v12zM10 21v-5h4v5\"/></svg>","parts":"#danmachi-companion,.dc-overlay","backend":false,"below":false};

// c:css
var css_default = `/* DanMachi Companion */
.dc-card, .dc-overlay, .dc-strip { --ink: #f3ecdc; --soft: #b9ad96; --rose: #f0c96a; --line: rgba(222, 184, 104, .32); --bg: #14141c; font-family: inherit; box-sizing: border-box; }
.dc-card *, .dc-overlay *, .dc-strip * { box-sizing: border-box; }
.dc-card button, .dc-overlay button, .dc-strip { font: inherit; color: inherit; background: none; border: 0; margin: 0; padding: 0; cursor: pointer; text-align: inherit; }
.dc-card :focus-visible, .dc-overlay :focus-visible, .dc-strip:focus-visible { outline: 2px solid var(--rose); outline-offset: 2px; }

.dc-card { position: fixed; right: 12px; top: 58px; z-index: 3000; width: min(348px, calc(100vw - 16px)); max-height: calc(100dvh - 130px); display: flex; flex-direction: column; overflow: hidden; border-radius: 18px; border: 1px solid var(--line); background: linear-gradient(170deg, #23201d, var(--bg) 60%, #101a2a); color: var(--ink); box-shadow: 0 12px 36px rgba(0, 0, 0, .5); font-size: 14px; line-height: 1.35; }
.dc-card[hidden] { display: none; }

/* place picture */
.dc-hero { position: relative; flex: none; height: 206px; overflow: hidden; background: #1d1b1c; }
.dc-pic { width: 100%; height: 100%; object-fit: cover; display: block; }
.dc-pic.new { animation: dcIn .5s ease; }
.dc-pic.dim { filter: brightness(.45) saturate(.8) hue-rotate(12deg); }
@keyframes dcIn { from { opacity: 0; } }
.dc-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(12, 11, 14, .5), transparent 34%, transparent 42%, rgba(12, 11, 14, .92)); }
.dc-top { position: absolute; inset: 0 0 auto; padding: 8px; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; cursor: grab; touch-action: none; }
.dc-chip { font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 99px; background: rgba(18, 16, 14, .72); max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dc-btns { display: flex; gap: 4px; }
.dc-card .dc-btns button { width: 28px; height: 28px; border-radius: 50%; background: rgba(18, 16, 14, .72); text-align: center; line-height: 28px; font-size: 15px; }
.dc-card .dc-btns button:hover, .dc-card .dc-nav:hover { background: rgba(240, 201, 106, .6); }
.dc-card .dc-nav { position: absolute; top: 62px; width: 28px; height: 36px; text-align: center; font-size: 20px; border-radius: 8px; background: rgba(18, 16, 14, .5); }
.dc-nav.l { left: 6px; } .dc-nav.r { right: 6px; }
.dc-count { position: absolute; top: 40px; left: 12px; font-size: 11px; padding: 1px 7px; border-radius: 99px; background: rgba(18, 16, 14, .6); }
.dc-where { position: absolute; left: 12px; right: 118px; bottom: 10px; text-shadow: 0 1px 4px #000; }
.dc-title { font-size: 17px; font-weight: 700; line-height: 1.2; text-wrap: balance; }
.dc-crumb { font-size: 12px; color: #e0d6c2; margin-top: 2px; }

/* maps */
.dc-card .dc-mini { position: absolute; right: 10px; bottom: 10px; width: 100px; height: 112px; border-radius: 14px; overflow: hidden; border: 2px solid rgba(255, 255, 255, .85); box-shadow: 0 3px 12px rgba(0, 0, 0, .5); }
.dc-mini-in { position: absolute; display: block; }
.dc-mini-in img { position: absolute; inset: 0; width: 100%; height: 100%; }
.dc-mini.e img, .dc-stagein > img.e { filter: sepia(.35) saturate(1.25) brightness(.93); }
.dc-mini.n img, .dc-stagein > img.n { filter: brightness(.55) saturate(.85) hue-rotate(14deg); }
.dc-dot { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #ff5a3c; border: 2.5px solid #fff; box-shadow: 0 0 10px 3px rgba(255, 90, 60, .8); pointer-events: none; }
.dc-dot::after { content: ""; position: absolute; inset: -10px; border-radius: 50%; border: 2px solid #ff5a3c; animation: dcRing 1.8s ease-out infinite; }
@keyframes dcRing { from { transform: scale(.35); opacity: 1; } to { transform: scale(1.25); opacity: 0; } }
.dc-route { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.dc-route line { stroke: #ff5a3c; stroke-width: 4px; stroke-dasharray: 9 7; vector-effect: non-scaling-stroke; }
.dc-end { position: absolute; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #fff; border: 2px solid #ff5a3c; pointer-events: none; }

/* people */
.dc-body { overflow-y: auto; padding: 4px 12px 14px; overscroll-behavior: contain; scrollbar-width: thin; }
.dc-body h4 { margin: 12px 0 6px; font-size: 13px; font-weight: 700; color: #f2d490; }
.dc-body h4 span, .dc-others summary span { color: var(--soft); font-weight: 500; margin-left: 4px; }
.dc-empty { margin: 4px 0; font-size: 12.5px; color: var(--soft); }
.dc-face { flex: none; display: inline-block; width: 38px; height: 38px; border-radius: 50%; overflow: hidden; border: 2px solid var(--c); background: #2a2620; }
.dc-face img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 0; }
.dc-noart { display: inline-flex; align-items: center; justify-content: center; font-size: 17px; background: radial-gradient(circle at 35% 25%, color-mix(in srgb, var(--c) 55%, #fff), color-mix(in srgb, var(--c) 55%, #2a2620)); }
.dc-card .dc-row { display: flex; align-items: center; gap: 9px; width: 100%; padding: 5px 6px; border-radius: 12px; min-width: 0; }
.dc-row:hover, .dc-person:not(:disabled):hover { background: rgba(255, 255, 255, .06); }
.dc-row.big { background: linear-gradient(90deg, color-mix(in srgb, var(--c) 17%, transparent), transparent); margin-bottom: 5px; padding: 7px 8px; }
.dc-row.big .dc-face { width: 58px; height: 58px; }
.dc-rowtext { flex: 1; min-width: 0; display: block; }
.dc-line { display: flex; align-items: baseline; gap: 6px; }
.dc-name { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dc-num { margin-left: auto; font-weight: 700; font-variant-numeric: tabular-nums; color: color-mix(in srgb, var(--c) 70%, #fff); }
.dc-stage { font-size: 11.5px; color: var(--soft); display: block; }
.dc-row:not(.big) .dc-stage { font-size: 11px; }
.dc-d { font-size: 11px; white-space: nowrap; } .dc-d.up { color: #ff9dbd; } .dc-d.down { color: #93b7ee; }
.dc-bar { position: relative; display: block; height: 7px; margin: 5px 0 4px; border-radius: 9px; background: rgba(255, 255, 255, .13); }
.dc-bar i { position: absolute; inset: 0 auto 0 0; border-radius: 9px; background: linear-gradient(90deg, var(--c), #ff6f9d); transition: width .6s ease; }

.dc-row:not(.big) .dc-bar { height: 5px; margin: 4px 0 3px; } .dc-row:not(.big) 
.dc-bar-none { background: repeating-linear-gradient(90deg, rgba(255, 255, 255, .16) 0 4px, transparent 4px 8px); }
.dc-row.unmet .dc-face { filter: grayscale(.9) brightness(.65); } .dc-row.unmet .dc-name, .dc-row.unmet .dc-num { color: var(--soft); }
.dc-row.full .dc-bar i { background: linear-gradient(90deg, #ff6f9d, #ffd1e0, #ff6f9d); }
.dc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 6px; margin: 0 -4px; }
.dc-people { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
.dc-card .dc-person { display: flex; flex-direction: column; align-items: center; gap: 3px; width: 62px; padding: 4px 2px; border-radius: 10px; font-size: 11px; color: var(--soft); text-align: center; overflow-wrap: anywhere; }
.dc-others { margin-top: 12px; border-top: 1px solid var(--line); padding-top: 8px; } .dc-others summary { cursor: pointer; font-size: 13px; color: #f2d490; font-weight: 700; }
.dc-card .dc-back { font-size: 12.5px; color: #f2d490; padding: 7px 0; }
.dc-card .dc-link { display: inline-block; font-size: 13px; padding: 6px 12px; margin: 6px 0; border-radius: 99px; border: 1px solid var(--line); }
.dc-link:hover { background: rgba(240, 201, 106, .18); } .dc-link:disabled { opacity: .5; }

/* one person */
.dc-big { position: relative; margin: 2px auto 10px; width: 100%; text-align: center; }
.dc-face.xl { width: 210px; height: 210px; border-radius: 20px; border-width: 3px; font-size: 80px; }
.dc-big .dc-nav { top: 88px; }
.dc-sheet { text-align: center; } .dc-sheet .dc-back { display: block; }
.dc-sheetmeter { margin: 12px 0 0; text-align: left; } .dc-sheet h4 { text-align: left; }
.dc-chart { width: 100%; display: block; } .dc-chart polygon { fill: color-mix(in srgb, var(--c) 18%, transparent); } .dc-chart polyline { fill: none; stroke: var(--c); stroke-width: 2.2; stroke-linejoin: round; } .dc-chart circle { fill: #ff6f9d; }
.dc-moves { list-style: none; margin: 6px 0 0; padding: 0; font-size: 12.5px; } .dc-card .dc-moves button { display: flex; justify-content: space-between; gap: 8px; width: 100%; padding: 4px 6px; border-radius: 6px; } .dc-moves button:hover { background: rgba(255, 255, 255, .06); } .dc-moves span { color: var(--soft); }

/* settings */
.dc-settings label { display: flex; gap: 9px; align-items: flex-start; margin: 8px 0; cursor: pointer; } .dc-settings small { display: block; color: var(--soft); font-size: 12px; }
.dc-settings select { width: 100%; margin: 4px 0; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--line); background: #1d1b1c; color: var(--ink); font: inherit; font-size: 13px; } .dc-settings .dc-sel { display: block; }

/* small bar */
.dc-card.folded { width: auto; max-width: calc(100vw - 16px); border-radius: 99px; }
.dc-pill { display: flex; align-items: center; gap: 8px; padding: 5px 6px; cursor: grab; touch-action: none; }
.dc-pill > img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; }
.dc-pilltext { font-weight: 650; font-size: 13px; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dc-mini-m { display: flex; align-items: center; gap: 3px; font-size: 12px; } .dc-mini-m .dc-face { width: 30px; height: 30px; font-size: 14px; } .dc-mini-m b { color: #ff9dbd; }
.dc-card .dc-pill > button { width: 32px; height: 32px; flex: none; border-radius: 50%; background: rgba(240, 201, 106, .25); text-align: center; font-size: 18px; line-height: 32px; }

/* big map */
.dc-overlay { position: fixed; inset: 0; width: 100vw; height: 100dvh; z-index: 4000; display: flex; align-items: center; justify-content: center; padding: 10px; background: rgba(8, 8, 12, .84); color: var(--ink); font-size: 14px; }
.dc-mapcard { width: min(1080px, 100%, calc((100dvh - 210px) * 1.4545)); min-width: min(340px, 100%); max-height: 100%; display: flex; flex-direction: column; overflow: hidden; border-radius: 18px; border: 1px solid var(--line); background: linear-gradient(170deg, #23201d, var(--bg)); }
.dc-maphead { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; }
.dc-tabs { display: flex; gap: 4px; flex-wrap: wrap; } .dc-overlay .dc-tabs button, .dc-overlay .dc-same button { padding: 5px 12px; border-radius: 99px; font-size: 13px; } .dc-overlay .dc-tabs .on, .dc-overlay .dc-same .on { background: rgba(240, 201, 106, .28); }
.dc-overlay .dc-x { width: 34px; height: 34px; font-size: 22px; text-align: center; }
.dc-stagebox { position: relative; overflow: hidden; flex: 0 1 auto; min-height: 0; touch-action: none; cursor: grab; }
.dc-stagein { position: relative; width: 100%; transform-origin: 0 0; --k: 1; }
.dc-stagein > img { width: 100%; height: 100%; display: block; }
.dc-overlay .dc-pin { position: absolute; width: 26px; height: 26px; margin: -13px 0 0 -13px; transform: scale(calc(1 / var(--k))); }
.dc-pin i { position: absolute; left: 6px; top: 6px; width: 14px; height: 14px; border-radius: 50%; background: #a8742c; border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0, 0, 0, .5); }
.dc-pin span { position: absolute; left: 23px; top: 3px; white-space: nowrap; font-size: 12px; font-weight: 650; padding: 1px 7px; border-radius: 99px; background: rgba(26, 22, 16, .82); display: none; }
.dc-pin:hover, .dc-pin.on, .dc-pin.now { z-index: 3; }
.dc-pin.key span, .near .dc-pin span, .dc-pin:hover span, .dc-pin.on span, .dc-pin.now span { display: block; } .dc-pin.on i { background: #ffb347; } .dc-pin.now i { opacity: 0; }
.dc-dot.big { width: 18px; height: 18px; margin: -9px 0 0 -9px; transform: scale(calc(1 / var(--k))); }
.dc-stagein .dc-end { transform: scale(calc(1 / var(--k))); }
.dc-zoom { position: absolute; right: 10px; bottom: 10px; display: grid; gap: 5px; } .dc-overlay .dc-zoom button { width: 34px; height: 34px; border-radius: 10px; background: rgba(26, 22, 16, .85); text-align: center; font-size: 18px; }
.dc-mapfoot { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; padding: 10px 12px; } .dc-mapfoot p { margin: 0; color: var(--soft); font-size: 13px; }
.dc-gal { display: flex; gap: 6px; overflow-x: auto; max-width: 100%; } .dc-gal img { height: 84px; border-radius: 10px; } .dc-same { display: flex; flex-wrap: wrap; gap: 2px; margin-top: 3px; }

/* in the chat */
:is(.mes, .lumi-slot) .dc-strip { display: flex; align-items: center; gap: 9px; width: 100%; margin: 4px 0 8px; padding: 4px 8px 4px 4px; border-radius: 12px; border: 1px solid var(--line); background: linear-gradient(90deg, rgba(240, 201, 106, .13), transparent); font-size: 13px; }
.dc-strip > img { width: 64px; height: 38px; object-fit: cover; border-radius: 9px; } .dc-faces { margin-left: auto; display: flex; } .dc-faces .dc-face { width: 32px; height: 32px; margin-left: -7px; font-size: 14px; }
@media (max-width: 700px) { .dc-card { top: 48px; right: 8px; max-height: calc(100dvh - 150px); } .dc-hero { height: 170px; } .dc-hero .dc-nav.r { top: 44px; } .dc-stagein:not(.near) .dc-pin.key:not(.on, .now, :hover) span { display: none; } .dc-gal img { height: 60px; } }
@media (prefers-reduced-motion: reduce) { .dc-card *, .dc-overlay * { animation: none !important; transition: none !important; } }
.dc-wear { list-style: none; margin: 4px 0 8px; padding: 0; display: grid; gap: 8px; }
.dc-wear li { display: flex; gap: 9px; align-items: flex-start; font-size: 12px; line-height: 1.45; }
.dc-wear .dc-face { width: 52px; height: 52px; border-radius: 12px; }
.dc-wear b { display: block; font-size: 11px; opacity: .75; }
.dc-wear li.now b { color: var(--c); opacity: 1; }
.dc-wear li > span:last-child { text-align: left; }

/* you */
.dc-me { margin: 10px 0 4px; padding: 10px 11px; border-radius: 14px; border: 1px solid var(--line); background: linear-gradient(165deg, rgba(240, 201, 106, .1), rgba(255, 255, 255, .02)); }
.dc-who { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; } .dc-id { flex: 1; min-width: 0; } .dc-id .dc-title { overflow-wrap: anywhere; }
.dc-face.big { width: 62px; height: 62px; border-radius: 14px; display: block; } .dc-card .dc-mebtn { flex: none; }
.dc-face img { object-position: 50% 18%; }
.dc-sub { font-size: 12.5px; color: var(--soft); }
.dc-lv { flex: none; min-width: 58px; text-align: center; padding: 4px 8px 5px; border-radius: 12px; border: 1px solid #c79a45; background: linear-gradient(180deg, #4a3818, #2a2113); color: #ffe3a0; line-height: 1; } .dc-lv small { display: block; font-size: 9.5px; letter-spacing: 1px; } .dc-lv b { font-size: 27px; font-variant-numeric: tabular-nums; } .dc-lv em { display: block; font-size: 10px; font-style: normal; color: #9ff0a8; }
.dc-vital { margin: 6px 0; } .dc-vital .dc-line { gap: 7px; font-size: 13px; } .dc-lab { font-weight: 700; } .dc-word { color: var(--soft); font-size: 12px; margin-left: auto; } .dc-vital .dc-num { margin-left: 0; color: var(--ink); min-width: 38px; text-align: right; } .dc-vital.ex .dc-line .dc-d, .dc-vital .dc-lab + .dc-num { margin-left: auto; } .dc-vital.ex .dc-d + .dc-num { margin-left: 0; } .dc-vital.ex .dc-lab + .dc-num { margin-left: auto; }
.dc-d.up { color: #8fe39a; } .dc-d.down { color: #ff9a86; }
.dc-bar { height: 11px; margin: 3px 0 0; overflow: hidden; border: 1px solid rgba(0, 0, 0, .5); background: rgba(255, 255, 255, .1); }
.dc-vital.hp i, .dc-mini-bar.hp i { background: linear-gradient(90deg, #c22f2f, #ff6a50); } .dc-vital.mind i, .dc-mini-bar.mind i { background: linear-gradient(90deg, #2f62c4, #62b4ff); } .dc-vital.ex i, .dc-mini-bar.ex i { background: linear-gradient(90deg, #b5802a, #ffe08a); }
.dc-bar u { position: absolute; left: 80%; top: 0; bottom: 0; width: 2px; background: #fff; opacity: .75; } .dc-bar u.on { background: #8fe39a; opacity: 1; }
.dc-note { margin: 5px 0 0; font-size: 12px; color: #e9d6a6; }
.dc-stats { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; margin-top: 9px; } .dc-stats > div { text-align: center; padding: 5px 2px 4px; border-radius: 9px; background: rgba(0, 0, 0, .25); } .dc-stats span { display: block; font-size: 10px; color: var(--soft); } .dc-stats b { font-size: 18px; line-height: 1.15; } .dc-stats small { font-size: 10.5px; color: var(--soft); font-variant-numeric: tabular-nums; } .dc-stats i { display: block; height: 3px; margin: 2px 5px; border-radius: 3px; background: rgba(255, 255, 255, .12); overflow: hidden; } .dc-stats i i { margin: 0; background: #f0c96a; }
.gS { color: #ffd34d; } .gA { color: #ff9d5c; } .gB { color: #e58fff; } .gC { color: #8fb6ff; } .gD { color: #7fe0c0; } .gE { color: #a8e08a; } .gF, .gG { color: #dcd3bd; } .gH, .gI { color: #a69c88; }
.dc-tags, .dc-gear, .dc-facts { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; } .dc-tags span, .dc-gear span, .dc-facts span { font-size: 11.5px; padding: 2px 8px; border-radius: 99px; background: rgba(255, 255, 255, .08); } .dc-tags .bad { background: rgba(226, 70, 56, .35); } .dc-tags .mid { background: rgba(226, 160, 56, .28); } .dc-facts { justify-content: center; }
.dc-mini-bar { display: block; height: 5px; margin-top: 4px; border-radius: 5px; background: rgba(255, 255, 255, .13); overflow: hidden; } .dc-mini-bar i { display: block; height: 100%; border-radius: 5px; }
.dc-party { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 6px; } .dc-lvs { margin-left: auto; font-size: 11.5px; font-weight: 700; color: #f2d490; white-space: nowrap; }
.dc-people.here .dc-person { width: 72px; } .dc-people.here .dc-face { width: 56px; height: 56px; border-radius: 14px; }
.dc-info { margin: 6px 0 0; font-size: 12.5px; line-height: 1.45; } .dc-info dt { font-weight: 700; color: #f2d490; font-size: 11.5px; margin-top: 5px; } .dc-info dd { margin: 0; color: #ded4c0; }
.dc-find { width: 100%; margin: 8px 0 4px; padding: 7px 10px; border-radius: 9px; border: 1px solid var(--line); background: #1d1b1c; color: var(--ink); font: inherit; font-size: 13px; }
.dc-arc { font-size: 11.5px; color: #f2d490; margin-top: 1px; text-shadow: 0 1px 4px #000; }
.dc-minitag { position: absolute; left: 0; right: 0; bottom: 0; text-align: center; font-size: 12px; font-weight: 700; color: #ffe3a0; background: rgba(12, 11, 14, .78); line-height: 17px; }
.dc-face.xl { width: 224px; height: 280px; } .dc-face.xl img { object-position: 50% 0; } .dc-big .dc-nav { top: 122px; } .dc-big .dc-count { top: auto; bottom: 8px; left: 50%; transform: translateX(-50%); }
.dc-left { text-align: left; } .dc-sheet .dc-others { text-align: left; }
.dc-wear .dc-face { width: 60px; height: 75px; } .dc-wear .dc-face img { object-position: 50% 0; }
.dc-powers { list-style: none; margin: 6px 0; padding: 0; display: grid; gap: 7px; font-size: 12.5px; line-height: 1.4; } .dc-powers small { margin-left: 7px; font-size: 10.5px; padding: 1px 7px; border-radius: 99px; background: rgba(98, 180, 255, .22); } .dc-powers small.K { background: rgba(240, 201, 106, .22); } .dc-powers small.C { background: rgba(226, 70, 56, .3); } .dc-powers span { display: block; color: #ded4c0; }
.dc-chart polygon { fill: rgba(240, 201, 106, .15); } .dc-chart polyline { stroke: #f0c96a; } .dc-chart circle { fill: #ffe08a; }
.dc-pillbars { width: 54px; } .dc-pillbars .dc-mini-bar { margin: 2px 0; }
/* map additions */
.dc-mapcard { width: min(1080px, 100%); } .dc-stagebox { height: calc(100dvh - 232px); flex: none; background: #0e0d12; }
.dc-dot b { display: none; } .dc-dot.big b { display: block; position: absolute; left: 20px; top: -4px; white-space: nowrap; font: 700 12.5px/18px system-ui, sans-serif; padding: 0 8px; border-radius: 99px; background: #ff5a3c; color: #fff; } .dc-dot.big { z-index: 5; }
.dc-pin.lft span { left: auto; right: 23px; } .dc-pin.lft { margin-left: -20px; } .dc-pin.street i { width: 10px; height: 10px; left: 8px; top: 8px; background: #6c7f95; }
.far .dc-pin:not(.on, .now, :hover) span { display: none; } .dc-pin.now span { display: none; }
.dc-seltext { flex: 1 1 300px; min-width: 0; } .dc-seltext p { max-height: 58px; overflow-y: auto; font-size: 12.5px; } .dc-here { flex-basis: 100%; }
.dc-mapfoot { min-height: 118px; align-content: flex-start; } .dc-gal { max-width: min(420px, 100%); }
.dc-striptext { display: grid; min-width: 90px; } .dc-striptext .dc-mini-bar { margin-top: 3px; width: 90px; }
@media (max-width: 700px) { .dc-overlay { padding: 0; } .dc-mapcard { height: 100%; border-radius: 0; } .dc-stagebox { height: auto; flex: 1 1 0; } .dc-seltext p { max-height: 36px; } .dc-hero { height: 184px; } .dc-gal img { height: 54px; } }
.dc-pin.key { z-index: 2; } .dc-pin.on, .dc-pin.now { z-index: 3; }
.dc-face.big.dc-noart, .dc-people.here .dc-noart { display: grid; place-items: center; font-size: 24px; }
.dc-overlay .dc-pin.now span { display: none; }

/* A window like any other: move it by its picture, pull an edge or a corner */
.dc-hero { cursor: grab; touch-action: none; } .dc-card.lw-moving .dc-hero { cursor: grabbing; }
.dc-card.sized .dc-hero { height: var(--hero); }
.dc-card.sized .dc-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.dc-card.sized .dc-body { flex: 1 1 auto; min-height: 0; }
.dc-maphead { cursor: grab; touch-action: none; }
.dc-mapcard { position: relative; box-shadow: 0 16px 50px rgba(0, 0, 0, .6); }
.dc-mapcard.sized .dc-stagebox { flex: 1 1 0; height: auto; }
@media (min-width: 701px) { .dc-overlay { background: none; pointer-events: none; } .dc-mapcard { pointer-events: auto; } }
@media (min-width: 701px) { .dc-mapcard .dc-maphead { padding-top: 17px; background-image: linear-gradient(var(--soft), var(--soft)); background-size: 54px 3px; background-position: center 6px; background-repeat: no-repeat; } }
`;

// c:app
function app_default(__B, __HERE) {
  (() => {
    var CAST = [
      { id: "bell_cranel", n: "Bell", f: "Bell Cranel", c: "#8fc4ff", fam: "Hestia Familia", r: "Human", lv: 5, al: ["bell", "cranel", "cranell", "rapi"] },
      { id: "hestia", n: "Hestia", f: "Hestia", c: "#8fc4ff", fam: "Hestia Familia", r: "Deity", lv: null, al: ["hestia"] },
      { id: "liliruca_arde", n: "Liliruca", f: "Liliruca Arde", c: "#8fc4ff", fam: "Soma Familia, later Hestia", r: "Pallum", lv: 2, al: ["lili", "liliruca", "lilly", "lilliluka", "arde"] },
      { id: "welf_crozzo", n: "Welf", f: "Welf Crozzo", c: "#8fc4ff", fam: "Hephaistos Familia, later Hestia", r: "Human", lv: 2, al: ["welf", "crozzo"] },
      { id: "mikoto_yamato", n: "Mikoto", f: "Mikoto Yamato", c: "#8fc4ff", fam: "Takemikazuchi Familia, later Hestia", r: "Human", lv: 2, al: ["mikoto", "yamato"] },
      { id: "haruhime_sanjouno", n: "Haruhime", f: "Haruhime Sanjouno", c: "#8fc4ff", fam: "Ishtar Familia, later Hestia", r: "Renard", lv: 2, al: ["haruhime", "sanjouno"] },
      { id: "aiz_wallenstein", n: "Aiz", f: "Aiz Wallenstein", c: "#ff9a5c", fam: "Loki Familia", r: "Human", lv: 6, al: ["aiz", "ais", "wallenstein", "kenki"] },
      { id: "lyu_leon", n: "Lyu", f: "Lyu Leon", c: "#8fc4ff", fam: "Astraea Familia, later Hestia", r: "Elf", lv: 6, al: ["lyu", "ryuu", "ryu", "lion"] },
      { id: "syr_flover", n: "Syr", f: "Syr Flover", c: "#d9c08a", fam: "Hostess of Fertility", r: "Human", lv: null, al: ["syr", "flover", "flova"] },
      { id: "freya", n: "Freya", f: "Freya", c: "#c9a6ff", fam: "Freya Familia", r: "Deity", lv: null, al: ["freya"] },
      { id: "eina_tulle", n: "Eina", f: "Eina Tulle", c: "#d9c08a", fam: "Guild", r: "Half Elf", lv: null, al: ["eina", "tulle"] },
      { id: "finn_deimne", n: "Finn", f: "Finn Deimne", c: "#ff9a5c", fam: "Loki Familia", r: "Pallum", lv: 7, al: ["finn", "fynn", "deimne", "braver"] },
      { id: "riveria_ljos_alf", n: "Riveria", f: "Riveria Ljos Alf", c: "#ff9a5c", fam: "Loki Familia", r: "High Elf", lv: 7, al: ["riveria", "reveria", "ljos"] },
      { id: "gareth_landrock", n: "Gareth", f: "Gareth Landrock", c: "#ff9a5c", fam: "Loki Familia", r: "Dwarf", lv: 7, al: ["gareth", "landrock"] },
      { id: "loki", n: "Loki", f: "Loki", c: "#ff9a5c", fam: "Loki Familia", r: "Deity", lv: null, al: ["loki"] },
      { id: "bete_loga", n: "Bete", f: "Bete Loga", c: "#ff9a5c", fam: "Loki Familia", r: "Werewolf", lv: 6, al: ["bete", "bate", "loga"] },
      { id: "tiona_hiryute", n: "Tiona", f: "Tiona Hiryute", c: "#ff9a5c", fam: "Loki Familia", r: "Amazoness", lv: 6, al: ["tiona"] },
      { id: "tione_hiryute", n: "Tione", f: "Tione Hiryute", c: "#ff9a5c", fam: "Loki Familia", r: "Amazoness", lv: 6, al: ["tione"] },
      { id: "lefiya_viridis", n: "Lefiya", f: "Lefiya Viridis", c: "#ff9a5c", fam: "Loki Familia", r: "Elf", lv: 4, al: ["lefiya", "viridis"] },
      { id: "hermes", n: "Hermes", f: "Hermes", c: "#ffd27a", fam: "Hermes Familia", r: "Deity", lv: null, al: ["hermes"] },
      { id: "asfi_al_andromeda", n: "Asfi", f: "Asfi Al Andromeda", c: "#ffd27a", fam: "Hermes Familia", r: "Human", lv: 4, al: ["asfi", "asufi", "andromeda", "perseus"] },
      { id: "aisha_belka", n: "Aisha", f: "Aisha Belka", c: "#ffd27a", fam: "Hermes Familia", r: "Amazoness", lv: 4, al: ["aisha", "belka"] },
      { id: "cassandra_ilion", n: "Cassandra", f: "Cassandra Ilion", c: "#7fc7e8", fam: "Miach Familia", r: "Human", lv: 3, al: ["cassandra", "ilion"] },
      { id: "filvis_challia", n: "Filvis", f: "Filvis Challia", c: "#b592e8", fam: "Dionysus Familia", r: "Elf", lv: null, al: ["filvis", "challia"] },
      { id: "ottar", n: "Ottar", f: "Ottar", c: "#c9a6ff", fam: "Freya Familia", r: "Boaz", lv: 7, al: ["ottar", "ottarl"] },
      { id: "wiene", n: "Wiene", f: "Wiene", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 5, al: ["wiene", "vienne"] },
      { id: "amid_teasanare", n: "Amid", f: "Amid Teasanare", c: "#e6eef7", fam: "Dian Cecht Familia", r: "Human", lv: 2, al: ["amid", "airmid", "teasanare"] },
      { id: "aina_rindol", n: "Aina", f: "Aina Rindol", c: "#d9c08a", fam: "High Elf Forest", r: "Elf", lv: null, al: ["aina"] },
      { id: "alicia_forestlight", n: "Alicia", f: "Alicia Forestlight", c: "#ff9a5c", fam: "Loki Familia", r: "Elf", lv: 4, al: ["alicia", "forestlight"] },
      { id: "albert_waldstein", n: "Albert", f: "Albert Waldstein", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["albert", "waldstein"] },
      { id: "alfia", n: "Alfia", f: "Alfia", c: "#d9c08a", fam: "Hera Familia", r: "Human", lv: 7, al: ["alfia"] },
      { id: "ardee_varma", n: "Ardee", f: "Ardee Varma", c: "#ffb347", fam: "Ganesha Familia", r: "Human", lv: 3, al: ["ardee", "adi"] },
      { id: "alf", n: "Alf", f: "Alf", c: "#d9c08a", fam: "Fianna Knights", r: "Pallum", lv: null, al: ["alf"] },
      { id: "anya_fromel", n: "Anya", f: "Anya Fromel", c: "#d9c08a", fam: "Hostess of Fertility", r: "Cat People", lv: 4, al: ["anya", "ahnya"] },
      { id: "apollo", n: "Apollo", f: "Apollo", c: "#ffb86b", fam: "Apollo Familia", r: "Deity", lv: null, al: ["apollo"] },
      { id: "allen_fromel", n: "Allen", f: "Allen Fromel", c: "#c9a6ff", fam: "Freya Familia", r: "Cat People", lv: 6, al: ["allen", "alan", "vana freya"] },
      { id: "ares", n: "Ares", f: "Ares", c: "#d9c08a", fam: "Rakia", r: "Deity", lv: null, al: ["ares"] },
      { id: "anakitty_autumn", n: "Anakitty", f: "Anakitty Autumn", c: "#ff9a5c", fam: "Loki Familia", r: "Cat People", lv: 5, al: ["anakitty", "aki", "autumn"] },
      { id: "aria", n: "Aria", f: "Aria", c: "#d9c08a", fam: "", r: "Spirit", lv: null, al: ["aria"] },
      { id: "alize_lovell", n: "Alize", f: "Alize Lovell", c: "#9fe0c4", fam: "Astraea Familia", r: "Human", lv: 4, al: ["alize", "alise", "alisse", "lovell"] },
      { id: "anna_claes", n: "Anna", f: "Anna Claes", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["anna"] },
      { id: "argana_kalif", n: "Argana", f: "Argana Kalif", c: "#ff7a7a", fam: "Kali Familia", r: "Amazoness", lv: 6, al: ["argana"] },
      { id: "bache_kalif", n: "Bache", f: "Bache Kalif", c: "#ff7a7a", fam: "Kali Familia", r: "Amazoness", lv: 6, al: ["bache"] },
      { id: "kali", n: "Kali", f: "Kali", c: "#ff7a7a", fam: "Kali Familia", r: "Deity", lv: null, al: ["kali"] },
      { id: "argonaut", n: "Argonaut", f: "Argonaut", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["argonaut"] },
      { id: "aphrodite", n: "Aphrodite", f: "Aphrodite", c: "#d9c08a", fam: "Aphrodite Familia", r: "Deity", lv: null, al: ["aphrodite"] },
      { id: "alkittiene_diondra", n: "Alkittiene", f: "Alkittiene Diondra", c: "#d9c08a", fam: "Cormac Kingdom", r: "Human", lv: null, al: ["alkittiene"] },
      { id: "alisa_larghast", n: "Alisa", f: "Alisa Larghast", c: "#d9c08a", fam: "School District", r: "Human", lv: null, al: ["alisa", "larghast"] },
      { id: "astraea", n: "Astraea", f: "Astraea", c: "#9fe0c4", fam: "Astraea Familia", r: "Deity", lv: null, al: ["astraea"] },
      { id: "asuka_kashima", n: "Asuka", f: "Asuka Kashima", c: "#c7a2e0", fam: "Takemikazuchi Familia", r: "Human", lv: 2, al: ["asuka"] },
      { id: "aruru", n: "Aruru", f: "Aruru", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 3, al: ["aruru", "arles"] },
      { id: "asterius", n: "Asterius", f: "Asterius", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 7, al: ["asterius", "asterios"] },
      { id: "artemis", n: "Artemis", f: "Artemis", c: "#d9c08a", fam: "Artemis Familia", r: "Deity", lv: null, al: ["artemis"] },
      { id: "aura_moriel", n: "Aura", f: "Aura Moriel", c: "#b592e8", fam: "Dionysus Familia", r: "Elf", lv: 2, al: ["aura", "moriel"] },
      { id: "ariadne_lakrios", n: "Ariadne", f: "Ariadne Lakrios", c: "#d9c08a", fam: "Lakrios", r: "Human", lv: null, al: ["ariadne"] },
      { id: "balder", n: "Balder", f: "Balder", c: "#d9c08a", fam: "School District", r: "Deity", lv: null, al: ["balder", "baldr"] },
      { id: "bors_elder", n: "Bors", f: "Bors Elder", c: "#d9c08a", fam: "Rivira", r: "Human", lv: 3, al: ["bors"] },
      { id: "bom_cornwall", n: "Bom", f: "Bom Cornwall", c: "#d9c08a", fam: "", r: "Spirit", lv: null, al: ["bom"] },
      { id: "caam", n: "Caam", f: "Caam", c: "#d9c08a", fam: "Edas Village", r: "Human", lv: null, al: ["caam", "cam"] },
      { id: "barca_perdix", n: "Barca", f: "Barca Perdix", c: "#d9c08a", fam: "Thanatos Familia", r: "Human", lv: 4, al: ["barca"] },
      { id: "belinda_altanetta", n: "Belinda", f: "Belinda Altanetta", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["belinda"] },
      { id: "chloe_rollo", n: "Chloe", f: "Chloe Rollo", c: "#d9c08a", fam: "Hostess of Fertility", r: "Cat People", lv: 4, al: ["chloe", "chloé", "lolo", "rollo"] },
      { id: "chandra_ihit", n: "Chandra", f: "Chandra Ihit", c: "#a7b8c9", fam: "Soma Familia", r: "Dwarf", lv: 2, al: ["chandra"] },
      { id: "kanu_belway", n: "Kanu", f: "Kanu Belway", c: "#a7b8c9", fam: "Soma Familia", r: "Raccoon", lv: 1, al: ["kanu", "canoe"] },
      { id: "cruz_bussell", n: "Cruz", f: "Cruz Bussell", c: "#ff9a5c", fam: "Loki Familia", r: "Chienthrope", lv: 4, al: ["cruz"] },
      { id: "clarice_boyd", n: "Clarice", f: "Clarice Boyd", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["clarice"] },
      { id: "daisy_kelly", n: "Daisy", f: "Daisy Kelly", c: "#d9c08a", fam: "", r: "Sheep", lv: 2, al: ["daisy"] },
      { id: "coco_collins", n: "Coco", f: "Coco Collins", c: "#a7b8c9", fam: "Soma Familia", r: "Pallum", lv: null, al: ["coco"] },
      { id: "the_first_crozzo", n: "Crozzo", f: "The first Crozzo", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["first crozzo"] },
      { id: "celty_srowa", n: "Celty", f: "Celty Srowa", c: "#9fe0c4", fam: "Astraea Familia", r: "Elf", lv: 3, al: ["celty"] },
      { id: "cole_kuster", n: "Cole", f: "Cole Kuster", c: "#d9c08a", fam: "School District", r: "Werewolf", lv: 2, al: ["cole", "kuster"] },
      { id: "cecil_blackliza", n: "Cecil", f: "Cecil Blackliza", c: "#9fe0c4", fam: "Astraea Familia", r: "Human", lv: 2, al: ["cecil", "blackliza"] },
      { id: "chris_elvia", n: "Chris", f: "Chris Elvia", c: "#d9c08a", fam: "School District", r: "Pallum", lv: 2, al: ["chris", "christia"] },
      { id: "corrupted_spirit", n: "Spirit", f: "Corrupted Spirit", c: "#d9c08a", fam: "Enyo", r: "Monsters", lv: null, al: ["corrupted spirit"] },
      { id: "daphne_lauros", n: "Daphne", f: "Daphne Lauros", c: "#7fc7e8", fam: "Miach Familia", r: "Human", lv: 3, al: ["daphne", "lauros"] },
      { id: "demeter", n: "Demeter", f: "Demeter", c: "#d9c08a", fam: "Demeter Familia", r: "Deity", lv: null, al: ["demeter"] },
      { id: "dionysus", n: "Dionysus", f: "Dionysus", c: "#b592e8", fam: "Dionysus Familia", r: "Deity", lv: null, al: ["dionysus", "dionysos"] },
      { id: "dian_cecht", n: "Dian", f: "Dian Cecht", c: "#e6eef7", fam: "Dian Cecht Familia", r: "Deity", lv: null, al: ["dian"] },
      { id: "demi_spirit", n: "Demi-Spirit", f: "Demi-Spirit", c: "#d9c08a", fam: "Enyo", r: "Monsters", lv: null, al: ["demi-spirit", "demi"] },
      { id: "dine", n: "Dine", f: "Dine", c: "#d9c08a", fam: "Fulland Howls", r: "Spirit", lv: null, al: ["dine"] },
      { id: "dormul_bolster", n: "Dormul", f: "Dormul Bolster", c: "#d9c08a", fam: "Magni Familia", r: "Dwarf", lv: 3, al: ["dormul"] },
      { id: "dix_perdix", n: "Dix", f: "Dix Perdix", c: "#d9c08a", fam: "Ikelos Familia", r: "Human", lv: 5, al: ["dix", "dyx"] },
      { id: "elfie_colette", n: "Elfie", f: "Elfie Colette", c: "#ff9a5c", fam: "Loki Familia", r: "Human", lv: 3, al: ["elfie", "elfy"] },
      { id: "emma_flores", n: "Emma", f: "Emma Flores", c: "#d9c08a", fam: "Player Familia", r: "Human", lv: 1, al: ["emma"] },
      { id: "enoch", n: "Enoch", f: "Enoch", c: "#d9c08a", fam: "Aeshma Familia", r: "Human", lv: null, al: ["enoch"] },
      { id: "elmina", n: "Elmina", f: "Elmina", c: "#d9c08a", fam: "Telskyura", r: "Amazoness", lv: null, al: ["elmina"] },
      { id: "epimetheus", n: "Epimetheus", f: "Epimetheus", c: "#d9c08a", fam: "Order of Prometheus", r: "Human", lv: null, al: ["epimetheus"] },
      { id: "fels", n: "Fels", f: "Fels", c: "#d9c08a", fam: "Ouranos", r: "", lv: 4, al: ["fels"] },
      { id: "falgar_batros", n: "Falgar", f: "Falgar Batros", c: "#ffd27a", fam: "Hermes Familia", r: "Weretiger", lv: 4, al: ["falgar"] },
      { id: "fia", n: "Fia", f: "Fia", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: null, al: ["fia", "fear"] },
      { id: "estelle_ward", n: "Estelle", f: "Estelle Ward", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["estelle"] },
      { id: "feena", n: "Feena", f: "Feena", c: "#d9c08a", fam: "", r: "Half Elf", lv: null, al: ["feena"] },
      { id: "erebus", n: "Erebus", f: "Erebus", c: "#d9c08a", fam: "Evilus", r: "Deity", lv: null, al: ["erebus", "eren"] },
      { id: "ganesha", n: "Ganesha", f: "Ganesha", c: "#ffb347", fam: "Ganesha Familia", r: "Deity", lv: null, al: ["ganesha"] },
      { id: "gedo_raish", n: "Gedo", f: "Gedo Raish", c: "#d9c08a", fam: "Unknown Familia", r: "Human", lv: 1, al: ["gedo", "ged"] },
      { id: "fina", n: "Fina", f: "Fina", c: "#d9c08a", fam: "Maria's Orphanage", r: "Chienthrope", lv: null, al: ["fina"] },
      { id: "ruu", n: "Ruu", f: "Ruu", c: "#d9c08a", fam: "Maria's Orphanage", r: "Half Elf", lv: null, al: ["ruu", "roux"] },
      { id: "lai", n: "Lai", f: "Lai", c: "#d9c08a", fam: "Maria's Orphanage", r: "Human", lv: null, al: ["lai", "rye"] },
      { id: "ford", n: "Ford", f: "Ford", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 5, al: ["ford", "four"] },
      { id: "gina_gwen", n: "Gina", f: "Gina Gwen", c: "#d9c08a", fam: "Player Familia", r: "Amazoness", lv: 1, al: ["gina"] },
      { id: "garms", n: "Garms", f: "Garms", c: "#d9c08a", fam: "", r: "Dwarf", lv: null, al: ["garms"] },
      { id: "fianna", n: "Fianna", f: "Fianna", c: "#d9c08a", fam: "Fianna Knights", r: "Pallum", lv: null, al: ["fianna"] },
      { id: "fulland_howls", n: "Fulland", f: "Fulland Howls", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["fulland"] },
      { id: "goibniu", n: "Goibniu", f: "Goibniu", c: "#b8b0a0", fam: "Goibniu Familia", r: "Deity", lv: null, al: ["goibniu"] },
      { id: "hedin_selland", n: "Hedin", f: "Hedin Selland", c: "#c9a6ff", fam: "Freya Familia", r: "Elf", lv: 6, al: ["hedin", "hildsleif", "selland"] },
      { id: "hogni_ragnar", n: "Hogni", f: "Hogni Ragnar", c: "#c9a6ff", fam: "Freya Familia", r: "Dark Elf", lv: 6, al: ["hogni", "hegni", "ragnar"] },
      { id: "alfrik_gulliver", n: "Alfrik", f: "Alfrik Gulliver", c: "#c9a6ff", fam: "Freya Familia", r: "Pallum", lv: 5, al: ["alfrik", "alfrigg", "gulliver", "dvalinn", "berling", "grer"] },
      { id: "hashana_dorlia", n: "Hashana", f: "Hashana Dorlia", c: "#ffb347", fam: "Ganesha Familia", r: "Human", lv: 4, al: ["hashana"] },
      { id: "gros", n: "Gros", f: "Gros", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 5, al: ["gros"] },
      { id: "gran", n: "Gran", f: "Gran", c: "#d9c08a", fam: "Ikelos Familia", r: "Human", lv: 4, al: ["gran"] },
      { id: "guile_india", n: "Guile", f: "Guile India", c: "#d9c08a", fam: "Ogma Familia", r: "Human", lv: 2, al: ["guile"] },
      { id: "gita_meyers", n: "Gita", f: "Gita Meyers", c: "#d9c08a", fam: "Player Familia", r: "Chienthrope", lv: 1, al: ["gita"] },
      { id: "kaguya_gojouno", n: "Kaguya", f: "Kaguya Gojouno", c: "#9fe0c4", fam: "Astraea Familia", r: "Human", lv: 4, al: ["kaguya", "gojouno"] },
      { id: "gregory", n: "Gregory", f: "Gregory", c: "#d9c08a", fam: "Aeshma Familia", r: "Human", lv: null, al: ["gregory"] },
      { id: "harmonia", n: "Harmonia", f: "Harmonia", c: "#d9c08a", fam: "Aphrodite Familia", r: "Human", lv: null, al: ["harmonia"] },
      { id: "hathor", n: "Hathor", f: "Hathor", c: "#d9c08a", fam: "Hathor Familia", r: "Deity", lv: null, al: ["hathor"] },
      { id: "hephaistos", n: "Hephaistos", f: "Hephaistos", c: "#ff7a6b", fam: "Hephaistos Familia", r: "Deity", lv: null, al: ["hephaistos", "hephaestus"] },
      { id: "hyacinthus_clio", n: "Hyacinthus", f: "Hyacinthus Clio", c: "#ffb86b", fam: "Apollo Familia", r: "Human", lv: 3, al: ["hyacinthus", "hyakinthos", "phoebus"] },
      { id: "chigusa_hitachi", n: "Chigusa", f: "Chigusa Hitachi", c: "#c7a2e0", fam: "Takemikazuchi Familia", r: "Human", lv: 2, al: ["chigusa", "hitachi"] },
      { id: "horn", n: "Horn", f: "Horn", c: "#c9a6ff", fam: "Freya Familia", r: "Human", lv: 2, al: ["horn", "hörn", "helun"] },
      { id: "heith_velvet", n: "Heith", f: "Heith Velvet", c: "#c9a6ff", fam: "Freya Familia", r: "Human", lv: 4, al: ["heith", "heithe", "heizu", "velvet"] },
      { id: "huey_claes", n: "Huey", f: "Huey Claes", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["huey"] },
      { id: "helga", n: "Helga", f: "Helga", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 3, al: ["helga"] },
      { id: "ishtar", n: "Ishtar", f: "Ishtar", c: "#ff8fc0", fam: "Ishtar Familia", r: "Deity", lv: null, al: ["ishtar"] },
      { id: "ibri_achaa", n: "Ibri", f: "Ibri Achaa", c: "#ffb347", fam: "Ganesha Familia", r: "Human", lv: null, al: ["ibri"] },
      { id: "ikelos", n: "Ikelos", f: "Ikelos", c: "#d9c08a", fam: "Ikelos Familia", r: "Deity", lv: null, al: ["ikelos"] },
      { id: "ilta_farna", n: "Ilta", f: "Ilta Farna", c: "#ffb347", fam: "Ganesha Familia", r: "Amazoness", lv: 5, al: ["ilta"] },
      { id: "iris_bennett", n: "Iris", f: "Iris Bennett", c: "#d9c08a", fam: "Player Familia", r: "Bulls", lv: 1, al: ["iris"] },
      { id: "jura_halmer", n: "Jura", f: "Jura Halmer", c: "#d9c08a", fam: "Rudra Familia", r: "Cat People", lv: null, al: ["jura", "harma"] },
      { id: "isabelle_brown", n: "Isabelle", f: "Isabelle Brown", c: "#d9c08a", fam: "Estelle Ward", r: "Elf", lv: null, al: ["isabelle"] },
      { id: "iglin_mars", n: "Iglin", f: "Iglin Mars", c: "#d9c08a", fam: "School District", r: "Dwarf", lv: 2, al: ["iglin"] },
      { id: "idun", n: "Idun", f: "Idun", c: "#d9c08a", fam: "School District", r: "Deity", lv: null, al: ["idun", "idunn"] },
      { id: "ouka_kashima", n: "Ouka", f: "Ouka Kashima", c: "#c7a2e0", fam: "Takemikazuchi Familia", r: "Human", lv: 2, al: ["ouka", "kashima"] },
      { id: "laurier_swall", n: "Laurier", f: "Laurier Swall", c: "#ffd27a", fam: "Hermes Familia", r: "Elf", lv: 2, al: ["laurier"] },
      { id: "lett", n: "Lett", f: "Lett", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 4, al: ["lett", "rett"] },
      { id: "lena_tully", n: "Lena", f: "Lena Tully", c: "#d9c08a", fam: "Hathor Familia", r: "Amazoness", lv: 3, al: ["lena", "tally", "tully"] },
      { id: "larfal_ljos_alf", n: "Larfal", f: "Larfal Ljos Alf", c: "#d9c08a", fam: "Alf's Royal Forest", r: "High Elf", lv: null, al: ["larfal"] },
      { id: "karen_morris", n: "Karen", f: "Karen Morris", c: "#d9c08a", fam: "Player Familia", r: "Human", lv: 1, al: ["karen"] },
      { id: "leo_diaz", n: "Leo", f: "Leo Diaz", c: "#d9c08a", fam: "Player Familia", r: "Human", lv: 1, al: ["leo"] },
      { id: "king_of_lakrios", n: "King", f: "King of Lakrios", c: "#d9c08a", fam: "Lakrios", r: "Human", lv: null, al: ["lakrios"] },
      { id: "laura", n: "Laura", f: "Laura", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 3, al: ["laura"] },
      { id: "lazar_diarmid", n: "Lazar", f: "Lazar Diarmid", c: "#d9c08a", fam: "Goll Knights", r: "Human", lv: null, al: ["lazar"] },
      { id: "leon_vardenburg", n: "Leon", f: "Leon Vardenburg", c: "#d9c08a", fam: "*School District", r: "Half-Dwarf", lv: 7, al: ["vardenburg", "verdenberg", "verdenburg", "leon"] },
      { id: "legi_gigi", n: "Legi", f: "Legi Gigi", c: "#d9c08a", fam: "School District", r: "Dark Elf", lv: 2, al: ["legi"] },
      { id: "runoa_faust", n: "Runoa", f: "Runoa Faust", c: "#d9c08a", fam: "Hostess of Fertility", r: "Human", lv: 4, al: ["runoa", "lunoire", "luna", "lunor", "faust"] },
      { id: "lulune_louie", n: "Lulune", f: "Lulune Louie", c: "#ffd27a", fam: "Hermes Familia", r: "Chienthrope", lv: 3, al: ["lulune"] },
      { id: "luan_espel", n: "Luan", f: "Luan Espel", c: "#d9c08a", fam: "Pallum's Hidden Tavern", r: "Pallum", lv: 1, al: ["luan"] },
      { id: "lissos", n: "Lissos", f: "Lissos", c: "#ffb86b", fam: "Apollo Familia", r: "Elf", lv: 2, al: ["lissos"] },
      { id: "luvis_lilix", n: "Luvis", f: "Luvis Lilix", c: "#d9c08a", fam: "Modi Familia", r: "Elf", lv: 3, al: ["luvis"] },
      { id: "leene_arshe", n: "Leene", f: "Leene Arshe", c: "#ff9a5c", fam: "Loki Familia", r: "Human", lv: 2, al: ["leene", "line", "rine"] },
      { id: "lido", n: "Lido", f: "Lido", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 5, al: ["lido", "lyd"] },
      { id: "love_silva", n: "Love", f: "Love Silva", c: "#d9c08a", fam: "Player Familia", r: "Cat People", lv: 1, al: ["silva"] },
      { id: "lucia_ramirez", n: "Lucia", f: "Lucia Ramirez", c: "#d9c08a", fam: "Player Familia", r: "Human", lv: 1, al: ["lucia"] },
      { id: "lyra", n: "Lyra", f: "Lyra", c: "#9fe0c4", fam: "Astraea Familia", r: "Pallum", lv: 3, al: ["lyra"] },
      { id: "lidari", n: "Lidari", f: "Lidari", c: "#d9c08a", fam: "Bheara Familia", r: "Human", lv: 4, al: ["lidari"] },
      { id: "luke_fowl", n: "Luke", f: "Luke Fowl", c: "#d9c08a", fam: "School District", r: "Human", lv: 3, al: ["luke", "fowl"] },
      { id: "lidith_caverna", n: "Lidith", f: "Lidith Caverna", c: "#d9c08a", fam: "", r: "", lv: null, al: ["lidith"] },
      { id: "miach", n: "Miach", f: "Miach", c: "#7fc7e8", fam: "Miach Familia", r: "Deity", lv: null, al: ["miach"] },
      { id: "mia_grand", n: "Mia", f: "Mia Grand", c: "#d9c08a", fam: "Hostess of Fertility", r: "Dwarf", lv: 6, al: ["mia", "mama"] },
      { id: "merrill_tear", n: "Merrill", f: "Merrill Tear", c: "#ffd27a", fam: "Hermes Familia", r: "Pallum", lv: 2, al: ["merrill", "meryl"] },
      { id: "marius_victrix_rakia", n: "Marius", f: "Marius Victrix Rakia", c: "#d9c08a", fam: "Rakia", r: "Human", lv: null, al: ["marius"] },
      { id: "maria_martel", n: "Maria", f: "Maria Martel", c: "#d9c08a", fam: "Maria's Orphanage", r: "Human", lv: null, al: ["maria"] },
      { id: "mari", n: "Mari", f: "Mari", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 2, al: ["mari", "marie"] },
      { id: "marco_powell", n: "Marco", f: "Marco Powell", c: "#b8b0a0", fam: "Goibniu Familia", r: "Half Dwarf", lv: null, al: ["marco"] },
      { id: "may", n: "May", f: "May", c: "#d9c08a", fam: "Hostess of Fertility", r: "Cat People", lv: null, al: ["may"] },
      { id: "maylia", n: "Maylia", f: "Maylia", c: "#d9c08a", fam: "Fianna Knights", r: "Pallum", lv: null, al: ["maylia"] },
      { id: "mililia_soltz", n: "Mililia", f: "Mililia Soltz", c: "#d9c08a", fam: "School District", r: "Elf", lv: 2, al: ["mililia", "soltz"] },
      { id: "nahza_erisuis", n: "Nahza", f: "Nahza Erisuis", c: "#7fc7e8", fam: "Miach Familia", r: "Chienthrope", lv: 3, al: ["nahza", "naza", "naaza", "erisuis"] },
      { id: "misha_flott", n: "Misha", f: "Misha Flott", c: "#d9c08a", fam: "Guild", r: "Human", lv: null, al: ["misha", "flott"] },
      { id: "olivas_act", n: "Olivas", f: "Olivas Act", c: "#d9c08a", fam: "Enyo", r: "Creature", lv: 3, al: ["olivas"] },
      { id: "mord_latro", n: "Mord", f: "Mord Latro", c: "#d9c08a", fam: "Ogma Familia", r: "Human", lv: 2, al: ["mord", "latro"] },
      { id: "narvi_roll", n: "Narvi", f: "Narvi Roll", c: "#ff9a5c", fam: "Loki Familia", r: "Human", lv: 4, al: ["narvi", "narfi", "narfy"] },
      { id: "nelly", n: "Nelly", f: "Nelly", c: "#ffd27a", fam: "Hermes Familia", r: "Human", lv: 2, al: ["nelly"] },
      { id: "njord", n: "Njord", f: "Njord", c: "#d9c08a", fam: "Njord Familia", r: "Deity", lv: null, al: ["njord", "nyord"] },
      { id: "orna", n: "Orna", f: "Orna", c: "#d9c08a", fam: "Lakrios", r: "Human", lv: null, al: ["orna", "olna"] },
      { id: "natalinoe_cladfield", n: "Natalinoe", f: "Natalinoe Cladfield", c: "#d9c08a", fam: "School District", r: "Human", lv: 3, al: ["natalinoe"] },
      { id: "nina_tulle", n: "Nina", f: "Nina Tulle", c: "#d9c08a", fam: "*Hestia Familia", r: "Half-Elf", lv: 2, al: ["nina"] },
      { id: "phryne_jamil", n: "Phryne", f: "Phryne Jamil", c: "#ff8fc0", fam: "Ishtar Familia", r: "Amazoness", lv: 5, al: ["phryne", "frunei"] },
      { id: "ouranos", n: "Ouranos", f: "Ouranos", c: "#d9c08a", fam: "Guild", r: "Deity", lv: null, al: ["ouranos", "uranus"] },
      { id: "penia", n: "Penia", f: "Penia", c: "#d9c08a", fam: "Daedalus Street", r: "Deity", lv: null, al: ["penia"] },
      { id: "oriana_drake", n: "Oriana", f: "Oriana Drake", c: "#d9c08a", fam: "Player Familia", r: "Human", lv: 2, al: ["oriana"] },
      { id: "primo_libera", n: "Primo", f: "Primo Libera", c: "#d9c08a", fam: "Player Familia", r: "Elf", lv: 1, al: ["primo"] },
      { id: "prometheus", n: "Prometheus", f: "Prometheus", c: "#d9c08a", fam: "Order of Prometheus", r: "Deity", lv: null, al: ["prometheus"] },
      { id: "raul_nord", n: "Raul", f: "Raul Nord", c: "#ff9a5c", fam: "Loki Familia", r: "Human", lv: 5, al: ["raul", "nord"] },
      { id: "revis", n: "Revis", f: "Revis", c: "#d9c08a", fam: "Enyo", r: "Creature", lv: null, al: ["revis", "levis"] },
      { id: "rakta", n: "Rakta", f: "Rakta", c: "#ff9a5c", fam: "Loki Familia", r: "Hume Bunny", lv: 3, al: ["rakta"] },
      { id: "rose_fannett", n: "Rose", f: "Rose Fannett", c: "#d9c08a", fam: "Guild", r: "Werewolf", lv: null, al: ["rose", "fannett"] },
      { id: "rei", n: "Rei", f: "Rei", c: "#8fd694", fam: "Xenos", r: "Xenos", lv: 5, al: ["rei", "ray"] },
      { id: "rehmer", n: "Rehmer", f: "Rehmer", c: "#d9c08a", fam: "Guild", r: "Chienthrope", lv: null, al: ["rehmer"] },
      { id: "rod", n: "Rod", f: "Rod", c: "#d9c08a", fam: "Njord Familia", r: "Human", lv: 2, al: ["rod"] },
      { id: "royman_mardeel", n: "Royman", f: "Royman Mardeel", c: "#d9c08a", fam: "Guild", r: "Elf", lv: null, al: ["royman"] },
      { id: "samira", n: "Samira", f: "Samira", c: "#d9c08a", fam: "Hathor Familia", r: "Amazoness", lv: 4, al: ["samira"] },
      { id: "scott_olds", n: "Scott", f: "Scott Olds", c: "#d9c08a", fam: "Ogma Familia", r: "Human", lv: 2, al: ["scott"] },
      { id: "shakti_varma", n: "Shakti", f: "Shakti Varma", c: "#ffb347", fam: "Ganesha Familia", r: "Human", lv: 5, al: ["shakti"] },
      { id: "rubato_ryan", n: "Rubato", f: "Rubato Ryan", c: "#d9c08a", fam: "Njord Familia", r: "Human", lv: 1, al: ["rubato"] },
      { id: "momiji_shinonome", n: "Momiji", f: "Momiji Shinonome", c: "#a7b8c9", fam: "Soma Familia", r: "Renard", lv: null, al: ["momiji"] },
      { id: "ryuulu", n: "Ryuulu", f: "Ryuulu", c: "#d9c08a", fam: "", r: "Elf", lv: null, al: ["ryuulu", "ryulu"] },
      { id: "soma", n: "Soma", f: "Soma", c: "#a7b8c9", fam: "Soma Familia", r: "Deity", lv: null, al: ["soma"] },
      { id: "sophie", n: "Sophie", f: "Sophie", c: "#d9c08a", fam: "Guild", r: "Elf", lv: null, al: ["sophie", "sofi"] },
      { id: "sophia_flores", n: "Sophia", f: "Sophia Flores", c: "#d9c08a", fam: "", r: "Human", lv: null, al: ["sophia"] },
      { id: "suu_lotti", n: "Suu", f: "Suu Lotti", c: "#d9c08a", fam: "", r: "Human", lv: 2, al: ["suu"] },
      { id: "takemikazuchi", n: "Takemikazuchi", f: "Takemikazuchi", c: "#c7a2e0", fam: "Takemikazuchi Familia", r: "Deity", lv: null, al: ["takemikazuchi", "také", "take"] },
      { id: "tammuz_belili", n: "Tammuz", f: "Tammuz Belili", c: "#c9a6ff", fam: "Freya Familia", r: "Human", lv: 4, al: ["tammuz"] },
      { id: "thane", n: "Thane", f: "Thane", c: "#ffd27a", fam: "Hermes Familia", r: "Elf", lv: null, al: ["thane"] },
      { id: "ted", n: "Ted", f: "Ted", c: "#d9c08a", fam: "Grand Casino El Dorado Resort", r: "Dwarf", lv: null, al: ["terry", "ted"] },
      { id: "thanatos", n: "Thanatos", f: "Thanatos", c: "#d9c08a", fam: "Thanatos Familia", r: "Deity", lv: null, al: ["thanatos"] },
      { id: "talvi", n: "Talvi", f: "Talvi", c: "#d9c08a", fam: "Bheara Familia", r: "", lv: 1, al: ["talvi"] },
      { id: "tsubaki_collbrande", n: "Tsubaki", f: "Tsubaki Collbrande", c: "#ff7a6b", fam: "Hephaistos Familia", r: "Half Dwarf", lv: 5, al: ["tsubaki", "collbrande"] },
      { id: "valletta_grede", n: "Valletta", f: "Valletta Grede", c: "#d9c08a", fam: "Thanatos Familia", r: "Human", lv: 5, al: ["valletta"] },
      { id: "kaede_tsukinokami", n: "Kaede", f: "Kaede Tsukinokami", c: "#a7b8c9", fam: "Soma Familia", r: "Hume Bunny", lv: null, al: ["kaede"] },
      { id: "uskari", n: "Uskari", f: "Uskari", c: "#d9c08a", fam: "Bheara Familia", r: "Elf", lv: 4, al: ["uskari"] },
      { id: "van", n: "Van", f: "Van", c: "#c9a6ff", fam: "Freya Familia", r: "Half Pallum", lv: 4, al: ["van"] },
      { id: "zanis_lustra", n: "Zanis", f: "Zanis Lustra", c: "#a7b8c9", fam: "Soma Familia", r: "Human", lv: 2, al: ["zanis", "zanisu", "lustra"] },
      { id: "zeus", n: "Zeus", f: "Zeus", c: "#d9c08a", fam: "Bell Cranel", r: "Deity", lv: null, al: ["zeus", "gramps", "grandpa", "grandfather"] },
      { id: "villy", n: "Villy", f: "Villy", c: "#d9c08a", fam: "Rivira", r: "Cat People", lv: null, al: ["villy", "willy"] },
      { id: "vivian_green", n: "Vivian", f: "Vivian Green", c: "#d9c08a", fam: "", r: "Amazoness", lv: 2, al: ["vivian"] },
      { id: "vito", n: "Vito", f: "Vito", c: "#d9c08a", fam: "Erebus", r: "Human", lv: 4, al: ["vito"] },
      { id: "yuri", n: "Yuri", f: "Yuri", c: "#d9c08a", fam: "", r: "Werewolf", lv: null, al: ["yuri"] },
      { id: "zald", n: "Zald", f: "Zald", c: "#d9c08a", fam: "Zeus Familia", r: "Human", lv: 7, al: ["zald"] }
    ], LOOKS = {
      bell_cranel: [{ id: "1", a: ["D"], l: "Everyday brown coat", g: 0 }, { id: "2", a: ["M1"], l: "Guild armour over the brown coat", g: 0 }, { id: "3", a: ["M2"], l: "White armour, after the Goliath", g: 0 }, { id: "4", a: ["M2", "M3"], l: "White armour on the eighteenth floor", g: 0 }, { id: "5", a: ["M3"], l: "War Game armour", g: 0 }, { id: "6", a: ["M4", "M5"], l: "Dark shirt", g: 0 }, { id: "7", a: ["M7"], l: "Blue undershirt and silver armour", g: 0 }, { id: "8", a: ["M5"], l: "Coat in the mansion garden", g: 0 }, { id: "9", a: ["M6"], l: "Hooded cloak at night", g: 0 }, { id: "10", a: ["M6"], l: "Dark clothes, hated by the city", g: 0 }, { id: "11", a: ["H2"], l: "White travel armour, Orion", g: 1 }, { id: "12", a: ["M9"], l: "Dressed up for the Goddess Festival", g: 0 }, { id: "13", a: ["M7", "M9", "M11"], l: "Armour and the Goliath Scarf", g: 0 }, { id: "14", a: ["M9", "M11"], l: "Goliath Scarf", g: 0 }, { id: "15", a: ["M8", "M10"], l: "Worn out over a book", g: 0 }],
      hestia: [{ id: "1", a: ["D"], l: "White dress, blue ribbon", g: 0 }, { id: "2", a: ["D2", "M8"], l: "Hair down at home", g: 0 }, { id: "3", a: ["M1"], l: "Hephaistos shop uniform", g: 0 }, { id: "4", a: ["M1", "D2"], l: "Blue cardigan over the dress", g: 0 }, { id: "5", a: ["M2"], l: "On the eighteenth floor", g: 0 }, { id: "6", a: ["M3", "M4"], l: "White dress", g: 0 }, { id: "7", a: ["M5"], l: "In the mansion", g: 0 }, { id: "8", a: ["M6", "M7"], l: "Second and fourth season look", g: 0 }, { id: "9", a: ["M10"], l: "Under a wide sky", g: 0 }, { id: "10", a: ["M9"], l: "The divine vessel, Aestus Vesta", g: 0 }, { id: "11", a: ["H2"], l: "Travel dress, Orion", g: 1 }],
      liliruca_arde: [{ id: "1", a: ["D", "M1"], l: "Hooded supporter robe", g: 0 }, { id: "2", a: ["M2"], l: "Red hooded cloak", g: 0 }, { id: "3", a: ["M1"], l: "Hood up", g: 0 }, { id: "4", a: ["M2", "M5"], l: "Supporter robe, sunny day", g: 0 }, { id: "5", a: ["M3", "M4"], l: "White hooded robe", g: 0 }, { id: "6", a: ["M1"], l: "Disguised as an animal person", g: 0 }, { id: "7", a: ["M9", "M8"], l: "Festival dress", g: 0 }, { id: "8", a: ["M3", "M5"], l: "Hood down", g: 0 }, { id: "9", a: ["M6", "M7"], l: "Red hood", g: 0 }, { id: "10", a: ["M9", "M10", "M11"], l: "Commander's cloak, war of the Familias", g: 0 }],
      welf_crozzo: [{ id: "1", a: ["D", "M3"], l: "Black kimono coat, blue scarf", g: 0 }, { id: "2", a: ["M2"], l: "Black kimono jacket, greatsword", g: 0 }, { id: "3", a: ["H2"], l: "Red salamander coat, Orion", g: 0 }, { id: "4", a: ["H2"], l: "Red salamander coat, Orion", g: 0 }, { id: "5", a: ["M5", "M8"], l: "Light blue working yukata", g: 0 }, { id: "6", a: ["M7"], l: "Fourth season look", g: 0 }, { id: "7", a: ["M9", "M11"], l: "At the forge", g: 0 }, { id: "8", a: ["M2", "M5"], l: "Grinning in his scarf", g: 0 }, { id: "9", a: ["M10"], l: "Dark leather outfit", g: 0 }],
      mikoto_yamato: [{ id: "1", a: ["D", "M2"], l: "Violet kimono, red pauldrons", g: 0 }, { id: "2", a: ["M3"], l: "War Game", g: 0 }, { id: "3", a: ["M5"], l: "Night watch", g: 0 }, { id: "4", a: ["M7", "M9"], l: "Dark blue battle dress", g: 0 }, { id: "5", a: ["M9", "M11"], l: "Shadow style", g: 0 }, { id: "6", a: ["D", "M6"], l: "Violet battle kimono", g: 0 }],
      haruhime_sanjouno: [{ id: "1", a: ["D", "M5"], l: "Red kimono", g: 0 }, { id: "2", a: ["M4"], l: "Pleasure Quarter kimono", g: 0 }, { id: "3", a: ["M5", "M6"], l: "Maid uniform of Hearth Mansion", g: 0 }, { id: "4", a: ["M6"], l: "Dark cloak at night", g: 0 }, { id: "5", a: ["M7"], l: "Hooded cloak", g: 0 }, { id: "6", a: ["M7"], l: "On the deep expedition", g: 0 }, { id: "7", a: ["M9"], l: "Red kimono", g: 0 }, { id: "8", a: ["M11", "M10"], l: "Soft light", g: 0 }],
      aiz_wallenstein: [{ id: "1", a: ["D", "M1"], l: "Silver armour, blue and white", g: 0 }, { id: "2", a: ["S1", "M2"], l: "Armour, design sheet", g: 0 }, { id: "3", a: ["D2", "S1"], l: "White dress off duty", g: 0 }, { id: "4", a: ["M1"], l: "Astonished", g: 0 }, { id: "5", a: ["M2", "S2"], l: "Eighteenth floor at night", g: 0 }, { id: "6", a: ["M3"], l: "Green ball gown at Apollo's banquet", g: 0 }, { id: "7", a: ["M5"], l: "Village dress and headscarf, Edas", g: 0 }, { id: "8", a: ["M6"], l: "Armour on the city wall", g: 0 }, { id: "9", a: ["M7", "S3", "S4"], l: "Battle armour", g: 0 }, { id: "10", a: ["S3", "M8"], l: "White dress at home", g: 0 }, { id: "11", a: ["S6"], l: "White dress on a hill", g: 0 }, { id: "12", a: ["M9", "M10"], l: "Sunset on the wall", g: 0 }, { id: "13", a: ["M11"], l: "Smiling, volume 21", g: 1 }],
      lyu_leon: [{ id: "1", a: ["D", "M1"], l: "Hostess of Fertility uniform", g: 0 }, { id: "2", a: ["M4", "D"], l: "Carrying plates", g: 0 }, { id: "3", a: ["M2"], l: "Green cloak on the eighteenth floor", g: 0 }, { id: "4", a: ["M2", "M4"], l: "Masked at night", g: 0 }, { id: "5", a: ["M3"], l: "Masked in the War Game", g: 0 }, { id: "6", a: ["M3", "M5"], l: "Green scarf", g: 0 }, { id: "7", a: ["M7"], l: "Fighting the Juggernaut", g: 0 }, { id: "8", a: ["H1"], l: "Long hair, Astraea Familia", g: 0 }, { id: "9", a: ["H1"], l: "Young and strict", g: 0 }, { id: "10", a: ["H2"], l: "Orion look", g: 0 }, { id: "11", a: ["M9"], l: "Green cloak, war of the Familias", g: 0 }, { id: "12", a: ["M9", "M10"], l: "Gentle smile", g: 0 }, { id: "13", a: ["M10", "M11"], l: "Green cloak and white top", g: 0 }],
      syr_flover: [{ id: "1", a: ["D", "M1", "M10"], l: "Hostess of Fertility uniform", g: 0 }, { id: "2", a: ["M1"], l: "Welcoming Bell", g: 0 }, { id: "3", a: ["M2", "M3"], l: "Uniform, laughing", g: 0 }, { id: "4", a: ["M9"], l: "White blouse for the date", g: 0 }, { id: "5", a: ["M9"], l: "At the festival stalls", g: 0 }, { id: "6", a: ["M9"], l: "In the evening light", g: 0 }, { id: "7", a: ["M9"], l: "Violet scarf, cold eyes", g: 0 }, { id: "8", a: ["H2"], l: "Hat, long ago", g: 1 }],
      freya: [{ id: "1", a: ["D", "M1"], l: "Black feathered dress", g: 0 }, { id: "2", a: ["M3", "M4"], l: "Amused", g: 0 }, { id: "3", a: ["M5"], l: "Black dress and gloves", g: 0 }, { id: "4", a: ["H2"], l: "Red travel hood in the desert", g: 0 }, { id: "5", a: ["H2"], l: "Desert Bloom", g: 0 }, { id: "6", a: ["M9"], l: "Volume art", g: 1 }, { id: "7", a: ["M6", "M7"], l: "Black dress", g: 0 }],
      eina_tulle: [{ id: "1", a: ["D"], l: "Guild uniform", g: 0 }, { id: "2", a: ["M1"], l: "White blouse on her day off", g: 0 }, { id: "3", a: ["M2", "M5"], l: "Guild uniform", g: 0 }, { id: "4", a: ["M3", "M6"], l: "Tired at work", g: 1 }, { id: "5", a: ["M9", "M10"], l: "Guild uniform, manga", g: 1 }],
      finn_deimne: [{ id: "1", a: ["D"], l: "Yellow and violet battle dress", g: 0 }, { id: "2", a: ["S2"], l: "With the spear", g: 0 }, { id: "3", a: ["S2", "S3"], l: "Violet cloak", g: 0 }, { id: "4", a: ["S3"], l: "War with the Evils", g: 0 }, { id: "5", a: ["M1", "M6", "S4"], l: "Calm", g: 0 }, { id: "6", a: ["S5"], l: "Young, blue travel clothes", g: 0 }, { id: "7", a: ["S6"], l: "Captain of Loki Familia", g: 0 }],
      riveria_ljos_alf: [{ id: "1", a: ["D"], l: "Green robe, white cloak", g: 0 }, { id: "2", a: ["M1", "S2"], l: "In daylight", g: 0 }, { id: "3", a: ["S1", "S3"], l: "Volume 3 cover", g: 0 }, { id: "4", a: ["D2"], l: "Green dress", g: 0 }, { id: "5", a: ["S4"], l: "Volume 13 colour page", g: 0 }, { id: "6", a: ["S5"], l: "Young traveller", g: 0 }, { id: "7", a: ["S5"], l: "Forest dress, long ago", g: 0 }, { id: "8", a: ["S6"], l: "Commander's coat", g: 0 }],
      gareth_landrock: [{ id: "1", a: ["D"], l: "Heavy armour, green cape", g: 0 }, { id: "2", a: ["M1", "S1"], l: "Red cape", g: 0 }, { id: "3", a: ["S2", "S4"], l: "Horned helmet and axe", g: 0 }, { id: "4", a: ["S6"], l: "Full armour, manga", g: 1 }, { id: "5", a: ["S5"], l: "Young and stubborn", g: 1 }],
      loki: [{ id: "1", a: ["D", "M1"], l: "Black and blue top", g: 0 }, { id: "2", a: ["M3"], l: "In a formal jacket", g: 0 }, { id: "3", a: ["D2", "S3"], l: "White shirt and red wine", g: 0 }, { id: "4", a: ["S4"], l: "Hooded scarf", g: 1 }],
      bete_loga: [{ id: "1", a: ["D"], l: "Grey fur-lined jacket", g: 1 }, { id: "2", a: ["M1"], l: "Loud as ever", g: 0 }, { id: "3", a: ["S1", "M5"], l: "Night fight", g: 0 }, { id: "4", a: ["S1"], l: "Tavern", g: 0 }, { id: "5", a: ["S3"], l: "Volume 8 cover", g: 0 }, { id: "6", a: ["S3"], l: "Howling", g: 0 }, { id: "7", a: ["S3", "H1"], l: "With his old tribe", g: 0 }, { id: "8", a: ["S4"], l: "Volume 10 cover", g: 0 }, { id: "9", a: ["S6", "S2"], l: "Ready to kick", g: 0 }, { id: "10", a: ["D2"], l: "Suit", g: 0 }],
      tiona_hiryute: [{ id: "1", a: ["D"], l: "Amazon dress", g: 0 }, { id: "2", a: ["S2"], l: "Volume 2 cover", g: 0 }, { id: "3", a: ["S1"], l: "At the table", g: 0 }, { id: "4", a: ["M1", "M2"], l: "Startled", g: 0 }, { id: "5", a: ["S3"], l: "Volume 8 colour page", g: 0 }, { id: "6", a: ["S6", "M6"], l: "With Urga", g: 0 }],
      tione_hiryute: [{ id: "1", a: ["D"], l: "Amazon dress", g: 0 }, { id: "2", a: ["M1", "S1"], l: "In the tavern", g: 0 }, { id: "3", a: ["S2"], l: "At the harbour", g: 0 }, { id: "4", a: ["S4"], l: "Volume 11 colour page", g: 0 }, { id: "5", a: ["S6", "S3"], l: "Hand at her hair", g: 0 }],
      lefiya_viridis: [{ id: "1", a: ["D", "S1"], l: "Pink cloak, elf mage dress", g: 0 }, { id: "2", a: ["S1"], l: "Volume 1 colour page", g: 0 }, { id: "3", a: ["S2"], l: "With a magic book", g: 0 }, { id: "4", a: ["D2"], l: "Black dress", g: 0 }, { id: "5", a: ["S3"], l: "Volume 8 cover", g: 0 }, { id: "6", a: ["S3"], l: "Volume 9 colour page", g: 0 }, { id: "7", a: ["S4"], l: "Volume 11 colour page", g: 0 }, { id: "8", a: ["S4", "M9"], l: "Hair cut short, new uniform", g: 0 }, { id: "9", a: ["S5"], l: "Short hair, blue sky", g: 0 }, { id: "10", a: ["S6", "M10", "M11"], l: "Volume 16 cover", g: 0 }, { id: "11", a: ["M10"], l: "School District visit", g: 0 }],
      hermes: [{ id: "1", a: ["D"], l: "Feathered hat, orange scarf", g: 0 }, { id: "2", a: ["M2"], l: "Travel clothes", g: 0 }, { id: "3", a: ["M2", "M5"], l: "In the forest", g: 0 }, { id: "4", a: ["M6"], l: "Smiling at a plan", g: 0 }, { id: "5", a: ["M3", "M4"], l: "Shadowed", g: 0 }, { id: "6", a: ["M9", "M10"], l: "Without the hat", g: 0 }],
      asfi_al_andromeda: [{ id: "1", a: ["D"], l: "White cloak, glasses", g: 0 }, { id: "2", a: ["M5"], l: "In the workshop", g: 0 }, { id: "3", a: ["M2"], l: "Eighteenth floor at night", g: 0 }, { id: "4", a: ["S1"], l: "Design art", g: 0 }, { id: "5", a: ["M3", "M6"], l: "Under the trees", g: 0 }, { id: "6", a: ["H2"], l: "Familia Chronicle cover", g: 0 }, { id: "7", a: ["S4", "M9"], l: "Flying with Talaria", g: 0 }],
      aisha_belka: [{ id: "1", a: ["M4"], l: "Belit Babili days", g: 0 }, { id: "2", a: ["D", "M5"], l: "After Ishtar", g: 0 }, { id: "3", a: ["M6", "M7"], l: "Travelling clothes", g: 0 }, { id: "4", a: ["M7", "M9"], l: "With her greatsword", g: 0 }],
      cassandra_ilion: [{ id: "1", a: ["D", "M3"], l: "Apollo Familia uniform", g: 0 }, { id: "2", a: ["M3"], l: "On the castle wall", g: 0 }, { id: "3", a: ["M7", "M9"], l: "Blue robe and staff", g: 0 }, { id: "4", a: ["M7"], l: "After a bad dream", g: 0 }],
      filvis_challia: [{ id: "1", a: ["D"], l: "White priestess dress", g: 1 }, { id: "2", a: ["S1"], l: "Volume 3 colour page", g: 0 }, { id: "3", a: ["S2"], l: "Night in the Dungeon", g: 0 }, { id: "4", a: ["S3"], l: "Volume 7 cover", g: 0 }, { id: "5", a: ["S4"], l: "Volume 11 colour page", g: 0 }],
      ottar: [{ id: "1", a: ["D"], l: "Dark top and armour", g: 0 }, { id: "2", a: ["M1", "M4"], l: "At Freya's side", g: 0 }, { id: "3", a: ["M9", "M3"], l: "Full battle gear", g: 0 }, { id: "4", a: ["M9", "M11"], l: "War of the Familias", g: 0 }, { id: "5", a: ["H1", "S4"], l: "Volume art", g: 1 }],
      wiene: [{ id: "1", a: ["D", "M6"], l: "Red scarf and dress", g: 0 }, { id: "2", a: ["M6"], l: "Shy in the garden", g: 0 }, { id: "3", a: ["M6"], l: "Dark hood", g: 0 }, { id: "4", a: ["M7", "M10"], l: "Hooded traveller", g: 0 }, { id: "5", a: ["M6"], l: "With one wing", g: 0 }],
      amid_teasanare: [{ id: "1", a: ["D"], l: "Healer's uniform", g: 0 }, { id: "2", a: ["M1"], l: "In the shop", g: 0 }, { id: "3", a: ["S4"], l: "Working the great healing", g: 1 }, { id: "4", a: ["S2", "S3"], l: "Healer's uniform, manga", g: 1 }],
      aina_rindol: [{ id: "1", a: ["D"], l: "Young, at the forest tree", g: 0 }],
      alicia_forestlight: [{ id: "1", a: ["D"], l: "Loki Familia battle dress", g: 0 }],
      albert_waldstein: [{ id: "1", a: ["D"], l: "Hero of the past", g: 0 }],
      alfia: [{ id: "1", a: ["D"], l: "Black dress and silver hair", g: 0 }, { id: "2", a: ["H1"], l: "Eyes closed", g: 1 }, { id: "3", a: ["H1"], l: "The Silence", g: 1 }],
      ardee_varma: [{ id: "1", a: ["D", "H1"], l: "Blue battle dress", g: 0 }, { id: "2", a: ["H1"], l: "Laughing", g: 1 }, { id: "3", a: ["H1"], l: "Ganesha Familia", g: 1 }],
      alf: [{ id: "1", a: ["D"], l: "Red cloak", g: 0 }],
      anya_fromel: [{ id: "1", a: ["D"], l: "Hostess of Fertility uniform", g: 0 }, { id: "2", a: ["M9", "M7"], l: "White cloak and spear, war of the Familias", g: 0 }, { id: "3", a: ["M9"], l: "Barefoot past closing time", g: 0 }],
      apollo: [{ id: "1", a: ["D", "M3"], l: "Laurel crown, white and red", g: 0 }, { id: "2", a: ["M3"], l: "At his banquet", g: 0 }],
      allen_fromel: [{ id: "1", a: ["D", "M9"], l: "Dark sleeveless top", g: 0 }, { id: "2", a: ["M1"], l: "Brown leather armour", g: 0 }],
      ares: [{ id: "1", a: ["D", "M5"], l: "Red armour with fur collar", g: 0 }],
      anakitty_autumn: [{ id: "1", a: ["D"], l: "Dark battle dress", g: 0 }, { id: "2", a: ["S2", "M2"], l: "On guard at night", g: 0 }],
      aria: [{ id: "1", a: ["D"], l: "Aiz's mother, great spirit of wind", g: 0 }],
      alize_lovell: [{ id: "1", a: ["D", "H1"], l: "Red ponytail", g: 0 }, { id: "2", a: ["H1"], l: "Volume 3 cover armour", g: 0 }],
      anna_claes: [{ id: "1", a: ["D"], l: "Episode Ryuu colour page", g: 0 }],
      argana_kalif: [{ id: "1", a: ["D", "S2"], l: "Champion of Kali Familia", g: 0 }],
      bache_kalif: [{ id: "1", a: ["D", "S2"], l: "Veiled", g: 0 }],
      kali: [{ id: "1", a: ["D", "S2"], l: "Masked war goddess", g: 0 }],
      argonaut: [{ id: "1", a: ["D"], l: "The clown hero of the old tale", g: 0 }],
      aphrodite: [{ id: "1", a: ["D"], l: "Goddess of beauty and love", g: 0 }],
      alkittiene_diondra: [{ id: "1", a: ["D"], l: "Royal dress", g: 0 }],
      alisa_larghast: [{ id: "1", a: ["D"], l: "School District uniform", g: 0 }],
      astraea: [{ id: "1", a: ["D", "H1"], l: "White dress of justice", g: 0 }],
      asuka_kashima: [{ id: "1", a: ["D"], l: "Headscarf", g: 0 }],
      aruru: [{ id: "1", a: ["D"], l: "Little al-mi'raj in a blue jacket", g: 0 }],
      asterius: [{ id: "1", a: ["D", "M6"], l: "Black minotaur in armour", g: 0 }, { id: "2", a: ["M6", "M11"], l: "Labrys raised", g: 0 }],
      artemis: [{ id: "1", a: ["D", "H2"], l: "Blue and white battle dress", g: 0 }, { id: "2", a: ["H2"], l: "Under the stars", g: 0 }],
      aura_moriel: [{ id: "1", a: ["D", "S4"], l: "Black dress", g: 1 }],
      ariadne_lakrios: [{ id: "1", a: ["D", "H2"], l: "White royal dress", g: 0 }],
      balder: [{ id: "1", a: ["D", "M10"], l: "God of the School District", g: 1 }],
      bors_elder: [{ id: "1", a: ["D", "M2"], l: "Head of Rivira", g: 0 }],
      bom_cornwall: [{ id: "1", a: ["D"], l: "Old gnome of the exchange", g: 0 }],
      caam: [{ id: "1", a: ["D", "M5"], l: "Elder of Edas", g: 0 }],
      barca_perdix: [{ id: "1", a: ["D", "S4"], l: "Heir of Daedalus", g: 1 }],
      belinda_altanetta: [{ id: "1", a: ["D"], l: "Red braid", g: 0 }],
      chloe_rollo: [{ id: "1", a: ["D"], l: "Hostess of Fertility uniform", g: 0 }, { id: "2", a: ["M9", "H2"], l: "Dark hood of the Black Cat", g: 0 }],
      chandra_ihit: [{ id: "1", a: ["D"], l: "Dwarf of Soma Familia", g: 0 }],
      kanu_belway: [{ id: "1", a: ["D", "M1"], l: "Animal person of Soma Familia", g: 0 }],
      cruz_bussell: [{ id: "1", a: ["D"], l: "Loki Familia", g: 0 }],
      clarice_boyd: [{ id: "1", a: ["D"], l: "Dark dress", g: 0 }],
      daisy_kelly: [{ id: "1", a: ["D"], l: "Glasses and long braid", g: 0 }],
      coco_collins: [{ id: "1", a: ["D"], l: "Orange armour", g: 0 }],
      the_first_crozzo: [{ id: "1", a: ["D"], l: "Smith of the old tale", g: 0 }],
      celty_srowa: [{ id: "1", a: ["D", "H1"], l: "Astraea Familia mage", g: 0 }],
      cole_kuster: [{ id: "1", a: ["D"], l: "School District uniform", g: 0 }],
      cecil_blackliza: [{ id: "1", a: ["D", "M9"], l: "White battle dress", g: 0 }],
      chris_elvia: [{ id: "1", a: ["D", "M10"], l: "School District pallum", g: 1 }],
      corrupted_spirit: [{ id: "1", a: ["D"], l: "The fallen spirit", g: 0 }],
      daphne_lauros: [{ id: "1", a: ["D", "M3"], l: "Apollo Familia uniform", g: 0 }, { id: "2", a: ["M7", "M9"], l: "Miach Familia travelling clothes", g: 1 }, { id: "3", a: ["M3"], l: "On the wall", g: 0 }],
      demeter: [{ id: "1", a: ["D"], l: "Pink harvest dress", g: 0 }],
      dionysus: [{ id: "1", a: ["D"], l: "Violet noble coat", g: 0 }, { id: "2", a: ["S4"], l: "Smiling", g: 0 }],
      dian_cecht: [{ id: "1", a: ["D"], l: "White robe", g: 0 }],
      demi_spirit: [{ id: "1", a: ["D"], l: "Spirit fused with a monster", g: 0 }],
      dine: [{ id: "1", a: ["D"], l: "Water spirit", g: 0 }],
      dormul_bolster: [{ id: "1", a: ["D"], l: "Heavy armour", g: 0 }],
      dix_perdix: [{ id: "1", a: ["D", "M6"], l: "Goggles and brown coat", g: 0 }],
      elfie_colette: [{ id: "1", a: ["D"], l: "Blue mage cloak", g: 0 }],
      emma_flores: [{ id: "1", a: ["D"], l: "Red cloak", g: 0 }],
      enoch: [{ id: "1", a: ["D"], l: "Black coat", g: 0 }],
      elmina: [{ id: "1", a: ["D"], l: "The assassin of the old tale", g: 0 }],
      epimetheus: [{ id: "1", a: ["D"], l: "The flame hero", g: 0 }],
      fels: [{ id: "1", a: ["D"], l: "Black robe and gloves", g: 0 }, { id: "2", a: ["M6"], l: "Under the hood", g: 0 }],
      falgar_batros: [{ id: "1", a: ["D"], l: "Hermes Familia", g: 0 }],
      fia: [{ id: "1", a: ["D"], l: "Harpy of the Xenos", g: 0 }],
      estelle_ward: [{ id: "1", a: ["D"], l: "Violet armour", g: 0 }],
      feena: [{ id: "1", a: ["D"], l: "Half-elf of the old tale", g: 0 }],
      erebus: [{ id: "1", a: ["D", "H1"], l: "God of the Evils", g: 0 }, { id: "2", a: ["H1"], l: "As the harmless Eren", g: 0 }, { id: "3", a: ["H1"], l: "The mask off", g: 1 }],
      ganesha: [{ id: "1", a: ["D"], l: "Elephant mask", g: 0 }, { id: "2", a: ["M1", "M3"], l: "On his throne", g: 0 }],
      gedo_raish: [{ id: "1", a: ["D"], l: "Dark red collar", g: 0 }],
      fina: [{ id: "1", a: ["D"], l: "Yellow scarf, child of Maria's Orphanage", g: 0 }],
      ruu: [{ id: "1", a: ["D"], l: "Half-elf child of Maria's Orphanage", g: 0 }],
      lai: [{ id: "1", a: ["D"], l: "Human child of Maria's Orphanage", g: 0 }],
      ford: [{ id: "1", a: ["D"], l: "Fomoire of the Xenos", g: 0 }],
      gina_gwen: [{ id: "1", a: ["D"], l: "Amazon dress", g: 0 }],
      garms: [{ id: "1", a: ["D"], l: "Dwarf of the old tale", g: 0 }],
      fianna: [{ id: "1", a: ["D"], l: "The goddess of the pallums", g: 0 }],
      fulland_howls: [{ id: "1", a: ["D"], l: "Knight of the old tale", g: 0 }],
      goibniu: [{ id: "1", a: ["D"], l: "God of the Three Hammers Forge", g: 0 }],
      hedin_selland: [{ id: "1", a: ["D"], l: "White and gold robe", g: 0 }, { id: "2", a: ["M9"], l: "White cloak", g: 0 }, { id: "3", a: ["M9"], l: "Looking down on everyone", g: 0 }],
      hogni_ragnar: [{ id: "1", a: ["D", "M9"], l: "Black coat and dark sword", g: 0 }, { id: "2", a: ["M9"], l: "Shy without his spell", g: 0 }],
      alfrik_gulliver: [{ id: "1", a: ["D"], l: "Out of armour", g: 0 }, { id: "2", a: ["M9"], l: "Gold armour", g: 0 }],
      hashana_dorlia: [{ id: "1", a: ["D", "S1"], l: "Ganesha Familia", g: 0 }],
      gros: [{ id: "1", a: ["D"], l: "Gargoyle of the Xenos", g: 1 }],
      gran: [{ id: "1", a: ["D"], l: "Ikelos Familia", g: 0 }],
      guile_india: [{ id: "1", a: ["D"], l: "Heavy armour", g: 0 }],
      gita_meyers: [{ id: "1", a: ["D"], l: "Yellow hood", g: 0 }],
      kaguya_gojouno: [{ id: "1", a: ["D", "H1"], l: "Red kimono", g: 0 }, { id: "2", a: ["H1"], l: "Hand on the sword", g: 0 }, { id: "3", a: ["H1"], l: "Kimono, Astraea Familia", g: 0 }],
      gregory: [{ id: "1", a: ["D"], l: "Old butler", g: 0 }],
      harmonia: [{ id: "1", a: ["D"], l: "Gold and black dress", g: 0 }],
      hathor: [{ id: "1", a: ["D"], l: "Goddess of the desert", g: 0 }],
      hephaistos: [{ id: "1", a: ["D", "M1"], l: "Eyepatch and red hair", g: 0 }, { id: "2", a: ["M2", "M5"], l: "White shirt", g: 0 }],
      hyacinthus_clio: [{ id: "1", a: ["D", "M3"], l: "Apollo Familia captain", g: 0 }, { id: "2", a: ["M3"], l: "In the capital's street", g: 0 }, { id: "3", a: ["M3"], l: "Losing his calm", g: 0 }],
      chigusa_hitachi: [{ id: "1", a: ["D", "M2"], l: "Violet kimono", g: 0 }, { id: "2", a: ["M3"], l: "Under her fringe", g: 0 }, { id: "3", a: ["M7"], l: "Blue travel yukata", g: 1 }],
      horn: [{ id: "1", a: ["D", "M9"], l: "Dark dress and veil", g: 0 }, { id: "2", a: ["M9", "M10"], l: "Volume 16 art", g: 0 }],
      heith_velvet: [{ id: "1", a: ["D", "M9"], l: "White healer's dress", g: 0 }],
      huey_claes: [{ id: "1", a: ["D"], l: "Anna's father", g: 1 }],
      helga: [{ id: "1", a: ["D"], l: "Hellhound of the Xenos", g: 0 }],
      ishtar: [{ id: "1", a: ["D", "M4"], l: "Goddess of the Pleasure Quarter", g: 0 }],
      ibri_achaa: [{ id: "1", a: ["D", "M3"], l: "Commentator of the War Game", g: 0 }],
      ikelos: [{ id: "1", a: ["D", "M6"], l: "Dark clothes", g: 0 }],
      ilta_farna: [{ id: "1", a: ["D"], l: "Ganesha Familia", g: 0 }],
      iris_bennett: [{ id: "1", a: ["D"], l: "Cow person with a bell", g: 0 }],
      jura_halmer: [{ id: "1", a: ["D", "M7"], l: "Tamer of Rudra Familia", g: 0 }],
      isabelle_brown: [{ id: "1", a: ["D"], l: "Maid dress", g: 0 }],
      iglin_mars: [{ id: "1", a: ["D", "M10"], l: "School District dwarf", g: 1 }],
      idun: [{ id: "1", a: ["D"], l: "Goddess of the golden apples", g: 0 }],
      ouka_kashima: [{ id: "1", a: ["D", "M2"], l: "Violet kimono, red collar", g: 0 }, { id: "2", a: ["M7", "M9"], l: "Blue armour and axe", g: 0 }],
      laurier_swall: [{ id: "1", a: ["D"], l: "Elf knight", g: 0 }],
      lett: [{ id: "1", a: ["D"], l: "Red cap of the Xenos", g: 0 }],
      lena_tully: [{ id: "1", a: ["D"], l: "Amazon of Ishtar Familia", g: 0 }, { id: "2", a: ["S3"], l: "Volume 8 cover", g: 0 }],
      larfal_ljos_alf: [{ id: "1", a: ["D"], l: "King of the Alf Forest", g: 1 }],
      karen_morris: [{ id: "1", a: ["D"], l: "White and violet armour", g: 0 }],
      leo_diaz: [{ id: "1", a: ["D"], l: "Brown jacket, greatsword", g: 0 }],
      king_of_lakrios: [{ id: "1", a: ["D"], l: "Old king", g: 0 }],
      laura: [{ id: "1", a: ["D"], l: "Lamia of the Xenos", g: 0 }],
      lazar_diarmid: [{ id: "1", a: ["D"], l: "Knight of the old tale", g: 0 }],
      leon_vardenburg: [{ id: "1", a: ["D", "M10", "M11"], l: "School District teacher, black suit", g: 0 }],
      legi_gigi: [{ id: "1", a: ["D", "M10"], l: "Dark elf with a mask", g: 1 }],
      runoa_faust: [{ id: "1", a: ["D"], l: "Hostess of Fertility uniform", g: 0 }, { id: "2", a: ["M9"], l: "Uniform on the battlefield", g: 0 }],
      lulune_louie: [{ id: "1", a: ["D", "S1"], l: "Red scarf", g: 0 }, { id: "2", a: ["S1"], l: "Thief's outfit", g: 0 }],
      luan_espel: [{ id: "1", a: ["D", "M3"], l: "Apollo Familia uniform", g: 0 }],
      lissos: [{ id: "1", a: ["D", "M3"], l: "Red mask and scarf", g: 0 }],
      luvis_lilix: [{ id: "1", a: ["D"], l: "Elf of Modi Familia", g: 0 }],
      leene_arshe: [{ id: "1", a: ["D"], l: "Glasses and hairband", g: 0 }],
      lido: [{ id: "1", a: ["D"], l: "Lizardman of the Xenos", g: 0 }, { id: "2", a: ["M6"], l: "Ready to fight", g: 0 }],
      love_silva: [{ id: "1", a: ["D"], l: "Cat person", g: 0 }],
      lucia_ramirez: [{ id: "1", a: ["D"], l: "Green dress with flowers", g: 0 }],
      lyra: [{ id: "1", a: ["D", "H1"], l: "Pink hair, white battle dress", g: 0 }, { id: "2", a: ["H1"], l: "Slyest of the ten", g: 0 }, { id: "3", a: ["H1"], l: "Grinning", g: 0 }],
      lidari: [{ id: "1", a: ["D"], l: "Blindfolded guard", g: 0 }],
      luke_fowl: [{ id: "1", a: ["D"], l: "School District uniform", g: 0 }],
      lidith_caverna: [{ id: "1", a: ["D"], l: "Silver hair", g: 0 }],
      miach: [{ id: "1", a: ["D"], l: "Grey robe", g: 0 }, { id: "2", a: ["M1"], l: "By lamplight", g: 0 }, { id: "3", a: ["M3"], l: "Suit for the banquet", g: 0 }],
      mia_grand: [{ id: "1", a: ["D", "M1"], l: "Owner of the Hostess of Fertility", g: 0 }, { id: "2", a: ["M4"], l: "Arms folded", g: 0 }, { id: "3", a: ["M9"], l: "Lending a hand", g: 1 }],
      merrill_tear: [{ id: "1", a: ["D"], l: "Witch hat", g: 0 }],
      marius_victrix_rakia: [{ id: "1", a: ["D", "M5"], l: "Prince of Rakia", g: 0 }],
      maria_martel: [{ id: "1", a: ["D"], l: "Mother of the orphanage", g: 0 }],
      mari: [{ id: "1", a: ["D", "M7"], l: "Mermaid of the lower floors", g: 0 }],
      marco_powell: [{ id: "1", a: ["D"], l: "Blue cap", g: 0 }],
      may: [{ id: "1", a: ["D"], l: "Cat person", g: 1 }],
      maylia: [{ id: "1", a: ["D"], l: "Archer of the old tale", g: 0 }],
      mililia_soltz: [{ id: "1", a: ["D"], l: "School District uniform", g: 0 }],
      nahza_erisuis: [{ id: "1", a: ["D", "M1"], l: "White scarf", g: 0 }, { id: "2", a: ["M3"], l: "Dress for the banquet", g: 0 }, { id: "3", a: ["M5", "M9"], l: "With the bow", g: 0 }],
      misha_flott: [{ id: "1", a: ["D"], l: "Guild uniform", g: 0 }, { id: "2", a: ["M1"], l: "Pleading", g: 0 }],
      olivas_act: [{ id: "1", a: ["D", "S1"], l: "White hair", g: 0 }],
      mord_latro: [{ id: "1", a: ["D", "M2"], l: "Scarred adventurer", g: 0 }, { id: "2", a: ["M7", "M9"], l: "Fur-lined armour", g: 0 }],
      narvi_roll: [{ id: "1", a: ["D", "S4"], l: "Red armour", g: 0 }],
      nelly: [{ id: "1", a: ["D"], l: "Hermes Familia", g: 0 }],
      njord: [{ id: "1", a: ["D", "S2"], l: "God of the harbour", g: 0 }],
      orna: [{ id: "1", a: ["D"], l: "The recorder of the old tale", g: 0 }],
      natalinoe_cladfield: [{ id: "1", a: ["D"], l: "Red cloak", g: 0 }],
      nina_tulle: [{ id: "1", a: ["D", "M10"], l: "School District uniform", g: 1 }],
      phryne_jamil: [{ id: "1", a: ["D", "M4"], l: "Captain of the Berbera", g: 0 }],
      ouranos: [{ id: "1", a: ["D"], l: "Hooded god of the Guild", g: 0 }, { id: "2", a: ["M6"], l: "In the Chamber of Prayer", g: 0 }],
      penia: [{ id: "1", a: ["D", "S4"], l: "Goddess of poverty", g: 1 }],
      oriana_drake: [{ id: "1", a: ["D"], l: "Blue armour", g: 0 }],
      primo_libera: [{ id: "1", a: ["D"], l: "Mage with a staff", g: 0 }],
      prometheus: [{ id: "1", a: ["D"], l: "Goddess of the flame", g: 0 }],
      raul_nord: [{ id: "1", a: ["D", "S2"], l: "Volume 6 colour page", g: 0 }, { id: "2", a: ["M2", "S6"], l: "Loki Familia", g: 0 }],
      revis: [{ id: "1", a: ["D", "S1"], l: "Creature with red hair", g: 0 }, { id: "2", a: ["S2", "S4"], l: "Design sheet", g: 0 }],
      rakta: [{ id: "1", a: ["D", "S4"], l: "Black-haired rabbit of Loki Familia", g: 1 }],
      rose_fannett: [{ id: "1", a: ["D"], l: "Guild uniform", g: 0 }],
      rei: [{ id: "1", a: ["D", "M6"], l: "Siren of the Xenos", g: 0 }],
      rehmer: [{ id: "1", a: ["D"], l: "Guild officer", g: 0 }],
      rod: [{ id: "1", a: ["D"], l: "Fisher of Melen", g: 1 }],
      royman_mardeel: [{ id: "1", a: ["D"], l: "Head of the Guild", g: 0 }],
      samira: [{ id: "1", a: ["D", "M4"], l: "Amazon of Ishtar Familia", g: 0 }],
      scott_olds: [{ id: "1", a: ["D"], l: "Blue shawl", g: 0 }],
      shakti_varma: [{ id: "1", a: ["D"], l: "Captain of Ganesha Familia", g: 0 }, { id: "2", a: ["M6", "H1"], l: "Blue battle dress", g: 0 }],
      rubato_ryan: [{ id: "1", a: ["D"], l: "Casino guard", g: 1 }],
      momiji_shinonome: [{ id: "1", a: ["D"], l: "Shrine dress", g: 0 }],
      ryuulu: [{ id: "1", a: ["D"], l: "Bard of the old tale", g: 0 }],
      soma: [{ id: "1", a: ["D", "M1"], l: "White robe, long fringe", g: 0 }],
      sophie: [{ id: "1", a: ["D"], l: "Guild uniform", g: 0 }],
      sophia_flores: [{ id: "1", a: ["D"], l: "Violet armour", g: 0 }],
      suu_lotti: [{ id: "1", a: ["D"], l: "Red hair", g: 0 }],
      takemikazuchi: [{ id: "1", a: ["D"], l: "Simple white clothes, hair in loops", g: 0 }],
      tammuz_belili: [{ id: "1", a: ["D", "M4"], l: "Ishtar's right hand", g: 0 }],
      thane: [{ id: "1", a: ["D"], l: "Wide blue hat", g: 0 }],
      ted: [{ id: "1", a: ["D"], l: "Owner of El Dorado", g: 0 }],
      thanatos: [{ id: "1", a: ["D", "S3"], l: "God of death", g: 0 }],
      talvi: [{ id: "1", a: ["D"], l: "Horned maiden", g: 0 }],
      tsubaki_collbrande: [{ id: "1", a: ["D"], l: "Smith's kimono top", g: 0 }, { id: "2", a: ["S2"], l: "On the expedition", g: 0 }],
      valletta_grede: [{ id: "1", a: ["D", "S3"], l: "Coat with fur collar", g: 0 }, { id: "2", a: ["H1"], l: "Laughing", g: 0 }],
      kaede_tsukinokami: [{ id: "1", a: ["D"], l: "Kimono, white rabbit ears", g: 0 }],
      uskari: [{ id: "1", a: ["D"], l: "Orange coat", g: 0 }],
      van: [{ id: "1", a: ["D", "M9"], l: "Freya Familia uniform", g: 0 }],
      zanis_lustra: [{ id: "1", a: ["D", "M1"], l: "Glasses and white suit", g: 0 }],
      zeus: [{ id: "1", a: ["D"], l: "Seen from behind at sunset", g: 0 }],
      villy: [{ id: "1", a: ["D"], l: "Dog person", g: 0 }],
      vivian_green: [{ id: "1", a: ["D"], l: "Dancer", g: 0 }],
      vito: [{ id: "1", a: ["D", "H1"], l: "The Faceless, black coat", g: 0 }],
      yuri: [{ id: "1", a: ["D"], l: "Wolf warrior of the old tale", g: 0 }],
      zald: [{ id: "1", a: ["D", "H1"], l: "Dark red armour", g: 0 }, { id: "2", a: ["H1"], l: "Glutton of Zeus Familia", g: 1 }, { id: "3", a: ["H1"], l: "Without the helmet", g: 0 }]
    }, OUTFITS = {
      bell_cranel: [{ a: "D", t: "Black long-sleeved undershirt and trousers, light silver armour over them, the Hestia Knife across the small of his back." }, { a: "M1", t: "Guild-issue light armour over black shirt and brown hip-length coat; from the second volume Welf's Pyonkichi armour and Eina's emerald vambrace on the left arm. Street clothes on the night of the tavern." }, { a: "M2", t: "Pyonkichi MK-III: breastplate, knee plates, wrist guards; salamander-wool coat for the thirteenth floor; crimson dagger Ushiwakamaru beside the black knife." }, { a: "M3", t: "Black tailcoat for Apollo's banquet; white-silver new armour for the War Game with two knives." }, { a: "M4", t: "Pyonkichi armour under a borrowed plain cloak in the Pleasure Quarter; bruised and half armoured in the palace." }, { a: "M5", t: "Travel cloak over armour, then simple wool village clothes in Edas, and local dress at the harvest dance." }, { a: "M6", t: "MK-IV armour; plain clothes and a hood when the city hates him; torn armour in the duel with Asterius." }, { a: "M7", t: "Dir-adamantite MK-V armour, leg holster, white knife Hakugen, the black Goliath Scarf; rags, blood and a splint of scabbards on the thirty-seventh floor." }, { a: "M8", t: "Arm in a cast and sling, loose home clothes, a dark coat to the cemetery at Elegia." }, { a: "M9", t: "For the date: white shirt, vest, deep red jacket, matching tie, leather shoes. In the charmed city: Freya Familia battle dress. In the war: repaired armour and Goliath Scarf." }, { a: "M10", t: "As Rapi Flemish, a brown-haired rabbit person: Asfi's wig with rabbit ears and long fringe over the eyes, a small tail, white school uniform with burgundy tie and split tails, or the red-and-white combat uniform. In the Orariopiad: his own armour again." }, { a: "M11", t: "Spirit Master undershirt and battle cross under his armour, Goliath Scarf, command card." }],
      hestia: [{ a: "D", t: "White short-skirted dress with blue ribbon at the neck and blue cord, white gloves, blue-and-white petal hair ties with small bells, bare feet or sandals." }, { a: "M1", t: "The same white dress; apron and cap at the potato snack stall; an overcoat to go out in; a simple formal gown for the banquet of the gods." }, { a: "M2", t: "Long traveller's robe and a supporter's backpack to sneak into the Dungeon." }, { a: "M3", t: "Deep blue formal gown for Apollo's ball; mended dress and travel cloak while they are hunted." }, { a: "M5", t: "A kidnapped goddess in a borrowed cloak; warm wool clothes from Edas village." }, { a: "M9", t: "White dress, coat and lantern in a city that has forgotten; on the altar in the ceremonial dress of the hearth." }, { a: "M10", t: "White dress; formal wear beside Balder when Bell enters the School District." }],
      liliruca_arde: [{ a: "D", t: "Cream robe with a deep hood, brown supporter gloves, light clothes and boots, a backpack three times her size." }, { a: "M1", t: "Dirty hooded robe, dog ears or other shapes by Cinder Ella; later the same robe washed and her own face." }, { a: "M2", t: "Salamander-wool robe, smell sack on her neck, little ballista on her wrist." }, { a: "M3", t: "Small pale formal dress at the ball; Soma Familia guard's look by magic; in the War Game the face and uniform of Luan." }, { a: "M6", t: "Goliath Robe, black and heavy, over supporter clothes." }, { a: "M7", t: "Goliath Robe, little ballista, new backpack." }, { a: "M9", t: "Commander's place in the war: Goliath Robe and headset-like crystal." }, { a: "M10", t: "Neat street clothes and account books; at the exhibitions a small flag for Bell." }, { a: "M11", t: "Expedition robe with the command card sewn on." }],
      welf_crozzo: [{ a: "D", t: "Dark blue shirt under a black kimono-style jacket, brown belt, light trousers, long boots, blue scarf; towel round the head at the forge." }, { a: "M2", t: "Worn black coat, then the red salamander-wool long jacket, greaves, one big sword on the shoulder." }, { a: "M3", t: "Black jacket with left arm armour; magic swords wrapped in white cloth." }, { a: "M5", t: "Black jacket and travel cloak against his own family's army." }, { a: "M7", t: "Heavy pack with a portable forge, black jacket, new greatsword; stripped to the shirt before a furnace on the twenty-seventh floor." }, { a: "M9", t: "Black jacket torn and bandaged collarbone; Kazuki in hand." }, { a: "M11", t: "Expedition coat and a load of magic swords." }],
      mikoto_yamato: [{ a: "D", t: "Lavender battle kimono with sash, violet shoulder and arm guards, long boots, katana at the waist, black hair in a high tail." }, { a: "M2", t: "The same with the Hard Armored shield on her back." }, { a: "M3", t: "Bare-shouldered evening dress at the ball; purple battle dress at the castle." }, { a: "M4", t: "Plain cloak in the Pleasure Quarter; torn battle dress in the garden." }, { a: "M7", t: "Battle kimono, new katana from Welf, kunai at the belt." }, { a: "M9", t: "Battle kimono with Shunsan." }, { a: "D2", t: "Plain Eastern house clothes with sleeves tied up for chores." }],
      haruhime_sanjouno: [{ a: "D", t: "Black maid's dress with long skirt and white apron at home; red and white shrine-style battle dress with a wide sash in the Dungeon." }, { a: "M4", t: "Heavy red kimono, black choker, gold hair ornaments; a formal red kimono on the night of the ritual." }, { a: "M5", t: "Maid's dress, still learning the house." }, { a: "M7", t: "Shrine-style battle dress under the Goliath Robe, tubular pack." }, { a: "M9", t: "Battle dress, Goliath cloth, the Reverse Veil over it." }, { a: "M11", t: "Battle dress and cloak kept close to the healers." }],
      aiz_wallenstein: [{ a: "D", t: "White and light blue battle dress with silver breastplate, hip and arm guards, long blue boots, Desperate at the left hip." }, { a: "M1", t: "Expedition armour stained with Minotaur blood; short white top and skirt for Monsterphilia; plain training clothes on the wall." }, { a: "M3", t: "Light green evening gown with long gloves and a hair ribbon." }, { a: "M5", t: "Armour under a travelling cloak; a village girl's dress at the dance in Edas." }, { a: "M6", t: "Silver and blue battle dress, silent among Loki Familia on the rooftops." }, { a: "M8", t: "White one-piece dress among the gravestones at Elegia." }, { a: "M10", t: "Battle dress with Orariopiad band; shorts under the skirt for running and jumping." }, { a: "S1", t: "Battle dress; Goibniu's loan rapier while Desperate is mended; a black dress-like outfit chosen by Tiona and Lefiya for a day off." }, { a: "S2", t: "Expedition armour with fireproof salamander wool under it on the fifty-ninth floor; in Meren a plain dress and later armour." }, { a: "S3", t: "As a child: Guild leather for prums and Little Blade; later the blue armour dress Loki had made." }, { a: "S4", t: "Battle dress, black wind around it when Avenger wakes." }, { a: "S6", t: "Torn battle dress in the ice; later white battle gear after the rescue." }, { a: "H1", t: "Small blue armour dress, about eight or nine years old, sword too long for her." }],
      lyu_leon: [{ a: "D", t: "Green waitress dress, white apron and headband, black stockings, brown boots; short pale-green hair." }, { a: "M2", t: "Green hooded cape and mask, white top, short trousers, long boots, wooden sword Alvs Lumina and two short blades." }, { a: "M3", t: "Hooded cape and mask on the castle wall." }, { a: "M7", t: "The same cape cut to ribbons, one leg bound; hair loose in the deep." }, { a: "M8", t: "White cardigan over the waitress dress in the mornings." }, { a: "M9", t: "After the journey: her golden hair again, emerald cape, white battle dress and boots, twin blades and the new sword." }, { a: "M10", t: "Travel clothes on return, then the green cape as Hestia Familia's new blade." }, { a: "M11", t: "Emerald cape with Spirit Master cloth beneath." }, { a: "H1", t: "Mask and green cloak over long golden hair, wooden sword; later the white and blue Astraea Familia battle dress." }, { a: "H2", t: "A black man's evening suit at the casino, playing the husband of Syr." }],
      syr_flover: [{ a: "D", t: "Green waitress dress with white apron, white headband; blue-grey hair in a small knot at the back." }, { a: "M1", t: "White blouse, light green knee-length skirt, half apron, lunch basket." }, { a: "M9", t: "For the date: knee-length dress with a waist ribbon, bolero jacket, pumps, earrings, no make-up." }, { a: "M10", t: "Waitress dress again and longer shifts than anyone." }, { a: "H2", t: "Blue evening dress in the casino as the young wife." }],
      freya: [{ a: "D", t: "Long black gown with gold trim, dark navy cloak and hood when she walks among people." }, { a: "M1", t: "Hooded navy cloak at Monsterphilia; gold-trimmed gown at the banquet; a loose robe at Babel's window." }, { a: "M3", t: "A gown like woven moonlight at Apollo's ball." }, { a: "M4", t: "Black and purple gown, calm among the fires of the Pleasure Quarter." }, { a: "M9", t: "A black dress like a flame in Folkvangr; for the War Game a modest white dress with a lilac on it." }, { a: "M10", t: "Waitress dress of the Hostess of Fertility, under the name Syr." }, { a: "H1", t: "Plain robe so that nobody is bewitched on the street." }, { a: "H2", t: "In the Kaios Desert: short white dress, red hood against the sun, red waistcloth and dark skirt." }],
      eina_tulle: [{ a: "D", t: "Guild uniform: white shirt, black vest and trousers, tie, thin glasses." }, { a: "M1", t: "Uniform at the counter; off duty a white lace blouse and short skirt without glasses for shopping with Bell." }, { a: "M5", t: "Blouse and long skirt on her free day." }, { a: "M9", t: "Uniform, worried and alone in remembering nothing." }, { a: "M10", t: "Uniform; Nina's letters in her bag." }],
      finn_deimne: [{ a: "D", t: "Gold-yellow front panel over a purple shirt, dark trousers, brown boots, gold-tipped spear." }, { a: "S2", t: "Captain's gear with fire-proof blue underwear layers against heat and cold, two spears." }, { a: "S3", t: "Plain hooded cloak to meet Lili; captain's coat for the rest." }, { a: "S4", t: "Captain's coat, spear, a commander's map case." }, { a: "S6", t: "Heavy expedition mantle, spear and Rolan spear." }],
      riveria_ljos_alf: [{ a: "D", t: "Long green dress-like robe with gold hems, white mantle, dark leggings, tall boots, silver staff Magna Alfs, jade hair in a tail." }, { a: "M1", t: "Guild visit: green robe and white mantle." }, { a: "S1", t: "Robe and staff; sleeves rolled up when she lectures Lefiya." }, { a: "S2", t: "Fairy King's Holy Robe for the deep floors." }, { a: "S4", t: "Holy robe, mantle dirty from Knossos." }, { a: "S6", t: "Holy robe with a fur collar against the ice." }],
      gareth_landrock: [{ a: "D", t: "Green and gold tunic, brown cloak, broad belt, heavy boots, axe." }, { a: "S2", t: "Full helmet, thick chest plate, tower shield and Grand Axe, crimson cape." }, { a: "S5", t: "As a young miner: sleeveless shirt, leather belt, lantern and pickaxe." }, { a: "S6", t: "Heavy armour cracked by ice, axe and bare fists." }],
      loki: [{ a: "D", t: "Short dark top and trousers like a street boy, red hair tied back, narrow smiling eyes." }, { a: "M3", t: "Black gentleman's suit at Apollo's ball, Aiz on her arm." }, { a: "S2", t: "Straw hat, sandals and a holiday shirt in Meren." }, { a: "S4", t: "Dark coat over the usual clothes in the ruins." }],
      bete_loga: [{ a: "D", t: "Short grey jacket with fur collar, dark trousers, metal boots Frosvirt, blue mark on the left cheek." }, { a: "S2", t: "Jacket with fire-proof layers, twin blades at the waist." }, { a: "S3", t: "Bandages and an open jacket in the rain, moonlight on him." }, { a: "S6", t: "Fur collar white with frost." }],
      tiona_hiryute: [{ a: "D", t: "Short chest wrap and long loose skirt cloth of the Amazons, bare feet, gold bangles, giant double blade Urga." }, { a: "M1", t: "Usual Amazon dress in the Guild's reception room and at Monsterphilia." }, { a: "S2", t: "Usual dress with a fire-proof cape; harbour clothes in Meren." }, { a: "S3", t: "As a small girl: a rough one-piece of the arena." }, { a: "S4", t: "Usual dress, Urga, and a story book in her pack." }],
      tione_hiryute: [{ a: "D", t: "Amazon top and skirt cloth in red and gold, twin kukri at the hips, long dark hair." }, { a: "S2", t: "Usual dress, halberd for the deep floors; harbour clothes in Meren." }, { a: "S3", t: "As a small girl: a rough one-piece of the arena." }],
      lefiya_viridis: [{ a: "D", t: "Rose-pink cape and dress over a white blouse, violet bow, long golden hair tied behind, staff Forest's Teardrop." }, { a: "S1", t: "Pink cape and dress; the silver barrette from Aiz." }, { a: "S2", t: "Pink robe with fire-proof layer; plain travel dress in Meren." }, { a: "S4", t: "From after Filvis: hair cut short, red and white battle dress with a blue rose, white boots, Filvis's short sword and wand." }, { a: "S5", t: "Red and white dress; School District uniform as visiting teacher." }, { a: "S6", t: "Red and white dress in tatters; Spirit Master cloth beneath." }, { a: "M10", t: "Red and white battle dress as an examiner of students." }, { a: "M11", t: "Red and white dress, staff and dagger." }],
      hermes: [{ a: "D", t: "Light travelling clothes, loose jacket, a hat with a feather." }, { a: "M2", t: "The same hat and coat on the eighteenth floor." }, { a: "M3", t: "Neat white suit at the banquet." }, { a: "M10", t: "Traveller's coat; formal jacket among the headmasters." }],
      asfi_al_andromeda: [{ a: "D", t: "White cloak over a dark travelling dress, belt of holsters, winged sandals, glasses." }, { a: "S1", t: "White cloak, short dagger, burst oil flasks on the twenty-fourth floor." }, { a: "S4", t: "Black helmet Hades Head and long cape." }],
      aisha_belka: [{ a: "D", t: "White wrap top, deep blue waist cloth, gold bangles, long black hair over one eye, great wooden-handled sword." }, { a: "M4", t: "Ishtar Familia battle dress with gold jewellery." }, { a: "M7", t: "Travel jacket over the same, big sword, Hermes Familia's pouch." }],
      cassandra_ilion: [{ a: "D", t: "Long dark blue coat dress with yellow tie, gloves, brown boots, healer's staff, long hair over the shoulders." }, { a: "M3", t: "White and red Apollo Familia battle dress." }, { a: "M7", t: "Long coat, healer's wand; the Goliath cloth she insists on." }],
      filvis_challia: [{ a: "D", t: "White battle dress and long white coat with blue edges, black hair, red eyes; gloves on both hands." }, { a: "S1", t: "White coat, short wand and short sword." }, { a: "S4", t: "The same coat; as the masked one, a purple robe from neck to foot and an eerie mask." }],
      ottar: [{ a: "D", t: "Dark sleeveless top with red and grey plates, grey trousers, heavy boots, one big sword." }, { a: "M1", t: "Thin black frame helmet, few but very thick plates, a bag of weapons for the Minotaur." }, { a: "M4", t: "Same, holding the gate alone." }, { a: "M9", t: "Light plates, a greatsword in each hand and the Supreme Black Sword on his back." }, { a: "H1", t: "Golden pauldron, crimson cape and waistcloth, crossed greatswords." }, { a: "M11", t: "Expedition mantle over plates, black sword." }],
      wiene: [{ a: "D", t: "Long pale blue hair, red gem on the brow, blue-white skin; Bell's dark red robe, later a simple dress at the manor." }, { a: "M6", t: "Dark red salamander robe; Haruhime's hand-me-down dress; black hooded robe with the Xenos." }],
      amid_teasanare: [{ a: "D", t: "White and pale blue healer's uniform with long sleeves and a small cap, long silver hair, violet eyes." }, { a: "S4", t: "The same with a field bag, sleeves stained." }],
      alfia: [{ a: "D", t: "Long black dress to the feet, thin dark gloves, green-gem necklace, long ash-white hair, eyes mostly closed." }],
      ardee_varma: [{ a: "D", t: "Blue top over a black and grey dress, long black gloves, light blue belts, one high boot." }],
      anya_fromel: [{ a: "D", t: "Green waitress dress and apron, brown cat ears and tail." }, { a: "M9", t: "Light armour and the golden spear, her brother's match." }],
      apollo: [{ a: "D", t: "White toga with gold and red, laurel wreath, bright golden hair." }],
      allen_fromel: [{ a: "D", t: "Black clothes, one silver shoulder guard with an emerald half cloak, silver greaves, long silver spear." }, { a: "M1", t: "Black armour and a metal visor on the night of the ambush." }, { a: "M9", t: "Full silver and black kit, half cloak." }],
      ares: [{ a: "D", t: "Golden full armour, crimson cape, loud blond hair." }],
      anakitty_autumn: [{ a: "D", t: "Black and white battle clothes, dark boots, sword and small round shield." }, { a: "S6", t: "Same with a winter cloak." }],
      alize_lovell: [{ a: "D", t: "White and red battle dress with light armour, red hair in a high tail, rapier, green eyes." }, { a: "H1", t: "The same, with a torch-like flame when Arga is called." }],
      argana_kalif: [{ a: "D", t: "Amazon arena dress, red skirt cloth of dragon hide, sand-coloured hair." }],
      bache_kalif: [{ a: "D", t: "Amazon arena dress, black scarf over the mouth." }],
      kali: [{ a: "D", t: "Small girl's shape, red hair, mask with fangs, necklace of bones, Amazon dress." }],
      astraea: [{ a: "D", t: "Simple white robe and long skirt, long walnut hair gathered at the back, deep blue eyes." }],
      asterius: [{ a: "D", t: "Black-skinned Minotaur in full plate, red mane; double-headed axe and lightning axe." }, { a: "M6", t: "Full plate until Bell's cuts open it." }, { a: "M11", t: "New plates by Ouranos's order." }],
      artemis: [{ a: "D", t: "White and pale blue hunting dress, long brown boots, belt with dagger, long blue hair." }],
      bors_elder: [{ a: "D", t: "Open sleeveless jacket, arm guards, belt with a red monster face, eye patch." }],
      chloe_rollo: [{ a: "D", t: "Green waitress dress and apron, black cat ears and tail." }, { a: "M9", t: "Short hooded cape, dark clothes, thin knives." }],
      daphne_lauros: [{ a: "D", t: "White fitted jacket with dark collar and yellow tie, belt straps, dark leggings, tan boots, short sword like a conductor's stick." }, { a: "M3", t: "White and red Apollo Familia battle dress." }],
      demeter: [{ a: "D", t: "Long light pink dress with golden belt, honey-coloured hair; straw hat and apron in the fields." }],
      dionysus: [{ a: "D", t: "Violet long coat with gold lines over a yellow shirt, white neckcloth, black gloves, blond hair." }],
      fels: [{ a: "D", t: "Black robe with silver patterns, hood without a face, gloves with magic marks." }],
      erebus: [{ a: "D", t: "White shirt, black jacket and trousers, untied violet tie, one black glove; as Eren he slouches like a lazy young man." }],
      ganesha: [{ a: "D", t: "Red and yellow elephant mask, orange sash, white trousers, gold armbands." }],
      hedin_selland: [{ a: "D", t: "Black battle coat with gold thread, white cape and belt, glasses, long golden hair, the double blade Dizaria." }, { a: "M9", t: "The same, spotless until the last hour; a teacher's plain shirt when he drills Bell for the date." }],
      hogni_ragnar: [{ a: "D", t: "Black long coat and cloak with a high collar that hides his face, black sword Victim Abyss." }],
      alfrik_gulliver: [{ a: "D", t: "Four sand-coloured full armours and round helmets; cloth on breast and back in light blue, yellow, green and red; spear, hammer, axe, greatsword." }],
      kaguya_gojouno: [{ a: "D", t: "Deep red kimono with a pale over-robe, hair ornament, long black hair, one long and two short blades." }],
      hephaistos: [{ a: "D", t: "White shirt with sleeves rolled, black trousers, leather boots, eye patch over the right eye, short red hair." }, { a: "M1", t: "Dark crimson dress at the banquet; shirt and apron at the forge for Hestia's knife." }],
      hyacinthus_clio: [{ a: "D", t: "White uniform with gold ornaments and earrings, white cape, long red-hilted sword." }],
      chigusa_hitachi: [{ a: "D", t: "Lavender short kimono with red sash, long fringe over the eyes, spear and a supporter's pack." }],
      horn: [{ a: "D", t: "Plain black dress with long sleeves, grey hair over one eye." }, { a: "M10", t: "Green waitress dress at the Hostess of Fertility." }],
      heith_velvet: [{ a: "D", t: "Red and white apron dress like a nurse's with the Valkyrie emblem, pale red hair in two tails, tired eyes." }],
      ishtar: [{ a: "D", t: "Amethyst eyes, violet hair, gold jewellery and tiara, long red-orange cloth, a pipe in hand." }],
      ouka_kashima: [{ a: "D", t: "Blue Eastern vest and robe with gold edges, dark sash, wrapped shins, axe or spear." }],
      lena_tully: [{ a: "D", t: "Amazon short vest and skirt cloth, long black tail of hair, gold earrings, cloak on the street." }],
      leon_vardenburg: [{ a: "D", t: "Black teacher's suit, long golden hair, straight back." }, { a: "M11", t: "White-silver knight's armour, cloak, longsword on the back." }, { a: "M10", t: "Black teacher's suit; silver armour and cloak on the field trip." }],
      runoa_faust: [{ a: "D", t: "Green waitress dress and apron, short brown hair." }, { a: "M9", t: "Short jacket, scarf, iron gloves." }],
      lulune_louie: [{ a: "D", t: "Brown shorts and jacket, crimson scarf, black gloves, dog ears." }],
      lyra: [{ a: "D", t: "White crossed top, brown shorts, tan boots, belt of tools, boomerang, short pink hair." }],
      miach: [{ a: "D", t: "Worn dark robe with a light brown stole, long dark blue hair, gentle face." }],
      mia_grand: [{ a: "D", t: "Brown and white landlady's dress, big apron, rolled sleeves." }, { a: "M9", t: "Apron still on, and a steel shovel." }],
      nahza_erisuis: [{ a: "D", t: "Shop dress with one long and one short sleeve, glove over the silver arm, dog tail through the skirt." }, { a: "M3", t: "Soft red long-sleeved dress at the ball; longbow and light armour in the hunt." }, { a: "M9", t: "Light armour, bow, silver arm; arm broken by the end." }],
      misha_flott: [{ a: "D", t: "Guild uniform like Eina's, pink hair and eyes." }],
      mord_latro: [{ a: "D", t: "Worn leather and plates, big sword on his back." }],
      nina_tulle: [{ a: "D", t: "White School District uniform with a burgundy tie, long brown hair with one green lock, green eyes." }, { a: "M10", t: "Uniform; red-and-white combat uniform, rod and large pack in the Dungeon." }],
      phryne_jamil: [{ a: "D", t: "Green vest with a pink heart, green trousers, gold bracelets, huge axe." }],
      ouranos: [{ a: "D", t: "Long white robe, hood, white beard; a huge old man on a stone throne." }],
      raul_nord: [{ a: "D", t: "Grey-green light armour over a dark top, light trousers, brown gloves, belt with pouches, sword at the left hip." }, { a: "S6", t: "Expedition armour, bow and sword, Finn's place at the head of the line." }],
      revis: [{ a: "D", t: "Red hair and green eyes, dark battle dress, bare hands or a long red sword grown from the Dungeon." }],
      shakti_varma: [{ a: "D", t: "Ganesha Familia battle dress with a long split coat, short blue hair, bare fists or a pole." }],
      soma: [{ a: "D", t: "Loose robe with earth on sleeves and hem, long fringe." }],
      takemikazuchi: [{ a: "D", t: "Simple Eastern work clothes, hair bound at the sides in the old style." }],
      tammuz_belili: [{ a: "D", t: "Ishtar's vice-captain, white Eastern coat, dark skin, sword." }],
      tsubaki_collbrande: [{ a: "D", t: "Red hakama and Eastern smith's top, eye patch on the left eye, long black hair, sandals." }, { a: "S2", t: "Hakama with armour on one arm, spare Rolan weapons on her back." }],
      valletta_grede: [{ a: "D", t: "Black coat with fur collar, torn black and red clothes, pink hair, yellow eyes." }],
      vito: [{ a: "D", t: "Black and gold coat, two belts, closed eyes." }],
      zald: [{ a: "D", t: "Full black armour, dark red cape, huge black sword, scars." }]
    }, POWERS = {
      bell_cranel: [["S", "Firebolt", "No chant magic that can be used quickly", "M2"], ["K", "Liaris Freese", "Fast growth as long as the user is in love. The strength of the effects corresponds with the level of the user's feelings. As a side effect it makes the user immune to charms", "M1"], ["K", "Argonaut", "Allows a charge for an active action. It requires five minutes (formerly four, and before that, three) for a full charge and can either sound like a small chime or a grand bell depending on…", "M4"], ["K", "Ox Slayer", "Heavily increases all abilities when fighting raging bull type monsters, potentially making the user stronger than their actual level when fighting them", "M12"], ["K", "Vanadis Tevere", "Raises all the user's stats by a large amount and regenerates their stamina, mind and wound at extreme rate when Charm is being used on them. The amount of recovery per second is limited,…", "M18"]],
      liliruca_arde: [["S", "Cinder Ella", "Transformation magic that enables the user to transform into anything around their size", "M2"], ["K", "Artel Assist", "When the user is carrying a certain amount of weight, the skill will help compensate in abilities. The amount compensated depends on the weight", "M2"], ["K", "Command Call", "Increases the area the user can convey orders to depending on how loud they're shouting. During a melee, the area increase effect is determined by the size of the battle. The user can…", "M15"]],
      welf_crozzo: [["S", "Will-o-Wisp", "Anti magic fire. If timed correctly it can cause an Ignis Fatuus and cause damage", "M4"], ["K", "Veritas Burn", "Gives the user high fire resistance and increases their attack power when using fire element attacks", "M15"]],
      mikoto_yamato: [["S", "Futsunomitama", "Heavy gravity magic that crushes a given area", "M5"], ["K", "Yatanokurogarasu", "Enemy search within effect range, also reveals hidden enemies. Effect is exclusive for monsters and only works on monsters that the user has encountered before. Active Trigger", "M7"], ["K", "Yatanoshirogarasu", "Familia member search within effect range. Only works on those in the same Familia. Active Trigger", "M7"]],
      haruhime_sanjouno: [["S", "Uchide no Kozuchi", "Level boost magic that can only be used on a single target, after which an interval occurs before it can be cast again. It cannot be used on the caster", "M7"], ["S", "Kokonoe", "A special enchant magic that creates a maximum of nine tails on the user depending on their limit. The user adds the effects of a second magic they chant connect to each of the tails to…", "M12"], ["K", "Mikuzumenohou", "Increases the effects of the user's magic and improves mind usage", "M15"]],
      aiz_wallenstein: [["S", "Ariel", "Enchant‑type magic that imbues the caster and objects with wind, noted as being far beyond ordinary enchant magic.", "S1"], ["K", "Avenger", "Heavily increases the user's attack power against monsters, massively increases the user's attack power against dragon type monsters. Effect rises based on the user's hate)", "S9"]],
      lyu_leon: [["S", "Luminous Wind", "Wind and light element wide area attack magic that summons green stardust to attack enemies. The stardust gathers in several orbs which the user can release all at once to cover a wide area…", "M5"], ["S", "Noah Heal", "Healing magic capable of healing wounds and restoring the target's stamina, however, it takes certain amount of mind and time to heal to a certain degree such as broken bones. The effect…", "M6"], ["S", "Astraea Record", "Magic that allows the user to use magic from other people who have received Astraea's falna. Upon chanting, a barrier will form around the user, protecting them from attacks", "M18"], ["K", "Fairy Serenade", "Increases the effects of magic. Effect rises at night", "M6"], ["K", "Mind Load", "Increases power stat when attacking by using mind. Active trigger", "M6"], ["K", "Aero Mana", "Increases attack power the faster the user is running", "M6"], ["K", "Astrae Varmas", "|A passive skill that is always on and grants multiple buffs to people in a certain area around the user, including the user themself. It amplifies the skills, and increases the magic stat…", ""]],
      finn_deimne: [["S", "Hell Finegas", "Massively strengthens all of the user's abilities at the cost of proper judgement due to a heavy increase in the desire to battle", "S4"], ["S", "Tir na Nog", "Throwing magic. It adds the user's levels and all ability totals to their magic power during use. It can only be used once every 24 hours", "S8"], ["K", "Prum Spirit", "Boosts the effects of magic and skills in the face of adversity", "S8"], ["K", "Noble Brave", "Provides high resistance against mental attacks", "S8"], ["K", "Dia Fianna", "When wielding a spear, the user is temporarily able to use the development ability Spearman. The effects are dependent on the user's level", "S8"], ["K", "Command Howl", "Expands transmission functions when the user's shouts go over a certain point. During a melee, the increase in expansion changes in proportion to the scale of the battle", "S8"], ["K", "Ail mac Midna", "Provides high resistance against drowsiness, increases the user's ability to stay awake, and increases endurance against the fire element", "S8"]],
      riveria_ljos_alf: [["S", "Rea Laevateinn", "Wide area annihilation magic. It is the second level of Riveria's attack magic Vas Windheim", "S1"], ["S", "Wynn Fimbulvetr", "Extreme cold magic that is said to be able to even freeze time. It is the first level of Riveria's attack magic Vas Windheim", "S1"], ["S", "Veil Breath", "Green protection magic that raises the target's resistance against physical and magical attacks and also heals the target slightly. It is the second level of Riveria's defense magic Via…", "S2"], ["S", "Via Shilheim", "Barrier magic that completely blocks physical and magical attacks. It is the third level of Riveria's defense magic Via Shilheim", "S4"], ["S", "Vas Windheim", "It is the third level of Riveria's attack magic Vas Windheim", "S6"], ["S", "Liv Ilusio", "It is the first level of Riveria's defense magic Via Shilheim", "S6"], ["S", "Fil Eldis", "It is the first level of Riveria's healing magic Van Alheim", "S6"], ["S", "Luna Aldis", "It is the second level of Riveria's healing magic Van Alheim", "S6"], ["S", "Van Alheim", "It is the third level of Riveria's healing magic Van Alheim", "S6"], ["S", "Flare Burn", "Magic developed by the Elves for use without a falna. It requires the user to undergo training and rituals and use a long chant systematized during the ancient times. It has more than…", ""], ["K", "Fairy Anthem", "Increases the effects of the user's magic, increases attack range, and increases the power of the magic by a large amount based on the chant length", "S6"], ["K", "Alf Regina", "Raises the user's magic stat, strengthens the effects of the magic of all Elves within the user's magic circle, and converts the used magic energy of all Elves within the magic circle to…", "S6"]],
      gareth_landrock: [["S", "Earth Raid", "Enables the user to destroy the ground. Its strength is affected by the user's strength stat and it can only be cast when the user is on the ground", "S7"], ["K", "Dvergr Enhance", "Raises the user's strength stat by a large amount", "S7"], ["K", "Ardigalea", "Raises the user's endurance stat by a large amount and raises endurance against attack magic", "S7"]],
      bete_loga: [["S", "Hati", "Fire enchant magic which manifests as four flames located on each of the user's fists and feet. It absorbs magic power and damage, allowing it to potentially grow indefinitely", "S5"], ["K", "Fenris Wolf", "Improves user running speed", "S5"], ["K", "Solmani", "Improves strength and speed at acceleration", "S5"]],
      tiona_hiryute: [["K", "Berserk", "Strength rises every time the user takes damage", "S3"], ["K", "Intense Heat", "Raises the strength of all abilities by a large amount in a pinch", "S3"]],
      tione_hiryute: [["S", "List Iorum", "Magic that restrains the target based on a certain chance. The probability of the magic succeeding goes up based on the user's magic stat", "S4"], ["K", "Berserk", "Strength rises every time the user takes damage. Effect rises based on the user's anger level", "S4"], ["K", "Backdraft", "Raises the power of the user exceptionally high in a pinch", "S4"]],
      lefiya_viridis: [["S", "Fusillade Fallarica", "Fire element wide area attack magic", "S1"], ["S", "Elf Ring", "Summon burst magic that is able to use any Elf Magic. To use it, the user must know the chant and effects of the magic. It uses mind for the summon burst and for the magic summoned. If the…", "S1"], ["S", "Arcs Ray", "Single shot magic that can track enemies", "S2"], ["K", "Fairy Cannon", "Increases the effects of Magic. The effect doubles when used with attack Magic", "S2"], ["K", "Double Canon", "Lets the user keep the magic circle of magic they'd finished chanting as a ring on their left arm by using mind. Allows the user to use it whenever they wanted. The user is only able to…", "S12"]],
      asfi_al_andromeda: [["K", "Trismegistus", "When using tools, the effects are increased. When crafting tools, multiple effects are granted. When crafting tools, the advanced abilities Mystery, Alchemy, Mixing, and Oathcraft are…", ""], ["K", "Argeiphontes", "High resistance to sleep. When activated at will, the ability to sustain sleepless periods is strengthened in exchange for mind.", ""], ["K", "Petasos", "When flying, all flight-related abilities increase and all abilities are slightly modified.", ""], ["K", "Special General", "During battle, the Development Abilities Abnormal Resistance, Hunter, and Magic Defense temporarily manifest.", ""], ["K", "Andromedas", "During naval battles, magic power is weakened. When in close proximity to the ocean, all five senses are strengthened but the healing effects of magic and items on oneself are reduced.", ""]],
      aisha_belka: [["S", "Hell Kaios", "Magic that releases a red shockwave slash that is similar to a shark fin cutting through the water", "M7"]],
      cassandra_ilion: [["S", "Soullight", "An area healing spell that is able to increase its effect area based on the amount of mind the user uses", "M10"], ["S", "Cure Ephialtes", "Cures status ailments. It can also remove curses", "M10"], ["K", "Five Dimension Troia", "A mysterious skill. Can't be decoded. Its name doesn't appear in hieroglyphs", "M14"]],
      filvis_challia: [["S", "Dio Thyrsos", "Super short chant type magic that creates a blast of golden lightning", "S3"], ["S", "Dio Grail", "Creates a circular barrier that shines white. It is a super short chant type magic", "S3"], ["S", "Einsel", "Duplication magic and as a cost to use the magic, user's status is halved while the magic is active", "S12"], ["K", "Fairy Senior", "Increases the effects of the user's magic. Effect rises based on the user's sorrow", "S12"], ["K", "Monstrum Union", "Signifies that the user is a hybrid between child and monster, a neo irregular. Causes a status bug and anima erosion", "S12"], ["K", "Darklight", "Changes the light and wavelength of the user's magic and also adds anti healing to magic. Active trigger", "S12"]],
      ottar: [["S", "Hildis Vini", "Short chant super enchantment magic which covers the user's weapon in a golden light and greatly amplifies the power of an attack", ""], ["K", "Vana Arganture", "Allows the user to beastify, raising all abilities by an extremely large amount. Every use drains the user's stamina and mind by a large amount. Active trigger", ""], ["K", "Stortus Ottar", "Allows the user to use the development abilities Healing Power and Spirit Healing, and strengthens all development abilities when they continue to fight. The condition for the skill is in…", ""]],
      amid_teasanare: [["S", "Dia Fratel", "Top class healing magic capable of healing anything such as wounds, stamina, status ailments, and curses in a 5 meter radius. Once cast, the magic stays behind for a certain amount of time…", "S11"], ["S", "Tuired Well", "A powerful form of healing magic that creates a spring of holy water, a domain in which the user can maintain and restore the physical and mental strength of anyone submerged in the spring…", "S15"]],
      alicia_forestlight: [["S", "Hail Dust", "Wide area magic attack that fires magic bullets that freeze targets in all directions", "S10"]],
      alfia: [["S", "Satanas Verion", "Super short chant magic that hits enemies with blocks of sound", ""], ["S", "Silentium Eden", "Super short chant enchant magic that covers the user's body in a magic negating armor", ""], ["S", "Genos Angelus", "Super long chant magic that made a gigantic silver-grey bell manifest above the user's head and had an effect range of over 100 meters", ""], ["K", "Gif Blessing", "In exchange for making their status be in the Limit Off state all the time, the user suffers multiple abnormalities and all their abilities decrease over time at an accelerated rate when in…", ""], ["K", "Alme", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Vel Ardore", "name on record, effect not described; keep it vague and invent no numbers", ""]],
      ardee_varma: [["S", "Ghana Avimutta", "Restraining magic which lowers all the abilities of the target and has a high chance of forcibly causing them to stop", ""], ["S", "Dia Kaumundi", "Healing magic that also boosts the status of those affected by it for a limited time. The number of targets is dependent on the user's level", ""], ["K", "Ganapati Blood", "Slightly raises the user's status", ""], ["K", "Dharmas Argo", "A passive skill that is always on and boosts the status of those with falna in a certain area around the user. The amount boosted and the number of targets is dependent on the user's level", ""]],
      alf: [["S", "Rea Laevateinn", "Wide area annihilation magic. It is the second level of Riveria's attack magic Vas Windheim", "S1"], ["S", "Wynn Fimbulvetr", "Extreme cold magic that is said to be able to even freeze time. It is the first level of Riveria's attack magic Vas Windheim", "S1"], ["S", "Veil Breath", "Green protection magic that raises the target's resistance against physical and magical attacks and also heals the target slightly. It is the second level of Riveria's defense magic Via…", "S2"], ["S", "Via Shilheim", "Barrier magic that completely blocks physical and magical attacks. It is the third level of Riveria's defense magic Via Shilheim", "S4"], ["S", "Vas Windheim", "It is the third level of Riveria's attack magic Vas Windheim", "S6"], ["S", "Liv Ilusio", "It is the first level of Riveria's defense magic Via Shilheim", "S6"], ["S", "Fil Eldis", "It is the first level of Riveria's healing magic Van Alheim", "S6"], ["S", "Luna Aldis", "It is the second level of Riveria's healing magic Van Alheim", "S6"], ["S", "Van Alheim", "It is the third level of Riveria's healing magic Van Alheim", "S6"], ["S", "Flare Burn", "Magic developed by the Elves for use without a falna. It requires the user to undergo training and rituals and use a long chant systematized during the ancient times. It has more than…", ""], ["S", "Satanas Verion", "Super short chant magic that hits enemies with blocks of sound", ""], ["S", "Silentium Eden", "Super short chant enchant magic that covers the user's body in a magic negating armor", ""], ["S", "Genos Angelus", "Super long chant magic that made a gigantic silver-grey bell manifest above the user's head and had an effect range of over 100 meters", ""]],
      anya_fromel: [["S", "Remiste Felis", "A debuff magic with a super wide area range which creates a sound wave that lowers the status of anyone who hears it. It is one of the most powerful debuff magic and also hinders the…", "M18"]],
      allen_fromel: [["S", "Gralineze Fromel", "A magic that extremely increases the user's speed. It also increases their power in proportion to how fast they are", "M18"]],
      anakitty_autumn: [["S", "Paw Bash", "A striking-type magic that is influenced by the user's Strength. When the user is holding a bladed weapon, it is instead transformed into a slashing-type magic that is influenced by their…", "S15"], ["K", "Cat Walk", "Slightly increases the user's agility stat and improves their jumping ability. Its effects increase when the user is moving through rough terrain", "S15"], ["K", "Cat Returns", "Slightly increases the user's agility stat when they are near someone for whom they hold a certain level of affection. When they are near someone for whom their affection has surpassed the…", "S15"]],
      alize_lovell: [["S", "Agaris Alvesynth", "Powerful fire enchant magic that covers the user's legs and hands. It can also enchant weapons", "M14"], ["K", "Lubrude Bequia", "Raises the user's strength stat by a large amount when in combat, raises their endurance and dexterity stats by a large amount in the face of adversity, and raises their agility and magic…", ""], ["K", "Batleate Asyrath", "Increases the effects of the user's skills when fighting in close combat and increases the effects of their magic when in use", ""]],
      argana_kalif: [["C", "Kalima", "Allows the user to raise their status based on the amount of blood they drink from someone who has a falna. As there is no cap on how much the user's status can rise, the user can…", ""]],
      bache_kalif: [["S", "Velgus", "Enchant type magic that can imbue things with deadly poison. The poison is unblockable and is stronger than a Poison Vermis' poison, which is known to be deadly. The magic covers the…", "S6"]],
      kali: [["S", "Velgus", "Enchant type magic that can imbue things with deadly poison. The poison is unblockable and is stronger than a Poison Vermis' poison, which is known to be deadly. The magic covers the…", "S6"], ["C", "Kalima", "Allows the user to raise their status based on the amount of blood they drink from someone who has a falna. As there is no cap on how much the user's status can rise, the user can…", ""]],
      chloe_rollo: [["S", "Feles Cruz", "Creates two mirages of the user that move according to the user's will, though they are unable to attack or defend themselves", ""]],
      the_first_crozzo: [["S", "Will-o-Wisp", "Anti magic fire. If timed correctly it can cause an Ignis Fatuus and cause damage", "M4"]],
      daphne_lauros: [["S", "Raumure", "Protection magic that raises the user’s endurance and largely raises their agility. Its effectiveness depends on the user’s magic stat", "M10"], ["K", "Elios Passion", "Slightly raises the user's agility. Allows the user to temporarily obtain the development ability Escape if being chased", "M14"], ["K", "Laurus Wreath", "Heavily increases the user's endurance if exhausted or dying. The user can select where to activate and modifies their skin", "M14"]],
      demi_spirit: [["S", "Firestorm", "Super long chant magic that releases a huge firestorm reminiscent of a Flame Spirit", "S4"], ["S", "Meteor Swarm", "Long chant magic that releases a rain of huge meteors. It is Earth Spirit magic", "S4"], ["S", "Thunder Ray", "Short chant magic that releases a strong lance of thunder. It is Thunder Spirit magic", "S4"], ["S", "Icicle Edge", "Magic that releases a huge pillar of ice. It is Water Spirit magic", "S4"], ["S", "Light Burst", "Short chant magic that releases a blast of light. It is Light Spirit magic", "S4"], ["S", "Caelum Veil", "An electric element enchant magic the same as Aiz' Ariel that covers the user in electricity", "S7"], ["S", "Dark Roar", "Short chant magic that releases a wave of darkness. It is Darkness Spirit magic", "S12"]],
      dix_perdix: [["C", "Phobetor Daedalus", "A curse that bewitches and confuses the opponent. Upon casting, a red wave of light travels across the area, affecting everything it touches. If used on a limited amount of people, the user…", ""]],
      emma_flores: [["K", "Rein Amur", "Causes a rhapsodia among those with the same falna when conditions are met. The user is temporarily borrowing the status of their fellow familia members, and who they can borrow from is…", ""]],
      enoch: [["S", "Hoplizon Teleios", "Enchant magic that strengthens the user", ""], ["S", "Therapeia Teleios", "Magic that heals the user", ""], ["S", "Ekrixi Teleios", "Attack magic", ""]],
      fels: [["S", "Dia Panakeia", "Healing magic which creates colored spheres of light that heal the target. Its effects are comparable to an elixir", "M10"], ["S", "Dia Orpheus", "Resurrection magic only Fels knows. It succeeded for the first time in 800 years by reviving Wiene", "M10"]],
      feena: [["S", "Gale Blast", "Magic developed by the Elves for use without a falna. It requires the user to undergo training and rituals and use a long chant systematized during the ancient times. It has more than…", ""], ["S", "Flare Burn", "Magic developed by the Elves for use without a falna. It requires the user to undergo training and rituals and use a long chant systematized during the ancient times. It has more than…", ""], ["S", "Light Heal", "Magic developed by the Elves for use without a falna. It requires the user to undergo training and rituals and use a long chant systematized during the ancient times. It has more than…", ""]],
      hedin_selland: [["S", "Caelus Hildr", "Super short chant magic that shoots several lightning arrows over a wide range", ""], ["S", "Varian Hildr", "Super short chant lighting element magic", ""], ["S", "Laurus Hildr", "Lightning enchantment magic which grants power and speed comparable to Ariel and allows the target to perform lightning enchanted attacks that can cause paralysis to opponents by touching…", "M18"], ["K", "Hildr Blood", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Fairy Hildr", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Diu Hjaðningavíg", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Solvato Eo", "name on record, effect not described; keep it vague and invent no numbers", ""]],
      kaguya_gojouno: [["S", "Gokou", "Magic that creates five blades of lights that move at the same time as the user makes a slash with their real sword", ""], ["K", "Kaina Blood", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Tekiheni", "name on record, effect not described; keep it vague and invent no numbers", ""]],
      hyacinthus_clio: [["S", "Aro Zephyros", "A magic which creates a ring of fire of the west wind and shines like the sun. It is a homing magic and can also explode based on the chant", "M6"]],
      horn: [["S", "Vana Seith", "Transformation magic that allows the user to become Freya. When transformed, the user and Freya share each other's senses and are able to feel each other's emotions and hear each other's…", "M16"], ["K", "Dea Carta", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Vanadis Schul", "name on record, effect not described; keep it vague and invent no numbers", ""]],
      heith_velvet: [["S", "Zeo Gullveig", "Powerful healing magic capable of easily restoring someone from the brink of death", "M17"], ["S", "Earth Gullveig", "Healing magic that the user can cast on themself as well as others to automatically heal sustained injuries constantly", "M18"], ["K", "Marditas", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Flare Hrímnir", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Life Folkvangr", "name on record, effect not described; keep it vague and invent no numbers", ""]],
      karen_morris: [["K", "Never Retreat", "Strengthens the user's status as long as fighting one on one", ""], ["K", "Noblesse Oblige", "Strengthens the user's strength and agility when attacking an opponent they're facing directly", ""]],
      leon_vardenburg: [["S", "Blaze of Round", "A strengthening magic of twelve ranks. It creates weapons made from intense magic power for the user to wield. Whenever one is destroyed it creates the weapon of the next rank, and the…", "M20"]],
      lyra: [["S", "Mūs Mine", "Magic that creates a minefield", ""], ["K", "Ratts Phil", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Agile Salt", "name on record, effect not described; keep it vague and invent no numbers", ""]],
      merrill_tear: [["S", "Riwo Flare", "Magic that creates flames", "S3"]],
      mililia_soltz: [["S", "Silver Vine", "Magic that creates green magic circles at every place the user touches with their hand while reciting its chant, similar to planting seeds. When the user activates it, a myriad of vines of…", "S13"]],
      nahza_erisuis: [["S", "Darbh Daol", "Debuff magic which releases black particles that cover its target and weaken their status", "M6"]],
      natalinoe_cladfield: [["S", "Zarga Amalda", "Lightning element magic that fires ten thunderbolts which gather and overlap and then fall down on a wide area", "S13"], ["S", "Zarga Yale", "Magic that creates a magic circle over the user's head that fires thunderbolts", "S13"]],
      nina_tulle: [["S", "Magia Kris", "A healing magic that can heal wounds and restore stamina to multiple targets at a certain distance. It can also extend duration of buffs from other magic or items and reduces the target’s…", "M19"], ["S", "Lagriel Krisheim", "A rare healing magic that can heal all kinds of status abnormality. It creates a medium-sized white barrier where everyone within will be continuously healed and protected from…", "M19"]],
      oriana_drake: [["K", "Knight Wall", "Allows the user to protect others as long as they wields a weapon. Raises the user's endurance based on the amount of people they're trying to protect", ""]],
      primo_libera: [["S", "Lumine Pleiades", "Light element magic that creates beams of light which rain down at the target", ""]],
      ryuulu: [["S", "Wind Felicital", "Magic developed by the Elves for use without a falna. It requires the user to undergo training and rituals and use a long chant systematized during the ancient times. It has more than…", ""]],
      suu_lotti: [["K", "Punisher", "Increases the user's strength with every consecutive hit on opponent", ""]],
      talvi: [["S", "Beltane Träumerei", "A magic poison barrier to harm the Swamp King, although it also works on people. It burns the skin and eats it from the outside in, but its range is very short", ""]],
      valletta_grede: [["S", "Shaldo", "Barrier magic. The magic covers a certain area with reddish purple patterns and lowers the status of anyone that enters said area, unless the user makes them unaffected by it, in addition…", "S8"]],
      uskari: [["S", "Usko Nori", "Allows the user to materialize a weapon by turning the wind into a sword", ""]],
      van: [["S", "Vana Seith", "Transformation magic that allows the user to become Freya. When transformed, the user and Freya share each other's senses and are able to feel each other's emotions and hear each other's…", "M16"]],
      vivian_green: [["K", "Heat Barrage", "Increases all of the user's basic abilities", ""]],
      zald: [["S", "Rea Ambrosia", "Magic that coated the weapon of the user with intense flames. Upon unleashing the attack it was capable of covering a battlefield.", ""], ["K", "Deus Ambrosia", "Allows the user to eat beasts, humans, and monsters to increase their stats while the skill is active. The increase depends on what is eaten", ""], ["K", "Al Questa", "name on record, effect not described; keep it vague and invent no numbers", ""], ["K", "Niggle Gourmet", "name on record, effect not described; keep it vague and invent no numbers", ""]]
    }, PLACES = [
      { id: "orario", n: "Orario", m: "city", x: 900, y: 890, a: "orario|labyrinth city", img: [["orario", ""], ["aerial", "n"]], city: 1 },
      { id: "babel", n: "Babel", m: "city", x: 900, y: 890, a: "babel(?: tower)?|tower of babel", img: [["babel", ""], ["babelhall", ""]], d: "White tower of fifty storeys that shows from everywhere in the city. Ground floor and first basement are wide round halls; a sky-blue painted ceiling hangs above the ten-pace hole with its spiral stair. Showers, changing rooms, a cafeteria, a money exchange and treatment rooms sit low in the tower. Hephaistos Familia's shops fill the fourth to eighth floors, with cheap work by unknown smiths on the eighth. The Denatus meets on the thirtieth. Gods rent the floors above." },
      { id: "babelshop", n: "Babel, smith shops", m: "city", x: 900, y: 890, a: "(?:hephaistos|hephaestus)[^,]*babel|babel[^,]*(?:shop|store|armou?r|weapon)[^,]*", img: [["babelshop", ""]], d: "White tower of fifty storeys that shows from everywhere in the city. Ground floor and first basement are wide round halls; a sky-blue painted ceiling hangs above the ten-pace hole with its spiral stair. Showers, changing rooms, a cafeteria, a money exchange and treatment rooms sit low in the tower. Hephaistos Familia's shops fill the fourth to eighth floors, with cheap work by unknown smiths on the eighth. The Denatus meets on the thirtieth. Gods rent the floors above." },
      { id: "denatus", n: "Denatus hall, Babel", m: "city", x: 900, y: 890, a: "denatus(?: hall)?", img: [["babelhall", ""], ["babel", ""]], d: "White tower of fifty storeys that shows from everywhere in the city. Ground floor and first basement are wide round halls; a sky-blue painted ceiling hangs above the ten-pace hole with its spiral stair. Showers, changing rooms, a cafeteria, a money exchange and treatment rooms sit low in the tower. Hephaistos Familia's shops fill the fourth to eighth floors, with cheap work by unknown smiths on the eighth. The Denatus meets on the thirtieth. Gods rent the floors above." },
      { id: "freyafloor", n: "Freya's floor, top of Babel", m: "city", x: 900, y: 890, a: "freya'?s (?:floor|room|chamber|throne|suite)[^,]*|top floor of babel|babel[^,]*top floor", img: [["aerial", ""], ["babel", ""]], d: "White tower of fifty storeys that shows from everywhere in the city. Ground floor and first basement are wide round halls; a sky-blue painted ceiling hangs above the ten-pace hole with its spiral stair. Showers, changing rooms, a cafeteria, a money exchange and treatment rooms sit low in the tower. Hephaistos Familia's shops fill the fourth to eighth floors, with cheap work by unknown smiths on the eighth. The Denatus meets on the thirtieth. Gods rent the floors above." },
      { id: "entrance", n: "Entrance of the Dungeon", m: "city", x: 900, y: 890, a: "(?:dungeon )?entrance hall|dungeon (?:entrance|gate)|great hole|spiral stair(?:case|s)?|babel[^,]*(?:basement|ground floor|first floor)[^,]*", img: [["stairs", ""], ["babelhall", ""]], d: "White tower of fifty storeys that shows from everywhere in the city. Ground floor and first basement are wide round halls; a sky-blue painted ceiling hangs above the ten-pace hole with its spiral stair. Showers, changing rooms, a cafeteria, a money exchange and treatment rooms sit low in the tower. Hephaistos Familia's shops fill the fourth to eighth floors, with cheap work by unknown smiths on the eighth. The Denatus meets on the thirtieth. Gods rent the floors above." },
      { id: "park", n: "Central Park", m: "city", x: 900, y: 960, a: "central (?:park|plaza|square)", img: [["park", ""], ["babel", ""]], d: "Lawn, trees, fountains, benches, white stone paths, crowds in armour at dawn. Parties meet here before a descent. Expeditions form up here with cargo carts, and the whole city comes to see them off." },
      { id: "guild", n: "Guild Headquarters", m: "city", x: 565, y: 600, a: "guild(?: headquarters| hq| hall| lobby| building| counter| office)?|(?:the )?pantheon|consultation (?:room|booth)|exchange counter", img: [["guild", ""]], d: "A white marble temple front, a high lobby with a row of counters, notice boards, exchange windows and small soundproof consultation rooms. Registration, advisers such as Eina and Misha, quests, maps, the exchange of magic stones. Officials work on the floor above. Below ground is the chamber where Ouranos prays by four torches." },
      { id: "prayer", n: "Chamber of Prayer", m: "city", x: 565, y: 600, a: "chamber of prayers?|room of prayer|ouranos'?s? (?:chamber|altar)", img: [["prayer", ""]], d: "A stone altar room with four torches and a great throne. Ouranos prays here to hold the Dungeon down. Fels and a few Xenos know the hidden way." },
      { id: "hephshop", n: "Hephaistos Familia shop", m: "city", x: 672, y: 634, a: "(?:hephaistos|hephaestus)(?: familia)?'?s? (?:northwest )?(?:shop|store|branch|headquarters|office)", img: [["hephstore", ""], ["babelshop", ""]], d: "Red front, show windows with weapons at prices with eight zeros. Bell stares through the glass on day one." },
      { id: "church", n: "Hestia's old church", m: "city", x: 410, y: 815, a: "(?:abandoned|old|ruined|run-?down|hidden) church[^,]*|hidden room|church basement|room under the church|hestia'?s church", img: [["church", ""]], d: "A half-fallen church with a broken goddess statue and grass between the flagstones; below a hidden stair is one small room with a bed, sofa, sink and magic-stone lamp. Home of Hestia and Bell from the first volume until Apollo Familia burns and breaks it." },
      { id: "hostess", n: "The Hostess of Fertility", m: "city", x: 655, y: 872, a: "(?:the )?hostess of fertility[^,]*|benevolent mistress|mia'?s (?:tavern|pub|bar)", img: [["hostess1", ""], ["hostess3", "n"], ["hostess2", ""]], d: "Two-storey stone tavern with carved double doors, warm lamps, long counter, a terrace, and a back building with an inner garden. Mia Grand cooks and rules. Syr, Lyu, Anya, Chloe and Runoa serve. Loki Familia celebrates here. Large plates, high prices, no brawls that Mia did not start." },
      { id: "hearth", n: "Hearthstone Manor", m: "city", x: 662, y: 1012, a: "hearth(?:stone)? (?:manor|mansion)|kamado mansion|hestia familia(?:'s)? (?:home|manor|mansion|house|base)", img: [["hearth", ""]], d: "Three-storey mansion with iron fence, front garden, inner court, corridor wings, an Eastern-style bath, Welf's stone forge behind, and the flame-and-bell crest over the door. Home of Hestia Familia after they win it from Apollo. Lili handles the accounts, Haruhime and Mikoto the house." },
      { id: "twilight", n: "Twilight Manor", m: "city", x: 938, y: 170, a: "twilight manor|loki familia(?:'s)? (?:home|manor|mansion|base|castle)", img: [["twilight", ""]], d: "A cluster of tall reddish-brown towers joined by bridges, like flames; the highest is Loki's. Gate guards day and night, an inner court, a great dining hall, a library, a reception room. Home of Loki Familia: men and women in separate towers, breakfast together." },
      { id: "folkvangr", n: "Folkvangr", m: "city", x: 1020, y: 1575, a: "folkvang(?:r|ur)?|freya familia(?:'s)? (?:home|manor|base|headquarters)|house of the goddess", img: [["c_folkvangr", ""]], d: "A wide green field inside four walls like a small country, with a hill and a palace-like hall at its centre. Freya's people fight one another here from sunrise to sunset, and the healers put them back together." },
      { id: "daedalus", n: "Daedalus Street", m: "city", x: 1478, y: 985, a: "daedalus (?:street|district|slum)|labyrinth district|the slums", img: [["daedalus", ""]], d: "Stairs, bridges, dead ends and stacked houses built by a mad architect. Red arrow marks on walls lead out; laundry overhead; poor families and people who do not want to be found. Monsterphilia ends here for Bell and Hestia. Under it lies Knossos. Wiene's flight ends here." },
      { id: "orphanage", n: "Maria's Orphanage", m: "city", x: 1552, y: 1070, a: "(?:maria'?s )?orphanage", img: [["orphanage", ""], ["daedalus", ""]], d: "An old church with patched roof and a yard of children. Maria Martel raises Lai, Fina, Ruu, the half-elf Ossian and many more. Syr brings food and helps out." },
      { id: "colosseum", n: "The Coliseum", m: "city", x: 1590, y: 862, a: "(?:the )?(?:coliseum|colosseum|amphitheat(?:er|re|rum)|amphitheatron|arena)", img: [["colosseum", ""]], d: "A huge stone ring with tiers of seats around a sand floor, waiting pens below. Ganesha Familia tames monsters in public for Monsterphilia. The Orariopiad finals use it." },
      { id: "amor", n: "Amour Square", m: "city", x: 590, y: 1160, a: "amou?r square", img: [["amor", ""]], d: "A small round plaza with flower beds and a goddess statue where couples meet. Bell waits here for Hestia, and later for Syr." },
      { id: "casino", n: "El Dorado Resort", m: "city", x: 1e3, y: 1390, a: "el dorado(?: resort)?|(?:grand )?casino[^,]*", img: [["c_casino", ""]], d: "Gold front, red carpet, card tables, a VIP room behind guarded doors. Lyu and Syr come here in evening dress to get Anna Kreiz back from the false Terry Cervantes." },
      { id: "pleasure", n: "The Pleasure Quarter", m: "city", x: 1100, y: 1375, a: "pleasure (?:quarter|district)|entertainment district|night district|red.light district", img: [["pleasure", "n"], ["c_casino", ""]], d: "Red-lit streets in styles from desert to Far East, high walls between houses. Ishtar Familia rules it. Bell gets lost here and meets Haruhime. Keep what happens inside off the page." },
      { id: "belit", n: "Belit Babili", m: "city", x: 1180, y: 1455, a: "belit babili|ishtar'?s palace|ishtar familia(?:'s)? (?:home|palace|base)", img: [["c_belit", ""], ["pleasure", ""]], d: "A palace taller than anything but Babel, gold and stone, with a floating garden joined by a bridge. Ishtar's seat and the place of the killing stone ritual." },
      { id: "bluepharm", n: "The Blue Pharmacy", m: "city", x: 262, y: 790, a: "blue pharmacy|miach(?:'s| familia'?s?) (?:shop|home|store|pharmacy)|miach familia", img: [["bluepharm", ""]], d: "A narrow wooden shop with a sign of a perfect human body, shelves of blue bottles. Miach, Nahza, and later Daphne and Cassandra. The Dual Potion was made here." },
      { id: "diancecht", n: "Dian Cecht's clinic", m: "city", x: 488, y: 460, a: "dian cecht(?:'s| familia'?s?)?(?: (?:clinic|home|pharmacy|hospital|shop|treatment (?:room|centre|center)))?|ami?i?d'?s clinic", img: [["diancecht", ""]], d: "A clean white building with an emblem of light and herbs. Amid Teasanare heals here, sells elixirs, and shuts the door on her own god's sales talk." },
      { id: "hammers", n: "Three Hammers Forge", m: "city", x: 698, y: 425, a: "three hammers? forge|goibniu(?:'s| familia'?s?) (?:forge|home|workshop)", img: [["hammers", ""]], d: "Dim, single-storey, hot, with three hammers on the sign. Goibniu's few smiths work by order only. Desperate and Urga come from here." },
      { id: "workshops", n: "The Industrial District", m: "city", x: 1370, y: 690, a: "industrial district|welf'?s (?:workshop|forge|smithy)|workshop district|(?:hephaistos|hephaestus)(?: familia)?'?s? (?:workshops?|forges?|workplaces?)|smithy|forge", img: [["forges", ""]], d: "Rows of small forges, soot, the sound of hammers day and night; magic-stone goods factories next door. Each smith gets a workshop. Welf's is a plain shack until he moves to Hearthstone Manor." },
      { id: "wasp", n: "The Flaming Wasp", m: "city", x: 840, y: 1560, a: "flaming wasp|hibachi ?tei|fire bee", img: [["hibachi", ""], ["c_tavern", ""]], d: "Noisy, cheap, dwarf-friendly tavern with a wasp on the sign and a bright red drink. Bell, Welf and Lili drink here; Apollo Familia's Luan picks the fight that starts the War Game." },
      { id: "witch", n: "The Witch's Secret House", m: "city", x: 372, y: 560, a: "witch'?s secret house|lenoa'?s shop|magic shop", img: [["gnome", ""]], d: "A cellar shop with coloured jars, bones and a bubbling pot. Old Lenoa, a mage who sells and tunes staffs and magic gems. Riveria and Lefiya are customers." },
      { id: "gnome", n: "The gnome exchange", m: "city", x: 565, y: 832, a: "gnome (?:trader|exchange|shop|trading)[^,]*|bom'?s shop", img: [["gnome", ""]] },
      { id: "market", n: "Market Street", m: "city", x: 318, y: 1128, a: "(?:open-?air )?market(?: street| area| district| square)?|bazaar", img: [["c_market", ""]], d: "Stalls of food, cloth and second-hand gear. Households shop here in the morning. Haruhime and Mikoto carry the baskets." },
      { id: "freemarket", n: "The Free Market", m: "city", x: 258, y: 1218, a: "free market|flea market", img: [["c_market", ""]], d: "Stalls of food, cloth and second-hand gear. Households shop here in the morning. Haruhime and Mikoto carry the baskets." },
      { id: "trading", n: "The Trading Post", m: "city", x: 420, y: 1330, a: "trading post|spoon aqua", img: [["c_trade", ""]], d: "Warehouses, scales, foreign ships' goods, customs desks. The Guild taxes what enters and leaves; gods who trade gather here." },
      { id: "storehouse", n: "The storehouses", m: "city", x: 182, y: 1090, a: "storehouses?|warehouse[^,]*", img: [["c_trade", ""]] },
      { id: "graveyard", n: "First Graveyard", m: "city", x: 1440, y: 1270, a: "(?:first |adventurers?'? )?(?:graveyard|cemetery)", img: [["graveyard", ""]], d: "White stones in rows, a tall monument to old heroes, flowers. Loki Familia comes after each expedition. Astraea Familia's true graves are on the eighteenth floor." },
      { id: "ganesha", n: "I Am Ganesha", m: "city", x: 1140, y: 1130, a: "i ?am ganesha|ganesha familia(?:'s)? (?:home|base|headquarters)|ganesha'?s (?:home|manor|mansion)", img: [["ganesha", ""]], d: "A thirty-metre statue of the god sitting cross-legged; the door is between the legs. The Banquet of the Gods is held here; Shakti's people pretend not to mind." },
      { id: "takemi", n: "Takemikazuchi Familia's tenement", m: "city", x: 520, y: 360, a: "takemikazuchi(?:'s| familia'?s?) (?:tenement|home|house|base|lodging)|tenement", img: [["c_tenement", ""]], d: "A poor wooden row house with a small yard for practice. Takemikazuchi, Ouka, Chigusa and the rest, thin rice and good manners." },
      { id: "library", n: "Gnome's Great Library", m: "city", x: 812, y: 560, a: "(?:gnome'?s )?great library|library", img: [["c_library", ""]], d: "Tall dusty shelves and gnome clerks. A public place to read heroes' tales. Lili also knows the gnome trader who changes goods for coin." },
      { id: "eina", n: "Eina's apartment", m: "city", x: 768, y: 285, a: "eina'?s (?:apartment|room|home|flat)|guild (?:staff )?housing", img: [["c_room", ""]], d: "One tidy room, books, a small balcony. Eina and visits from Misha; Nina hears of it in letters." },
      { id: "wall", n: "The city wall", m: "city", x: 655, y: 135, a: "(?:city |outer |northwest |northern |north |top of the )?walls?|on the wall|atop the wall|battlements", img: [["wall", ""]], d: "High and thick, with old watch rooms inside and a wide walk on top; dawn comes first here. Aiz trains Bell on the northwest wall. The view shows Babel to one side, plain and mountains to the other." },
      { id: "stardust", n: "Stardust Garden", m: "city", x: 1090, y: 330, a: "stardust garden|astraea familia(?:'s)? (?:home|base|house)", img: [["c_stardust", ""]], d: "An elegant white house. Home of Astraea Familia in the dark years." },
      { id: "wishe", n: "Cafe Wishe", m: "city", x: 655, y: 1052, a: "caf[eé] wishe|wishe caf[eé]|caf[eé]|tea ?house|terrace", img: [["c_cafe", ""]] },
      { id: "pallum", n: "The pallum's hidden tavern", m: "city", x: 262, y: 1340, a: "pallum'?s hidden tavern", img: [["c_tavern", ""]] },
      { id: "tavern", n: "A tavern", m: "city", x: 720, y: 1240, a: "tavern|pub|bar|inn", img: [["c_tavern", ""]] },
      { id: "demeterhome", n: "Demeter Familia's home", m: "city", x: 330, y: 1010, a: "demeter(?:'s| familia'?s?) (?:home|house|granary)", img: [["c_farms", ""]], d: "Wheat, vegetables, warm light, flour on aprons. The city eats because of them. The household is broken during the Enyo affair and mended later." },
      { id: "jaga", n: "Jagamaru-kun stall", m: "city", x: 900, y: 255, a: "jaga ?maru(?:-?kun|kun)?[^,]*|potato (?:puff|snack|croquette)[^,]*", img: [["jaga", ""]] },
      { id: "clothes", n: "Clothing shops, North Main Street", m: "city", x: 900, y: 490, a: "cloth(?:es|ing) (?:shops?|stores?)|boutique|tailor'?s?", img: [["clothes", ""]] },
      { id: "cathedral", n: "Saint Fulland's Cathedral", m: "city", x: 388, y: 665, a: "(?:saint |st\\.? )?fulland'?s? cathedral|cathedral", img: [["church", ""]] },
      { id: "st_north", n: "North Main Street", m: "city", x: 900, y: 460, a: "north main(?: street| st\\.?)?|north (?:gate|road|avenue)", img: [["c_street", ""], ["m_north", ""]], d: "Bright shop windows; residential lanes behind; many races in their own quarters. Clothes shops for every race and body. Lili and Eina shop here, and Loki Familia's girls take Lefiya along.", st: 1 },
      { id: "st_ne", n: "Northeast Main Street", m: "city", x: 1204, y: 586, a: "north-?east main(?: street| st\\.?)?|north-?east (?:gate|road|avenue)", img: [["c_street", ""], ["m_ne", ""]], st: 1 },
      { id: "st_east", n: "East Main Street", m: "city", x: 1330, y: 890, a: "east main(?: street| st\\.?)?|east (?:gate|road|avenue)", img: [["c_street", ""], ["m_east", ""]], d: "Wide road of stalls and inns made for spectators; Guild-owned buildings all around. Leads to the Coliseum and is packed on Monsterphilia.", st: 1 },
      { id: "st_se", n: "Southeast Main Street", m: "city", x: 1204, y: 1194, a: "south-?east main(?: street| st\\.?)?|south-?east (?:gate|road|avenue)", img: [["c_street", ""], ["m_se", ""]], st: 1 },
      { id: "st_south", n: "South Main Street", m: "city", x: 900, y: 1320, a: "south main(?: street| st\\.?)?|south (?:gate|road|avenue)|shopping district", img: [["c_street", ""], ["m_south", ""]], d: "Theatres, big restaurants, casinos, jewellers, light until morning. The richest night street. The Grand Casino quarter belongs to foreign countries, beyond the Guild's easy reach.", st: 1 },
      { id: "st_sw", n: "Southwest Main Street", m: "city", x: 596, y: 1194, a: "south-?west main(?: street| st\\.?)?|south-?west (?:gate|road|avenue)", img: [["c_street", ""], ["m_sw", ""]], d: "Traders' carts, warehouses, foreign faces. Amour Square opens off it.", st: 1 },
      { id: "st_west", n: "West Main Street", m: "city", x: 470, y: 890, a: "west main(?: street| st\\.?)?|west (?:gate|road|avenue)", img: [["c_street", ""], ["m_west", ""]], d: "Stone houses, taverns, workers without a Falna going home at dusk. The Hostess of Fertility stands here, and Bell runs along it every morning.", st: 1 },
      { id: "st_nw", n: "Northwest Main Street", m: "city", x: 596, y: 586, a: "north-?west main(?: street| st\\.?)?|north-?west (?:gate|road|avenue)|adventurers?'? ?way|adventurers'? street", img: [["c_street", ""], ["m_nw", ""]], d: "Weapon shops, item shops, taverns and the Guild's white front. Where adventurers live their daytime life.", st: 1 },
      { id: "d_nw", n: "Northwest district", m: "city", x: 381, y: 680, a: "north-?west(?:ern)? (?:district|side|quarter|block)", img: [["m_d_nw", ""], ["c_street", ""]], st: 1 },
      { id: "d_n", n: "North district", m: "city", x: 690, y: 371, a: "north(?:ern)? (?:district|side|quarter)", img: [["m_d_n", ""], ["c_street", ""]], st: 1 },
      { id: "d_ne", n: "North side", m: "city", x: 1110, y: 371, a: "north-?east(?:ern)? (?:district|side|quarter)", img: [["m_d_ne", ""], ["c_street", ""]], st: 1 },
      { id: "d_ese", n: "East district", m: "city", x: 1419, y: 1100, a: "east(?:ern)? (?:district|side|quarter)", img: [["m_d_ese", ""], ["c_street", ""]], st: 1 },
      { id: "d_sse", n: "Southeast district", m: "city", x: 1119, y: 1405, a: "south-?east(?:ern)? (?:district|side|quarter)", img: [["m_d_sse", ""], ["c_street", ""]], st: 1 },
      { id: "d_ssw", n: "Shopping district", m: "city", x: 690, y: 1409, a: "south(?:ern)? (?:district|side|quarter)", img: [["m_d_ssw", ""], ["c_street", ""]], st: 1 },
      { id: "d_w", n: "West district", m: "city", x: 385, y: 1109, a: "(?:south-?)?west(?:ern)? (?:district|side|quarter)", img: [["m_d_w", ""], ["c_street", ""]], st: 1 },
      { id: "alley", n: "A back street", m: "city", x: 560, y: 690, a: "back ?(?:street|alley)[^,]*|alley(?:way)?s?|side street[^,]*", img: [["daedalus", ""], ["gnome", ""]], st: 1 },
      { id: "country", n: "Outside Orario", m: "region", x: 1010, y: 860, a: "outside (?:the )?(?:orario|city|walls?)|(?:the )?road|highway|plains?|wilderness|countryside", img: [["orario", ""], ["c_farms", ""]] },
      { id: "meren", n: "Meren", m: "region", x: 640, y: 1005, a: "(?:port )?m[ei]?[lr]en|harbou?r|docks?|fish market|njord familia[^,]*", img: [["melen", ""], ["c_harbour", ""]], d: "A brackish harbour town of white walls, fish markets, big ships and gulls. Njord Familia fishes, the Guild has a branch, Murdock governs. Kali Familia lands here in Sword Oratoria 6. The School District ship moors here." },
      { id: "lolog", n: "Lolog Lake", m: "region", x: 500, y: 1075, a: "lo+log lake|lake lolog|lake ?bed", img: [["c_lake", ""], ["seal", ""]], d: "Salt and sweet water mixed, wide as a sea arm. The way from the Dungeon's lower floors was once open here." },
      { id: "school", n: "The School District", m: "region", x: 520, y: 1050, a: "school district|hringhorni|breithablik|class ?room|academy|dormitory|headmaster'?s office", img: [["c_school", ""]], d: "Three round decks like floating islands with towers, classrooms, dormitories, workshops and a gate; Breithablik is Balder's seat. About ten thousand students, teachers led by Leon, Balder as headmaster. Bell is here as Rapi Flemish in Main Volume 19." },
      { id: "farms", n: "Demeter's fields", m: "region", x: 720, y: 830, a: "farms?|(?:wheat |demeter'?s )?fields?|orchards?", img: [["c_farms", ""]], d: "Wheat, vegetables, warm light, flour on aprons. The city eats because of them. The household is broken during the Enyo affair and mended later." },
      { id: "shreme", n: "Shreme Castle", m: "region", x: 1240, y: 1120, a: "(?:old )?shr[ei]?[ea]me[^,]*|old castle(?: ruins)?", img: [["shreme", ""]], d: "An old fortress with a thick outer wall and one gate. Stage of the War Game against Apollo." },
      { id: "agris", n: "Agris", m: "region", x: 1330, y: 1190, a: "agris", img: [["shreme", ""], ["c_street", ""]] },
      { id: "seoro", n: "Seoro Forest", m: "region", x: 1270, y: 790, a: "seo[rl]o(?: forest)?", img: [["seoro", ""]], d: "Deep old trees and descendants of Dungeon monsters. Bloodsaurus eggs for the Dual Potion are taken here." },
      { id: "alf", n: "Alf Mountains", m: "region", x: 1600, y: 760, a: "al[fv] mountains?", img: [["c_beor", ""], ["seoro", ""]] },
      { id: "beor", n: "Beor Mountains", m: "region", x: 700, y: 250, a: "beo[rl](?: mountains?)?", img: [["c_beor", ""]], d: "Steep, cold, poor roads, hidden lakes and monsters' descendants. Bell, Aiz and Hestia fall into a ravine here and are taken in by Edas." },
      { id: "edas", n: "Edas Village", m: "region", x: 870, y: 265, a: "edas(?: village)?", img: [["c_edas", ""], ["c_beor", ""]], d: "Small wooden houses guarded by black scales of the One-Eyed Dragon on a shrine. Old Kam, who loved the goddess Brigid all his life, dies here; a harvest dance; Aiz turns from the scales in hate." },
      { id: "rakia", n: "The road to Rakia", m: "region", x: 30, y: 515, a: "rakia", img: [["cormac", ""]] },
      { id: "desert", n: "The Kaios Desert", m: "region", x: 1500, y: 1390, a: "kaios(?: desert)?|desert|lioad(?: town)?|shalzard|israfan|gran sol", img: [["dedine", ""]] },
      { id: "blackdesert", n: "The Black Desert", m: "region", x: 690, y: 40, a: "black desert|dedine", img: [["blackdesert", ""], ["dedine", ""]] },
      { id: "elsos", n: "Elsos Ruins", m: "region", x: 1500, y: 1390, a: "elsos[^,]*", img: [["elsos", ""]] },
      { id: "lakrios", n: "Lakrios", m: "region", x: 1500, y: 1390, a: "lakrios", img: [["lakrios", ""]] },
      { id: "telskyura", n: "Telskyura", m: "region", x: 1560, y: 1390, a: "telsk[yi]ura", img: [["cormac", ""]] },
      { id: "fareast", n: "The Far East", m: "region", x: 1780, y: 640, a: "far east", img: [["c_tenement", ""]] },
      { id: "d1", n: "Floors 1 to 4", m: "dungeon", x: 650, y: 760, a: "beginning road|upper floors?", img: [["early", ""]], fl: [1, 4], i: ["Pale blue walls, soft light, simple passages. The Beginning Road is a very wide hall that everybody uses", "Goblins, Kobolds, Dungeon Lizards, now and then a Jack Bird", "New Level 1 adventurers with grades I to H. People die from going too deep on a good day", "Exit is never far"] },
      { id: "d5", n: "Floors 5 to 7", m: "dungeon", x: 650, y: 888, a: "\\0", img: [["f5", ""]], fl: [5, 7], i: ["Pale green walls, more branches, faster births", "War Shadows, Frog Shooters, Killer Ants, Purple Moths, Needle Rabbits, Blue Papilios at a hidden spring", "Grade G or better. Killer Ants call more ants when wounded. This is the first real graveyard", "A chased Minotaur caught Bell on the fifth"] },
      { id: "d8", n: "Floors 8 and 9", m: "dungeon", x: 650, y: 952, a: "\\0", img: [["d_moss", ""]], fl: [8, 9], i: ["Brown walls with moss, big rooms with high ceilings, short grass, bright light", "Stronger Goblins and Kobolds and everything from above", "Grade E or better", "Bell kills the trained Minotaur on the ninth"] },
      { id: "d10", n: "Mist Labyrinth, floors 10 to 12", m: "dungeon", x: 650, y: 1048, a: "mist labyrinth", img: [["f10", ""]], fl: [10, 12], i: ["Grass, dead trees and white mist that thickens floor by floor", "Orcs, Imps, Bad Bats, Silverbacks, Hard Armoreds, rarely an Infant Dragon. Dead trees become clubs", "Grade B or better and a party", "The last floors before the First Line"] },
      { id: "d13", n: "Cave Labyrinth, floors 13 to 17", m: "dungeon", x: 650, y: 1150, a: "cave labyrinth|first line|middle floors?", img: [["d_caves", ""], ["f16", ""]], fl: [13, 17], i: ["Grey rock, damp air, poor light, long tunnels and pits that drop to lower floors", "Hellhounds, Al-miraj, Dungeon Worms, Minotaurs, Ligerfangs, Lamia-type rarities", "Level 2 party, salamander wool against Hellhound fire. Most parties die on the thirteenth because of fire from a distance", "Pass parades happen here"] },
      { id: "d17", n: "Great Wall of Sorrows", m: "dungeon", x: 650, y: 1273, a: "(?:great )?wall of (?:sorrows?|grief)|goliath'?s (?:room|hall)", img: [["d_sorrows", ""]], fl: [17, 17], i: ["A smooth cream-white wall a hundred paces long and very high, at the end of the seventeenth floor", "Only one thing is born from it: Goliath, about every two weeks", "Large raid of Level 2 with leaders above that, or run past into the tunnel", "Rivira's people often kill it for the trade road"] },
      { id: "d18", n: "Under Resort, floor 18", m: "dungeon", x: 650, y: 1383, a: "under resort|safe (?:floor|zone|point)|crystal sky", img: [["f18", ""]], fl: [18, 18], i: ["Forest, lake, grassland and one giant tree, under a ceiling of white and blue crystals that brighten and dim like day and night", "Nothing is born here. Monsters wander up from below", "Safe floor: camps, water, fruit. Astraea Familia's graves are in the eastern woods", "The Black Goliath fell here"] },
      { id: "rivira", n: "Rivira", m: "dungeon", x: 650, y: 1383, a: "rivira[^,]*|willy'?s inn|crystal square|town on the eighteenth[^,]*", img: [["rivira", ""], ["f18", ""]], fl: [18, 18], i: ["A town on a cliff island above the lake: tents, plank huts, crystals, a wall of logs", "Bors Elder is its boss by loudness. Willy keeps the inn in a cave", "Everything costs many times the surface price and is written on credit to your Familia. Knives stay near", "Destroyed and rebuilt more than three hundred times; again in Sword Oratoria 2 and Main Volume 13"] },
      { id: "d19", n: "Great Tree Labyrinth, floors 19 to 24", m: "dungeon", x: 650, y: 1550, a: "(?:large|great|colossal|giant) tree labyrinth|tree labyrinth", img: [["d_trees", ""], ["f24", ""]], fl: [19, 24], i: ["Walls of living wood, glowing moss, giant mushrooms, flowers", "Bugbears, Mad Beetles, Deadly Hornets, Gun Libellulas, Dark Fungi, Lizardmen, Firebirds, Green Dragons near jewel trees", "Level 2 with antidotes, better Level 3. Poison and flying enemies", "The Xenos had a village on the twentieth; the pantry of the twenty-fourth was a plant nursery of the Evils"] },
      { id: "d25", n: "Water City, floors 25 to 27", m: "dungeon", x: 650, y: 1829, a: "water (?:city|capital|metropolis)|great falls?|lower floors?", img: [["falls", ""]], fl: [25, 27], i: ["Blue-green cave world around one waterfall four hundred paces high that drops through three floors", "Mermen, Sirens, Harpies, Blue Crabs, Raider Fish, Devil Mosquitoes, Iguazu, Lamia; Amphisbaena is born in the falls' basin", "Level 3 party; Undine cloth. Fighting in water needs special abilities", "The 27th Floor Nightmare killed many Familias six years ago; Bell falls from here with the Juggernaut"] },
      { id: "d28", n: "Under Garden, floor 28", m: "dungeon", x: 650, y: 1994, a: "under garden", img: [["d_garden", ""]], fl: [28, 28], i: ["A quiet garden floor of moss and springs", "Nothing is born", "Safe floor; a rest place before the ravine", ""] },
      { id: "d29", n: "Jungle Ravine, floors 29 to 32", m: "dungeon", x: 650, y: 2076, a: "jungle (?:ravine|valley|gorge)", img: [["f30", ""]], fl: [29, 32], i: ["Hot jungle in deep gorges", "Bloodsauruses, big reptiles, Green Dragon relatives", "Level 3 to 4 parties", "The pantry of the thirtieth holds the first sign of the orb"] },
      { id: "d33", n: "Sand Land, floors 33 to 36", m: "dungeon", x: 650, y: 2220, a: "sand land|desert floor", img: [["d_sand", ""]], fl: [33, 36], i: ["Desert caverns with dunes; the last one is cold as night with an oasis", "Sand worms, scorpions, poison insects", "Water is the real enemy", ""] },
      { id: "d37", n: "White Palace, floor 37", m: "dungeon", x: 650, y: 2395, a: "white palace|throne room of (?:the )?udaeus|udaeus'?s? (?:room|hall|throne)", img: [["d_deep", ""], ["below37", ""]], fl: [37, 37], i: ["Milky white walls so high the ceiling is black, five ring walls around a throne room, as big as Orario", "Spartoi, Skull Sheep, Lizardman Elites, Obsidian Soldiers, Loup-garous, Barbarians, Peludas; Udaeus in the Throne Room", "Level 4 parties with light. First of the Deep Floors", "Bell and Lyu survive four days here; Juggernaut hunts here"] },
      { id: "col37", n: "Colosseum of floor 37", m: "dungeon", x: 650, y: 2395, a: "colosseum of (?:the )?(?:37th|thirty-seventh)[^,]*", img: [["col1", ""], ["col2", ""]], fl: [37, 37], i: ["A round pit in the east of the Warriors' ring", "Monsters are born without end up to a fixed number and kill one another all the time", "Nobody goes in by choice. A hidden spring runs beneath it", ""] },
      { id: "d38", n: "Deep floors 38 to 43", m: "dungeon", x: 650, y: 2531, a: "under ?bridge|deep floors?|deep levels?", img: [["d_bridge", ""], ["d_deep", ""]], fl: [38, 43], i: ["A great stone bridge land across a gulf", "Nothing is born", "Safe floor for expeditions", ""] },
      { id: "d44", n: "Crimson Mountains, floors 44 to 48", m: "dungeon", x: 650, y: 2766, a: "crimson mountains?|volcan(?:o|ic)[^,]*", img: [["d_crimson", ""]], fl: [44, 48], i: ["Red volcano country with lava and ash", "Flame Rocks and other fire monsters", "Fire protection for all", ""] },
      { id: "d49", n: "Moytura, floor 49", m: "dungeon", x: 650, y: 2900, a: "mo[iy]t(?:ura|ra)|great wasteland|balor'?s[^,]*", img: [["d_moytura", ""]], fl: [49, 49], i: ["A red-brown plain with no cover", "Fomoire herds by the hundred; Balor", "Loki Familia crosses it in one formation with a shield wall and mages inside", ""] },
      { id: "d50", n: "Safe floor 50", m: "dungeon", x: 650, y: 2994, a: "expedition (?:base )?camp|base ?camp", img: [["d_camp", ""]], fl: [50, 50], i: ["Grey woods and a flat rock hill above them, pale light", "Nothing is born", "Safe floor and base camp of deep expeditions", "Violas and corrosive larvae attacked the camp here"] },
      { id: "d51", n: "Dragon's Urn, floors 51 to 57", m: "dungeon", x: 650, y: 3154, a: "dragon'?s (?:urn|vase|pot)|cadmus springs?", img: [["d_urn", ""]], fl: [51, 57], i: ["Dark graphite maze; below the fifty-second it is a shooting range", "Black Rhinos, Deformis Spiders, Cadmus at the springs; from the fifty-second, Valgang Dragons fire straight up through several floors", "Keep moving. Standing still on the fifty-second is death", ""] },
      { id: "d58", n: "Floor 58", m: "dungeon", x: 650, y: 3330, a: "\\0", img: [["d_nest", ""]], fl: [58, 58], i: ["One giant graphite hall", "Valgang Dragons in packs, Wyverns, venom worms", "Take the hall quickly or be burned; the way down is at the far end", ""] },
      { id: "d59", n: "Glacier Territory, floors 59 to 65", m: "dungeon", x: 650, y: 3495, a: "glacier territory|(?:thalia'?s )?ice garden|frozen floors?", img: [["d_ice", ""]], fl: [59, 65], i: ["By Zeus's records blue ice and killing cold; when Loki Familia arrives the fifty-ninth has become hot jungle and ash", "Corrupted spirits, larvae, Violas; the realm on the sixtieth", "Summit-level Familias only", "The Ais rescue of Main 21 and Sword Oratoria 15 and 16 goes here"] },
      { id: "d66", n: "The unexplored depths", m: "dungeon", x: 650, y: 3824, a: "unexplored (?:floors?|depths)|the abyss", img: [["d_abyss", ""]], fl: [66, 99], i: ["Known only from Zeus and Hera Familias' records", "Names lost with them", "Nobody alive in the city has a map", "The bottom is not known. No story may describe it as fact"] },
      { id: "pantry", n: "A pantry", m: "dungeon", x: 650, y: 1673, a: "pantr(?:y|ies)", img: [["d_pantry", ""]], any: 1, i: ["A large cave with a great quartz pillar that seeps liquid", "Hungry monsters gather to feed", "Every labyrinth zone has several. Good ambush for the strong and grave for the weak", ""] },
      { id: "xvillage", n: "Hidden Village of the Xenos", m: "dungeon", x: 650, y: 1514, a: "hidden village|xenos (?:village|hideout|refuge)", img: [["d_village", ""]], any: 1, i: ["Quiet pockets where nothing is born, found only by Xenos", "Lido, Gros, Ray and the rest live here in turn", "Not on any map and not to be given away", ""] },
      { id: "knossos", n: "Knossos", m: "dungeon", x: 1150, y: 1034, a: "knossos[^,]*|man-?made (?:dungeon|labyrinth)|artificial labyrinth", img: [["knossos1", ""], ["knossos3", ""], ["knossos2", ""], ["knossos4", ""]], d: "Stone corridors lined with adamantite, orichalcum doors that open only to a Daedalus Orb with the right eye, carvings and traps. Ikelos Familia's smuggling, Evils and creatures, then the great assault. A thousand years of one family's obsession." },
      { id: "dungeon", n: "The Dungeon", m: "dungeon", x: 650, y: 690, a: "(?:the )?dungeon", img: [["stairs", ""], ["early", ""]], any: 1 }
    ], ARCS = { D: "Usual", D2: "At home", M1: "Rookie days (Main 1 to 3)", M2: "Middle floors (Main 4 to 5)", M3: "Apollo war (Main 6)", M4: "Ishtar and the Pleasure Quarter (Main 7)", M5: "Rakia and Edas (Main 8)", M6: "Xenos (Main 9 to 11)", M7: "Deep expedition (Main 12 to 14)", M8: "Rest and Elegia (Main 15)", M9: "Goddess Festival and Familia war (Main 16 to 18)", M10: "School District and Orariopiad (Main 19 to 20)", M11: "Rescue on the sixtieth floor (Main 21)", S1: "First mysteries (Sword 1 to 3)", S2: "Deep expedition and Meren (Sword 4 to 6)", S3: "Personal histories (Sword 7 to 9)", S4: "Knossos war (Sword 10 to 13)", S5: "Reminiscences (Sword 14)", S6: "Ice Garden (Sword 15 to 16)", H1: "Dark years (Astraea Record)", H2: "Side chronicles (Familia Chronicle)" }, MAPS = { city: { w: 1800, h: 1800, n: "Orario", z: 3.4 }, dungeon: { w: 1300, h: 3946, n: "Dungeon and Babel", z: 2.1 }, region: { w: 1800, h: 1400, n: "Around Orario", z: 3 } }, FLOORS = { 1: [650, 728, 28], 2: [650, 760, 28], 3: [650, 792, 28], 4: [650, 824, 28], 5: [650, 856, 28], 6: [650, 888, 28], 7: [650, 920, 28], 8: [650, 952, 28], 9: [650, 984, 28], 10: [650, 1016, 28], 11: [650, 1048, 28], 12: [650, 1080, 28], 13: [650, 1114, 32], 14: [650, 1150, 32], 15: [650, 1186, 32], 16: [650, 1222, 32], 17: [650, 1273, 62], 18: [650, 1383, 150], 19: [650, 1478, 32], 20: [650, 1514, 32], 21: [650, 1550, 32], 22: [650, 1586, 32], 23: [650, 1622, 32], 24: [650, 1673, 62], 25: [650, 1747, 78], 26: [650, 1829, 78], 27: [650, 1918, 92], 28: [650, 1994, 52], 29: [650, 2040, 32], 30: [650, 2076, 32], 31: [650, 2112, 32], 32: [650, 2148, 32], 33: [650, 2184, 32], 34: [650, 2220, 32], 35: [650, 2256, 32], 36: [650, 2296, 40], 37: [650, 2395, 150], 38: [650, 2488, 28], 39: [650, 2531, 50], 40: [650, 2574, 28], 41: [650, 2606, 28], 42: [650, 2638, 28], 43: [650, 2670, 28], 44: [650, 2702, 28], 45: [650, 2734, 28], 46: [650, 2766, 28], 47: [650, 2798, 28], 48: [650, 2830, 28], 49: [650, 2900, 104], 50: [650, 2994, 76], 51: [650, 3050, 28], 52: [650, 3084, 31], 53: [650, 3118, 31], 54: [650, 3154, 31], 55: [650, 3188, 31], 56: [650, 3224, 31], 57: [650, 3258, 31], 58: [650, 3330, 104], 59: [650, 3419, 66], 60: [650, 3495, 78], 61: [650, 3555, 34], 62: [650, 3593, 34], 63: [650, 3631, 34], 64: [650, 3669, 34], 65: [650, 3707, 34], 66: [650, 3740, 24], 67: [650, 3768, 24], 68: [650, 3796, 24], 69: [650, 3824, 24], 70: [650, 3852, 24], 71: [650, 3880, 24] }, TOWER = { x: 650, bottom: 640, top: 70, storeys: 50 }, byId = new Map(CAST.map((c) => [c.id, c])), placeById = new Map(PLACES.map((p) => [p.id, p])), norm = (s) => String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[‘’`´]/g, "'").replace(/[‐-―]/g, "-").toLowerCase().replace(/\s+/g, " ").trim(), ALIAS = /* @__PURE__ */ new Map();
    for (let c of CAST)
      for (let a of [...c.al, ...norm(c.f).split(" ")]) {
        let k = norm(a);
        ALIAS.has(k) || ALIAS.set(k, /* @__PURE__ */ new Set()), ALIAS.get(k).add(c.id);
      }
    var GIVEN = new Map(CAST.map((c) => [c.id, /* @__PURE__ */ new Set([norm(c.n), ...c.al.map(norm)])])), FULL = new Map(CAST.map((c) => [norm(c.f), c.id])), SMALL = /* @__PURE__ */ new Set(["the", "of", "king", "first", "miss", "lady", "lord", "captain", "goddess", "god"]);
    function whoIs(name) {
      let plain = norm(String(name || "").replace(/\([^)]*\)|\[[^\]]*\]/g, " ")).replace(/'s\b/g, "").replace(/["“”.:*_]+/g, " ").replace(/\s+/g, " ").trim();
      if (FULL.has(plain)) return FULL.get(plain);
      let words = plain.split(" ").filter((w) => w && !SMALL.has(w)), score = /* @__PURE__ */ new Map();
      words.forEach((w, i) => {
        let ids = ALIAS.get(w);
        if (ids)
          for (let id of ids) {
            let given = GIVEN.get(id).has(w);
            !given && ids.size > 1 && words.length === 1 || score.set(id, (score.get(id) || 0) + (given ? 3 : 1) - i * 0.1);
          }
      });
      let best = null;
      for (let [id, s] of score) (!best || s > best.s) && (best = { id, s });
      return !best || words.length > 1 && best.s < 2 ? null : best.id;
    }
    var field = (h, label) => {
      let m = h.match(new RegExp("^[ \\t>*_]*(?:" + label + ")[ \\t*_]*(?::|—)[ \\t*_]*(.+)$", "im"));
      return m ? m[1].trim() : "";
    }, part = (line, label) => {
      let m = String(line || "").match(new RegExp("(?:^|—|\\|)\\s*(?:" + label + ")\\s*:\\s*([^—]+)", "i"));
      return m ? m[1].trim() : "";
    }, pct = (s) => {
      let n = Math.round(Number(s));
      return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : null;
    }, GRADE = { I: 0, H: 100, G: 200, F: 300, E: 400, D: 500, C: 600, B: 700, A: 800, S: 900, SS: 1e3, SSS: 1100 }, STATS = [["str", "str(?:ength)?"], ["end", "end(?:urance)?"], ["dex", "dex(?:terity)?"], ["agi", "agi(?:lity)?"], ["mag", "mag(?:ic)?"]];
    function readStats(line) {
      let out = {};
      for (let [k, rx] of STATS) {
        let m = String(line).match(new RegExp("\\b" + rx + "\\b\\s*:?\\s*\\[?(SSS|SS|[A-IS])\\s?-?\\s?(\\d{1,4})?\\b", "i"));
        if (!m) continue;
        let g = m[1].toUpperCase();
        out[k] = { g, v: m[2] != null ? Number(m[2]) : null, at: m[2] != null ? Number(m[2]) : GRADE[g] + 50 };
      }
      return out;
    }
    var readLevel = (s) => {
      let m = String(s).match(/\b(?:lv\.?|level)\s*\.?\s*(\d{1,2})\b/i);
      return m ? Number(m[1]) : null;
    };
    function readParty(text) {
      let out = [];
      for (let raw of String(text || "").split(/\s*[;\n]\s*/)) {
        let m = raw.match(/^[\s*_\[-]*([^\d%:|]+?)[\s:,|]+(?=(?:lv|level|hp)\b)(.+)$/i);
        if (!m) continue;
        let name = m[1].replace(/[*_]+/g, "").trim();
        if (!name || name.length > 40) continue;
        let hp = m[2].match(/hp\s*:?\s*(\d{1,3})/i), mind = m[2].match(/(?:mind|mp)\s*:?\s*(\d{1,3})/i);
        out.push({ id: whoIs(name), name, lv: readLevel(m[2]), hp: hp ? pct(hp[1]) : null, mind: mind ? pct(mind[1]) : null });
      }
      return out;
    }
    function guessHealth(cond) {
      let c = norm(cond);
      if (!c) return null;
      if (/near death|dying|critical/.test(c)) return 12;
      let hp = 100;
      for (let m of c.matchAll(/\[injury:([^\]]*)\]/g)) hp -= /raw/.test(m[1]) ? /deep|broken|severe|grave|shatter|pierc|stab/.test(m[1]) ? 38 : 22 : /treated/.test(m[1]) ? 10 : /permanent/.test(m[1]) ? 4 : 2;
      return hp === 100 && (/severe|grave|badly (?:hurt|wounded)|heavily (?:injured|wounded)/.test(c) ? hp = 35 : /injur|wound|bleed|broken/.test(c) && !/uninjured|no (?:injur|wound)|unhurt|not injured/.test(c) ? hp = 65 : /bruis|scrape|scratch|sore/.test(c) && (hp = 85)), Math.max(5, hp);
    }
    function guessMind(cond) {
      let c = norm(cond);
      if (/mind(?: |-)?(?:down|zero|empty|depleted|exhausted)|mind: ?(?:down|empty|zero|depleted|exhausted)/.test(c)) return 4;
      let n = c.match(/mind[: ]+(\d{1,3}) ?%/);
      return n ? pct(n[1]) : /mind: ?(?:low|critical)|low mind/.test(c) ? 25 : /mind: ?(?:half|moderate|spent|reduced|strained)/.test(c) ? 55 : c ? 100 : null;
    }
    function excFromStats(stats) {
      let v = Object.values(stats || {}).map((s) => s.at);
      return v.length ? Math.min(80, Math.round(Math.max(...v) / 500 * 80)) : null;
    }
    var FLOORWORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth"], TENS = { twent: 20, thirt: 30, fort: 40, fift: 50, sixt: 60, sevent: 70 };
    function readFloor(line) {
      let s = norm(line), tail = (s.lastIndexOf("->") >= 0, s), hits = [];
      for (let m of tail.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)?[ -]*(?:floor|fl\b)|\b(?:floor|level|b)\s?-?(\d{1,2})f?\b/g)) hits.push([m.index, Number(m[1] || m[2])]);
      for (let m of tail.matchAll(/\b(?:(twent|thirt|fort|fift|sixt|sevent)(?:ieth|y[ -](first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)))[ -]floor/g)) hits.push([m.index, TENS[m[1]] + (m[2] ? FLOORWORD.indexOf(m[2]) : 0)]);
      for (let i = 1; i < 20; i++) {
        let at = tail.search(new RegExp("(?<![a-z]y[ -])\\b" + FLOORWORD[i] + "[ -]floor\\b"));
        at >= 0 && hits.push([at, i]);
      }
      return hits.sort((a, b) => a[0] - b[0]), hits.length ? hits[hits.length - 1][1] : null;
    }
    function readArc(chrono, tracks = "") {
      let t = String(chrono || ""), code = t.match(/\b(MS|SO|AR|FC)-(?:ARC|INTERLUDE)-(\d{1,2})/i);
      if (code) {
        let n = Number(code[2]);
        return /interlude/i.test(code[0]) ? "M8" : /^MS/i.test(code[1]) ? n === 0 ? "M0" : n <= 7 ? "M" + n : "M" + Math.min(11, n + 1) : /^SO/i.test(code[1]) ? "S" + Math.min(6, Math.max(1, n)) : /^AR/i.test(code[1]) ? "H1" : "H2";
      }
      let all = norm(t + " " + tracks);
      if (/astr[a]?ea record/.test(all)) return "H1";
      let v = t.match(/(sword oratoria|\bso\b|main|danmachi|\bms\b)?[^|\d]{0,24}?\bv(?:ol(?:ume|\.)?)?\s*\.?\s*(\d{1,2})\b/i);
      return v ? arcOfVolume((/sword|so/i.test(v[1] || "") || !v[1] && /sword oratoria/i.test(t.slice(0, 60)) ? "S" : "M") + Number(v[2])) : /familia chronicle|episode (?:freya|lyu|ryu)/.test(all) ? "H2" : null;
    }
    function arcOfVolume(code) {
      let m = String(code).match(/^([MS])(\d+)$/);
      if (!m) return null;
      let n = Number(m[2]), cut = m[1] === "S" ? [3, 6, 9, 13, 14, 99] : [3, 5, 6, 7, 8, 11, 14, 15, 18, 20, 99];
      return m[1] + (cut.findIndex((x) => n <= x) + 1);
    }
    var WHEN = { H1: 0, H2: 1, M0: 2, M1: 3, S1: 3.2, M2: 4, S2: 4.3, M3: 5, M4: 6, S3: 6.4, M5: 7, M6: 8, S4: 8.5, M7: 9, S5: 9.3, M8: 9.6, M9: 10, M10: 11, S6: 11.6, M11: 12 };
    function readMessage(text) {
      let t = String(text || "").replace(/\r\n?/g, `
`), out = { hasHeader: !1, cast: [], party: [] }, at = t.search(/###\s*WORLD\s*STATE\s*###(?![\s\S]*###\s*WORLD\s*STATE\s*###)/i), h = "";
      if (at >= 0 ? h = t.slice(at).split(/\n[ \t]*\*{3,}[ \t]*(?:\n|$)/)[0].slice(0, 7e3) : /^[ \t>*_]*◆/m.test(t) && /^[ \t>*_]*(?:Vitals|Identity|Condition|Campaign Arc)[ \t*_]*:/im.test(t) && (h = t.slice(0, 7e3)), !h) return out;
      let pl = h.match(/^[ \t>*_]*◆\uFE0F?[ \t]*(?:Location[ \t]*:[ \t]*)?(.+)$/im);
      out.place = pl ? pl[1].replace(/[*_`]+/g, "").trim() : "";
      let first = h.replace(/^.*WORLD\s*STATE.*$/im, "").split(`
`).map((l) => l.replace(/^[ \t>*_]+|[*_]+/g, "").trim()).find(Boolean) || "";
      out.day = first && !/^(?:◆|Campaign|Tracks|Chronology|Identity)/.test(first) ? first : "";
      let bits = out.day.split("|");
      if (out.date = bits[0].trim(), out.period = bits.slice(1).join("|").trim(), out.hasHeader = !!(out.place || out.day), /^\[?world\]? *(?:→|->) *\[?region/i.test(out.place) && (out.hasHeader = !1), !out.hasHeader) return out;
      out.chrono = field(h, "Chronology(?:\\s*—\\s*Source Window)?") || (h.match(/^[ \t>*_]*Chronology.*$/im) || [""])[0], out.tracks = (h.match(/^[ \t>*_]*Tracks.*$/im) || [""])[0], out.arc = readArc(out.chrono, out.tracks + " " + (h.match(/^[ \t>*_]*Campaign Arc.*$/im) || [""])[0]), out.objective = field(h, "Campaign Objective");
      let ident = field(h, "Identity");
      out.identity = ident, out.name = ident.split("|")[0].split("—")[0].replace(/[*_\[\]]+/g, "").trim(), out.player = whoIs(out.name), out.familia = part("Identity: " + ident, "Familia").split("|")[0].trim(), out.falna = part("Identity: " + ident, "Falna");
      let cond = field(h, "Condition");
      out.condition = cond.split(/\s—\s(?=Equipment|Party|Resources)/i)[0].trim(), out.gear = part("Condition: " + cond, "Equipment(?: ?/ ?Resources)?|Resources"), out.tags = [...out.condition.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1].trim());
      let vit = field(h, "Vitals");
      out.hasVitals = !!vit;
      let own = vit.split(/\s—\s*Party\s*:/i)[0], hp = own.match(/\bHP\s*:?\s*\[?(\d{1,3})/i), mind = own.match(/\b(?:Mind|MP)\s*:?\s*\[?(\d{1,3})/i), ex = own.match(/\bExcelia\s*:?\s*\[?(\d{1,3})/i);
      out.stats = readStats(vit ? own : h.match(/^[ \t>*_]*(?:Status|Abilities|Falna)[ \t*_]*:.*$/im)?.[0] || ""), out.lv = readLevel(own) ?? readLevel(out.falna) ?? readLevel(ident), out.hp = hp ? pct(hp[1]) : guessHealth(out.condition), out.mind = mind ? pct(mind[1]) : guessMind(out.condition), out.guess = !hp, out.ex = ex ? pct(ex[1]) : null;
      let feat = own.match(/feat\s*:?\s*([^)|\]—]+)/i);
      out.feat = feat ? /earned|done|yes|complete/i.test(feat[1]) && !/not|un/i.test(feat[1]) ? "earned" : "needed" : null, out.party = readParty((vit.match(/—\s*Party\s*:\s*(.+)$/i) || [])[1]);
      let thr = (h.match(/^[ \t>*_]*Threads.*$/im) || [""])[0];
      out.threads = thr.replace(/^[ \t>*_]*Threads\s*(?:—|:)?\s*/i, "");
      let push = (raw) => {
        let name = raw.replace(/\([^)]*\)?/g, "").replace(/[*_.\[\]]+/g, " ").trim();
        if (!name || name.length > 40 || /^(none|you|player|nobody|no one|others?|crowd)$/i.test(name) || norm(name) === norm(out.name) || out.name && norm(out.name).split(" ").includes(norm(name))) return;
        let id = whoIs(name);
        id && id === out.player || out.cast.some((c) => id ? c.id === id : norm(c.name) === norm(name)) || out.cast.push({ id, name });
      };
      for (let p of out.party) push(p.name);
      let list = h.match(/(?:Cast present|Scene Cast|Present|Cast)\s*:\s*([^;\n|]+)/i);
      list && list[1].split(/\.\s|\s—\s/)[0].split(/\s*(?:,|、|&|\band\b|\+)\s*/).forEach(push);
      let pair = field(h, "Pair interaction");
      pair && pair.split(/\s*\/\s*/).slice(0, 3).forEach(push);
      for (let c of namesIn(out.threads)) c !== out.player && !out.cast.some((x) => x.id === c) && out.cast.push({ id: c, name: byId.get(c).n });
      return out;
    }
    var SCAN = CAST.filter((c) => c.n.length > 3 && !/^(Argonaut|Rose|Enoch|Four|Ford|Love|Lucia|Hero|King|Spirit|Dine|Luke|Laura|Marco|Emma|Silva|Mari|Gran|Noel)$/.test(c.n)).map((c) => [c.id, new RegExp("(?<![A-Za-z])(?:" + [c.n, c.f].map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![A-Za-z]|'s? Familia|’s? Familia| Familia)", "")]);
    function namesIn(text) {
      let t = String(text || "");
      if (!t) return [];
      let found = /* @__PURE__ */ new Map();
      for (let c of CAST) if (c.f.includes(" ")) {
        let at = t.indexOf(c.f);
        at >= 0 && (found.set(c.id, at), t = t.split(c.f).join("_".repeat(c.f.length)));
      }
      for (let [id, re] of SCAN) if (!found.has(id)) {
        let at = t.search(re);
        at >= 0 && found.set(id, at);
      }
      return [...found].sort((x, y) => x[1] - y[1]).map((x) => x[0]).slice(0, 8);
    }
    var seen = /* @__PURE__ */ new WeakMap(), cachedRead = (m) => {
      let c = seen.get(m);
      if (c && c.text === m.mes) return c.info;
      let info = readMessage(m.mes);
      return seen.set(m, { text: m.mes, info }), info;
    };
    function readChat(chat, upto = chat.length - 1) {
      let head = null, headAt = -1, prev = null, v = { hp: null, mind: null, lv: null, ex: null, feat: null, stats: {}, guess: !0, d: {} }, log = [], met = /* @__PURE__ */ new Map();
      for (let i = 0; i <= upto && i < chat.length; i++) {
        let m = chat[i];
        if (!m || typeof m.mes != "string") continue;
        let r = cachedRead(m);
        if (!r.hasHeader) continue;
        prev && prev.name && r.name && norm(prev.name) !== norm(r.name) && (v.lv = v.ex = v.feat = null, v.stats = {}, log.length = 0);
        let old = { hp: v.hp, mind: v.mind, ex: v.ex, lv: v.lv };
        r.hp != null && (v.hp = r.hp, v.guess = r.guess), r.mind != null && (v.mind = r.mind), r.lv != null && (v.lv = r.lv), Object.keys(r.stats).length && (v.stats = { ...r.lv != null && old.lv != null && r.lv > old.lv ? {} : v.stats, ...r.stats }), r.feat && (v.feat = r.feat), old.lv != null && v.lv > old.lv && !r.feat && (v.feat = "needed"), r.ex != null ? v.ex = r.ex : (!r.hasVitals || v.ex == null) && (v.ex = excFromStats(v.stats) ?? v.ex), v.d = headAt < 0 ? {} : { hp: diff(v.hp, old.hp), mind: diff(v.mind, old.mind), ex: v.lv === old.lv ? diff(v.ex, old.ex) : 0, lv: diff(v.lv, old.lv) }, (headAt < 0 || v.d.ex || v.d.lv || log.length === 0) && log.push({ i, day: r.date, lv: v.lv, ex: v.ex, hp: v.hp });
        for (let c of r.cast) c.id && met.set(c.id, i);
        for (let p of r.party) p.id && p.lv != null && met.set(p.id, i);
        head = r, headAt = i, prev = r.name ? r : prev;
      }
      return { head, headAt, vitals: v, log, met };
    }
    var diff = (a, b) => a == null || b == null ? 0 : a - b, matchers = PLACES.filter((p) => p.a !== "\\0").map((p) => ({ p, re: new RegExp("(?<![a-z0-9'])(?:" + p.a + ")(?![a-z0-9])", "g") }));
    function longest(re, seg) {
      let n = 0;
      for (let m of seg.matchAll(re)) n = Math.max(n, m[0].length);
      return n;
    }
    var UNDER = /dungeon(?!s? (?:entrance|gate))|labyrinth(?! (?:district|city|street))|rivira|under ?resort|under ?garden|water (?:city|capital)|white palace|pantry|sand land|ice garden|moytura|safe (?:floor|zone)|monster rex/, floorPlace = (f) => PLACES.find((p) => p.fl && f >= p.fl[0] && f <= p.fl[1] && !["d17", "rivira", "col37"].includes(p.id)) || null, BROAD = /* @__PURE__ */ new Set(["orario", "dungeon", "country", "tavern", "alley", "babel", "daedalus", "pleasure", "d18", "park"]);
    function findPlace(line) {
      let segs = String(line || "").split(/\s*(?:->|→|=>|»|›|\||;|,|\(|\)|\[|\]|—)\s*/).map((x) => norm(x).replace(/(.) (?:near|next to|across from|not far from|in front of|overlooking) .*$/, "$1")).filter(Boolean), whole = segs.join(" > "), down = UNDER.test(whole) && !/knossos/.test(whole);
      for (let i = segs.length - 1; i >= 0; i--) {
        let best = null;
        for (let { p, re } of matchers) {
          let n = longest(re, segs[i]);
          if (!n || down && p.m === "city" && p.id !== "entrance") continue;
          let score = n * 2 + (n === segs[i].length ? 4 : 0) - (BROAD.has(p.id) ? 5 : 0) - (p.id === "orario" ? 6 : 0) - (p.st ? 1 : 0);
          (!best || score > best.score) && (best = { p, score });
        }
        if (best && !(best.p.any && best.p.id === "dungeon" && readFloor(whole) != null)) return best.p;
        if (best) break;
      }
      return null;
    }
    function locate(line) {
      let p = findPlace(line), s = norm(line), n = readFloor(line), down = UNDER.test(s) && !/dungeon (?:entrance|gate)/.test(s.split(/->|→/).pop()), floor = null, storey = null;
      if (n != null && /babel/.test(s) && !/dungeon/.test(s) ? (storey = n, !p || p.id === "orario" ? p = placeById.get("babel") : p.id === "hephshop" && (p = placeById.get("babelshop"))) : n != null && n < 100 && (down || p?.m === "dungeon" || !p && !/inn|manor|house|tavern|hotel|guild/.test(s)) && (floor = n), floor != null) {
        let z = floorPlace(floor);
        (!p || p.m !== "dungeon" || p.fl && (floor < p.fl[0] || floor > p.fl[1]) || p.id === "dungeon") && (p = z || p);
      } else p?.fl && p.m === "dungeon" && (floor = p.fl[0] === p.fl[1] ? p.fl[0] : null);
      return p?.id === "knossos" && (floor = null), { place: p, floor, storey };
    }
    function spot(loc, map) {
      if (!loc || !loc.place) return null;
      let p = loc.place;
      if (map === "dungeon") {
        if (loc.storey != null) return { x: TOWER.x, y: TOWER.bottom - Math.min(loc.storey, TOWER.storeys) * (TOWER.bottom - TOWER.top) / TOWER.storeys + 6 };
        if (loc.floor != null && p.id !== "knossos") {
          let f = FLOORS[Math.min(71, Math.max(1, loc.floor))], side = p.id === "rivira" ? -150 : p.id === "col37" ? 265 : 0;
          return { x: f[0] + side, y: f[1] };
        }
        return p.m === "dungeon" ? p : p.id === "freyafloor" ? { x: TOWER.x, y: TOWER.top + 14 } : p.id === "babelshop" ? { x: TOWER.x, y: TOWER.bottom - 60 } : p.id === "entrance" ? { x: TOWER.x, y: TOWER.bottom + 34 } : p.id === "babel" || p.id === "denatus" || p.id === "park" ? { x: TOWER.x, y: p.id === "denatus" ? TOWER.bottom - 342 : TOWER.bottom - 20 } : null;
      }
      return p.m === map ? p.id === "orario" ? null : p : map === "city" ? p.id === "knossos" ? placeById.get("daedalus") : p.m === "dungeon" ? placeById.get("babel") : null : map === "region" ? { x: 860, y: 715 } : null;
    }
    function readPlace(line) {
      let tr = String(line || "").match(/in[ -]transit\s*:?\s*(.+?)\s*(?:->|→|=>|\bto\b)\s*([^\]\n]+)/i);
      if (tr) {
        let from = locate(tr[1]), to = locate(tr[2]);
        return { loc: from.place ? from : to, transit: { from, to, fromText: tr[1].trim(), toText: tr[2].trim() } };
      }
      return { loc: locate(line), transit: null };
    }
    function lightOf(period) {
      let p = norm(period), clock = p.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/);
      if (/midnight|late night|\bnight|before dawn/.test(p)) return "n";
      if (/evening|sunset|dusk|twilight|golden/.test(p)) return "e";
      if (/morning|noon|lunch|midday|day|dawn/.test(p)) return "d";
      if (clock && (clock[2] || clock[3])) {
        let h = clock[3] ? Number(clock[1]) % 12 + (clock[3] === "pm" ? 12 : 0) : Number(clock[1]);
        return h >= 19 || h < 5 ? "n" : h >= 17 ? "e" : "d";
      }
      return "d";
    }
    function picturesFor(place2, light) {
      let rank = (t) => t === light ? 0 : t === "" ? 1 : 2;
      return place2 ? place2.img.map((im, i) => ({ f: im[0], t: im[1], i })).sort((a, b) => rank(a.t) - rank(b.t) || a.i - b.i) : [];
    }
    function chooseLook(charId, head, pages = !0, seed = 0) {
      let list = LOOKS[charId];
      if (!list || !list.length) return null;
      let arc = head && head.arc, now = WHEN[arc] ?? 3, best = null, colour = list.filter((l) => !l.g);
      return (!pages && colour.length ? colour : list).forEach((l, i) => {
        let arcs = l.a.filter((x) => x in WHEN), s;
        arc && l.a.includes(arc) ? s = 20 + 3 / l.a.length : l.a.includes("D") ? s = 10 : l.a.includes("D2") ? s = 2 : s = 6 - Math.min(...arcs.map((a) => Math.abs(WHEN[a] - now) + (WHEN[a] > now ? 1.5 : 0))), l.g && (s -= 2.5), s -= i * 0.01, (!best || s > best.s) && (best = { l, s });
      }), best.l;
    }
    var STYLE = `
.lw-frame{position:fixed;pointer-events:none;background:none;border:0;margin:0;padding:0}
.lw-grip{position:absolute;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}
.lw-grip.n{top:-5px;left:14px;right:14px;height:9px;cursor:ns-resize}.lw-grip.s{bottom:-5px;left:14px;right:14px;height:10px;cursor:ns-resize}
.lw-grip.w{left:-5px;top:14px;bottom:14px;width:9px;cursor:ew-resize}.lw-grip.e{right:-5px;top:14px;bottom:14px;width:9px;cursor:ew-resize}
.lw-grip.nw,.lw-grip.ne,.lw-grip.sw,.lw-grip.se{width:18px;height:18px}.lw-grip.se{width:24px;height:24px}
.lw-grip.nw{left:-5px;top:-5px;cursor:nwse-resize}.lw-grip.se{right:-5px;bottom:-5px;cursor:nwse-resize}.lw-grip.ne{right:-5px;top:-5px;cursor:nesw-resize}.lw-grip.sw{left:-5px;bottom:-5px;cursor:nesw-resize}
.lw-grip.se::after{content:"";position:absolute;right:10px;bottom:10px;width:9px;height:9px;border-right:2px solid #fff;border-bottom:2px solid #fff;border-radius:0 0 4px;opacity:.65;filter:drop-shadow(0 0 1px #000)}
.lw-grip.se:hover::after,.lw-grip.se:focus-visible::after{opacity:1}.lw-grip:focus-visible{outline:none}
.lw-moving,.lw-moving *{user-select:none!important;-webkit-user-select:none!important}
@media (pointer:coarse){.lw-grip.sw,.lw-grip.se{width:34px;height:34px}}
`, SIDES = ["n", "s", "w", "e", "nw", "ne", "sw", "se"];
    function makeFrame(down, keys) {
      if (!document.getElementById("lw-win-style")) {
        let s = document.createElement("style");
        s.id = "lw-win-style", s.textContent = STYLE, document.head.append(s);
      }
      let frame = document.createElement("div");
      frame.className = "lw-frame";
      for (let s of SIDES) {
        let g = document.createElement("div");
        g.className = `lw-grip ${s}`, g.dataset.grip = s, s === "se" && (g.tabIndex = 0, g.title = "Drag to resize", g.setAttribute("role", "separator"), g.setAttribute("aria-label", "Resize. Use the arrow keys.")), frame.append(g);
      }
      frame.addEventListener("pointerdown", down), frame.addEventListener("keydown", keys);
      let box = null, eye = typeof ResizeObserver == "function" ? new ResizeObserver(() => sync()) : null;
      function sync() {
        let r = box?.isConnected ? box.getBoundingClientRect() : null;
        if (!r?.width) {
          frame.remove();
          return;
        }
        box.nextSibling !== frame && box.after(frame), Object.assign(frame.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, zIndex: getComputedStyle(box).zIndex });
      }
      let ends = ["transitionend", "animationend"];
      return { around(b) {
        if (b !== box) {
          eye?.disconnect();
          for (let n of ends)
            box?.removeEventListener(n, sync), b?.addEventListener(n, sync);
          box = b, b && eye?.observe(b);
        }
        sync();
      } };
    }
    var fit = (v, lo, hi) => Math.max(lo, Math.min(Math.max(lo, hi), v));
    function makeWindow({ host, el, drag, get, set, min = [260, 180], small = () => !1, off = () => !1, changed = () => {
    } }) {
      let frame = makeFrame((e) => down(e), (e) => keys(e)), clear = (z) => {
        for (let k of ["left", "top", "right", "bottom", "width", "height", "maxWidth", "maxHeight", "position", "margin"]) z[k] = "";
      };
      function place2() {
        let box = el();
        if (!box) {
          frame.around(null);
          return;
        }
        settle(box), frame.around(off() || small() ? null : box);
      }
      function settle(box) {
        let folded = small(), none = off(), z = box.style, g = none ? null : get();
        if (clear(z), box.classList.toggle("sized", !!g?.w && !folded), !g) {
          changed(box, null);
          return;
        }
        z.position = "fixed", z.margin = "0", z.right = z.bottom = "auto", z.maxWidth = "none";
        let w = g.w && !folded ? fit(g.w, Math.min(min[0], innerWidth), innerWidth) : 0, h = g.h && !folded ? fit(g.h, Math.min(min[1], innerHeight), innerHeight) : 0;
        w && (z.width = `${w}px`), h && (z.height = `${h}px`, z.maxHeight = "none");
        let W = w || box.offsetWidth, H = h || Math.min(box.offsetHeight, folded ? 80 : min[1]), x = fit(g.x, 0, innerWidth - W), y = fit(g.y, 0, innerHeight - H);
        z.left = `${x}px`, z.top = `${y}px`, !h && !folded && (z.maxHeight = `${Math.max(min[1], innerHeight - y - 8)}px`), changed(box, { w, h });
      }
      let tapped = 0;
      function down(e) {
        let box = el();
        if (!box || off() || e.button > 0 || !e.target.closest) return;
        let grip = e.target.closest(".lw-grip"), bar2 = !grip && e.target.closest(drag);
        if (!(grip || box.contains(bar2)) || !grip && e.target.closest("button,a,input,select,textarea,summary,label")) return;
        let side = grip?.dataset.grip || "", r = box.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, on = !1, move = (v) => {
          if (v.pointerId !== e.pointerId) return;
          let dx = v.clientX - x0, dy = v.clientY - y0;
          if (!on && Math.hypot(dx, dy) < 4) return;
          on || (on = !0, box.classList.add("lw-moving"));
          let old = get() || {};
          if (!side) set({ ...old, x: fit(r.left + dx, 0, innerWidth - r.width), y: fit(r.top + dy, 0, innerHeight - 40) });
          else {
            let L = side.includes("w"), T = side.includes("n"), wide = L || side.includes("e"), tall = T || side.includes("s"), w = wide ? fit(L ? r.width - dx : r.width + dx, min[0], L ? r.right : innerWidth - r.left) : r.width, h = tall ? fit(T ? r.height - dy : r.height + dy, min[1], T ? r.bottom : innerHeight - r.top) : old.h;
            set({ x: L ? r.right - w : r.left, y: T ? r.bottom - h : r.top, w, ...h ? { h } : {} });
          }
          place2();
        }, up = (v) => {
          if (v.pointerId === e.pointerId) {
            if ((0, __B.offWindow)("pointermove", move), (0, __B.offWindow)("pointerup", up), (0, __B.offWindow)("pointercancel", up), el()?.classList.remove("lw-moving"), on) {
              tapped = 0, set(get(), !0);
              let eat = (c) => {
                c.stopPropagation(), c.preventDefault();
              };
              (0, __B.onWindow)("click", eat, { capture: !0, once: !0 }), setTimeout(() => (0, __B.offWindow)("click", eat, !0), 0);
            } else if (bar2) {
              let t = Date.now();
              t - tapped < 380 ? (tapped = 0, set(null, !0), place2()) : tapped = t;
            }
          }
        };
        (0, __B.onWindow)("pointermove", move), (0, __B.onWindow)("pointerup", up), (0, __B.onWindow)("pointercancel", up), (e.pointerType !== "touch" || grip) && e.preventDefault();
      }
      function keys(e) {
        let step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
        if (!step || !e.target.closest?.(".lw-grip")) return;
        e.preventDefault(), e.stopPropagation();
        let r = el().getBoundingClientRect();
        set({ x: r.left, y: r.top, w: fit(r.width + step[0], min[0], innerWidth - r.left), h: fit(r.height + step[1], min[1], innerHeight - r.top) }, !0), place2();
      }
      return host.addEventListener("pointerdown", down), { place: place2 };
    }
    var HERE = new URL(".", __HERE).href, PLACE_PIC = (f) => `${HERE}images/places/${f}.webp`, FACE_PIC = (id, look) => `${HERE}images/portraits/${id}_${look}.webp`, MAP_PIC = (id, small) => `${HERE}images/maps/${id}${small ? "_s" : ""}.webp`, esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), KEY = "danmachi_companion", DEFAULTS = { open: !0, fold: !1, strip: !0, pages: !0, tower: !0, pos: null, map: null, pins: {}, places: {}, others: !1, wear: !1, powers: !0, floor: !0 }, S = { ...DEFAULTS };
    try {
      S = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    } catch {
    }
    var save = () => {
      try {
        localStorage.setItem(KEY, JSON.stringify(S));
      } catch {
      }
    }, ctx = () => __B.st?.getContext?.(), view = null, viewAt = null, picAt = 0, picFor = "", shownPic, person = null, panel = "scene", find = "", card, mapBox, chatId = () => {
      let c = ctx();
      return String(c?.getCurrentChatId?.() ?? c?.chatId ?? "");
    }, ours = () => {
      let c = ctx();
      return /danmachi|orario|familia/i.test(`${c?.name2 || ""} ${c?.characters?.[c?.characterId]?.name || ""}`) || view?.headAt >= 0 && /orario|familia|falna/i.test(String(c?.chat?.[view.headAt]?.mes || "").slice(0, 3e3));
    };
    function compute(upto) {
      let chat = ctx()?.chat || [], st = readChat(chat, upto ?? chat.length - 1), found = st.head ? readPlace(st.head.place) : { loc: { place: null, floor: null, storey: null }, transit: null }, fix = st.head && S.places[st.head.place];
      return fix && placeById.has(fix) && (found.loc = { ...found.loc, place: placeById.get(fix) }, found.transit = null, found.fixed = !0), { ...st, ...found, place: found.loc.place, light: lightOf(st.head?.period) };
    }
    function lookOf(id, v = view) {
      let pin = S.pins[chatId()]?.[id];
      return (LOOKS[id] || []).find((l) => l.id === pin) || chooseLook(id, v?.head, S.pages);
    }
    function face(id, name, cls = "", look = lookOf(id)) {
      let c = byId.get(id), tint = `style="--c:${c?.c || "#d9c08a"}"`;
      return look ? `<span class="dc-face ${cls}" ${tint}><img src="${FACE_PIC(id, look.id)}" alt="${esc(c?.f || name)}" loading="lazy" draggable="false"></span>` : `<span class="dc-face dc-noart ${cls}" ${tint} role="img" aria-label="${esc(c?.f || name)}">${esc((name || c?.n || "?").trim()[0]?.toUpperCase() || "?")}</span>`;
    }
    var delta = (d, unit = "") => d ? `<b class="dc-d ${d > 0 ? "up" : "down"}">${d > 0 ? "▲" : "▼"} ${Math.abs(d)}${unit}</b>` : "", healthWord = (v) => v == null ? "" : v >= 95 ? "Unhurt" : v >= 75 ? "Bruised" : v >= 50 ? "Wounded" : v >= 25 ? "Badly wounded" : v > 0 ? "Near death" : "Down", mindWord = (v) => v == null ? "" : v >= 90 ? "Clear" : v >= 60 ? "Steady" : v >= 30 ? "Strained" : v > 5 ? "Nearly empty" : "Mind down";
    function bar(kind, label, v, right, mark) {
      return `<div class="dc-vital ${kind}"><span class="dc-line"><span class="dc-lab">${label}</span>${right}</span>
    <span class="dc-bar" role="meter" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" ${v == null ? "" : `aria-valuenow="${v}"`}>${v == null ? "" : `<i style="width:${v}%"></i>`}${mark || ""}</span></div>`;
    }
    var STATNAMES = [["str", "Strength"], ["end", "Endurance"], ["dex", "Dexterity"], ["agi", "Agility"], ["mag", "Magic"]];
    function userFace() {
      let img = ctx()?.lumi ? ctx().lumi.userPic() : document.querySelector('#chat .mes[is_user="true"] .avatar img');
      return img ? `<span class="dc-face big" style="--c:#f0c96a"><img src="${esc(img.src)}" alt="You" draggable="false"></span>` : "";
    }
    function excNote() {
      let v = view.vitals, next = (v.lv ?? 0) + 1;
      return v.lv === 0 ? "No Falna. A god has to write one first." : v.ex == null ? "Shows after the first reply with a Vitals line." : v.ex >= 100 ? `Ready. The next Status update can raise you to Level ${next}.` : v.feat === "earned" ? `Great feat done. ${100 - v.ex}% to Level ${next}.` : v.ex >= 80 ? `Abilities are ready for Level ${next}. Only a great feat is missing.` : `${80 - v.ex}% until an ability reaches D, then a great feat, then Level ${next}.`;
    }
    function me() {
      let h = view.head, v = view.vitals;
      if (!h) return '<p class="dc-empty">Your level, HP, Mind and Excelia appear here after the first reply that carries the WORLD STATE header.</p>';
      let stats = STATNAMES.filter(([k]) => v.stats[k]);
      return `<section class="dc-me">
    <div class="dc-who">${h.player ? `<button class="dc-mebtn" data-person="${h.player}" aria-label="Open ${esc(h.name)}">${face(h.player, h.name, "big")}</button>` : userFace() || face(null, h.name, "big")}
      <div class="dc-id"><div class="dc-title">${esc(h.name || "You")}</div><div class="dc-sub">${esc(h.familia && !/^(none|unaffiliated)/i.test(h.familia) ? h.familia : "No Familia yet")}</div></div>
      <div class="dc-lv" title="Level"><small>LEVEL</small><b>${v.lv ?? "?"}</b>${v.d.lv > 0 ? "<em>Level up</em>" : ""}</div></div>
    ${bar("hp", "HP", v.hp, `<span class="dc-word">${healthWord(v.hp)}${v.guess && v.hp != null && v.hp < 100 ? " (from injuries)" : ""}</span>${delta(v.d.hp)}<b class="dc-num">${v.hp ?? "?"}%</b>`)}
    ${bar("mind", "Mind", v.mind, `<span class="dc-word">${mindWord(v.mind)}</span>${delta(v.d.mind)}<b class="dc-num">${v.mind ?? "?"}%</b>`)}
    ${bar("ex", "Excelia", v.lv === 0 ? 0 : v.ex, `${delta(v.d.ex, "%")}<b class="dc-num">${v.ex == null ? "?" : v.ex + "%"}</b>`, `<u class="${v.feat === "earned" ? "on" : ""}" title="${v.feat === "earned" ? "Great feat done" : "From here a great feat is needed"}"></u>`)}
    <p class="dc-note">${esc(excNote())}</p>
    ${stats.length ? `<div class="dc-stats">${stats.map(([k, n]) => {
        let s = v.stats[k];
        return `<div title="${n}"><span>${n}</span><b class="g${esc(s.g[0])}">${esc(s.g)}</b><i><i style="width:${Math.min(100, s.at / 9.99)}%"></i></i><small>${s.v ?? ""}</small></div>`;
      }).join("")}</div>` : ""}
    ${h.tags.length ? `<div class="dc-tags">${h.tags.map((t) => `<span class="${/raw|critical|deep|broken|down|empty/i.test(t) ? "bad" : /treated|low|fatigue/i.test(t) ? "mid" : ""}">${esc(t.replace(/^injury:\s*/i, ""))}</span>`).join("")}</div>` : ""}
    ${h.gear ? `<div class="dc-gear">${h.gear.split(/\s*\|\s*/).filter(Boolean).slice(0, 8).map((g) => `<span>${esc(g)}</span>`).join("")}</div>` : ""}
  </section>`;
    }
    function party() {
      let p = view.head?.party || [];
      if (!p.length) return "";
      let mini = (k, v) => v == null ? "" : `<span class="dc-mini-bar ${k}" title="${k === "hp" ? "HP" : "Mind"} ${v}%"><i style="width:${v}%"></i></span>`;
      return `<h4>Party <span>${p.length}</span></h4><div class="dc-party">${p.map((m) => `<button class="dc-row" ${m.id ? `data-person="${m.id}"` : "disabled"} style="--c:${byId.get(m.id)?.c || "#d9c08a"}">${face(m.id, m.name)}<span class="dc-rowtext"><span class="dc-line"><span class="dc-name" title="${esc(m.name)}">${esc(byId.get(m.id)?.n || m.name)}</span>${m.lv != null ? `<span class="dc-lvs">Lv.${m.lv}</span>` : ""}</span>${mini("hp", m.hp)}${mini("mind", m.mind)}</span></button>`).join("")}</div>`;
    }
    function pinCss(p, map) {
      return `left:${(p.x / MAPS[map].w * 100).toFixed(2)}%;top:${(p.y / MAPS[map].h * 100).toFixed(2)}%`;
    }
    function route(map) {
      let t = view.transit, a = t && spot(t.from, map), b = t && spot(t.to, map);
      return !a || !b || a.x === b.x && a.y === b.y ? null : { a, b, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }
    var routeSvg = (r, map) => `<svg class="dc-route" viewBox="0 0 ${MAPS[map].w} ${MAPS[map].h}" preserveAspectRatio="none"><line x1="${r.a.x}" y1="${r.a.y}" x2="${r.b.x}" y2="${r.b.y}"/></svg><i class="dc-end" style="${pinCss(r.a, map)}"></i><i class="dc-end" style="${pinCss(r.b, map)}"></i>`;
    function homeMap() {
      let t = view.transit, a = t?.from.place, b = t?.to.place;
      return a && b ? a.m === b.m ? a.m : a.m === "dungeon" || b.m === "dungeon" ? "dungeon" : "region" : view.loc?.storey != null && S.tower ? "dungeon" : view.place?.m || "city";
    }
    var floorText = () => view.loc?.floor != null ? `Floor ${view.loc.floor}` : view.loc?.storey != null ? `Babel, storey ${view.loc.storey}` : "";
    function miniMap() {
      let map = homeMap(), M = MAPS[map], z = M.z, r = route(map), p = r || spot(view.loc, map), px = p ? p.x / M.w : 0.5, py = p ? p.y / M.h : map === "dungeon" ? 0.13 : 0.5, hPct = z * 100 * (M.h / M.w), left = Math.min(0, Math.max(100 - z * 100, 50 - px * z * 100)), top = Math.min(0, Math.max(100 - hPct, 50 - py * hPct)), tag = view.loc?.floor != null ? `${view.loc.floor}F` : view.loc?.storey != null ? `${view.loc.storey}` : "";
      return `<button class="dc-mini ${map === "dungeon" ? "" : view.light}" data-act="map" title="Open the map" aria-label="Open the map">
    <span class="dc-mini-in" style="width:${z * 100}%;height:${hPct}%;left:${left}%;top:${top}%"><img src="${MAP_PIC(map, !0)}" alt="" draggable="false">${r ? routeSvg(r, map) : ""}${p ? `<i class="dc-dot" style="${pinCss(p, map)}"></i>` : ""}</span>${tag ? `<span class="dc-minitag">${tag}</span>` : ""}</button>`;
    }
    var arcName = (h) => h?.arc ? (ARCS[h.arc] || "Before Bell").replace(/\s*\(.*\)/, "") : "";
    function hero() {
      let h = view.head, p = view.place, pics = picturesFor(p, view.light), key = `${p?.id}|${view.light}|${view.headAt}`;
      key !== picFor && (picFor = key, picAt = 0), pics.length && (picAt = (picAt + pics.length) % pics.length);
      let pic = pics[picAt], tint = pic && p.m !== "dungeon" && !p.city && view.light === "n" && !pic.t && !/^c_(casino|belit|stardust|tavern|library|room)/.test(pic.f) ? "dim" : "", fresh = pic?.f !== shownPic;
      shownPic = pic?.f;
      let parts = String(h?.place || "").replace(/^\[|\]$/g, "").split(/\s*(?:->|→|›|>)\s*/), title = view.transit ? `On the way to ${view.transit.toText}` : parts[parts.length - 1] || "Orario", crumb = view.transit ? `from ${view.transit.fromText}` : parts.slice(0, -1).slice(-3).join(" › "), ft = floorText();
      return `<div class="dc-hero">
    <img class="dc-pic ${tint} ${fresh ? "new" : ""}" src="${PLACE_PIC(pic ? pic.f : "orario")}" alt="${esc(p?.n || "Orario")}" draggable="false">
    <div class="dc-shade"></div>
    <div class="dc-top" data-drag><span class="dc-chip">${esc(h?.date || "Waiting for the first scene")}${h?.period ? ` · ${esc(h.period)}` : ""}</span>
      <span class="dc-btns"><button data-act="fold" title="Fold" aria-label="Fold">–</button><button data-act="settings" title="Settings" aria-label="Settings">⚙</button><button data-act="close" title="Close" aria-label="Close">×</button></span></div>
    ${pics.length > 1 ? '<button class="dc-nav l" data-act="prev" aria-label="Previous picture">‹</button><button class="dc-nav r" data-act="next" aria-label="Next picture">›</button>' : ""}
    <div class="dc-where"><div class="dc-title">${esc(title)}</div><div class="dc-crumb">${ft && !/floor/.test(norm(title)) ? `<b>${esc(ft)}</b> · ` : ""}${esc(crumb)}</div>${arcName(h) ? `<div class="dc-arc">${esc(arcName(h))}</div>` : ""}</div>
    ${miniMap()}</div>`;
    }
    var DEPTH = (f) => f <= 12 ? "Upper floors" : f <= 24 ? "Middle floors" : f <= 36 ? "Lower floors" : "Deep floors";
    function placeNote() {
      let p = view.place, f = view.loc?.floor;
      if (!p || !p.i && !p.d) return "";
      let z = f != null ? placeById.get(PLACES.find((x) => x.fl && f >= x.fl[0] && f <= x.fl[1] && x.i)?.id) : null, i = p.i || z?.i, rows = i ? [["Look", i[0]], ["Monsters", i[1]], ["Who can stand here", i[2]], ["Remember", i[3]]].filter((x) => x[1]).map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join("") : `<dd>${esc(p.d)}</dd>`;
      return `<details class="dc-others" data-keep="floor" ${S.floor ? "open" : ""}><summary>${esc(p.n)}${f != null ? ` <span>${DEPTH(f)}</span>` : ""}</summary><dl class="dc-info">${rows}</dl></details>`;
    }
    var chip = (id, name) => `<button class="dc-person" ${id ? `data-person="${id}"` : "disabled"}>${face(id, name)}<span>${esc(byId.get(id)?.n || name)}</span></button>`;
    function listOthers() {
      let q = norm(find), here = new Set((view.head?.cast || []).map((c) => c.id)), list = CAST.filter((c) => !here.has(c.id) && (!q || norm(`${c.f} ${c.al.join(" ")} ${c.fam} ${c.r}`).includes(q)));
      return list.sort((a, b) => (view.met.get(b.id) ?? -1) - (view.met.get(a.id) ?? -1)), list.map((c) => chip(c.id, c.n)).join("") || '<p class="dc-empty">Nobody by that name.</p>';
    }
    function people() {
      let inParty = new Set((view.head?.party || []).map((p) => p.id || p.name)), cast = (view.head?.cast || []).filter((c) => !inParty.has(c.id || c.name));
      return `
    ${viewAt != null ? '<button class="dc-back" data-act="now">You are looking at an earlier scene. Back to now</button>' : ""}
    ${me()}${party()}
    ${cast.length ? `<h4>In this scene</h4><div class="dc-people here">${cast.map((c) => chip(c.id, c.name)).join("")}</div>` : ""}
    ${placeNote()}
    <details class="dc-others" data-keep="others" ${S.others ? "open" : ""}><summary>Everyone <span>${CAST.length}</span></summary><input type="search" class="dc-find" data-find placeholder="Name, Familia or race" value="${esc(find)}" aria-label="Search characters"><div class="dc-people" data-list>${S.others ? listOthers() : ""}</div></details>`;
    }
    var arcList = (a) => a.map((x) => ARCS[x] || x).join(", ");
    function wardrobe(id) {
      let all = OUTFITS[id] || [];
      if (!all.length) return "";
      let arc = view.head?.arc, line = (o, now2) => {
        let look = (LOOKS[id] || []).filter((l) => l.a.includes(o.a) && (S.pages || !l.g))[0];
        return `<li class="${now2 ? "now" : ""}">${look ? face(id, "", "", look) : ""}<span><b>${esc(ARCS[o.a] || o.a)}</b>${esc(o.t)}</span></li>`;
      }, now = all.filter((o) => o.a === arc), usual = all.filter((o) => o.a === "D" || o.a === "D2"), rest = all.filter((o) => !now.includes(o) && !usual.includes(o)), top = now.length ? now : usual, more = now.length ? [...usual, ...rest] : rest;
      return `<h4>Outfits by arc</h4><ul class="dc-wear">${top.map((o) => line(o, now.length > 0)).join("")}</ul>
    ${more.length ? `<details class="dc-others" data-keep="wear" ${S.wear ? "open" : ""}><summary>Other arcs <span>${more.length}</span></summary><ul class="dc-wear">${more.map((o) => line(o)).join("")}</ul></details>` : ""}`;
    }
    function powers(id) {
      let all = POWERS[id] || [];
      if (!all.length) return "";
      let now = WHEN[view.head?.arc], later = (q) => now != null && q[3] && (WHEN[arcOfVolume(q[3])] ?? 0) > now + 0.5, list = all.filter((q) => !later(q)), hid = all.length - list.length, kind = { S: "Magic", K: "Skill", C: "Curse" };
      return `<details class="dc-others" data-keep="powers" ${S.powers ? "open" : ""}><summary>Magic and Skills <span>${list.length}</span></summary><ul class="dc-powers">${list.map((q) => `<li><b>${esc(q[1])}</b><small class="${q[0]}">${kind[q[0]]}</small><span>${esc(q[2])}</span></li>`).join("")}</ul>${hid ? `<p class="dc-empty">${hid} more ${hid === 1 ? "comes" : "come"} later in the story.</p>` : ""}</details>`;
    }
    function chart() {
      let pts = view.log.filter((p) => p.ex != null).slice(-24);
      if (pts.length < 2) return "";
      let W = 300, H = 74, xy = pts.map((p, i) => [8 + i * (W - 16) / (pts.length - 1), H - 8 - p.ex / 100 * (H - 16)]), line = xy.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
      return `<h4>Your Excelia so far</h4><svg class="dc-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Excelia from ${pts[0].ex}% to ${pts[pts.length - 1].ex}%"><polygon points="8,${H - 8} ${line} ${W - 8},${H - 8}"/><polyline points="${line}"/>${xy.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i === xy.length - 1 ? 4 : 2.2}"><title>${esc(pts[i].day)}: Level ${pts[i].lv ?? "?"}, ${pts[i].ex}%</title></circle>`).join("")}</svg>
    <ul class="dc-moves">${pts.slice(-6).reverse().map((e, i, a) => {
        let b = a[i + 1];
        return `<li><button data-goto="${e.i}"><span>${esc(e.day || `Message ${e.i}`)}</span><b>${b && b.lv != null && e.lv > b.lv ? `Level ${b.lv} → ${e.lv}` : b ? `${b.ex}% → ${e.ex}%` : `${e.ex}%`}</b></button></li>`;
      }).join("")}</ul>`;
    }
    function sheet(id) {
      let c = byId.get(id), list = LOOKS[id] || [], auto = chooseLook(id, view.head, S.pages), now = lookOf(id), pinned = !!S.pins[chatId()]?.[id], mate = (view.head?.party || []).find((p) => p.id === id), own = view.head?.player === id, lv = own ? view.vitals.lv : mate?.lv, facts = [c.r, c.fam, lv != null ? `Level ${lv} now` : c.lv ? `Level ${c.lv} at the latest volume` : ""].filter(Boolean);
      return `<div class="dc-sheet" style="--c:${c.c}"><button class="dc-back" data-act="people">‹ Back</button>
    <div class="dc-big">${face(id, c.f, "xl")}${list.length > 1 ? `<button class="dc-nav l" data-act="look-prev" aria-label="Previous look">‹</button><button class="dc-nav r" data-act="look-next" aria-label="Next look">›</button><span class="dc-count">${list.indexOf(now) + 1}/${list.length}</span>` : ""}</div>
    <div class="dc-title">${esc(c.f)}</div><div class="dc-facts">${facts.map((f) => `<span>${esc(f)}</span>`).join("")}</div>
    <div class="dc-crumb">${esc(now.l)}${now.a.filter((a) => a[0] !== "D").length ? ` · ${esc(arcList(now.a.filter((a) => a[0] !== "D")))}` : ""}${pinned ? " · pinned" : now === auto ? " · picked for this arc" : ""}</div>
    ${pinned ? '<button class="dc-link" data-act="unpin">Let the story choose again</button>' : ""}
    ${mate ? `<div class="dc-left">${bar("hp", "HP", mate.hp, `<b class="dc-num">${mate.hp ?? "?"}%</b>`)}${mate.mind != null ? bar("mind", "Mind", mate.mind, `<b class="dc-num">${mate.mind}%</b>`) : ""}</div>` : ""}
    ${own ? chart() : ""}${wardrobe(id)}${powers(id)}</div>`;
    }
    function settings() {
      let box = (k, label, hint) => `<label><input type="checkbox" data-set="${k}" ${S[k] ? "checked" : ""}><span>${label}<small>${hint}</small></span></label>`, line = view.head?.place || "";
      return `<div class="dc-settings"><button class="dc-back" data-act="people">‹ Back</button>
    ${chart()}
    <h4>Settings</h4>
    ${box("strip", "Small scene strip above replies", "Place picture, HP and faces. Tap one to look back at that scene.")}
    ${box("pages", "Use black and white novel pages", "They match some arcs best. Turn off to use colour art only.")}
    ${box("tower", "Show the tower for Babel storeys", "When the header names a storey of Babel, the small map shows the tower.")}
    ${line ? `<h4>Wrong place?</h4><p class="dc-empty">The header says “${esc(line)}”. Pick what it should show from now on.</p>
      <select data-act-place aria-label="Place"><option value="">${view.fixed ? "Choose automatically" : `Automatic (${esc(view.place?.n || "nothing found")})`}</option>${PLACES.map((p) => `<option value="${p.id}" ${view.fixed && view.place === p ? "selected" : ""}>${esc(p.n)}</option>`).join("")}</select>` : ""}
    <button class="dc-link" data-act="resetpos">Put the panel back in its corner</button></div>`;
    }
    var cardWin, mapWin, grow = (el, size) => {
      size?.w ? el.style.setProperty("--hero", `${Math.round(Math.max(120, Math.min(Math.max(206, size.w * 0.52), (size.h || innerHeight) * 0.5)))}px`) : el.style.removeProperty("--hero");
    }, place = () => cardWin?.place();
    function draw() {
      if (view = compute(viewAt ?? void 0), card.hidden = !S.open || !ours(), card.hidden) return;
      let old = card.querySelector(".dc-body"), scroll = old?.scrollTop || 0, mode = person || panel;
      card.className = `dc-card ${S.fold ? "folded" : ""}`;
      let v = view.vitals;
      if (S.fold) {
        let pic = picturesFor(view.place, view.light)[0];
        card.innerHTML = `<div class="dc-pill" data-drag><img src="${PLACE_PIC(pic?.f || "orario")}" alt="" draggable="false"><span class="dc-pilltext">${esc(floorText() || view.place?.n || "DanMachi Companion")}</span>${v.lv != null ? `<b class="dc-lvs">Lv.${v.lv}</b>` : ""}<span class="dc-pillbars"><span class="dc-mini-bar hp" title="HP ${v.hp ?? "?"}%"><i style="width:${v.hp ?? 0}%"></i></span><span class="dc-mini-bar mind" title="Mind ${v.mind ?? "?"}%"><i style="width:${v.mind ?? 0}%"></i></span><span class="dc-mini-bar ex" title="Excelia ${v.ex ?? "?"}%"><i style="width:${v.ex ?? 0}%"></i></span></span><button data-act="fold" title="Open" aria-label="Open the panel">+</button></div>`;
      } else
        card.innerHTML = `${hero()}<div class="dc-body">${person ? sheet(person) : panel === "settings" ? settings() : people()}</div>`, mode === draw.mode && (card.querySelector(".dc-body").scrollTop = scroll);
      draw.mode = mode, place();
    }
    var queued = !1;
    function refresh() {
      queued || (queued = !0, setTimeout(() => {
        queued = !1;
        try {
          draw(), decorate(), mapBox && drawMap();
        } catch (e) {
          console.error("[DanMachi Companion]", e);
        }
      }, 60));
    }
    var messagesShown = () => ctx()?.lumi?.slots() || [...document.querySelectorAll("#chat .mes")].map((el) => {
      let box = el.querySelector(".mes_text");
      return { i: Number(el.getAttribute("mesid")), box, get node() {
        return el.querySelector(".dc-strip");
      }, put(n) {
        el.querySelector(".dc-strip")?.remove(), n && box.before(n);
      } };
    });
    function decorate() {
      let chat = ctx()?.chat || [];
      for (let at of messagesShown()) {
        let { i, box } = at, m = chat[i];
        if (!m || box === null) continue;
        let old = at.node, info = S.strip && !m.is_user && ours() ? readMessage(m.mes) : null;
        if (!info?.hasHeader || !info.place) {
          old && at.put(null);
          continue;
        }
        let key = JSON.stringify([info.place, info.period, info.arc, info.hp, info.lv, info.cast.map((c) => c.id), S.pins[chatId()], S.places[info.place], S.pages]);
        if (old?.dataset.key === key) continue;
        let spotAt = S.places[info.place] ? { loc: { place: placeById.get(S.places[info.place]) } } : readPlace(info.place), pic = picturesFor(spotAt.loc.place, lightOf(info.period))[0], strip = document.createElement("button");
        strip.className = "dc-strip", strip.dataset.key = key, strip.dataset.at = i, strip.title = "Look at this scene in the companion";
        let f = spotAt.loc.floor, name = f != null ? `Floor ${f}` : spotAt.loc.place?.n || info.place.split(/→|->/).pop().trim();
        strip.innerHTML = `<img src="${PLACE_PIC(pic?.f || "orario")}" alt="" loading="lazy"><span class="dc-striptext"><b>${esc(name)}</b>${info.hp != null ? `<span class="dc-mini-bar hp" title="HP ${info.hp}%"><i style="width:${info.hp}%"></i></span>` : ""}</span><span class="dc-faces">${info.cast.map((c) => c.id).filter(Boolean).slice(0, 6).map((id) => face(id, "", "", lookOf(id, { head: info }))).join("")}</span>`, at.put(strip);
      }
    }
    var mapAt = "city", mapPick = null, zoom = null;
    function openMap() {
      mapAt = homeMap(), mapPick = null, zoom = null, mapBox = document.createElement("div"), mapBox.className = "dc-overlay", mapBox.setAttribute("role", "dialog"), mapBox.setAttribute("aria-label", "Map"), __B.root.append(mapBox), mapBox.addEventListener("click", onMapClick), mapBox.addEventListener("wheel", onWheel, { passive: !1 }), mapBox.addEventListener("pointerdown", onPan), mapWin = makeWindow({ host: mapBox, el: () => mapBox?.querySelector(".dc-mapcard"), drag: ".dc-maphead", min: [320, 300], get: () => S.map, set: (g, done) => {
        S.map = g, done && save();
      }, off: () => innerWidth <= 700, changed: () => {
        zoom && applyZoom();
      } }), __B.onDocument("keydown", onKey, !0), drawMap();
    }
    function closeMap() {
      mapBox?.remove(), mapBox = mapWin = null, __B.offDocument("keydown", onKey, !0);
    }
    var onKey = (e) => {
      e.key === "Escape" && (e.stopPropagation(), closeMap());
    }, KEY_PINS = /* @__PURE__ */ new Set(["babel", "guild", "hostess", "hearth", "twilight", "folkvangr", "daedalus", "colosseum", "pleasure", "market", "workshops", "graveyard", "ganesha", "church", "meren", "school", "edas", "seoro", "shreme", "stardust", "library", "wall"]);
    function drawMap() {
      let M = MAPS[mapAt], r = route(mapAt), here = r || spot(view.loc, mapAt), spots = /* @__PURE__ */ new Map();
      for (let p of PLACES) {
        if (p.m !== mapAt || p.any || p.id === "orario" || p.id === "country" || p.id === "alley" || p.id === "tavern") continue;
        let at = mapAt === "dungeon" && p.fl ? { x: 650 + (p.id === "rivira" ? -260 : p.id === "col37" ? 265 : 150 + Math.min(1, ((Math.min(p.fl[0], 41) - 1) / 40) ** 0.75) * 400), y: p.y + (p.id === "d17" ? 8 : 0) } : p, k = `${Math.round(at.x)},${Math.round(at.y)}`;
        spots.has(k) || spots.set(k, { at, ps: [] }), spots.get(k).ps.push(p);
      }
      let nowId = !view.transit && view.place?.id, pin = ({ at, ps }) => {
        let now = ps.some((p) => p.id === nowId);
        return `<button class="dc-pin ${mapAt === "dungeon" ? "lft key" : ""} ${ps[0].st ? "street" : ""} ${ps.some((p) => KEY_PINS.has(p.id)) ? "key" : ""} ${now && mapAt !== "dungeon" ? "now" : ""} ${ps.some((p) => p.id === mapPick) ? "on" : ""}" data-pin="${(now ? view.place : ps[0]).id}" style="${pinCss(at, mapAt)}"><i></i><span>${esc(ps[0].n.replace(/, floors? [\d to]+$/, ""))}</span></button>`;
      }, sel = placeById.get(mapPick) || view.place, pics = sel ? picturesFor(sel, view.light) : [], same = sel ? PLACES.filter((p) => p.m === sel.m && p.x === sel.x && p.y === sel.y && !p.any) : [], where = view.transit ? `On the way: ${view.transit.fromText} → ${view.transit.toText}` : view.head?.place ? `You are here: ${view.head.place}` : "No scene yet";
      mapBox.innerHTML = `<div class="dc-mapcard"><div class="dc-maphead"><div class="dc-tabs">${Object.entries(MAPS).map(([id, m]) => `<button data-map="${id}" class="${id === mapAt ? "on" : ""}">${m.n}</button>`).join("")}</div><button class="dc-x" data-act="closemap" aria-label="Close map">×</button></div>
    <div class="dc-stagebox"><div class="dc-stagein" style="aspect-ratio:${M.w}/${M.h}"><img class="${mapAt === "dungeon" ? "" : view.light}" src="${MAP_PIC(mapAt)}" alt="${esc(M.n)} map" draggable="false">${r ? routeSvg(r, mapAt) : ""}${[...spots.values()].map(pin).join("")}${here ? `<i class="dc-dot big" style="${pinCss(here, mapAt)}"><b>${esc(floorText() || "You")}</b></i>` : ""}</div>
      <div class="dc-zoom"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button data-z="all" aria-label="Whole map" title="Whole map">▣</button><button data-z="me" aria-label="Zoom to me" title="Zoom to me">◎</button></div></div>
    <div class="dc-mapfoot">${sel ? `<div class="dc-gal">${pics.map((p) => `<img src="${PLACE_PIC(p.f)}" alt="${esc(sel.n)}" loading="lazy">`).join("")}</div><div class="dc-seltext"><b>${esc(sel.n)}</b>${same.length > 1 ? `<div class="dc-same">${same.map((p) => `<button data-pin="${p.id}" class="${p === sel ? "on" : ""}">${esc(p.n)}</button>`).join("")}</div>` : ""}<p>${esc(sel.d || (sel.i ? [sel.i[0], sel.i[1]].filter(Boolean).join(". ") + "." : ""))}</p></div>` : ""}<p class="dc-here">${esc(where)}</p></div></div>`, mapWin?.place(), zoom || (zoom = { k: 1, x: 0, y: 0 }, mapAt === "dungeon" && here ? centre(here, 1) : zoom.k = least()), applyZoom();
    }
    var stage = () => {
      let el = mapBox?.querySelector(".dc-stagein"), b = el?.parentElement;
      return el && { el, W: el.offsetWidth, H: el.offsetHeight, BW: b.clientWidth, BH: b.clientHeight };
    }, least = () => {
      let s = stage();
      return s ? Math.min(1, s.BH / s.H) : 1;
    };
    function centre(p, k) {
      let s = stage(), M = MAPS[mapAt];
      zoom.k = k, zoom.x = s.BW / 2 - p.x / M.w * s.W * k, zoom.y = s.BH / 2 - p.y / M.h * s.H * k, applyZoom();
    }
    function applyZoom() {
      let s = stage();
      if (!s || !zoom) return;
      zoom.k = Math.min(6, Math.max(least(), zoom.k));
      let w = s.W * zoom.k, h = s.H * zoom.k;
      zoom.x = w <= s.BW ? (s.BW - w) / 2 : Math.min(0, Math.max(s.BW - w, zoom.x)), zoom.y = h <= s.BH ? (s.BH - h) / 2 : Math.min(0, Math.max(s.BH - h, zoom.y)), s.el.style.transform = `translate(${zoom.x}px,${zoom.y}px) scale(${zoom.k})`, s.el.style.setProperty("--k", zoom.k);
      let wide = w / (mapAt === "dungeon" ? 420 : 1150);
      s.el.classList.toggle("near", wide > 1.25), s.el.classList.toggle("far", wide < 0.42 || mapAt === "dungeon" && wide < 1);
    }
    function zoomAt(k, cx, cy) {
      let n = Math.min(6, Math.max(least(), k));
      zoom.x = cx - (cx - zoom.x) * n / zoom.k, zoom.y = cy - (cy - zoom.y) * n / zoom.k, zoom.k = n, applyZoom();
    }
    function onWheel(e) {
      let box = e.target.closest?.(".dc-stagebox");
      if (!box) return;
      e.preventDefault();
      let b = box.getBoundingClientRect();
      zoomAt(zoom.k * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX - b.left, e.clientY - b.top);
    }
    var fingers = /* @__PURE__ */ new Map(), panned = !1;
    function onPan(e) {
      let box = e.target.closest(".dc-stagebox");
      if (!box || e.target.closest(".dc-zoom")) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }), panned = !1;
      let move = (ev) => {
        let was = fingers.get(ev.pointerId);
        if (was) {
          if (fingers.size === 2) {
            let other = [...fingers].find(([id]) => id !== ev.pointerId)[1], b = box.getBoundingClientRect(), d0 = Math.hypot(was.x - other.x, was.y - other.y), d1 = Math.hypot(ev.clientX - other.x, ev.clientY - other.y);
            zoomAt(zoom.k * d1 / (d0 || 1), (ev.clientX + other.x) / 2 - b.left, (ev.clientY + other.y) / 2 - b.top), panned = !0;
          } else {
            let dx = ev.clientX - was.x, dy = ev.clientY - was.y;
            if (!panned && Math.hypot(dx, dy) < 5) return;
            panned = !0, zoom.x += dx, zoom.y += dy, applyZoom();
          }
          fingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        }
      }, up = (ev) => {
        ev.pointerId === e.pointerId && (fingers.delete(ev.pointerId), (0, __B.offWindow)("pointermove", move), (0, __B.offWindow)("pointerup", up), (0, __B.offWindow)("pointercancel", up));
      };
      (0, __B.onWindow)("pointermove", move), (0, __B.onWindow)("pointerup", up), (0, __B.onWindow)("pointercancel", up);
    }
    function onMapClick(e) {
      if (e.target === mapBox || e.target.closest('[data-act="closemap"]')) return closeMap();
      if (panned) {
        panned = !1;
        return;
      }
      let tab = e.target.closest("[data-map]"), p = e.target.closest("[data-pin]"), z = e.target.closest("[data-z]");
      if (tab)
        mapAt = tab.dataset.map, mapPick = null, zoom = null, drawMap();
      else if (p)
        mapPick = p.dataset.pin, drawMap();
      else if (z) {
        let s = stage();
        if (z.dataset.z === "all")
          zoom.k = least(), applyZoom();
        else if (z.dataset.z === "me") {
          !spot(view.loc, mapAt) && !route(mapAt) && (mapAt = homeMap(), mapPick = null, zoom = null, drawMap());
          let at = route(mapAt) || spot(view.loc, mapAt);
          at && centre(at, mapAt === "dungeon" ? 1.5 : 2.6);
        } else zoomAt(zoom.k * (z.dataset.z === "in" ? 1.5 : 1 / 1.5), s.BW / 2, s.BH / 2);
      }
    }
    function stepLook(by) {
      let list = LOOKS[person], at = list.indexOf(lookOf(person)), id = chatId();
      S.pins[id] = { ...S.pins[id], [person]: list[(at + by + list.length) % list.length].id }, save(), refresh(), draw();
    }
    var actions = {
      fold() {
        S.fold = !S.fold, save();
      },
      close() {
        S.open = !1, save();
      },
      settings() {
        person = null, panel = panel === "settings" ? "scene" : "settings";
      },
      people() {
        person = null, panel = "scene";
      },
      now() {
        viewAt = null;
      },
      prev() {
        picAt--;
      },
      next() {
        picAt++;
      },
      map() {
        openMap();
      },
      "look-prev"() {
        stepLook(-1);
      },
      "look-next"() {
        stepLook(1);
      },
      unpin() {
        let p = S.pins[chatId()];
        delete p[person], Object.keys(p).length || delete S.pins[chatId()], save(), refresh();
      },
      resetpos() {
        S.pos = S.map = null, save();
      }
    };
    function onCardClick(e) {
      let act = e.target.closest("[data-act]"), who = e.target.closest("[data-person]"), go = e.target.closest("[data-goto]");
      if (act) actions[act.dataset.act]?.();
      else if (go) {
        let mes = document.querySelector(`#chat .mes[mesid="${go.dataset.goto}"]`);
        ctx()?.lumi?.scrollTo(Number(go.dataset.goto)) || (mes ? mes.scrollIntoView({ block: "center" }) : (viewAt = Number(go.dataset.goto), person = null));
      } else if (who)
        person = who.dataset.person, panel = "scene";
      else return;
      draw();
    }
    function onCardChange(e) {
      let k = e.target.dataset.set;
      if (k)
        S[k] = e.target.checked, save();
      else if (e.target.matches("[data-act-place]")) {
        let line = view.head.place;
        e.target.value ? S.places[line] = e.target.value : delete S.places[line], save();
      } else return;
      refresh();
    }
    function onCardInput(e) {
      e.target.matches("[data-find]") && (find = e.target.value, card.querySelector("[data-list]").innerHTML = listOthers());
    }
    function toggle() {
      S.open = !S.open, S.open && (S.fold = !1), save(), draw();
    }
    function menuItem(icon, label, fn) {
      if (ctx()?.lumi) {
        ctx().lumi.menu(label, fn);
        return;
      }
      let menu = document.getElementById("extensionsMenu");
      if (!menu) return;
      let el = document.createElement("div");
      el.className = "list-group-item flex-container flexGap5 interactable", el.tabIndex = 0, el.innerHTML = `<div class="fa-solid ${icon} extensionsMenuExtensionButton"></div><span>${label}</span>`, el.addEventListener("click", fn), menu.append(el);
    }
    function start(c) {
      localStorage.getItem(KEY) == null && innerWidth < 700 && (S.fold = !0), card = document.createElement("div"), card.id = "danmachi-companion", __B.root.append(card), card.addEventListener("click", onCardClick), card.addEventListener("change", onCardChange), card.addEventListener("input", onCardInput), cardWin = makeWindow({ host: card, el: () => card, drag: ".dc-hero, [data-drag]", get: () => S.pos, set: (g, done) => {
        S.pos = g, done && save();
      }, small: () => S.fold, changed: grow }), card.addEventListener("toggle", (e) => {
        let k = e.target.dataset?.keep;
        !k || S[k] === e.target.open || (S[k] = e.target.open, save(), k === "others" && S[k] && (card.querySelector("[data-list]").innerHTML = listOthers()));
      }, !0), __B.onDocument("click", (e) => {
        let s = e.target.closest?.(".dc-strip");
        if (!s) return;
        let at = Number(s.dataset.at);
        viewAt = readChat(ctx()?.chat || []).headAt === at ? null : at, person = null, panel = "scene", S.open = !0, S.fold = !1, save(), draw();
      }), (0, __B.onWindow)("resize", () => {
        place(), mapWin?.place(), applyZoom();
      }), menuItem("fa-dungeon", "DanMachi Companion", toggle), menuItem("fa-map-location-dot", "DanMachi map", () => {
        view = compute(), mapBox || openMap();
      });
      let E = c.eventTypes || c.event_types || {}, fresh = () => {
        viewAt = null, refresh();
      };
      for (let n of ["CHARACTER_MESSAGE_RENDERED", "USER_MESSAGE_RENDERED", "MESSAGE_SWIPED", "MESSAGE_DELETED"]) E[n] && c.eventSource.on(E[n], fresh);
      for (let n of ["MESSAGE_EDITED", "MESSAGE_UPDATED", "MORE_MESSAGES_LOADED"]) E[n] && c.eventSource.on(E[n], refresh);
      E.CHAT_CHANGED && c.eventSource.on(E.CHAT_CHANGED, () => {
        person = null, panel = "scene", find = "", fresh();
      }), refresh();
    }
    (function boot(n = 0) {
      let c = ctx();
      c?.eventSource && __B.root ? start(c) : n < 240 && setTimeout(() => boot(n + 1), 250);
    })();
  })();
}

// shared/bridge.js
var EV = {
  APP_INITIALIZED: "app_initialized",
  APP_READY: "app_ready",
  CHAT_CHANGED: "chat_id_changed",
  MESSAGE_SENT: "message_sent",
  MESSAGE_RECEIVED: "message_received",
  USER_MESSAGE_RENDERED: "user_message_rendered",
  CHARACTER_MESSAGE_RENDERED: "character_message_rendered",
  MESSAGE_SWIPED: "message_swiped",
  MESSAGE_DELETED: "message_deleted",
  MESSAGE_EDITED: "message_edited",
  MESSAGE_UPDATED: "message_updated",
  MORE_MESSAGES_LOADED: "more_messages_loaded",
  GENERATION_STARTED: "generation_started",
  GENERATION_AFTER_COMMANDS: "generation_after_commands",
  GENERATION_ENDED: "generation_ended",
  GENERATION_STOPPED: "generation_stopped",
  MESSAGE_SWIPE_DELETED: "message_swipe_deleted",
  WORLD_INFO_ACTIVATED: "world_info_activated",
  WORLDINFO_ENTRIES_LOADED: "worldinfo_entries_loaded",
  CONNECTION_PROFILE_LOADED: "connection_profile_loaded",
  SETTINGS_UPDATED: "settings_updated"
}, PAGE = 200;
function createBridge(L, opt) {
  let dead = !1, undo = [], log = (...a) => console.warn(`[${opt.name}]`, ...a), root = document.documentElement, hooks = /* @__PURE__ */ new Set(), listen = (target) => (type2, fn, o) => {
    target.addEventListener(type2, fn, o), o?.once || hooks.add({ target, type: type2, fn, o });
  }, unlisten = (target) => (type2, fn, o) => {
    target.removeEventListener(type2, fn, o);
    for (let h of hooks) if (h.target === target && h.type === type2 && h.fn === fn) {
      hooks.delete(h);
      break;
    }
  }, every = (fn, ms) => {
    let t = setInterval(fn, ms);
    return undo.push(() => clearInterval(t)), t;
  }, heard = /* @__PURE__ */ new Map(), eventSource = {
    on(e, f) {
      return e && f && (heard.has(e) || heard.set(e, /* @__PURE__ */ new Set()), heard.get(e).add(f)), this;
    },
    once(e, f) {
      let g = (...a) => (this.off(e, g), f(...a));
      return this.on(e, g);
    },
    off(e, f) {
      return heard.get(e)?.delete(f), this;
    },
    removeListener(e, f) {
      return this.off(e, f);
    },
    makeFirst(e, f) {
      let s = heard.get(e);
      return heard.set(e, /* @__PURE__ */ new Set([f, ...s || []])), this;
    },
    makeLast(e, f) {
      return this.off(e, f), this.on(e, f);
    },
    async emit(e, ...a) {
      if (!dead)
        for (let f of [...heard.get(e) || []])
          try {
            await f(...a);
          } catch (x) {
            log(e, x);
          }
    }
  }, chatId = null, charId = null, charName = "", rows = [], chat = [], index = /* @__PURE__ */ new Map(), loading = 0, shown = (m) => {
    let s = Array.isArray(m.swipes) && m.swipes[m.swipe_id];
    return typeof s == "string" && !m.content ? s : String(m.content ?? "");
  }, conv = (m, old) => Object.assign(old || {}, {
    id: m.id,
    mes: shown(m),
    name: m.name,
    is_user: !!m.is_user,
    is_system: !!m.extra?.hidden || m.extra?.spindle_role === "system",
    send_date: m.send_date,
    swipe_id: m.swipe_id || 0,
    swipes: (m.swipes || []).map((x, i) => i === (m.swipe_id || 0) ? shown(m) : x ?? ""),
    extra: old?.extra || {}
  }), byOrder = (a, b) => a.index_in_chat - b.index_in_chat, fresh = null;
  function rebuild() {
    let was = new Map(chat.map((m) => [m.id, m])), saved = meta.lumi_rows || {};
    rows.sort(byOrder), chat.length = 0, index = /* @__PURE__ */ new Map();
    let empty = rows.at(-1);
    for (let r of rows) {
      if (r === empty && !r.is_user && (r.swipes?.length || 0) < 2 && !String(shown(r) || "").trim()) continue;
      let old = was.get(r.id);
      !old && fresh && !r.is_user && shown(r) === fresh.mes && (old = fresh, fresh = null, setTimeout(saveMarks, 0)), index.set(r.id, chat.length), chat.push(conv(r, old || (saved[r.id] ? { ...saved[r.id] } : null)));
    }
  }
  let OWN = /* @__PURE__ */ new Set(["id", "mes", "name", "is_user", "is_system", "send_date", "swipe_id", "swipes", "extra", "swipe_info"]);
  function saveMarks() {
    let all = {};
    for (let m of chat) {
      if (!m.id) continue;
      let o = Object.fromEntries(Object.entries(m).filter(([k]) => !OWN.has(k)));
      Object.keys(o).length && (all[m.id] = o);
    }
    return !Object.keys(all).length && !meta.lumi_rows ? Promise.resolve() : (meta.lumi_rows = all, saveMeta());
  }
  let lastUser = null, lastReply = "", mark = (m) => `${m.id}|${m.swipe_id}|${m.mes.length}`, quiet = () => {
    let u = [...chat].reverse().find((m) => m.is_user), r = chat[chat.length - 1];
    lastUser = u?.id || null, lastReply = r && !r.is_user ? mark(r) : "";
  };
  async function announce(done) {
    let i = chat.length - 1, m = chat[i];
    m && (m.is_user && m.id !== lastUser && (lastUser = m.id, await eventSource.emit(EV.MESSAGE_SENT, i)), done && !m.is_user && mark(m) !== lastReply && (lastReply = mark(m), await eventSource.emit(EV.MESSAGE_RECEIVED, i, "normal")));
  }
  function merge(list, whole) {
    if (!list?.length) return;
    let have = new Map(rows.map((r) => [r.id, r]));
    for (let m of list) {
      if (m.chat_id && m.chat_id !== chatId) continue;
      let o = have.get(m.id);
      o && (o.revision || 0) > (m.revision || 0) || have.set(m.id, m);
    }
    if (rows = [...have.values()], whole) {
      let ids = new Set(list.map((m) => m.id)), from = Math.min(...list.map((m) => m.index_in_chat));
      rows = rows.filter((r) => r.index_in_chat < from || ids.has(r.id));
    }
  }
  let recent = () => {
    try {
      return L.messages.getRecent(PAGE) || [];
    } catch {
      return [];
    }
  };
  function fromStore() {
    let r = recent();
    if (r.length && r[0].chat_id === chatId) merge(r, !0);
    else if (!r.length && !loading)
      try {
        L.messages.listMessageIds().length || (rows = []);
      } catch {
      }
    rebuild();
  }
  async function loadAll(id) {
    loading++;
    try {
      let page = await L.chats.getMessages(id, { limit: PAGE, tail: !0 }), list = page.data || [];
      for (; list.length && list.length < (page.total || 0) && id === chatId; ) {
        let first = [...list].sort(byOrder)[0], r = await fetch(`/api/v1/chats/${encodeURIComponent(id)}/messages?limit=1000&beforeIndex=${first.index_in_chat}&beforeId=${encodeURIComponent(first.id)}`, { credentials: "same-origin" });
        if (!r.ok) break;
        let more2 = (await r.json()).data || [];
        if (!more2.length) break;
        list = [...more2, ...list];
      }
      if (id !== chatId || dead) return;
      rows = list, fromStore();
    } catch (e) {
      log("Could not read the older messages", e), id === chatId && fromStore();
    } finally {
      loading--;
    }
  }
  let asked = /* @__PURE__ */ new Map(), nr = 0, talks = !!opt.backend, send = (m) => {
    try {
      L.sendToBackend(m);
    } catch (e) {
      log(e);
    }
  }, ask = (m, ms = 6e3) => new Promise((ok, no) => {
    let id = `${Date.now()}-${++nr}`, t = setTimeout(() => {
      asked.delete(id), no(new Error("no answer from the extension backend"));
    }, ms);
    asked.set(id, (v) => {
      clearTimeout(t), v?.error ? no(new Error(v.error)) : ok(v);
    }), send({ ...m, id });
  }), prompts = /* @__PURE__ */ new Map(), before = [], notes = () => [...prompts].filter(([, p]) => p.value).map(([key, p]) => ({ key, ...p })), sending = 0, pushNotes = () => {
    talks && (clearTimeout(sending), sending = setTimeout(() => {
      !dead && chatId && send({ t: "notes", chat: chatId, notes: notes() });
    }, 120));
  };
  talks && undo.push(L.onBackendMessage(async (m) => {
    if (!(dead || !m)) {
      if (m.t === "answer") {
        asked.get(m.id)?.(m), asked.delete(m.id);
        return;
      }
      if (m.t === "want") {
        if (m.chat !== chatId) return;
        let stop = !1;
        m.gate && send({ t: "busy", req: m.req });
        try {
          let p = await L.chats.getMessages(chatId, { limit: 20, tail: !0 });
          if (merge(p.data, !0), rebuild(), await announce(), await eventSource.emit(EV.GENERATION_AFTER_COMMANDS, m.type || "normal", {}, !1), m.gate) for (let f of before) await f(m.type || "normal") && (stop = !0);
        } catch (e) {
          log(e);
        }
        send({ t: "notes", chat: chatId, notes: notes(), req: m.req, stop });
      }
    }
  }));
  let meta = {}, metaOf = null, saving = 0, cache = (id) => `${opt.id}:chat:${id}`;
  async function loadMeta(id) {
    let m = null;
    if (talks && id)
      try {
        m = (await ask({ t: "meta.get", chat: id })).data;
      } catch (e) {
        log(e);
      }
    if (!m)
      try {
        m = JSON.parse(localStorage.getItem(cache(id)) || "null");
      } catch {
      }
    id === chatId && (meta = m || {}, metaOf = id);
  }
  let saveMeta = () => {
    if (!metaOf) return Promise.resolve();
    let id = metaOf, data = JSON.parse(JSON.stringify(meta));
    if (!talks) {
      try {
        localStorage.setItem(cache(id), JSON.stringify(data));
      } catch {
      }
      return Promise.resolve();
    }
    return ask({ t: "meta.set", chat: id, data }).catch((e) => {
      log("Could not save", e);
      try {
        localStorage.setItem(cache(id), JSON.stringify(data));
      } catch {
      }
    });
  }, saveMetaSoon = () => {
    clearTimeout(saving);
    let id = metaOf;
    saving = setTimeout(() => {
      id === metaOf && saveMeta();
    }, 300);
  }, lastName = (user) => {
    for (let i = chat.length - 1; i >= 0; i--) if (chat[i].is_user === user && chat[i].name) return chat[i].name;
    return "";
  }, slots = /* @__PURE__ */ new Map(), pic = null, more = document.createElement("div"), dropSlots = () => {
    for (let s of slots.values())
      try {
        L.dom.uninject(s.el);
      } catch {
      }
    slots.clear();
  }, context = {
    host: "lumiverse",
    eventSource,
    eventTypes: EV,
    event_types: EV,
    mainApi: "openai",
    groups: [],
    groupId: null,
    extensionPrompts: {},
    get chat() {
      return chat;
    },
    get chatId() {
      return chatId || "";
    },
    getCurrentChatId: () => chatId || void 0,
    get chatMetadata() {
      return meta;
    },
    saveMetadata: saveMeta,
    saveMetadataDebounced: saveMetaSoon,
    saveChat: () => saveMarks(),
    /** Puts a message that the companion wrote itself into the chat. */
    addOneMessage(m) {
      return fresh = m, ask({ t: "append", chat: chatId, message: { role: "assistant", content: m.mes, name: m.name, ...charId ? { characterId: charId } : {} } }, 15e3).catch((e) => {
        fresh = null, log(e), tell(opt.name, "Could not write into the chat. Give the extension its permissions in the Extensions panel.", 9e3);
      });
    },
    get name1() {
      return lastName(!0) || "You";
    },
    get name2() {
      return charName || lastName(!1);
    },
    get characterId() {
      return charId ? 0 : void 0;
    },
    get characters() {
      return charId ? [{ name: charName, avatar: charId, data: context.card?.data || context.card || {}, ...context.card || {} }] : [];
    },
    card: null,
    setExtensionPrompt(key, value, position = 1, depth = 0, scan = !1, role = 0) {
      let n = { value: String(value || ""), position, depth, scan: !!scan, role: role || 0 }, o = prompts.get(key);
      o && JSON.stringify(o) === JSON.stringify(n) || (prompts.set(key, n), pushNotes());
    },
    ogHost: "lumiverse",
    ogType: (text) => type(text),
    lumi: {
      root,
      ctx: L,
      ask,
      send,
      notes,
      beforePrompt: (f) => before.push(f),
      /** One place above each visible message where the companion may put its strip. */
      slots() {
        let out = [], list = [];
        try {
          list = L.dom.listMessageElements();
        } catch {
          return out;
        }
        let seen = /* @__PURE__ */ new Set();
        for (let { messageId, element } of list) {
          if (seen.has(messageId) || element.parentElement?.closest("[data-message-id]")) continue;
          seen.add(messageId);
          let i = index.get(messageId);
          i != null && out.push({
            i,
            get node() {
              return slots.get(messageId)?.el.querySelector(".lumi-slot")?.firstElementChild || null;
            },
            element,
            put(n) {
              let s = slots.get(messageId);
              if (!n) {
                s && (L.dom.uninject(s.el), slots.delete(messageId));
                return;
              }
              (!s || !s.el.isConnected) && (s && L.dom.uninject(s.el), s = { el: L.dom.inject(element, '<div class="lumi-slot"></div>', opt.below ? "beforeend" : "afterbegin") }, s.el.style.cssText = "position:relative;z-index:2;max-width:100%;pointer-events:auto", slots.set(messageId, s)), s.el.querySelector(".lumi-slot").replaceChildren(n);
            }
          });
        }
        return out;
      },
      /** The player's picture, as Lumiverse shows it beside their messages. */
      userPic() {
        try {
          for (let { messageId, element } of L.dom.listMessageElements()) {
            if (!chat[index.get(messageId)]?.is_user) continue;
            let p = element.querySelector('img[class*="vatar"]');
            if (p?.src) {
              pic = { src: p.src };
              break;
            }
          }
        } catch {
        }
        return pic;
      },
      /** Lumiverse draws a card's own windows in closed-off boxes inside the message; look in there as well. */
      findAll(q) {
        let out = [];
        try {
          for (let { element } of L.dom.listMessageElements()) {
            out.push(...element.querySelectorAll(q));
            for (let e of element.querySelectorAll("*")) e.shadowRoot && out.push(...e.shadowRoot.querySelectorAll(q));
          }
        } catch {
        }
        return out;
      },
      onDocument: listen(document),
      menu: (label, fn) => menu(label, fn),
      more,
      scrollTo(i) {
        let e = chat[i] && L.dom.findMessageElement(chat[i].id);
        return e ? (e.scrollIntoView({ block: "center" }), !0) : !1;
      }
    }
  };
  function type(text) {
    let c = L.composer;
    try {
      let s = c?.getState();
      if (s?.mounted) {
        c.setText(s.text ? `${s.text.replace(/\s+$/, "")} ${text}` : text), c.focus();
        return;
      }
    } catch (e) {
      log(e);
    }
    navigator.clipboard?.writeText(text).then(() => tell("Copied", "Paste it into the message box.")).catch(() => {
    });
  }
  function tell(title, text, ms = 5e3) {
    let d = document.createElement("div");
    d.setAttribute("role", "status"), d.style.cssText = "position:fixed;right:16px;top:16px;z-index:10050;max-width:min(340px,90vw);padding:11px 15px;border-radius:12px;background:#1d1a24;color:#f3eefc;border:1px solid #ffffff33;box-shadow:0 8px 30px #000a;font:14px/1.4 system-ui,sans-serif";
    let b = document.createElement("b");
    b.textContent = title || opt.name, b.style.display = "block", d.append(b, String(text || "").replace(/<[^>]+>/g, "")), root.append(d);
    let t = setTimeout(() => d.remove(), ms);
    d.onclick = () => {
      clearTimeout(t), d.remove();
    }, undo.push(() => d.remove());
  }
  let plain = (s) => {
    let t = document.createElement("textarea");
    return t.innerHTML = String(s ?? "").replace(/<[^>]+>/g, ""), t.value;
  }, toastr = Object.fromEntries(["success", "info", "warning", "error"].map((k) => [k, (text, title) => tell(title && plain(title), plain(text), k === "error" ? 9e3 : 5e3)]));
  toastr.clear = toastr.remove = () => {
  };
  let tab = null, items = [];
  function menu(label, fn) {
    try {
      let a = L.ui.registerInputBarAction({ id: `m${items.length}`, label, iconSvg: opt.icon });
      a.onClick(() => {
        try {
          fn();
        } catch (e) {
          log(e);
        }
      }), undo.push(() => a.destroy());
    } catch (e) {
      log(e);
    }
    if (items.push([label, fn]), !tab)
      try {
        tab = L.ui.registerDrawerTab({ id: "main", title: opt.name, shortName: opt.short, headerTitle: opt.name, description: opt.about, keywords: opt.words || [], iconSvg: opt.icon }), undo.push(() => tab.destroy());
      } catch (e) {
        log(e);
        return;
      }
    let box = document.createElement("div");
    box.style.cssText = "display:flex;flex-direction:column;gap:10px;padding:14px;color:var(--lumiverse-text,#eee);font-size:14px;line-height:1.45";
    let p = document.createElement("p");
    p.style.margin = "0", p.textContent = `${opt.about}. The panel floats over the chat: drag it by its top, pull an edge or a corner to resize it, double-click the top to put it back.`, box.append(p);
    for (let [name, f] of items) {
      let b = document.createElement("button");
      b.type = "button", b.textContent = name, b.style.cssText = "font:inherit;padding:10px 14px;border-radius:10px;border:1px solid var(--lumiverse-border,#ffffff33);background:var(--lumiverse-fill-subtle,#ffffff14);color:inherit;cursor:pointer;text-align:left", b.onclick = () => f(), box.append(b);
    }
    tab.root.replaceChildren(box, more);
  }
  let lastSig = "", timer = 0, sig = () => {
    let m = chat[chat.length - 1];
    return `${chatId}|${chat.length}|${m?.id}|${m?.swipe_id}|${m?.mes.length}`;
  };
  function changed(ev) {
    clearTimeout(timer), timer = setTimeout(async () => {
      if (dead || !chatId || loading) return;
      let n = chat.length;
      fromStore();
      let s = sig(), grew = chat.length - n;
      if (s === lastSig && !ev) return;
      lastSig = s;
      let i = chat.length - 1;
      await announce(ev === EV.CHARACTER_MESSAGE_RENDERED), grew < 0 ? await eventSource.emit(EV.MESSAGE_DELETED, chat.length) : ev ? await eventSource.emit(ev, i) : await eventSource.emit(chat[i]?.is_user ? EV.USER_MESSAGE_RENDERED : EV.CHARACTER_MESSAGE_RENDERED, i);
    }, 90);
  }
  async function open(id, force) {
    if (id = id || null, !(id === chatId && !force)) {
      if (metaOf && saving && (clearTimeout(saving), saving = 0, saveMeta()), dropSlots(), chatId = id, metaOf = null, meta = {}, rows = [], chat = [], index = /* @__PURE__ */ new Map(), charId = null, charName = "", context.card = null, prompts.clear(), fresh = null, id) {
        let c = (() => {
          try {
            return L.getActiveChat();
          } catch {
            return {};
          }
        })();
        charId = c?.chatId === id ? c.characterId : null;
        let card = async () => {
          try {
            if (!charId) {
              let r = await fetch(`/api/v1/chats/${encodeURIComponent(id)}`, { credentials: "include" }), was = r.ok ? await r.json() : null;
              if (id !== chatId) return;
              charId = was?.character_id || null;
            }
            let x = charId ? await L.characters.get(charId) : null;
            id === chatId && x && (context.card = x, charName = x.name || "");
          } catch (e) {
            log(e);
          }
        };
        if (await Promise.all([loadAll(id), loadMeta(id), card()]), id !== chatId || dead) return;
      }
      meta.lumi_rows && (chat = [], rebuild()), quiet(), lastSig = sig(), await eventSource.emit(EV.CHAT_CHANGED, id || void 0);
    }
  }
  let here = () => {
    try {
      return L.getActiveChat()?.chatId || null;
    } catch {
      return null;
    }
  }, on = (e, f) => undo.push(L.events.on(e, (p) => {
    dead || f(p || {});
  })), mine = (p) => p.chatId === chatId, took = (ev) => (p) => {
    mine(p) && (p.message?.id && (merge([p.message]), rebuild()), changed(ev));
  };
  on("CHAT_SWITCHED", () => setTimeout(() => {
    dead || open(here());
  }, 60)), on("MESSAGE_SENT", took()), on("MESSAGE_EDITED", took(EV.MESSAGE_EDITED)), on("MESSAGE_SWIPED", took(EV.MESSAGE_SWIPED)), on("SWIPE_EDITED", took(EV.MESSAGE_SWIPED)), on("MESSAGE_DELETED", (p) => {
    if (!mine(p)) return;
    let n = rows.length;
    rows = rows.filter((r) => r.id !== p.messageId), n !== rows.length && (rebuild(), lastSig = ""), setTimeout(() => {
      !dead && mine(p) && (fromStore(), eventSource.emit(EV.MESSAGE_DELETED, chat.length));
    }, 90);
  }), on("GENERATION_STARTED", (p) => {
    mine(p) && eventSource.emit(EV.GENERATION_STARTED, "normal", {}, !1);
  });
  for (let e of ["GENERATION_ENDED", "GENERATION_STOPPED"]) on(e, (p) => {
    mine(p) && (changed(EV.CHARACTER_MESSAGE_RENDERED), setTimeout(() => {
      dead || eventSource.emit(EV[e], chat.length);
    }, 200));
  });
  for (let e of ["CHARACTER_MESSAGE_RENDERED", "USER_MESSAGE_RENDERED"]) on(e, (p) => {
    mine(p) && changed();
  });
  try {
    undo.push(L.state.subscribe("chat.active", (v) => {
      open(v?.chatId);
    })), undo.push(L.state.subscribe("chat.messageCount", () => changed()));
  } catch {
  }
  let near = "";
  return every(() => {
    if (!chatId || document.hidden || loading) return;
    let ids = "";
    try {
      ids = L.dom.listMessageElements().map((m) => m.messageId).join();
    } catch {
      return;
    }
    if (ids !== near)
      near = ids, eventSource.emit(EV.MORE_MESSAGES_LOADED);
    else if (!recent().length == !chat.length) {
      let m = recent().pop();
      if (m && !dead) {
        let h = chat[chat.length - 1];
        h && (h.id !== m.id || h.mes !== shown(m)) && changed();
      }
    }
  }, 1200), (() => {
    try {
      return L.assets ? null : !1;
    } catch {
      return !1;
    }
  })() === !1 && tell(opt.name, "This Lumiverse is too old to show pictures from an extension. Please update Lumiverse.", 12e3), {
    st: { getContext: () => dead ? void 0 : context },
    context,
    EV,
    L,
    root,
    toastr,
    menu,
    tell,
    log,
    undo,
    every,
    /** Address of a file of this extension; also used as a prefix, so a folder with its slash is fine. */
    url: (path) => {
      if (!L.assets) return path;
      let dir = /\/$/.test(path) || !path, u = L.assets.url(dir ? `${path}_` : path);
      return dir ? u.slice(0, -1) : u;
    },
    onWindow: listen(window),
    onDocument: listen(document),
    offWindow: unlisten(window),
    offDocument: unlisten(document),
    start: () => open(here(), !0),
    stop() {
      if (!dead) {
        clearTimeout(saving), saving && metaOf && saveMeta(), dropSlots(), dead = !0, clearTimeout(timer), clearTimeout(sending);
        for (let f of undo.reverse())
          try {
            f?.();
          } catch {
          }
        undo.length = 0;
        for (let h of hooks) h.target.removeEventListener(h.type, h.fn, h.o);
        hooks.clear(), heard.clear();
      }
    }
  };
}

// shared/entry.js
function setup(L) {
  let B = createBridge(L, __OPT), here = new URL(B.url(""), location.href).href;
  return B.undo.push(L.dom.addStyle(`${__OPT.parts}{font-family:${getComputedStyle(document.body).fontFamily}}
${css_default.replace("__HERE__", here)}`)), B.undo.push(() => {
    for (let e of document.querySelectorAll(__OPT.parts)) e.remove();
  }), app_default(B, here), B.start(), () => B.stop();
}
export {
  setup
};
