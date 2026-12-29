/* 1.92m 追加パッチ: 見た目と導線の統一(題名・色・ボタン・空状態・アイコン)(版番号は据え置き) */
/* 1.92m 追加パッチ: フォルダのピン留め・ピンの絵・編集中の⋮シート(版番号は据え置き) */
/* 1.92m 追加パッチ: メモのピン留め(版番号は据え置き) */
/* 1.92m 追加パッチ: メモのタイトル欄を下線1本に(版番号は据え置き) */
/* 1.90m 追加パッチ: 日付の欄の日本式表示・ダークモードの文字を白系に(版番号は据え置き) */
/* 1.90m 追加パッチ: 仕上げ(selectionchangeの監視を1つに・未使用hvAを削除・文言統一・使い方と初回ガイドの更新)(版番号は据え置き) */
/* 1.90m 追加パッチ: メモの表示切替を1つのボタンに、上部の余白を調整(版番号は据え置き) */
/* 1.90m 追加パッチ: メモ画面の見た目(上部を1段に・パンくず・空の表示・日付の表示)(版番号は据え置き) */
/* 1.90m 追加パッチ: バックアップ健全性チェック(最後の書き出し日の表示・30日の注意・書き出し後の検証)(版番号は据え置き) */
/* 1.90m 追加パッチ: メモを長押しドラッグでフォルダへ移動、メモ一覧の見た目を調整(版番号は据え置き) */
/* 1.90m 出し直し: メモの自動保存を修正(版番号は据え置き) */
/* 1.89m 出し直し: 不具合2件の修正(版番号は据え置き) */
/* 1.81m 出し直し: ＋ボタンの吸い付きと更新内容の形を修正(版番号は据え置き) */
/* 1.80m 出し直し5: ＋の選択肢の影が四角く切れる不具合を修正(版番号は据え置き) */
/* 1.80m 出し直し4: 使い方・仕様のうち、フォルダ選択などPC版だけの説明をスマホに合わせ、分かりにくい言葉を直した(版番号は据え置き) */
/* 1.80m 出し直し3: 使い方・仕様の文言を整理(版番号は据え置き) */
/* ===================================================================
   ★ アプリを更新するときは、まずこの2つを書き換える ★
   ・SW_VER   : 新しいバージョン番号(index.html の APPV と同じ値にする。出し直すときは必ず番号を上げる)
   ・SW_NOTES : 画面の「更新前の確認」に出す更新内容(1項目=1行。必ず【追加した項目】【変更した項目】【削除した項目】の3つに分け、ないときは「・ありません」)
   キャッシュ名(C)も SW_VER から自動で決まるので、ほかは触らなくてよい。
   =================================================================== */
const SW_VER='1.92m';
const SW_NOTES=[
'【追加した項目】','・メモの「⋮」メニューに「削除」を追加した(直後は元に戻せる)','・メモとフォルダをピン留めして、一覧の上部に固定できる(「⋮」から)','【変更した項目】','・薄い文字と枠線を濃くし、「⋮」とメニューを見やすくした','・メモのタイトル欄を、囲み枠から下線1本に変えた','・メモを編集中の「⋮」は、編集画面を開いたまま「関連付け・ToDoにする・複製・移動」を出すようにした','・メモの題名を太く大きくし、ボタンの高さと角丸、「?」、カードのアイコンをそろえた','・予定やToDoがないときなどは、案内と次の操作のボタンを出すようにした','・主な操作のボタンと選択中の表示をコーラル色にそろえた','【削除した項目】','・メモの「⋮」メニューの「開く」と「やめる」(開くはカードを押す、閉じるは外側を押す)'
];
const P='looma:'+self.registration.scope+':',C=P+SW_VER+'-c',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png'];
/* v1.76m: インストール直後に勝手に切り替えない。画面の「更新」を押したときだけ(SKIP_WAITING)切り替わる */
/* v1.78m: 必要なファイルを、ネットワークから「最新のもの」で全部取れたときだけインストール完了にする(ブラウザの古い保存を使わない・1つでも失敗したら、この版は入れない) */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(u+' '+r.status);return c.put(u,r)})))))});
/* 画面からのメッセージ
   ・GET_UPDATE_INFO: この版の番号と更新内容を返す(待機中のままでも答える)。返信は e.ports[0]、なければ送信元のclientへ
   ・SKIP_WAITING   : 画面で「今すぐ更新」を押したときだけ、切り替える */
self.addEventListener('message',e=>{const d=e.data;if(!d)return;if(d.type==='SKIP_WAITING'){self.skipWaiting();return}if(d.type==='GET_UPDATE_INFO'){const r={ver:SW_VER,notes:SW_NOTES};if(e.ports&&e.ports[0])e.ports[0].postMessage(r);else if(e.source&&e.source.postMessage)e.source.postMessage({type:'UPDATE_INFO',ver:r.ver,notes:r.notes})}});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith(P)||n.startsWith('looma-1.'))&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
/* v1.78m: 画面のファイルは、いま動いている版のキャッシュ(C)から返す。ネットワークから勝手に最新を取らない。
   (以前は、毎回ネットワークの最新を返していたため、新しい版が「確認する前」に画面へ反映されていた)
   新しい版は、インストール時に自分用のキャッシュへ入り、［今すぐ更新］で切り替わったときから使われる */
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(C);let r=await c.match(q,{ignoreSearch:true});if(!r&&q.mode==='navigate')r=await c.match('index.html');if(r)return r;try{return await fetch(q)}catch(err){return Response.error()}})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
self.addEventListener('periodicsync',e=>{if(e.tag!=='looma-nt')return;e.waitUntil((async()=>{const c=await caches.open('looma-nt'),r=await c.match('nt.json');if(!r)return;const d=await r.json(),now=new Date(),f=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');if(!d.on||!d.hr.includes(now.getHours()))return;const key=f(now)+(now.getHours()<12?'a':'p'),last=await c.match('last');if(last&&await last.text()===key)return;const l=new Date(now);l.setDate(l.getDate()+d.nd);const n=d.due.filter(x=>x<=f(l)).length;if(!n)return;await self.registration.showNotification('Looma',{body:'期限が近いToDoが'+n+'件あります',tag:'nippo-due'});await c.put('last',new Response(key))})())});
