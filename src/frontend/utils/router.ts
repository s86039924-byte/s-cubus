/**
 * Simple Navigation Helper
 * Just handles active navigation states
 */

class SimpleRouter {
  private static instance: SimpleRouter;

  private constructor() {}

  public static getInstance(): SimpleRouter {
    if (!SimpleRouter.instance) {
      SimpleRouter.instance = new SimpleRouter();
    }
    return SimpleRouter.instance;
  }

  public initialize(): void {
    this.updateActiveNavigation();
  }

  public navigate(path: string): void {
    window.location.href = path;
  }

  private updateActiveNavigation(): void {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('[data-nav-link]');
    
    navLinks.forEach(link => {
      const linkElement = link as HTMLElement;
      const linkPath = linkElement.getAttribute('href') || '';
      
      if (linkPath === currentPath || (currentPath === '/' && linkPath === '/home')) {
        linkElement.classList.add('active');
      } else {
        linkElement.classList.remove('active');
      }
    });
  }
}

export const router = SimpleRouter.getInstance();