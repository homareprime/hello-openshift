# hello-openshift

OpenShift Developer Experience デモ用の Node.js アプリケーションです。

## 概要

アクセスすると、実行中の Pod 名・Node 名・Namespace などの情報を表示します。
「このアプリが OpenShift 上で動いている」ことを直感的に伝えることを目的としています。

## ローカルでの動作確認

```bash
node server.js
# → http://localhost:8080 でアクセス
```

## OpenShift へのデプロイ（Web Console）

1. Web Console → Developer ビュー → **+Add**
2. **Import from Git** を選択
3. このリポジトリの URL を入力
4. Node.js が自動検出されることを確認 → **Create**

## OpenShift へのデプロイ（CLI）

```bash
oc new-project demo
oc new-app . --name=hello-openshift
oc expose svc/hello-openshift
oc get route hello-openshift
```

## 環境変数

| 変数名 | 説明 | デフォルト |
|--------|------|-----------|
| `PORT` | リスンポート | `8080` |
| `APP_NAME` | アプリ名（ログ表示用） | `hello-openshift` |
| `POD_NAMESPACE` | Namespace（Downward API で自動設定） | `demo` |
| `NODE_NAME` | ノード名（Downward API で自動設定） | `(node 情報なし)` |

## ヘルスチェック

- `GET /health` → `{"status":"ok"}`
- `GET /ready`  → `{"status":"ok"}`
