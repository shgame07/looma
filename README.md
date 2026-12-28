# Looma

Looma は日報・ToDo・予定・メモをまとめて管理する、端末内保存のアプリです。PC版とスマホ版を配布しています。

- 紹介サイト: https://shgame07.github.io/looma/
- PC版 v1.80: [looma-v1_80.html](looma-v1_80.html) をChromeまたはEdgeで開きます。
- スマホ版 v1.81m: [Looma mobile edition](https://shgame07.github.io/looma/looma-mobile-edition/)
- スマホ版ZIP: [looma-mobile-edition.zip](looma-mobile-edition.zip)
- FAQ: https://shgame07.github.io/looma/faq.html
- 使い方: https://shgame07.github.io/looma/usage.html
- 更新履歴: https://shgame07.github.io/looma/updates.html

PC版はPC・Chromebook向けです。スマホ版はiOS 26以降のiPhoneと、AndroidのChrome最新版に対応します。データはそれぞれの端末内に保存され、自動同期しません。必要なときにファイルか無線で統合できます。利用条件は[LICENSE](LICENSE)を確認してください。

## サイトの更新手順（v1.35〜）

サイトの版番号とアプリの版番号は `site-config.js` が一元管理しています。
新しい版を公開するときは、次の順で進めてください。

1. PC版ファイル（`looma-v1_XX.html`）とスマホ版一式（`looma-mobile-edition/` の中身と `looma-mobile-edition.zip`）を差し替える。
2. `site-config.js` の `pc` / `mobile` を新しい版番号に書き換える。ページ内の版番号表示とPC版のダウンロード先は自動で追随します。
3. サイト自体を変えたときは `site` の版番号を上げ、`index.html` 内の `?v=` を同じ値にそろえる。
4. `updates.html` に更新履歴を追加する。

### 守ること

- `looma-mobile-edition/` のフォルダ名と置き場所は絶対に変えないでください。インストール済みのスマホ版はこのURLから更新を受け取り、データもこのURLに紐づいています。移動・改名すると、更新が届かなくなり、入れ直しが必要になります。
- スマホ版を差し替えるときは、`index.html` と `sw.js` を必ずセットで更新してください（`sw.js` が変わらないと、端末が新しい版に気づきません）。
- 旧版のPC版ファイル（`looma-v1_50.html` など）は、過去のリンクのために残してあります。
