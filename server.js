'use strict';

const http = require('http');
const os   = require('os');

const PORT     = process.env.PORT     || 8080;
const APP_NAME = process.env.APP_NAME || 'hello-openshift';

// ─── HTML ──────────────────────────────────────────────────────────────────
function buildHtml(pod, node, namespace) {
  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Hello, OpenShift!</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;700;900&family=Red+Hat+Mono&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      min-height: 100vh;
      background: #151515;
      color: #f0f0f0;
      font-family: 'Red Hat Display', sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      overflow-x: hidden;
    }

    /* ── アニメーション ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50%       { transform: scale(1.06); }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0; }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }

    /* ── ロゴリング ── */
    .logo-ring {
      width: 110px; height: 110px;
      border: 4px solid transparent;
      border-top-color: #EE0000;
      border-right-color: #EE0000;
      border-radius: 50%;
      animation: spin 3s linear infinite;
      margin-bottom: 1rem;
    }
    .logo-inner {
      position: absolute;
      width: 82px; height: 82px;
      border-radius: 50%;
      background: #EE0000;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      display: flex; align-items: center; justify-content: center;
    }
    .logo-wrap {
      position: relative;
      display: flex; align-items: center; justify-content: center;
      width: 110px; height: 110px;
      animation: fadeUp .6s ease both;
    }
    .logo-text {
      font-size: 28px;
      font-weight: 900;
      color: #fff;
      letter-spacing: -1px;
    }

    /* ── カード ── */
    .card {
      background: #1e1e1e;
      border: 1px solid #333;
      border-radius: 16px;
      padding: 2.5rem 3rem;
      max-width: 680px;
      width: 100%;
      text-align: center;
      animation: fadeUp .7s .1s ease both;
    }

    h1 {
      font-size: clamp(1.8rem, 5vw, 2.8rem);
      font-weight: 900;
      line-height: 1.15;
      color: #fff;
      margin-bottom: .4rem;
    }
    h1 span { color: #EE0000; }

    .tagline {
      font-size: 1rem;
      color: #999;
      margin-bottom: 2rem;
    }
    .tagline b { color: #EE0000; }

    /* ── メタ情報グリッド ── */
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: .75rem;
      margin-bottom: 2rem;
      text-align: left;
    }
    .meta-item {
      background: #2a2a2a;
      border: 1px solid #3a3a3a;
      border-radius: 10px;
      padding: .75rem 1rem;
    }
    .meta-label {
      font-size: .7rem;
      text-transform: uppercase;
      letter-spacing: .1em;
      color: #666;
      margin-bottom: .3rem;
    }
    .meta-value {
      font-family: 'Red Hat Mono', monospace;
      font-size: .82rem;
      color: #EE0000;
      word-break: break-all;
    }

    /* ── バッジ ── */
    .badge-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: .6rem;
      margin-bottom: 2rem;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: .4rem;
      padding: .35rem .9rem;
      border-radius: 99px;
      font-size: .78rem;
      font-weight: 700;
    }
    .badge-running {
      background: rgba(0,200,100,.12);
      border: 1px solid rgba(0,200,100,.4);
      color: #00c864;
    }
    .dot {
      width: 7px; height: 7px;
      border-radius: 50%;
      background: #00c864;
      animation: blink 1.4s ease-in-out infinite;
    }
    .badge-ocp {
      background: rgba(238,0,0,.12);
      border: 1px solid rgba(238,0,0,.35);
      color: #ff6666;
    }

    /* ── 吹き出し ── */
    .bubble {
      background: linear-gradient(135deg, #EE0000 0%, #c00 100%);
      border-radius: 12px;
      padding: 1.2rem 1.5rem;
      font-size: 1.05rem;
      font-weight: 700;
      color: #fff;
      animation: pulse 2.5s ease-in-out infinite, fadeUp .8s .4s ease both;
      margin-bottom: 1.5rem;
    }

    /* ── フッター ── */
    footer {
      margin-top: 2rem;
      font-size: .75rem;
      color: #555;
      animation: fadeUp .9s .5s ease both;
    }
  </style>
</head>
<body>
  <div class="logo-wrap" aria-hidden="true">
    <div class="logo-ring"></div>
    <div class="logo-inner">
      <span class="logo-text">OCP</span>
    </div>
  </div>

  <div class="card">
    <h1>Hello, <span>OpenShift!</span></h1>
    <p class="tagline">このアプリは <b>Red Hat OpenShift</b> の上で動いています 🎉</p>

    <div class="badge-wrap">
      <span class="badge badge-running"><span class="dot"></span> Pod Running</span>
      <span class="badge badge-ocp">OpenShift Container Platform</span>
    </div>

    <div class="meta-grid">
      <div class="meta-item">
        <div class="meta-label">Pod 名</div>
        <div class="meta-value">${pod}</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Node</div>
        <div class="meta-value">${node}</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Namespace</div>
        <div class="meta-value">${namespace}</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Runtime</div>
        <div class="meta-value">Node.js ${process.version}</div>
      </div>
    </div>

    <div class="bubble">
      ✅ デプロイ完了！ブラウザからアクセスできています
    </div>

    <p style="font-size:.85rem; color:#777; line-height:1.7">
      Kubernetes CLI なら Deployment・Service・Ingress の YAML を<br>
      手作業で書いていたところ…OpenShift なら <strong style="color:#f0f0f0">Web Console から数クリック</strong> で<br>
      Git → ビルド → デプロイ → Route（URL払い出し）まで完了します。
    </p>
  </div>

  <footer>
    Pod hostname: ${pod} &nbsp;|&nbsp; Powered by Red Hat OpenShift Container Platform
  </footer>
</body>
</html>`;
}

// ─── HTTP サーバー ──────────────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  if (req.url === '/health' || req.url === '/ready') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  const pod       = os.hostname();
  const node      = process.env.NODE_NAME      || '(node 情報なし)';
  const namespace = process.env.POD_NAMESPACE  || 'demo';

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(buildHtml(pod, node, namespace));
});

server.listen(PORT, () => {
  console.log(`[${APP_NAME}] Listening on port ${PORT}`);
});
