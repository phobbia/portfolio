/* ==============================================
   PORTFOLIO MICHELE ARLEO — v.final
   Vanilla JS, zero deps, CF-proof
   ============================================== */

function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function easeOut3(t){return 1-Math.pow(1-t,3);}

function once(el,fn,margin){
  if(!el) return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){fn(e.target);io.unobserve(e.target);}});
  },{rootMargin:margin||'0px 0px -7% 0px',threshold:0.04});
  io.observe(el);
}

function splitToWords(el){
  var html=el.innerHTML;
  var parts=html.split(/(<[^>]+>|\s+)/);
  var out='';
  parts.forEach(function(p){
    if(!p) return;
    if(/^</.test(p)||/^\s+$/.test(p)){out+=p;}
    else{out+='<span class="sw"><span class="sw-i">'+p+'</span></span>';}
  });
  el.innerHTML=out;
  return Array.from(el.querySelectorAll('.sw-i'));
}

function splitToLetters(el){
  var text=el.textContent;
  el.innerHTML='';
  var spans=[];
  text.split('').forEach(function(ch){
    var s=document.createElement('span');
    s.className='ct-letter';
    s.textContent=ch===' '?'\u00a0':ch;
    el.appendChild(s);
    spans.push(s);
  });
  return spans;
}

/* CURSOR */
var cDot=document.getElementById('cur-dot');
var cRing=document.getElementById('cur-ring');
var cmx=innerWidth/2,cmy=innerHeight/2,crx=cmx,cry=cmy;
document.addEventListener('mousemove',function(e){
  cmx=e.clientX;cmy=e.clientY;
  cDot.style.left=cmx+'px';cDot.style.top=cmy+'px';
});
(function cloop(){
  crx+=(cmx-crx)*.1;cry+=(cmy-cry)*.1;
  cRing.style.left=crx+'px';cRing.style.top=cry+'px';
  requestAnimationFrame(cloop);
})();
document.addEventListener('mouseover',function(e){
  var t=e.target;
  if(t.matches('a,.chip,.btn,.sk')){document.body.classList.add('cursor-hover');}
  else{document.body.classList.remove('cursor-hover');}
});

/* SCROLL PROGRESS */
var spbar=document.getElementById('spbar');
window.addEventListener('scroll',function(){
  var p=window.scrollY/(document.body.scrollHeight-innerHeight)*100;
  spbar.style.width=clamp(p,0,100)+'%';
},{passive:true});

/* NAV */
var nav=document.getElementById('nav');
var lastSY=0;
window.addEventListener('scroll',function(){
  var sy=window.scrollY;
  if(sy>lastSY&&sy>100) nav.classList.add('hidden');
  else nav.classList.remove('hidden');
  lastSY=sy;
},{passive:true});

/* =====================
   LOADER
   ==================== */
var lNum=document.getElementById('l-num');
var lName=document.getElementById('l-name');
var lBar=document.getElementById('l-bar');
var lLoader=document.getElementById('loader');
var lLeft=document.querySelector('.ll');
var lRight=document.querySelector('.lr');
var LDUR=2200,lStart=null,lNameShown=false;

function lframe(ts){
  if(!lStart) lStart=ts;
  var raw=clamp((ts-lStart)/LDUR,0,1);
  var ease=easeOut3(raw);
  lNum.textContent=Math.floor(ease*100);
  lBar.style.width=(ease*100)+'%';
  if(ease>.72&&!lNameShown){
    lNameShown=true;
    lName.style.opacity='1';
    lLeft.style.transition='clip-path .65s cubic-bezier(.16,1,.3,1) .05s';
    lRight.style.transition='clip-path .65s cubic-bezier(.16,1,.3,1) .18s';
    lLeft.style.clipPath='inset(0 0 0% 0)';
    lRight.style.clipPath='inset(0 0 0% 0)';
  }
  if(raw<1){
    requestAnimationFrame(lframe);
  } else {
    lNum.textContent='100';
    setTimeout(function(){
      lNum.style.transition='transform .48s cubic-bezier(.4,0,1,1),opacity .42s ease';
      lNum.style.transform='scale(1.22)';
      lNum.style.opacity='0';
      setTimeout(function(){
        lLoader.style.transition='transform .9s cubic-bezier(.76,0,.24,1)';
        lLoader.style.transform='translateY(-100%)';
        setTimeout(boot,880);
      },210);
    },340);
  }
}
requestAnimationFrame(lframe);

/* =====================
   BOOT
   ==================== */
function boot(){
  lLoader.style.display='none';
  nav.style.opacity='1';

  /* email: assembled by JS so no proxy can break it */
  var addr='hello'+'@'+'fiii'+'.'+'co';
  var emVal=document.getElementById('emVal');
  if(emVal) emVal.textContent=addr;
  var emCard=document.querySelector('[data-type="email"]');
  if(emCard) emCard.dataset.href='mai'+'lto:'+addr;

  /* fitText */
  function fitHero(){
    var line=document.getElementById('hLine'); if(!line) return;
    if(!line) return;
    var pad=innerWidth<=768?48:128;
    var avail=innerWidth-pad;
    var lo=20,hi=360,mid;
    var chars=document.querySelectorAll('.hc');
    for(var i=0;i<26;i++){
      mid=(lo+hi)/2;
      chars.forEach(function(c){c.style.fontSize=mid+'px';});
      if(line.scrollWidth<avail) lo=mid; else hi=mid;
    }
    chars.forEach(function(c){c.style.fontSize=lo+'px';});
  }
  fitHero();
  setTimeout(function(){
    document.querySelectorAll('.pin-spacer').forEach(function(ps){
      ps.style.backgroundColor='#b83030';
    });
  },1000);

  /* === FIX: pin-spacer background sync === */
    var pinObs = new MutationObserver(function(){
      var spacers = document.querySelectorAll('.pin-spacer');
      var isViolet = document.body.classList.contains('fest-active');
      spacers.forEach(function(ps){
        ps.style.setProperty('background-color', isViolet ? '#5C45FF' : '#b83030', 'important');
      });
    });
    pinObs.observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['class']});

  /* hero words entrance */
  var hchars=Array.from(document.querySelectorAll('.hc'));
  hchars.forEach(function(ch,i){
    setTimeout(function(){
      ch.style.transition='opacity .5s ease,transform .6s cubic-bezier(.34,1.56,.64,1)';
      ch.style.opacity='1';
      ch.style.transform='translateY(0) rotate(0deg)';
    },60+i*120);
  });
  setTimeout(function(){var _hEye=document.getElementById('hEye'); if(_hEye) _hEye.style.opacity='1';},500);
  setTimeout(function(){document.getElementById('hBot').style.opacity='1';},700);
  setTimeout(function(){
    var sl=document.getElementById('hScrl');
    if(sl){sl.style.transition='height 1.2s cubic-bezier(.25,.46,.45,.94)';sl.style.height='52px';}
  },800);

  /* hero mouse parallax */
  document.addEventListener('mousemove',function(e){
    if(window.scrollY>220) return;
    var ht=document.getElementById('h-title');
    if(!ht) return;
    var xp=(e.clientX/innerWidth-.5),yp=(e.clientY/innerHeight-.5);
    ht.style.transition='transform 2s cubic-bezier(.25,.46,.45,.94)';
    ht.style.transform='translate('+(xp*16)+'px,'+(yp*9)+'px)';
  });

  /* hero scroll scatter */
  var heroEl=document.getElementById('hero');
  var seed=54321;
  function rng(){seed=(seed*1664525+1013904223)&0xffffffff;return(seed>>>0)/4294967295;}
  var dests=hchars.map(function(){
    return{x:(rng()-.5)*innerWidth*1.1,y:(rng()-.5)*innerHeight*.75,r:(rng()-.5)*48,s:rng()*.9+.3};
  });
  window.addEventListener('scroll',function(){
    var p=clamp(window.scrollY/(heroEl.offsetHeight*.68),0,1);
    hchars.forEach(function(ch,i){
      var d=dests[i];
      ch.style.transition='none';
      ch.style.transform='translate('+(d.x*p)+'px,'+(d.y*p)+'px) rotate('+(d.r*p)+'deg) scale('+(1+(d.s-1)*p)+')';
      ch.style.opacity=Math.max(0,1-p*2.4)+'';
    });
    var _hEye2=document.getElementById('hEye'); if(_hEye2) _hEye2.style.opacity=Math.max(0,1-p*4)+'';
  },{passive:true});

  /* =====================
     PHYSICS CHIPS — rigid body engine (Matter.js inspired)
     Corpi rigidi con: rotazione, impulso, angular momentum, sleeping
     ==================== */
  (function initChips(){
    var hero=document.getElementById('hero');
    var chipEls=Array.from(document.querySelectorAll('.chip'));
    if(!chipEls.length) return;

    /* sposta nel hero prima di misurare */
    hero.classList.add('phy');
    chipEls.forEach(function(el){ hero.appendChild(el); });
    void hero.offsetWidth;

    /* ── costanti fisiche ── */
    var G          = 0.48;    /* gravità */
    var AIR_LIN    = 0.992;   /* drag lineare */
    var AIR_ANG    = 0.97;    /* drag angolare */
    var E_GROUND   = 0.28;    /* restituzione pavimento */
    var E_WALL     = 0.22;    /* restituzione pareti */
    var E_CHIP     = 0.38;    /* restituzione chip-chip */
    var FRIC_GND   = 0.68;    /* attrito pavimento */
    var FRIC_CHIP  = 0.55;    /* attrito chip-chip */
    var SLEEP_V    = 0.12;    /* soglia velocità per sleeping */
    var SLEEP_AV   = 0.008;   /* soglia ang.vel per sleeping */
    var SLEEP_N    = 55;      /* frames per addormentarsi */
    var REPEL_R    = 95;
    var REPEL_F    = 5.5;

    var hW = hero.offsetWidth;

    /* ── costruisci corpi rigidi ── */
    var bodies = chipEls.map(function(el, i){
      var w  = el.offsetWidth  || 160;
      var h  = el.offsetHeight || 52;
      /* centro del corpo */
      var maxX = Math.max(0, hW - w - 16);
      var cx = Math.random() * maxX + w/2;
      var cy = -80 - i * 72 - Math.random() * 90;
      /* massa proporzionale all'area, inerzia da rettangolo */
      var mass    = (w * h) * 0.00008;
      var inertia = (mass * (w*w + h*h)) / 12;
      /* z-index random per sovrapposizione visiva */
      var z = Math.floor(Math.random() * chipEls.length) + 1;
      el.style.zIndex = z;
      el.style.left   = (cx - w/2) + 'px';
      el.style.top    = (cy - h/2) + 'px';
      return {
        el: el,
        cx: cx, cy: cy,         /* centro */
        vx: (Math.random()-.5)*2.2,
        vy: Math.random()*.3+.1,
        angle: (Math.random()-.5)*.22,    /* angolo iniziale lieve */
        av: (Math.random()-.5)*.06,       /* angular velocity iniziale */
        w: w, h: h,
        r: h * 0.52,                      /* raggio proxy per pill-shape collision */
        mass: mass,
        invMass: 1/mass,
        inertia: inertia,
        invInertia: 1/inertia,
        sleepTimer: 0, sleeping: false,
        dragging: false, dragOX: 0, dragOY: 0,
        baseZ: z
      };
    });

    /* ── mouse tracking ── */
    var hmx = -9999, hmy = -9999;
    document.addEventListener('mousemove', function(e){
      var r = hero.getBoundingClientRect();
      hmx = e.clientX - r.left;
      hmy = e.clientY - r.top;
    });

    /* ── drag ── */
    chipEls.forEach(function(el, i){
      function startDrag(cx, cy){
        var b = bodies[i];
        b.dragging  = true;
        b.dragOX    = cx - b.cx;
        b.dragOY    = cy - b.cy;
        b.vx = 0; b.vy = 0; b.av = 0;
        b.sleeping  = false;
        el.style.zIndex = '20';
      }
      el.addEventListener('mousedown', function(e){
        var r = hero.getBoundingClientRect();
        startDrag(e.clientX - r.left, e.clientY - r.top);
        e.preventDefault();
      });
      el.addEventListener('touchstart', function(e){
        var t = e.touches[0], r = hero.getBoundingClientRect();
        startDrag(t.clientX - r.left, t.clientY - r.top);
        e.preventDefault();
      },{passive:false});
    });

    var lastDragX = {}, lastDragY = {};
    document.addEventListener('mousemove', function(e){
      bodies.forEach(function(b, i){
        if(!b.dragging) return;
        var r  = hero.getBoundingClientRect();
        var nx = e.clientX - r.left - b.dragOX;
        var ny = e.clientY - r.top  - b.dragOY;
        b.vx = (nx - b.cx) * 0.4;
        b.vy = (ny - b.cy) * 0.4;
        b.cx = nx; b.cy = ny;
        commit(b);
      });
    });
    document.addEventListener('touchmove', function(e){
      bodies.forEach(function(b){
        if(!b.dragging) return;
        var t = e.touches[0], r = hero.getBoundingClientRect();
        var nx = t.clientX - r.left - b.dragOX;
        var ny = t.clientY - r.top  - b.dragOY;
        b.vx = (nx - b.cx) * 0.4;
        b.vy = (ny - b.cy) * 0.4;
        b.cx = nx; b.cy = ny;
        commit(b);
      });
    },{passive:false});
    document.addEventListener('mouseup', function(){
      bodies.forEach(function(b, i){
        if(!b.dragging) return;
        b.dragging = false;
        b.sleeping = false;
        b.av = b.vx * 0.012; /* launch spin dalla velocità di rilascio */
        chipEls[i].style.zIndex = b.baseZ;
      });
    });
    document.addEventListener('touchend', function(){
      bodies.forEach(function(b){
        if(!b.dragging) return;
        b.dragging = false;
        b.sleeping = false;
        b.av = b.vx * 0.012;
      });
    });

    /* ── applica transform al DOM ── */
    function commit(b){
      var left = b.cx - b.w/2;
      var top  = b.cy - b.h/2;
      b.el.style.transform = 'rotate(' + b.angle + 'rad)';
      b.el.style.left = left + 'px';
      b.el.style.top  = top  + 'px';
    }

    /* ── risoluzione collisione chip-chip (impulso fisico) ── */
    function resolveBodyBody(a, b){
      var dx   = b.cx - a.cx;
      var dy   = b.cy - a.cy;
      var dist = Math.sqrt(dx*dx + dy*dy);
      var minD = a.r + b.r;
      if(dist >= minD || dist < 0.001) return;

      var nx = dx/dist, ny = dy/dist;
      /* position correction — evita compenetrazione */
      var pen   = minD - dist;
      var invM  = a.invMass + b.invMass;
      var corrA = pen * a.invMass / invM;
      var corrB = pen * b.invMass / invM;
      a.cx -= nx * corrA;  a.cy -= ny * corrA;
      b.cx += nx * corrB;  b.cy += ny * corrB;

      /* punto di contatto relativo al centro */
      var rax = nx * a.r,  ray = ny * a.r;
      var rbx = -nx * b.r, rby = -ny * b.r;

      /* velocità relativa nel punto di contatto */
      var rvx = (b.vx - b.av * rby) - (a.vx - a.av * ray);
      var rvy = (b.vy + b.av * rbx) - (a.vy + a.av * rax);
      var rvn = rvx*nx + rvy*ny;
      if(rvn > 0) return; /* già in allontanamento */

      /* impulso scalare */
      var e = E_CHIP;
      var angA = (rax*ny - ray*nx); /* cross product r×n */
      var angB = (rbx*ny - rby*nx);
      var denom = invM + angA*angA*a.invInertia + angB*angB*b.invInertia;
      var j = -(1 + e) * rvn / denom;

      /* applica impulso lineare */
      a.vx -= j * a.invMass * nx;
      a.vy -= j * a.invMass * ny;
      b.vx += j * b.invMass * nx;
      b.vy += j * b.invMass * ny;

      /* applica impulso angolare */
      a.av -= j * a.invInertia * angA;
      b.av += j * b.invInertia * angB;

      /* attrito tangenziale semplificato */
      var tx = -ny, ty = nx;
      var rvt = rvx*tx + rvy*ty;
      var jt = -rvt * FRIC_CHIP / denom;
      a.vx -= jt * a.invMass * tx;
      a.vy -= jt * a.invMass * ty;
      b.vx += jt * b.invMass * tx;
      b.vy += jt * b.invMass * ty;
      a.av -= jt * a.invInertia * (rax*ty - ray*tx);
      b.av += jt * b.invInertia * (rbx*ty - rby*tx);

      /* wakeup */
      a.sleeping = false; b.sleeping = false;
      a.sleepTimer = 0;   b.sleepTimer = 0;
    }

    var physOn = true;
    new IntersectionObserver(function(es){
      physOn = es[0].isIntersecting;
    },{threshold:0}).observe(hero);

    function physLoop(){
      if(physOn){
        var fY = hero.offsetHeight;
        var hW = hero.offsetWidth;

        /* sort per y descending: i corpi più in basso si risolvono prima */
        var sorted = bodies.slice().sort(function(a,b){ return b.cy - a.cy; });

        sorted.forEach(function(b){
          if(b.dragging) return;
          if(b.sleeping) return;

          /* ── gravity + air drag ── */
          b.vy += G;
          b.vx *= AIR_LIN; b.vy *= AIR_LIN;
          b.av *= AIR_ANG;

          /* ── mouse repulsion — sveglia anche corpi sleeping vicini ── */
          var mdx = b.cx - hmx, mdy = b.cy - hmy;
          var md  = Math.sqrt(mdx*mdx + mdy*mdy);
          if(md < REPEL_R && md > 1){
            var mf = (REPEL_R - md) / REPEL_R * REPEL_F;
            b.vx += (mdx/md) * mf;
            b.vy += (mdy/md) * mf;
            b.av += (mdx/md) * mf * 0.015 * (Math.random()>.5?1:-1);
            b.sleeping = false; b.sleepTimer = 0;
          }

          /* ── integra posizione e angolo ── */
          b.cx    += b.vx;
          b.cy    += b.vy;
          b.angle += b.av;

          /* ── collision chip-chip ── */
          sorted.forEach(function(o){
            if(o === b || o.dragging) return;
            resolveBodyBody(b, o);
          });

          /* ── floor collision ── */
          var floorY = fY - b.h/2;
          if(b.cy >= floorY){
            b.cy = floorY;
            var normalImpulseY = -(1 + E_GROUND) * b.vy;
            b.vy += normalImpulseY;
            /* attrito pavimento → smorzamento vx + spin */
            var frictionForce = -b.vx * FRIC_GND;
            b.vx += frictionForce;
            b.av += frictionForce * b.invInertia * (b.h * 0.3);
            b.av *= 0.78; /* damping angolare extra al tocco */
          }

          /* ── wall collisions ── */
          var leftX  = b.w/2;
          var rightX = hW - b.w/2;
          if(b.cx < leftX){
            b.cx = leftX;
            b.vx = Math.abs(b.vx) * E_WALL;
            b.av *= 0.82;
          }
          if(b.cx > rightX){
            b.cx = rightX;
            b.vx = -Math.abs(b.vx) * E_WALL;
            b.av *= 0.82;
          }

          /* ── ceiling (non lasciare uscire in alto) ── */
          if(b.cy < b.h/2){ b.cy = b.h/2; b.vy = Math.abs(b.vy)*.2; }

          /* ── sleeping check ── */
          var speed = Math.abs(b.vx) + Math.abs(b.vy);
          if(speed < SLEEP_V && Math.abs(b.av) < SLEEP_AV){
            b.sleepTimer++;
            if(b.sleepTimer >= SLEEP_N){
              b.sleeping  = true;
              b.vx = 0; b.vy = 0; b.av = 0;
            }
          } else {
            b.sleepTimer = 0;
          }

          commit(b);
        });
      }
      requestAnimationFrame(physLoop);
    }
    requestAnimationFrame(physLoop);
  })();

  /* =====================
     SECTION ANIMATIONS
     ==================== */

  /* Statement — sweep + word reveal */
  (function(){
    var block=document.getElementById('stmt-block');
    var section=document.getElementById('statement');
    if(!block) return;
    var allWords=[];
    block.querySelectorAll('.stmt').forEach(function(line){
      splitToWords(line).forEach(function(w){allWords.push(w);});
    });
    once(section,function(){
      document.getElementById('sLbl').classList.add('in');
      /* 1. sweep via wipe */
      setTimeout(function(){ section.classList.add('revealed'); },80);
      /* 2. words stagger after sweep */
      allWords.forEach(function(w,i){
        setTimeout(function(){w.classList.add('in');},320+i*48);
      });
    },'0px 0px -6% 0px');
  })();

  /* Projects — GSAP ScrollTrigger horizontal pin */
  (function(){
    var proj  = document.getElementById('proj');
    var track = document.getElementById('proj-track');
    var cta   = document.getElementById('projCtaWrap');
    if(!proj || !track) return;

    var ptWords = splitToWords(document.getElementById('projTitle'));
    once(proj, function(){
      document.getElementById('projLbl').classList.add('in');
      setTimeout(function(){ document.getElementById('projMeta').classList.add('in'); }, 300);
      ptWords.forEach(function(w,i){ setTimeout(function(){ w.classList.add('in'); }, i*110); });
      Array.from(track.querySelectorAll('.pc')).forEach(function(c,i){
        setTimeout(function(){ c.classList.add('in'); }, 180 + i*100);
      });
      setTimeout(function(){ if(cta) cta.classList.add('in'); }, 900);
    }, '0px 0px -4% 0px');

    if(typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      /* fallback: scroll-drive senza pin */
      var pinY = 0, maxS = 0, pinned = false;
      function calc(){ maxS = track.scrollWidth - innerWidth + 128; }
      calc(); window.addEventListener('resize', calc);
      once(proj, function(){ pinY = proj.getBoundingClientRect().top + window.scrollY; pinned = true; }, '0px 0px -4% 0px');
      window.addEventListener('scroll', function(){
        if(!pinned) return;
        var p = clamp((window.scrollY - pinY) / maxS, 0, 1);
        track.style.transform = 'translateX(' + (-p * maxS) + 'px)';
      }, {passive:true});
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* Calcola quanto dobbiamo scrollare orizzontalmente */
    var getScrollAmt = function(){ return track.scrollWidth - window.innerWidth + 128; };

    gsap.to(track, {
      x: function(){ return -getScrollAmt(); },
      ease: 'none',
      scrollTrigger: {
        trigger: proj,
        pin: true,
        scrub: 1.2,
        end: function(){ return '+=' + getScrollAmt(); },
        invalidateOnRefresh: true,
      }
    });
  })();

  /* About — slide + parallax + counters */
  (function(){
    var aboutEl=document.getElementById('about');
    var aL=document.getElementById('aboutL');
    var aR=document.getElementById('aboutR');
    if(!aboutEl) return;
    var visible=false;
    once(aboutEl,function(){
      visible=true;
      document.getElementById('aboutLbl').classList.add('in');
      aL.classList.add('in');
      setTimeout(function(){aR.classList.add('in');},140);
      aboutEl.querySelectorAll('.sn[data-target]').forEach(function(el){
        var tgt=parseInt(el.getAttribute('data-target'));
        var t0=performance.now(),dur=1100;
        (function tick(ts){
          var p=clamp((ts-t0)/dur,0,1);
          el.textContent=Math.round(easeOut3(p)*tgt)+'+';
          if(p<1) requestAnimationFrame(tick);
          else el.textContent=tgt+'+';
        })(performance.now());
      });
      Array.from(document.querySelectorAll('.sk')).forEach(function(sk,i){
        setTimeout(function(){sk.classList.add('in');},220+i*55);
      });
    });
    /* live parallax: left col moves slower than right col */
    window.addEventListener('scroll',function(){
      if(!visible) return;
      var r=aboutEl.getBoundingClientRect();
      var prog=(innerHeight-r.top)/(innerHeight+r.height);
      if(prog<0||prog>1) return;
      var offset=(prog-.5)*55;
      aL.style.transform='translateX(0) translateY('+(-offset*.6)+'px)';
      aR.style.transform='translateX(0) translateY('+(offset*.9)+'px)';
    },{passive:true});
  })();

  /* Process — flick card deck with GSAP Draggable */
  (function(){
    var procEl=document.getElementById('process');
    if(!procEl) return;

    once(procEl,function(){
      document.getElementById('procLbl').classList.add('in');
      splitToWords(document.getElementById('procTitle')).forEach(function(w,i){
        setTimeout(function(){w.classList.add('in');},i*90);
      });
    },'0px 0px -4% 0px');

    var deck = document.getElementById('procDeck');
    if(!deck) return;
    var cards = Array.from(deck.querySelectorAll('.fcard'));
    var N = cards.length;
    var ROTS = [0, -6, 5, -3.5];
    var OFFSETS = [0, 12, 24, 36];
    var SCALES = [1, 0.94, 0.88, 0.82];
    var topIdx = N - 1;
    var labelEl = document.getElementById('procLabel');
    var descEl = document.getElementById('procDesc');
    var DATA = [
      {t:'ASCOLTO', d:'Ogni progetto inizia con silenzio e ascolto. Capisco prima di disegnare \u2014 perch\u00e9 le domande giuste valgono pi\u00f9 delle risposte veloci.'},
      {t:'STRATEGIA', d:'Il design senza strategia \u00e8 decorazione. Definisco obiettivi, target e metriche prima di aprire Figma.'},
      {t:'DESIGN', d:'Qui il pensiero diventa forma. Sistemi visivi coerenti, interfacce che funzionano, identit\u00e0 che restano impresse.'},
      {t:'LANCIO', d:'Il lavoro non finisce con la consegna. Seguo l\u2019atterraggio, verifico che funzioni davvero, resto disponibile.'}
    ];

    function layCards(){
      cards.forEach(function(c, i){
        var dist = (i - topIdx + N) % N;
        gsap.set(c, {
          x: 0,
          y: OFFSETS[dist] || dist * 12,
          rotation: ROTS[dist] || 0,
          scale: SCALES[dist] || 0.82,
          zIndex: N - dist,
          opacity: dist < 3 ? 1 : 0.3
        });
      });
      updateInfo(topIdx);
    }

    function updateInfo(idx){
      if(!labelEl || !descEl) return;
      gsap.to([labelEl, descEl], {opacity:0, y:10, duration:0.2, ease:'power2.in', onComplete:function(){
        labelEl.textContent = DATA[idx].t;
        descEl.textContent = DATA[idx].d;
        gsap.to([labelEl, descEl], {opacity:1, y:0, duration:0.35, ease:'power2.out'});
      }});
    }

    layCards();

    cards.forEach(function(card){
      Draggable.create(card, {
        type: 'x',
        inertia: true,
        bounds: {minX: -800, maxX: 800, minY: 0, maxY: 0},
        edgeResistance: 0.5,
        onDrag: function(){
          var prog = clamp(Math.abs(this.x) / 200, 0, 1);
          gsap.set(card, {rotation: (this.x > 0 ? 1 : -1) * prog * 15});
        },
        onDragEnd: function(){
          var self = this;
          if(Math.abs(self.endX) > 100){
            var dir = self.endX > 0 ? 1 : -1;
            gsap.to(card, {
              x: dir * innerWidth,
              rotation: dir * 30,
              opacity: 0,
              duration: 0.4,
              ease: 'power2.in',
              onComplete: function(){
                topIdx = (topIdx - 1 + N) % N;
                layCards();
                self.update(true);
              }
            });
          } else {
            gsap.to(card, {
              x: 0, rotation: 0,
              duration: 0.5,
              ease: 'elastic.out(1,0.5)'
            });
          }
        },
        onPress: function(){
          gsap.to(card, {scale: 1.02, duration: 0.15, ease: 'power2.out'});
        },
        onRelease: function(){
          gsap.to(card, {scale: 1, duration: 0.25, ease: 'power2.out'});
        }
      });
    });
  })();

  /* Festival — bg invert + slide */
  (function(){
    var festEl=document.getElementById('festival');
    if(!festEl) return;
    var ftWords=splitToWords(document.getElementById('festTitle'));
    once(festEl,function(){
      document.getElementById('festLbl').classList.add('in');
      document.getElementById('festL').classList.add('in');
      setTimeout(function(){document.getElementById('festR').classList.add('in');},140);
      ftWords.forEach(function(w,i){setTimeout(function(){w.classList.add('in');},120+i*100);});
    });
  })();

  /* Contact — LET'S WORK letters + stacked deck */
  (function(){
    var ctBig = document.getElementById('ctBig');
    if(!ctBig) return;
    var l1 = splitToLetters(document.getElementById('ctLine1'));
    var l2 = splitToLetters(document.getElementById('ctLine2'));
    var all = l1.concat(l2);

    var deck      = document.getElementById('cDeck');
    var deckHint  = document.getElementById('deckHint');
    var deckClose = document.getElementById('deckClose');
    var cards     = deck ? Array.from(deck.querySelectorAll('.cc')) : [];
    var fanned    = false;

    /* fit text to card inner width */
    var INNER_W = 460, MAX_SIZE = 68, MIN_SIZE = 20;
    function fitText(el) {
      var text = el.textContent.trim();
      var tester = document.createElement('span');
      tester.style.cssText = 'font-family:Anton,sans-serif;font-size:'+MAX_SIZE+'px;letter-spacing:-.01em;white-space:nowrap;position:absolute;visibility:hidden;top:-9999px;left:-9999px;';
      tester.textContent = text;
      document.body.appendChild(tester);
      var nw = tester.offsetWidth;
      document.body.removeChild(tester);
      var size = nw <= INNER_W ? MAX_SIZE : Math.max(MIN_SIZE, Math.floor(MAX_SIZE * INNER_W / nw));
      el.style.fontSize = size + 'px';
    }
    cards.forEach(function(c){ fitText(c.querySelector('.cc-value')); });

    function openDeck() {
      fanned = true;
      deck.classList.add('fanned');
      if(deckHint) deckHint.classList.add('hidden');
      if(deckClose) deckClose.classList.add('visible');
    }
    function closeDeck() {
      fanned = false;
      deck.classList.remove('fanned');
      if(deckHint) deckHint.classList.remove('hidden');
      if(deckClose) deckClose.classList.remove('visible');
    }

    if(deck) {
      deck.addEventListener('mouseenter', function(){ if(!fanned) openDeck(); });
      deck.addEventListener('click', function(e){
        if(!fanned){ openDeck(); return; }
        var card = e.target.closest('.cc');
        if(card){ e.stopPropagation(); window.open(card.dataset.href, '_blank'); }
      });
      document.getElementById('contact').addEventListener('click', function(e){
        if(fanned && !e.target.closest('#cDeck')) closeDeck();
      });
      cards.forEach(function(c){
        c.addEventListener('mouseenter', function(){ if(fanned) document.getElementById('cur-ring').style.cssText='width:52px;height:52px;border-color:#0a0907;'; });
        c.addEventListener('mouseleave', function(){ document.getElementById('cur-ring').style.cssText=''; });
      });
    }

    /* animate in on scroll */
    once(ctBig, function(){
      all.forEach(function(sp,i){ setTimeout(function(){ sp.classList.add('in'); }, i*28); });
      if(deck) setTimeout(function(){ deck.classList.add('in'); }, 400);
    });
  })();

  /* Labels fallback */
  document.querySelectorAll('.lbl').forEach(function(el){
    once(el,function(t){t.classList.add('in');});
  });


  /* Festival — image trail on mouse move */
  (function(){
    var festEl = document.getElementById('festival');
    var trailEl = document.getElementById('fest-trail');
    if(!festEl || !trailEl) return;

    var photos = [
      'https://picsum.photos/seed/fest1/480/320',
      'https://picsum.photos/seed/fest2/320/480',
      'https://picsum.photos/seed/fest3/480/320',
      'https://picsum.photos/seed/fest4/480/320',
      'https://picsum.photos/seed/fest5/320/480',
      'https://picsum.photos/seed/fest6/480/320',
      'https://picsum.photos/seed/fest7/480/320',
      'https://picsum.photos/seed/fest8/320/480',
      'https://picsum.photos/seed/fest9/480/320',
      'https://picsum.photos/seed/fest10/480/320',
      'https://picsum.photos/seed/fest11/320/480',
      'https://picsum.photos/seed/fest12/480/320'
    ];

    /* preload */
    photos.forEach(function(src){ var i=new Image(); i.src=src; });

    var lastX=0, lastY=0, idx=0;
    var THRESHOLD = 85;
    var ROTATIONS = [-13,-8,-4,-1,1,4,8,13,-10,6,-6,10];

    festEl.addEventListener('mousemove', function(e){
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      if(Math.sqrt(dx*dx+dy*dy) < THRESHOLD) return;
      lastX = e.clientX; lastY = e.clientY;

      var rect = festEl.getBoundingClientRect();
      var lx = e.clientX - rect.left;
      var ly = e.clientY - rect.top;

      var portrait = (idx % 3 === 1);
      var w = portrait ? 155 + Math.random()*35 : 210 + Math.random()*55;
      var h = portrait ? w * 1.3 : w * 0.68;
      var rot = ROTATIONS[idx % ROTATIONS.length];

      var img = document.createElement('img');
      img.className = 'ft-img';
      img.src = photos[idx % photos.length];
      idx++;

      img.style.cssText = 'width:'+w+'px;height:'+h+'px;left:'+(lx-w/2)+'px;top:'+(ly-h/2)+'px;opacity:1;transform:rotate('+rot+'deg) scale(1.05);transition:none;';
      trailEl.appendChild(img);

      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          img.style.transition = 'opacity .65s ease .1s, transform .75s cubic-bezier(.22,1,.36,1) .1s';
          img.style.opacity = '0';
          img.style.transform = 'rotate('+(rot*.3)+'deg) scale(.5)';
        });
      });

      setTimeout(function(){ if(img.parentNode) img.parentNode.removeChild(img); }, 950);
    });
  })();


  /* Kinetic text */
  (function(){
    var lines = Array.from(document.querySelectorAll('#kinetic .kin-line'));
    if(!lines.length) return;

    lines.forEach(function(l){
      var sticker = l.querySelector('.kin-sticker');
      if(!sticker) return;
      var rx = Math.random() * 80 - 5;
      var ry = -(Math.random() * 80 + 50);
      var rr = (Math.random() * 30 - 15);
      sticker.style.left  = rx + '%';
      sticker.style.top   = ry + 'px';
      sticker.style.setProperty('--sr', rr + 'deg');
    });

    lines.forEach(function(l,i){
      l.querySelector('.kin-inner').style.transitionDelay = (i*0.08)+'s';
    });

    /* Bidirectional: .in quando è in viewport, .out quando esce verso il basso (scroll su) */
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.remove('out');
          e.target.classList.add('in');
        } else {
          /* boundingClientRect.top > 0 = elemento sotto il viewport = non ancora raggiunto
             → rimuovi .in e aggiungi .out così esce nella direzione di provenienza */
          if(e.boundingClientRect.top > 0){
            e.target.classList.remove('in');
            e.target.classList.add('out');
          }
          /* se top < 0 = elemento sopra il viewport = già superato → lascialo com'è */
        }
      });
    }, {threshold:0.15});

    lines.forEach(function(l){ obs.observe(l); });
  })();


  /* ── GSAP init ── */
  if(typeof gsap !== 'undefined'){
    gsap.registerPlugin(ScrollTrigger, Draggable);

    /* ─── PROPOSTA 1: Draggable Fan ─── */
    (function(){
      var stage = document.getElementById('t1Stage');
      if(!stage) return;
      var cards = Array.from(stage.querySelectorAll('.t1-card'));
      var N = cards.length;
      /* fan layout: cards spread in arc from center */
      var spread = 18; /* degrees total spread */
      cards.forEach(function(card, i){
        var rot = -spread/2 + (i/(N-1)) * spread;
        var tx  = (i - (N-1)/2) * 20;
        gsap.set(card, {rotation: rot, x: tx, transformOrigin:'50% 110%'});
      });

      /* GSAP Draggable on each card */
      cards.forEach(function(card, i){
        Draggable.create(card, {
          type:'x,y',
          inertia: true,
          onDragStart: function(){
            gsap.to(card, {scale:1.04, duration:.2, ease:'power2.out'});
            gsap.set(card, {zIndex: 10});
          },
          onDragEnd: function(){
            gsap.to(card, {scale:1, duration:.3, ease:'power2.out'});
            gsap.set(card, {zIndex: i+1});
          }
        });
      });

      /* entry */
      once(document.getElementById('testem-1'), function(){
        var lbl = document.getElementById('t1Lbl');
        var ttl = document.getElementById('t1Title');
        if(lbl) lbl.classList.add('in');
        if(ttl) splitToWords(ttl).forEach(function(w,i){
          setTimeout(function(){ w.classList.add('in'); }, i*60);
        });
        gsap.from(cards, {
          y:80, opacity:0, rotation:0, stagger:.12, duration:.8,
          ease:'back.out(1.4)', delay:.3
        });
      }, '0px 0px -5% 0px');
    })();


  } /* end gsap check */







  /* ─── Alt B: Three.js WebGL + GSAP ScrollTrigger pin ─── */
  /* Lazy load: Three.js si carica solo quando la sezione è vicina al viewport */
  (function(){
    var section = document.getElementById('proj-b');
    var sticky  = document.getElementById('proj-b-sticky');
    if(!section || !sticky) return;

    var _threeLoaded = false;
    new IntersectionObserver(function(es, obs){
      if(es[0].isIntersecting && !_threeLoaded){
        _threeLoaded = true;
        obs.disconnect();
        loadWebGL();
      }
    }, {rootMargin: '600px 0px'}).observe(section);

    function loadWebGL(){
    /* vars accessibili sia dentro che fuori onload */
    var hoveredIdx = -1;
    var planes = [];
    var posX = [];
    var totalW = 0;
    var proxy  = {camX: 0};
    var scene, camera, renderer;

    /* Carica Three.js poi avvia */
    var s3 = document.createElement('script');
    s3.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s3.onload = function(){
      if(!window.THREE || typeof gsap==='undefined' || typeof ScrollTrigger==='undefined') return;
      gsap.registerPlugin(ScrollTrigger);

      var canvas = document.getElementById('proj-b-canvas');
      var nameEl = document.getElementById('proj-b-name');
      var catEl  = document.getElementById('proj-b-cat');
      var cntEl  = document.getElementById('proj-b-count');
      var hintEl = document.getElementById('proj-b-hint');

      var P = [
        {name:'Citypop',       cat:'UX Design',      img:'https://picsum.photos/seed/pa1/480/720'},
        {name:'Artisa Group',  cat:'Web Platform',   img:'https://picsum.photos/seed/pa2/480/720'},
        {name:'Suglio',        cat:'Website',        img:'https://picsum.photos/seed/pa3/480/720'},
        {name:'Interior Be',   cat:'E-Commerce',     img:'https://picsum.photos/seed/pa4/480/720'},
        {name:'Foody App',     cat:'App Concept',    img:'https://picsum.photos/seed/pa5/480/720'},
        {name:'LIFE Festival', cat:'Brand Identity', img:'https://picsum.photos/seed/pa6/480/720'},
        {name:'NTT Dashboard', cat:'UI Design',      img:'https://picsum.photos/seed/pa7/480/720'},
      ];
      var N = P.length;

      var W = sticky.offsetWidth, H = sticky.offsetHeight;

      var renderer = new THREE.WebGLRenderer({canvas:canvas, antialias:true});
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0xb83030, 1);

      var scene  = new THREE.Scene();
      scene.background = new THREE.Color(0xb83030);
      var camera = new THREE.PerspectiveCamera(60, W/H, 0.1, 100);
      camera.position.z = 3.5;

      /* Semplice shader con texture */
      var vS = [
  'varying vec2 vUv;',
  'uniform float uD;',
  'uniform float uAspect;',   /* larghezza/altezza card */
  'void main(){',
  '  vUv = uv;',
  '  vec3 p = position;',
  '  p.x += sin(uv.y*3.14159)*uD*0.22;',
  '  p.y += cos(uv.x*3.14159)*uD*0.09;',
  '  gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0);',
  '}'
].join('');
      var fS = [
  'varying vec2 vUv;',
  'uniform sampler2D uTex;',
  'uniform float uLoaded;',
  'uniform vec3 uFb;',
  'uniform float uHover;',
  'uniform float uAspect;',
  'void main(){',
  '  vec4 t = texture2D(uTex, vUv);',
  '  float vig = 1.0 - distance(vUv, vec2(0.5)) * 0.6;',
  '  vec3 fb = uFb * max(vig, 0.0);',
  '  vec3 col = mix(fb, t.rgb, uLoaded);',
  '  col = mix(col, col * 0.5 + vec3(0.1,0.05,0.01)*0.5, uHover * 0.8);',
  '  gl_FragColor = vec4(col, 1.0);',
  '}'
].join('');

      /* Card sizes portrait, varied */
      var W_SIZES = [1.5, 1.75, 1.35, 1.6, 1.45, 1.7, 1.4];
      var RATIOS  = [1.55, 1.45, 1.65, 1.5, 1.6, 1.48, 1.58];
      var Y_OFF   = [0.18, -0.28, 0.35, -0.12, 0.25, -0.32, 0.1];
      var FB_COLORS = [
        new THREE.Vector3(0.6,0.08,0.08),
        new THREE.Vector3(0.04,0.08,0.25),
        new THREE.Vector3(0.06,0.15,0.04),
        new THREE.Vector3(0.08,0.04,0.22),
        new THREE.Vector3(0.03,0.12,0.07),
        new THREE.Vector3(0.1,0.06,0.36),
        new THREE.Vector3(0.04,0.08,0.2),
      ];

      var GAP = 0.14;
      posX = []; totalW = 0;
      var loader = new THREE.TextureLoader();
      loader.crossOrigin = 'anonymous';

      P.forEach(function(p, i){
        var cw = W_SIZES[i], ch = cw * RATIOS[i];
        var geo = new THREE.PlaneGeometry(cw, ch, 32, 24);
        var mat = new THREE.ShaderMaterial({
          vertexShader: vS, fragmentShader: fS,
          uniforms:{
            uTex:    {value: new THREE.Texture()},
            uD:      {value: 0},
            uLoaded: {value: 0},
            uFb:     {value: FB_COLORS[i]},
            uHover:  {value: 0},
            uAspect: {value: RATIOS[i]},   /* h/w ratio */
          }
        });
        var mesh = new THREE.Mesh(geo, mat);
        var xp = i===0 ? 0 : posX[i-1] + W_SIZES[i-1]/2 + GAP + cw/2;
        posX.push(xp);
        mesh.position.set(xp, Y_OFF[i], 0);
        scene.add(mesh);
        loader.load(p.img, function(tx){
          tx.minFilter = THREE.LinearFilter;
          mat.uniforms.uTex.value = tx;
          mat.uniforms.uLoaded.value = 1;
        });
        planes.push({mat:mat, mesh:mesh, proj:p, x:xp});
      });

      totalW = posX[N-1];

      /* Proxy object che GSAP anima — camera legge da lui */
      var scrollVel = 0, lastCamX = 0;

      /* GSAP ScrollTrigger pin — identico alla sezione principale */
      var scrollAmt = function(){ return totalW * (H / 2.2); };

      gsap.to(proxy, {
        camX: totalW,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.2,
          end: function(){ return '+=' + scrollAmt(); },
          invalidateOnRefresh: true,
          onUpdate: function(self){
            if(hintEl && self.progress > 0.02) hintEl.classList.add('hide');
          }
        }
      });

      /* Resize */
      window.addEventListener('resize', function(){
        W = sticky.offsetWidth; H = sticky.offsetHeight;
        renderer.setSize(W, H);
        camera.aspect = W/H;
        camera.updateProjectionMatrix();
        ScrollTrigger.refresh();
      });

      /* Raycaster + hover */
      var raycaster  = new THREE.Raycaster();
      var mouse      = new THREE.Vector2();
      var hoverLabel     = document.getElementById('pb-hover-label');
      var hoverLabelCat  = document.getElementById('pb-hover-label-cat');
      var hoverLabelName = document.getElementById('pb-hover-label-name');

      window.addEventListener('mousemove', function(e){
        var r = canvas.getBoundingClientRect();
        if(!r.width) return;
        mouse.x = ((e.clientX - r.left) / r.width)  * 2 - 1;
        mouse.y = -((e.clientY - r.top)  / r.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        var hits = raycaster.intersectObjects(scene.children);
        var ni = hits.length ? planes.findIndex(function(p){ return p.mesh === hits[0].object; }) : -1;
        if(ni !== hoveredIdx){
          hoveredIdx = ni;
          if(hoverLabel){
            if(ni >= 0){
              hoverLabelCat.textContent  = P[ni].cat;
              hoverLabelName.textContent = P[ni].name;
              hoverLabel.classList.add('show');
            } else {
              hoverLabel.classList.remove('show');
            }
          }
        }
        if(ni >= 0){ canvas.classList.add('hovering'); } else { canvas.classList.remove('hovering'); }
        if(ni >= 0){
          var sx = e.clientX - r.left;
          var sy = e.clientY - r.top;
          if(hoverLabel){
            hoverLabel.style.left = (sx + 24) + 'px';
            hoverLabel.style.top  = (sy - 90) + 'px';
          }
        }

      });

      canvas.addEventListener('mouseleave', function(){
        if(hoverLabel) hoverLabel.classList.remove('show');
      });

      canvas.addEventListener('click', function(e){
        var r = canvas.getBoundingClientRect();
        mouse.x = ((e.clientX - r.left) / r.width)  * 2 - 1;
        mouse.y = -((e.clientY - r.top)  / r.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        var hits = raycaster.intersectObjects(scene.children);
        if(hits.length){
          var idx = planes.findIndex(function(p){ return p.mesh === hits[0].object; });
          if(idx >= 0){
            var slug = P[idx].name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            window.location.hash = 'project-' + slug;
          }
        }
      });

      /* Animate loop */
      (function animate(){
        requestAnimationFrame(animate);
        scrollVel = Math.abs(proxy.camX - lastCamX);
        lastCamX  = proxy.camX;
        camera.position.x = proxy.camX;

        /* which card is centered */
        var ci = 0, minD = Infinity;
        posX.forEach(function(x, i){
          var d = Math.abs(x - proxy.camX);
          if(d < minD){ minD=d; ci=i; }
        });

        /* distort velocity + hover glow */
        planes.forEach(function(pl, i){
          pl.mat.uniforms.uD.value += (scrollVel*2.8 - pl.mat.uniforms.uD.value)*0.1;
          var targetHov = (hoveredIdx===i) ? 1.0 : 0.0;
          pl.mat.uniforms.uHover.value += (targetHov - pl.mat.uniforms.uHover.value)*0.08;
        });

        /* update label */
        if(nameEl && catEl){
          var p = P[ci];
          if(nameEl.dataset.last !== p.name){
            nameEl.dataset.last = p.name;
            nameEl.classList.remove('show'); catEl.classList.remove('show');
            setTimeout(function(){
              nameEl.textContent = p.name;
              catEl.textContent  = p.cat;
              nameEl.classList.add('show'); catEl.classList.add('show');
            }, 100);
          }
        }
        if(cntEl) cntEl.textContent = (ci+1<10?'0':'')+(ci+1);

        renderer.render(scene, camera);
      })();
    };
    document.head.appendChild(s3);
    } /* end loadWebGL */
  })();


  /* ─── Alt C: Scroll-triggered reveal ─── */
  (function(){
    var items = Array.from(document.querySelectorAll('.pc3-item'));
    if(!items.length) return;

    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.style.transition = 'opacity .7s ease, transform .8s cubic-bezier(.16,1,.3,1)';
          e.target.style.opacity = '1';
          e.target.style.transform = 'none';
          /* clip reveal */
          setTimeout(function(){
            e.target.classList.add('revealed');
          }, 200);
          obs.unobserve(e.target);
        }
      });
    }, {threshold: 0.15, rootMargin:'0px 0px -5% 0px'});

    items.forEach(function(item){ obs.observe(item); });
  })();



  (function(){
    var el=document.getElementById('festival');
    if(!el) return;
    new IntersectionObserver(function(es){
      var e=es[0];
      if(e.isIntersecting){
        document.body.classList.add('fest-active');
      } else {
        if(e.boundingClientRect.top > 0){
          document.body.classList.remove('fest-active');
        }
      }
    },{threshold:0.3}).observe(el);
  })();



  /* Card flip — removed, now using flick deck */

  /* Marquee — scroll driven, no auto-animation */
  (function(){
    var t1=document.getElementById('mq1t');
    var t2=document.getElementById('mq2t');
    if(!t1||!t2) return;

    /* posizione iniziale centrata: parte da -25% così sembra un nastro continuo */
    var pos1=-t1.scrollWidth*0.25;
    var pos2=-t2.scrollWidth*0.25;
    var lastSY=window.scrollY;
    var vel=0;
    var raf=null;

    t1.style.transform='translateX('+pos1+'px)';
    t2.style.transform='translateX('+pos2+'px)';

    function loop(){
      /* decelerazione inerziale */
      vel*=0.88;
      pos1+=vel*0.55;
      pos2-=vel*0.55; /* fascia 2 direzione opposta */

      /* loop infinito: quando supera metà del contenuto, ripristina */
      var half1=t1.scrollWidth/2;
      var half2=t2.scrollWidth/2;
      if(pos1<-half1) pos1+=half1;
      if(pos1>0) pos1-=half1;
      if(pos2<-half2) pos2+=half2;
      if(pos2>0) pos2-=half2;

      t1.style.transform='translateX('+pos1+'px)';
      t2.style.transform='translateX('+pos2+'px)';

      if(Math.abs(vel)>0.05) raf=requestAnimationFrame(loop);
      else raf=null;
    }

    window.addEventListener('scroll',function(){
      var sy=window.scrollY;
         var delta=sy-lastSY;
      lastSY=sy;
      vel+= delta*0.6;

      if(!raf) raf=requestAnimationFrame(loop);
    },{passive:true});
  })();

  /* ── Section separator: move out of overflow:hidden parents ── */
  (function(){
    var seps = Array.from(document.querySelectorAll('.section-sep'));
    seps.forEach(function(sep){
      var parent = sep.parentElement;
      if(parent && parent.nextSibling){
        parent.parentNode.insertBefore(sep, parent.nextSibling);
      } else if(parent){
        parent.parentNode.appendChild(sep);
      }
    });
  })();

  /* ── Section separator: scroll reveal (one-shot, like .pc cards) ── */
  (function(){
    var seps = document.querySelectorAll('.section-sep');
    if(!seps.length) return;
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      });
    }, {threshold:0.04, rootMargin:'0px 0px -7% 0px'});
    seps.forEach(function(s){ obs.observe(s); });
  })();

  /* ── Section separator: magnetic hover ── */
  (function(){
    var seps = document.querySelectorAll('.section-sep');
    if(!seps.length || window.matchMedia('(hover:none)').matches) return;
    var PULL = 22;       /* max displacement in px */
    var ROT  = 8;        /* max rotation in deg */
    var EASE = 0.12;     /* lerp speed toward target */
    var SNAP = 0.08;     /* lerp speed back to rest */

    seps.forEach(function(sep){
      var svg = sep.querySelector('svg');
      if(!svg) return;
      var tx = 0, ty = 0, tr = 0;    /* current */
      var gx = 0, gy = 0, gr = 0;    /* target */
      var hovering = false;
      var raf = null;

      function tick(){
        var spd = hovering ? EASE : SNAP;
        tx += (gx - tx) * spd;
        ty += (gy - ty) * spd;
        tr += (gr - tr) * spd;
        /* stop when close enough */
        if(!hovering && Math.abs(tx) < 0.15 && Math.abs(ty) < 0.15 && Math.abs(tr) < 0.05){
          tx = 0; ty = 0; tr = 0;
          svg.style.transform = sep.classList.contains('in') ? 'translateY(0)' : 'translateY(50px)';
          raf = null;
          return;
        }
        svg.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) rotate(' + tr.toFixed(2) + 'deg)';
        raf = requestAnimationFrame(tick);
      }

      svg.addEventListener('mouseenter', function(){ hovering = true; });
      svg.addEventListener('mouseleave', function(){
        hovering = false;
        gx = 0; gy = 0; gr = 0;
        /* restore CSS transition for the snap-back */
        setTimeout(function(){
          svg.style.transition = 'opacity .65s ease, transform .7s cubic-bezier(.16,1,.3,1)';
        }, 50);
        if(!raf) raf = requestAnimationFrame(tick);
      });
      svg.addEventListener('mousemove', function(e){
        var rect = svg.getBoundingClientRect();
        var cx = rect.left + rect.width * 0.5;
        var cy = rect.top + rect.height * 0.5;
        var dx = (e.clientX - cx) / (rect.width * 0.5);   /* -1..1 */
        var dy = (e.clientY - cy) / (rect.height * 0.5);
        gx = dx * PULL;
        gy = dy * PULL;
        gr = dx * ROT;
        /* disable CSS transition while magnetic is driving */
        svg.style.transition = 'none';
        if(!raf) raf = requestAnimationFrame(tick);
      });
    });
  })();

  /* ── Cursor trail — pixel grid, mix-blend-mode overlay ── */
  (function(){
    var canvas = document.getElementById('cursor-trail');
    if(!canvas || window.matchMedia('(hover:none)').matches) return;
    canvas.style.mixBlendMode = 'overlay';
    var ctx = canvas.getContext('2d');
    var W, H;
    var CELL = 48;            /* pixel size */
    var GAP  = 2;             /* gap between cells */
    var STEP = CELL + GAP;
    var cols, rows;
    var grid;                 /* flat Float32Array: alpha per cell */
    var mx = -9999, my = -9999;
    var RADIUS = 65;          /* activation radius in px */
    var FADE   = 0.045;       /* fade per frame — fast trail */
    var raf;

    function resize(){
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
      cols = Math.ceil(W / STEP) + 1;
      rows = Math.ceil(H / STEP) + 1;
      grid = new Float32Array(cols * rows);
    }
    resize();
    window.addEventListener('resize', resize);

    document.addEventListener('mousemove', function(e){
      mx = e.clientX;
      my = e.clientY;
      var cCol = Math.floor(mx / STEP);
      var cRow = Math.floor(my / STEP);
      var r = Math.ceil(RADIUS / STEP);
      for(var dy = -r; dy <= r; dy++){
        for(var dx = -r; dx <= r; dx++){
          var c = cCol + dx;
          var rw = cRow + dy;
          if(c < 0 || c >= cols || rw < 0 || rw >= rows) continue;
          var cx = c * STEP + CELL * 0.5;
          var cy = rw * STEP + CELL * 0.5;
          var distSq = (mx - cx) * (mx - cx) + (my - cy) * (my - cy);
          if(distSq < RADIUS * RADIUS){
            var idx = rw * cols + c;
            var strength = 1 - Math.sqrt(distSq) / RADIUS;
            if(strength > grid[idx]){
              grid[idx] = strength;
            }
          }
        }
      }
      if(!raf) raf = requestAnimationFrame(loop);
    });

    function loop(){
      ctx.clearRect(0, 0, W, H);
      var anyAlive = false;
      for(var i = 0, len = cols * rows; i < len; i++){
        if(grid[i] <= 0) continue;
        anyAlive = true;
        var c = i % cols;
        var r = (i - c) / cols;
        var a = grid[i] * 0.7;
        ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
        ctx.fillRect(c * STEP, r * STEP, CELL, CELL);
        grid[i] -= FADE;
        if(grid[i] < 0) grid[i] = 0;
      }
      if(anyAlive) raf = requestAnimationFrame(loop);
      else raf = null;
    }
  })();

} /* end boot() */
