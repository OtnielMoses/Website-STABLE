/**
 * AuthNavigationManager - OOP Class untuk mengelola navigasi antar halaman Auth
 */
class AuthNavigationManager {
  constructor() {
    this.pages = {
      signin: 'Sign In.html',
      signup: 'Sign Up.html'
    };
    this.init();
  }

  /**
   * Inisialisasi event listeners
   */
  init() {
    this.attachEventListeners();
  }

  /**
   * Attach event listeners ke elemen navigasi
   */
  attachEventListeners() {
    // Tombol "Create an account" di halaman Sign In
    const createAccountLinks = document.querySelectorAll('[data-nav="signup"]');
    createAccountLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavigation(e, 'signup'));
    });

    // Tombol "Sign in" di halaman Sign Up
    const signInLinks = document.querySelectorAll('[data-nav="signin"]');
    signInLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavigation(e, 'signin'));
    });
  }

  /**
   * Handle navigasi ke halaman tertentu
   * @param {Event} event - Event object
   * @param {string} page - Nama halaman tujuan ('signin' atau 'signup')
   */
  handleNavigation(event, page) {
    event.preventDefault();
    
    if (this.pages.hasOwnProperty(page)) {
      this.navigateTo(page);
    } else {
      console.error(`Halaman '${page}' tidak ditemukan`);
    }
  }

  /**
   * Navigasi ke halaman tertentu
   * @param {string} page - Nama halaman
   */
  navigateTo(page) {
    const url = this.pages[page];
    
    // Menggunakan smooth scroll effect
    window.location.href = url;
  }

  /**
   * Mendapatkan nama halaman saat ini
   * @returns {string} Nama halaman
   */
  getCurrentPage() {
    const filename = window.location.pathname.split('/').pop();
    
    if (filename.includes('Sign In')) {
      return 'signin';
    } else if (filename.includes('Sign Up')) {
      return 'signup';
    }
    return null;
  }

  /**
   * Method untuk navigasi dengan animasi (opsional)
   * @param {string} page - Nama halaman
   */
  navigateWithAnimation(page) {
    const duration = 300; // ms
    document.body.style.opacity = '1';
    
    setTimeout(() => {
      document.body.style.transition = `opacity ${duration}ms ease-out`;
      document.body.style.opacity = '0';
    }, 0);

    setTimeout(() => {
      this.navigateTo(page);
    }, duration);
  }
}

/**
 * Inisialisasi manager setelah DOM siap
 */
document.addEventListener('DOMContentLoaded', () => {
  new AuthNavigationManager();
});

/**
 * AuthNavigationManager - OOP Class untuk mengelola navigasi antar halaman Auth
 */
class AuthNavigationManager {
  constructor() {
    this.pages = {
      signin: 'Sign In.html',
      signup: 'Sign Up.html'
    };
    this.init();
  }

  /**
   * Inisialisasi event listeners
   */
  init() {
    this.attachEventListeners();
  }

  /**
   * Attach event listeners ke elemen navigasi
   */
  attachEventListeners() {
    // Tombol "Create an account" di halaman Sign In
    const createAccountLinks = document.querySelectorAll('[data-nav="signup"]');
    createAccountLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavigation(e, 'signup'));
    });

    // Tombol "Sign in" di halaman Sign Up
    const signInLinks = document.querySelectorAll('[data-nav="signin"]');
    signInLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavigation(e, 'signin'));
    });
  }

  /**
   * Handle navigasi ke halaman tertentu
   * @param {Event} event - Event object
   * @param {string} page - Nama halaman tujuan ('signin' atau 'signup')
   */
  handleNavigation(event, page) {
    event.preventDefault();
    
    if (this.pages.hasOwnProperty(page)) {
      this.navigateTo(page);
    } else {
      console.error(`Halaman '${page}' tidak ditemukan`);
    }
  }

  /**
   * Navigasi ke halaman tertentu
   * @param {string} page - Nama halaman
   */
  navigateTo(page) {
    const url = this.pages[page];
    
    // Menggunakan smooth scroll effect
    window.location.href = url;
  }

  /**
   * Mendapatkan nama halaman saat ini
   * @returns {string} Nama halaman
   */
  getCurrentPage() {
    const filename = window.location.pathname.split('/').pop();
    
    if (filename.includes('Sign In')) {
      return 'signin';
    } else if (filename.includes('Sign Up')) {
      return 'signup';
    }
    return null;
  }

  /**
   * Method untuk navigasi dengan animasi (opsional)
   * @param {string} page - Nama halaman
   */
  navigateWithAnimation(page) {
    const duration = 300; // ms
    document.body.style.opacity = '1';
    
    setTimeout(() => {
      document.body.style.transition = `opacity ${duration}ms ease-out`;
      document.body.style.opacity = '0';
    }, 0);

    setTimeout(() => {
      this.navigateTo(page);
    }, duration);
  }
}

/**
 * Inisialisasi manager setelah DOM siap
 */
document.addEventListener('DOMContentLoaded', () => {
  new AuthNavigationManager();
});
