/**
 * Sidebar Toggle Functionality
 * 
 * Handles sidebar visibility on mobile and tablet devices
 */

(function() {
  'use strict';
  
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSidebar);
  } else {
    initSidebar();
  }
  
  function initSidebar() {
    const sidebar = document.querySelector('.page-sidebar');
    const toggleBtn = document.querySelector('.sidebar-toggle');
    
    if (!sidebar || !toggleBtn) {
      return; // No sidebar on this page
    }
    
    // Create backdrop element
    const backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    document.body.appendChild(backdrop);
    
    // Toggle sidebar visibility
    function toggleSidebar() {
      const isVisible = sidebar.classList.contains('visible');
      
      if (isVisible) {
        closeSidebar();
      } else {
        openSidebar();
      }
    }
    
    function openSidebar() {
      sidebar.classList.add('visible');
      backdrop.classList.add('visible');
      toggleBtn.setAttribute('aria-expanded', 'true');
      
      // Prevent body scroll when sidebar is open on mobile
      if (window.innerWidth <= 1024) {
        document.body.style.overflow = 'hidden';
      }
    }
    
    function closeSidebar() {
      sidebar.classList.remove('visible');
      backdrop.classList.remove('visible');
      toggleBtn.setAttribute('aria-expanded', 'false');
      
      // Restore body scroll
      document.body.style.overflow = '';
    }
    
    // Event listeners
    toggleBtn.addEventListener('click', toggleSidebar);
    backdrop.addEventListener('click', closeSidebar);
    
    // Close sidebar when clicking a link (on mobile)
    const sidebarLinks = sidebar.querySelectorAll('.sidebar-nav a');
    sidebarLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
          closeSidebar();
        }
      });
    });
    
    // Close sidebar on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('visible')) {
        closeSidebar();
      }
    });
    
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        // Close sidebar if resizing to desktop
        if (window.innerWidth > 1024 && sidebar.classList.contains('visible')) {
          closeSidebar();
        }
      }, 250);
    });
    
    // Set initial ARIA attributes
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Toggle sidebar navigation');
  }
})();
