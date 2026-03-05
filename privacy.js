// Privacy page navigation scroll spy
(function() {
  // Get all nav links with their target section IDs
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sectionIds = Array.from(navLinks).map(link => link.getAttribute('href').substring(1));
  
  // Remove initial active class
  document.querySelectorAll('.nav-link.active').forEach(el => el.classList.remove('active'));
  
  function setActive(sectionId) {
    // Remove all active classes
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Add active to matching link
    const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }
  
  function onScroll() {
    // Get all sections and their positions
    let currentSection = sectionIds[0]; // Default to first
    
    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) {
        const rect = section.getBoundingClientRect();
        // Section is considered "active" when its top is at or above 200px from viewport top
        if (rect.top <= 200) {
          currentSection = id;
        }
      }
    }
    
    setActive(currentSection);
  }
  
  // Listen to scroll on window
  window.addEventListener('scroll', onScroll, { passive: true });
  
  // Also listen on document in case that's what's scrolling
  document.addEventListener('scroll', onScroll, { passive: true });
  
  // Run once on load
  onScroll();
  
  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Set active immediately on click
        setActive(targetId);
      }
    });
  });
})();
