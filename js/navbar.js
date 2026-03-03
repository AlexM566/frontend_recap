// ═══ NAVBAR BEHAVIOR ═══

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');

  // Active page highlighting
  const currentPage = window.location.pathname.split('/').pop();
  
  // Remove all active classes first
  document.querySelectorAll('.nav-link, .dd-item').forEach(link => {
    link.classList.remove('active');
  });
  
  // Add active class to current page link in dropdown
  const currentDropdownLink = document.querySelector(`.dd-item[href="${currentPage}"]`);
  if (currentDropdownLink) {
    currentDropdownLink.classList.add('active');
    
    // Also add active to parent nav-link
    const parentNavItem = currentDropdownLink.closest('.nav-item');
    if (parentNavItem) {
      const parentNavLink = parentNavItem.querySelector('.nav-link');
      if (parentNavLink) {
        parentNavLink.classList.add('active');
      }
    }
  }

  // Scroll effect
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile toggle
  if (toggle) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      const spans = toggle.querySelectorAll('span');
      if (menu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(3px, 3px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(3px, -3px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  // Mobile dropdown toggle
  if (window.innerWidth <= 768) {
    document.querySelectorAll('.nav-item').forEach(item => {
      const link = item.querySelector('.nav-link');
      const dropdown = item.querySelector('.nav-dropdown');
      if (dropdown && link) {
        link.addEventListener('click', (e) => {
          if (window.innerWidth <= 768) {
            e.preventDefault();
            item.classList.toggle('open');
          }
        });
      }
    });
  }
});
