# ターンタ（TURN-TA）シミュレーターGUI 実装・検証レポート

更新日: 2026-12-30  
成果物ディレクトリ: `C:\Users\waniw\turn-ta-build\`  
対象発注書: `simulator-gui-brief.md`  
エントリページ: `sim.html`（本番リポジトリ直下の独立ページ・タイトル画面からのリンクなし）

---

## 1. 実装サマリー・制約遵守確認

- **ゲーム本体のルール・カード数値・裁定・本番UIは一切無変更**（`index.html`、`styles.css`、`src/main.ts`、`src/expansions/exp01..03/cards.ts`、`src/engine/cpu.ts`、`src/engine/arcadeCpu.ts` は未改変）。
- **独立ページ配置**：`sim.html` ＋ 専用スタイル `sim.css` ＋ 専用バンドル `dist/sim.js` / `dist/sim-worker.js`。ゲームの6色（`#171a2e` / `#efe6d0` / `#e2553f` / `#6cc8bd` / `#f2b648` / `#4a4e69`）とフォント（`Dela Gothic One` ＋ `Zen Kaku Gothic New`）に寄せた実用優先デザイン。
- **完全情報の原則維持**：シミュレーター内の全CPU・評価関数は公開状態のみを参照。
- **ファイル保全**：かずきのファイル削除0件、`assets/audio/bgm-battle.mp3`（783,360 bytes）未改変、GitHub push未実施。

### 追加・変更ファイル一覧

| ファイル | 役割・内容 |
|---|---|
| `sim.html` | 作者用シミュレーターGUIの独立HTMLページ（タイトル画面非リンク） |
| `sim.css` | シミュレーターGUI専用レスポンシブCSS（6色パレット準拠、PC/スマホ両対応） |
| `src/sim/cardVersions.ts` | 弾別・更新バージョン別のカード版データカタログ（`exp01 v0.9`, `exp02 v0.2/v0.3/v0.3.1/v0.3.2`, `exp03 v0.1/v0.3/v0.3.1/v0.3.2`、将来弾自動追加） |
| `src/sim/weightsCatalog.ts` | 学習済み重みカタログ（`weights-v1` / `weights-v0` 内蔵＋HTTP実行時 `data/cpu-weights/latest.json` 自動検出） |
| `src/sim/simRunner.ts` | フォーマット生成・バリデーション・決定論的スライス実行・集計・目安時間推定・ねいろ向け1行1指標ログフォーマッタ |
| `src/sim/simWorker.ts` | ブラウザ並列実行用 Web Worker エントリ |
| `src/sim/simApp.ts` | GUI状態管理・Web Worker Pool（動的チャンク配分／進捗表示／中断／途中集計／ソート＆フィルタ／コピー＆`.log`ダウンロード） |
| `scripts/build.mjs` | `dist/app.js` に加え `dist/sim-worker.js`（minify済）と `dist/sim.js`（`file://` 直開き用 Blob Worker フォールバック同梱）をビルド |
| `src/types.ts` | `MatchFormatConfig.expansionVersions?: Readonly<Record<string, string>>`（オプトイン拡張のみ） |
| `src/expansions/registry.ts` | シミュレーター限定スコープの `setSimCardOverrides()` 追加（本番は常に `null` で生データ無変更） |
| `src/engine/rules.ts` / `reducer.ts` | `expansionVersions` 指定時のみ過去版裁定（exp02 v0.2/v0.3、exp03 v0.1/v0.3）へ分岐するオプトインフック追加（未指定時は現行 v0.3.2 と100%同一動作） |
| `src/engine/simCpu.ts` | `normal` CPUがビッグマッチ（7×7）や任意サイズ盤面でも配置できるようシミュレーター側フォールバック追加（3×5標準は現行そのまま委譲） |
| `tests/sim-gui.test.ts` | 版データ・過去版裁定・現行/ビッグマッチ/任意フォーマット/ログ出力のユニットテスト4件 |
| `scripts/verify-simgui.mjs` | PlaywrightによるPC/スマホ/`file://`/本体無影響の自動E2E検証スクリプト |

---

## 2. 版データの持ち方（設計明記）

発注書要件「各弾の更新バージョンを持ち、過去バージョンのカード数値はデータとして保持し、選択時にその数値で回ること（版データの持ち方は設計しREPORTに明記）」に対して、以下の **二層ハイブリッド設計（差分パッチ＋オプトイン裁定タグ）** を採用しました。

### 2-1. カード数値・テキスト層（`src/sim/cardVersions.ts`）
- **現行版（`isCurrent: true`）**：`src/expansions/registry.ts` の登録済み生 `CardDef` をそのまま正本として参照（二重管理ゼロ）。今後、第4弾以降が `registry.ts` に追加された場合も `getExpansionVersionCatalog()` が動的に登録済み全弾を列挙し、自動でトグルと「現行」版エントリを生成します。
- **過去版（`isCurrent: false`）**：`KNOWN_EXPANSION_VERSIONS[expansionId]` 配列に各版のメタ情報（`versionId`, `label`, `summary`）と、現行カードに対する宣言的パッチ `cardPatches: Record<cardId, Partial<CardDef>>`（HP・移動・テキスト・キーワード等）を保持します。
- **適用スコープの隔離**：シミュレーション実行時に `buildSimCardOverrideMap()` でパッチ済み `CardDef` の `Map` を構築し、`try { setSimCardOverrides(map); ... } finally { setSimCardOverrides(null); }` で Web Worker 内の実行中のみ適用します。本番 `EXP01/02/03` 配列は一切書き換えず、実行後は必ず `null` に復帰します。

### 2-2. 効果・裁定差分層（`MatchFormatConfig.expansionVersions`）
過去版では HP だけでなく射程・パッシブ・連繋ルール自体が異なるカードがあるため、`MatchFormatConfig` にオプトインの `expansionVersions` を持たせ、`rules.ts` / `reducer.ts` の `getExp02RulesVersion(state)` / `getExp03RulesVersion(state)` 経由で分岐しています（未指定時は常に `'v0.3.2'`）。

### 2-3. 現時点で保持しているバージョン一覧

| 弾 | 版ID | 概要（現行 `v0.3.2` との主な差分） |
|---|---|---|
| **第1弾 (`exp01`)** | `v0.9`（現行） | 正本18枚（対策3枚底上げ反映済） |
| **カレー編 (`exp02`)** | `v0.3.2`（現行） | 激辛ターリーHP4・横列一律2ダメ／射程2リワーク適用済 |
| | `v0.3.1` | 激辛ターリー **HP5**（横列一律2ダメ） |
| | `v0.3` | 激辛ターリー **HP5**・調合横列焼き **主対象3ダメ／他2ダメ** |
| | `v0.2` | 敵隣接・前1マス主体11枚復元（ターリーHP5前横3マス3ダメ／ラッシー2〜3回復・攻バフなし／焦げ玉ねぎ被ダメ-1・反射なし／カレー隣接3ダメ／らっきょう・配分皿・辛さ100隣接／ナン・ガラムマサラ前1マス／レトルト移動先調合判定／福神漬け隣接or調合+1） |
| **格ゲー編 (`exp03`)** | `v0.3.2`（現行） | 投げ抜け右手HP4・アケコンHP3(特効3)・カラスHP4・マーク消費型連繋 |
| | `v0.3.1` | 投げ抜け右手 **HP5**・アケコン **HP4**（特効3ダメ）・カラスHP4 |
| | `v0.3` | カラス **HP5**・投げ抜け右手 **HP5（移動不可orマーク付き3ダメ）**・アケコン **HP4（特効4ダメ）** |
| | `v0.1` | **直前手番揮発型『連繋』**／カラス **HP5**・被弾時次ターン敵連繋封じ／BGM 1ダメ履歴リセット／擬音・アケコン(HP4・特効4)・1フレ(連繋3)・ガード不能(1ダメ)・右手(HP5)前1マス／指(連繋2)・しゃがみ中P隣接／早口連繋1回復 |

※ 将来、新しい版を追加する際は `src/sim/cardVersions.ts` の `KNOWN_EXPANSION_VERSIONS[expId]` にエントリを追加するだけで GUI のドロップダウンに自動反映されます。

---

## 3. 実装機能一覧

1. **カードセット＆バージョン選択**：第1弾／カレー編／格ゲー編（将来弾自動追加）のON/OFFトグル＋各弾のバージョン選択＋過去版選択時の差分サマリー警告表示。
2. **CPU＆学習済み重み選択**：A側・B側それぞれ独立して `現行通常`／`効率型(強)`／`効率型(弱)`／`人間型(強)`／`人間型(弱)` を選択可能。効率型では学習済み重み版（`weights-v1` / `weights-v0`、HTTP配信時は `data/cpu-weights/latest.json` の将来版も自動検出）をA/B独立指定可能（v1 vs v0 直接対決可）。先後設定（先後交互入替・ランダム・A先手固定・B先手固定）対応。
3. **盤面・ドラフト・侵食・試合数設定**：
   - ワンクリックプリセット：`現行（3×5・3ピック・控え1・プール9・侵食24T）`、`ビッグマッチ 50T / 40T / 60T（7×7・5ピック・控え2・プール15）`。
   - 任意サイズ（幅2〜11・高さ3〜11）、任意ピック・控え・プール枚数、競技抽選／完全ランダム、勝利条件（全滅・3体全滅・2体破壊・任意撃破数）、侵食開始ターン＆段階スケジュール編集・自動生成・追加削除。
   - 整合性バリデーション（例：初期配置＞盤面幅、プール枚数＞選択カード総数等を実行前に明示ブロック）。
4. **Web Worker Pool 並列実行**：
   - CPUコア数に応じた動的チャンク配分（最大16並列）でUIを一切ブロックせず高速実行。
   - 実行前の目安時間表示、リアルタイム進捗バー・経過時間・残り目安・試合/秒表示、**中断ボタン**（即座に全Workerを `terminate()` し、完了済みチャンクの途中集計結果＆ログを表示）。
   - HTTP/HTTPS では `dist/sim-worker.js` を使用、ローカル直開き（`file://`）でも内蔵バンドルから **Blob Web Worker Pool** を自動生成して並列実行可能。
5. **結果表示＆ねいろ向けログ書き出し**：
   - サマリーKPI：中央値（＋平均・P10/P25/P75/P90/P95）、引き分け率、ドラフト先手／バトル先攻勝率、A側 vs B側勝率、調合発動率（＋カレー変身）、連繋発動率（＋片側発動勝率）、決着内訳、要注意保持勝率。
   - カード別成績表：弾フィルタ・区分フィルタ・名称検索・全列ソート・勝率60%以上ハイライト。
   - **ねいろ読込用ログ（1行1指標形式）**：`renkei-stats.log` と同系統の `section | key | 日本語ラベル | 値` 書式。冒頭 `meta | run_info | 実行条件 | ...` にカードセット＋バージョン、A/B CPU＋重み版、盤面、侵食、抽選、勝利条件、試合数、シード、日時を必ず記録。コピー用テキストエリア＋ワンクリックコピー＋`.log` ファイルダウンロードの両方を装備。

---

## 4. 検証結果

### 4-1. ビルド＆ユニットテスト（全56件 PASS）
- `npm run build`：OK（`dist/app.js`, `dist/sim-worker.js` [152,659B], `dist/sim.js`）
- `node --test tests/engine.test.ts tests/cpu-algorithms.test.ts tests/big-match.test.ts tests/sim-gui.test.ts`：**56 / 56 PASS**（既存39＋CPU6＋ビッグマッチ7＋新規GUI/過去版4、失敗0）

### 4-2. Playwright ブラウザE2E検証（`node scripts/verify-simgui.mjs`）
- **コンソールエラー／ページエラー**：全シナリオ **0件**
- **現行プリセット（3×5・100試合・効率型(強) weights-v1 vs weights-v0）**：完走・KPI/54枚テーブル表示・コピー動作・`.log` ダウンロード（`sim-20261230-054816-3x5-exp01_exp02_exp03-100g.log`）確認 OK
- **ビッグマッチプリセット（7×7・侵食50T・100試合）＋過去版（`exp02@v0.2`・`exp03@v0.1`）**：完走・ログ冒頭条件と過去版HP（激辛ターリーHP5・カラスとハトHP5）反映を確認 OK
- **ブラウザ並列スループット実測（3×5・効率型(強)ミラー）**：**1,000試合 = 5.00秒**（200試合/秒・16並列）→ **25,000試合 換算 約125秒（約2分5秒）** でブラウザ完結可能
- **中断ボタン**：25,000試合実行中に即時停止＆エラー0を確認 OK
- **スマホ画面（375×812）**：横はみ出し **0px**、100試合実行・結果表示を確認 OK（スクリーンショット：`screenshots/simgui-mobile.png` / `screenshots/simgui-desktop-results.png`）
- **`file://` 直開き検証**：Blob Web Worker Pool による100試合完走・エラー0を確認 OK
- **ゲーム本体 `index.html` 無影響検証**：タイトル画面エラー0・`sim.html` へのリンク混入なしを確認 OK
