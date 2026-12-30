# ターンタ（TURN-TA）格ゲー編ストーリー実装・検証レポート

更新日: 2026-12-30  
成果物ディレクトリ: `C:\Users\waniw\turn-ta-build\`  
対象発注書: `antigravity-brief-combo-story.md`  
脚本正本: `story-combo-script-v1.md`（全4話・一字一句無改変）

---

## 1. 実装サマリー・制約遵守確認

- **ゲーム本体のルール・カード数値・裁定は一切無変更**（`src/engine/`、`src/expansions/` は未改変、完全情報の原則維持）。
- **脚本セリフ・ト書き完全一致**：`story-combo-script-v1.md` の全4話（導入会話・結末会話・ハイタの関西弁含む）を一字一句変更せずに実装。自動テストで脚本Markdownと100%完全一致を検証済み。
- **イベント画正本使用（差し替えなし）**：ねいろ切り分け済みの4枚を各話導入冒頭に表示。
  - 第1話（ID:9・オヌキ）：`assets/story/combo-ep1-onuki.jpg`
  - 第2話（ID:10・トキドウ）：`assets/story/combo-ep2-tokidou.jpg`
  - 第3話（ID:11・ハイタ）：`assets/story/combo-ep3-haita.jpg`
  - 第4話（ID:12・ウメバラ）：`assets/story/combo-ep4-umebara.jpg`
- **既存仕組みの流用・進行保存**：
  - ストーリー選択画面に第3弾タブ「第3弾：格ゲー編」を追加（ID 9〜12。第1弾1〜4・カレー編5〜8の続き）。
  - カレー編第4話（ID:8）クリアで第3弾第1話（ID:9）が解放され、以降順次解放。クリア印・未到達ロック・再プレイ・敗北時再挑戦・`localStorage` 永続化（1〜12話対応）を確認済み。
- **ファイル保全**：かずきのファイル削除0件、`assets/audio/bgm-battle.mp3`（783,360 bytes）未改変（`assets/audio` 上書き削除なし）、GitHub push未実施。

### 変更・追加ファイル一覧

| ファイル | 内容 |
|---|---|
| `src/data/story.ts` | `StoryArcId` に `'exp03'`、`StorySceneId` に稽古場4シーンを追加。`STORY_ARCS` に第3弾メタ情報追加。`STORY_EPISODES` にID 9〜12（オヌキ・トキドウ・ハイタ・ウメバラ戦）を追加 |
| `src/storage/settings.ts` | `storyClearedEpisodes` の読込バリデーション範囲を `1〜8` → `1〜12` に拡張 |
| `src/main.ts` | 第3弾タブ選択・ラベル（ヘッダー／リザルト／会話上部／女将肩書）・稽古場4シーン背景装飾・テスト用進行設定を3弾対応に一般化 |
| `styles.css` | 稽古場4シーン（`combo_entrance` / `combo_ruler` / `combo_fivegods` / `combo_innermost`）および稽古場暖簾装飾を追加。モバイル幅（`<=560px`）で3タブ＋進行ピルがはみ出さないようレスポンシブ調整 |
| `tests/engine.test.ts` | ID 9〜12の解放順・CPU固定構成・誘導プール・イベント画存在・`story-combo-script-v1.md` との一字一句一致を検証するユニットテストを追加 |
| `tests/story-sim.ts` | 格ゲー編全4話（ID 9〜12）の2,000試合難易度シミュレーションを追加（結果ログ：`combo-story-sim-results.log`） |
| `scripts/verify-combo-story.mjs` | Playwrightによるロック／解放、全4話イベント画読込、全セリフ可視性、導入→対戦→敗北再挑戦→勝利結末→リロード後 `localStorage` 永続化、多解像度ゼロスクロールE2E検証 |
| `dist/app.js` / `dist/sim.js` / `dist/sim-worker.js` | `npm run build` により再ビルド |

---

## 2. 対戦設計・難易度設定（ID 9〜12）

| ID | 話数・タイトル | 対戦相手 | CPU固定構成 | CPU難易度 | プレイヤー推奨札（9枚誘導プール内） |
|---|---|---|---|---|---|
| 9 | 第1話『でもどっかで撃たなきゃじゃん』 | 常連客・オヌキ | `misunderstood_okizeme`, `one_frame_chance`, `coin_stack_spectator` | `story1`（易） | `unblockable_claim`, `chair_scrape_sound`, `one_frame_chance` |
| 10 | 第2話『距離42センチと、意図は何なの』 | 理詰めの客・トキドウ | `yukkuri_fast`, `forgotten_combo_finger`, `bad_footsies` | `story2`（易〜中） | `corner_freeze`, `failed_throw_tech`, `one_frame_chance` |
| 11 | 第3話『稽古場五神と、真顔の「是非」』 | 稽古場五神・ハイタ | `crow_pigeon_turf`, `bgm_only_listener`, `crouching_mp` | `story3`（中） | `jab_spam_man`, `failed_throw_tech`, `cabinet_ashtray` |
| 12 | 第4話『背水の連繋、ただ勝つだけじゃだめなんだ』 | 伝説の常連・ウメバラ | `onomatopoeia_gamer`, `unblockable_claim`, `failed_throw_tech` | `story4`（中・ボス） | `bgm_only_listener`, `crouching_mp`, `dead_button_stick` |

---

## 3. 難易度シミュレーション結果（各シナリオ 2,000 試合）

コマンド：`node tests/story-sim.ts 2000`（プレイヤー側 = `normal` CPU、ログ：`combo-story-sim-results.log`）

| 話数 | シナリオ | 勝 | 負 | 分 | 勝率（全体） | 勝率（決着） | 平均T |
|---|---|---:|---:|---:|---:|---:|---:|
| **第1話（ID:9・story1・易）** | `[normal比較]` ランダム3枚 | 991 | 925 | 84 | 49.5% | 51.7% | 27.9 |
| | `[story1]` **推奨（ガード不能／椅子／1フレ）** | 1999 | 1 | 0 | **100.0%** | **100.0%** | 19.7 |
| | `[story1]` 連繋軸②（椅子／1フレ／昔の指） | 2000 | 0 | 0 | **100.0%** | **100.0%** | 19.6 |
| | `[story1]` 素打点軸（弱パン／起き攻め／灰皿） | 1955 | 9 | 36 | **97.8%** | **99.5%** | 28.8 |
| | `[story1]` プールランダム3枚（総合） | 1678 | 210 | 112 | **83.9%** | **88.9%** | 26.2 |
| **第2話（ID:10・story2・易〜中）** | `[normal比較]` ランダム3枚 | 788 | 666 | 546 | 39.4% | 54.2% | 28.5 |
| | `[story2]` **推奨（画面端／右手／1フレ）** | 1887 | 34 | 79 | **94.3%** | **98.2%** | 24.8 |
| | `[story2]` 別解①（画面端／弱パン／右手） | 1694 | 123 | 183 | **84.7%** | **93.2%** | 29.1 |
| | `[story2]` 火力押し（ガード不能／1フレ／弱パン） | 1971 | 19 | 10 | **98.6%** | **99.0%** | 24.9 |
| | `[story2]` プールランダム3枚（総合） | 1355 | 293 | 352 | **67.8%** | **82.2%** | 28.4 |
| **第3話（ID:11・story3・中）** | `[normal比較]` ランダム3枚 | 267 | 1702 | 31 | 13.4% | 13.6% | 25.8 |
| | `[story3]` **推奨（弱パン／右手／灰皿）** | 1388 | 427 | 185 | **69.4%** | **76.5%** | 29.8 |
| | `[story3]` 別解①（画面端／椅子／弱パン） | 722 | 1082 | 196 | 36.1% | 40.0% | 29.7 |
| | `[story3]` 別解②（アケコン／起き攻め／ガード不能） | 1428 | 522 | 50 | **71.4%** | **73.2%** | 26.4 |
| | `[story3]` プールランダム3枚（総合） | 1043 | 836 | 121 | **52.1%** | **55.5%** | 28.4 |
| **第4話（ID:12・story4・中・ボス）** | `[normal比較]` ランダム3枚 | 373 | 1622 | 5 | 18.6% | 18.7% | 24.0 |
| | `[story4]` **推奨（BGM／しゃがみ中P／アケコン）** | 1576 | 377 | 47 | **78.8%** | **80.7%** | 25.4 |
| | `[story4]` 防御反撃（カラス／BGM／しゃがみ中P） | 1436 | 491 | 73 | **71.8%** | **74.5%** | 26.3 |
| | `[story4]` 速攻メタ（アケコン／1フレ／早口） | 1225 | 709 | 66 | **61.3%** | **63.3%** | 25.4 |
| | `[story4]` 推奨外（弱パン／ガード不能／早口） | 772 | 1052 | 176 | 38.6% | 42.3% | 28.4 |
| | `[story4]` プールランダム3枚（総合） | 923 | 972 | 105 | **46.2%** | **48.7%** | 27.1 |

- **評価**：全4話とも推奨編成で **69.4%〜100.0%**（決着勝率 **76.5%〜100.0%**）と易しめの勝率を確保。各話に複数解法（第4話ボスも防御反撃71.8%・速攻メタ61.3%）が存在しパズル化せず、第1弾・カレー編と同等の段階的難易度カーブとなっている。

---

## 4. 検証結果

- **ビルド**：`npm run build` 成功（`dist/app.js`, `dist/sim-worker.js`, `dist/sim.js`）。
- **ユニットテスト**：`node --test tests/engine.test.ts tests/cpu-algorithms.test.ts tests/big-match.test.ts tests/sim-gui.test.ts` → **57 / 57 PASS**（失敗0。格ゲー編脚本一字一句一致テスト含む）。
- **Playwright E2E・画面検証**：`node scripts/verify-combo-story.mjs` → **ALL PASS**
  - コンソールエラー / ページエラー：**0件**（※ PC側正本に無い `assets/audio/bgm-story.mp3` の既知404のみ従来スクリプト同様除外、その他0件）。
  - 全4話イベント画の読込成功（`naturalWidth > 0`）と導入・結末全セリフ可視性を確認。
  - 導入→対戦遷移、敗北時再挑戦、勝利→結末会話→リロード後の `localStorage` 永続化を確認。
  - `390×844` / `375×667` / `390×664` / `1280×800` の全解像度でゼロスクロール・3タブ無はみ出しを確認（スクリーンショット：`screenshots/combo-story-*.png`）。
