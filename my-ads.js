(async function () {
  const API_URL = "primeking-api.bhatkaratharva5.workers.dev"; // e.g., https://primeking-api.yourname.workers.dev

  let cfg = {
    lootUrl: "https://t.me/AmazonFlipkartLootAlert",
    movieUrl: "https://t.me/PrimeMovieHub_Official",
    monetagEnabled: false,
    monetagSrc: "",
    monetagZone: ""
  };

  try {
    const res = await fetch(`${API_URL}/api/settings`);
    if (res.ok) cfg = await res.json();
  } catch (e) {}

  // 1. If Monetag is enabled in your Dashboard, inject Monetag script automatically
  if (cfg.monetagEnabled && cfg.monetagSrc) {
    const s = document.createElement("script");
    s.src = cfg.monetagSrc;
    if (cfg.monetagZone) s.setAttribute("data-zone", cfg.monetagZone);
    s.async = true;
    s.setAttribute("data-cfasync", "false");
    document.body.appendChild(s);
    return;
  }

  // 2. Otherwise show your ONE Full-Screen Telegram Banner (once per session)
  if (!sessionStorage.getItem("primeking_fullscreen_shown")) {
    sessionStorage.setItem("primeking_fullscreen_shown", "1");

    const overlay = document.createElement("div");
    overlay.style.cssText = `
      position:fixed;inset:0;z-index:99999;
      background:rgba(5,5,8,0.92);backdrop-filter:blur(12px);
      display:flex;align-items:center;justify-content:center;padding:20px;
      font-family:system-ui,-apple-system,sans-serif;
    `;

    overlay.innerHTML = `
      <div style="
        position:relative;width:100%;max-width:420px;
        background:linear-gradient(160deg,#0f1420,#090c12);
        border:1px solid rgba(0,240,255,0.4);border-radius:22px;
        padding:28px 22px;text-align:center;color:#fff;
        box-shadow:0 0 40px rgba(0,240,255,0.15);
      ">
        <button id="close-fs-ad" style="
          position:absolute;top:14px;right:14px;
          background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);
          color:#d1d5db;width:32px;height:32px;border-radius:50%;
          font-size:18px;cursor:pointer;
        ">×</button>

        <span style="display:inline-block;font-size:11px;font-weight:800;letter-spacing:0.8px;padding:4px 10px;border-radius:999px;background:rgba(0,240,255,0.15);color:#00f0ff;margin-bottom:12px;">
          PRIMEKING OFFICIAL NETWORK
        </span>

        <h2 style="font-size:1.35rem;line-height:1.3;margin:0 0 10px;">
          Join Our Official Telegram Channels 🚀
        </h2>

        <p style="font-size:0.88rem;color:#9ca3af;line-height:1.45;margin:0 0 20px;">
          Get instant Amazon & Flipkart price bugs and direct HD movie releases.
        </p>

        <a href="${cfg.lootUrl}" target="_blank" rel="noopener" style="
          display:block;width:100%;padding:13px;margin-bottom:10px;
          background:#00f0ff;color:#050507;font-weight:800;font-size:0.95rem;
          border-radius:12px;text-decoration:none;
        ">🔥 Join Loot Deals Channel</a>

        <a href="${cfg.movieUrl}" target="_blank" rel="noopener" style="
          display:block;width:100%;padding:12px;margin-bottom:14px;
          background:rgba(168,85,247,0.2);border:1px solid rgba(168,85,247,0.55);
          color:#e9d5ff;font-weight:700;font-size:0.9rem;
          border-radius:12px;text-decoration:none;
        ">🎬 Join PrimeMovieHub Official</a>

        <button id="skip-fs-ad" style="
          background:transparent;border:none;color:#6b7280;
          font-size:0.8rem;text-decoration:underline;cursor:pointer;
        ">Continue to Link →</button>
      </div>
    `;

    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    document.getElementById("close-fs-ad").onclick = close;
    document.getElementById("skip-fs-ad").onclick = close;
  }
})();
    
