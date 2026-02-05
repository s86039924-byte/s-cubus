/**
 * Simple Component Registry
 * Basic component management
 */

type ComponentConstructor = new (element: HTMLElement) => any;

class ComponentRegistry {
  private static instance: ComponentRegistry;
  private components: Map<string, ComponentConstructor> = new Map();

  private constructor() {}

  public static getInstance(): ComponentRegistry {
    if (!ComponentRegistry.instance) {
      ComponentRegistry.instance = new ComponentRegistry();
    }
    return ComponentRegistry.instance;
  }

  public register(name: string, constructor: ComponentConstructor): void {
    this.components.set(name, constructor);
    console.log(`📦 Registered component: ${name}`);
  }

  public initialize(name: string, element: HTMLElement): void {
    const Constructor = this.components.get(name);
    if (Constructor) {
      try {
        const instance = new Constructor(element);
        if (instance.init) {
          instance.init();
        }
        console.log(`✅ Initialized component: ${name}`);
      } catch (error) {
        console.error(`❌ Failed to initialize component ${name}:`, error);
      }
    }
  }
}

export const componentRegistry = ComponentRegistry.getInstance();