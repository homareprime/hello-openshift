# OpenShift Developer Experience デモシナリオ
## 〜 kubectl を触ったことがある方へ、OpenShift が変えること 〜

---

## 📋 デモ概要

| 項目 | 内容 |
|------|------|
| 対象者 | k8s を少し触ったことがあるアプリ開発者・運用担当者 |
| 所要時間 | 約 15〜20 分（質疑込み） |
| デモ環境 | OpenShift Container Platform（Web Console + oc コマンド） |
| デモアプリ | Node.js 製シンプル Web アプリ（hello-openshift） |
| 伝えたいこと | OpenShift の Developer Experience が Kubernetes と何が違うか |

---

## 🎬 シナリオ構成

### ❶ オープニング（2 分）
**（画面：空の状態の kubectl / 何もない状態から始める）**

> 「k8s を使ったことがある方、こんな経験ありませんか？」

**【k8s の場合 — CLIで何をしていたか】**
```bash
# イメージをビルドして
docker build -t myapp:latest .
docker tag myapp:latest myregistry.example.com/myapp:latest
docker push myregistry.example.com/myapp:latest

# Deployment の YAML を書いて…
vim deployment.yaml

# Service の YAML を書いて…
vim service.yaml

# Ingress の YAML を書いて、証明書も設定して…
vim ingress.yaml
vim tls-secret.yaml

# やっとデプロイ
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
kubectl apply -f ingress.yaml

# Pod が起動するまで watch して…
kubectl get pods -w

# 外部 URL は… DNS と Ingress Controller の設定も別途必要
```

> 「これ、アプリを 1 個デプロイするだけで、30〜60 分かかることもありましたよね。」
> 「OpenShift だと、同じことがどう変わるか、見てみましょう。」

---

### ❷ OpenShift Web Console を開く（1 分）

**（画面：OpenShift Web Console のトップ画面）**

> 「OpenShift には Web Console が最初から組み込まれています。」
> 「右上の "Developer" ビューに切り替えると、アプリ開発者向けの画面になります。」

- **操作**：右上のパースペクティブを **"Administrator" → "Developer"** に切り替える
- **注目ポイント**：Topology（トポロジー）ビューが表示される
  - 「このビューで、デプロイされたアプリが一覧で見えます。」
  - 「今はまだ何もない状態ですね。ここに追加してみましょう。」

---

### ❸ ソースコードからデプロイ — Git URL を貼るだけ（5 分）

**（画面：Developer ビュー → +Add）**

> 「OpenShift には S2I（Source-to-Image）という仕組みがあります。」
> 「Git リポジトリの URL を貼るだけで、ビルドからデプロイまでを自動でやってくれます。」

**【操作手順】**

1. **「+Add」** をクリック
2. **「Import from Git」** を選択
3. Git Repo URL を入力：
   ```
   https://github.com/YOUR_ORG/hello-openshift
   ```
4. OpenShift が **Node.js を自動検出** するのを確認
   - 「Node.js のプロジェクトだと自動で判定してくれましたね。」
5. アプリケーション名に `hello-openshift` と入力
6. **「Create」** ボタンをクリック

> 「これだけです。Dockerfile も YAML も、今は一行も書いていません。」

---

### ❹ Topology ビューでビルド〜起動を確認（3 分）

**（画面：Topology ビュー — ビルド中の状態）**

> 「自動的に Topology ビューに戻ってきました。アプリのアイコンが表示されています。」

- **注目ポイント①**：アイコンの左下に **"B"（BuildConfig）** バッジが表示
  - 「今、OpenShift が内部でソースコードを取得して、コンテナイメージをビルドしています。」
  - 「docker build と docker push を内部でやってくれているイメージです。」

- **注目ポイント②**：ビルドが完了すると自動で Pod が起動（緑の輪が表示）
  - 「Pod が起動しましたね。ログも確認できます。」

**（任意）ビルドログをリアルタイムで見せる：**
```bash
# oc コマンドでも確認できます
oc logs -f bc/hello-openshift
```

> 「もちろん、CLI（oc コマンド）でも同じ操作ができます。」
> 「kubectl のコマンドはほぼそのまま使えますが、OpenShift 専用のコマンドも追加されています。」

---

### ❺ Route — URL が自動で払い出される（2 分）

**（画面：Topology ビュー — Pod 起動後）**

> 「k8s だと Ingress を YAML で書いて、TLS 証明書も自前で用意する必要がありましたね。」
> 「OpenShift では Route というリソースが自動で作られて、URL が即座に払い出されます。」

- Topology ビューのアイコン右上に **↗（外部リンクアイコン）** が表示されていることを確認
- クリックするとブラウザでアプリが開く

> 「HTTPS も最初から有効になっています。ワイルドカード証明書がクラスター側で管理されているためです。」

---

### ❻ デモアプリの画面を確認（1 分）

**（画面：ブラウザでデモアプリが表示される）**

> 「これが今デプロイしたアプリです。」

- 画面に表示される情報を説明：
  - **Pod 名**：「今どの Pod がリクエストを処理したか一目でわかります。」
  - **Node 名**：「どのワーカーノードで動いているかも確認できます。」
  - **Namespace**：「プロジェクト（Namespace）単位でリソースが分離されています。」
  - 緑の **"Pod Running"** バッジ：「正常稼働中です。」

> 「Git URL を貼って、Create を押しただけで、ここまで来ました。」
> 「作業時間は、だいたい 5〜10 分です。」

---

### ❼ スケールアップ — GUI でも CLI でも（2 分）

**（画面：Topology ビュー）**

> 「OpenShift なら、スケールアウトもワンクリックです。」

**GUI の場合：**
- Topology ビューでアイコンをクリック → 右パネルの **Details タブ** → Pod 数の矢印で **2 に増やす**
- Topology ビューのアイコンの輪が 2 つに広がる様子を確認

**CLI の場合（同じことができることを示す）：**
```bash
oc scale deployment/hello-openshift --replicas=2
oc get pods
```

> 「kubectl scale と同じ感覚で使えます。GUI と CLI の両方で操作できるのが OpenShift の強みです。」

---

### ❽ まとめ（2 分）

> 「今日のデモで見ていただいたことを整理すると…」

| k8s（kubectl のみ） | OpenShift |
|---------------------|-----------|
| Dockerfile + docker build/push | **Git URL を貼るだけ（S2I）** |
| Deployment YAML を手書き | **Web Console から自動生成** |
| Service YAML を手書き | **自動生成** |
| Ingress + TLS を手作業 | **Route で URL が即払い出し（HTTPS 自動）** |
| `kubectl get pods -w` で確認 | **Topology ビューでリアルタイム確認** |
| 30〜60 分 ＋ トラブルシュート | **5〜10 分で完了** |

> 「kubectl の知識はそのまま活かせますので、学習コストなく、今日からすぐに使い始めることができます。」

---

## 💡 デモ中のポイント・Tips

- **あえて CLI も見せる**：`oc` コマンドを途中で挟むことで「CLI も使えるが GUI でも完結する」を両方示す
- **ビルド待ち時間の活用**：S2I ビルドの待ち時間（1〜2 分）は、Topology ビューの説明や質疑に充てる
- **Route の HTTPS**：ブラウザのアドレスバーの `https://` と 🔒 マークを指差しで示すと効果的
- **Pod 名の変化**：ブラウザをリロードすると Pod 名が変わる場合があるので、スケールアップ後に確認すると面白い

---

## 🛠 事前準備チェックリスト

- [ ] OpenShift クラスターへのアクセス確認（Web Console URL）
- [ ] デモ用 Namespace/Project の作成：`oc new-project demo`
- [ ] GitHub リポジトリに `hello-openshift` のソースをプッシュ済み
- [ ] Web Console の画面共有設定（ブラウザズームを 110〜120% に設定）
- [ ] oc コマンドのログイン確認：`oc whoami`
- [ ] デモアプリを一度事前にビルドしておく（ビルドキャッシュ活用で本番デモ時間を短縮）
