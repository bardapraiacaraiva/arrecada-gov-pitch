// Global navigation — hamburger menu for mobile
(function(){
  var path = location.pathname;
  var pages = [
    {href:'/index.html', label:'Projeto', also:['/','']},
    {href:'/receitas-municipais.html', label:'87+ Receitas'},
    {href:'/go-to-market.html', label:'Modelo IMA'},
    {href:'/pacote-starter.html', label:'Pacote Starter', gold:true},
    {href:'/valuation.html', label:'Valuation'}
  ];

  function isCurrent(p){
    if(path===p.href) return true;
    if(p.also){for(var i=0;i<p.also.length;i++){if(path===p.also[i])return true;}}
    return false;
  }

  var desktopLinks = '';
  var mobileLinks = '';
  pages.forEach(function(p){
    var activeCls = isCurrent(p) ? ' nav-active' : '';
    var goldStyle = p.gold ? ' style="color:#D4A843;font-weight:700"' : '';
    desktopLinks += '<li><a href="'+p.href+'" class="nav-link'+activeCls+'"'+goldStyle+'>'+p.label+'</a></li>';
    mobileLinks += '<a href="'+p.href+'" class="mob-link'+activeCls+'"'+goldStyle+'>'+p.label+'</a>';
  });

  var nav = document.querySelector('nav');
  if(!nav) return;

  // Nav bar content
  nav.innerHTML =
    '<div class="nav-bar">' +
      '<div class="logo">ARRECADA<span>.GOV</span></div>' +
      '<ul class="nav-desktop">' + desktopLinks + '</ul>' +
      '<button class="ham" id="hamBtn" aria-label="Menu">' +
        '<span></span><span></span><span></span>' +
      '</button>' +
    '</div>';

  // Mobile menu OUTSIDE nav-bar, appended to body
  var overlay = document.createElement('div');
  overlay.id = 'mobOverlay';
  overlay.className = 'mob-overlay';
  overlay.innerHTML = '<div class="mob-panel" id="mobPanel">' + mobileLinks + '</div>';
  document.body.appendChild(overlay);

  // Styles
  var s = document.createElement('style');
  s.textContent = [
    // Nav bar
    'nav{position:fixed;top:0;left:0;right:0;z-index:1000;background:rgba(10,15,13,.95);backdrop-filter:blur(20px);border-bottom:1px solid #1E3028;}',
    '.nav-bar{max-width:1300px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;height:64px;padding:0 2rem;}',
    '.logo{font-weight:800;font-size:1.3rem;color:#52B788;white-space:nowrap;}',
    '.logo span{color:#D4A843;}',

    // Desktop links
    '.nav-desktop{list-style:none;display:flex;gap:1.5rem;margin:0;padding:0;}',
    '.nav-link{color:#8FA89A;text-decoration:none;font-size:.85rem;font-weight:500;transition:color .2s;}',
    '.nav-link:hover,.nav-link.nav-active{color:#52B788;}',

    // Hamburger button
    '.ham{display:none;background:none;border:none;cursor:pointer;padding:10px;flex-direction:column;justify-content:center;gap:5px;z-index:1100;}',
    '.ham span{display:block;width:24px;height:2.5px;background:#8FA89A;border-radius:2px;transition:all .3s ease;}',
    '.ham.open span:nth-child(1){transform:rotate(45deg) translate(5px,5px);background:#52B788;}',
    '.ham.open span:nth-child(2){opacity:0;}',
    '.ham.open span:nth-child(3){transform:rotate(-45deg) translate(5px,-5px);background:#52B788;}',

    // Mobile overlay
    '.mob-overlay{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.5);z-index:1050;display:none;opacity:0;transition:opacity .3s;}',
    '.mob-overlay.open{display:block;opacity:1;}',

    // Mobile panel
    '.mob-panel{position:fixed;top:64px;right:0;width:280px;max-width:85vw;bottom:0;background:#0D1410;border-left:1px solid #1E3028;padding:1.5rem 0;z-index:1060;transform:translateX(100%);transition:transform .3s ease;overflow-y:auto;}',
    '.mob-overlay.open .mob-panel{transform:translateX(0);}',
    '.mob-link{display:block;padding:1rem 2rem;color:#8FA89A;text-decoration:none;font-size:1.05rem;font-weight:500;border-bottom:1px solid #1E3028;transition:all .2s;}',
    '.mob-link:last-child{border:none;}',
    '.mob-link:hover,.mob-link.nav-active{color:#52B788;background:rgba(82,183,136,.06);padding-left:2.5rem;}',

    // Responsive
    '@media(max-width:900px){.nav-desktop{display:none !important;}.ham{display:flex;}}',
  ].join('\n');
  document.head.appendChild(s);

  // Toggle
  var btn = document.getElementById('hamBtn');
  var ov = document.getElementById('mobOverlay');

  btn.addEventListener('click', function(e){
    e.stopPropagation();
    btn.classList.toggle('open');
    ov.classList.toggle('open');
  });

  // Close on overlay click (outside panel)
  ov.addEventListener('click', function(e){
    if(e.target === ov){
      btn.classList.remove('open');
      ov.classList.remove('open');
    }
  });

  // Close on link click
  document.querySelectorAll('.mob-link').forEach(function(a){
    a.addEventListener('click', function(){
      btn.classList.remove('open');
      ov.classList.remove('open');
    });
  });
})();
