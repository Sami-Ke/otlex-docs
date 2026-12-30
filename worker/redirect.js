// docs.otlex.io 是舊版 Otlex 的說明網站，整站暫時轉址到新版首頁。
// 還原方式見 wrangler.jsonc 的註解。
export default {
  fetch() {
    return new Response(null, {
      status: 302,
      headers: { Location: 'https://otlex.io/', 'Cache-Control': 'no-store' },
    });
  },
};
