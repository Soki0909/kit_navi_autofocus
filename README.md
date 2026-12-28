# KIT Navi Autofocus

簡単な説明: この Chrome 拡張は金沢工業大学の学生ポータル（KITナビ）向けに、ログインやナビ操作を少し便利にするための小さな自動化を提供します。
> ※この拡張機能は金沢工業大学生しか使う意味がありません。

## 概要

- ログインページや学生ポータルで自動的にフォーカスを当てることで、操作を素早く行えるようにします。
- エラーページ（403 / 500 / top）を検出した場合にログインページへリダイレクトできます。
- PC 表示モード（レスポンシブ解除）を強制するオプションがあります。
- ポップアップから各機能を ON/OFF できます。

## 特徴

- コンテンツスクリプト（`content.js`）がページ読み込み時に `chrome.storage.sync` の設定を読み込み、各機能を有効／無効化します。
- ポップアップ（`popup.html`）で簡単にトグルスイッチを操作して設定を切り替えられます。
- 設定保存後、現在のアクティブタブを自動でリロードして変更を反映します。

## 重要な注意
- この拡張機能は金沢工業大学生しか使う意味がありません。

- この拡張は特定ドメイン（manifest の `content_scripts.matches` に記載された URL）でのみ動作します。
- ストレージにはユーザー設定（ON/OFF）を `chrome.storage.sync` に保存します。

## インストール（開発／手元で試す）

1. リポジトリをクローンまたはダウンロードします。

```powershell
# PowerShell 例
git clone https://github.com/Soki0909/kit_navi_autofocus
cd kit_navi_autofocus
```

2. Chrome（または Chromium ベースのブラウザ）で拡張機能ページを開きます。

- アドレスバーに `chrome://extensions/` を入力
- 右上の「デベロッパーモード」をオンにする
- 「パッケージ化されていない拡張機能を読み込む」をクリックし、リポジトリのフォルダ（`kit_navi_autofocus`）を選択

3. 対応サイトを開き、動作を確認します。

## 使い方

1. ポップアップを開く（拡張アイコンをクリック）。
2. 各トグルスイッチで機能を ON/OFF する。項目:
   - エラーページからログインページへリダイレクト
   - ログイン画面でログインボタンにフォーカス
   - 学生ポータルで KIT ナビボタンにフォーカス
   - PC 表示モードを強制
3. 「設定を保存して閉じる」ボタンを押すと設定が保存され、現在のアクティブタブがリロードされます。

確認ポイント（手動テスト）:

- `https://navi.mars.kanazawa-it.ac.jp/portal/403` などのエラーページにアクセスして、リダイレクトが行われるか。
- `https://navi.mars.kanazawa-it.ac.jp/portal/student` のログインページでログインボタンにフォーカスが当たるか。
- `https://navi.mars.kanazawa-it.ac.jp/portal/student/KITP0010001` で KIT ナビリンクにフォーカスが当たるか。

## ファイル構成（主要）

- `manifest.json` — 拡張のメタ情報。`content_scripts`、`permissions`（storage, tabs）、`action.default_popup` を設定。
- `content.js` — ページ上で動作するメインのスクリプト。`chrome.storage.sync` から設定を読み、該当機能を実行します。
- `popup.html` — 設定用ポップアップの HTML（トグルスイッチ UI）
- `popup.js` — ポップアップの UI と `chrome.storage.sync` の読み書き、保存後にタブをリロードしてポップアップを閉じる処理を実装。

## ライセンス

[MIT License](LICENSE)
