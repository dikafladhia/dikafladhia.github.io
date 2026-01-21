/**
 * Enhanced Dark Mode Toggle with System Preference Detection
 */

class DarkModeManager {
    constructor() {
      this.themeToggle = document.getElementById('theme-toggle');
      this.themeIcon = this.themeToggle?.querySelector('i');
      this.init();
    }
  
    init() {
      // Check for saved theme or system preference
      const savedTheme = localStorage.getItem('theme');
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      let initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
      this.setTheme(initialTheme);
  
      // Listen for system theme changes
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
          this.setTheme(e.matches ? 'dark' : 'light');
        }
      });
  
      // Toggle button click
      if (this.themeToggle) {
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
      }
    }
  
    setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
      
      if (this.themeIcon) {
        if (theme === 'dark') {
          this.themeIcon.classList.remove('bi-sun-fill');
          this.themeIcon.classList.add('bi-moon-fill');
        } else {
          this.themeIcon.classList.remove('bi-moon-fill');
          this.themeIcon.classList.add('bi-sun-fill');
        }
      }
      
      // Dispatch custom event for other components
      document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    }
  
    toggleTheme() {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      this.setTheme(newTheme);
    }
  }
  
  // Initialize when DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    new DarkModeManager();
  });