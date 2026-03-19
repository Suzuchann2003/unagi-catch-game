# 🍱 うなぎキャッチゲーム

落ちてくるうなぎを白米でキャッチする楽しいゲームです！

## 🎮 ゲームの遊び方

- **← →** キーで白米（茶碗）を左右に動かします
- 落ちてくるうなぎをキャッチしてスコアを稼ぎましょう
- うなぎを逃すとライフが減ります
- ライフが0になるとゲームオーバー

## 🌐 オンラインでプレイ

このゲームはGitHub Pagesで公開できます。

### GitHub Pagesで公開する方法

1. **GitHubにリポジトリをプッシュ**
   ```bash
   cd unagi-catch-game
   git add .
   git commit -m "Add unagi catch game"
   git remote add origin https://github.com/あなたのユーザー名/unagi-catch-game.git
   git push -u origin main
   ```

2. **GitHub Pagesを有効化**
   - GitHubのリポジトリページにアクセス
   - **Settings** タブをクリック
   - 左サイドバーの **Pages** をクリック
   - **Source** で `main` ブランチを選択
   - **Save** をクリック

3. **公開URLにアクセス**
   - 数分後、以下のURLでゲームがプレイできます：
   - `https://あなたのユーザー名.github.io/unagi-catch-game/`

## 📁 ファイル構成

```
unagi-catch-game/
├── index.html      # メインHTMLファイル
├── styles.css      # スタイルシート
├── game.js         # ゲームロジック
├── .gitignore      # Git除外設定
└── README.md       # このファイル
```

## 🎯 ゲームの特徴

- シンプルで直感的な操作
- 美しいグラデーション背景
- スコアとライフのリアルタイム表示
- レスポンシブデザイン対応

## 🛠️ 技術スタック

- HTML5 Canvas
- CSS3（グラデーション、アニメーション）
- Vanilla JavaScript（ES6+）

## 📝 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

---

Made with ❤️ by Bob