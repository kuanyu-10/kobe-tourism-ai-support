# 神戸観光AIサポート

## プロジェクト概要

神戸観光に関する質問へ回答するAIチャットサポートシステムです。

ユーザーはチャット形式で神戸の観光情報を検索でき、FAQ機能とOpenAI APIを活用して回答を提供します。

---

## 開発目的

神戸を訪れる観光客が必要な観光情報を迅速に取得できるよう、AIチャット形式の観光サポートツールを開発しました。

また、FAQと生成AIを組み合わせることで、利用者の利便性向上とAPI利用コスト削減の両立を目指しました。

本プロジェクトを通じて、FlaskによるWebアプリケーション開発、OpenAI API連携、フロントエンドとバックエンドの通信について学習しました。

---

## 使用技術

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Python
* Flask

### API

* OpenAI API

### Environment

* python-dotenv

### Version Control

* Git
* GitHub

---

## システム構成

ユーザー

↓

HTML / CSS

↓

JavaScript

↓

Flask

↓

OpenAI API

↓

回答表示

---

## システムアーキテクチャ

User

↓

JavaScript (fetch)

↓

Flask

↓

FAQ検索

├ FAQヒット → 回答

└ FAQなし

　　↓

　OpenAI API

　　↓

　AI回答

---

## データフロー

① ユーザーが質問を入力

↓

② JavaScript（fetch）が Flask API を呼び出す

↓

③ Flask が FAQ を確認

↓

④ FAQ に存在しない場合は OpenAI API を呼び出す

↓

⑤ 回答を JSON 形式で返却

↓

⑥ JavaScript がチャット画面へ表示

---

## 主な機能

* AIチャット機能
* FAQ回答機能
* OpenAI API連携
* Fallback機能
* Enterキー送信
* ローディング表示
* エラーハンドリング
* 自動スクロール機能
* チャット履歴表示

---

## FAQ対応内容

現在対応している観光情報

* 神戸牛
* 有馬温泉
* 南京町
* ハーバーランド
* 異人館

FAQに一致する場合はOpenAI APIを利用せず、事前登録した回答を返します。

---

## 工夫した点

### FAQ優先回答

FAQを優先して検索し、一致する内容がある場合はOpenAI APIを呼び出さずに回答します。

これによりAPI利用回数の削減と応答速度向上を実現しました。

### System PromptによるAI制御

OpenAIのSystem Promptを利用し、AIの役割・回答範囲・回答文字数を制御しました。

神戸観光以外の質問には回答しないよう設計しています。

### Fallback機能

API接続エラーが発生した場合でも、システムが停止しないようFallbackメッセージを実装しました。

### UX改善

ユーザー体験向上のため、

* ローディング表示
* Enter送信
* 自動スクロール
* AIアバター表示

を実装しました。

### API Key保護

API Keyをソースコードへ直接記述せず、.envファイルとpython-dotenvを利用して管理しています。

---

## 画面イメージ

### チャット画面

![Chat Home](screenshots/chat-home.png)

### 神戸観光質問例

![Kobe Night View](screenshots/kobe-night-view.png)

### 非対応質問例

![Question Filter](screenshots/question-filter.png)

---

## 今後の改善点

* FAQデータの拡張
* 神戸観光スポット情報の追加
* 多言語対応（日本語・中国語・英語）
* 音声入力機能
* 観光ルート提案機能
* ユーザー履歴管理機能

---

## 学習内容

本プロジェクトを通じて以下を学習しました。

* FlaskによるWebアプリケーション開発
* OpenAI API連携
* FrontendとBackendの連携
* 非同期通信（fetch）
* JSONデータ処理
* System Prompt設計
* エラーハンドリング
* UI / UX改善
* Git / GitHub運用

---

## 開発者

黄 寛宇

神戸電子専門学校 情報処理学科

### 志望職種

* システムエンジニア（SE）
* プログラマー（PG）

### 興味分野

* Web開発
* Python開発
* API連携
* データ分析
* 業務システム開発
