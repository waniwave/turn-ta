# ターンタ（TURN-TA）控え出撃操作の修正・回帰検証レポート

更新日: 2027-01-03  
成果物ディレクトリ: `C:\Users\waniw\turn-ta-build\`  
対象発注書: `antigravity-brief-reserve-fix.md`

---

## 1. 原因特定（グラフィックアップデート後の控え出撃不能）

1. **PC左番付パネルの `data-action` 不一致（主原因）**
   - グラフィックアップデートで PC レイアウト（`>= 1024px`）では盤面下の `.reserve-bar` を非表示にし、左常設の「両軍番付」パネル（`src/ui/pcPanels.ts`：`renderPermanentSideBanzuke`）から控えを出撃させる構造へ移行した。
   - しかし `pcPanels.ts` が自軍控えカードに付与していた `data-action="toggle-deploy"` に対応するクリックハンドラが `src/main.ts` に存在せず（`src/main.ts` は `tap-own-reserve` のみを処理）、さらに `data-card-id` 属性も未付与だったため、PC画面で控えカードをクリックしても一切反応しなかった。
2. **副次的な不具合・PC表示欠落**
   - **PC中央操作バーの配色視認性**：`.pc-center-action-deck` の暗い背景（`#171a2e`）に対して `.deck-hint`（`#171a2e`）／`.deck-hint.is-deploy`（`#145e57`）／`.deck-hint.is-warn`（`#4a4e69`）が暗色のまま継承され、出撃案内・出撃不可理由が読めない状態だった。
   - **出撃不可理由の表示不足**：最後列満員時・相手手番中・案内手順優先時の状態表示および右常設詳細パネルへの出撃可否ステータス表示が不足していた。
   - **ストーリー第1話固定チュートリアル（手番11）**：PC左番付の控えカードに `.tut-target-reserve` の強調表示および非出撃手番時のガードが反映されていなかった。
   - **敵控え・撃破済みカードのクリック属性**：`pcPanels.ts` の `inspect-reserve` に `data-side` が無く常に `A` 側扱いになり、撃破済み駒にも `inspect-reserve` が付いていた。また `data-hover-uid` が重複出力されていた。
   - **ホットシート（`mode: 'hotseat'`）**：`localSide()` が常に `'A'` を返していたため、2P（`'B'`）側の控え選択・出撃操作が切り替わらなかった。
   - **モード切替時の残留状態**：道場・詰将棋からストーリー／アーケードへ遷移した際、`challengeRuntime`／`activeTutorialLessonId` がリセットされずCPU進行が停止する経路があった。

---

## 2. 修正内容

- **`src/ui/pcPanels.ts`**
  - 左番付の自軍控えカードのアクションを `data-action="tap-own-reserve"`（`data-card-id` / `data-side` / `data-reserve-side` / `data-reserve-state` 付き）に統一。
  - 出撃可否と理由を明確に表示：
    - 出撃可能時：`出撃可（空きN）▸`／選択中は `出撃先を選択中（空きN）`（`.is-can-deploy` / `.is-deploy-active`）
    - 最後列満員時：`出撃不可：最後列満員`（`.is-deploy-blocked`）
    - 相手手番時：`出撃待機（相手手番）`（`.is-waiting`）
    - 盤面残り1体＋控え残存時の全滅敗北警告（`⚠残1体・全滅敗北`）を表示。
    - ストーリー第1話固定チュートリアル時の対象ハイライト（`.tut-target-reserve`）と非対象マスク（`.tut-masked`）を追加。
  - 右常設の札詳細パネル（`renderPermanentInspectorPanel`）に、控えカード確認時の出撃可否・不可理由チップ（`出撃可能（最後列空きNマス・出撃ターン行動不可）` / `出撃不可（自陣最後列が満員）` / `出撃待機（相手の手番）`）を追加。
  - 敵控えの `data-side` 欠落・撃破済みカードの `open-detail` 振り分け・`data-hover-uid` 重複を修正。
- **`src/main.ts`**
  - `tap-own-reserve` に加え `toggle-deploy` も互換ハンドラとして処理し、クリック時にホバープレビューをクリアして控えカード詳細と出撃モードを確実に同期。
  - `Escape` キーでの出撃モード解除、および `role="button"` カードのキーボード（`Enter` / `Space`）操作に対応。
  - 最後列満員状態で控えをクリックした際、盤面の最後列3マスに `.hl-deploy-blocked` を表示し、中央操作バーに `出撃不可：自陣最後列3マスがすべて埋まっています（駒を動かして空きマスを作ってください）` を明示。
  - `localSide()`・ラベル・配置フェーズ遷移を `mode: 'hotseat'` に対応させ、1P（Side A）・2P（Side B）双方で控え出撃を操作可能に修正。
  - `startStoryBattle` / `startArcadeStageMatch` で道場・詰将棋のランタイム状態を確実にクリア。
- **`styles.css`**
  - `.pc-center-action-deck .deck-hint` 系（通常／`.is-deploy`／`.is-warn`／`.is-active`）のコントラストをダーク背景向けに修正。
  - PC盤面の `.cell.hl-deploy`（侵食マス上でも明瞭な青緑ハイライト＋`出撃`バッジ）と `.cell.hl-deploy-blocked`、左番付控えカードの各状態スタイルを追加。

---

## 3. 制約遵守確認

- **ルール・カード数値・裁定**：`src/engine/`、`src/expansions/`、`src/data/story.ts`、`src/data/tutorialEp1.ts` は無変更。
- **ファイル・素材保全**：かずきのファイル削除0件、`assets/audio/bgm-battle.mp3`（783,360 bytes / `2026/12/27 14:18:21`）無改変。GitHub push 未実施。

---

## 4. 検証結果・追加した回帰テスト

### 4-1. ビルド・ユニットテスト（全71件 PASS / FAIL 0）
- `npm run build`：成功（`dist/app.js` / `dist/sim-worker.js` / `dist/sim.js`）
- 追加ユニットテスト：`tests/reserve-ui.test.ts`（4件：PC左番付の出撃アクション・空きマス数表示、最後列満員時の出撃不可理由、相手手番待機表示・敵控え属性、第1話チュートリアルハイライト・残1体全滅警告）
- 実行コマンド：`node --test tests/engine.test.ts tests/online.test.ts tests/cpu-algorithms.test.ts tests/big-match.test.ts tests/sim-gui.test.ts tests/challenges.test.ts tests/reserve-ui.test.ts` → **71 / 71 PASS**

### 4-2. Playwright E2E 回帰テスト（`scripts/verify-reserve-deploy.mjs`）
コンソールエラー／ページエラー **0件** で全経路 PASS：
1. **CPU対戦（PC 1366×768・第14巡侵食下）**：左番付控えクリック → 空き最後列2マスのハイライト確認 → `Escape`解除 → 再選択 → 最後列マスクリックで出撃完了（1手番消費・盤面配置・`reserve.A === null`）。
2. **出撃不可理由の表示（PC 1920×1080）**：
   - 最後列満員時：左番付に `出撃不可：最後列満員`、クリック時に盤面最後列3マスのブロック表示＋中央バー警告文＋右パネル理由表示を確認。
   - 相手手番時：左番付に `出撃待機（相手手番）`、クリックしても出撃モードにならず右パネルに待機理由を表示することを確認。
3. **ホットシート（`mode: 'hotseat'`・PC 1366×768）**：1P（Side A → `y=4`）と 2P（Side B → `y=0`・反転盤面）の双方が左番付控え選択→最後列クリックで出撃できることを確認。
4. **チャレンジモード（詰将棋 `exp01-30`「控え出撃で全滅を回避せよ」）**：左番付から控え『書き込み規制』を出撃→次手番で撃破しクリアまで完走。
5. **チュートリアル（全2経路）**：
   - **チュートリアル道場 第3課「控え出撃のタイミング」**：左番付から『書き込み規制』を出撃→撃破クリアまで完走。
   - **ストーリー第1話 固定チュートリアル（手番11）**：ドラフト〜配置〜手番10まで実操作で進め、手番11で左番付の『レオンの弾丸』が `.tut-target-reserve` で強調表示され、クリック→右端C5 `(2,4)` のみハイライト→出撃完了まで確認。
6. **オンライン対戦（PeerJS P2P 2タブ・PC 1366×768）**：ルーム作成・接続・ドラフト・配置後、ホスト（Side A → `y=4`）およびゲスト（Side B → `y=0`）の双方が左番付控えクリック→最後列空きマスクリックで出撃し、相手タブへ完全同期されることを確認。
7. **モバイルフォールバック（390×844）**：盤面下のコンパクト控え枠（`.reserve-slot`）からの出撃操作が引き続き動作することを確認。

### 4-3. 確認用スクリーンショット
- PC控え出撃ハイライト（1366×768・侵食下）：`screenshots/reserve-fix/01-pc-cpu-deploy-highlight.png`
- PC最後列満員による出撃不可理由表示（1920×1080）：`screenshots/reserve-fix/02-pc-blocked-backrow-full.png`
- PC第1話固定チュートリアル手番11 控えハイライト（1366×768）：`screenshots/reserve-fix/03-pc-ep1-tutorial-reserve-target.png`
