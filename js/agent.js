// DIP Master AI Agent — Knows Chapters 1–6 of Dr. Mohammed Elmogy's notes (Pages 6–201)
// + predicted essays, notes traps and out-of-scope topics (js/data-essays.js)
// Features:
// - Text + Image Chat (No voice, pure rich chat + image upload/paste/camera)
// - Built-in OCR (Tesseract.js) + Live Canvas DIP Filter & Histogram Analyzer for uploaded images
// - Full RAG over all 87 pages of the textbook + Built-in Deterministic DIP Mathematical Solver
// - Keyless Cloud Reasoning LLM (Pollinations OpenAI-compatible GPT-OSS 20B) + Optional Gemini Vision API Key
// - Permanent Memory in IndexedDB + LocalStorage (Never forgets the student, their questions, or their images!)
// - Direct Custom Quiz Generation from chat prompts (e.g., "اعملي 10 اسئلة من شبتر 2 نظري فقط")

window.DIPAgent = {
  dbName: "DIP_Master_Agent_Memory_v1",
  db: null,
  history: [],
  pendingImage: null,
  pendingFiles: [],   // records from DIPFiles (PDF / Word / PowerPoint / text / extra images)
  isGenerating: false,

  async init() {
    await this.initDB();
    await this.loadHistory();
    this.renderChatHistory();
    this.setupPasteListener();
  },

  initDB() {
    return new Promise((resolve) => {
      if (!window.indexedDB) {
        resolve();
        return;
      }
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains("messages")) {
          db.createObjectStore("messages", { keyPath: "id" });
        }
      };
      req.onsuccess = (e) => {
        this.db = e.target.result;
        resolve();
      };
      req.onerror = () => resolve();
    });
  },

  async loadHistory() {
    // Load from IndexedDB first, fallback to localStorage
    if (this.db) {
      const msgs = await new Promise((resolve) => {
        const tx = this.db.transaction("messages", "readonly");
        const store = tx.objectStore("messages");
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });
      if (msgs.length > 0) {
        this.history = msgs.sort((a, b) => a.timestamp - b.timestamp);
        return;
      }
    }
    try {
      const saved = localStorage.getItem("dip_agent_chat_history_v1");
      if (saved) {
        this.history = JSON.parse(saved);
      }
    } catch (e) {}

    if (this.history.length === 0) {
      const studentId = window.DIPApp?.student?.id || "DIP-STUDENT";
      this.history.push({
        id: "welcome_msg",
        role: "assistant",
        timestamp: Date.now(),
        text: `أهلاً بك يا بطل (**${studentId}**) في **DIP Master Agent** 🤖🔥!\n\nأنا حافظ **المنهج كله: 6 شباتر من مذكرة د. محمد الموجي (من صفحة 6 لصفحة 201)** بالقوانين والرسومات والمسائل، وعارف بصمته في الأسئلة، والفخاخ اللي في المذكرة، والحاجات الملغية!\n\nتقدر تطلب مني أي حاجة دلوقتي:\n- 📎 **ابعتلي ملف أو صورة:** PDF أو Word أو PowerPoint أو سكرين شوت (أو \`Ctrl+V\`)، وهقرأه وأشرحهولك وأطابقه مع المذكرة!\n- 📝 **اطلب امتحان مفصل على مزاجك:** مثلاً قولي *"اعملي 10 أسئلة من شابتر 1 على النظري فقط"* أو *"10 أسئلة مسائل وقوانين من شابتر 3"*.\n- ✍️ **شباتر 4 و 5 و 6 مقالي:** اسألني *"إيه أهم المقالي المتوقع في شابتر 5؟"* أو *"قارن بين Inverse و Wiener"* أو *"خطوات Canny"*.\n- 💡 **اسألني في أي مفهوم أو قانون:** مثل الفرق بين *Low/Mid/High-level*، *Enhancement vs Restoration*، *Sampling vs Quantization*، *4/8/m-Adjacency*، *Gamma*، *Histogram Equalization*، *Correlation vs Convolution*، *Laplacian*، *Sobel*، أو *Median Filter*!\n- 🧠 **ذاكرتي دائمة:** بحفظ كل أسئلتك وصورك ومستواك ومش بنسى أي حاجة أبداً!`
      });
    }
  },

  async saveMessage(msg) {
    this.history.push(msg);
    if (this.db) {
      try {
        const tx = this.db.transaction("messages", "readwrite");
        tx.objectStore("messages").put(msg);
      } catch (e) {}
    }
    this.persistLocal();
    if (window.DIPApp) {
      window.DIPApp.recordAgentInteraction(msg);
    }
  },

  setupPasteListener() {
    const open = () => { if (window.DIPApp && window.DIPApp.currentTab !== "agent") window.DIPApp.switchTab("agent"); };
    document.addEventListener("paste", (e) => {
      const files = [...(e.clipboardData?.files || [])];
      if (!files.length) return;
      // Text copied from Word also carries a picture of itself: keep the text, skip the picture
      if (e.clipboardData.getData("text/plain").trim()) return;
      e.preventDefault();
      this.addFiles(files);
      open();
    });
    const box = document.getElementById("tab-agent");
    const over = on => document.querySelectorAll(".agent-input-bar").forEach(b => b.classList.toggle("is-drop", on));
    const hasFiles = e => [...(e.dataTransfer?.types || [])].includes("Files");
    const inChat = e => (box && box.contains(e.target)) || document.body.classList.contains("agent-focus");
    document.addEventListener("dragover", e => { if (hasFiles(e) && inChat(e)) { e.preventDefault(); over(true); } });
    document.addEventListener("dragleave", e => { if (!e.relatedTarget) over(false); });
    document.addEventListener("drop", e => { over(false); if (hasFiles(e) && inChat(e)) { e.preventDefault(); this.addFiles([...e.dataTransfer.files]); } });
  },

  handleImageInput(event) {
    const files = [...(event.target.files || [])];
    event.target.value = "";
    this.addFiles(files);
  },

  // Any mix of pictures and documents. The first picture keeps the live filter tools.
  async addFiles(files) {
    const say = t => window.DIPAgentUI && window.DIPAgentUI.toast(t);
    for (const file of files) {
      if (this.pendingFiles.length >= window.DIPFiles.MAX_FILES) { say(`أقصى حاجة ${window.DIPFiles.MAX_FILES} ملفات في الرسالة الواحدة`); break; }
      const wait = { id: "wait_" + Date.now() + Math.random().toString(36).slice(2, 6), name: file.name || "file", kind: "text", loading: "بقرأ الملف..." };
      try {
        wait.kind = window.DIPFiles.kindOf(file);
        if (wait.kind === "image" && !this.pendingImage && !this._imageLoading) { this.processSelectedImageFile(file); continue; }
        this.pendingFiles.push(wait);
        this.renderPendingImagePreview();
        const rec = await window.DIPFiles.read(file, t => { wait.loading = t; this.renderPendingImagePreview(); });
        const at = this.pendingFiles.indexOf(wait);
        if (at >= 0) this.pendingFiles[at] = rec;   // removed by the student while reading: leave it out
      } catch (e) {
        this.pendingFiles = this.pendingFiles.filter(f => f !== wait);
        console.warn("file not read:", e);
        say(e.friendly ? e.message : "مقدرتش أقرا الملف ده. جرب تحفظه PDF وابعته تاني.");
      }
      this.renderPendingImagePreview();
    }
  },

  removeFile(id) {
    this.pendingFiles = this.pendingFiles.filter(f => f.id !== id);
    this.renderPendingImagePreview();
  },

  processSelectedImageFile(file) {
    this._imageLoading = true;
    const bad = () => {
      this._imageLoading = false;
      if (window.DIPAgentUI) window.DIPAgentUI.toast("الصورة دي مش بتفتح هنا. ابعتها JPG أو PNG.");
    };
    const reader = new FileReader();
    reader.onerror = bad;
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = bad;
      img.onload = () => {
        this._imageLoading = false;
        // Compress & analyze image on a canvas
        const maxDim = 1280;   // small print in a photographed page must stay readable
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
          else { w = Math.round(w * (maxDim / h)); h = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);

        // Compute image statistics (min, max, mean, contrast)
        const imgData = ctx.getImageData(0, 0, w, h).data;
        let minI = 255, maxI = 0, sumI = 0;
        const totalPx = w * h;
        for (let i = 0; i < imgData.length; i += 4) {
          const g = Math.round(0.299 * imgData[i] + 0.587 * imgData[i + 1] + 0.114 * imgData[i + 2]);
          if (g < minI) minI = g;
          if (g > maxI) maxI = g;
          sumI += g;
        }
        const meanI = (sumI / totalPx).toFixed(1);
        const contrast = maxI - minI;

        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.72);
        this.pendingImage = {
          dataUrl: compressedDataUrl,
          origW: img.width,
          origH: img.height,
          meanI,
          minI,
          maxI,
          contrast
        };
        this.renderPendingImagePreview();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  },

  renderPendingImagePreview() {
    const previewBox = document.getElementById("agent-image-preview");
    if (!previewBox) return;
    const img = this.pendingImage, files = this.pendingFiles;
    if (!img && !files.length) {
      previewBox.style.display = "none";
      previewBox.innerHTML = "";
      return;
    }
    previewBox.style.display = "flex";
    previewBox.innerHTML = (img ? `
      <img src="${img.dataUrl}" alt="الصورة المرفقة">
      <div class="preview-meta">
        <strong>الصورة جاهزة 📸</strong>
        <span>${img.origW}×${img.origH} | متوسط الشدة ${img.meanI} | التباين ${img.contrast}</span>
      </div>
      <button class="btn-icon-danger" onclick="DIPAgent.clearPendingImage()" title="إزالة الصورة" aria-label="إزالة الصورة">
        <i class="fa-solid fa-xmark"></i>
      </button>` : "") +
      (files.length ? `<div class="file-chips">${files.map(f => window.DIPFiles.chip(f, true)).join("")}</div>
      <small class="file-hint">اكتب سؤالك عن الملف، أو ابعته على طول وهلخصهولك. الأجزاء اللي محتاجها السؤال بتتبعت للذكاء الاصطناعي.</small>` : "");
  },

  clearPendingImage() {
    this.pendingImage = null;
    this.renderPendingImagePreview();
  },

  async sendQuickPrompt(promptText, opts = {}) {
    const input = document.getElementById("agent-chat-input");
    if (input) input.value = promptText;
    await this.sendMessage(opts);
  },

  async sendMessage(opts = {}) {
    if (this.isGenerating) return;
    const input = document.getElementById("agent-chat-input");
    const rawText = (input?.value || "").trim();
    if (!rawText && !this.pendingImage && !this.pendingFiles.length) return;
    if (this._imageLoading || this.pendingFiles.some(f => f.loading)) {
      if (window.DIPAgentUI) window.DIPAgentUI.toast("ثانية واحدة، لسه بقرأ الملف");
      return;
    }

    if (input) {
      input.value = "";
      if (window.DIPAgentUI) window.DIPAgentUI.autoResize();
    }
    const attachedImg = this.pendingImage;
    const files = this.pendingFiles;
    this.pendingFiles = [];
    this.clearPendingImage();

    const userMsg = {
      id: "msg_" + Date.now() + "_u",
      role: "user",
      timestamp: Date.now(),
      text: rawText || (files.some(f => f.kind !== "image")
        ? "لخصلي الملف ده، وقولي إيه اللي فيه داخل في مذكرة د. الموجي وفي أنهي صفحات، ولو فيه أسئلة حلها."
        : "من فضلك اقرأ هذه الصورة واشرح أو حل السؤال الموجود فيها بالتفصيل."),
      ...(files.length ? { files } : {}),
      skipIntent: !!opts.skipIntent,
      image: attachedImg ? attachedImg.dataUrl : null,
      imageMeta: attachedImg ? {
        origW: attachedImg.origW,
        origH: attachedImg.origH,
        meanI: attachedImg.meanI,
        minI: attachedImg.minI,
        maxI: attachedImg.maxI,
        contrast: attachedImg.contrast
      } : null
    };

    await this.saveMessage(userMsg);
    this.renderChatHistory();
    this.scrollToBottom(true);
    await this.runGeneration(userMsg, attachedImg);
  },

  // Generates (or re-generates) the answer to one user message. Can be stopped with stopGeneration().
  async runGeneration(userMsg, attachedImg) {
    this.isGenerating = true;
    this.userAborted = false;
    this.abortCtrl = new AbortController();
    if (window.DIPAgentUI) window.DIPAgentUI.setGenerating(true);
    this.showTypingIndicator((userMsg.files || []).length ? "بقرأ ملفك وبطابقه مع المذكرة..." : attachedImg ? "بقرأ الصورة وبطابقها مع المذكرة..." : "ثانية واحدة...");
    const live = this.liveAnswer(userMsg);

    try {
      let ocrText = "";
      if (attachedImg) {
        ocrText = await this.extractTextFromImage(attachedImg.dataUrl);
      }
      if (this.userAborted) throw new Error("USER_ABORT");

      const responseObj = await this.generateProfessorResponse(userMsg.text, attachedImg, ocrText, { skipIntent: !!userMsg.skipIntent, files: userMsg.files || [], live });
      if (this.userAborted && !live.started()) throw new Error("USER_ABORT");
      this.hideTypingIndicator();
      await live.finish(responseObj, attachedImg);
    } catch (err) {
      this.hideTypingIndicator();
      const stopped = this.userAborted;
      if (live.started()) {   // keep what was already written
        await live.finish({ stopped, cut: !stopped }, attachedImg);
        return;
      }
      const fallbackMsg = {
        id: "msg_" + Date.now() + (stopped ? "_stop" : "_err"),
        role: "assistant",
        timestamp: Date.now(),
        replyTo: userMsg.id,
        stopped,
        text: stopped
          ? "⏹️ **وقّفت التوليد.** اضغط «إعادة التوليد» تحت الرسالة دي لو عاوزني أجاوب تاني."
          : "تم تحليل سؤالك من قاعدة المعرفة المحلية للكتاب:\n\n" + this.buildLocalKnowledgeAnswer(userMsg.text, "")
      };
      await this.saveMessage(fallbackMsg);
      this.renderChatHistory();
    } finally {
      this.isGenerating = false;
      this.abortCtrl = null;
      if (window.DIPAgentUI) window.DIPAgentUI.setGenerating(false);
      if (window.DIPAgentUI) window.DIPAgentUI.renderArchives();
    }
  },

  // Shows the answer while it is being written. A long one becomes several messages, one after the other.
  liveAnswer(userMsg) {
    const self = this, Brain = window.DIPBrain, base = Date.now();
    const ids = [], closed = [];
    let rest = "", timer = 0, drawn = 0;
    const clean = t => t.replace(/\[\[\s*(?:M(?:E(?:M(?:O(?:R(?:Y[^\]]*)?)?)?)?)?)?\]?$/i, "").replace(/\[\[\s*MEMORY\s*:[^\]]*\]\]/gi, "");
    const make = (text, i, more) => ({ id: `msg_${base}_a${i || ""}`, role: "assistant", timestamp: base + i, replyTo: userMsg.id, part: i, text, ...more });
    const list = () => document.getElementById("agent-messages-list");
    const draw = (msg, writing) => {
      const el = list(); if (!el) return;
      const old = el.querySelector(`[data-msg-id="${msg.id}"]`), box = document.createElement("div");
      box.innerHTML = self.messageHTML(msg, { writing, more: writing || msg.more });
      const node = box.firstElementChild;
      if (window.DIPApp) window.DIPApp.typesetMath(node);
      if (old) old.replaceWith(node);
      else {
        el.appendChild(node); self.hideTypingIndicator();
        if (!ids.includes(msg.id)) { ids.push(msg.id); if (msg.part === 0 && window.DIPAgentUI) window.DIPAgentUI.scrollToMessage(msg.id); }
      }
      if (window.DIPAgentUI) window.DIPAgentUI.updateScrollBtn();
    };
    const paint = () => {
      timer = 0; drawn = Date.now();
      let at;
      while (closed.length < 9 && (at = Brain.cutAt(rest, false)) > 0) {
        const msg = make(rest.slice(0, at).trim().replace(/\n-{3,}$/, "").trim(), closed.length, { more: true });
        rest = rest.slice(at).trimStart(); closed.push(msg); draw(msg, false); self.saveMessage(msg);
      }
      if (clean(rest).trim()) draw(make(clean(rest), closed.length), true);
    };
    return {
      started: () => !!(closed.length || rest.trim()),
      text(t) { rest += t; if (!timer) timer = setTimeout(paint, Math.max(0, 160 - (Date.now() - drawn))); },
      reset() {
        clearTimeout(timer); timer = 0; rest = "";
        closed.splice(0).forEach(m => self.deleteMessage(m.id));
        const el = list(); if (el) ids.splice(0).forEach(id => { const n = el.querySelector(`[data-msg-id="${id}"]`); if (n) n.remove(); });
        self.showTypingIndicator("ثانية واحدة...");
      },
      async finish(res, img) {
        clearTimeout(timer);
        // Answers that did not arrive live (local knowledge, a quiz, an old server): same cutting
        let parts = this.started() ? Brain.split(rest) : res.inlineQuiz || res.quizConfig ? [res.text] : Brain.split(res.text || "");
        if (!parts.length) parts = [closed.length ? closed.pop().text : ""];
        const end = parts.length - 1;
        let saved = [];
        if (window.DIPAgentUI) { const mem = window.DIPAgentUI.extractMemory(parts[end], userMsg.text); parts[end] = mem.text; saved = mem.saved; }
        if (!parts[end] && end) parts.pop();
        const note = res.stopped ? "\n\n⏹️ *وقّفت الرد هنا.*" : res.cut ? "\n\n⚠️ *الرد اتقطع قبل ما يخلص. دوس «إعادة التوليد» أو اكتب «كمّل».*" : "";
        const n0 = closed.length, last = parts.length - 1;
        for (let i = 0; i < parts.length; i++) {
          const msg = make(parts[i] + (i === last ? note : ""), n0 + i, i < last ? { more: true } : {
            model: res.model || "", memorySaved: saved, quizConfig: res.quizConfig || null, inlineQuiz: res.inlineQuiz || null,
            matchedPages: res.matchedPages || [], fileNote: res.fileNote || "", sourceImage: img ? img.dataUrl : null
          });
          await self.saveMessage(msg); draw(msg, false);
        }
        const el = list(), keep = `msg_${base}_a`;
        if (el) el.querySelectorAll('[data-act="again"]').forEach(b => { if (!b.closest(".chat-msg").dataset.msgId.startsWith(keep)) b.remove(); });
        self.renderMemoryVaultCount();
      }
    };
  },

  // All parts of one answer as one text
  fullText(id) {
    const m = this.findMessage(id);
    if (!m || m.role !== "assistant" || m.more || !m.part) return m ? m.text : "";
    return this.history.filter(x => x.role === "assistant" && x.replyTo === m.replyTo).map(x => x.text).join("\n\n");
  },

  // The last turns for the AI, with the parts of one answer joined again
  recentTurns(count) {
    const out = [];
    for (const m of this.history) {
      const prev = out[out.length - 1];
      if (prev && m.role === "assistant" && prev.role === "assistant" && m.part && prev.replyTo === m.replyTo) prev.text += "\n" + m.text;
      else out.push({ role: m.role, replyTo: m.replyTo, text: String(m.text || "") });
    }
    if (out.length && out[out.length - 1].role === "user") out.pop();   // the current question travels in `prompt`
    return out.slice(-count);
  },

  stopGeneration() {
    if (!this.isGenerating) return;
    this.userAborted = true;
    try { if (this.abortCtrl) this.abortCtrl.abort(); } catch (e) {}
  },

  findMessage(id) {
    return this.history.find(m => m.id === id) || null;
  },

  // The user question an assistant message answers
  questionFor(msgId) {
    const idx = this.history.findIndex(m => m.id === msgId);
    if (idx < 0) return null;
    const msg = this.history[idx];
    if (msg.replyTo) {
      const q = this.findMessage(msg.replyTo);
      if (q) return q;
    }
    for (let i = idx - 1; i >= 0; i--) if (this.history[i].role === "user") return this.history[i];
    return null;
  },

  async regenerate(msgId) {
    if (this.isGenerating) return;
    const userMsg = this.questionFor(msgId);
    if (!userMsg) return;
    const msg = this.findMessage(msgId);
    const ids = msg && msg.replyTo ? this.history.filter(m => m.role === "assistant" && m.replyTo === msg.replyTo).map(m => m.id) : [msgId];
    for (const id of ids) await this.deleteMessage(id);
    this.renderChatHistory();
    const img = userMsg.image ? { dataUrl: userMsg.image, ...(userMsg.imageMeta || {}) } : null;
    await this.runGeneration(userMsg, img);
  },

  followUp(msgId, kind) {
    if (this.isGenerating) return;
    const q = this.questionFor(msgId);
    const topic = q ? q.text.replace(/\s+/g, " ").slice(0, 140) : "";
    const about = topic ? ` (عن: «${topic}»)` : "";
    const text = kind === "simpler"
      ? `بسّطلي الشرح اللي فات أكتر${about}: اشرحه بتشبيه من الحياة وخطوة خطوة، ومن غير ما تطوّل في المعادلات.`
      : `فصّل أكتر في الشرح اللي فات${about}: زوّد الخطوات، وحل مثال بالأرقام، واشرح كل رمز في المعادلات، وقولي ممكن ييجي إزاي في امتحان د. الموجي.`;
    this.sendQuickPrompt(text, { skipIntent: true });
  },

  // Backup of the last 60 messages. IndexedDB holds everything; file contents are never duplicated here,
  // and pictures are dropped only if the browser's small storage is full.
  persistLocal() {
    const last = this.history.slice(-60).map(m => m.files ? { ...m, files: window.DIPFiles.slim(m.files) } : m);
    try {
      localStorage.setItem("dip_agent_chat_history_v1", JSON.stringify(last));
    } catch (e) {
      try { localStorage.setItem("dip_agent_chat_history_v1", JSON.stringify(last.map(m => ({ ...m, image: null, sourceImage: null })))); } catch (e2) {}
    }
  },

  async deleteMessage(id) {
    this.history = this.history.filter(m => m.id !== id);
    if (this.db) {
      try { this.db.transaction("messages", "readwrite").objectStore("messages").delete(id); } catch (e) {}
    }
    this.persistLocal();
  },

  clearStore() {
    return new Promise(resolve => {
      if (!this.db) return resolve();
      try {
        const tx = this.db.transaction("messages", "readwrite");
        tx.objectStore("messages").clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (e) { resolve(); }
    });
  },

  // Start a fresh conversation (the caller archives the old one first)
  async clearConversation() {
    if (this.isGenerating) this.stopGeneration();
    await this.clearStore();
    try { localStorage.removeItem("dip_agent_chat_history_v1"); } catch (e) {}
    this.history = [];
    await this.loadHistory();
    this.renderChatHistory();
  },

  // Replace the conversation with an archived one
  async restoreConversation(messages) {
    if (this.isGenerating) this.stopGeneration();
    await this.clearStore();
    this.history = (messages || []).map(m => ({ ...m }));
    if (this.db) {
      try {
        const store = this.db.transaction("messages", "readwrite").objectStore("messages");
        this.history.forEach(m => store.put(m));
      } catch (e) {}
    }
    this.persistLocal();
    this.renderChatHistory();
    this.scrollToBottom(true);
  },

  async extractTextFromImage(dataUrl) {
    if (!window.Tesseract) return "";
    try {
      const result = await window.Tesseract.recognize(dataUrl, "eng", {
        logger: () => {}
      });
      return (result?.data?.text || "").trim();
    } catch (e) {
      return "";
    }
  },

  // Detect if user is asking to generate a quiz (e.g. "اعملي 10 اسئلة من شبتر 2 نظري فقط")
  detectQuizIntent(query, opts = {}) {
    const q = query.toLowerCase();
    if (!opts.force && !window.DIPBrain.wantsQuiz(query)) return null;
    // The professor's real papers: Midterm Model 1 (20) and Quiz 1 (15)
    if (/(ميد|midterm|mid term)/.test(q) && /(حقيقي|حقيقيه|حقيقية|نفسه|اللي جه|الي جه|جه في|امتحان الميد|اسئلة الميد|أسئلة الميد|اسئله الميد|ورقة|real)/.test(q)) {
      return { chapter: "all", category: "real_midterm", count: 20, topicKeyword: "" };
    }
    if (/(حقيقي|حقيقيه|حقيقية|الكويز الحقيقي|كويز 1|كويز ١|quiz 1|quiz1|الكويز الأول|الكويز الاول|اسئلة الدكتور نفسه|أسئلة الدكتور نفسه|real quiz)/.test(q)) {
      return { chapter: "all", category: "real_quiz", count: 15, topicKeyword: "" };
    }
    // Explanations and essay questions go to the AI professor, not to the MCQ generator
    if (/(مقالي|مقاليه|مقالية|مقال|essay|متوقع|^\s*(اشرح|وضح|فهمني|قارن|explain|compare))/.test(q)) return null;

    // Extract number of questions
    let count = 10;
    const numMatch = q.match(/(\d+)/);
    if (numMatch) {
      const n = parseInt(numMatch[1], 10);
      if (n >= 4 && n <= 60) count = n;
    }

    // Extract chapter
    let chapter = "all";
    const chRe = (n, extra) => new RegExp(`((شابتر|شبتر|الشابتر|فصل|الفصل|chapter|ch)\\s*${n}(?!\\d)${extra ? "|" + extra : ""})`);
    const oldArchiveWords = /(امتحانات سابقة|امتحان سابق|السنين الماضية|السنين الماضيه|past exam|أرشيف|ارشيف|الدكتور القديم|دكتور السنة اللي فاتت)/;
    if (/(بعد الميدتيرم|post_midterm)/.test(q) && oldArchiveWords.test(q)) {
      chapter = "post_midterm";
    } else if (chRe(4, "الرابع|frequency domain|fourier|فورير|المجال الترددي").test(q)) {
      chapter = "4";
    } else if (chRe(5, "الخامس|image restoration|noise models").test(q)) {
      chapter = "5";
    } else if (chRe(6, "السادس|segmentation|تقسيم الصور").test(q)) {
      chapter = "6";
    } else if (/(شابتر\s*1|شبتر\s*1|الفصل\s*الاول|الفصل\s*الأول|chapter\s*1|ch\s*1|الأول|الاول)/.test(q) && !/(ثلاث|تلات|all)/.test(q)) {
      chapter = "1";
    } else if (/(شابتر\s*2|شبتر\s*2|الفصل\s*الثاني|chapter\s*2|ch\s*2|الثاني|التاني)/.test(q)) {
      chapter = "2";
    } else if (/(شابتر\s*3|شبتر\s*3|الفصل\s*الثالث|chapter\s*3|ch\s*3|الثالث|التالت)/.test(q)) {
      chapter = "3";
    }

    // Extract category & past-exam source filter
    let category = "all";
    if (/(امتحانات سابقة|امتحان سابق|السنين الماضية|السنين الماضيه|past exam|بنك الاسئله|بنك الأسئلة)/.test(q)) {
      category = "past_exam";
    } else if (/(خطوات|steps|algorithm)/.test(q)) {
      category = "Steps";
    } else if (/(نظري|نظرى|theory|مفاهيم|تعريفات)/.test(q)) {
      category = "theory";
    } else if (/(مسائل|قوانين|حساب|ارقام|أرقام|math|numerical|calculation|problems)/.test(q)) {
      category = "math";
    } else if (/(صح وغلط|صح او غلط|true|false|t\/f)/.test(q)) {
      category = "tf";
    }

    // Extract specific topic keyword if any
    let topicKeyword = "";
    const topics = ["histogram", "هيستوجرام", "gamma", "جاما", "laplacian", "لابلاس", "sobel", "سوبل", "median", "وسيط", "adjacency", "تجاور", "sampling", "quantization", "convolution", "correlation", "interpolation", "bit-plane", "negative", "restoration", "enhancement", "segmentation", "spectrum"];
    for (const t of topics) {
      if (q.includes(t)) {
        topicKeyword = t;
        break;
      }
    }

    return { count, chapter, category, topicKeyword, rawPrompt: query };
  },

  // Finds the matching syllabus parts (see syllabus-search.js). History without the current question.
  retrieveTextbookContext(query, ocrText, inFile = false) {
    const h = this.history, before = h.length && h[h.length - 1].role === "user" ? h.slice(0, -1) : h;
    const r = window.DIPSearch.search(query, { history: before, extra: ocrText || "", inFile });
    return { ...r, scoredQs: [...r.realQs.map(q => ({ q })), ...r.bank.map(x => ({ q: x.ref }))], scoredEssays: r.essays.map(x => ({ e: x.ref })) };
  },

  // Compact professor knowledge for the AI: DNA + out-of-scope + key traps (Ch4–6)
  buildProfessorKnowledge(onlyChapters = null) {
    const dna = window.DIP_PROFESSOR_DNA;
    const chs = window.DIP_ESSAY_CHAPTERS || [];
    const parts = [];
    if (dna) {
      parts.push(`بصمة ${dna.professor} (${dna.evidence}):\n` +
        (dna.coverage || []).map(c => `- ${c.labelAr}: ${c.share}`).join("\n") + "\n" +
        (dna.traits || []).map(t => `- ${t.titleAr}: ${t.detailAr}`).join("\n"));
    }
    chs.filter(c => !onlyChapters || onlyChapters.includes(Number(c.id))).forEach(c => {
      parts.push(`Chapter ${c.id} (${c.titleEn}, pp. ${c.pages}):\n` +
        `  OUT OF SCOPE: ${(c.outOfScope || []).map(o => o.topic).join("; ")}\n` +
        `  NOTES TRAPS: ${(c.traps || []).slice(0, 10).map(t => `p.${t.page}: notes say ${t.notesSay} → correct: ${t.correct}`).join(" | ")}`);
    });
    return parts.join("\n\n");
  },

  // Built-in deterministic solver for numerical DIP questions
  tryDeterministicMathSolve(query, ocrText) {
    const text = `${query} ${ocrText || ""}`;
    const solutions = [];

    // 1. Check if user asks for median/max/min of a list of numbers
    const numListMatch = text.match(/(\d+\s*,\s*){4,}\d+/);
    if (numListMatch) {
      const nums = numListMatch[0].split(",").map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
      if (nums.length >= 5) {
        const sorted = [...nums].sort((a, b) => a - b);
        const midIdx = Math.floor(sorted.length / 2);
        const median = sorted[midIdx];
        const maxV = sorted[sorted.length - 1];
        const minV = sorted[0];
        const avg = (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2);
        solutions.push(
          `🔢 **حل مسألة الفلاتر الترتيبية والمتوسط للأرقام المدخلة (${nums.length} عناصر):**\n` +
          `- **الأرقام الأصلية:** \`[${nums.join(", ")}]\`\n` +
          `- **الترتيب التصاعدي (Sorting):** \`[${sorted.join(", ")}]\`\n` +
          `- **فلتر الوسيط (Median Filter - 50th percentile):** القيمة رقم **${midIdx + 1}** بعد الترتيب = **\`${median}\`**\n` +
          `- **فلتر القيمة العظمى (Max Filter - 100th percentile):** = **\`${maxV}\`**\n` +
          `- **فلتر القيمة الصغرى (Min Filter - 0th percentile):** = **\`${minV}\`**\n` +
          `- **فلتر المتوسط (Box Smoothing Average):** = **\`${avg}\`**`
        );
      }
    }

    // 2. Check if user gives dimensions M x N (e.g., 1024 x 1024 or 512x512)
    const dimMatch = text.match(/(\d{2,5})\s*[x×\*]\s*(\d{2,5})/i);
    if (dimMatch && /(تخزين|مساح|حجم|بايت|بت\b|ميجا|مركز|منتصف|storage|store|bits?\b|bytes?\b|size|center|centre|megapixel)/i.test(query)) {
      const M = parseInt(dimMatch[1], 10);
      const N = parseInt(dimMatch[2], 10);
      const cx = Math.floor(M / 2);
      const cy = Math.floor(N / 2);
      const px = M * N;
      solutions.push(
        `📐 **الحسابات الرياضية للصورة بحجم ${M} × ${N} (من قوانين شابتر 2 صـ 31 و 38):**\n` +
        `- **إجمالي عدد البكسلات ($M \\times N$):** \`${px.toLocaleString()}\` بكسل\n` +
        `- **إحداثيات المركز $(\\lfloor M/2 \\rfloor, \\lfloor N/2 \\rfloor)$:** \`(${cx}, ${cy})\`\n` +
        `- **مساحة التخزين إذا كانت Binary (1-bit):** \`${px.toLocaleString()} bits\` = \`${(px / 8).toLocaleString()} Bytes\`\n` +
        `- **مساحة التخزين إذا كانت Greyscale (8-bit, L=256):** \`${(px * 8).toLocaleString()} bits\` = \`${px.toLocaleString()} Bytes\` (حوالي \`${(px / 1e6).toFixed(3)} MB\`)\n` +
        `- **مساحة التخزين إذا كانت True Color RGB (24-bit):** \`${(px * 24).toLocaleString()} bits\` = \`${(px * 3).toLocaleString()} Bytes\` (حوالي \`${(px * 3 / 1e6).toFixed(3)} MB\`)`
      );
    }

    return solutions.join("\n\n");
  },

  // Older turns are shortened; the last answer keeps more, so "طيب ليه؟" has something to stand on
  turnsForServer(count, each, last = each) {
    const t = this.recentTurns(count);
    return t.map((m, i) => ({ sender: m.role === "assistant" ? "assistant" : "user", text: m.text.replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim().slice(0, i === t.length - 1 ? last : each) }));
  },
  async askServer(payload, live, ms = 60000) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
    if (this.abortCtrl) this.abortCtrl.signal.addEventListener("abort", () => c.abort());
    try { return await window.DIPBrain.ask(payload, { signal: c.signal, onText: live && (x => live.text(x)), onReset: live && (() => live.reset()) }); }
    finally { clearTimeout(t); }
  },

  async generateProfessorResponse(userText, attachedImg, ocrText, opts = {}) {
    // 1. Check if the student is asking for a custom quiz!
    const files = opts.files || [];
    const quizIntent = (!attachedImg && !files.length && !opts.skipIntent) ? this.detectQuizIntent(userText) : null;
    if (quizIntent && window.DIPApp && ["4", "5", "6"].includes(String(quizIntent.chapter))) {
      const chN = Number(quizIntent.chapter);
      const ess = (window.DIP_ESSAYS || []).filter(e => e.chapter === chN);
      const top = ess.filter(e => e.priority === "Critical").slice(0, 6);
      let txt = `✍️ **شابتر ${chN} عند د. الموجي أسئلته مقالية، مش MCQ من بنك الأسئلة.**\n\n` +
        `جهزتلك **${ess.length} سؤال مقالي متوقع** على الشابتر ده في تاب **المقالي المتوقع**، كل سؤال معاه رقم الصفحة وليه متوقع وإجابة نموذجية.\n\n` +
        `**أهم الأسئلة (Critical):**\n`;
      top.forEach((e, i) => { txt += `${i + 1}. **(${e.code}, صـ ${e.pages})** ${e.question}\n`; });
      txt += `\nاضغط الزرار تحت عشان تفتح كل أسئلة الشابتر، أو اسألني عن أي سؤال فيهم وأنا أشرحهولك.`;
      return {
        text: txt,
        quizConfig: { ...quizIntent, count: ess.length },
        matchedPages: []
      };
    }
    if (quizIntent && window.DIPApp) {
      if (quizIntent.category === "Steps") quizIntent.category = "all";
      const sampleQs = window.DIPApp.filterQuestionsForCustomQuiz(
        quizIntent.chapter,
        quizIntent.category,
        quizIntent.count,
        quizIntent.topicKeyword
      );
      const chLabel = quizIntent.category === "real_midterm"
        ? "Ch1 + Ch2 + Ch3 (5 + 5 + 10، زي ورقة الميد بالظبط)"
        : quizIntent.category === "real_quiz"
        ? "Ch3 + Ch4 (زي ما الدكتور حطهم في Quiz 1)"
        : quizIntent.chapter === "all"
        ? "الشباتر الثلاثة (1 و 2 و 3)"
        : quizIntent.chapter === "post_midterm"
          ? "⚠️ أرشيف دكتور السنة الماضية (بعد الميدتيرم)"
          : `الشابتر ${quizIntent.chapter}`;
      const catLabel = quizIntent.category === "real_midterm"
        ? "✅ امتحان الميدترم الحقيقي بتاع د. الموجي (Model 1 — بنفس الترتيب)"
        : quizIntent.category === "real_quiz"
        ? "✅ أسئلة د. الموجي الحقيقية (Quiz 1 — بنفس الترتيب)"
        : quizIntent.category === "past_exam"
        ? "⚠️ أرشيف دكتور السنة الماضية فقط — مش أسلوب د. الموجي"
        : quizIntent.category === "theory"
          ? "نظري فقط (Theory)"
          : quizIntent.category === "math"
            ? "مسائل وقوانين (Math & Laws)"
            : quizIntent.category === "tf"
              ? "صح وغلط (True/False)"
              : "شامل (نظري + مسائل + صح وغلط)";

      let previewText = `🎯 **تم تجهيز اختبارك المخصص فوراً!**\n\n` +
        `- **النطاق:** ${chLabel}\n` +
        `- **نوع الأسئلة:** ${catLabel}\n` +
        `- **عدد الأسئلة:** ${sampleQs.length} سؤال مع الشرح التفصيلي ورقم الصفحة\n` +
        (quizIntent.category === "real_midterm"
          ? `- **المصدر:** ✅ ورقة الميدترم الحقيقية (19 Nov 2026، 20 سؤال × نص درجة، 30 دقيقة). 3 أسئلة منها (Q2، Q4، Q14) من السلايدز مش المذكرة.\n\n`
          : quizIntent.category === "real_quiz"
          ? `- **المصدر:** ✅ أسئلة Quiz 1 الحقيقية من د. الموجي.\n\n`
          : quizIntent.category === "past_exam"
            ? `- **المصدر:** ⚠️ دكتور السنة اللي فاتت — للتمرين على مستوى الصعوبة بس.\n\n`
            : `- **المصدر:** 🔮 أسئلة متوقعة من المنصة على أسلوب الدكتور — مش من الدكتور نفسه. الحقيقي بس هو الميدترم (اكتبلي "الميد الحقيقي") و Quiz 1 (اكتبلي "الكويز الحقيقي").\n\n`) +
        `**عينة سريعة من الأسئلة التي جهزتها لك (اضغط على الزر بالأسفل لبدء الاختبار التفاعلي بالكامل وتصحيحه):**\n\n`;

      sampleQs.slice(0, Math.min(5, sampleQs.length)).forEach((q, idx) => {
        previewText += `**Q${idx + 1} (Ch.${q.chapter} - Page ${q.page}):** ${q.qEn}\n` +
          `🌐 *الترجمة:* ${q.qAr}\n` +
          `✅ *الإجابة الصحيحة:* **${q.optionsEn[q.answer]}**\n` +
          `💡 *الشرح:* ${q.expAr}\n\n`;
      });

      return {
        text: previewText,
        quizConfig: quizIntent,
        matchedPages: [...new Set(sampleQs.map(q => q.page).filter(p => p >= 6 && p <= 201))].slice(0, 3)
      };
    }

    // An ordinary message (hello, thanks, "عندي سؤال"): a short friendly answer, with no syllabus search and no long prompt
    const before = this.history.filter(m => m.id !== "welcome_msg").slice(0, -1);
    const route = attachedImg || files.length || opts.skipIntent ? { kind: "concept" } : window.DIPBrain.route(userText, before);
    const followFiles = files.length ? [] : window.DIPFiles.recent(this.history.slice(0, -1));
    if (route.kind === "chat" && !(followFiles.length && window.DIPFiles.aboutFile(userText))) {
      try {
        const a = await this.askServer({
          prompt: userText, quick: true, history: this.turnsForServer(4, 700),
          context: window.DIPBrain.chatPrompt(window.DIPApp ? window.DIPApp.getStudentSummaryForAgent() : "", window.DIPAgentUI ? window.DIPAgentUI.memoryPromptBlock() : "")
        }, opts.live);
        return { text: a.text, model: a.model, cut: a.cut, matchedPages: [] };
      } catch (e) {
        if (this.userAborted) throw new Error("USER_ABORT");
        return { text: "أهلاً بيك 👋 البروفيسور مش واصل للنت دلوقتي، بس شرح المذكرة والمعامل والاختبارات شغالين. اكتبلي اسم الموضوع (زي **Sobel** أو **Histogram equalization**) وهجيبلك شرحه من المذكرة المحفوظة عندك.", matchedPages: [] };
      }
    }

    // 2. Files: this message's, or the last uploaded ones when the student is still asking about them
    const useFollow = followFiles.length && (window.DIPFiles.aboutFile(userText) || !window.DIPSearch.search(userText).strong);
    const fileData = files.length ? await window.DIPFiles.prepare(files, userText)
      : useFollow ? await window.DIPFiles.prepare(followFiles, userText, { followUp: true }) : null;
    if (files.length && this.db) {   // keeps rendered pages of a scanned file with its message
      const m = this.history[this.history.length - 1];
      if (m && m.files === files) try { this.db.transaction("messages", "readwrite").objectStore("messages").put(m); } catch (e) {}
    }

    // 3. Find the matching parts of the syllabus
    const found = this.retrieveTextbookContext(userText, [ocrText, fileData && fileData.search].filter(Boolean).join(" "), !!fileData);
    const { topPages, scoredQs, scoredEssays, sections, terms } = found;
    const mathSolution = this.tryDeterministicMathSolve(userText, ocrText);
    const squeeze = t => String(t || "").replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
    const matchedPageNums = (found.strong ? topPages.map(p => p.page) : []).slice(0, 4);

    // Checked explanation first (its formulas are right), then the professor's own wording
    const each = found.wide ? Math.max(450, Math.floor(7000 / Math.max(1, sections.length))) : 0;
    const packSnippet = sections.map((x, k) => `[Ch${x.ch} — ${x.title}${x.pages ? ` — صفحات ${x.pages}` : ""}]\n${x.text.slice(0, each || (k === 0 ? 3000 : 1400))}`).join("\n\n");
    const ragSnippet = topPages.map(p => `[Page ${p.page} - Chapter ${p.chapter}]:\n${window.DIPSearch.excerpt(p.text, terms, found.refs.pages.includes(p.page) ? 2400 : 900)}`).join("\n\n");
    const realSnippet = found.realQs.map(q => `${q.examRef || "Quiz 1"}: ${q.qEn}\n${q.optionsEn.map((o, k) => `${"ABCD"[k]}) ${o}${k === q.answer ? "  ← الصح" : ""}`).join("\n")}`).join("\n\n");
    const qSnippet = found.bank.map(({ ref: q }) => `Q: ${q.qEn}\nCorrect Answer: ${q.optionsEn[q.answer]} (Page ${q.page})`).join("\n\n");
    const studentProfile = window.DIPApp ? window.DIPApp.getStudentSummaryForAgent() : "Student ID: DIP-USER";
    const essaySnippet = scoredEssays.map(({ e }, i) =>
      `[Predicted essay ${e.code} — Ch.${e.chapter}, pages ${e.pages}]\nQ: ${e.question}\nModel answer:\n${squeeze(e.modelAnswer).slice(0, i === 0 ? 1200 : 300)}`
    ).join("\n\n");

    // Only the chapters this question is about: their traps and limits, not all six every time
    const exam = route.kind === "exam";
    const topicChapters = [...new Set(exam ? found.refs.chapters : [...found.refs.chapters, ...sections.slice(0, 2).map(x => x.ch), ...topPages.slice(0, 2).map(p => Number(p.chapter))])].filter(Boolean).slice(0, 2);

    const systemPrompt = `أنت "DIP Master Professor"، أستاذ ومحلل امتحانات لمادة Digital Image Processing مع الدكتور الحالي Prof. Dr. Mohammed Elmogy (د. محمد الموجي)، 2nd year SE & MI, Mansoura FCI 2026/27. بتشرح زي معيد شاطر قاعد جنب الطالب.

${window.DIPBrain.answerStyle(route.kind, userText)}

قواعد ثابتة:
${window.DIPBrain.VOICE}
- المنهج = مذكرة د. الموجي (صفحة 6 لـ 201) + السلايدز اللي بيشرح منها (الميد جاب 3 أسئلة من السلايدز مش المذكرة). اذكر رقم الصفحة (صفحة 115) مع كل معلومة أساسية. لو المعلومة مش في المقتطفات ومش متأكد، قول كده، وما تخترعش رقم صفحة.
- المعادلات LaTeX بين $...$ أو $$...$$. قبل ما تكتب أي معادلة طابقها على «الشرح المراجَع» تحت حرف بحرف: الإشارات، مكان 1/MN، الـ indices، P=2M و Q=2N.
- المسائل: المعطيات ← القانون ← التعويض خطوة بخطوة ← الناتج، وبعدين مراجعة سريعة (المدى من 0 لـ L-1، مجموع معاملات الـ kernel، الوحدات). لو فيه "حل محسوب مسبقاً" تحت التزم بأرقامه.
- صورة أو سؤال اختياري: الإجابة الصح الأول، وليه، وليه كل اختيار تاني غلط.
- لو الطالب بعت حل: قول أول خطوة غلط بالظبط وكمل الصح. لو قال معلومة غلط صححها بأدب.
- محتوى رفعه الطالب: جاوب منه الأول برقم صفحته، وبعدين قارنه بالمذكرة، ولو معادلة مختلفة نبّه إن الامتحان ماشي بالمذكرة. ما تقولش إنك قريت صفحات مش مبعوتالك.
- مش في المذكرة (ملغي): Homomorphic filtering، Reconstruction from projections / CT، Constrained least squares، Optimum notch، اشتقاق Motion blur، معادلات Otsu (الاسم بس مذكور)، LoG / Marr-Hildreth، Hough transform. لو سأل عنها قول ده في أول سطر، واشرح الفكرة في سطرين بس.
- الأسئلة الحقيقية من الدكتور هي الـ 20 بتوع الميدترم (Model 1، Ch1–3) والـ 15 بتوع Quiz 1. أي سؤال تاني في المنصة توقع. أسئلة دكتور السنة اللي فاتت ما ليهاش علاقة بأسلوب د. الموجي.
- الطالب: ${studentProfile}
${window.DIPAgentUI ? window.DIPAgentUI.memoryPromptBlock() : ""}

خريطة المنهج (الموضوع والصفحات):
${window.DIPSearch.syllabusMap()}

${exam ? window.DIPBrain.examEvidence(found.refs.chapters) + "\n" : ""}
${packSnippet && !(exam && !found.refs.chapters.length) ? `الشرح المراجَع للجزء ده (المعادلات متراجعة على صور المذكرة، اعتمد عليها):\n${exam ? packSnippet.slice(0, 5000) : packSnippet}` : exam ? "" : "مفيش جزء مطابق في الشرح المراجَع. استخدم خريطة المنهج والتزم بحدودها."}

${realSnippet && !exam ? `أسئلة حقيقية من الدكتور (الميد أو Quiz 1) ليها علاقة بالسؤال:\n${realSnippet}\n` : ""}
${ragSnippet && !exam ? `كلام المذكرة نفسه (مقروء آلياً، فالمعادلات ممكن تكون مشوهة. خد منه الصياغة والتعريفات):\n${ragSnippet}` : ""}

${mathSolution ? `حل رياضي دقيق محسوب مسبقاً:\n${mathSolution}\n` : ""}
${exam && !topicChapters.length ? "" : this.buildProfessorKnowledge(topicChapters)}

${essaySnippet && !exam ? `أسئلة مقالية متوقعة مطابقة (توقع من المنصة):\n${essaySnippet}\n` : ""}
${qSnippet && !exam ? `أسئلة متوقعة من بنك الأسئلة:\n${qSnippet}` : ""}`;

    let userContent = userText;
    if (attachedImg) {
      userContent += `\n\n[معلومات الصورة المرفقة من الطالب: الأبعاد=${attachedImg.origW}x${attachedImg.origH}, متوسط الشدة=${attachedImg.meanI}, أقل شدة=${attachedImg.minI}, أعلى شدة=${attachedImg.maxI}, التباين=${attachedImg.contrast}]`;
      if (ocrText) {
        userContent += `\n[النص المقروء من الصورة بالـ OCR]:\n${ocrText}`;
      }
    }

    if (fileData) userContent += `\n\n${fileData.text}`;
    const images = [...(attachedImg ? [attachedImg.dataUrl] : []), ...(fileData ? fileData.images : [])].slice(0, window.DIPFiles.MAX_IMAGES);
    const fileNote = fileData ? fileData.note : "";

    // 4. Call Serverless / Local AI Endpoint (/api/chat) with Key Rotation & Vision Support
    try {
      if (mathSolution && opts.live) opts.live.text(mathSolution + "\n\n---\n\n");
      const a = await this.askServer({
        prompt: userContent,
        context: systemPrompt.slice(0, 20000),
        history: this.turnsForServer(5, 500, 1800),
        imageBase64: images[0] || null,
        extraImages: images.slice(1)
      }, opts.live, 150000);
      return { text: (mathSolution ? mathSolution + "\n\n---\n\n" : "") + a.text, matchedPages: matchedPageNums, fileNote, model: a.model, cut: a.cut };
    } catch (e) {
      if (this.userAborted) throw new Error("USER_ABORT");
      if (opts.live) opts.live.reset();
      console.warn("Direct /api/chat failed or offline, trying secondary fallback:", e);
    }
    if (this.userAborted) throw new Error("USER_ABORT");

    // 5. Secondary fallback: Cloud Reasoning LLM (Pollinations OpenAI-compatible endpoint)
    // It is a third-party service with no key, so a question that carries the student's files is not sent to it.
    if (!fileData && !attachedImg) try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);
      if (this.abortCtrl) this.abortCtrl.signal.addEventListener("abort", () => controller.abort());

      const response = await fetch("https://text.pollinations.ai/openai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          model: "openai",
          messages: [
            { role: "system", content: systemPrompt },
            ...this.history.slice(-6).map(m => ({ role: m.role, content: m.text.slice(0, 600) })),
            { role: "user", content: userContent }
          ]
        })
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        const aiText = data?.choices?.[0]?.message?.content;
        if (aiText && aiText.trim().length > 20) {
          let finalOut = aiText.trim();
          if (mathSolution && !finalOut.includes("الحسابات الرياضية")) {
            finalOut = mathSolution + "\n\n---\n\n" + finalOut;
          }
          return { text: finalOut, matchedPages: matchedPageNums, fileNote };
        }
      }
    } catch (e) {
      // Fallback to local deep RAG builder below
    }

    return {
      text: (fileData ? "⚠️ **الذكاء الاصطناعي مش متاح دلوقتي، فما قدرتش أحلل ملفك.** الملف محفوظ في الرسالة: اضغط «إعادة التوليد» بعد شوية. ده اللي لقيته في المذكرة عن نفس الموضوع:\n\n" : "") +
        this.buildLocalKnowledgeAnswer(userText, ocrText, topPages, scoredQs, mathSolution, attachedImg),
      matchedPages: matchedPageNums
    };
  },

  buildLocalKnowledgeAnswer(userText, ocrText, topPages = [], scoredQs = [], mathSolution = "", attachedImg = null) {
    if (topPages.length === 0 && scoredQs.length === 0) {
      const retrieved = this.retrieveTextbookContext(userText, ocrText);
      topPages = retrieved.topPages;
      scoredQs = retrieved.scoredQs;
    }
    const local = this.retrieveTextbookContext(userText, ocrText);
    const localEssays = (local.scoredEssays || []).slice(0, 1);

    let parts = [];
    if (attachedImg) {
      parts.push(
        `📸 **تحليل الصورة المرفقة:**\n` +
        `- **الأبعاد المكانية ($M \\times N$):** \`${attachedImg.origW} × ${attachedImg.origH}\` بكسل\n` +
        `- **المدى الديناميكي (Dynamic Range):** من \`${attachedImg.minI}\` إلى \`${attachedImg.maxI}\` (التباين Contrast = \`${attachedImg.contrast}\`، متوسط الشدة = \`${attachedImg.meanI}\`)\n` +
        (ocrText ? `- **النص المستخرج من الصورة (OCR):**\n> ${ocrText.replace(/\n+/g, " ")}\n` : "")
      );
    }

    if (mathSolution) {
      parts.push(mathSolution);
    }

    (local.sections || []).slice(0, local.wide ? 12 : 2).forEach(x => {
      parts.push(`📘 **${x.title}${x.pages ? ` (صـ ${x.pages})` : ""}**\n\n${x.text.replace(/^(\|.*\|)\n(?=\|)/gm, (m, row, at, all) => at === 0 || all[at - 2] !== "|" ? `${row}\n|${" --- |".repeat(row.split("|").length - 2)}\n` : m)}`);
    });

    if (localEssays.length > 0) {
      localEssays.forEach(({ e }) => {
        parts.push(`✍️ **سؤال مقالي متوقع (Ch.${e.chapter} — ${e.code} — صـ ${e.pages} — ${e.priority}):**\n**${e.question}**\n\n${e.modelAnswer.slice(0, 1500)}${e.modelAnswer.length > 1500 ? "\n…(الإجابة كاملة في تاب المقالي المتوقع)" : ""}`);
      });
    }

    if (scoredQs.length > 0) {
      parts.push(`🎯 **الإجابة والشرح التفصيلي من الكتاب:**`);
      scoredQs.forEach((item, i) => {
        const q = item.q;
        parts.push(
          `**${i + 1}. السؤال (Chapter ${q.chapter} - Section ${q.section} - Page ${q.page}):**\n` +
          `- **English:** ${q.qEn}\n` +
          `- **بالعربي:** ${q.qAr}\n` +
          `- ✅ **الإجابة الصحيحة:** \`${q.optionsEn[q.answer]}\` (${q.optionsAr[q.answer]})\n` +
          `- 📖 **الشرح بالتفصيل:** ${q.expAr}\n` +
          `- 📝 **النص المرجعي من الكتاب:** *"${q.expEn}"*`
        );
      });
    }

    if (topPages.length > 0) {
      parts.push(`📚 **النص الأصلي المطابق من صفحات الكتاب (Pages ${topPages.map(p => p.page).join(", ")}):**`);
      topPages.slice(0, 2).forEach(p => {
        parts.push(`> **Page ${p.page} (Chapter ${p.chapter}):**\n> ${p.text.slice(0, 700)}...`);
      });
    }

    if (parts.length === 0) {
      parts.push(
        `أهلاً بك! سؤالك يتعلق بمادة **Digital Image Processing (مذكرة د. الموجي — 6 شباتر)**.\n` +
        `يمكنك سؤالي عن أي موضوع بالتحديد مثل:\n` +
        `- **شابتر 1:** تعريف الصورة $f(x,y)$، مستويات المعالجة (Low, Mid, High-level)، الطيف الكهرومغناطيسي (Gamma, PET, X-ray, UV, IR)، الفرق بين Enhancement و Restoration، خطوات معالجة الصور، ومكونات النظام.\n` +
        `- **شابتر 2:** الحساسات (Single, Strip, Array)، الـ Sampling والـ Quantization، حساب المساحة $b = M \\times N \\times k$، الدقة المكانية والـ False Contouring، أنواع الصور (Binary, Greyscale, RGB, Indexed)، الـ Interpolation، والجيران والتجاور ($N_4, N_D, N_8$, 4/8/m-adjacency, Boundary vs Edge).\n` +
        `- **شابتر 3:** تحويلات الشدة (Negative, Log, Gamma, Contrast Stretching, Bit-plane slicing)، تسوية الهيستوجرام (Histogram Equalization Table 3.1)، الفرق بين Correlation و Convolution، فلاتر التنعيم (Box & Gaussian)، وفلاتر الحدة (Laplacian, Unsharp Masking, Highboost, Roberts, Sobel) وفلتر الوسيط (Median Filter).\n` +
        `- **شابتر 4:** الـ DFT وخواصه، خطوات الفلترة الترددية، ILPF/GLPF/BLPF والـ Ringing، الـ Highpass والـ Laplacian والـ Unsharp/High-boost، والـ Notch.\n` +
        `- **شابتر 5:** نماذج الضوضاء، فلاتر الـ Mean والـ Order-statistic والـ Adaptive، الـ Inverse والـ Wiener.\n` +
        `- **شابتر 6:** Point/Line/Edge detection، Sobel/Prewitt/Roberts، Canny، الـ Thresholding، Region growing، Split & merge، Watershed.`
      );
    }

    return parts.join("\n\n");
  },

  // Apply live DIP filter to an image inside the chat when the student clicks a filter button on an uploaded image!
  applyFilterToChatImage(msgId, filterType) {
    const msg = this.history.find(m => m.id === msgId);
    const imgSrc = msg?.image || msg?.sourceImage;
    if (!imgSrc) return;

    const canvas = document.getElementById(`chat-img-canvas-${msgId}`);
    if (!canvas) return;
    canvas.style.display = "block";
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.onload = () => {
      const w = 260, h = Math.round(260 * (img.height / img.width));
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;

      if (filterType === "negative") {
        for (let i = 0; i < d.length; i += 4) {
          d[i] = 255 - d[i];
          d[i + 1] = 255 - d[i + 1];
          d[i + 2] = 255 - d[i + 2];
        }
      } else if (filterType === "gamma04") {
        for (let i = 0; i < d.length; i += 4) {
          d[i] = Math.round(255 * Math.pow(d[i] / 255, 0.4));
          d[i + 1] = Math.round(255 * Math.pow(d[i + 1] / 255, 0.4));
          d[i + 2] = Math.round(255 * Math.pow(d[i + 2] / 255, 0.4));
        }
      } else if (filterType === "histeq") {
        const counts = new Array(256).fill(0);
        const total = w * h;
        for (let i = 0; i < d.length; i += 4) {
          const g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
          d[i] = d[i + 1] = d[i + 2] = g;
          counts[g]++;
        }
        let cdf = 0;
        const lut = new Uint8Array(256);
        for (let r = 0; r < 256; r++) {
          cdf += counts[r] / total;
          lut[r] = Math.round(255 * cdf);
        }
        for (let i = 0; i < d.length; i += 4) {
          d[i] = d[i + 1] = d[i + 2] = lut[d[i]];
        }
      } else if (filterType === "sobel") {
        const gray = new Uint8Array(w * h);
        for (let i = 0; i < w * h; i++) {
          gray[i] = Math.round(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]);
        }
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const gx = (gray[(y + 1) * w + (x - 1)] + 2 * gray[(y + 1) * w + x] + gray[(y + 1) * w + (x + 1)]) -
                       (gray[(y - 1) * w + (x - 1)] + 2 * gray[(y - 1) * w + x] + gray[(y - 1) * w + (x + 1)]);
            const gy = (gray[(y - 1) * w + (x + 1)] + 2 * gray[y * w + (x + 1)] + gray[(y + 1) * w + (x + 1)]) -
                       (gray[(y - 1) * w + (x - 1)] + 2 * gray[y * w + (x - 1)] + gray[(y + 1) * w + (x - 1)]);
            const mag = Math.min(255, Math.round(Math.sqrt(gx * gx + gy * gy)));
            const idx = (y * w + x) * 4;
            d[idx] = d[idx + 1] = d[idx + 2] = mag;
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
    };
    img.src = imgSrc;
  },

  showTypingIndicator(statusText) {
    const box = document.getElementById("agent-typing-indicator");
    if (box) {
      box.style.display = "flex";
      box.querySelector(".typing-text").textContent = statusText || "البروفيسور الذكي يكتب الآن...";
    }
    this.scrollToBottom();
  },

  hideTypingIndicator() {
    const box = document.getElementById("agent-typing-indicator");
    if (box) box.style.display = "none";
  },

  // Small, dependency-free Markdown renderer for chat replies:
  // headings, lists (nested), tables, quotes, code, hr, bold/italic/code. Math ($, $$, \( \), \[ \]) is kept for KaTeX.
  formatMarkdown(text) {
    if (!text) return "";
    const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const store = [];
    const keep = html => `\u0001${store.push(html) - 1}\u0001`;
    let src = String(text).replace(/\r\n?/g, "\n");

    src = src.replace(/```[^\n`]*\n([\s\S]*?)```/g, (m, code) => "\n" + keep(`<pre class="md-code" dir="ltr"><code>${esc(code.replace(/\n$/, ""))}</code></pre>`) + "\n");
    src = src
      .replace(/\\\[([\s\S]+?)\\\]/g, (m, t) => keep(esc(`$$${t}$$`)))
      .replace(/\$\$([\s\S]+?)\$\$/g, m => keep(esc(m)))
      .replace(/\\\(([\s\S]+?)\\\)/g, (m, t) => keep(esc(`$${t}$`)))
      .replace(/\$([^\$\n]+?)\$/g, m => keep(esc(m)));

    const inline = t => esc(t)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/__([^_\n]+?)__/g, "<strong>$1</strong>")
      .replace(/(^|[^*\w])\*(?!\s)([^*\n]+?)\*(?!\*)/g, "$1<em>$2</em>")
      .replace(/~~([^~\n]+)~~/g, "<del>$1</del>")
      .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

    const listRe = /^(\s*)([-*+•]|\d{1,3}[.)])\s+(.*)$/;
    const isSep = l => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);
    const cells = l => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
    const onlyKeep = l => /^\s*\u0001\d+\u0001\s*$/.test(l);
    const isStart = (l, next) => /^#{1,6}\s/.test(l) || /^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(l) || /^\s*>/.test(l) ||
      listRe.test(l) || onlyKeep(l) || (l.includes("|") && next !== undefined && isSep(next));

    const lines = src.split("\n");
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      let m;
      if ((m = line.match(/^(#{1,6})\s+(.*)$/))) {
        const h = Math.min(6, m[1].length + 2);
        out.push(`<h${h} class="md-h" dir="auto">${inline(m[2].replace(/\s#+\s*$/, ""))}</h${h}>`);
        i++; continue;
      }
      if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { out.push("<hr>"); i++; continue; }
      if (onlyKeep(line)) { out.push(`<div class="md-block" dir="ltr">${line.trim()}</div>`); i++; continue; }
      if (line.includes("|") && i + 1 < lines.length && isSep(lines[i + 1])) {
        const head = cells(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && lines[i].trim()) { rows.push(cells(lines[i])); i++; }
        out.push(`<div class="md-table-wrap"><table class="md-table" dir="rtl"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${head.map((_, k) => `<td>${inline(r[k] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }
      if (/^\s*>/.test(line)) {
        const q = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
        out.push(`<blockquote dir="auto">${q.map(inline).join("<br>")}</blockquote>`);
        continue;
      }
      if (listRe.test(line)) {
        const items = [];
        while (i < lines.length) {
          const lm = lines[i].match(listRe);
          if (lm) {
            items.push({ indent: lm[1].replace(/\t/g, "    ").length, ordered: /\d/.test(lm[2]), start: parseInt(lm[2], 10) || 1, parts: [lm[3]] });
            i++;
          } else if (lines[i].trim() && /^\s{2,}\S/.test(lines[i]) && items.length) {
            items[items.length - 1].parts.push(lines[i].trim());
            i++;
          } else if (!lines[i].trim() && i + 1 < lines.length && listRe.test(lines[i + 1])) {
            i++;
          } else break;
        }
        let html = "";
        const stack = [];
        for (const it of items) {
          const tag = it.ordered ? "ol" : "ul";
          const open = () => `<${tag} dir="auto"${it.ordered && it.start > 1 ? ` start="${it.start}"` : ""}>`;
          if (!stack.length || it.indent > stack[stack.length - 1].indent + 1) {
            html += open(); stack.push({ indent: it.indent, tag });
          } else {
            while (stack.length > 1 && it.indent < stack[stack.length - 1].indent - 1) html += `</li></${stack.pop().tag}>`;
            html += "</li>";
            if (stack[stack.length - 1].tag !== tag) { html += `</${stack.pop().tag}>` + open(); stack.push({ indent: it.indent, tag }); }
          }
          html += `<li>${it.parts.map(inline).join("<br>")}`;
        }
        while (stack.length) html += `</li></${stack.pop().tag}>`;
        out.push(html);
        continue;
      }
      const para = [];
      while (i < lines.length && lines[i].trim() && !(para.length && isStart(lines[i], lines[i + 1]))) { para.push(lines[i]); i++; }
      out.push(`<p dir="auto">${para.map(inline).join("<br>")}</p>`);
    }
    let html = out.join("\n");
    for (let pass = 0; pass < 2; pass++) html = html.replace(/\u0001(\d+)\u0001/g, (_, k) => store[Number(k)] || "");
    return html;
  },

  launchQuizFromButton(btn) {
    if (!btn || !btn.dataset || !btn.dataset.quiz) return;
    try {
      const cfg = JSON.parse(decodeURIComponent(btn.dataset.quiz));
      if (window.DIPApp) {
        window.DIPApp.launchCustomQuizFromAgent(cfg);
      }
    } catch (e) {}
  },

  renderChatHistory() {
    const container = document.getElementById("agent-messages-list");
    if (!container) return;

    let lastBotId = null;
    for (let k = this.history.length - 1; k >= 0; k--) if (this.history[k].role === "assistant") { lastBotId = this.history[k].id; break; }

    container.innerHTML = this.history.map(msg => this.messageHTML(msg, { last: msg.id === lastBotId, more: msg.more })).join("");

    this.scrollToBottom();
    this.renderMemoryVaultCount();
    if (window.DIPApp) window.DIPApp.typesetMath(container);
  },

  // One message. more = another part of the same answer follows; writing = still being written
  messageHTML(msg, { last = true, more = false, writing = false } = {}) {
      const isUser = msg.role === "user";
      const isWelcome = msg.id === "welcome_msg";
      const actions = isUser
        ? `<div class="msg-actions msg-actions-user" role="toolbar" aria-label="أدوات الرسالة">
             <button type="button" class="msg-act" onclick="DIPAgentUI.copyMessage('${msg.id}', this)" title="نسخ"><i class="fa-regular fa-copy"></i><span>نسخ</span></button>
           </div>`
        : writing ? "" : more ? `<div class="msg-actions msg-actions-part" role="toolbar" aria-label="أدوات الجزء ده">
             <button type="button" class="msg-act" onclick="DIPAgentUI.copyMessage('${msg.id}', this)" title="نسخ الجزء ده"><i class="fa-regular fa-copy"></i><span>نسخ</span></button>
           </div>`
        : `<div class="msg-actions" role="toolbar" aria-label="أدوات الرد">
             <button type="button" class="msg-act" onclick="DIPAgentUI.copyMessage('${msg.id}', this)" title="نسخ الرد"><i class="fa-regular fa-copy"></i><span>نسخ</span></button>
             <button type="button" class="msg-act" onclick="DIPAgentUI.shareMessage('${msg.id}', this)" title="مشاركة الرد"><i class="fa-solid fa-share-nodes"></i><span>مشاركة</span></button>
             ${!isWelcome && last ? `<button type="button" class="msg-act" data-act="again" onclick="DIPAgentUI.regenerate('${msg.id}')" title="إعادة التوليد"><i class="fa-solid fa-rotate-right"></i><span>إعادة التوليد</span></button>` : ""}
             ${!isWelcome && !msg.stopped ? `<button type="button" class="msg-act" onclick="DIPAgentUI.followUp('${msg.id}', 'simpler')" title="اشرح بشكل أبسط"><i class="fa-solid fa-child-reaching"></i><span>بسّط أكتر</span></button>
             <button type="button" class="msg-act" onclick="DIPAgentUI.followUp('${msg.id}', 'deeper')" title="فصّل أكتر"><i class="fa-solid fa-magnifying-glass-plus"></i><span>فصّل أكتر</span></button>` : ""}
           </div>`;
      const timeStr = new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      return `
        <div class="chat-msg ${isUser ? 'chat-msg-user' : 'chat-msg-bot'}${msg.part ? " chat-msg-part" : ""}${writing ? " is-writing" : ""}" data-msg-id="${msg.id}">
          <div class="chat-avatar">
            ${isUser ? '<i class="fa-solid fa-user-astronaut"></i>' : '<i class="fa-solid fa-robot"></i>'}
          </div>
          <div class="chat-bubble">
            <div class="chat-meta">
              <strong>${isUser ? (window.DIPApp?.student?.id || "أنت") : "DIP Master Agent 🧠"}${!isUser && msg.model ? ` <span class="msg-model" dir="ltr" title="الموديل اللي رد">${String(msg.model).replace(/[<>&"]/g, "")}</span>` : ""}</strong>
              <span>${timeStr}</span>
            </div>
            ${msg.image ? `
              <div class="chat-uploaded-img-wrap">
                <img src="${msg.image}" alt="Uploaded by student" class="chat-uploaded-img">
                <div class="chat-img-tools">
                  <span>تطبيق فلتر حي على صورتك:</span>
                  <button class="btn-chip btn-xs" onclick="DIPAgent.applyFilterToChatImage('${msg.id}', 'negative')">Negative</button>
                  <button class="btn-chip btn-xs" onclick="DIPAgent.applyFilterToChatImage('${msg.id}', 'gamma04')">Gamma 0.4</button>
                  <button class="btn-chip btn-xs" onclick="DIPAgent.applyFilterToChatImage('${msg.id}', 'histeq')">Hist Eq</button>
                  <button class="btn-chip btn-xs" onclick="DIPAgent.applyFilterToChatImage('${msg.id}', 'sobel')">Sobel Edges</button>
                </div>
                <canvas id="chat-img-canvas-${msg.id}" style="display:none; margin-top:8px; border-radius:8px; border:1px solid rgba(99,102,241,0.4)"></canvas>
              </div>
            ` : ""}
            ${(msg.files || []).length ? `<div class="file-chips">${msg.files.map(f => window.DIPFiles.chip(f)).join("")}</div>` : ""}
            <div class="chat-text md-body">${this.formatMarkdown(msg.text)}</div>
            ${msg.fileNote ? `<div class="file-note"><i class="fa-solid fa-paperclip"></i> ${window.DIPFiles.esc(msg.fileNote)}</div>` : ""}
            ${msg.matchedPages && msg.matchedPages.length > 0 ? `
              <div class="chat-page-links">
                <span><i class="fa-solid fa-book-open"></i> صفحات الكتاب المرجعية:</span>
                ${msg.matchedPages.map(p => `
                  <button class="btn-chip btn-xs" onclick="DIPApp.openPageModal(${p})">📄 عرض صفحة ${p}</button>
                `).join("")}
              </div>
            ` : ""}
            ${msg.quizConfig ? `
              <div class="chat-quiz-launch">
                <button class="btn-primary" data-quiz="${encodeURIComponent(JSON.stringify(msg.quizConfig))}" onclick="DIPAgent.launchQuizFromButton(this)">
                  ${["4", "5", "6"].includes(String(msg.quizConfig.chapter))
                    ? `<i class="fa-solid fa-pen-nib"></i> افتح المقالي المتوقع لشابتر ${msg.quizConfig.chapter} (${msg.quizConfig.count} سؤال)`
                    : `<i class="fa-solid fa-bolt"></i> ابدأ هذا الاختبار المخصص الآن (${msg.quizConfig.count} سؤال)`}
                </button>
              </div>
            ` : ""}
            ${msg.inlineQuiz && window.DIPExamPlus ? window.DIPExamPlus.renderInlineQuiz(msg) : ""}
            ${msg.memorySaved && msg.memorySaved.length ? `<div class="msg-memory-note"><i class="fa-solid fa-brain"></i> اتحفظ في الذاكرة: ${msg.memorySaved.map(t => String(t).replace(/[<>&]/g, "")).join(" · ")}</div>` : ""}
            ${actions}
          </div>
        </div>
      `.trim();
  },

  renderMemoryVaultCount() {
    const badge = document.getElementById("agent-memory-count");
    if (badge) {
      badge.textContent = `${this.history.length} رسالة محفوظة في الذاكرة الدائمة`;
    }
  },

  // Scroll to the newest message. Without force, it stays put if the student scrolled up to read.
  scrollToBottom(force = false) {
    const container = document.getElementById("agent-messages-list");
    if (!container) return;
    const nearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 160;
    if (!force && !nearBottom && !this._firstScrollDone) force = true;
    if (!force && !nearBottom) {
      if (window.DIPAgentUI) window.DIPAgentUI.updateScrollBtn();
      return;
    }
    this._firstScrollDone = true;
    setTimeout(() => {
      container.scrollTo({ top: container.scrollHeight, behavior: force === true ? "smooth" : "auto" });
      if (window.DIPAgentUI) window.DIPAgentUI.updateScrollBtn();
    }, 50);
  }
};
