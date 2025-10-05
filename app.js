(function(){
  // Inject navbar
  var nav = document.getElementById('nav-container');
  if(nav){
    fetch('nav.html', { cache: 'no-store' })
      .then(function(r){ return r.text(); })
      .then(function(html){ nav.innerHTML = html; })
      .catch(function(err){ console.error('Failed to load nav:', err); });
  }

  // Inject footer
  var footer = document.getElementById('footer-container');
  if(footer){
    fetch('footer.html', { cache: 'no-store' })
      .then(function(r){ return r.text(); })
      .then(function(html){ footer.innerHTML = html; })
      .catch(function(err){ console.error('Failed to load footer:', err); });
  }
})();

