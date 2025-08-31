// Home Image Visibility Control
(function() {
  function updateImageVisibility() {
    const body = document.body;
    const hash = window.location.hash;
    
    // Remove all section classes
    body.classList.remove('home-active', 'section-active');
    
    // Show image only on home section or no hash
    if (!hash || hash === '#home') {
      body.classList.add('home-active');
    } else {
      body.classList.add('section-active');
    }
  }
  
  // Update on page load
  document.addEventListener('DOMContentLoaded', updateImageVisibility);
  
  // Update on hash change
  window.addEventListener('hashchange', updateImageVisibility);
  
  // Update on navigation clicks
  document.addEventListener('click', function(e) {
    if (e.target.matches('a[href*="#"]')) {
      setTimeout(updateImageVisibility, 100);
    }
  });
});