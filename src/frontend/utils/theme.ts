/**
 * Simple Theme Manager
 * Basic theme switching functionality
 */

export type Theme = 'light' | 'dark';

class ThemeManager {
  private static instance: ThemeManager;
  private currentTheme: Theme = 'light';

  private constructor() {
    this.initializeTheme();
  }

  public static getInstance(): ThemeManager {
    if (!ThemeManager.instance) {
      ThemeManager.instance = new ThemeManager();
    }
    return ThemeManager.instance;
  }

  private initializeTheme(): void {
    const savedTheme = localStorage.getItem('s-cubus-theme') as Theme;
    if (savedTheme && ['light', 'dark'].includes(savedTheme)) {
      this.currentTheme = savedTheme;
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.currentTheme = prefersDark ? 'dark' : 'light';
    }
    this.applyTheme();
  }

  public toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme();
    this.saveTheme();
    this.notifyThemeChange();
  }

  public setTheme(theme: Theme): void {
    this.currentTheme = theme;
    this.applyTheme();
    this.saveTheme();
    this.notifyThemeChange();
  }

  public getTheme(): Theme {
    return this.currentTheme;
  }

  private applyTheme(): void {
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    
    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      const color = this.currentTheme === 'dark' ? '#1a1a1a' : '#370b3b';
      metaThemeColor.setAttribute('content', color);
    }
  }

  private saveTheme(): void {
    localStorage.setItem('s-cubus-theme', this.currentTheme);
  }

  private notifyThemeChange(): void {
    // Dispatch custom event for components that need to react to theme changes
    const event = new CustomEvent('themechange', {
      detail: { theme: this.currentTheme }
    });
    document.dispatchEvent(event);
  }

  public getConfig() {
    return {
      theme: this.currentTheme,
      effectiveTheme: this.currentTheme
    };
  }

  public addListener(callback: (config: any) => void): () => void {
    const handler = (event: CustomEvent) => {
      callback({ theme: event.detail.theme, effectiveTheme: event.detail.theme });
    };
    
    document.addEventListener('themechange', handler as EventListener);
    
    // Return cleanup function
    return () => {
      document.removeEventListener('themechange', handler as EventListener);
    };
  }

  public getEffectiveThemeValue(): Theme {
    return this.currentTheme;
  }
}

export const themeManager = ThemeManager.getInstance();