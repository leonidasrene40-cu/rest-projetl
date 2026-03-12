/* ============================================
   BURGERLEO - MAIN JAVASCRIPT
   Fonctionnalités responsive et interactives
   ============================================ */

// ============ MENU MOBILE ============
document.addEventListener('DOMContentLoaded', function() {
  
  // Toggle menu mobile
  const navLinksBtn = document.querySelector('.nav-logo');
  const navLinks = document.getElementById('navLinks');
  
  if (navLinksBtn) {
    navLinksBtn.addEventListener('click', function() {
      if (window.innerWidth < 768) {
        navLinks.classList.toggle('active');
      }
    });
  }
  
  // Fermer le menu au clic sur un lien
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      if (window.innerWidth < 768) {
        navLinks.classList.remove('active');
      }
    });
  });
  
  // Marquer le lien actif
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navItems.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
  
  // ============ MENU TABS ============
  const tabButtons = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('.menu-card');
  
  if (tabButtons.length > 0) {
    tabButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const selectedTab = this.getAttribute('data-tab');
        
        // Mettre à jour les boutons actifs
        tabButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Filtrer les cartes
        menuCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (category === selectedTab) {
            card.style.display = 'block';
            setTimeout(() => card.style.opacity = '1', 10);
          } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
          }
        });
      });
    });
  }
  
  // ============ BOUTONS AJOUTER ============
  const addButtons = document.querySelectorAll('.btn-add, .btn-add-sm');
  addButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Effet visuel
      const originalText = this.innerHTML;
      this.innerHTML = '<i class="fa-solid fa-check"></i> Ajouté';
      this.style.background = '#2d8a4e';
      
      setTimeout(() => {
        this.innerHTML = originalText;
        this.style.background = '';
      }, 1500);
      
      // En pratique, ici on enverrait l'article au panier
      console.log('Article ajouté au panier');
    });
  });
  
  // ============ FORMULAIRE DE CONTACT ============
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const submitBtn = this.querySelector('.btn-form-submit');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner"></i> Envoi...';
      
      // Simuler l'envoi
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message envoyé !';
        submitBtn.style.background = '#2d8a4e';
        
        // Réinitialiser le formulaire
        setTimeout(() => {
          contactForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
        }, 2000);
      }, 1500);
    });
  }
  
  // ============ SCROLL SMOOTH ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
  
  // ============ ANIMATION AU SCROLL ============
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.menu-card, .combo-card, .promo-big-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
  });
});

// ============ FONCTIONS UTILES ============

function formatPrice(price) {
  return new Intl.NumberFormat('fr-HT', {
    style: 'currency',
    currency: 'HTG'
  }).format(price);
}

function addToCart(itemName, price) {
  console.log(`${itemName} (${formatPrice(price)}) ajouté au panier`);
  // À intégrer avec un système de panier réel
}

// ============ RESPONSIVE ADAPTATIONS ============

function handleResponsive() {
  const width = window.innerWidth;
  
  if (width < 768) {
    // Mobile
    document.body.classList.add('is-mobile');
    document.body.classList.remove('is-tablet', 'is-desktop');
  } else if (width < 992) {
    // Tablet
    document.body.classList.add('is-tablet');
    document.body.classList.remove('is-mobile', 'is-desktop');
  } else {
    // Desktop
    document.body.classList.add('is-desktop');
    document.body.classList.remove('is-mobile', 'is-tablet');
  }
}

// Appeler au chargement et au redimensionnement
handleResponsive();
window.addEventListener('resize', handleResponsive);

// ============ LAZY LOADING IMAGES ============

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });
  
  document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
}

// ============ INIT ============

console.log('BurgerLeo - Site chargé avec succès ✓');
