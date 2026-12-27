# Dawn Buddha — Auto-Expansion Queue

Hector's standing instruction (2026-11-29): content expands AUTOMATICALLY, the
OpenSchool way — MM owns this queue and works it without being asked, one item
per weekly run of the `dawnbuddha-auto-expand` cron. The flywheel: a life
influences a life, forever. 用生命影響生命.

This queue feeds **OpenClassics** (https://openclassics.dawnstudio.app/), the
product Hector named for this library on 2026-11-29. Its path doctrine:
**先活一生，再讀其經** — users first live a saint's life (Queue A), feel it
（感悟）, and only then learn their classics (Queue B); places (Queue C)
deepen both. When a Queue A life ships, also add its card to the OpenClassics
Lives shelf and its classic to the Classics shelf in
`index.html` of a fresh `openclassics` clone (rule 0) and push it in the
same run (project `openclassics`, repo `hectorchanht/openclassics`).

## The Sages series + the 3-to-90 standard (Hector 2026-11-21, shipped 2026-12-01)

Dawn Confucius and Dawn Jesus are the Sages series, parallel to Dawn Buddha
(`series:"sages"`, `brandEn/brandZh` on the course; `window.SAGES` lists them).
Every sage chapter MUST carry `young:{en,zh}` (the age-3 render: a story or
song line), `src:{cls,en,zh}` (cls = recorded | tradition | legend) and, where
scholars or traditions disagree, `view:{en,zh}`. New sages join the list and
the same layer. `node --test test/` fails if any of this goes missing.

## The rules every expansion run obeys

0. **Start from the live main, never from a saved copy.** Every run begins with
   a fresh `git clone --depth 1` of `hectorchanht/dawnbuddha` (and of
   `hectorchanht/openclassics` when its shelves change) into a new empty
   folder. Read this file there, edit only there, push only from there. Do not
   edit or push `~/workspace/build-*` copies: stale ones undid other people's
   work on 2026-12-13 (a715e67) and 2026-12-27 (ba5909f, openclassics 1f5456a).
   Just before the push, fetch main again: if it moved, start again from the
   new main and re-apply only your own change.
1. **One item per run.** Finish it fully (author → gate → deploy → push →
   live-verify → mark done here with date + commit) or leave it unchecked
   with a note on what blocked it.
1b. **DEPTH STANDARD (Hector 2026-11-29): a life is a FULL arc, never 3–5
   chapters and done.** Every life course must walk the whole person:
   origins/birth → formation & hidden years → calling/crisis → the great
   episodes （生老病死 — birth, aging, sickness, death all present) →
   teachings in their moments → death → legacy, AND name what the figure
   actually REALIZED （領悟） at each turn. Major figures: 8–12 chapters
   (the Buddha's 12 is the benchmark; Jesus deepened 3→9 on 2026-11-29 as
   the worked example). A 3-chapter course is a STUB: it belongs in
   Queue D until deepened.
2. **Format is law.** New lives go into `courses.js` as a course object in
   `window.EXTRA_COURSES` (and out of `window.COMING_LIVES`); new chapters
   append to the named course's `chapters`. Every chapter: first-person
   scene, prompt, 3 options, 3 honest reflections (no wrong-answer
   punishment), one teaching line, one unique seed — fully bilingual
   EN + 繁中 (Cantonese register), same field names as existing chapters.
3. **Accuracy discipline.** Established history as history; legends labelled
   as legend inside the scene text (「傳說…」 / "Legend says…"). Each
   tradition's figures carry their OWN tradition's truths — no syncretic
   blending, no preaching (Dawn Buddhist Constitution §6: 對外無痕 applies
   to tone even in an interfaith library).
4. **Gates before deploy.** `node` syntax check of courses.js + the index
   script; Playwright playtest at 360px: shelf renders the new card, the
   new course walks start-to-finish, seed is granted and plantable, zero
   page errors, NO STRETCH. A failed gate = no deploy; note it here.
   Also `node --test test/*.test.js` and `node scripts/dawn-chrome.mjs check`
   in that fresh clone (shared chrome, `.btn`, Chinese README), and read
   `git diff origin/main`: every removed line must be one you meant to remove.
5. **Ship the Dawn way.** Pushing to `main` IS the deploy: Cloudflare Pages
   builds every push. Do not run `pages-deploy-dir.py`; a folder holding only
   index.html + courses.js would publish the site without its 404 page and
   path allowlist. Push from the fresh clone (`git push`, or
   `~/workspace/gh-push3.py` with files of that clone, never of another
   folder), purge the dawnstudio.app zone,
   live-verify MD5 equality. When the status or counts change, update BOTH
   `README.md` (Traditional Chinese, the default) and `README.en.md`
   (English), in this repo and in openclassics. Never put English in
   `README.md`.
6. **Report** the finished expansion to the delivery chat in investor form:
   what life/chapter was added, that gates passed, the commit.

## Queue A — Lives (in order)

- [x] laozi 老子 — DONE 2026-11-29 (proof run, shipped with the pipeline)
- [x] paul 聖保羅 (Saint Paul) — DONE 2026-12-20 (10 chapters, full arc: Tarsus/two names, the persecutor holding the coats, Damascus road, Arabia & the basket, Lystra stoning, the one-table fight, Philippi/Athens/Corinth, the letters & the thorn, shipwreck at Malta, the old prisoner in Rome; removed from COMING_LIVES, OpenClassics Lives + Classics shelves updated same run)
- [x] shiva 濕婆 (Shiva) — DONE 2026-12-27 (10 chapters, seeker's full arc beside Shiva, never as him: honest ash, householder & father's death, river road, blue throat, Sati/Parvati/third eye, Ardhanarishvara, Nataraja dance, Ganga in the hair, Kailash, lingam & return home; removed from COMING_LIVES, OpenClassics Lives + Classics (Shiva Purana) shelves updated same run)
- [ ] krishna 黑天 (Krishna) — as Arjuna's charioteer-course: the player is
      Arjuna, Krishna teaches (Bhagavad Gita: action without attachment)
- [ ] rumi 魯米 (Rumi) — jurist → Shams → the whirling poet of grief & love
- [ ] mary 瑪利亞 (Mary of Nazareth) — the "yes", the journey, standing at
      the cross, the morning
- [ ] milarepa 密勒日巴 — sorcerer → remorse → cave yogi who sang (Tibet)
- [ ] dogen 道元 — Eihei-ji, "to study the self is to forget the self" (Japan)
- [ ] francis 聖方濟各 (Saint Francis) — rich youth → poverty → the animals
      and the sun as family
- [x] confucius 孔子 (Confucius) — DONE 2026-12-01 as **Dawn Confucius**
      (Sages series): 10 chapters, full arc, 3-to-90 layer (young/src/view)
- [ ] socrates 蘇格拉底 (Socrates) — the questions, the trial, the cup
- [ ] plato 柏拉圖 (Plato) — the student who wrote it all down: the cave,
      the Academy, the Republic, watching Socrates die and building anyway
- [ ] wangyangming 王陽明 (Wang Yangming) — exiled to a cave in Guizhou,
      enlightenment at Longchang （龍場悟道）: 心即理， 知行合一， the general-
      philosopher who acted on what he knew
- [ ] zhuangzi 莊子 (Zhuangzi) — the butterfly dream, the useless tree,
      the happy fish: Laozi's wild heir, laughing at every solemn thing
- [ ] thichnhathanh 一行禪師 (Thich Nhat Hanh) — war, exile, breathing as peace

### Queue A2 — Discovered roster (MM's research additions, 2026-11-29)

Hector's instruction: 發掘更加多人物，加落去. Researched additions, same
Depth Standard when their turn comes. Grouped by tradition:

Buddhist world:
- [ ] ashoka 阿育王 (Ashoka) — the emperor who conquered, saw the corpses,
      and spent the rest of his reign carving remorse into stone pillars
- [ ] sengcan 僧璨 (Sengcan, 3rd Patriarch) — the leper who asked for his
      sins to be confessed away, and wrote the Xinxin Ming 信心銘
- [ ] ryokan 良寬 (Ryokan) — the fool-monk who played with children and
      left his begging bowl to the thief who stole it
- [ ] kukai 空海 (Kukai) — the monk who carried esoteric Buddhism over the
      sea to Japan and invented a syllabary on the way
- [ ] ajahnchah 阿姜查 (Ajahn Chah) — the forest teacher whose talks were
      as plain as rice and as hard as granite

Christian world:
- [ ] augustine 奧古斯丁 (Augustine) — the wild youth, the garden voice
      ("take up and read"), the bishop who wrote his own indictment
(Francis of Assisi is already in Queue A.)
- [ ] eckhart 艾克哈特 (Meister Eckhart) — the Dominican whose sermons on
      letting go were condemned, and survived anyway
- [ ] bonhoeffer 潘霍華 (Dietrich Bonhoeffer) — the pastor who chose the
      resistance, and wrote letters from prison that out-argued despair
- [ ] motherteresa 德蘭修女 (Mother Teresa) — decades of inner darkness
      inside a life of outer mercy; the dark night as the teaching

Islamic / Sufi world:
- [ ] muhammad 穆罕默德 (Muhammad) — FRAMING LAW: never impersonated; the
      course is walked as a companion beside him (the cave, the Year of
      Sorrow, the farewell sermon) — his life through the eyes of those
      who loved him, teachings in their words
- [ ] rabia 拉比亞 (Rabia al-Adawiyya) — the freed slave of Basra who
      carried a torch and a bucket: to burn paradise and douse hell, so
      God would be loved for God alone
- [ ] ghazali 安薩里 (Al-Ghazali) — the professor who walked out of the
      most prestigious chair in Baghdad mid-career, because the words had
      stopped tasting true

Hindu world:
- [ ] shankara 商羯羅 (Shankara) — the boy-philosopher who walked India
      debating, and died at 32 having reorganised a civilisation's thought
- [ ] kabir 卡比爾 (Kabir) — the weaver of Banaras claimed by two religions
      and owned by neither; at his death, flowers under the shroud
- [ ] ramana 拉瑪那 (Ramana Maharshi) — the schoolboy who lay down, played
      dead at sixteen, and never left the mountain again
- [ ] gandhi 甘地 (Gandhi) — the lawyer who turned nonviolence from a
      private virtue into a public engine; fasting as argument

Jewish world:
- [ ] abraham 阿伯拉罕 (Abraham) — the first leaving: a voice, a road, a
      promise, and the mountain with the knife (told with its interpreters)
- [ ] hillel 希勒爾 (Hillel) — the student so poor he studied on a roof in
      the snow; "what is hateful to you, do not do to another — the rest
      is commentary; go and learn"

Greek & Roman world:
- [ ] heraclitus 赫拉克利特 (Heraclitus) — the weeping philosopher of the
      river: you cannot step into the same one twice
- [ ] diogenes 第歐根尼 (Diogenes) — the man in the jar with the lantern,
      who told Alexander the Great to stop blocking the sun
- [ ] epictetus 愛比克泰德 (Epictetus) — the slave whose owner broke his
      leg, and who taught emperors what freedom is
- [ ] marcus 馬可・奧理略 (Marcus Aurelius) — the emperor writing
      Meditations to himself in a war tent, at the edge of the world

Chinese world beyond the first shelf:
- [ ] mengzi 孟子 (Mencius) — the mother who moved three times; the
      philosopher who told kings their people mattered more
- [ ] mozi 墨子 (Mozi) — the engineer of universal love who ran a corps
      of disciple-firefighters against war itself
- [ ] zhuxi 朱熹 (Zhu Xi) — the systematiser who rebuilt Confucianism
      under Buddhism's shadow, commentary by commentary

Modern witnesses:
- [ ] tagore 泰戈爾 (Tagore) — the poet who returned a knighthood and
      built a school under the trees at Santiniketan
- [ ] weil 薇伊 (Simone Weil) — the philosopher who took factory work to
      learn affliction from inside, and called attention the rarest prayer

## Queue B — Classics & teachings chapters (append to the named course)

- [ ] buddha + Lotus Sutra 法華經 — the burning house & the one vehicle
- [ ] buddha + Vimalakirti 維摩詰經 — the layman who out-taught the monks
- [ ] jesus + The Prodigal Son 浪子回頭 — a parable chapter, played as the
      younger son, then as the elder
- [x] jesus + The Good Samaritan 好撒瑪利亞人 — DONE 2026-12-01 (Dawn Jesus
      ch.6, after the parables of the lost; Luke 10:25–37)
- [ ] xuanzang + Heart Sutra, the 260 characters 心經 — the translation desk
      chapter (pairs with Buddha ch.9)
- [ ] huineng + Platform Sutra ch. on meditation & wisdom 壇經・定慧 —
      "samadhi and prajna are one, like lamp and light"
- [ ] buddha + Dhammapada 法句經 — the verses chapter: "mind precedes all"
      as a walk through the twin verses
- [ ] zhuangzi-course + Zhuangzi ch.1 逍遙遊 — the great Peng bird and the
      little quail who laughs at it (adds when Zhuangzi's life ships)
- [ ] marcus-course + Meditations 沉思錄 — the war-tent notebook: read as
      the emperor's private garden log (adds when Marcus's life ships)
- [ ] augustine-course + Confessions 懺悔錄 — the stolen pears: the
      smallest theft examined like a universe (adds when Augustine ships)
- [ ] laozi + Tao Te Ching, the water chapters 道德經・水之章 — ch.8/43/66/78
      read at the river they describe

## Queue C — Places (pilgrimage chapters, append to the named course)

- [ ] buddha + Varanasi & the Ganges 瓦拉納西 — the river where everything
      is carried to the sea
- [ ] moses + Mount Sinai 西奈山 — the mountain, the law, the long way down
- [ ] jesus + Jerusalem 耶路撒冷 — the city, entered on a donkey
- [ ] bodhidharma + Shaolin today 少林 — the wall, 1,500 years later
- [ ] francis-course + Assisi 阿西西 — the town of the man who called the
      sun his brother (adds when Francis's life ships)
- [ ] buddha + Sarnath deep 鹿野苑深行 — the first five listeners and the
      exact ground of the first turning
- [ ] epictetus-course + Nicopolis 尼科波利斯 — the freedman's school at
      the empire's edge (adds when Epictetus ships)

## Queue D — Deepening (work BEFORE new Queue A lives; one course per run)

Each: expand the stub to the Depth Standard (8–12 chapters, full arc,
生老病死， what they realized), keeping existing chapters in their
chronological places and adding the missing episodes around them.

- [x] jesus 耶穌 — DONE 2026-11-29 (3→9: birth/hidden years, calling &
      the wide table, parables of the lost, temple tables, cross, morning)
- [x] laozi 老子 — DONE 2026-11-29 (3→8: plum-tree legend, archives years,
      Confucius meeting, gatekeeper follows, deified/buried/dug-up afterlife)
- [x] huineng 慧能 — DONE 2026-11-29 (3→9: childhood & father's death, threshing yard, midnight robe & the chase, 15 years among hunters, Caoxi 37 years, death & the body at Nanhua)
- [x] xuanzang 玄奘 — DONE 2026-11-29 (3→10: child monk & the vow, refused petition, Gaochang oath, shadow cave, great debate, Indus toll, death mid-translation)
- [x] moses 摩西 (3→~9) — DONE 2026-11-29 (commit a75d7d9; checkbox marked 2026-12-06 as bookkeeping — the Done log already recorded it, the box was missed) — add: the basket & the princess, exile in Midian
      & Jethro, the plagues as confrontation, Sinai & the shattered first
      tablets, the people's rebellions & his intercessions, his own
      exclusion from the land, death & the unknown grave
- [x] nagarjuna 龍樹 (3→~8) — DONE 2026-12-06 (3→9: the alchemy years, the turning, letters to the king, Nalanda abbacy, the debates, the single blade) — add: the Brahmin youth & the alchemy years
      (legend, labelled), the conversion, Nalanda abbacy, the letters to
      the king (Suhrillekha), the debate challenges, death traditions
- [x] bodhidharma 達摩 (3→8) — DONE 2026-12-13 (prince/monk origins with
      traditions kept apart, three years on the water to Canton, one reed
      across the Yangtze, skin-flesh-bone-marrow + the poison cup, death &
      the single sandal) — Queue D complete: every stub is now a full arc

## Done log

- 2026-12-27 · shiva 濕婆 (Queue A) — 10 chapters, seeker beside Shiva never impersonating him (ash, blue throat, third eye, half woman half man, dance, Ganga, Kailash, return home), by MM (auto-expansion run), commit ba5909ff03834182094d0ffa707bc4ca0e57992b. OpenClassics Lives + Classics (Shiva Purana) shelves updated same run, commit 1f5456af360ccbfdee267d649defa224c5b0835e. Next: Queue A krishna 黑天.

- 2026-12-20 · paul 聖保羅 (Queue A #2, first new life after Queue D completed) — 10 chapters, full arc (Tarsus, persecutor, Damascus road, Arabia/basket, Lystra, one-table fight, Philippi/Athens/Corinth, letters & thorn, Malta shipwreck, old prisoner in Rome), by MM (auto-expansion run), commit 7d3c9107cefae812cc8571cc2ce14dd8a573d8cf. OpenClassics Lives + Classics (Letters of Paul) shelves updated same run, commit 7c7e31b880dff02d328ca2f2c2296f14553a2184 (workspace index first synced from live — it carried Dawn Confucius + dawn-chrome the local copy lacked). Next: Queue A shiva 濕婆.
- 2026-11-29 · laozi 老子 (Queue A #1) — proof-of-pipeline run by MM in-chat.
- 2026-11-29 · jesus 耶穌 (Queue D #1) — deepened 3→9 to the Depth Standard, in-chat by MM.
- 2026-11-29 · laozi 老子 (Queue D #2) — deepened 3→8, in-chat by MM.
- 2026-11-29 · huineng 慧能 (Queue D #3) — deepened 3→9, in-chat by MM (Hector: 「開始做定先」— pre-running the queue).
- 2026-11-29 · xuanzang 玄奘 (Queue D #4) — deepened 3→10, in-chat by MM.
- 2026-11-29 · moses 摩西 (Queue D #5) — deepened 3→9 (deduped against the compressed originals), in-chat by MM. Same day: Queue A2 discovered roster added (24 figures) + 5 classics + 3 places, on Hector's 「發掘更加多人物加落去」.
- 2026-12-01 · confucius 孔子 (Queue A, as Dawn Confucius) + jesus + Good Samaritan (Queue B) — the Sages series first slice, with the 3-to-90 layer on all 20 sage chapters.
- 2026-12-13 · bodhidharma 達摩 (Queue D #7, last) — deepened 3→8 to the Depth Standard, by MM (auto-expansion run), commit a715e67b6673699ddce938760297a7e24fa1bcc1. Queue D is now complete; next run takes Queue A (paul 聖保羅).
- 2026-12-06 · nagarjuna 龍樹 (Queue D #6) — deepened 3→9 to the Depth Standard, by MM (auto-expansion run), commit 4e64da932815b25b7dc05ecd3e6fae0f4c0c8b8f. Audit note: the workspace was stale vs GitHub/live (Dec 1 Sages work — Confucius 10 ch. + Jesus ch.10 — had shipped from elsewhere); synced workspace from GitHub main first, then deepened on the fresh base. Also marked moses [x] as bookkeeping (done 2026-11-29, commit a75d7d9; box had been missed).
