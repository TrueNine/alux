export interface MagpieMiddlewareOptions {
  enabled?: boolean;
  models?: string | string[];
  agents?: string | string[];
  inject_instructions?: boolean;
  instructions?: string;
  [key: string]: unknown;
}
export interface MagpieMiddlewareContext {
  model?: unknown;
  agent?: unknown;
  options?: MagpieMiddlewareOptions;
  [key: string]: unknown;
}
export declare function matchesPattern(name: unknown, pattern: unknown): boolean;
export declare function inScope(body?: unknown, ctx?: MagpieMiddlewareContext | null): boolean;
export declare function onRequest<T>(body: T, ctx?: MagpieMiddlewareContext | null): T;
declare const _default: {
  onRequest: typeof onRequest;
};
export { _default as default };