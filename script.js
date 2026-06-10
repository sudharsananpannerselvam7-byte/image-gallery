/* Premium Image Gallery - Interactive Application Logic */

// Curated 52 high-resolution Unsplash image assets across Nature, Technology, Animals, and Travel
const IMAGE_DATA = [
  // Nature (13)
  { id: 1, title: 'Yosemite Mountain Valley', category: 'Nature', src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80', alt: 'Yosemite valley reflections' },
  { id: 2, title: 'Mystic Forest Path', category: 'Nature', src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80', alt: 'Sun rays through forest trees' },
  { id: 3, title: 'Ethereal Forest Cascades', category: 'Nature', src: 'https://images.unsplash.com/photo-1432406186174-2b24f4a66a1e?auto=format&fit=crop&w=800&q=80', alt: 'Waterfalls deep in lush forest' },
  { id: 4, title: 'Sunset Coastline Horizon', category: 'Nature', src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', alt: 'Golden sunset over tropical beach' },
  { id: 5, title: 'Warm Autumn Forest', category: 'Nature', src: 'https://images.unsplash.com/photo-1506104340244-4522bbc97e12?auto=format&fit=crop&w=800&q=80', alt: 'Orange and yellow autumn trees' },
  { id: 6, title: 'Saharan Sand Dunes', category: 'Nature', src: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80', alt: 'Desert sand waves at sunrise' },
  { id: 7, title: 'Alpine Peak Sunrise', category: 'Nature', src: 'https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&q=80', alt: 'Snowy mountains glowing at sunset' },
  { id: 8, title: 'Aurora Borealis', category: 'Nature', src: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=800&q=80', alt: 'Green northern lights over cabin' },
  { id: 9, title: 'Mirror Lake Reflections', category: 'Nature', src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80', alt: 'Scenic lake surrounded by mountains' },
  { id: 10, title: 'Lavender Field Sunrise', category: 'Nature', src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', alt: 'Sun rays illuminating lavender fields' },
  { id: 11, title: 'Deep Ocean Swells', category: 'Nature', src: 'https://images.unsplash.com/photo-1505118380757-99295b31f36b?auto=format&fit=crop&w=800&q=80', alt: 'Drone view of crystal clear deep ocean' },
  { id: 12, title: 'Stellar Night Sky', category: 'Nature', src: 'https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?auto=format&fit=crop&w=800&q=80', alt: 'Beautiful night sky full of stars' },
  { id: 13, title: 'Canyon Stream Flow', category: 'Nature', src: 'https://images.unsplash.com/photo-1472214222541-d510753a4907?auto=format&fit=crop&w=800&q=80', alt: 'Beautiful rocky valley with green fields' },

  // Technology (13)
  { id: 14, title: 'Developer Coding Interface', category: 'Technology', src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80', alt: 'Computer screen showing lines of code' },
  { id: 15, title: 'Retro Hardware Setup', category: 'Technology', src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80', alt: 'Vintage PC monitor and mechanical keyboard' },
  { id: 16, title: 'Cyberpunk Command Station', category: 'Technology', src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80', alt: 'Gamer keyboard with neon pink backlighting' },
  { id: 17, title: 'Virtual Reality Headset', category: 'Technology', src: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=800&q=80', alt: 'Standalone VR headset on desk' },
  { id: 18, title: 'Silicon Microchip CPU', category: 'Technology', src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', alt: 'Microchip circuit motherboard close-up' },
  { id: 19, title: 'Automated Robot Arm', category: 'Technology', src: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80', alt: 'Industrial robotic arm assembly' },
  { id: 20, title: 'Server Rack Infrastructure', category: 'Technology', src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80', alt: 'Cloud server room blinking blue lights' },
  { id: 21, title: 'Cyber Security Encryption', category: 'Technology', src: 'https://images.unsplash.com/photo-1526374965328-7f66d40751cc?auto=format&fit=crop&w=800&q=80', alt: 'Green matrix binary code screen' },
  { id: 22, title: 'Minimal Creator Workspace', category: 'Technology', src: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80', alt: 'Modern sleek laptop sitting on office desk' },
  { id: 23, title: 'Digital Analytics Hub', category: 'Technology', src: 'https://images.unsplash.com/photo-1504384308090-c894fd241d81?auto=format&fit=crop&w=800&q=80', alt: 'Graphs and chart interfaces on monitors' },
  { id: 24, title: 'Motherboard Circuits', category: 'Technology', src: 'https://images.unsplash.com/photo-1601972599720-36938d4ecd31?auto=format&fit=crop&w=800&q=80', alt: 'Solder joints on a circuit board' },
  { id: 25, title: 'Smart Voice Assistant', category: 'Technology', src: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80', alt: 'Intelligent speaker glowing at night' },
  { id: 26, title: 'Neon Coding Workspace', category: 'Technology', src: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80', alt: 'Work station glowing with RGB stripes' },

  // Animals (13)
  { id: 27, title: 'Red Fox Portrait', category: 'Animals', src: 'https://images.unsplash.com/photo-1474511320721-9a6ee3efd5bb?auto=format&fit=crop&w=800&q=80', alt: 'Fluffy red fox standing in field' },
  { id: 28, title: 'Curious Golden Retriever', category: 'Animals', src: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80', alt: 'Golden Retriever puppy looking up' },
  { id: 29, title: 'Sea Turtle Marine Life', category: 'Animals', src: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=800&q=80', alt: 'Loggerhead turtle gliding in ocean' },
  { id: 30, title: 'Savanna Lion King', category: 'Animals', src: 'https://images.unsplash.com/photo-1508722007890-d6b7c3e3e6f2?auto=format&fit=crop&w=800&q=80', alt: 'Male lion roar portrait' },
  { id: 31, title: 'Snowy Owl Eyes', category: 'Animals', src: 'https://images.unsplash.com/photo-1548247738-f99335878476?auto=format&fit=crop&w=800&q=80', alt: 'Snowy white owl staring forward' },
  { id: 32, title: 'African Elephant Closeup', category: 'Animals', src: 'https://images.unsplash.com/photo-1509205477838-a534e83441f8?auto=format&fit=crop&w=800&q=80', alt: 'Elephant trunk and face wrinkles' },
  { id: 33, title: 'Giant Panda Bamboo', category: 'Animals', src: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80', alt: 'Giant panda sitting and chewing bamboo' },
  { id: 34, title: 'Bengal Tiger Stalking', category: 'Animals', src: 'https://images.unsplash.com/photo-1517331156700-3c241d2b4b8d?auto=format&fit=crop&w=800&q=80', alt: 'Siberian tiger walking in forest' },
  { id: 35, title: 'Scarlet Macaw Parrot', category: 'Animals', src: 'https://images.unsplash.com/photo-1552728089-57bdde30ebd3?auto=format&fit=crop&w=800&q=80', alt: 'Vibrant red macaw parrot looking close' },
  { id: 36, title: 'Forest Buck Portrait', category: 'Animals', src: 'https://images.unsplash.com/photo-1507666405895-422efe53f0c2?auto=format&fit=crop&w=800&q=80', alt: 'Deer with antlers standing in morning fog' },
  { id: 37, title: 'Antarctic Penguins', category: 'Animals', src: 'https://images.unsplash.com/photo-1515379052-11276000d074?auto=format&fit=crop&w=800&q=80', alt: 'Emperor penguins on snowy surface' },
  { id: 38, title: 'Majestic Arctic Wolf', category: 'Animals', src: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=800&q=80', alt: 'Arctic white wolf facing screen' },
  { id: 39, title: 'Leopard Tree Rest', category: 'Animals', src: 'https://images.unsplash.com/photo-1490718720475-30150d24d033?auto=format&fit=crop&w=800&q=80', alt: 'Spotted leopard lying relaxed on branch' },

  // Travel (13)
  { id: 40, title: 'Eiffel Tower Nightscape', category: 'Travel', src: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80', alt: 'Eiffel Tower glowing gold in Paris' },
  { id: 41, title: 'Venice Canal Gondola', category: 'Travel', src: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80', alt: 'Gondola navigating through Venetian canals' },
  { id: 42, title: 'Cappadocia Hot Balloons', category: 'Travel', src: 'https://images.unsplash.com/photo-1503220317861-dbfe97df526d?auto=format&fit=crop&w=800&q=80', alt: 'Hot air balloons flying at sunrise' },
  { id: 43, title: 'Santorini Dome Sunset', category: 'Travel', src: 'https://images.unsplash.com/photo-1506197603052-3b68c8159659?auto=format&fit=crop&w=800&q=80', alt: 'Iconic white and blue churches in Greece' },
  { id: 44, title: 'Grand Canyon Route 66', category: 'Travel', src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8df0?auto=format&fit=crop&w=800&q=80', alt: 'Adventure jeep traveling down desert road' },
  { id: 45, title: 'Kyoto Yasaka Pagoda', category: 'Travel', src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80', alt: 'Traditional Japanese temple street in Kyoto' },
  { id: 46, title: 'Taj Mahal Monument', category: 'Travel', src: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80', alt: 'Taj Mahal reflecting on front pool' },
  { id: 47, title: 'Bernina Express Alpine', category: 'Travel', src: 'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=800&q=80', alt: 'Red Swiss train on stone bridge in snowy mountains' },
  { id: 48, title: 'Brooklyn Bridge Sunset', category: 'Travel', src: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80', alt: 'Brooklyn bridge suspension arches over water' },
  { id: 49, title: 'Bali Tropical Villa', category: 'Travel', src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', alt: 'Lush tropical swimming pool in Bali' },
  { id: 50, title: 'Icelandic Black Sand Beach', category: 'Travel', src: 'https://images.unsplash.com/photo-1504893524553-ac55fce698be?auto=format&fit=crop&w=800&q=80', alt: 'Foggy black beach with basalt rock shapes' },
  { id: 51, title: 'Colosseum Archways', category: 'Travel', src: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80', alt: 'Rome Colosseum illuminated at night' },
  { id: 52, title: 'Corcovado Rio View', category: 'Travel', src: 'https://images.unsplash.com/photo-1516306580629-468a6e7fdfe0?auto=format&fit=crop&w=800&q=80', alt: 'Christ the Redeemer mountain in Rio de Janeiro' }
];

document.addEventListener('DOMContentLoaded', () => {
  // DOM References
  const root = document.documentElement;
  const navbar = document.getElementById('navbar');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const searchTrigger = document.getElementById('search-trigger');
  const galleryGrid = document.getElementById('gallery-grid');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const themeToggle = document.getElementById('theme-toggle');
  
  // Navigation & Menu References
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Lightbox References
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCategory = document.getElementById('lightbox-category');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  
  // Filter pill references
  const filterBtns = document.querySelectorAll('.filter-btn');
  const footerFilterLinks = document.querySelectorAll('.filter-link');
  const newsletterForm = document.getElementById('newsletter-form');

  // Application State
  let activeFilter = 'all';
  let searchQuery = '';
  const itemsPerPage = 12;
  let currentPage = 0;
  let currentFilteredList = [];
  let visibleCardsList = [];
  let activeLightboxIndex = 0;

  /* ==========================================
     THEME CONTROLLER (localStorage cache)
     ========================================== */
  const initTheme = () => {
    const cachedTheme = localStorage.getItem('pg-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Default to dark theme unless user explicitly chose light or OS prefers light without previous choice
    if (cachedTheme === 'light' || (!cachedTheme && !prefersDark)) {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  };

  const toggleTheme = () => {
    root.classList.toggle('light');
    const isLight = root.classList.contains('light');
    localStorage.setItem('pg-theme', isLight ? 'light' : 'dark');
  };

  themeToggle.addEventListener('click', toggleTheme);
  initTheme();

  /* ==========================================
     STICKY HEADER & NAVIGATION INDICATOR
     ========================================== */
  const checkNavbarSticky = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', checkNavbarSticky);
  checkNavbarSticky();

  // Highlight navigation link on scroll
  const sections = document.querySelectorAll('section[id]');
  const handleScrollSpy = () => {
    const scrollPos = window.scrollY + varHeightCheck();
    
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-sec') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  const varHeightCheck = () => {
    return navbar.offsetHeight + 40;
  };

  window.addEventListener('scroll', handleScrollSpy);

  /* ==========================================
     MOBILE NAVIGATION DRAWER
     ========================================== */
  const toggleMobileNav = () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Disable body scroll when menu is active
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const closeMobileNav = () => {
    mobileToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  };

  mobileToggle.addEventListener('click', toggleMobileNav);

  // Close mobile navigation drawer on link click
  document.querySelectorAll('.smooth-scroll').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileNav();
      
      const targetId = link.getAttribute('href');
      const targetSec = document.querySelector(targetId);
      if (targetSec) {
        const offsetPosition = targetSec.offsetTop - navbar.offsetHeight + 10;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Focus search trigger
  searchTrigger.addEventListener('click', () => {
    const controlsSec = document.getElementById('controls-section');
    if (controlsSec) {
      const offsetPos = controlsSec.offsetTop - navbar.offsetHeight + 10;
      window.scrollTo({ top: offsetPos, behavior: 'smooth' });
      setTimeout(() => searchInput.focus(), 600);
    }
  });

  /* ==========================================
     FLOATING BACKGROUND BLOBS PARALLAX
     ========================================== */
  const blobs = document.querySelectorAll('.blob');
  window.addEventListener('scroll', () => {
    const depth = window.scrollY * 0.15;
    blobs.forEach((blob, index) => {
      const factor = (index + 1) * 0.2;
      blob.style.transform = `translateY(${depth * factor}px)`;
    });
  });

  /* ==========================================
     INTERSECTION OBSERVER ANIMATION REVEALS
     ========================================== */
  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        animationObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  const attachScrollObserver = () => {
    document.querySelectorAll('.scroll-reveal, .fade-in-up').forEach(el => {
      animationObserver.observe(el);
    });
  };

  /* ==========================================
     GALLERY RENDERING PIPELINE
     ========================================== */
  
  // Compile list based on search and filters
  const filterAndSearchDataset = () => {
    const query = searchQuery.trim().toLowerCase();
    
    currentFilteredList = IMAGE_DATA.filter(item => {
      const matchCat = activeFilter === 'all' || item.category.toLowerCase() === activeFilter;
      const matchQuery = !query || 
                         item.title.toLowerCase().includes(query) || 
                         item.category.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });
  };

  // Generate Image Card Markup
  const buildCardDOMElement = (item, index) => {
    const card = document.createElement('div');
    card.className = 'card-item scroll-reveal';
    card.setAttribute('data-index', index);
    
    card.innerHTML = `
      <img loading="lazy" src="${item.src}" alt="${item.alt}">
      <div class="card-overlay"></div>
      <div class="card-meta">
        <div class="card-meta-text">
          <span class="badge">${item.category}</span>
          <h3 class="card-title">${item.title}</h3>
        </div>
        <button class="view-btn" aria-label="Preview image">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
        </button>
      </div>
    `;

    // Click events
    card.addEventListener('click', () => {
      openLightbox(index);
    });

    const viewBtn = card.querySelector('.view-btn');
    viewBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(index);
    });

    return card;
  };

  // Reset and Render from scratch
  const resetGalleryLayout = () => {
    galleryGrid.innerHTML = '';
    currentPage = 0;
    filterAndSearchDataset();
    renderNextBatch();
  };

  // Append next batch of items
  const renderNextBatch = () => {
    const startIndex = currentPage * itemsPerPage;
    const batch = currentFilteredList.slice(startIndex, startIndex + itemsPerPage);
    
    if (batch.length === 0 && currentPage === 0) {
      // Show empty state
      galleryGrid.innerHTML = `
        <div class="gallery-empty-state" style="grid-column: 1 / -1; padding: 4rem 2rem; text-align: center; color: var(--text-sub);">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem; opacity: 0.5;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <p style="font-size: 1.15rem; font-weight: 500;">No images match your search</p>
          <p style="font-size: 0.95rem; margin-top: 0.3rem;">Try checking your spelling or adjusting filters.</p>
        </div>
      `;
      loadMoreBtn.style.display = 'none';
      return;
    }

    batch.forEach((item, index) => {
      const actualIndex = startIndex + index;
      const card = buildCardDOMElement(item, actualIndex);
      galleryGrid.appendChild(card);
    });

    currentPage++;
    attachScrollObserver();

    // Check pagination status
    const loadedCount = galleryGrid.querySelectorAll('.card-item').length;
    if (loadedCount >= currentFilteredList.length) {
      loadMoreBtn.disabled = true;
      loadMoreBtn.querySelector('span').textContent = 'All Images Loaded';
      loadMoreBtn.classList.add('disabled');
    } else {
      loadMoreBtn.disabled = false;
      loadMoreBtn.querySelector('span').textContent = 'Load More Images';
      loadMoreBtn.classList.remove('disabled');
      loadMoreBtn.style.display = 'inline-flex';
    }
  };

  loadMoreBtn.addEventListener('click', renderNextBatch);

  /* ==========================================
     CATEGORIES AND SEARCH EVENT LISTENERS
     ========================================== */

  // Pill Category click handler
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      activeFilter = btn.getAttribute('data-filter');
      resetGalleryLayout();
    });
  });

  // Footer navigation quick filtering
  footerFilterLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = link.getAttribute('data-filter');
      
      // Select corresponding pill filter
      const correspondingPill = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
      if (correspondingPill) {
        correspondingPill.click();
      }
    });
  });

  // Real-time Search inputs
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    
    // Toggle clear button
    if (searchQuery.length > 0) {
      searchClear.style.display = 'block';
    } else {
      searchClear.style.display = 'none';
    }
    
    resetGalleryLayout();
  });

  // Clear search input
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    searchClear.style.display = 'none';
    searchInput.focus();
    resetGalleryLayout();
  });

  /* ==========================================
     LIGHTBOX PREVIEW CONTROLS
     ========================================== */
  const openLightbox = (index) => {
    activeLightboxIndex = index;
    const item = currentFilteredList[activeLightboxIndex];
    if (!item) return;

    // Reset image classes to handle transition fade
    lbImg.classList.remove('loaded');
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    
    lbTitle.textContent = item.title;
    lbCategory.textContent = item.category;

    // Add loaded listener to start scale-in transition
    lbImg.onload = () => {
      lbImg.classList.add('loaded');
    };

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const showNextLightboxImage = () => {
    if (currentFilteredList.length === 0) return;
    activeLightboxIndex = (activeLightboxIndex + 1) % currentFilteredList.length;
    openLightbox(activeLightboxIndex);
  };

  const showPrevLightboxImage = () => {
    if (currentFilteredList.length === 0) return;
    activeLightboxIndex = (activeLightboxIndex - 1 + currentFilteredList.length) % currentFilteredList.length;
    openLightbox(activeLightboxIndex);
  };

  lbClose.addEventListener('click', closeLightbox);
  lbNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showNextLightboxImage();
  });
  lbPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showPrevLightboxImage();
  });

  // Backdrop close click listener
  document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeLightbox);
  });

  // Keyboard Navigation Events
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      showNextLightboxImage();
    } else if (e.key === 'ArrowLeft') {
      showPrevLightboxImage();
    }
  });

  /* ==========================================
     NEWSLETTER SUBMIT BEHAVIOR
     ========================================== */
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input');
      const email = emailInput.value;
      
      // Visual feedback toast or alert
      alert(`Thank you for subscribing! We've sent an confirmation email to ${email}.`);
      emailInput.value = '';
    });
  }

  /* ==========================================
     INITIAL PIPELINE LOAD
     ========================================== */
  resetGalleryLayout();
  attachScrollObserver();
});
