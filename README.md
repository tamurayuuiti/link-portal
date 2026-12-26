# リンクポータル

自作Webアプリへ素早くアクセスするための、個人向けリンクポータルサイトです。

このプロジェクトは、複数の開発プロジェクトを一覧し、カード形式で見やすく表示するためのシンプルな React アプリケーションです。ライト/ダークテーマの切り替えにも対応しています。

---

## 技術スタック

- React
- TypeScript
- Vite
- Tailwind CSS
- lucide-react
- ESLint
- Vitest

Node.js は 22.13 以上の 22 系、24 系、または 26 以上が必要です。

---

## ディレクトリ構成

```text
link-portal/
├── public/               # favicon など、そのまま配信するファイル
├── src/
│   ├── components/       # UIコンポーネント
│   ├── data/             # リンク集データ
│   ├── hooks/            # テーマ管理用カスタムフック
│   ├── utils/            # localStorage・テーマ関連ユーティリティ
│   ├── App.tsx           # アプリ本体のレイアウト
│   ├── main.tsx          # エントリーポイント
│   └── index.css         # グローバルスタイル
├── package.json
├── vite.config.ts
└── README.md
```

---

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 開発サーバの起動

```bash
npm run dev
```

デフォルトでは以下の URL で表示されます。

```text
http://localhost:5173
```

---

## ビルド

```bash
npm run build
```

ビルド成果物は `dist/` 配下に出力されます。

## 確認

```bash
npm run lint
npm test
```

---

## 主な機能

- 自作Webアプリのリンクをカード形式で一覧表示
- 外部リンクを新しいタブで開く
- ライト/ダークテーマを切り替え可能
- ボタンで切り替えるまでは OS の配色設定に追従
- ボタンで選んだテーマはブラウザに保存し、次回起動時にも反映

---

## 動作フロー

1. アプリ起動時にテーマ設定を読み込む
2. `src/data/projectLinks.ts` のリンク情報を取得する
3. 各リンクをカードとして画面に表示する
4. ユーザーがリンクまたはテーマ切替ボタンを操作すると、対応する動作を実行する

---

## 技術・アルゴリズム・仕様

- リンク情報は `src/data/projectLinks.ts` に集約しており、追加・編集が容易な構成です。
- テーマは `localStorage` と `prefers-color-scheme` を利用して管理しています。
- 外部リンクは `http` で始まる URL を判定し、別タブで開くようにしています。
