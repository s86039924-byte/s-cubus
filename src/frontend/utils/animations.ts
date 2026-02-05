/**
 * Simple Animation Stubs
 * Placeholder functions for removed animation utilities
 */

export function fadeIn(element: HTMLElement): void {
  element.style.opacity = '1';
}

export function slideInFromLeft(element: HTMLElement): void {
  element.style.transform = 'translateX(0)';
}

export function slideInFromRight(element: HTMLElement): void {
  element.style.transform = 'translateX(0)';
}

export function scaleIn(element: HTMLElement): void {
  element.style.transform = 'scale(1)';
}

export function animateCounters(container: HTMLElement): void {
  // Simple counter animation stub
  const counters = container.querySelectorAll('[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count') || '0');
    counter.textContent = target.toString();
  });
}