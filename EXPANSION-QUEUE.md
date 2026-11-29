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
`~/workspace/build-openclassics/index.html` and redeploy that site in the
same run (project `openclassics`, repo `hectorchanht/openclassics`).

## The rules every expansion run obeys

1. **One item per run.** Finish it fully (author → gate → deploy → push →
   live-verify → mark done here with date + commit) or leave it unchecked
   with a note on what blocked it.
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
5. **Ship the Dawn way.** Copy index.html + courses.js to `dist/`, deploy
   with `~/workspace/venvs/deploy/bin/python ~/workspace/pages-deploy-dir.py
   dawnbuddha <dist>`, push the same files to `hectorchanht/dawnbuddha`
   with `~/workspace/gh-push-files.py`, purge the dawnstudio.app zone,
   live-verify MD5 equality. Update README status counts when they change.
6. **Report** the finished expansion to the delivery chat in investor form:
   what life/chapter was added, that gates passed, the commit.

## Queue A — Lives (in order)

- [x] laozi 老子 — DONE 2026-11-29 (proof run, shipped with the pipeline)
- [ ] paul 聖保羅 (Saint Paul) — persecutor → Damascus road → shipwrecks & letters
- [ ] shiva 濕婆 (Shiva) — told as the seeker's journey to Kailash (stories of
      stillness, the dance, the third eye); the divine figure is met, not
      impersonated — keep the first-person frame as the devotee-seeker
- [ ] krishna 黑天 (Krishna) — as Arjuna's charioteer-course: the player is
      Arjuna, Krishna teaches (Bhagavad Gita: action without attachment)
- [ ] rumi 魯米 (Rumi) — jurist → Shams → the whirling poet of grief & love
- [ ] mary 瑪利亞 (Mary of Nazareth) — the "yes", the journey, standing at
      the cross, the morning
- [ ] milarepa 密勒日巴 — sorcerer → remorse → cave yogi who sang (Tibet)
- [ ] dogen 道元 — Eihei-ji, "to study the self is to forget the self" (Japan)
- [ ] francis 聖方濟各 (Saint Francis) — rich youth → poverty → the animals
      and the sun as family
- [ ] confucius 孔子 (Confucius) — the teacher who never got his state, and
      taught anyway for 3,000 disciples
- [ ] socrates 蘇格拉底 (Socrates) — the questions, the trial, the cup
- [ ] thichnhathanh 一行禪師 (Thich Nhat Hanh) — war, exile, breathing as peace

## Queue B — Classics & teachings chapters (append to the named course)

- [ ] buddha + Lotus Sutra 法華經 — the burning house & the one vehicle
- [ ] buddha + Vimalakirti 維摩詰經 — the layman who out-taught the monks
- [ ] jesus + The Prodigal Son 浪子回頭 — a parable chapter, played as the
      younger son, then as the elder
- [ ] jesus + The Good Samaritan 好撒瑪利亞人 — played as the traveller,
      then as the one who stopped
- [ ] xuanzang + Heart Sutra, the 260 characters 心經 — the translation desk
      chapter (pairs with Buddha ch.9)
- [ ] huineng + Platform Sutra ch. on meditation & wisdom 壇經・定慧 —
      "samadhi and prajna are one, like lamp and light"

## Queue C — Places (pilgrimage chapters, append to the named course)

- [ ] buddha + Varanasi & the Ganges 瓦拉納西 — the river where everything
      is carried to the sea
- [ ] moses + Mount Sinai 西奈山 — the mountain, the law, the long way down
- [ ] jesus + Jerusalem 耶路撒冷 — the city, entered on a donkey
- [ ] bodhidharma + Shaolin today 少林 — the wall, 1,500 years later

## Done log

- 2026-11-29 · laozi 老子 (Queue A #1) — proof-of-pipeline run by MM in-chat.
