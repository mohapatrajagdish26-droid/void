const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VOID — AI Dashboard</title>
  <style>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800&family=Rajdhani:wght@400;500;600;700&display=swap');
:root{--bg:#020915;--bg-2:#071425;--panel:rgba(8,19,38,.82);--panel-strong:rgba(10,24,46,.94);--line:rgba(96,161,255,.46);--line-soft:rgba(124,221,255,.25);--text:#edf7ff;--muted:#7ca2cf;--cyan:#6ae2ff;--blue:#5ea7ff;--violet:#8b76ff;--pink:#ff70b7;--glow:rgba(55,169,255,.42)}
*{box-sizing:border-box}html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text);font-family:"Rajdhani","Segoe UI",sans-serif;overflow-x:hidden}body{background:radial-gradient(circle at 50% 42%,rgba(12,46,93,.9) 0%,rgba(7,19,39,.9) 24%,rgba(2,10,18,.96) 58%,#01070d 100%);background-attachment:fixed}body:before{content:"";position:fixed;inset:0;background:linear-gradient(120deg,transparent 0%,rgba(84,173,255,.05) 42%,rgba(136,90,255,.04) 100%);pointer-events:none}body:after{content:"";position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(to bottom,rgba(180,220,255,.05),rgba(180,220,255,.05) 1px,transparent 2px,transparent 4px);mix-blend-mode:screen;opacity:.35}.bg-grid{position:fixed;inset:0;pointer-events:none;opacity:.22;background-image:linear-gradient(rgba(70,156,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(70,156,255,.08) 1px,transparent 1px);background-size:34px 34px;mask-image:linear-gradient(to bottom,black,transparent 96%)}.app{display:flex;min-height:100vh;position:relative}.sidebar{width:154px;border-right:1px solid rgba(45,110,255,.28);padding:18px 10px 16px;display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(3,12,31,.96),rgba(1,5,15,.84));z-index:2;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}.brand{display:flex;gap:12px;align-items:center;margin:0 7px 28px}.brand-orb{width:46px;height:46px;border:2px solid rgba(106,163,255,.95);border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(44,216,255,.94),rgba(20,81,190,.7) 30%,rgba(7,11,20,.2) 72%);box-shadow:0 0 18px rgba(34,150,255,.8),inset 0 0 15px rgba(121,88,255,.9);position:relative}.brand-orb:after{content:"";position:absolute;inset:8px;border:3px solid rgba(20,215,255,.9);border-right-color:transparent;border-radius:50%}.brand-name{font-size:25px;letter-spacing:7px;color:#dfefff;text-shadow:0 0 18px rgba(82,151,255,.9);font-family:"Orbitron","Space Grotesk",sans-serif}.brand-sub{font-size:9px;color:#7087ae;white-space:nowrap;margin-top:4px;letter-spacing:1px}.nav-item{width:100%;height:50px;border:0;background:transparent;color:#79a5d9;text-align:left;padding:0 11px;font-size:16px;border-radius:10px;cursor:pointer;margin:2px 0;transition:all .2s ease}.nav-item span{margin-left:12px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase}.nav-item:hover,.nav-item.active{background:linear-gradient(90deg,rgba(27,93,255,.38),rgba(12,17,28,.12));color:#fff;box-shadow:inset 3px 0 0 rgba(82,220,255,.9),0 0 18px rgba(30,98,255,.12)}.voice-ready{margin-top:auto;border:1px solid rgba(23,98,255,.5);background:linear-gradient(180deg,rgba(5,17,33,.95),rgba(3,9,18,.9));color:#75baff;padding:12px 8px;border-radius:10px;cursor:pointer;letter-spacing:1.2px;text-transform:uppercase;font-size:9px;box-shadow:inset 0 0 12px rgba(99,164,255,.15)}.voice-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#20e2a2;box-shadow:0 0 8px #20e2a2;margin-right:7px}.main{flex:1;padding:24px 22px 12px;max-width:1600px;margin:auto}.topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.panel{border:1px solid rgba(51,116,255,.45);background:linear-gradient(145deg,rgba(5,19,45,.9),rgba(2,9,23,.83));box-shadow:inset 0 0 28px rgba(0,64,170,.09),0 0 18px rgba(0,58,150,.08);position:relative;overflow:hidden}.clock-card{width:490px;min-height:92px;border-radius:12px;display:flex;align-items:center;gap:16px;padding:16px 20px}.clock-icon{font-size:36px;color:#6eb7ff}.big-time{font-size:29px}.muted{color:#7890b4;font-size:13px;margin-top:5px}.weather{margin-left:auto;display:flex;gap:12px;align-items:center;border-left:1px solid #17325e;padding-left:20px}.weather-icon{font-size:40px;color:#73baff}.weather b,.weather strong,.weather small{display:block}.weather b{font-size:12px;color:#7893bb}.weather strong{font-size:20px}.weather small{font-size:11px;color:#8299bb}.tagline{text-align:right;color:#6f84a7;font-size:12px;line-height:1.35}.tagline b{color:#b9c9e7}.dashboard-grid{display:grid;grid-template-columns:29% 42% 29%;gap:12px}.left-column,.right-column{display:flex;flex-direction:column;gap:12px}.monitor{padding:18px;border-radius:12px}.panel-title{font-size:14px;letter-spacing:.5px;color:#78baff}.gauges{display:flex;justify-content:space-between;margin:22px 5px}.gauge{--p:50%;width:78px;height:78px;border-radius:50%;background:conic-gradient(#2a9fff var(--p),#152b51 0);display:grid;place-items:center;position:relative}.gauge:after{content:"";position:absolute;inset:7px;background:#061124;border-radius:50%}.gauge span,.gauge b{z-index:1;position:absolute}.gauge span{top:17px;font-size:9px;color:#6d87ad}.gauge b{bottom:17px;font-size:14px}.temps{display:grid;grid-template-columns:1fr 1fr 1.25fr;align-items:center;gap:10px}.temp{text-align:center;font-size:9px;color:#718ab1}.temp-ring{width:68px;height:68px;margin:auto;border-radius:50%;border:7px solid #16bfff;box-shadow:0 0 10px #0879ff}.temp-ring.purple{border-color:#aa61ff;box-shadow:0 0 10px #8b35ff}.temp-ring b{line-height:54px;color:#fff;font-size:13px}.equalizer{height:75px;display:flex;gap:4px;align-items:end;padding:3px}.equalizer span{width:6px;min-height:8px;background:linear-gradient(#a65cff,#187dff);box-shadow:0 0 7px #3c67ff;border-radius:2px 2px 0 0;transition:height .08s}.quick{padding:16px;border-radius:12px}.quick-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:13px}.action{border:1px solid #183e79;background:#071b3a;color:#b6cff3;padding:12px 9px;border-radius:8px;text-align:left;cursor:pointer;transition:.2s}.action:hover{border-color:#3f9dff;box-shadow:0 0 12px #123e7c;transform:translateY(-1px)}.action span{margin-left:8px}.quote-card{height:150px;border-radius:12px;display:flex}.city-art{width:48%;background:radial-gradient(circle at 50% 20%,#6a48d9,transparent 28%),linear-gradient(180deg,#101d58,#08152d 70%);position:relative}.city-art:after{content:"";position:absolute;bottom:0;left:15%;width:12px;height:70%;background:#182f61;box-shadow:20px -20px #203a74,42px -50px #192d67,67px -12px #29427c,91px -72px #172d68,120px -32px #243a70,150px -85px #1a346e;filter:drop-shadow(0 0 7px #643cff)}.quote-card p{margin:28px 20px;font-size:15px;line-height:1.45;color:#b6c7e5}.quote-card span{display:block;width:35px;height:2px;background:#9c64ff;margin-left:20px}.center-column{display:flex;flex-direction:column;align-items:center;min-width:0}.void-core{height:570px;width:100%;display:grid;place-items:center;position:relative}.core{width:min(380px,80%);aspect-ratio:1;border-radius:50%;position:relative;display:grid;place-items:center;background:radial-gradient(circle at 40% 35%,rgba(48,157,255,.7),rgba(35,40,185,.32) 38%,rgba(2,12,33,.92) 70%);box-shadow:0 0 30px #006cff,0 0 80px rgba(38,77,255,.6),inset 0 0 35px #00a9ff;transition:transform .08s ease,box-shadow .08s ease}.core.speaking{animation:pulseVibrate .45s ease-in-out infinite alternate}.core:before{content:"";position:absolute;inset:8px;border-radius:50%;border:1px solid #6eabff;box-shadow:inset 0 0 20px #19bfff}.core-inner{text-align:center;z-index:2}.void-title{font-size:35px;letter-spacing:10px;color:#eaf5ff;text-shadow:0 0 15px #2d8fff}.void-sub{font-size:14px;color:#a4b4d4;margin-top:7px}.wave{width:130px;height:38px;margin:18px auto 0;display:flex;align-items:center;justify-content:center;gap:3px}.wave span{width:3px;height:5px;background:#39c8ff;border-radius:5px;box-shadow:0 0 8px #20aaff;transition:height .08s}.orbit{position:absolute;border:1px solid rgba(34,142,255,.4);border-radius:50%;width:62%;height:28%;transform:rotate(-12deg);animation:spin 10s linear infinite}.o2{width:72%;height:36%;transform:rotate(55deg);animation-duration:15s}.o3{width:56%;height:52%;transform:rotate(82deg);animation-duration:21s}.core-pedestal{position:absolute;bottom:23px;width:220px;height:35px;border-radius:50%;border:2px solid #1768ff;box-shadow:0 0 30px #076aff,inset 0 0 15px #194eff}.searchbar{width:78%;height:72px;border-radius:40px;padding:8px;display:flex;align-items:center;gap:10px}.mic,.send{width:52px;height:52px;border-radius:50%;border:1px solid #2776df;background:#071d41;color:#8ed6ff;font-size:22px;cursor:pointer}.mic:hover,.send:hover{box-shadow:0 0 15px #167eff}.searchbar input{flex:1;background:transparent;border:0;outline:0;color:white;font-size:15px}.response{min-height:24px;color:#77c9ff;font-size:12px;margin-top:8px;text-align:center}.schedule,.files,.voidx{border-radius:12px;padding:17px}.viewall{float:right;background:none;border:0;color:#6f89b0;cursor:pointer}.timeline{margin-top:15px}.timeline div{height:34px;border-bottom:1px solid rgba(30,63,111,.35);display:flex;align-items:center;font-size:13px}.timeline b{width:92px;color:#8ea4c7;font-weight:500}.timeline span:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#a763ff;box-shadow:0 0 7px #944cff;margin-right:10px}.file-list{margin-top:11px}.file-list button{width:100%;border:0;border-bottom:1px solid rgba(30,63,111,.35);background:transparent;color:#b7cbed;display:flex;align-items:center;text-align:left;padding:9px 0;cursor:pointer}.file-icon{width:38px;height:38px;display:grid;place-items:center;background:#0a2854;border-radius:7px;color:#66baff;margin-right:10px}.file-list b,.file-list small{display:block}.file-list b{font-size:12px}.file-list small{font-size:10px;color:#657fa7;margin-top:3px}.file-list i{margin-left:auto;font-style:normal;color:#7391ba}

/* ===== 2126 COMMAND CONSOLE ===== */
html,body{font-family:"Rajdhani","Segoe UI",sans-serif}
.panel-title{font-size:13px;letter-spacing:2px;text-transform:uppercase}
.searchbar{width:86%;min-height:86px;height:auto;border-radius:18px;padding:10px 14px;display:grid;grid-template-columns:52px 1fr 52px;grid-template-rows:1fr auto;align-items:center;gap:0 10px;position:relative;overflow:hidden;border:1px solid rgba(77,188,255,.72);background:linear-gradient(130deg,rgba(6,19,41,.98),rgba(5,15,31,.9));box-shadow:0 0 0 1px rgba(55,141,255,.15),0 0 30px rgba(0,104,255,.2),inset 0 0 28px rgba(42,138,255,.12)}
.searchbar:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,211,255,.08),transparent 35%,rgba(102,75,255,.08));pointer-events:none}
.searchbar:after{content:"";position:absolute;top:0;left:18px;right:18px;height:1px;background:linear-gradient(90deg,transparent,#43d8ff,transparent);box-shadow:0 0 10px #43d8ff}
.command-prefix,.command-meta{position:relative;z-index:1;grid-column:2;font-size:9px;letter-spacing:2px}.command-prefix{color:#4ccaff;align-self:end;margin-bottom:2px}.command-meta{color:#617da7;align-self:start;margin-top:3px}
.mic,.send{position:relative;z-index:1;width:52px;height:52px;border-radius:12px;border:1px solid #2999e8;background:linear-gradient(145deg,#0a2954,#041533);color:#8ed6ff;font-size:22px;cursor:pointer;box-shadow:inset 0 0 14px rgba(28,182,255,.18),0 0 14px rgba(0,133,255,.18);transition:all .2s ease}.mic{grid-column:1;grid-row:1 / span 2}.send{grid-column:3;grid-row:1 / span 2}.mic:hover,.send:hover{box-shadow:0 0 20px rgba(22,126,255,.8),inset 0 0 18px rgba(49,213,255,.32);transform:translateY(-1px);border-color:#7ddcff}
.searchbar input{position:relative;z-index:1;grid-column:2;grid-row:1;background:transparent;border:0;outline:0;color:#eff9ff;font-family:inherit;font-size:16px;letter-spacing:.5px;min-width:0}.searchbar input::placeholder{color:#718eb8}
footer{display:flex;align-items:center;justify-content:center;gap:12px;color:#5c86b7;font-size:9px;letter-spacing:2px;margin:16px 0 6px;text-transform:uppercase}footer i{display:block;width:3px;height:3px;background:#40d8ff;border-radius:50%;box-shadow:0 0 8px #40d8ff}footer .footer-signal{width:26px;height:1px;background:linear-gradient(90deg,transparent,#39d7ff);box-shadow:0 0 8px #39d7ff}footer .footer-signal:last-child{transform:rotate(180deg)}

/* ===== VOIDX SEGMENT (enhanced) ===== */
.voidx{border:1px solid rgba(217,72,112,.55)!important;background:linear-gradient(160deg,rgba(40,8,22,.95),rgba(8,10,40,.9))!important;box-shadow:inset 0 0 40px rgba(180,20,60,.12),0 0 25px rgba(255,40,90,.15)!important}
.voidx h2{margin:0;color:#ff6b9d;font-size:28px;letter-spacing:4px;text-shadow:0 0 18px rgba(255,60,120,.6)}
.voidx-sub{font-size:11px;color:#ffb0c8;margin-top:4px;letter-spacing:.8px;font-weight:600}
.voidx p{font-size:11px;color:#a88a9a;line-height:1.5;margin:10px 0 14px}
.voidx-targets{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
.voidx-targets span{font-size:10px;padding:4px 9px;border-radius:20px;background:rgba(255,60,100,.12);border:1px solid rgba(255,80,120,.35);color:#ff9db8}
.danger{width:100%;padding:14px;border:2px solid #ff2a5a;border-radius:10px;background:linear-gradient(90deg,#3a0a1c,#1a0a30 60%,#12145a);color:white;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 0 22px rgba(255,42,94,.4);letter-spacing:1px;transition:.2s}
.danger:hover{box-shadow:0 0 32px rgba(255,42,94,.7);transform:translateY(-1px)}
.danger:disabled{opacity:.55;cursor:not-allowed;transform:none}
.voidx-status{font-size:11px;color:#ff8eac;text-align:left;margin-top:10px;min-height:48px;line-height:1.45}
.voidx-progress{height:4px;background:rgba(255,60,100,.15);border-radius:4px;margin-top:8px;overflow:hidden;display:none}
.voidx-progress .bar{height:100%;width:0%;background:linear-gradient(90deg,#ff2a5a,#ff6b9d);border-radius:4px;transition:width .35s ease}

footer{text-align:center;color:#4c70a6;font-size:10px;letter-spacing:3px;margin:12px}.toast{position:fixed;right:25px;bottom:25px;padding:12px 18px;background:#061a38;border:1px solid #287fff;border-radius:8px;color:#bfe2ff;opacity:0;transform:translateY(10px);transition:.25s;z-index:20}.toast.show{opacity:1;transform:none}.settings-modal{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(2,7,18,.52);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;visibility:hidden;transition:.25s ease;z-index:30}.settings-modal.show{opacity:1;visibility:visible}.settings-modal-card{width:min(480px,82vw);border:1px solid rgba(120,169,255,.5);background:linear-gradient(180deg,rgba(8,16,33,.96),rgba(4,11,25,.93));border-radius:24px;padding:20px 20px 18px;box-shadow:0 30px 60px rgba(1,7,18,.66),inset 0 0 0 1px rgba(174,197,255,.12);position:relative}.settings-modal-card::before{content:"";position:absolute;inset:0;background:linear-gradient(130deg,rgba(123,178,255,.14),transparent 32%,rgba(57,208,255,.08));pointer-events:none}.settings-modal-header,.settings-modal-body,.settings-modal-footer{position:relative;z-index:1}.settings-modal-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.settings-modal-header h3{margin:0;color:#dfeeff;font-size:18px;letter-spacing:2px;text-transform:uppercase}.settings-close{border:1px solid rgba(128,166,255,.5);background:rgba(10,22,42,.8);color:#dfeeff;border-radius:999px;padding:7px 12px;cursor:pointer}.settings-modal-body{display:flex;flex-direction:column;gap:16px}.setting-row{display:flex;justify-content:space-between;align-items:center;color:#dfeeff;font-size:12px;gap:12px}.setting-row label{color:#dfeeff;font-weight:600;letter-spacing:.7px}.setting-row .metric{font-size:11px;color:#7be1ff;font-weight:700}.settings-modal input[type="range"]{width:100%;accent-color:#48b7ff}.settings-toggle{border:1px solid rgba(82,130,255,.5);background:rgba(16,36,72,.8);color:#d7ebff;border-radius:999px;padding:8px 12px;font-size:11px;letter-spacing:1px;cursor:pointer;transition:.2s}.settings-toggle.active{background:linear-gradient(90deg,#0a5cff,#2ad4ff);color:#041421;box-shadow:0 0 18px rgba(70,182,255,.45)}.settings-hint{font-size:10px;color:#8aa2c7;line-height:1.5}.settings-modal-footer{display:flex;justify-content:flex-end;margin-top:8px}.settings-modal-footer button{border:0;background:linear-gradient(90deg,#7fd2ff,#5ca9ff);color:#041421;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer;box-shadow:0 0 22px rgba(82,178,255,.35)}

/* Stronger speaking vibration + vertical bounce */
@keyframes spin{to{transform:rotate(348deg)}}
@keyframes pulseVibrate{
  0%{transform:scale(1) translateY(0) scaleY(1);box-shadow:0 0 30px rgba(0,108,255,.85),0 0 80px rgba(38,77,255,.65),0 0 130px rgba(0,188,255,.35),inset 0 0 35px rgba(0,225,255,.8)}
  25%{transform:scale(1.04,1.12) translateY(-5px);box-shadow:0 0 45px rgba(0,214,255,.92),0 0 110px rgba(0,180,255,.8),0 0 160px rgba(61,118,255,.35),inset 0 0 52px rgba(0,225,255,.9)}
  50%{transform:scale(0.98,1.18) translateY(0);box-shadow:0 0 55px rgba(58,159,255,.95),0 0 130px rgba(80,120,255,.74),0 0 170px rgba(0,198,255,.38),inset 0 0 45px rgba(64,176,255,.88)}
  75%{transform:scale(1.08,1.02) translateY(-7px);box-shadow:0 0 62px rgba(0,234,255,.98),0 0 150px rgba(0,200,255,.88),0 0 180px rgba(77,118,255,.42),inset 0 0 58px rgba(0,240,255,.95)}
  100%{transform:scale(1.12,0.96) translateY(-10px);box-shadow:0 0 70px rgba(0,234,255,.98),0 0 150px rgba(0,200,255,.88),0 0 200px rgba(77,118,255,.42),inset 0 0 60px rgba(0,240,255,.95)}
}
@keyframes pulseSnap{
  0%{transform:scale(1)}
  18%{transform:scale(1.12)}
  34%{transform:scale(0.98)}
  52%{transform:scale(1.1)}
  100%{transform:scale(1.08)}
}
@keyframes orbSquash{
  0%,100%{transform:scale(1,1) translateY(0);border-radius:49% 51% 46% 54% / 52% 48% 52% 48%}
  25%{transform:scale(1.05,1.12) translateY(-6px);border-radius:46% 54% 50% 50% / 42% 58% 42% 58%}
  50%{transform:scale(0.96,1.18) translateY(2px);border-radius:52% 48% 54% 46% / 58% 42% 58% 42%}
  75%{transform:scale(1.08,1.02) translateY(-8px);border-radius:47% 53% 42% 58% / 48% 52% 48% 52%}
}
.core{transform:scale(1);transition:transform .12s ease,box-shadow .12s ease;position:relative;overflow:visible;border-radius:48% 52% 46% 54% / 50% 50% 50% 50%}
.core.speaking{animation:pulseVibrate .8s ease-in-out infinite alternate}
.void-core::before{content:"";position:absolute;inset:0 0 0 0;border-radius:50%;border:1px solid rgba(74,180,255,.18);box-shadow:0 0 30px rgba(0,125,255,.12), inset 0 0 30px rgba(0,125,255,.08);pointer-events:none;transform:scale(1.26)}.void-core::after{content:"";position:absolute;inset:8% 10% 10%;border-radius:50%;border:1px solid rgba(110,238,255,.14);box-shadow:0 0 22px rgba(0,180,255,.1);pointer-events:none;transform:scale(1.12)}

@media(max-width:1100px){.sidebar{width:76px}.brand>div{display:none}.nav-item span{display:none}.dashboard-grid{grid-template-columns:1fr 1.3fr}.right-column{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.right-column .settings-panel{grid-column:1/-1;min-height:190px}.right-column .schedule,.right-column .files,.right-column .voidx{min-height:170px}.tagline{display:none}}
@media(max-width:760px){.sidebar{display:none}.main{padding:12px}.dashboard-grid{grid-template-columns:1fr}.right-column{display:flex}.clock-card{width:100%}.weather{display:none}.void-core{height:460px}.core{width:290px}.searchbar{width:95%}.settings-panel{padding:14px 12px;min-height:180px}.settings-panel .toggle{padding:6px 10px}}
/* ===== FUTURE HUD OVERRIDES ===== */
/* ===== JARVIS TERMINAL COMMAND BAR ===== */
.searchbar{width:min(100%,980px);height:auto;min-height:88px;margin:0 auto;border:1px solid rgba(0,205,255,.72);border-radius:8px;padding:0 24px;display:grid;grid-template-columns:150px minmax(0,1fr) 150px;grid-template-rows:minmax(88px,auto);align-items:center;position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(2,12,22,.98),rgba(1,8,16,.98));box-shadow:0 0 0 1px rgba(0,111,255,.2),0 0 26px rgba(0,169,255,.18),inset 0 0 32px rgba(0,77,115,.25);transition:min-height .2s ease,box-shadow .2s ease}
.searchbar:before{content:"";position:absolute;inset:1px;background:repeating-linear-gradient(0deg,rgba(98,216,255,.035) 0,rgba(98,216,255,.035) 1px,transparent 1px,transparent 4px),linear-gradient(90deg,rgba(0,211,255,.08),transparent 35%,rgba(52,108,255,.06));pointer-events:none}
.searchbar:after{content:"";position:absolute;left:0;top:50%;width:0;height:3px;background:#f3194b;box-shadow:0 0 10px #ff164d;transition:width .18s ease;pointer-events:none;z-index:4}
.searchbar.voice-active:after{width:36%}
.command-prefix{position:relative;z-index:6;grid-column:1;align-self:center;margin:0;color:#15d9f2;font-family:"Orbitron","Rajdhani",sans-serif;font-size:17px;font-weight:600;letter-spacing:2px;text-shadow:0 0 9px rgba(0,216,255,.8);white-space:nowrap}
.searchbar input,.searchbar textarea{position:relative;z-index:6;grid-column:2;display:block;visibility:visible;opacity:1;min-width:0;width:100%;height:48px;min-height:48px;padding:13px 18px;background:transparent;border:0;outline:0;resize:none;overflow:hidden;color:#b8fff5;text-align:center;font-family:"Orbitron","Rajdhani",sans-serif;font-size:17px;line-height:1.35;letter-spacing:1px;text-shadow:0 0 9px rgba(0,230,195,.9)}
.searchbar input::placeholder,.searchbar textarea::placeholder{color:#00b99d;opacity:.78}
.terminal-cursor{position:relative;z-index:6;grid-column:3;justify-self:end;width:9px;height:28px;margin:0 12px 0 0;background:#00f0bf;box-shadow:0 0 12px #00f0bf;animation:terminalBlink 1s steps(1,end) infinite}
.voice-rail{position:absolute;z-index:3;left:0;top:50%;width:0;height:4px;background:#f3194b;box-shadow:0 0 9px #ff164d;transform:translateY(-50%);transition:width .18s ease;pointer-events:none}
.searchbar.voice-active .voice-rail{width:36%}
.searchbar.writing{box-shadow:0 0 0 1px rgba(0,242,208,.35),0 0 34px rgba(0,225,205,.28),inset 0 0 35px rgba(0,125,115,.32)}
.searchbar.writing:before{animation:writingScan 1.4s linear infinite}
.searchbar.writing .terminal-cursor{background:#fff;box-shadow:0 0 16px #00f0bf,0 0 26px #00f0bf}
.send{position:absolute;z-index:8;opacity:0;width:62px;height:100%;border:0;background:transparent;box-shadow:none;transform:none;right:0;cursor:pointer}
.send:hover{transform:none;box-shadow:none;border:0}
@keyframes terminalBlink{0%,48%{opacity:1}49%,100%{opacity:.22}}
@keyframes writingScan{0%{transform:translateX(-5%)}100%{transform:translateX(5%)}}
@media(max-width:760px){.searchbar{min-height:76px;padding:0 12px;grid-template-columns:94px minmax(0,1fr) 34px;grid-template-rows:minmax(76px,auto)}.command-prefix{font-size:10px;letter-spacing:1px}.searchbar input,.searchbar textarea{font-size:11px;padding:9px 5px;line-height:1.4}.terminal-cursor{width:6px;height:21px;margin:0 4px 0 0}.searchbar.voice-active:after,.searchbar.voice-active .voice-rail{width:32%}}
body{font-family:"Rajdhani","Orbitron","Segoe UI",sans-serif;letter-spacing:.15px}
.main{position:relative}.main:before{content:"SYSTEM / VOID-OS / 2126";position:absolute;top:8px;right:24px;color:rgba(78,185,255,.3);font-size:8px;letter-spacing:3px;pointer-events:none}.main:after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 32%,rgba(66,200,255,.08),transparent 45%);pointer-events:none}
.panel{border-radius:4px;border-color:rgba(57,150,255,.5);position:relative;overflow:hidden}.panel:before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(61,190,255,.07),transparent 28%,transparent 72%,rgba(128,62,255,.06));pointer-events:none}.panel:after{content:"";position:absolute;top:0;left:14px;width:34px;height:1px;background:#5ee5ff;box-shadow:0 0 10px #5ee5ff;pointer-events:none}.panel>*{position:relative;z-index:1}
.sidebar{border-right-color:rgba(55,177,255,.42);background:linear-gradient(180deg,rgba(2,14,34,.97),rgba(1,5,15,.9));box-shadow:12px 0 36px rgba(0,104,255,.08)}.brand-name{font-family:"Orbitron","Rajdhani",sans-serif;font-weight:600;letter-spacing:6px}.nav-item{font-family:inherit;font-size:11px;letter-spacing:1px;text-transform:uppercase;border-radius:3px}.nav-item span{font-size:10px;letter-spacing:1.5px}.nav-item:hover,.nav-item.active{background:linear-gradient(90deg,rgba(21,126,255,.42),rgba(21,126,255,.03));box-shadow:inset 3px 0 #45d8ff,0 0 22px rgba(30,150,255,.18)}.voice-ready{font-family:inherit;border-radius:3px;font-size:9px;letter-spacing:1px;text-transform:uppercase}
.big-time,.void-title,.voidx h2{font-family:"Orbitron","Rajdhani",sans-serif}.big-time{letter-spacing:2px}.tagline{font-family:inherit;letter-spacing:1px}.panel-title{font-family:inherit;font-weight:600;letter-spacing:2.5px}
.clock-card{border-radius:4px}.clock-icon{filter:drop-shadow(0 0 8px #43cfff) }
.void-core{height:570px;width:100%;display:grid;place-items:center;align-content:center;position:relative;overflow:visible;filter:drop-shadow(0 0 24px rgba(0,130,255,.14));}.void-core .core{width:min(520px,90%);height:min(520px,90vw);aspect-ratio:1;display:grid;place-items:center;position:relative;overflow:visible;box-shadow:0 0 42px rgba(0,108,255,.75),0 0 80px rgba(18,170,255,.42),inset 0 0 52px rgba(0,169,255,.9),inset 0 0 120px rgba(0,88,255,.18);border:1px solid rgba(67,217,255,.9);transform-origin:center;animation:orbSquash 3.8s ease-in-out infinite alternate;} .void-core .core:before{content:"";position:absolute;inset:-18% -24%;border-radius:50%;border:1px solid rgba(96,208,255,.18);box-shadow:0 0 30px rgba(0,160,255,.18),0 0 60px rgba(0,160,255,.1);pointer-events:none}.core-inner{width:100%;transform:translateY(-2px);position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.void-title{font-size:34px;font-weight:500;text-shadow:0 0 18px rgba(105,220,255,.9),0 0 28px rgba(66,155,255,.8);letter-spacing:14px;white-space:nowrap}.void-sub{font-family:inherit;font-size:10px;letter-spacing:1.5px;text-transform:uppercase}.core-pedestal{height:11px;box-shadow:0 0 26px rgba(0,108,255,.9),0 0 50px rgba(0,188,255,.38);border-color:#42cfff;transform:translateY(18px);width:340px;max-width:80%}
.gauge{box-shadow:0 0 14px rgba(46,178,255,.13)}.gauge b,.temp b{font-family:"Orbitron","Space Grotesk",sans-serif}.action,.viewall,.file-list button,.danger{font-family:inherit;letter-spacing:.4px}.action{border-radius:3px}.file-icon{border-radius:3px}
.voidx{border-radius:4px!important}.voidx h2{letter-spacing:6px}.voidx-targets span{border-radius:2px;letter-spacing:.5px}
footer{font-family:inherit;font-size:8px;letter-spacing:2.5px}
@media(max-width:760px){.main:before{display:none}.searchbar{grid-template-columns:94px 1fr 34px;min-height:82px;padding:8px}.command-prefix,.command-meta{font-size:7px;letter-spacing:1px}.searchbar input{font-size:13px}.void-title{font-size:26px;letter-spacing:9px}}
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="app">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-orb"><span></span></div>
        <div>
          <div class="brand-name">V·O·I·D</div>
          <div class="brand-sub">Think &nbsp;|&nbsp; Create &nbsp;|&nbsp; Achieve</div>
        </div>
      </div>

      <nav>
        <button class="nav-item active" data-panel="home">⌂ <span>Home</span></button>
        <button class="nav-item" data-panel="chat">◌ <span>Chat</span></button>
        <button class="nav-item" data-panel="files">▣ <span>Files</span></button>
        <button class="nav-item" data-panel="search">⌕ <span>Search</span></button>
        <button class="nav-item" data-panel="calendar">▦ <span>Calendar</span></button>
        <button class="nav-item" data-panel="notes">▤ <span>Notes</span></button>
        <button class="nav-item" data-panel="settings">⚙ <span>Settings</span></button>
      </nav>

      <button id="voiceStatus" class="voice-ready" title="Click to start or stop voice listening">
        <span class="voice-dot"></span> Mic Off · Click to Listen
      </button>
    </aside>

    <main class="main">
      <header class="topbar">
        <div class="clock-card panel">
          <div class="clock-icon">◷</div>
          <div>
            <div id="clock" class="big-time">10:24 PM</div>
            <div id="date" class="muted">Mon, 14 Sep 2026</div>
          </div>
          <div class="weather">
            <span class="weather-icon">⌖</span>
            <div><b>DEVICE LOCATION</b><strong id="locationLabel">Not shared</strong><small><button id="locationBtn" type="button" style="background:none;border:0;color:#82b1df;font-size:10px;cursor:pointer;padding:0">Share location</button></small></div>
          </div>
        </div>
        <div class="tagline">Not just an assistant.<br><b>A smarter you.</b></div>
      </header>

      <section class="dashboard-grid">
        <div class="left-column">
          <section class="panel monitor">
            <div class="panel-title">▥ SYSTEM MONITOR</div>
            <div class="gauges">
              <div class="gauge" id="cpuGauge"><span>CPU</span><b id="cpuUsage">N/A</b></div>
              <div class="gauge" id="ramGauge"><span>RAM</span><b id="ramUsage">N/A</b></div>
              <div class="gauge" id="diskGauge"><span>DISK</span><b id="diskUsage">N/A</b></div>
            </div>
            <div class="temps">
              <div class="temp"><div class="temp-ring"><b id="cpuTemp">N/A</b></div><span>CPU TEMP</span></div>
              <div class="temp"><div class="temp-ring purple"><b id="gpuTemp">N/A</b></div><span>GPU TEMP</span></div>
              <div class="equalizer" id="gpuBars" aria-label="GPU activity"></div>
            </div>
          </section>

          <section class="panel quick">
            <div class="panel-title">ϟ QUICK ACTIONS</div>
            <div class="quick-grid">
              <button class="action" id="browserBtn">◉ <span>Open Browser</span> ›</button>
              <button class="action" id="notepadBtn">▤ <span>Open Notepad</span> ›</button>
              <button class="action" id="notesBtn">▤ <span>Take Notes</span> ›</button>
              <button class="action" id="screenshotBtn">▧ <span>Take Screenshot</span> ›</button>
              <button class="action" id="musicBtn">♫ <span>Open YouTube</span> ›</button>
            </div>
          </section>

          <section class="quote-card panel">
            <div class="city-art"></div>
            <div><p>Small steps<br>every day lead to<br>big results.</p><span></span></div>
          </section>
        </div>

        <div class="center-column">
          <section id="voidCore" class="void-core">
            <div class="orbit o1"></div><div class="orbit o2"></div><div class="orbit o3"></div>
            <div class="core">
              <div class="core-inner">
                <div class="void-title">V O I D</div>
                <div class="void-sub">Your thoughts. My actions.</div>
                <div id="wave" class="wave"></div>
              </div>
            </div>
            <div class="core-pedestal"></div>
          </section>

          <div class="searchbar panel">
            <span class="command-prefix">$ V.O.I.D. &gt;</span>
            <textarea id="commandInput" placeholder="Ask VOID or search the web..." rows="1" autocomplete="off"></textarea>
            <button id="sendBtn" class="send" title="Transmit command">➤</button>
            <span class="terminal-cursor" aria-hidden="true"></span>
            <span class="voice-rail" aria-hidden="true"></span>
          </div>
          <div id="response" class="response"></div>
        </div>

        <div class="right-column">
          <section class="panel schedule">
            <div class="panel-title">▦ TODAY'S SCHEDULE <button class="viewall" id="scheduleBtn">View All →</button></div>
            <div class="timeline">
              <div><b>10:00 AM</b><span>Study / Work</span></div>
              <div><b>01:00 PM</b><span>Lunch Break</span></div>
              <div><b>03:00 PM</b><span>Project Work</span></div>
              <div><b>06:00 PM</b><span>Workout</span></div>
              <div><b>09:00 PM</b><span>Free Time</span></div>
            </div>
          </section>

          <section class="panel files">
            <div class="panel-title">▤ RECENT FILES <button class="viewall" id="filesBtn">View All →</button></div>
            <div class="file-list">
              <button><span class="file-icon">▤</span><span><b>project_notes.txt</b><small>Today · Documents</small></span><i>⋮</i></button>
              <button><span class="file-icon">&lt;/&gt;</span><span><b>code.py</b><small>Today · Projects</small></span><i>⋮</i></button>
              <button><span class="file-icon">▧</span><span><b>design.sketch</b><small>Yesterday · Images</small></span><i>⋮</i></button>
              <button><span class="file-icon">▤</span><span><b>README.md</b><small>Yesterday · Projects</small></span><i>⋮</i></button>
            </div>
          </section>

          <!-- ===== ENHANCED VOIDX SEGMENT ===== -->
          <section class="panel voidx">
            <h2>VOIDX</h2>
            <div class="voidx-sub">THIS BROWSER · LAST 60 MINUTES</div>
            <p>Preview and confirm removal of this browser profile’s recent history, download list, cache, cookies, and site data from the last hour; close tracked tabs; remove bookmarks added in that hour; and delete completed downloads from that hour. VOID never scans the whole C: drive.</p>
            <div class="voidx-targets">
              <span>Browser Data · Last Hour</span>
              <span>Tracked Recent Tabs</span>
              <span>Recent Bookmarks</span>
              <span>Actual Recent Downloads</span>
              <span>Whole Drive Excluded</span>
            </div>
            <button id="voidxBtn" class="danger">⚠  ACTIVATE VOIDX</button>
            <div class="voidx-progress" id="voidxProgress"><div class="bar" id="voidxBar"></div></div>
            <div id="voidxStatus" class="voidx-status"></div>
          </section>
        </div>
      </section>

      <footer><span class="footer-signal"></span><span>VOID OS</span><i></i><span>COGNITIVE LINK 07</span><i></i><span>YEAR 2126</span><span class="footer-signal"></span></footer>
    </main>
  </div>
  <div id="settingsModal" class="settings-modal" aria-hidden="true">
    <div class="settings-modal-card">
      <div class="settings-modal-header">
        <h3>Settings</h3>
        <button id="settingsClose" class="settings-close" type="button">Close</button>
      </div>
      <div class="settings-modal-body">
        <div class="setting-row">
          <label for="sensitivityRange">Sensitivity</label>
          <span id="sensitivityValue" class="metric">180ms</span>
        </div>
        <input id="sensitivityRange" type="range" min="80" max="420" step="10" value="180" />
        <div class="setting-row">
          <label>Smooth transition</label>
          <button id="sharpTriggerToggle" class="settings-toggle active" type="button">On</button>
        </div>
        <div class="setting-row">
          <span>Idle hold</span>
          <span id="idleHoldText" class="metric">180 ms</span>
        </div>
        <div class="setting-row">
          <label for="voiceLanguage">Voice language</label>
          <select id="voiceLanguage" class="settings-select">
            <option value="hi-IN">Hindi (India)</option>
            <option value="en-IN" selected>English (India)</option>
            <option value="en-US">English (US)</option>
          </select>
        </div>
        <div class="settings-hint">Stops on silence instantly and restarts smoothly when speech returns.</div>
      </div>
      <div class="settings-modal-footer">
        <button id="settingsApply" type="button">Apply</button>
      </div>
    </div>
  </div>
  <div id="toast" class="toast"></div>
  <script>
const BACKEND_URL = "http://127.0.0.1:8787";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let latestMetrics = null;
let sharedLocation = null;
let conversationHistory = [];

function showToast(text){
  const t=$("#toast"); t.textContent=text; t.classList.add("show");
  clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>t.classList.remove("show"),2200);
}

function updateClock(){
  const now=new Date();
  $("#clock").textContent=now.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
  $("#date").textContent=now.toLocaleDateString([], {weekday:"short",day:"2-digit",month:"short",year:"numeric"});
}
updateClock(); setInterval(updateClock,1000);

// System metrics are read from the local backend; unavailable sensors stay explicit.
const bars=$("#gpuBars");
for(let i=0;i<18;i++){const s=document.createElement("span"); bars.appendChild(s);}

function setGauge(gaugeId, value, status){
  const gauge=$(gaugeId);
  const numeric=Number.isFinite(value) ? Math.max(0,Math.min(100,value)) : null;
  gauge.querySelector("b").textContent=numeric === null ? "N/A" : Math.round(numeric)+"%";
  gauge.style.setProperty("--p",(numeric === null ? 0 : numeric)+"%");
  gauge.title=status || (numeric === null ? "Metric unavailable." : "Live system metric.");
}

function setTemperature(elementId, value, status){
  const element=$(elementId);
  element.textContent=Number.isFinite(value) ? Math.round(value)+"°C" : "N/A";
  element.title=status || (Number.isFinite(value) ? "Live sensor reading." : "Temperature sensor unavailable.");
}

function setGpuBars(value){
  const utilization=Number.isFinite(value) ? Math.max(0,Math.min(100,value))/100 : 0;
  $$("#gpuBars span").forEach((bar,index)=>{
    bar.style.height=Math.max(2,utilization*(22+(index%6)*7))+"px";
  });
}

async function refreshSystemMetrics(){
  try{
    const response=await fetch(BACKEND_URL+"/api/system/metrics");
    const metrics=await response.json();
    if(!response.ok) throw new Error(metrics.error || "System metrics are unavailable.");
    latestMetrics=metrics;
    setGauge("#cpuGauge",metrics.cpuPercent,"CPU usage");
    setGauge("#ramGauge",metrics.ramPercent,"RAM usage");
    setGauge("#diskGauge",metrics.diskPercent,metrics.status.disk);
    setTemperature("#cpuTemp",metrics.cpuTemperatureC,metrics.status.cpuTemperature);
    setTemperature("#gpuTemp",metrics.gpuTemperatureC,metrics.status.gpu);
    setGpuBars(metrics.gpuPercent);
  }catch(error){
    latestMetrics=null;
    setGauge("#cpuGauge",null,error.message);
    setGauge("#ramGauge",null,error.message);
    setGauge("#diskGauge",null,error.message);
    setTemperature("#cpuTemp",null,error.message);
    setTemperature("#gpuTemp",null,error.message);
    setGpuBars(null);
  }
}
refreshSystemMetrics();
setInterval(refreshSystemMetrics,5000);

// Animated voice waveform
const wave=$("#wave");
for(let i=0;i<28;i++){const s=document.createElement("span"); wave.appendChild(s);}
let speaking=false, speechTimer, silenceTimer;
let voiceNetworkUnavailable=false;
const browserSpeechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition;
const isWindowsSpeechPlatform=/Win/i.test(navigator.userAgentData?.platform || navigator.platform);
let useWindowsLocalVoice=!browserSpeechRecognition && isWindowsSpeechPlatform;
const speechSettings = { sensitivity: 180, sharpSnap: true, language: "en-IN" };
let voiceArmedUntil=0;

function extractVoiceCommand(transcript){
  const wakePattern=/^\\s*hello[\\s,]+void\\b[,:;.!?]?\\s*(.*)$/i;
  const wakeMatch=transcript.match(wakePattern);
  if(wakeMatch){
    const command=wakeMatch[1].trim();
    voiceArmedUntil=command ? 0 : Date.now()+10000;
    return {heardWakeWord:true,command};
  }
  if(Date.now()<voiceArmedUntil){
    voiceArmedUntil=0;
    return {heardWakeWord:false,command:transcript.trim()};
  }
  return {heardWakeWord:false,command:""};
}

function extractBufferedVoiceCommand(transcript){
  const normalized=transcript.toLowerCase().replace(/[^a-z0-9\\s]/g," ").trim();
  if(Date.now()<localWakePrefixUntil){
    localWakePrefixUntil=0;
    return extractVoiceCommand("hello "+transcript);
  }
  if(normalized==="hello"){
    localWakePrefixUntil=Date.now()+2500;
    return {heardWakeWord:false,command:"",waitingForVoid:true};
  }
  localWakePrefixUntil=0;
  return {...extractVoiceCommand(transcript),waitingForVoid:false};
}

function syncSettingsUI(){
  const value = Number($("#sensitivityRange").value);
  speechSettings.sensitivity = value;
  $("#sensitivityValue").textContent = value + "ms";
  $("#idleHoldText").textContent = value + " ms";

  const isSmooth = speechSettings.sharpSnap;
  $("#sharpTriggerToggle").classList.toggle("active", isSmooth);
  $("#sharpTriggerToggle").textContent = isSmooth ? "On" : "Off";

  speechSettings.language = $("#voiceLanguage").value || "en-IN";
}

function animateWave(){
  $$("#wave span").forEach((b,i)=>{
    const h=speaking ? 5+Math.random()*40 : 3;
    b.style.height=h+"px";
  });
  requestAnimationFrame(animateWave);
}
animateWave();

function setSpeaking(on){
  speaking=Boolean(on);
  const core=$("#voidCore .core");
  $(".searchbar").classList.toggle("voice-active", speaking);
  $(".searchbar").classList.toggle("writing", speaking);
  core.classList.toggle("speaking", speaking);
  if(speaking){
    core.style.animation = speechSettings.sharpSnap ? "pulseSnap .18s ease-in-out infinite alternate" : "pulseVibrate .75s ease-in-out infinite alternate";
    core.style.boxShadow = "0 0 55px rgba(0,200,255,.8), inset 0 0 55px rgba(0,240,255,.6)";
  } else {
    core.style.animation = "none";
    core.style.boxShadow = "0 0 25px rgba(35,96,255,.2), inset 0 0 30px rgba(20,110,255,.28)";
  }
  core.style.transform = "scale(1)";
  const languageLabel = speechSettings.language === "hi-IN" ? "Hindi" : "English";
  const activityLabel = "speechSynthesis" in window && speechSynthesis.speaking ? "Speaking" : "Listening";
  const voiceStatus=document.body.dataset.voiceLoop === "active"
    ? (voiceNetworkUnavailable ? "Voice service reconnecting" : useWindowsLocalVoice ? (speaking ? "Local listening · " : "Local mic · ")+languageLabel : speaking ? activityLabel+" · "+languageLabel : "Voice Ready · "+languageLabel)
    : (speaking ? "Speaking · Mic off" : "Mic off · Click to listen");
  $("#voiceStatus").innerHTML='<span class="voice-dot"></span> '+voiceStatus;

  if(!speaking){
    $$("#wave span").forEach((b)=>{ b.style.height="3px"; });
  }
}

function stopSpeaking(){
  clearTimeout(silenceTimer);
  clearTimeout(speechTimer);
  setSpeaking(false);
}

function markSpeechActive(){
  clearTimeout(silenceTimer);
  setSpeaking(true);
  silenceTimer=setTimeout(()=>{ setSpeaking(false); }, speechSettings.sensitivity);
}

function fitCommandText(){
  const field=$("#commandInput");
  field.style.height="auto";
  field.style.height=Math.max(48, field.scrollHeight)+"px";
}

function buildLocalContext(message){
  const asksLocation=/\\b(where am i|my location|current location|near me|location)\\b/i.test(message);
  const now=new Date();
  return {
    localTime:now.toLocaleString(),
    timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown",
    location:asksLocation ? sharedLocation : null,
    locationStatus:sharedLocation ? "Location was shared by the user." : "Location has not been shared.",
    systemMetrics:latestMetrics
  };
}

function rememberTurn(userMessage, assistantMessage){
  conversationHistory.push(
    {role:"user",content:userMessage},
    {role:"assistant",content:assistantMessage}
  );
  conversationHistory=conversationHistory.slice(-12);
}

function requestBrowserExtension(type,payload={},timeoutMs=2500){
  if(window.parent===window) return Promise.reject(new Error("Open VOID in its local dashboard to use browser integration."));
  const requestId="void-"+Date.now()+"-"+Math.random().toString(36).slice(2);
  return new Promise((resolve,reject)=>{
    const timeout=window.setTimeout(()=>{
      window.removeEventListener("message",onMessage);
      reject(new Error("VOID browser extension is not installed or did not respond."));
    },timeoutMs);
    function onMessage(event){
      if(event.source!==window.parent || event.data?.source!=="VOID_EXTENSION" || event.data.requestId!==requestId) return;
      clearTimeout(timeout);
      window.removeEventListener("message",onMessage);
      if(!event.data.ok){
        reject(new Error(event.data.error || "Browser integration failed."));
        return;
      }
      resolve(event.data.result);
    }
    window.addEventListener("message",onMessage);
    const targetOrigin=window.location.origin==="null" ? "*" : window.location.origin;
    window.parent.postMessage({source:"VOID_DASHBOARD",type,requestId,...payload},targetOrigin);
  });
}

function saveNote(text){
  const note=text.trim();
  if(!note) return false;
  const notes=JSON.parse(localStorage.getItem("void.notes") || "[]");
  notes.push({text:note,createdAt:new Date().toISOString()});
  localStorage.setItem("void.notes",JSON.stringify(notes.slice(-100)));
  return true;
}

function createNote(){
  const note=window.prompt("Write a note:");
  if(!note) return;
  try{
    saveNote(note);
    showToast("Note saved on this device.");
  }catch(error){
    showToast("Note could not be saved: "+error.message);
  }
}

function requestCurrentLocation(){
  if(!navigator.geolocation){
    showToast("This browser does not provide location access.");
    return;
  }
  $("#locationLabel").textContent="Requesting permission…";
  navigator.geolocation.getCurrentPosition(position=>{
    sharedLocation={
      latitude:Number(position.coords.latitude.toFixed(3)),
      longitude:Number(position.coords.longitude.toFixed(3)),
      accuracyMeters:Math.round(position.coords.accuracy)
    };
    $("#locationLabel").textContent=sharedLocation.latitude+", "+sharedLocation.longitude;
    $("#locationLabel").title="Approximate coordinates; accuracy about "+sharedLocation.accuracyMeters+" meters. Shared with VOID only when you ask about location.";
    showToast("Location permission granted for this dashboard session.");
  },error=>{
    $("#locationLabel").textContent="Not shared";
    const message=error.code===1 ? "Location permission was denied." : error.code===3 ? "Location lookup timed out." : "Device location is unavailable.";
    showToast(message);
  },{enableHighAccuracy:false,maximumAge:60000,timeout:10000});
}

async function runBackendAction(action,options={}){
  const response=await fetch(BACKEND_URL+"/api/actions",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({action,...options})
  });
  const payload=await response.json();
  if(!response.ok) throw new Error(payload.error || "The local action failed.");
  return payload;
}

setSpeaking(false);
syncSettingsUI();

// Web Speech API
let recognition=null;
let recognitionActive=false;
let recognitionStarting=false;
let recognitionRestartTimer=null;
let recognitionNetworkFailures=0;
let recognitionRetryDelay=180;
let recognitionNetworkNoticeShown=false;
let localVoicePollingTimer=null;
let localVoicePolling=false;
let localVoiceEventCursor=0;
let localVoiceGeneration=0;
let voiceSubmitTimer=null;
let voiceRequestActive=false;
let activeVoiceAbortController=null;
let committedTranscript="";
let assistantSpeaking=false;
let currentAssistantResponse="";
let ignoreRecognitionUntil=0;
let localWakePrefixUntil=0;
let lastYoutubeSearchQuery="";
let speechRequestId=0;
const voicePreferenceKey="void.voiceEnabled";
const localVoiceSessionId=window.crypto && typeof window.crypto.randomUUID==="function"
  ? window.crypto.randomUUID()
  : Date.now()+"-"+Math.random().toString(36).slice(2);

function setVoiceLoopState(active){
  document.body.dataset.voiceLoop=active ? "active" : "inactive";
  if(!active){
    localWakePrefixUntil=0;
    voiceArmedUntil=0;
  }
}

function saveVoicePreference(enabled){
  try{
    localStorage.setItem(voicePreferenceKey,enabled ? "on" : "off");
  }catch(error){
    showToast("Microphone preference could not be saved: "+error.message);
  }
}

function getVoicePreference(){
  try{
    return localStorage.getItem(voicePreferenceKey);
  }catch(error){
    showToast("Microphone preference could not be read: "+error.message);
    return null;
  }
}

function isAssistantSpeechEcho(text){
  const normalized=text.toLowerCase().replace(/[^a-z0-9\\s']/g," ").trim();
  if(/\\b(stop|cancel|wait|hold on|be quiet|listen|no|pause)\\b/.test(normalized)) return false;
  const spokenWords=normalized.split(/\\s+/).filter(Boolean);
  const responseWords=new Set(currentAssistantResponse.toLowerCase().match(/[a-z0-9']+/g) || []);
  if(spokenWords.length===1) return responseWords.has(spokenWords[0]);
  if(!spokenWords.length) return true;
  const matchingWords=spokenWords.filter(word=>responseWords.has(word)).length;
  return matchingWords/spokenWords.length >= .85;
}

function handleVoiceInterruption(text){
  const command=text.toLowerCase().replace(/[^a-z0-9\\s']/g," ").trim().replace(/\\s+/g," ");
  if(!/^(?:please\\s+)?(?:wait(?:\\s+a\\s+second)?|stop(?:\\s+it|\\s+now|\\s+speaking|\\s+talking)?|pause|hold on|hold up|be quiet|cancel|that's enough)$/i.test(command)){
    return false;
  }

  speechRequestId++;
  if("speechSynthesis" in window) speechSynthesis.cancel();
  if(activeVoiceAbortController) activeVoiceAbortController.abort();
  assistantSpeaking=false;
  currentAssistantResponse="";
  ignoreRecognitionUntil=0;
  stopSpeaking();
  clearTimeout(voiceSubmitTimer);
  committedTranscript="";
  $("#commandInput").value="";
  fitCommandText();
  $("#response").textContent="VOID://CORE\\n"+(command.includes("wait") ? "Paused. Say continue or give me another command." : "Stopped. I’m listening.");
  $("#voiceStatus").innerHTML='<span class="voice-dot"></span> '+(document.body.dataset.voiceLoop === "active" ? "Stopped · Listening" : "Stopped");
  return true;
}

function handleLocalVoiceTranscript(transcript){
  const recognizedText=transcript.trim();
  if(!recognizedText) return;
  if(handleVoiceInterruption(recognizedText)) return;
  if(voiceRequestActive) return;
  if(assistantSpeaking){
    if(isAssistantSpeechEcho(recognizedText)) return;
    speechRequestId++;
    speechSynthesis.cancel();
    assistantSpeaking=false;
    currentAssistantResponse="";
    ignoreRecognitionUntil=0;
    stopSpeaking();
  }else if(Date.now() < ignoreRecognitionUntil){
    return;
  }
  const {heardWakeWord,command,waitingForVoid}=extractBufferedVoiceCommand(recognizedText);
  const executableCommand=command || (heardWakeWord || waitingForVoid ? "" : recognizedText);
  if(!executableCommand){
    if(!heardWakeWord && !waitingForVoid){
      $("#commandInput").value=recognizedText;
      fitCommandText();
    }
    $("#voiceStatus").innerHTML='<span class="voice-dot"></span> '+(waitingForVoid ? "Heard Hello · Say VOID" : heardWakeWord ? "Heard Hello VOID · Say your command" : 'Heard speech · Start with "Hello VOID"');
    return;
  }
  $("#commandInput").value=executableCommand;
  fitCommandText();
  markSpeechActive();
  sendCommand(true,executableCommand);
}

async function pollWindowsLocalVoice(){
  if(localVoicePolling || document.body.dataset.voiceLoop !== "active") return;
  localVoicePolling=true;
  const generation=localVoiceGeneration;
  try{
    const response=await fetch(BACKEND_URL+"/api/voice/local/events?sessionId="+encodeURIComponent(localVoiceSessionId)+"&after="+localVoiceEventCursor);
    const payload=await response.json();
    if(generation!==localVoiceGeneration) return;
    if(!response.ok) throw new Error(payload.error || "Local microphone status is unavailable.");
    for(const event of payload.events){
      localVoiceEventCursor=event.id;
      if(event.type==="ready"){
        $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Local mic · '+event.language;
      }else if(event.type==="transcript" && typeof event.text==="string"){
        handleLocalVoiceTranscript(event.text);
      }else if(event.type==="error"){
        setVoiceLoopState(false);
        saveVoicePreference(false);
        clearInterval(localVoicePollingTimer);
        localVoicePollingTimer=null;
        $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Local mic unavailable';
        stopWindowsVoiceAfterFailure();
        showToast(event.message || "Local speech recognition stopped unexpectedly.");
        return;
      }
    }
    if(!payload.listening && document.body.dataset.voiceLoop==="active"){
      throw new Error("Local speech recognition stopped unexpectedly.");
    }
  }catch(error){
    setVoiceLoopState(false);
    saveVoicePreference(false);
    clearInterval(localVoicePollingTimer);
    localVoicePollingTimer=null;
    $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Local mic unavailable';
    stopWindowsVoiceAfterFailure();
    showToast("Local voice connection failed: "+error.message);
  }finally{
    localVoicePolling=false;
  }
}

async function startWindowsLocalVoice(){
  localVoiceGeneration++;
  const response=await fetch(BACKEND_URL+"/api/voice/local/start",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({language:speechSettings.language,sessionId:localVoiceSessionId})
  });
  const payload=await response.json();
  if(!response.ok) throw new Error(payload.error || "Could not start local voice recognition.");
  localVoiceEventCursor=payload.cursor;
  clearInterval(localVoicePollingTimer);
  localVoicePollingTimer=window.setInterval(pollWindowsLocalVoice,500);
  await pollWindowsLocalVoice();
}

async function stopWindowsLocalVoice(){
  localVoiceGeneration++;
  clearInterval(localVoicePollingTimer);
  localVoicePollingTimer=null;
  const response=await fetch(BACKEND_URL+"/api/voice/local/stop",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({sessionId:localVoiceSessionId})
  });
  const payload=await response.json();
  if(!response.ok) throw new Error(payload.error || "Could not stop local voice recognition.");
}

function stopWindowsVoiceAfterFailure(){
  if(!useWindowsLocalVoice) return;
  stopWindowsLocalVoice().catch(error=>showToast("Could not stop the local microphone: "+error.message));
}

function showLocalVoiceError(error){
  setVoiceLoopState(false);
  saveVoicePreference(false);
  $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Local mic unavailable';
  stopWindowsVoiceAfterFailure();
  showToast(error.message);
}

if(!useWindowsLocalVoice && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  recognition=new SR();
  recognition.lang=speechSettings.language;
  recognition.interimResults=true;
  recognition.continuous=true;
  recognition.maxAlternatives=3;

  recognition.onstart=()=>{
    recognitionActive=true;
    recognitionStarting=false;
    clearTimeout(silenceTimer);
    setSpeaking(false);
    if(document.body.dataset.voiceLoop === "active"){
      $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Voice ready · Speak naturally';
    }
  };

  recognition.onspeechstart=()=>{
    clearTimeout(silenceTimer);
    setSpeaking(true);
  };

  recognition.onspeechend=()=>{
    setSpeaking(false);
  };

  recognition.onresult=e=>{
    voiceNetworkUnavailable=false;
    recognitionNetworkFailures=0;
    recognitionRetryDelay=180;
    recognitionNetworkNoticeShown=false;
    const newResults=[];
    for(let i=e.resultIndex;i<e.results.length;i++){
      newResults.push(e.results[i][0].transcript);
    }
    const recognizedDuringSpeech=newResults.join(" ").trim();
    if(handleVoiceInterruption(recognizedDuringSpeech)) return;
    if(assistantSpeaking){
      if(!recognizedDuringSpeech || isAssistantSpeechEcho(recognizedDuringSpeech)) return;
      speechRequestId++;
      speechSynthesis.cancel();
      assistantSpeaking=false;
      currentAssistantResponse="";
      ignoreRecognitionUntil=0;
      stopSpeaking();
      committedTranscript="";
      $("#commandInput").value="";
    }else if(Date.now() < ignoreRecognitionUntil){
      if(e.results && e.results.length && e.results[e.results.length - 1].isFinal) committedTranscript="";
      return;
    }
    let interimTranscript="";
    let receivedFinal=false;
    clearTimeout(voiceSubmitTimer);
    for(let i=e.resultIndex;i<e.results.length;i++){
      const result=e.results[i];
      if(result.isFinal){
        committedTranscript += result[0].transcript + " ";
        receivedFinal=true;
      }
      else interimTranscript += result[0].transcript;
    }
    const text=(committedTranscript + interimTranscript).trim();
    $("#commandInput").value=text;
    fitCommandText();

    if(text.length > 0){
      markSpeechActive();
      if(document.body.dataset.voiceLoop === "active" && !voiceRequestActive){
        voiceSubmitTimer=window.setTimeout(()=>{
          const spokenCommand=$("#commandInput").value.trim();
          if(handleVoiceInterruption(spokenCommand)) return;
          const {heardWakeWord,command,waitingForVoid}=extractBufferedVoiceCommand(spokenCommand);
          const executableCommand=command || (heardWakeWord || waitingForVoid ? "" : spokenCommand);
          if(executableCommand && !voiceRequestActive && !assistantSpeaking){
            sendCommand(true, executableCommand);
          } else if(waitingForVoid) {
            committedTranscript="";
            $("#commandInput").value="";
            fitCommandText();
            $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Heard Hello · Say VOID';
          } else if(heardWakeWord && !command) {
            committedTranscript="";
            $("#commandInput").value="";
            fitCommandText();
            $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Heard Hello VOID · Say your command';
          } else if(!command){
            committedTranscript="";
            $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Heard speech · Start with "Hello VOID"';
          }
        },receivedFinal ? 550 : 1100);
      }
    } else if(e.results && e.results.length && e.results[e.results.length - 1].isFinal){
      setSpeaking(false);
    }
  };

  function scheduleRecognitionRestart(delay=180){
    if(useWindowsLocalVoice || document.body.dataset.voiceLoop !== "active" || recognitionRestartTimer) return;
    recognitionRestartTimer=window.setTimeout(()=>{
      recognitionRestartTimer=null;
      startRecognition();
    },delay);
  }

  function startRecognition(){
    if(useWindowsLocalVoice || !recognition || document.body.dataset.voiceLoop !== "active" || recognitionActive || recognitionStarting) return;
    recognitionStarting=true;
    recognition.lang=speechSettings.language;
    try{
      recognition.start();
    }catch(error){
      recognitionStarting=false;
      scheduleRecognitionRestart(recognitionRetryDelay);
    }
  }

  window.addEventListener("online",()=>{
    if(document.body.dataset.voiceLoop !== "active") return;
    voiceNetworkUnavailable=false;
    recognitionNetworkFailures=0;
    recognitionRetryDelay=180;
    clearTimeout(recognitionRestartTimer);
    recognitionRestartTimer=null;
    startRecognition();
  });

  window.addEventListener("offline",()=>{
    if(document.body.dataset.voiceLoop === "active") voiceNetworkUnavailable=true;
  });

  recognition.onend=()=>{
    recognitionActive=false;
    recognitionStarting=false;
    setSpeaking(false);
    scheduleRecognitionRestart(recognitionRetryDelay);
  };

  recognition.onerror=(event)=>{
    recognitionActive=false;
    recognitionStarting=false;
    setSpeaking(false);
    if(event.error === "not-allowed" || event.error === "service-not-allowed"){
      setVoiceLoopState(false);
      voiceNetworkUnavailable=false;
      recognitionNetworkFailures=0;
      recognitionRetryDelay=180;
      recognitionNetworkNoticeShown=false;
      saveVoicePreference(false);
      $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Mic permission needed';
      showToast("Allow microphone access in the browser address bar, then press the mic button again.");
    }else if(event.error === "audio-capture"){
      setVoiceLoopState(false);
      saveVoicePreference(false);
      showToast("No microphone was found. Check your microphone settings.");
    }else if(event.error === "no-speech"){
      recognitionNetworkFailures=0;
      recognitionRetryDelay=180;
      scheduleRecognitionRestart();
    }else if(event.error === "network"){
      if(isWindowsSpeechPlatform){
        useWindowsLocalVoice=true;
        voiceNetworkUnavailable=false;
        clearTimeout(recognitionRestartTimer);
        recognitionRestartTimer=null;
        try{ recognition.abort(); }catch(error){}
        startWindowsLocalVoice().catch(showLocalVoiceError);
        showToast("Browser speech service is unavailable. Switched to local Windows speech.");
        return;
      }
      voiceNetworkUnavailable=true;
      recognitionRetryDelay=Math.min(3000 * (2 ** recognitionNetworkFailures),30000);
      recognitionNetworkFailures++;
      if(!recognitionNetworkNoticeShown){
        showToast(navigator.onLine
          ? "Voice recognition can't reach the browser's speech service. Check your connection or try Chrome/Edge."
          : "No internet connection. Voice recognition will retry when you're back online.");
        recognitionNetworkNoticeShown=true;
      }
    }else if(event.error !== "aborted"){
      showToast("Voice input error: "+event.error);
    }
  };

}else if(!useWindowsLocalVoice){
  $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Voice unavailable';
}

window.setTimeout(()=>{
  if(getVoicePreference() === "off"){
    setVoiceLoopState(false);
    $("#voiceStatus").innerHTML='<span class="voice-dot"></span> Mic off · Click to listen';
    return;
  }
  if(!useWindowsLocalVoice && !recognition) return;
  setVoiceLoopState(true);
  if(useWindowsLocalVoice){
    startWindowsLocalVoice().catch(showLocalVoiceError);
  }else{
    startRecognition();
  }
},700);

function speakAssistantResponse(responseText,sources=[]){
  if(!responseText) return;
  const response=$("#response");
  response.textContent="VOID://CORE\\n"+responseText;
  if(sources.length){
    const sourceList=document.createElement("div");
    sourceList.setAttribute("aria-label","Web search sources");
    sourceList.style.display="flex";
    sourceList.style.flexDirection="column";
    sourceList.style.gap="4px";
    sourceList.style.marginTop="8px";
    sources.forEach((source,index)=>{
      try{
        const url=new URL(source.url);
        if(url.protocol!=="https:" || url.username || url.password) return;
        const link=document.createElement("a");
        link.href=url.href;
        link.target="_blank";
        link.rel="noopener noreferrer";
        link.textContent="["+String(index+1)+"] "+source.title;
        link.style.color="#6ae2ff";
        link.style.textDecoration="underline";
        sourceList.appendChild(link);
      }catch(error){
        return;
      }
    });
    if(sourceList.childElementCount) response.appendChild(sourceList);
  }
  if("speechSynthesis" in window){
    const requestId=++speechRequestId;
    speechSynthesis.cancel();
    speechSynthesis.resume();
    const utterance=new SpeechSynthesisUtterance(responseText);
    utterance.rate=.98;
    utterance.pitch=.98;
    utterance.volume=1;
    const voices=speechSynthesis.getVoices();
    const language=speechSettings.language.toLowerCase();
    const languagePrefix=language.split("-")[0];
    const isNaturalVoice=voice=>/natural|online|neural|premium|enhanced/i.test(voice.name);
    const preferredVoice=
      voices.find(voice=>voice.lang.toLowerCase()===language && isNaturalVoice(voice)) ||
      voices.find(voice=>voice.lang.toLowerCase()===language) ||
      voices.find(voice=>voice.lang.toLowerCase().startsWith(languagePrefix) && isNaturalVoice(voice)) ||
      voices.find(voice=>voice.lang.toLowerCase().startsWith(languagePrefix)) ||
      voices.find(voice=>voice.default);
    if(preferredVoice) utterance.voice=preferredVoice;
    const finishSpeaking=()=>{
      if(requestId!==speechRequestId) return;
      assistantSpeaking=false;
      currentAssistantResponse="";
      ignoreRecognitionUntil=Date.now()+250;
      stopSpeaking();
    };
    assistantSpeaking=true;
    currentAssistantResponse=responseText;
    utterance.onstart=()=>setSpeaking(true);
    utterance.onend=finishSpeaking;
    utterance.onerror=finishSpeaking;
    speechSynthesis.speak(utterance);
  }
}

function toggleVoice(forceStop=false){
  if(!useWindowsLocalVoice && !recognition){showToast("Try Chrome or Edge for voice input.");return false;}
  if(forceStop || document.body.dataset.voiceLoop === "active"){
    setVoiceLoopState(false);
    saveVoicePreference(false);
    clearTimeout(recognitionRestartTimer);
    recognitionRestartTimer=null;
    clearTimeout(voiceSubmitTimer);
    committedTranscript="";
    voiceArmedUntil=0;
    recognitionActive=false;
    recognitionStarting=false;
    if(useWindowsLocalVoice){
      stopWindowsLocalVoice().catch(error=>showToast(error.message));
    }else{
      try{ recognition.abort(); }catch(error){
        try{ recognition.stop(); }catch(stopError){}
      }
    }
    setSpeaking(false);
    return true;
  }
  setVoiceLoopState(true);
  voiceNetworkUnavailable=false;
  recognitionNetworkFailures=0;
  recognitionRetryDelay=180;
  recognitionNetworkNoticeShown=false;
  saveVoicePreference(true);
  committedTranscript="";
  voiceArmedUntil=0;
  $("#commandInput").value="";
  fitCommandText();
  if(useWindowsLocalVoice){
    startWindowsLocalVoice().catch(showLocalVoiceError);
  }else{
    startRecognition();
  }
  return true;
}

$("#voidCore").addEventListener("click",()=>toggleVoice());
$("#voiceStatus").addEventListener("click",()=>toggleVoice());
window.addEventListener("pagehide",()=>{
  if(useWindowsLocalVoice && document.body.dataset.voiceLoop==="active"){
    if(!navigator.sendBeacon(
      BACKEND_URL+"/api/voice/local/stop",
      JSON.stringify({sessionId:localVoiceSessionId})
    )){
      console.error("VOID could not queue the local microphone stop request.");
    }
  }
});

async function runLocalCommand(command){
  const normalized=command.trim().replace(/[.!?,;:]+$/,"");
  const playWhileOpening=normalized.match(/^(?:(?:please|can you|could you)\\s+)?(?:open|go to)\\s+youtube\\s+and\\s+(?:play|put on)\\s+(.+)$/i);
  if(playWhileOpening){
    const query=playWhileOpening[1].trim();
    if(!query) return "Tell me the song or video to play.";
    await runBackendAction("play-youtube",{query});
    lastYoutubeSearchQuery=query;
    return "Opening the first YouTube match for '"+query+"'. If YouTube blocks autoplay, press Play once.";
  }
  const searchWhileOpening=normalized.match(/^(?:(?:please|can you|could you)\\s+)?(?:open|go to)\\s+youtube\\s+and\\s+(?:search(?:\\s+for)?|find)\\s+(.+)$/i);
  if(searchWhileOpening){
    const query=searchWhileOpening[1].trim();
    if(!query) return "Tell me what to search for on YouTube.";
    await runBackendAction("search-youtube",{query});
    lastYoutubeSearchQuery=query;
    return "Searching YouTube for '"+query+"'. Say “play the fourth one” or another result number.";
  }
  const commandSteps=normalized.split(/\\s+(?:(?:and\\s+)?then|and)\\s+/i).map(step=>step.trim().replace(/[.!?,;:]+$/,"")).filter(Boolean);
  if(commandSteps.length>1){
    const responses=[];
    for(const step of commandSteps){
      try{
        const response=await runLocalCommand(step);
        if(!response) throw new Error("No safe local action matches '"+step+"'.");
        responses.push(response);
      }catch(error){
        const completed=responses.length ? responses.join(" ")+" " : "";
        throw new Error(completed+"Sequence stopped: "+error.message);
      }
    }
    return responses.join(" ");
  }

  if(/^(?:(?:please|can you|could you)\\s+)?(?:(?:(?:turn|switch|shut)\\s+off|(?:mute|disable))\\s+(?:the\\s+)?(?:mic|microphone|voice(?:\\s+input)?)|(?:turn|switch|shut)\\s+(?:the\\s+)?(?:mic|microphone|voice(?:\\s+input)?)\\s+off)$|^(?:(?:please|can you|could you)\\s+)?(?:stop listening|stop voice input)$/i.test(normalized)){
    if(document.body.dataset.voiceLoop !== "active") return "Microphone listening is already off.";
    if(!toggleVoice(true)) return "I couldn't turn off voice listening.";
    return "Microphone listening is off. Click the voice control to turn it back on.";
  }
  if(/^(?:(?:please|can you|could you)\\s+)?(?:(?:(?:turn|switch)\\s+on|(?:unmute|enable|start))\\s+(?:the\\s+)?(?:mic|microphone|voice(?:\\s+input)?)|(?:turn|switch)\\s+(?:the\\s+)?(?:mic|microphone|voice(?:\\s+input)?)\\s+on)$|^(?:(?:please|can you|could you)\\s+)?start listening$/i.test(normalized)){
    if(document.body.dataset.voiceLoop === "active") return "Microphone listening is already on.";
    if(!toggleVoice()) return "Voice recognition is unavailable in this browser.";
    return "Starting microphone listening.";
  }

  const screenshotMatch=normalized.match(/^(?:(?:please|can you|could you)\\s+)?(?:take|capture)\\s+(?:a\\s+)?(?:screenshot|screen shot|screen capture)(?:\\s+of\\s+(?:my\\s+|the\\s+)?(?:screen|desktop))?$/i);
  if(screenshotMatch || /^(?:screenshot|screen capture)$/i.test(normalized)){
    const screenshot=await runBackendAction("take-screenshot");
    return "Screenshot saved locally in Pictures, VOID Screenshots, as "+screenshot.fileName+".";
  }

  if(/^(?:what(?:'s|\\s+is)?\\s+)?(?:the\\s+)?time(?:\\s+is\\s+it)?$/i.test(normalized)){
    const now=new Date();
    const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
    return "The current local time is "+now.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})+(zone ? " ("+zone+")." : ".");
  }

  if(/\\b(where am i|what is my location|what's my location|current location|my location)\\b/i.test(normalized)){
    if(!sharedLocation) return "Location is not shared yet. Select Share location on the dashboard to grant browser permission.";
    return "Your shared approximate location is "+sharedLocation.latitude+", "+sharedLocation.longitude+" (accuracy about "+sharedLocation.accuracyMeters+" meters).";
  }

  const noteMatch=normalized.match(/^(?:take|make|create|save)\\s+(?:a\\s+)?notes?(?:\\s*[:,-]\\s*|\\s+about\\s+)?(.*)$/i);
  if(noteMatch){
    const note=noteMatch[1].trim();
    if(!note) return "Tell me what to save, for example: “take note: call the dentist”.";
    saveNote(note);
    return "Note saved on this device.";
  }

  const youtubeSelection=normalized.match(/^(?:(?:please|can you|could you)\\s+)?(?:play\\s+)?(?:the\\s+)?(first|1st|one|1|second|2nd|two|2|third|3rd|three|3|fourth|4th|four|4|fifth|5th|five|5|sixth|6th|six|6|seventh|7th|seven|7|eighth|8th|eight|8|ninth|9th|nine|9|tenth|10th|ten|10)(?:\\s+(?:one|result|video))?$/i);
  if(youtubeSelection){
    const positions={first:1,"1st":1,one:1,"1":1,second:2,"2nd":2,two:2,"2":2,third:3,"3rd":3,three:3,"3":3,fourth:4,"4th":4,four:4,"4":4,fifth:5,"5th":5,five:5,"5":5,sixth:6,"6th":6,six:6,"6":6,seventh:7,"7th":7,seven:7,"7":7,eighth:8,"8th":8,eight:8,"8":8,ninth:9,"9th":9,nine:9,"9":9,tenth:10,"10th":10,ten:10,"10":10};
    const index=positions[youtubeSelection[1].toLowerCase()];
    try{
      await requestBrowserExtension("YOUTUBE_SELECT_RESULT",{index});
    }catch(error){
      if(!lastYoutubeSearchQuery) throw error;
      await runBackendAction("select-youtube-result",{query:lastYoutubeSearchQuery,index});
    }
    return "Playing YouTube result "+index+". If autoplay is blocked, press Play once.";
  }

  const youtubeSearchMatch=normalized.match(/^(?:(?:please|can you|could you)\\s+)?(?:search(?:\\s+for)?|find)\\s+(.+)\\s+on\\s+youtube$/i) ||
    normalized.match(/^(?:(?:please|can you|could you)\\s+)?search\\s+youtube\\s+for\\s+(.+)$/i);
  if(youtubeSearchMatch){
    const query=youtubeSearchMatch[1].trim();
    if(!query) return "Tell me what to search for on YouTube.";
    await runBackendAction("search-youtube",{query});
    lastYoutubeSearchQuery=query;
    return "Searching YouTube for '"+query+"'. Say “play the fourth one” or another result number.";
  }

  const playMatch=normalized.match(/^(?:(?:please|can you|could you)\\s+)?(?:play|put on)\\s+(.+)$/i);
  if(playMatch){
    const query=playMatch[1].replace(/\\s+(?:on|from)\\s+youtube(?:\\s+music)?$/i,"").trim();
    if(!query) return "Tell me the song or artist to search for.";
    await runBackendAction("play-youtube",{query});
    lastYoutubeSearchQuery=query;
    return "Opening the first YouTube match for '"+query+"'. If YouTube blocks autoplay, press Play once.";
  }

  const pageSearchMatch=normalized.match(/^(?:search|find)(?:\\s+for)?\\s+(.+?)\\s+(?:on this page|on this website|on the current page)$/i);
  if(pageSearchMatch){
    await requestBrowserExtension("VOID_PAGE_SEARCH",{query:pageSearchMatch[1].trim()});
    return "Searching this page for '"+pageSearchMatch[1].trim()+"'.";
  }

  const openMatch=normalized.match(/^(?:(?:please|can you|could you)\\s+)?(?:open|launch|start|visit|go to)\\s+(.+)$/i);
  if(!openMatch) return null;
  const target=openMatch[1].trim().replace(/^the\\s+/i,"").replace(/\\s+please$/i,"").replace(/\\.exe$/i,"");
  if(/^(?:notepad|windows notepad)$/i.test(target)){
    await runBackendAction("open-notepad");
    return "Opening Notepad.";
  }
  if(/^(?:file explorer|windows explorer|explorer|this pc|my computer)$/i.test(target)){
    await runBackendAction("open-explorer");
    return "Opening File Explorer.";
  }
  if(/^(?:youtube|youtube music)$/i.test(target)){
    await runBackendAction("open-youtube");
    return "Opening YouTube.";
  }
  if(/^(?:(?:the )?browser|(?:google )?chrome(?: browser)?)$/i.test(target)){
    await runBackendAction("open-chrome");
    return "Opening Chrome with the VOID dashboard.";
  }
  if(target.toLowerCase().startsWith("http://")) throw new Error("VOID only opens secure HTTPS websites.");
  if(/^https:\\/\\//i.test(target) || /^[a-z0-9.-]+\\.[a-z]{2,}(?:[/?#][^\\s]*)?$/i.test(target)){
    const candidate=/^https:\\/\\//i.test(target) ? target : "https://"+target;
    let destination;
    try{
      destination=new URL(candidate);
    }catch(error){
      return null;
    }
    if(destination.protocol!=="https:" || !destination.hostname.includes(".")) return null;
    if(destination.username || destination.password) throw new Error("VOID cannot open URLs containing embedded credentials.");
    await runBackendAction("open-url",{url:destination.href});
    return "Opening "+destination.hostname+" in your default browser.";
  }
  await runBackendAction("open-app",{appName:target});
  return "Opening "+target+".";
}

async function requestAssistantResponse(message,searchResults,signal){
  const response=await fetch(BACKEND_URL+"/api/chat",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      message,
      history:conversationHistory,
      context:buildLocalContext(message),
      searchResults
    }),
    signal
  });
  const payload=await response.json();
  if(!response.ok) throw new Error(payload.error || "The VOID gateway rejected the request.");
  return payload.response || "No response returned.";
}

async function sendCommand(fromVoice=false, commandOverride=""){
  const value=(commandOverride || $("#commandInput").value).trim();
  if(!value){showToast("Type a command first.");return;}
  if(voiceRequestActive) return;
  $("#commandInput").value="";
  fitCommandText();
  const requestController=new AbortController();
  activeVoiceAbortController=requestController;
  voiceRequestActive=true;
  $("#response").textContent="VOID://PROCESSING request…";
  try{
    const localResponse=await runLocalCommand(value);
    if(requestController.signal.aborted) return;
    if(localResponse){
      rememberTurn(value,localResponse);
      speakAssistantResponse(localResponse);
      return;
    }
    $("#response").textContent="VOID://SEARCHING the web…";
    const searchResponse=await fetch(BACKEND_URL+"/api/search",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({query:value}),
      signal:requestController.signal
    });
    const searchPayload=await searchResponse.json();
    if(!searchResponse.ok) throw new Error(searchPayload.error || "Live web search failed.");
    const sources=Array.isArray(searchPayload.results) ? searchPayload.results : [];
    const responseText=sources.length
      ? await requestAssistantResponse(value,sources,requestController.signal)
      : "I couldn’t find reliable web results for '"+value+"', so I can’t verify an answer.";
    if(requestController.signal.aborted) return;
    rememberTurn(value,responseText);
    speakAssistantResponse(responseText,sources);
  }catch(error){
    if(error.name==="AbortError") return;
    $("#response").textContent="VOID://ERROR\\n"+error.message;
    showToast(error.message.includes("fetch") ? "Start the VOID Groq gateway on port 8787." : error.message);
    stopSpeaking();
  }finally{
    if(activeVoiceAbortController===requestController) activeVoiceAbortController=null;
    voiceRequestActive=false;
    if(fromVoice){
      committedTranscript="";
    }
  }
}
$("#sendBtn").onclick=sendCommand;
$("#commandInput").addEventListener("input",fitCommandText);
$("#commandInput").addEventListener("keydown",e=>{if(e.key==="Enter" && !e.shiftKey){e.preventDefault();sendCommand()}});

$("#sensitivityRange").addEventListener("input",()=>{
  syncSettingsUI();
  if(speaking){
    clearTimeout(silenceTimer);
    silenceTimer=setTimeout(()=>setSpeaking(false), speechSettings.sensitivity);
  }
});

$("#sharpTriggerToggle").addEventListener("click",()=>{
  speechSettings.sharpSnap = !speechSettings.sharpSnap;
  syncSettingsUI();
  if(speaking){
    setSpeaking(true);
  }
});

$("#voiceLanguage").addEventListener("change",()=>{
  syncSettingsUI();
  if(recognition){
    recognition.lang=speechSettings.language;
    if(document.body.dataset.voiceLoop === "active"){
      clearTimeout(recognitionRestartTimer);
      recognitionRestartTimer=null;
      try{ recognition.stop(); }catch(err){}
    }
  }else if(useWindowsLocalVoice && document.body.dataset.voiceLoop === "active"){
    stopWindowsLocalVoice().then(startWindowsLocalVoice).catch(showLocalVoiceError);
  }
});

$("#settingsApply").addEventListener("click",()=>{
  $("#settingsModal").classList.remove("show");
  $("#settingsModal").setAttribute("aria-hidden", "true");
});

$("#settingsClose").addEventListener("click",()=>{
  $("#settingsModal").classList.remove("show");
  $("#settingsModal").setAttribute("aria-hidden", "true");
});

$("#locationBtn").onclick=requestCurrentLocation;

// Quick actions
$("#browserBtn").onclick=()=>runBackendAction("open-chrome").then(()=>showToast("Opening Chrome with the VOID dashboard.")).catch(error=>showToast(error.message));
$("#notepadBtn").onclick=()=>runBackendAction("open-notepad").then(()=>showToast("Notepad opened.")).catch(error=>showToast(error.message));
$("#notesBtn").onclick=createNote;
$("#screenshotBtn").onclick=()=>runBackendAction("take-screenshot").then(result=>showToast("Screenshot saved: "+result.fileName+" in Pictures / VOID Screenshots.")).catch(error=>showToast(error.message));
$("#musicBtn").onclick=()=>runBackendAction("open-youtube").then(()=>showToast("Opening YouTube in Chrome.")).catch(error=>showToast(error.message));

// Navigation
$$(".nav-item").forEach(btn=>btn.onclick=()=>{
  $$(".nav-item").forEach(x=>x.classList.remove("active"));btn.classList.add("active");
  const panel = btn.dataset.panel;
  const modal = $("#settingsModal");
  if(panel === "settings"){
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  } else {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }
  showToast(btn.querySelector("span").textContent+" selected");
});
$("#scheduleBtn").onclick=()=>showToast("Schedule panel opened.");
$("#filesBtn").onclick=()=>showToast("Recent files panel opened.");
$$(".file-list button").forEach(b=>b.onclick=()=>showToast("File selected: "+b.querySelector("b").textContent));

// ===== VOIDX — confirmed browser cleanup for the last hour =====
$("#voidxBtn").onclick=async()=>{
  const btn = $("#voidxBtn");
  const status = $("#voidxStatus");
  const progress = $("#voidxProgress");
  const bar = $("#voidxBar");
  if(btn.disabled) return;
  btn.disabled = true;
  btn.textContent = "Checking browser…";
  progress.style.display = "block";
  bar.style.width="15%";
  status.textContent="Checking installed browser integration…";
  try{
    const preview=await requestBrowserExtension("PREVIEW_CLEANUP");
  const tabs=Array.isArray(preview.tabsToClose) ? preview.tabsToClose : [];
  const bookmarks=Array.isArray(preview.bookmarksToDelete) ? preview.bookmarksToDelete : [];
  const files=Array.isArray(preview.downloadedFilesToDelete) ? preview.downloadedFilesToDelete : [];
  const itemLines=[
    ...tabs.map(tab=>"TAB: "+tab.title+" — "+tab.url),
    ...bookmarks.map(bookmark=>"BOOKMARK: "+bookmark.title+" — "+bookmark.url),
    ...files.map(file=>"FILE: "+file.filename)
  ];
  const itemSummary=itemLines.length ? "\\n\\nExact tabs, bookmarks, and files:\\n"+itemLines.join("\\n") : "\\n\\nNo recent tabs, bookmarks, or downloaded files matched.";
  const message="Clear this browser profile’s history, download list, cache, cookies, and site data from the last 60 minutes? Cookies may sign you out."+
    "\\n\\nClose "+tabs.length+" tracked tab(s), remove "+bookmarks.length+" bookmark(s) added during the last hour, and permanently delete "+files.length+" completed downloaded file(s)? "+
    "VOID will not scan the whole C: drive."+itemSummary+
    "\\n\\nConfirm only if these exact targets and browser-data categories are what you want removed.";
  if(message.length>12000){
    throw new Error("The cleanup preview is too large to confirm safely. Nothing was deleted; wait for fewer recent items and preview again.");
  }
    if(!window.confirm(message)){
      status.textContent="Cleanup cancelled; no data was changed.";
      return;
    }
    btn.textContent="Cleaning browser…";
    bar.style.width="45%";
    status.textContent="Removing selected browser data for the last 60 minutes…";
    const result=await requestBrowserExtension("RUN_CLEANUP",{previewToken:preview.token,confirmed:true},90000);
    bar.style.width="100%";
    status.textContent="Cleanup complete. Closed "+result.closedTabs+" tab(s), removed "+result.removedBookmarks+" bookmark(s), and deleted "+result.deletedFiles+" downloaded file(s).";
    showToast("Confirmed browser cleanup is complete.");
    $("#response").textContent="VOIDX finished the confirmed cleanup for the last hour.";
  }catch(error){
    status.textContent=error.message;
    showToast(error.message);
  }finally{
    btn.disabled=false;
    btn.innerHTML="⚠  ACTIVATE VOIDX";
  }
};

  </script>
</body>
</html>`;

// Create a Blob and object URL from the combined HTML
const tunedHtml = html.replace(
  '.core.speaking{animation:breathe .8s infinite alternate}',
  '.core.speaking{animation:breathe 1.35s ease-in-out infinite alternate}'
).replace(
  '@keyframes breathe{from{transform:scale(1)}to{transform:scale(1.045)}}',
  '@keyframes breathe{from{transform:scale(1)}to{transform:scale(1.12)}}'
);
const blob = new Blob([tunedHtml], { type: "text/html" });
const url = typeof URL.createObjectURL === "function" ? URL.createObjectURL(blob) : "";

console.log("VOID dashboard blob ready:", url);
export { html, blob, url };
export default tunedHtml;