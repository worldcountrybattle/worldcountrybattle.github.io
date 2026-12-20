/* Supabase client layer using the existing public publishable key from the
   current repo. This does NOT make the backend secure by itself: Auth, RLS,
   server-authoritative points/ledger and admin roles require the migration
   in supabase/migrations plus Supabase project-admin access to apply/verify. */
(function () {
  var cfg = window.WCB_CONFIG || {};
  var client = null;
  if (window.supabase && cfg.supabaseUrl && cfg.supabasePublishableKey) {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey);
  }
  window.WCB_DB = {
    client: client,
    ready: !!client,
    /* Read-only connectivity probe; returns {ok,error}. No writes. */
    async healthCheck() {
      if (!client) return { ok: false, error: "Supabase client unavailable" };
      var r = await client.from("users").select("username", { head: true, count: "exact" }).limit(1);
      return { ok: !r.error, error: r.error ? r.error.message : null, count: r.count };
    },
    async currentUser() {
      if (!client) return null;
      var r = await client.auth.getUser();
      return r && r.data ? r.data.user : null;
    }
  };
})();
