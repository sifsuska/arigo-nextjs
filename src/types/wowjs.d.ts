declare module "wowjs" {
  /** Options accepted by the WOW constructor. */
  interface WowOptions {
    boxClass?: string;
    animateClass?: string;
    offset?: number;
    mobile?: boolean;
    live?: boolean;
    callback?: (box: HTMLElement) => void;
    scrollContainer?: string | null;
    resetAnimation?: boolean;
    animateIn?: string;
    animateOut?: string;
    dataAnimation?: string;
  }

  interface WowInstance {
    init(): void;
    sync(): void;
    box(selector?: string): void;
  }

  interface WowConstructor {
    new (options?: WowOptions): WowInstance;
  }

  const WOW: { WOW: WowConstructor };
  export default WOW;
}
