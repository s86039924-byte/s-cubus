/**
 * Simple Base Component
 * Basic component functionality
 */

export class BaseComponent {
  protected element: HTMLElement;

  constructor(element: HTMLElement) {
    this.element = element;
  }

  public init(): void {
    // Override in child classes
  }

  public destroy(): void {
    // Override in child classes
  }

  protected querySelector<T extends HTMLElement = HTMLElement>(selector: string): T | null {
    return this.element.querySelector<T>(selector);
  }

  protected querySelectorAll<T extends HTMLElement = HTMLElement>(selector: string): NodeListOf<T> {
    return this.element.querySelectorAll<T>(selector);
  }

  protected addClass(className: string): void {
    this.element.classList.add(className);
  }

  protected removeClass(className: string): void {
    this.element.classList.remove(className);
  }

  protected toggleClass(className: string, force?: boolean): boolean {
    return this.element.classList.toggle(className, force);
  }

  protected addEventListener(
    element: HTMLElement | Document | Window,
    event: string,
    handler: EventListener
  ): void {
    element.addEventListener(event, handler);
  }

  protected handleError(error: Error, context: string): void {
    console.error(`Error in ${this.constructor.name} (${context}):`, error);
  }
}