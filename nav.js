// Global navigation — hamburger menu for mobile
(function(){
  // Determine current page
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

  // Build nav HTML
  var linksHtml = '';
  pages.forEach(function(p){
    var cls = isCurrent(p) ? ' class="active"' : '';
    var style = p.gold ? ' style="color:#D4A843;font-weight:700"' : '';
    linksHtml += '<li><a href="'+p.href+'"'+cls+style+'>'+p.label+'</a></li>';
  });

  // Inject nav
  var nav = document.querySelector('nav');
  if(!nav) return;
  nav.innerHTML = '<div class="nav-inner">' +
    '<div class="logo">ARRECADA<span>.GOV</span></div>' +
    '<ul class="nav-links">' + linksHtml + '</ul>' +
    '<button class="hamburger" aria-label="Menu" onclick="toggleMenu()">'+
      '<span></span><span></span><span></span>'+
    '</button>' +
    '<div class="mobile-menu" id="mobileMenu">' +
      '<ul>' + linksHtml + '</ul>' +
    '</div>' +
  '</div>';

  // Inject styles
  var style = document.createElement('style');
  style.textContent = [
    '.hamburger{display:none;background:none;border:none;cursor:pointer;padding:8px;flex-direction:column;gap:5px;z-index:200;}',
    '.hamburger span{display:block;width:24px;height:2px;background:#8FA89A;border-radius:2px;transition:all .3s;}',
    '.hamburger.open span:nth-child(1){transform:rotate(45deg) translate(5px,5px);}',
    '.hamburger.open span:nth-child(2){opacity:0;}',
    '.hamburger.open span:nth-child(3){transform:rotate(-45deg) translate(5px,-5px);}',
    '.mobile-menu{display:none;position:fixed;top:64px;left:0;right:0;background:rgba(10,15,13,.98);backdrop-filter:blur(20px);border-bottom:1px solid #1E3028;padding:1rem 2rem 2rem;z-index:150;max-height:calc(100vh - 64px);overflow-y:auto;}',
    '.mobile-menu.open{display:block;animation:slideDown .25s ease;}',
    '.mobile-menu ul{list-style:none;padding:0;margin:0;}',
    '.mobile-menu li{border-bottom:1px solid #1E3028;}',
    '.mobile-menu li:last-child{border:none;}',
    '.mobile-menu a{display:block;padding:1rem 0;color:#8FA89A;text-decoration:none;font-size:1rem;font-weight:500;transition:color .2s;}',
    '.mobile-menu a:hover,.mobile-menu a.active{color:#52B788;}',
    '@keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}',
    '@media(max-width:900px){',
    '  .nav-links{display:none !important;}',
    '  .hamburger{display:flex;}',
    '}',
    '@media(min-width:901px){',
    '  .mobile-menu{display:none !important;}',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  // Toggle function
  window.toggleMenu = function(){
    var menu = document.getElementById('mobileMenu');
    var btn = document.querySelector('.hamburger');
    menu.classList.toggle('open');
    btn.classList.toggle('open');
  };

  // Close on link click
  document.querySelectorAll('.mobile-menu a').forEach(function(a){
    a.addEventListener('click', function(){
      document.getElementById('mobileMenu').classList.remove('open');
      document.querySelector('.hamburger').classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', function(e){
    var menu = document.getElementById('mobileMenu');
    var btn = document.querySelector('.hamburger');
    if(menu && menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)){
      menu.classList.remove('open');
      btn.classList.remove('open');
    }
  });
})();
