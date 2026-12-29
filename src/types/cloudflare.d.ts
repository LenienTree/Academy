/** Bindings from wrangler.jsonc that the site reads itself. */
interface CloudflareEnv {
  SETTINGS?: {
    get(key: string, type: 'json'): Promise<unknown>;
    put(key: string, value: string): Promise<void>;
  };
}
