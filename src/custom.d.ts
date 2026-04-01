declare module '*.css';

declare module 'react' {
  export function useState<S>(initialState: S | (() => S)): [S, (newState: S) => void];
  export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function useRef<T>(initialValue: T | null): { current: T | null };
  export const Component: any;
  export const StrictMode: any;
  export type ReactNode = any;
  export type FC<P = {}> = any;
  export type KeyboardEvent<T = any> = any;
  export type ChangeEvent<T = any> = any;

  const React: any;
  export default React;
}

declare module 'react-dom/client' {
  export function createRoot(container: any): any;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
