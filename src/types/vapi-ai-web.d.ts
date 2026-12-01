/**
 * Ambient fallback for the optional `@vapi-ai/web` peer dependency.
 *
 * Why: NativeDialer loads Vapi web-calling lazily at runtime, but the
 * laptop npm registry intermittently blocks this package (see
 * HANDOFF v0.67.27 — the LeadG build was done on Hetzner because of
 * it). Without declarations the Next build fails type-checking on the
 * dynamic import even though the call path only executes when a Vapi
 * key is configured. This declaration is used only when the real
 * package types cannot be resolved; when @vapi-ai/web is installed its
 * own typings win.
 */
declare module '@vapi-ai/web' {
  const Vapi: new (publicKey: string) => {
    start(assistantId: string): void;
    stop(): void;
    on(event: string, handler: (...args: unknown[]) => void): void;
  };
  export default Vapi;
}
