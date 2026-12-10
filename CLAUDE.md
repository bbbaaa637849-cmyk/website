# CLAUDE.md — DIP Exam Predictor (DIP Master Hub)

> **ملخص سريع:** الموقع ده بيحلل أسلوب الدكتور الحالي لمادة Digital Image Processing ويتوقع أسئلته (وخصوصاً المقالي).
> المصدر الأساسي = مذكرة الدكتور الجديد + كويز 1 بتاعه. بيانات الدكتور القديم مرجع ثانوي لمستوى الصعوبة بس.
> **الوزن: 90% للدكتور الجديد، 10% بحد أقصى للقديم كمرجع عام. ممنوع خلط الأسلوبين.**

## 1. Data sources and their weight (the most important rule)

| Tier | Source | Location | Weight | Allowed use |
|---|---|---|---|---|
| PRIMARY (content) | New professor's lecture notes: "Digital Image Processing — Lecture Notes, FCI Mansoura 2026/2027" (204 scanned pages, 6 chapters) | `Digital Image Processing_HD (1).pdf` | part of the 90% | The only syllabus. Every answer, explanation and prediction must be traceable to a page here. |
| PRIMARY (style) | New professor's Quiz 1, Model 1 (15 MCQs, Prof. Dr. Mohammed Elmogy, DIP 2nd SE & MI, 2 Dec 2026) | `DIP Quiz 1 - Model (1) Solved.pdf` | part of the 90% | The only evidence of how he writes questions. Predictions are reverse-engineered from these 15 questions against the notes. |
| SECONDARY | Previous year's professor (different course code: "Selected-1 IT321P", 3rd-year IT) | `السنين الماضيه/` (`بنك اسئله.pdf` + 7 exam photos `*.jpg`) | 10% max | General difficulty level and topic sanity check only. Never as a template for wording, format, or "likely questions". |

Rules:
1. Never present an old-professor question as a prediction for the new professor.
2. Any ranking/scoring of predicted topics: new-professor evidence ≥ 90% of the weight; old-professor frequency may add ≤ 10% as a tie-breaker.
3. Anything derived from old data must stay tagged (`source: "past_exam"`) and be shown with a visible "previous-year professor" label in the UI.
4. The new professor's midterm exam is not available. Do not invent it; style claims must cite quiz question numbers.
5. The explanations in the solved-quiz PDF were added by whoever solved it (Chromium-generated PDF). Treat the 15 questions + answer key as the professor's; treat the "Reason" text as unverified.

## 2. New professor's notes — structure (printed page numbers; PDF page = printed + 1)

- Ch1 Introduction — pp. 6–21
- Ch2 Digital Image Fundamentals — pp. 22–44
- Ch3 Intensity Transformations & Spatial Filtering — pp. 45–92 (sharpening 3.5 = pp. 75–89)
- Ch4 Filtering in the Frequency Domain — pp. 93–141
- Ch5 Image Restoration & Reconstruction — pp. 142–179
- Ch6 Image Segmentation — pp. 180–201
- No color, wavelets, compression or morphology chapters (only mentioned in Ch1 overview).

The notes are scanned images with no text layer. OCR text is fine for prose; equations come out garbled, so check formulas against the rendered page image.

## 3. What Quiz 1 tells us about the new professor (reverse-engineered)

- Format: 15 MCQ × 0.33 marks, 4 options, 10 minutes.
- Coverage: Ch3 §3.5 sharpening (Q3, Q5, Q10, Q12, Q14) + Ch4 up to lowpass filters (Q1, Q2, Q4, Q6, Q7, Q8, Q9, Q11, Q13, Q15). Ratio ≈ 1/3 Ch3, 2/3 Ch4.
- Wording is lifted almost verbatim from sentences in the notes (e.g., Q4 ↔ p.96 "length of the vector extending from the origin…", Q8 ↔ p.117 "down to 0.607", Q11 ↔ figure caption p.115 "mirror padding to avoid the black borders", Q14 ↔ p.76 "defined in terms of differences", Q10 ↔ p.85 "magnitude of the gradient").
- Question stems: "What is…", "How is…", "Why is…", "What is the formula…". Definition + formula recall, no long numeric computation.
- He tests the same concept twice from different angles (complex polar form: Q4 & Q13; Laplacian kernels: Q5 & Q12).
- Distractors are near-miss formulas (sign of the exponent, where 1/MN goes, magnitude vs power spectrum, missing square).
- He reads figure captions and example notes, not just body text.
- Essay predictions should come from the same sentences: definitions, "steps of…" lists, comparisons (ideal vs Gaussian vs Butterworth, enhancement vs restoration), and formula derivations in the notes.

## 4. Site architecture (static site + optional serverless API) — updated Phase 4 (2026-12-07)

- `index.html`: single page with tabs: Study (`tab-study`), Exams (`tab-exams`), **Predicted essays (`tab-essays`)**, AI Agent (`tab-agent`), Arena (`tab-arena`), Dashboard (`tab-dashboard`). CDN libs: KaTeX, Tesseract.js.
- `css/styles.css`: Phase 4 styles are one block before the print stylesheet (`.badge-danger`, `.archive-switch`, `.essay-*`, `.dna-*`, `.trap-*`).
- `js/data-textbook-rag.js` (pages 6–92) + `js/data-textbook-rag-ch456.js` (pages 93–201, OCR, appended to `window.DIP_TEXTBOOK_PAGES`).
- `js/data-chapters.js`: `window.DIP_CHAPTERS`, Ch1–6. Ch4–6 are pushed at the end of the file (built from the predicted_essays_ch*.md files).
- `js/data-essays.js`: `window.DIP_PROFESSOR_DNA`, `window.DIP_ESSAY_CHAPTERS` (in-scope, traps, out-of-scope per chapter), `window.DIP_ESSAYS` (84 essays: id, code, chapter, category Steps/Compare/Why/Formula, priority Critical/High/Medium, pages, question, whyPredicted, modelAnswer in Markdown + LaTeX).
- `js/data-questions.js`: `window.DIP_QUESTIONS`, 207 MCQs. 105 are **old-professor** (`source: "past_exam"`, ids `pe_ch*`, `post_*`; `chapter: "post_midterm"` = Ch4+). Ch4–6 have no new-professor MCQs; they are essays only.
- `js/app.js`: app controller. Old-professor questions are hidden by default (`includeOldArchive`, localStorage `dip_include_old_archive`) and get a red `badge-danger` warning when shown. Ch4–6 quiz requests route to the essays tab (`openEssaysForChapter`). `renderEssayMarkdown` renders essays (tables, nested lists, math protected for KaTeX). Essays reviewed are stored in `student.essaysReviewed`.
- `js/agent.js`: chat agent. RAG over pages 6–201 + essays; sends `context` (system prompt with DNA, out-of-scope topics, traps, matched essays/pages) to `/api/chat`.
- `api/chat.js` (Vercel) and `server.ps1` (local, `http://localhost:8765`): OpenRouter `nvidia/nemotron-3.5-super-vl:free` first, then Gemini `gemini-2.5-flash` → `gemini-3.6-flash` (2.0-flash was shut down 2026-06-01). Both accept `context`. `server.ps1` is ASCII-only on purpose (Windows PowerShell 5.1 reads BOM-less files as ANSI) and refuses to serve dotfiles such as `.env`.
- `.env` holds API keys: never read, print or commit it.
- `assets/pages/page_001.jpg … page_201.jpg`: page images (printed page numbering).
- `_backup_before_phase4/`: original copies of the files changed in Phase 4.
- `study_html/`, `study_pdfs*/`, `*.ps1` helper scripts: unchanged study packs (Ch1–3). `04_Past_Exams_and_Tricks*` is old-professor data.

- Mobile-first layer (2026-12-07): `css/mobile.css` (loaded after styles.css; styles.css itself untouched) and `js/mobile-ux.js` (loaded after app.js): A-/A+ reading size (`--reader-scale`, localStorage `dip_reader_scale_idx`), full-screen page lightbox (`DIPLightbox`, pinch/double-tap/swipe), essays toolbar with collapsible filters and a bottom-sheet for the professor DNA, agent tab as a full-height mobile chat with quick-prompt chips. Tested with headless Chrome at 360/390/430 px: zero horizontal overflow in 29 UI states. Originals in `_backup_before_mobile/`.
- AI models: FREE TIER ONLY (owner's rule, 2026-12-10). Never add a paid-only model (Gemini Pro / Argon / Carbon / Neon, or an OpenRouter id without `:free`). Order: Gemini `gemini-4-hydrogen`, `gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3-flash-preview`, Flash-Lite last; then OpenRouter free models by measured speed, hidden thinking off where allowed. Keys go in the `x-goog-api-key` header. A model that answers 503 or times out is tried last for 5 minutes; a key that answers 401 is skipped; failures are logged by model and key index only. Requests stay small: the notes excerpts come right after the rules in `js/agent.js` so the 16000-character cap never cuts them, only the question's chapters are included, and the current question is not repeated in `history`. Lists live at the top of `api/chat.js` and `server.ps1`.
- Real vs predicted questions (2026-12-07): `js/data-quiz1-real.js` adds the 15 REAL Quiz 1 questions (`source:"real_quiz"`, ids `real_q1_01..15`, in original order) to `DIP_QUESTIONS`. Everything else is a prediction. `DIPApp.oldArchiveBadgeHTML(q)` now shows ✅ real / 🔮 predicted / ⚠️ old-professor badges; `startRealQuiz1()`, category `real_quiz` (no shuffle), agent intent "الكويز الحقيقي / كويز 1". Exam center has a real-vs-predicted banner.
- Themes & fonts (2026-12-07): `css/themes.css` (loaded last; section B is GENERATED from styles.css + mobile.css by replacing hardcoded indigo with `--accent-rgb`/`--accent-text` etc. — regenerate if those files gain new hardcoded colors) and `js/themes.js` (`DIPAppearance`, loaded after mobile-ux.js). 15 themes via `body[data-theme]` (light ones also get `.light-theme`), 7 Arabic fonts via `--font-ui` (default IBM Plex Sans Arabic; others loaded on demand from Google Fonts). The header palette button (`DIPApp.toggleTheme`) opens the panel. localStorage `dip_theme`, `dip_font`. Originals in `_backup_before_themes/`.
- AI chat tab (2026-12-07): `js/agent-ui.js` (`DIPAgentUI`, loaded after themes.js) + `css/agent-chat.css` (loaded last). Focus/full-screen mode (`body.agent-focus`), sidebar = column on desktop / drawer on ≤1024px and in focus (`body.agent-sb-open`, localStorage `dip_agent_sidebar`), auto-growing textarea (Enter sends, Shift+Enter new line), Send turns into Stop (`DIPAgent.stopGeneration()` aborts the fetch), jump-to-latest button, per-message actions (copy raw Markdown, share/WhatsApp/.md/.txt/print, regenerate last answer, simpler/deeper follow-ups with `skipIntent`), new chat archives the old one (localStorage `dip_agent_archives_v1`, images dropped), export menu. `DIPAgent.formatMarkdown` is now a real Markdown renderer (headings, nested lists, tables, quotes, code; math kept for KaTeX). KaTeX copy-tex loaded so selecting formulas copies LaTeX once. Quiz intent in chat now needs an explicit request ("اعملي/عاوز/10 أسئلة…"); the exams prompt bar passes `{force:true}`. `<html translate="no">` + `meta google notranslate` stop Chrome auto-translate from mangling Arabic replies ("تPage", "بتgive"). Originals in `_backup_before_agentchat/`. Fixes (same day, backup `_backup_before_chatfix/`): chat list is `overflow-x:hidden` (only tables/display math/code scroll), chips row has no scrollbar; focus mode moves the chat card + drawer to `<body>` (z-index 99999, solid background, page hidden). Backends: Gemini `maxOutputTokens` 16384, OpenRouter `max_tokens` 8192, and if a reply stops at the token limit (`MAX_TOKENS` / `length`) the server asks the model to continue (up to 2 times). Keys are cleaned of spaces/quotes; `server.ps1` checks every Gemini key at startup and prints only status + reason (never the key).
- Chat memory + sessions (2026-12-07, backup `_backup_before_memory/`): quick prompts moved from the chips row into a ⚡ menu next to Send (`DIPAgentUI.QUICK_PROMPTS`, `toggleQuickMenu`). Sidebar lists all conversations ("محادثاتك", current one marked `.is-current`, localStorage `dip_agent_current_conv_v1` + `dip_agent_archives_v1`) and the professor memory ("ذاكرة البروفيسور", localStorage `dip_agent_memory_v1`, max 40 items, on/off switch, manual add/delete). `memoryPromptBlock()` is injected into the system prompt; the model saves facts with `[[MEMORY: ...]]`, which `extractMemory()` strips and stores (also catches "افتكر إن ..."). Each bot message shows the model name (`msg.model`). Both backends reject replies with >3 foreign-script chars (not Arabic/Latin) and try the next model, using such a reply only as a last resort.

- Exam lab for all 6 chapters + offline (2026-12-10): `js/data-questions-ch456.js` (67 predicted MCQs Ch4–6, `source:"predicted_notes"`, answers spread A–D by a fixed hash of the id), `js/data-essays-ch123.js` (17 predicted essays Ch1–3, prepended to `DIP_ESSAYS`). `js/exam-plus.js` (`DIPExamPlus`) patches DIPApp/DIPAgent: chapter sets `all`/`mid`/`final`/"4,5", essay-exam mode (drafts `dip_essay_drafts_v1`, self-scores `dip_essay_scores_v1`, AI grading via chat), chat quiz requests ("15 سؤال مقالي شابتر 5", "10 اختياري", "مقالي واختياري") answered locally with an interactive quiz inside the chat message (`msg.inlineQuiz`, state `dip_inline_quiz_v1`), plus optional AI-generated extra questions. `js/print.js` (`DIPPrint`) builds printable/PDF packs. `js/materials.js` + tab `tab-materials` ("الماتريال"): `materials/manifest.json` lists lecture slides (`materials/lectures/DIP_L00..L10.pdf`, by Dr. Nehal Sakr; Elmogy teaches from them; secondary source) and predicted PDFs (`materials/predicted/*.pdf`, regenerate with headless Chrome from `DIPPrint.buildHTML` whenever banks change) and YouTube videos. Offline: `sw.js` (bump `VERSION` on every deploy), `js/offline.js` (`DIPOffline`: SW registration + update bar, net pill, persistent storage, profile backup copy `dip_student_profile_v1__bak`, export/import of all `dip_*` data, lazy Tesseract), `vendor/` (KaTeX + FontAwesome served locally), `manifest.webmanifest` + `icons/`. `server.js` now gzip/brotli-compresses text, sends ETags, and saves the arena to `DATA_DIR` / `RAILWAY_VOLUME_MOUNT_PATH` (`arena.json` + `.bak`, atomic writes). `css/plus.css` holds all new styles.

- Study pack, chat files, syllabus search, labs (2026-12-10, backup `_backup_before_files/`):
  - `study_src/` is the source of the new study pack (`ch0.md`–`ch6.md`, `night.md`, `figures.py`, `pack.css`). `python study_src/build.py --pdf` writes `study_html/DIP_Full_Course.html`, `study_html/DIP_Night_Before.html`, both PDFs in `study_pdfs/`, and `js/data-course-pack.js`. Never edit those outputs by hand. Formulas were checked against the page images. Packs 01–05 (Ch1–3, 04 = old professor) are kept on disk but no longer offered in the site.
  - `js/syllabus-search.js` (`DIPSearch`): BM25 over the course pack, notes pages, real Quiz 1, predicted MCQs and essays. `CONCEPTS` maps Arabic spellings to the notes' terms (add new spellings there). Handles page/figure/example/chapter/quiz-question references and follow-ups ("طيب ليه؟"). `DIPAgent.retrieveTextbookContext` wraps it. Context cap is 20000 characters (`agent.js` and `api/chat.js`).
  - `js/agent-files.js` (`DIPFiles`): PDF (pdf.js from jsDelivr, loaded on first use), docx/pptx (own zip reader), text, images. Up to 3 files per message; only matching parts are sent (12000 characters, 6000 for follow-ups). Scanned PDFs go as up to 4 compressed page images (`imageBase64` + `extraImages`). File text is stored in IndexedDB with the message, never in localStorage, archives or backups (`slim`). Files and pictures are never sent to the keyless Pollinations fallback.
  - `js/labs-456.js` + `css/labs-456.css` (`DIPLabs456`): labs for Ch1, 4, 5, 6; wraps `DIPLabs.renderAllLabs` and `DIPApp.renderStudyHub`.
  - `js/video-player.js` (`DIPVideos`): the 20 videos play inside the site from the owner's Google Drive folder (`drive` id and exact `bytes` per video in `materials/manifest.json`; the owner decided Drive only, nothing on Railway). Online: Google's `/preview` player in a frame. Offline: the student downloads the file and adds it with the picker; it is matched by exact size and stored in IndexedDB `dip_videos_v1` in 4 MB parts. If a Drive file is replaced, update `bytes`. Google answers 403 to fetch or `<video>` reads of its download links from other sites (curl does not show this), so one-tap saving only works through the Drive API with a browser key: Railway variable `DRIVE_WEB_KEY`, limited to this site and to the Drive API, given to the page by `/api/config`. `/api/videos` and `/media/videos/` in `server.js` are unused.
  - `js/app-tab.js` (`DIPAppTab`), tab `tab-app`: install button (`beforeinstallprompt`), steps for iPhone/Android/PC, and offline downloads. On phones it opens from the header because the bottom bar is full.

  - `js/study-tools.js` (`DIPStudy`) + `css/study-tools.css`: hub at the top of the Exams tab: study plan to the exam date (`dip_plan_v1`; start date is fixed on first open, re-planning keeps finished pages), mistakes notebook (`dip_mistakes_v2`, two correct answers in a row to leave), 44 flashcards (`dip_flash_v1`) and 24 trap pairs (`dip_traps_v1`), timed simulation of 15 predicted MCQs (`dip_sim_history_v1`; real and old-professor questions excluded), recall form. Card ids come from their order: add new cards at the end only.
  - Arena (`js/arena.js`, 2026-12-10): students pick any set of chapters 1-6; same room code + chapters + count = same exam; old-professor questions excluded. The board shows real students only (never seed demo entries), one best result per student/room/chapters (`arenaKey` in `server.js`). Cache `dip_arena_competitors_v2`, picked chapters `dip_arena_chapters_v1`. GunDB removed.
  - Videos: `videos.download` in `materials/manifest.json` is the button to the owner's Google Drive folder. The owner says all channels agreed (2026-12-10); if a channel complains, remove its video from the list, and the owner removes it from Drive.
  - Midterm recall box (exam date: 2027-01-21): students send what they remember with `POST /api/recall` `{text, chapter?}` (20/hour per IP, no names or IPs stored, saved in `DATA_DIR/recall.json` + `.bak`). The owner reviews in `recall-admin.html` with the `RECALL_ADMIN_KEY` Railway variable, sent in the `x-admin-key` header. Student reports are hearsay: use only approved ones, and never present them as the real midterm.

## 5. Status
- Ch1–6 all in the site. Essays for Ch4–6 in the Essays tab; predicted_essays_ch4/5/6.md remain the source of truth for that data.
- Ch4–6 MCQs done (2026-12-10). Lecture slides are a secondary teaching aid; the notes stay the primary source.

## 6. Working rules for this project
- Improve the existing site; do not rebuild from scratch.
- Do not change site code unless the user asks for it. Report first.
- Cite the notes' page number for every generated question/answer.
- The user writes in Egyptian Arabic; reply in Arabic.
