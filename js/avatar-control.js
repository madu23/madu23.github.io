// Custom JavaScript to control Avatar visibility based on current section
$(function() {
  "use strict";

  // Function to check current active section and toggle avatar visibility
  function toggleAvatarVisibility() {
    const avatar = document.getElementById('avatar');
    const content = document.querySelector('.content');
    const header = document.querySelector('.header');
    
    if (!avatar) return;

    // Get all menu links to check which section is active
    const menuLinks = document.querySelectorAll('.menu__link');
    let isHomeActive = false;

    // Check if home section is active
    menuLinks.forEach(link => {
      if (link.classList.contains('active') && link.getAttribute('href').includes('#home')) {
        isHomeActive = true;
      }
    });

    // Toggle avatar visibility based on active section
    if (isHomeActive) {
      // Hide avatar on home page
      avatar.classList.add('hide-on-home');
      avatar.classList.remove('show-on-other-pages');
      if (content) content.classList.add('avatar-hidden');
      if (header) header.classList.add('avatar-hidden');
    } else {
      // Show avatar on other pages
      avatar.classList.remove('hide-on-home');
      avatar.classList.add('show-on-other-pages');
      if (content) content.classList.remove('avatar-hidden');
      if (header) header.classList.remove('avatar-hidden');
    }
  }

  // Initial check when page loads
  setTimeout(toggleAvatarVisibility, 100);

  // Listen for scroll events to detect section changes
  let scrollTimeout;
  $(window).on('scroll', function() {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(toggleAvatarVisibility, 50);
  });

  // Listen for navigation clicks
  $('.menu__link').on('click', function() {
    setTimeout(toggleAvatarVisibility, 100);
  });

  // Alternative method using Intersection Observer for better performance
  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          const avatar = document.getElementById('avatar');
          const content = document.querySelector('.content');
          const header = document.querySelector('.header');
          
          if (!avatar) return;

          if (sectionId === 'home') {
            // Hide avatar on home section
            avatar.classList.add('hide-on-home');
            avatar.classList.remove('show-on-other-pages');
            if (content) content.classList.add('avatar-hidden');
            if (header) header.classList.add('avatar-hidden');
          } else {
            // Show avatar on other sections
            avatar.classList.remove('hide-on-home');
            avatar.classList.add('show-on-other-pages');
            if (content) content.classList.remove('avatar-hidden');
            if (header) header.classList.remove('avatar-hidden');
          }
        }
      });
    }, observerOptions);

    // Observe all sections
    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }
});