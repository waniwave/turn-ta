# ターンタ（TURN-TA）オンライン対戦 設定選択＋BO3 実装・検証レポート

更新日: 2027-01-02  
成果物ディレクトリ: `C:\Users\waniw\turn-ta-build\`  
対象発注書: `antigravity-brief-online-options.md`

---

## 1. 実装サマリー・制約遵守確認

- **ゲーム本体のルール・カード数値・裁定は無変更**（`src/engine/`・`src/expansions/` は未改変。完全情報の原則を維持）。
- **ファイル保全**：かずきのファイル削除0件、`assets/audio/bgm-battle.mp3`（783,360 bytes）未改変（`assets/audio` 上書き削除なし）、GitHub push未実施。
- **ホスト側設定選択（ルーム作成画面）**：CPU対戦と同じ設定をホスト待機画面（`host-waiting`）から直接選択・リアルタイム同期できるように実装。
  - **カードセット**：実装済み弾のON/OFFトグル（第1弾：基本／第2弾：カレー編／第3弾：格ゲー編）。`EXPANSION_SLOTS`（`implemented: true`）と `getAllExpansions()` から動的に生成するため、将来の追加弾も自動表示される（最低1弾ON必須ガード維持）。
  - **抽選方式**：競技抽選／完全ランダム
  - **勝利条件**：3体全滅／2体破壊戦
  - **対戦形式**：1本勝負（BO1）／**BO3（2本先取）**（`localStorage` 永続化対応）
  - **ドラフト先手**：ランダム／ホスト先手／ゲスト先手（既存3択を維持）
- **ゲスト側表示と同意・退出**：
  - 入室時にホスト設定（カードセット・抽選方式・勝利条件・対戦形式・ドラフト先手）を一覧表示。
  - **「この設定に同意して準備完了」**（`GUEST_READY` 送信）を押すまで、ホスト側の「対局を開始する」ボタンは無効。
  - 同意後にホストがいずれかの設定を変更した場合、`configRevision` をインクリメントして双方の同意状態を自動リセットし、ゲストへ「ホストが設定を変更しました。内容を確認して再度同意してください。」と通知。
  - 設定が合わない場合は **「設定が合わないため退出」** から即退出して対戦選択画面へ戻れる。
- **バージョン不整合チェック**：
  - `ONLINE_PROTOCOL_VERSION = 2` と `APP_VERSION`（`v1.8`）およびカードセットIDの存在確認を、`HELLO` / `ROOM_CONFIG` / `MATCH_INIT` / `STATE_SYNC` の全経路で双方向検証。
  - 不一致時は `VERSION_MISMATCH` を返送して接続を遮断し、双方に明確なエラーを表示して対戦を開始しない。
- **切断・再接続（`STATE_SYNC` 復帰）**：
  - `STATE_SYNC` に `OnlineSeriesState`（`seriesId`・`matchFormat`・`gameNumber`・`scores`・`draws`・`game1DraftFirst`・`recordedGameNumber`・`seriesWinner`）を同梱。
  - 対局中（ドラフト・配置・バトル）およびBO3ゲーム間リザルト待機中の切断から「再接続を試す」で復帰しても、盤面状態・手番・BO3スコア・ゲーム番号を完全に復元する。

---

## 2. BO3 進行仕様（先後入れ替え・引き分け時の表示方針）

### 2-1. 先手後手の入れ替え方針
- シリーズ開始時（第1戦開始時）にホスト設定 `draftFirstPref`（`host` / `guest` / `random`）から **第1戦のドラフト先手 `game1DraftFirst`**（`'A'`=ホスト または `'B'`=ゲスト）を確定し、`OnlineSeriesState.game1DraftFirst` としてホスト・ゲスト間で共有する。
- 第 $N$ 戦（$N = 1, 2, 3, \dots$）のドラフト先手とバトル先攻は以下の純粋関数で一意に決定する（`src/net/onlineSeries.ts`）：
  - **奇数戦（第1戦・第3戦・第5戦…）**：ドラフト先手 = `game1DraftFirst` ／ バトル先攻 = 相手側
  - **偶数戦（第2戦・第4戦・第6戦…）**：ドラフト先手 = `otherSide(game1DraftFirst)` ／ バトル先攻 = `game1DraftFirst`
- 各ゲームは毎回新規シードで通常通りドラフト→初期配置→バトルを実施する。
- 引き分けが発生した場合もゲーム番号 $N$ をインクリメントするため、次戦の先手後手も通常通り交互に入れ替わる。

### 2-2. スコア表示・シリーズ決着・再戦
- **対戦画面ヘッダー**：BO3対局中（ドラフト／配置／バトル／決着）は常に自分視点のスコアバッジ（例：`BO3 第2戦 1-0`、引き分け発生時は `BO3 第3戦 1-0 引1`）を表示。対局メニューモーダル内にもBO3進行状況を表示。
- **結果画面（ゲーム終了時・シリーズ決着時）**：
  - 自分視点のスコアボード（勝星ドット2個＋スコア数値＋次戦のドラフト先手予告）を表示。
  - 未決着時（両者とも2勝未満）はゲストが「第N+1戦の準備完了」（`NEXT_GAME_READY`）を通知でき、ホストが「次のゲームへ（第N+1戦を開始）」で次ゲームへ移行。
  - いずれかが2勝に到達するとシリーズ決着画面（「シリーズ勝利！」「シリーズ敗北」）を表示し、ホストの「同一設定でもう一度BO3（再戦）」／ゲストの「再戦をリクエスト」から**同一ルーム・同一設定のまま新BO3シリーズ（第1戦・0-0）を開始**できる。

### 2-3. 引き分けが続いた場合の表示方針（上限なし）
- 引き分けのゲームは `scores.A` / `scores.B` を加算せず、`draws` のみ加算し、無限ループ防止の上限は設けずに次ゲームへ進む（先手入れ替えは通常通り）。
- **1回以上の引き分けがある場合**：
  - ヘッダーバッジに `引{draws}` を併記（例：`BO3 第3戦 0-0 引2`）。
  - リザルト画面サブタイトルで「引き分けは勝ち数に数えません（現在 0-0（引分2））。先後を入れ替えて第3戦へ。」と案内。
  - BO3スコアボード内に `引き分け：{draws}戦（勝数加算なし）` を表示。
- **2回以上の引き分け（連続・複数引き分け）が続いている場合**：
  - スコアボード内の引き分け表示を `引き分け：{draws}戦（勝数加算なし・2本先取まで上限なしで継続）` に拡張し、ゲーム番号（第4戦・第5戦…）が増える理由と「上限なく2本先取まで継続する」仕様をプレイヤーへ明示する。

---

## 3. 変更・追加ファイル一覧

| ファイル | 内容 |
|---|---|
| `src/types.ts` | `OnlineMatchFormat = 'bo1' \| 'bo3'` を追加 |
| `src/storage/settings.ts` | `PersistedSettings` に `onlineMatchFormat` を追加・読込／保存対応 |
| `src/net/onlineSeries.ts` | 新規作成。`ONLINE_PROTOCOL_VERSION = 2`、設定正規化、バージョン／拡張セット互換性検証、BO3シリーズ状態管理（先後交互決定・冪等な勝敗/引分記録・視点別スコア整形）を純粋関数として実装 |
| `src/net/peerClient.ts` | `OnlineMessage` に `version` / `protocolVersion` / `configRevision` / `series`、`GUEST_READY` / `NEXT_GAME_READY` / `VERSION_MISMATCH` を追加。不整合クライアント遮断用の `closeActiveConnection()` を追加 |
| `src/main.ts` | ホスト側設定UI（カードセット動的ON/OFF・抽選・勝利条件・BO1/BO3・先手）、ゲスト側設定確認＆同意/退出UI、設定変更時の同意自動リセット、バージョン不整合エラー遮断、BO3ゲーム間進行・シリーズ決着・同一設定再戦・`STATE_SYNC` BO3復帰を実装 |
| `styles.css` | ホスト設定パネル、動的カードセットチップ、ゲスト同意通知、ヘッダーBO3スコアピル、結果画面BO3スコアボード、iPhone SE（375×667）向けゼロスクロール調整を追加 |
| `tests/online.test.ts` | 新規作成。設定正規化、バージョン／プロトコル／未知弾不整合拒否、BO3先後交互、2-0/2-1決着、冪等性、連続引き分け、BO1決着、クローン検証のユニットテストを追加 |
| `scripts/verify-online-options.mjs` | 新規作成。実機2タブPeerJS P2Pによるホスト設定ライブ同期・同意リセット・不一致退出・バージョン不整合遮断・BO3完走・途中切断`STATE_SYNC`復帰・同一ルーム再戦のE2E検証スクリプト |
| `dist/app.js` / `dist/sim.js` / `dist/sim-worker.js` | `npm run build` により再ビルド |

---

## 4. 検証結果

### 4-1. ビルド・ユニットテスト
- **ビルド**：`npm run build` 成功（`dist/app.js`, `dist/sim-worker.js`, `dist/sim.js`）。
- **全ユニットテスト**：`node --test tests/engine.test.ts tests/online.test.ts tests/cpu-algorithms.test.ts tests/big-match.test.ts tests/sim-gui.test.ts` → **62 / 62 PASS**（失敗 0）。

### 4-2. 実機2タブ PeerJS P2P E2E 検証（`node scripts/verify-online-options.mjs`）
- **ホスト設定UIゼロスクロール確認**：`390×844` / `375×667` / `1280×800` 全解像度でスクロールなし（`scrollHeight <= clientHeight`）。
- **バージョン不整合検証**：`v1.7 (proto v1)` のゲスト接続をホストが拒否し、双方に `[data-online-version-error="1"]` を表示、ホスト開始ボタン無効化を確認（`screenshots/online-version-mismatch-guest.png`）。
- **ホスト設定ライブ同期＆ゲスト同意・退出**：
  - ホストで第1弾＋カレー編＋格ゲー編（54枚）・完全ランダム・2体破壊戦・BO3・ホスト先手へ変更 → ゲスト画面へ即時反映（`screenshots/online-host-options-bo3.png`, `screenshots/online-guest-consent-bo3.png`）。
  - ゲスト同意前はホスト開始ボタン無効 → 同意後に有効化 → ホストが設定変更すると同意が自動リセットされ通知表示。
  - 「設定が合わないため退出」で対戦選択画面へ戻れることを確認。
- **BO3 実機2タブ完走（1-2 決着）**：
  - 第1戦（`draftFirst=A`）：ホスト勝利 → スコア `1-0`（`screenshots/online-bo3-g1-result-host.png`）
  - 第2戦（`draftFirst=B` に先後交代）：ヘッダー表示 `BO3 第2戦 1-0` / `0-1` を確認。バトル2手目でゲスト切断を発生させ（`screenshots/online-bo3-disconnect.png`）、「再接続を試す」から `STATE_SYNC` により盤面・手数・`BO3 第2戦 スコア 1-0` を完全復元 → ゲスト勝利で `1-1`。
  - 第3戦（`draftFirst=A` に再交代）：ヘッダー表示 `BO3 第3戦 1-1` → ゲスト勝利で **Host 1 - 2 Guest（BO3決着）**（`screenshots/online-bo3-series-final-guest.png`）。
- **同一ルーム・同一設定再戦**：決着画面から再戦開始し、同一ルームコード・同一設定（3弾54枚・2体破壊戦・BO3）のまま新シリーズ第1戦（`0-0`）へ遷移することを確認。
- **コンソールエラー / ページエラー**：全タブ通じて **0件**。
