# ターンタ（TURN-TA）グラフィックアップデート＋チュートリアル拡充＋チャレンジモード（詰将棋）実装・検証レポート

更新日: 2027-01-02  
成果物ディレクトリ: `C:\Users\waniw\turn-ta-build\`  
対象発注書: `antigravity-brief-graphics-update.md`

---

## 1. 実装サマリー・制約遵守確認

- **ルール・数値・裁定・脚本は無変更**：`src/engine/`、`src/expansions/`、`src/data/story.ts`、`src/data/tutorialEp1.ts` のゲームルール・カード数値・裁定・ストーリー脚本セリフを一切変更せず実装。
- **ファイル・素材保全**：かずきのファイル削除0件、`assets/audio/bgm-battle.mp3`（783,360 bytes / `2026/12/27 14:18:21`）無改変、既存カード／イベントイラスト絵柄の差し替えなし（配置・サイズ調整のみ）。GitHub push 未実施。
- **デザイン基盤の維持と可読性向上**：
  - 6色パレット（`#171a2e` / `#efe6d0` / `#e2553f` / `#6cc8bd` / `#f2b648` / `#4a4e69`）および夜・宿・和の「真面目な器×バカな中身」を維持。
  - `Dela Gothic One`（大見出し・ハンコ・章題）と `Zen Kaku Gothic New`（本文・中見出し・効果全文・セリフ）の役割分担を見直し、PC画面での可読性（本文14–15px、ストーリーセリフ19px、行間1.55–1.82、コントラスト）を大幅に引き上げ。

---

## 2. PC前提の画面構造作り変え（主な変更点）

### 2-1. 対戦画面（バトル／初期配置）：PC 3カラム常設レイアウト
- **左カラム（常設・両軍番付パネル）**：`src/ui/pcPanels.ts`（`renderPermanentSideBanzuke`）
  - 敵軍・自軍それぞれのピック済み札、ライブHPバー、状態異常バッジ（溜め／封じ／縛／無力／変身／調合可／連繋標的）、**連繋マーク状態**、**控えカード（自手番時はワンクリックで出撃モードへ）**を常時表示。
  - 中央に**侵食ゲージパネル**（現在段階・残り巡数・12R/14R/16R/18R目盛り・次段階範囲アイコン）を常設。
- **中央カラム（盤面拡大・操作バー分離）**：
  - 3×5盤面を中央に大きく配置。既存のダメージ予測バッジ・脅威範囲オーバーレイ・連繋プレッシャー線・侵食透かしを維持しつつ拡大表示。
  - 駒選択時の「移動／技」切替ドック（`.piece-action-dock`）を盤面直下へドッキング配置し、隣接マスへのクリック干渉を完全に解消。
- **右カラム（常設・札詳細パネル＋対局ログ）**：`src/ui/pcPanels.ts`（`renderPermanentInspectorPanel`）
  - **ホバー／選択で即時更新**（盤面・番付・控え・ドラフト札にマウスを合わせると、盤面選択やアニメーションを壊さずに右パネルだけを即時更新）。
  - カード絵・札名・収録弾・区分・ライブHPバー・状態・**効果全文**に加え、**移動範囲図（`renderMoveDiagramLargeSVG`）**と**技の射程図（`renderCardRangePreviewSVG`）**を横並びで常時表示。
  - 下段に直近の行動履歴ログ（最新順・スクロール可）を常設。

### 2-2. ドラフト画面：PC 2カラム大判プール
- 共有プール9枚を大きく3×3配置し、各札の**効果全文（省略なし）**と**移動範囲図＋移動ラベル**をその場で読めるように再設計。
- 相手ピック済みの**太い朱枠＋「相手」ハンコ**、自分ピック済みの青緑枠＋「自分」ハンコを維持。
- 右常設パネルにホバー／選択札の移動範囲図・射程図・効果全文・獲得決定ボタン・ログを配置。

### 2-3. タイトル／対戦選択／札一覧／設定／ストーリー選択・会話／アーケード
- **タイトル画面**：PC横長2カラム構成（左：ロゴ＋キャッチコピー＋裏返せる3駒ショーケース＋音量／バージョン、右：木札メニューに**チュートリアル道場**・**チャレンジ（詰将棋）**を新設）。
- **札一覧（カード比較テーブル＋常設プレビュー）**：
  - **名前・収録弾・区分・HP・移動・効果**の全列ソート（昇順／降順）、収録弾・区分・移動タイプ・フリーワード検索フィルタを実装。
  - 行ホバー／クリックで右側の常設詳細パネルに拡大アート・移動範囲図・射程図を即時表示。用語解説タブはPC 2カラムグリッド化。
- **対戦選択・設定・ストーリー選択**：横長PCグリッドへ再構成。ストーリー選択からチュートリアル道場への導線も配置。
- **ストーリー会話**：イベント画表示枠を最大860px幅・最大54vhまで大幅拡大し、セリフ欄を19px・行間1.82の高可読性レイアウトへ刷新（キーボード `Enter`/`Space` 送り対応維持）。
- **アーケード記録カード**：既存の1200×630 PNG生成（`generateArcadeRecordPng`）を維持・検証済み。
- **モバイルフォールバック（`< 1024px`）**：縦積みスクロール可能なフォールバックを維持し、390×844でも操作可能であることを確認。

---

## 3. チュートリアル拡充（チュートリアル道場・全8課）

- 新規ファイル：`src/data/tutorialDojo.ts`
- 既存のストーリー第1話固定チュートリアル（脚本無変更）はそのまま維持し、新たにルール要素別の短編インタラクティブ講座 **「チュートリアル道場」全8課** を実装：
  1. **第1課：ドラフトの極意**（要注意札に対する対策札ピック）
  2. **第2課：初期配置と完全公開の控え**（3体から2体配置・残り1体は控え）
  3. **第3課：控え出撃のタイミング**（盤面全滅敗北の回避と反撃）
  4. **第4課：侵食ペナルティと押し出し**（第12巡・押し出しによる侵食決着）
  5. **第5課：要注意と対策札の切り札**（相当老のHP6以上特効→追撃の順）
  6. **第6課：調合とカレー変身（第2弾）**（ターメリック隣接全回復変身→隣接3ダメ）
  7. **第7課：連繋マークと追撃（第3弾）**（別ユニットへのマーク付与→別味方4ダメ連繋）
  8. **第8課：特殊勝利（佐々木強さ議論スレ）**（中央列カウント3達成）
- 各課とも短編（1〜2手）・ヒント表示・やり直し・**いつでもスキップ可能**。修得進捗は `localStorage`（`tutorialDojoCleared`）に永続化。

---

## 4. チャレンジモード（詰将棋・全110問）

- モジュール構成（弾追加で自動的に問題が増える拡張構造）：
  - `src/challenges/types.ts`（難易度5段階・問題／パック型定義）
  - `src/challenges/engine.ts`（`buildChallengeState`・完全探索ミニマックス検証器 `solveChallengePuzzle`・最適防衛AI `chooseChallengeDefenderAction`）
  - `src/challenges/packs/exp01.ts`：**第1弾 基本セット 50問**（単独50問）
  - `src/challenges/packs/exp02.ts`：**第2弾 カレー編 30問**（単独20問＋第1〜2弾混合10問）
  - `src/challenges/packs/exp03.ts`：**第3弾 格ゲー編 30問**（単独20問＋第1〜3弾混合10問）
  - `src/challenges/registry.ts`（弾パック動的登録レジストリ）
- **難易度5段階**：`入門` / `初級` / `中級` / `上級` / `達人`（必要自手数1〜3手および紛らわしい手順・罠手で段階付け）。
- **厳密な探索検証（`tests/challenges.test.ts`）**：
  - 全110問について、実エンジン（`reduceGame` / `getAllActions`）上で**敵側のあらゆる合法応手に対して指定手数以内の必勝（詰み）が成立すること、かつより短い手数での自明な詰みが存在しないこと**を完全ミニマックス探索で自動証明（全110問PASS）。
  - プレイ中は別解を含め、指定手数以内に勝利条件を満たした全手順を正解として判定。
- **プレイ支援機能**：
  - 2段階ヒント（ヒント1：狙い・カード効果の考え方 ／ ヒント2：現局面からの具体的な次の一手を探索器が提示）。
  - **1手戻す（Undo）**・**最初からやり直す（Reset）**・クリア解説表示・次問遷移。
  - クリア印（`済`）を `localStorage`（`challengeCleared`）に永続化、パック／難易度／単独・混合／進捗フィルタを搭載。

---

## 5. 検証結果

### 5-1. ビルド・自動テスト
- `npm run build`：成功（`dist/app.js` / `dist/sim-worker.js` / `dist/sim.js`）
- `node --test tests/engine.test.ts tests/online.test.ts tests/cpu-algorithms.test.ts tests/big-match.test.ts tests/sim-gui.test.ts tests/challenges.test.ts`：**全67件 PASS / FAIL 0**
  - 既存テスト全62件 PASS
  - 新規チャレンジモード・全110問ミニマックス探索検証・チュートリアル道場8課検証 5件 PASS

### 5-2. Playwright 実機ブラウザ E2E・オンラインBO3検証（`scripts/verify-graphics-update.mjs`）
- **コンソールエラー／ページエラー：0件**
- **ドラフト画面**：9枚表示・ホバーによる右常設パネル即時更新（移動範囲図＋射程図）・相手ピック朱枠ハンコを確認。
- **対戦画面**：3カラム常設（左番付＋侵食ゲージ・中央大盤面＋ダメージ予測・右常設詳細＋ログ）・ホバー即時更新（選択状態非破壊）を確認。
- **札一覧テーブル**：全54枚表示・HPソート・ホバー詳細プレビューを確認。
- **チャレンジモード実プレイ**：詰将棋クリア→`localStorage`永続化・2段階ヒント表示を確認。
- **チュートリアル道場実プレイ**：講座クリア→`localStorage`永続化を確認。
- **アーケード記録カードPNG出力**：正常生成を確認（`turn-ta-arcade-20270102-0wins.png`・86,600 bytes）。
- **オンライン対戦（BO3・2タブ完走）**：PeerJS P2P 2タブ間で設定同期・同意・ドラフト・配置・バトル・BO3シリーズ決着まで完走（コンソールエラー0）。
- **モバイルフォールバック（390×844）**：タイトル→詰将棋選択の正常遷移・操作性を確認。

---

## 6. スクリーンショット一覧（1920×1080 / 1366×768 全24枚）

### 1920×1080
- タイトル画面：`screenshots/graphics-update/1920x1080-01-title.png`
- ドラフト画面（ホバー詳細表示）：`screenshots/graphics-update/1920x1080-02-draft.png`
- 対戦画面（3カラム・ダメージ予測・ホバー詳細）：`screenshots/graphics-update/1920x1080-03-battle.png`
- 対戦選択画面：`screenshots/graphics-update/1920x1080-04-match-select.png`
- 札一覧（比較テーブル＋常設詳細）：`screenshots/graphics-update/1920x1080-05-dex-table.png`
- 設定画面：`screenshots/graphics-update/1920x1080-06-settings.png`
- ストーリー選択画面：`screenshots/graphics-update/1920x1080-07-story-select.png`
- ストーリー会話（拡大イベント画＋高可読性セリフ）：`screenshots/graphics-update/1920x1080-08-story-adv.png`
- チュートリアル道場（全8課一覧）：`screenshots/graphics-update/1920x1080-09-tutorial-dojo-select.png`
- チュートリアル道場（演習画面）：`screenshots/graphics-update/1920x1080-10-tutorial-dojo-lesson.png`
- チャレンジモード選択（全110問）：`screenshots/graphics-update/1920x1080-11-challenge-select.png`
- チャレンジモード対局（2段階ヒント展開）：`screenshots/graphics-update/1920x1080-12-challenge-play-hint.png`

### 1366×768
- タイトル画面：`screenshots/graphics-update/1366x768-01-title.png`
- ドラフト画面：`screenshots/graphics-update/1366x768-02-draft.png`
- 対戦画面：`screenshots/graphics-update/1366x768-03-battle.png`
- 対戦選択画面：`screenshots/graphics-update/1366x768-04-match-select.png`
- 札一覧（比較テーブル＋常設詳細）：`screenshots/graphics-update/1366x768-05-dex-table.png`
- 設定画面：`screenshots/graphics-update/1366x768-06-settings.png`
- ストーリー選択画面：`screenshots/graphics-update/1366x768-07-story-select.png`
- ストーリー会話：`screenshots/graphics-update/1366x768-08-story-adv.png`
- チュートリアル道場（全8課一覧）：`screenshots/graphics-update/1366x768-09-tutorial-dojo-select.png`
- チュートリアル道場（演習画面）：`screenshots/graphics-update/1366x768-10-tutorial-dojo-lesson.png`
- チャレンジモード選択：`screenshots/graphics-update/1366x768-11-challenge-select.png`
- チャレンジモード対局（ヒント展開）：`screenshots/graphics-update/1366x768-12-challenge-play-hint.png`
