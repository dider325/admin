/* ===========================================================
   FAÉ Haus Studio — Supabase Client Configuration
   =========================================================== */
(function () {
  "use strict";

  var envUrl = window.ENV_SUPABASE_URL;
  var envKey = window.ENV_SUPABASE_ANON_KEY;

  var hardcodedUrl = "https://klmdvqwsvtllomvwahdx.supabase.co";
  var hardcodedKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtsbWR2cXdzdnRsbG9tdndhaGR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUzNDgzNDEsImV4cCI6MjEwMDkyNDM0MX0.VdxmDGZdvR7vBNZQguLzkbXkIlCgT9YxaU9-iIcvJQ8";

  var url = (envUrl && envUrl.trim() !== "") ? envUrl.trim() : hardcodedUrl;
  var key = (envKey && envKey.trim() !== "") ? envKey.trim() : hardcodedKey;

  window.SUPABASE_CONFIG = {
    url: url,
    anonKey: key
  };

  var isConfigured = url && key &&
                     !url.includes("your-supabase-project") &&
                     !key.includes("YOUR_SUPABASE") &&
                     url.startsWith("http");

  if (window.supabase && isConfigured) {
    try {
      window.supabaseClient = window.supabase.createClient(url, key);
      window.supabaseIsConfigured = true;
      console.log("Supabase client initialized successfully with URL:", url);
    } catch (err) {
      console.warn("Supabase initialization error:", err);
      window.supabaseIsConfigured = false;
    }
  } else {
    window.supabaseIsConfigured = false;
  }
})();
