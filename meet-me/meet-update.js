/* Compatibility banner for older MeetMe Android packages that still load GitHub Pages. */
(() => {
  if (!/MeetMeAndroid\//.test(navigator.userAgent)) return;
  const code = navigator.userAgent.match(/MeetMeCode\/(\d+)/);
  const installed = code ? Number(code[1]) : 4;
  const manifest = 'https://meetme-community.pages.dev/release.json';
  let banner = null, controller;
  async function check() {
    if (document.hidden) return;
    controller?.abort();
    controller = new AbortController();
    try {
      const response = await fetch(manifest, {cache:'no-store', signal:controller.signal});
      if (!response.ok) return;
      const r = await response.json();
      if (r.schema !== 1 || !Number.isInteger(r.versionCode) ||
          !/^\d+\.\d+(?:\.\d+)?$/.test(r.versionName) ||
          !/^Meet-Me-[0-9]+(?:\.[0-9]+){1,2}\.apk$/.test(r.apk) ||
          !['release','test'].includes(r.channel)) return;
      if (r.versionCode <= installed) { banner?.remove(); banner=null; return; }
      if (!banner) {
        banner = document.createElement('a');
        banner.id = 'meet-legacy-update';
        banner.setAttribute('role', 'link');
        Object.assign(banner.style, {position:'fixed', left:'8px', right:'8px', top:'8px', padding:'12px',
          background:'#5126c8', color:'#fff', borderRadius:'12px', zIndex:'2147483646',
          textAlign:'center', textDecoration:'none', font:'600 14px system-ui', boxShadow:'0 2px 12px #0004'});
        document.body.append(banner);
      }
      banner.href = new URL(r.apk, manifest).href;
      banner.textContent = 'Update available — Download latest version (v' + r.versionName + ')';
    } catch (_) { /* Offline: preserve the app and retry when connectivity returns. */ }
  }
  check(); document.addEventListener('visibilitychange',check);
  window.addEventListener('online',check); setInterval(check,900000);
})();
