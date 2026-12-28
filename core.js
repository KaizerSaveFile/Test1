(() => {
  'use strict';

  const KEYS = {
    EXAMS: 'uniprep_exams_v2',
    MATERIALS: 'uniprep_materials_v2',
    MASTERED: 'uniprep_kn_mastered_v2',
    CODE_PROBS: 'uniprep_code_probs_v2',
    CODE_DRAFTS: 'uniprep_code_drafts_v2',
    HISTORY: 'uniprep_history_v2',
    MISTAKES: 'uniprep_mistakes_v2',
    SETTINGS: 'uniprep_settings_v2',
    GH_CFG: 'uniprep_gh_cfg_v2',
    GH_TOKEN: 'uniprep_gh_token_v2',
    GH_FILES: 'uniprep_gh_files_v2'
  };

  const DEFAULT_EXAMS = [
    {
      id: 'demo_mas707_mix',
      title: 'Đề mẫu: Trắc nghiệm + Trả lời ngắn + Tự luận chấm ý',
      subject: 'Xác Suất Thống Kê',
      timeLimit: 25,
      source: 'admin',
      description: 'Minh họa đủ 3 dạng: Trắc nghiệm, Trả lời ngắn và Tự luận bắt buộc trình bày bước giải.',
      createdAt: Date.now() - 86400000,
      questions: [
        {
          id: 'q_mix_1', type: 'mcq',
          question: 'Cho A, B là hai biến cố độc lập với $P(A) = 0,2$ và $P(B) = 0,3$. Khi đó $P(A.\\bar{B})$ bằng:',
          options: ['0,06', '0,24', '0,56', '0,14'], answer: 'D', formula: '', keypoints: '',
          explanation: '$P(A.\\bar{B}) = 0,2 \\times (1 - 0,3) = 0,14$.'
        },
        {
          id: 'q_mix_2', type: 'short_answer',
          question: 'Xạ thủ bắn 5 viên độc lập, xác suất trúng mỗi viên 0,7. Tính xác suất trúng đúng 4 lần (làm tròn 4 chữ số thập phân).',
          options: [], answer: '0.3602 | 0.36015', formula: '', keypoints: '',
          explanation: 'Dùng Casio bấm $5C4 \\times 0.7^4 \\times 0.3 = 0,36015 \\approx 0,3602$.'
        },
        {
          id: 'q_mix_3', type: 'essay',
          question: 'Cho hàm mật độ $f(x) = kx^2(1-x)$ trên $[0, 1]$ (bằng 0 ngoài $[0,1]$). Trình bày cách tìm $k$ và tính $P(X > 0,8)$.',
          options: [], answer: '0.1808', formula: 'k/12 = 1 | k = 12',
          keypoints: 'tích phân = 1 | k/12 = 1 | k*(1/3-1/4)=1 | k = 12 ;; 4x^3 - 3x^4 | 1 - 0.8192 | 0.8192 ;; 0.1808 | 18.08%',
          explanation: '1) $\\int_0^1 k(x^2-x^3)dx = k/12 = 1 \\Rightarrow k = 12$.\\n2) $P(X>0,8) = [4x^3-3x^4]_{0,8}^1 = 1 - 0,8192 = 0,1808$.'
        }
      ]
    }
  ];

  const DEFAULT_MATERIALS = [
    {
      id: 'mat_gt_1', category: 'textbook', title: 'Giáo trình tóm tắt: Xác suất & Biến ngẫu nhiên',
      subject: 'Xác Suất Thống Kê', topic: 'Chương 1-2', source: 'admin', createdAt: Date.now() - 95000000,
      content: '## Chương 1: Xác suất biến cố\n- Công thức cộng: $P(A+B) = P(A) + P(B) - P(AB)$\n- Xác suất điều kiện: $P(B|A) = \\frac{P(AB)}{P(A)}$\n- Bernoulli: $P_n(k) = C_n^k p^k (1-p)^{n-k}$\n!! **Ghi nhớ:** Dùng nút `nCr` trên Casio để tính nhanh $C_n^k$.'
    },
    {
      id: 'mat_bg_1', category: 'lecture', title: 'Bài giảng Tuần 3: Ước lượng & Kiểm định giả thuyết',
      subject: 'Xác Suất Thống Kê', topic: 'Buổi 3', source: 'admin', createdAt: Date.now() - 88000000,
      content: '## Nội dung chính bài giảng\n- Khoảng tin cậy trung bình ($n>30$): $\\bar{x} \\pm u_{\\alpha/2}\\frac{s}{\\sqrt{n}}$\n- Giá trị quan sát 1 trung bình: $g_{qs} = \\frac{(\\bar{x}-\\mu_0)\\sqrt{n}}{s}$\n!! **Lưu ý bài thi:** Phân biệt ước lượng tối đa/tối thiểu (1 phía $u_\\alpha$) và khoảng tin cậy (2 phía $u_{\\alpha/2}$).'
    },
    {
      id: 'mat_kn_1', category: 'knowledge', title: 'Bảng Đạo Hàm & Nguyên Hàm Cơ Bản',
      subject: 'Toán Học', topic: 'Giải tích', source: 'admin', createdAt: Date.now() - 80000000,
      content: '## Công thức cốt lõi\n- $(x^n)\' = n x^{n-1}$, $(\\sin x)\' = \\cos x$, $(e^x)\' = e^x$\n$$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\ne -1)$$'
    }
  ];

  const DEFAULT_CODE_PROBLEMS = [
    {
      id: 'cp_sum', title: 'Bài 1: Tính tổng hai số nguyên A + B', difficulty: 'Cơ bản',
      description: 'Nhập hai số nguyên $A, B$ từ bàn phím (stdin). In ra tổng $A + B$.',
      tests: [{ input: '3 5', expected: '8' }, { input: '-10 25', expected: '15' }]
    },
    {
      id: 'cp_prime', title: 'Bài 2: Kiểm tra số nguyên tố', difficulty: 'Cơ bản',
      description: 'Nhập số nguyên $N$. In ra YES nếu $N$ là số nguyên tố, ngược lại in ra NO.',
      tests: [{ input: '17', expected: 'YES' }, { input: '12', expected: 'NO' }, { input: '1', expected: 'NO' }]
    },
    {
      id: 'cp_fact', title: 'Bài 3: Tính giai thừa N!', difficulty: 'Trung bình',
      description: 'Nhập số nguyên $N$ ($0 \\le N \\le 20$). In ra giá trị $N!$.',
      tests: [{ input: '5', expected: '120' }, { input: '0', expected: '1' }]
    }
  ];

  const AI_PROMPTS = {
    mixed: 'Hãy đọc tài liệu tôi gửi, TỰ GIẢI chính xác và xuất 1 khối code text thuần chuẩn UniPrep Studio (không lời mở đầu/kết):\n\nCâu 1: [Câu trắc nghiệm, công thức đặt trong $...$]\nA. ...\nB. ...\nC. ...\nD. ...\nGiải thích: [1 dòng]\n\nCâu 2: [Câu trả lời ngắn chỉ cần đáp số]\nĐáp án: [Đáp án | biến thể sau dấu |]\nGiải thích: [1 dòng]\n\nCâu 3: [TỰ LUẬN] [Câu yêu cầu trình bày lời giải đầy đủ]\nÝ chính: [Bước 1 | biến thể ;; Bước 2 | biến thể ;; Đáp số cuối]\nĐáp án: [Đáp số chốt]\nGiải thích: [Lời giải chi tiết]\n\nTỔNG ĐÁP ÁN: 1B ...\n\nTÀI LIỆU:\n[Dán hoặc đính kèm file vào đây]',
    summary_key: 'Chuyển toàn bộ câu trắc nghiệm sang định dạng chuẩn (1 khối text, không lời mở đầu/kết):\n\nCâu 1: [Nội dung]\nA. ...\nB. ...\nC. ...\nD. ...\nGiải thích: ...\n\nTỔNG ĐÁP ÁN: 1A 2B ...\n\nTÀI LIỆU:\n[Dán nội dung vào đây]',
    review: 'Kiểm tra chéo toàn bộ đáp án, giải thích, TỔNG ĐÁP ÁN và Ý chính: (;; / |), sửa lỗi nếu có và xuất lại 1 khối text hoàn chỉnh.',
    textbook: 'Hãy đọc file GIÁO TRÌNH tôi gửi và tóm tắt có hệ thống bằng Markdown + LaTeX ($...$ và $$...$$) theo mẫu:\n## Tên Chương / Phần\n- **Khái niệm / Định nghĩa:** ...\n- **Công thức cốt lõi:** ...\n!! **Lưu ý quan trọng:** ...\n\nGIÁO TRÌNH:\n[Đính kèm hoặc dán vào đây]',
    lecture: 'Hãy đọc nội dung BÀI GIẢNG (slide/ghi chép) tôi gửi và tóm tắt cô đọng các ý giảng viên nhấn mạnh theo mẫu:\n## Trọng tâm bài giảng\n- **Ý chính 1:** ...\n- **Ví dụ / Công thức áp dụng:** ...\n!! **Điểm hay ra thi / bẫy cần tránh:** ...\n\nBÀI GIẢNG:\n[Đính kèm hoặc dán vào đây]'
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function jsStringLiteral(str) { return encodeURIComponent(String(str ?? '')).replace(/'/g, '%27'); }
  function formatRichText(str) {
    if (!str) return '';
    const parts = String(str).split(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g);
    return parts.map(p => ((p.startsWith('$$') && p.endsWith('$$')) || (p.startsWith('\\[') && p.endsWith('\\]'))) ? escapeHtml(p) : escapeHtml(p).replace(/\n/g, '<br>')).join('');
  }
  function formatKnowledgeContent(raw) {
    if (!raw) return '';
    const mathBlocks = [];
    const ph = String(raw).replace(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$[^$\n]+?\$)/g, m => { const id = `@@M_${mathBlocks.length}@@`; mathBlocks.push(m); return id; });
    const lines = ph.replace(/\r\n/g, '\n').split('\n'), out = [];
    let inList = false;
    const close = () => { if (inList) { out.push('</ul>'); inList = false; } };
    const fmt = (t) => escapeHtml(t).replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-stone-900">$1</strong>').replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-stone-100 font-mono text-xs">$1</code>');
    for (const l of lines) {
      const t = l.trim(); if (!t) { close(); continue; }
      if (t.startsWith('### ')) { close(); out.push(`<h5 class="font-bold text-stone-800 text-sm mt-2.5 mb-1">${fmt(t.slice(4))}</h5>`); }
      else if (t.startsWith('## ') || t.startsWith('# ')) { close(); out.push(`<h4 class="font-bold text-stone-900 text-sm sm:text-base mt-3.5 mb-1.5 border-l-4 border-emerald-700 pl-2.5">${fmt(t.replace(/^#+\s*/, ''))}</h4>`); }
      else if (t.startsWith('!! ')) { close(); out.push(`<div class="my-2.5 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-stone-700">${fmt(t.slice(3))}</div>`); }
      else if (t.startsWith('- ') || t.startsWith('• ') || t.startsWith('* ')) { if (!inList) { out.push('<ul class="list-disc pl-5 space-y-1.5 text-sm text-stone-700 my-1.5">'); inList = true; } out.push(`<li>${fmt(t.slice(2))}</li>`); }
      else { close(); out.push(`<p class="text-sm text-stone-700 leading-relaxed my-1.5">${fmt(t)}</p>`); }
    }
    close();
    let html = out.join('');
    mathBlocks.forEach((m, i) => { html = html.replace(`@@M_${i}@@`, escapeHtml(m)); });
    return html;
  }
  function renderMath(el) {
    if (!el || typeof window.renderMathInElement === 'undefined') return;
    try { window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }], throwOnError: false }); } catch {}
  }
  function uid(prefix = 'id') { return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`; }
  function formatDuration(sec) { const s = Math.max(0, Math.floor(sec)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
  function showToast(msg, type = 'info') {
    const c = document.getElementById('toast-container'); if (!c) return;
    const colors = { success: 'bg-emerald-800 text-white', error: 'bg-rose-700 text-white', warning: 'bg-amber-600 text-white', info: 'bg-stone-800 text-white' };
    const d = document.createElement('div');
    d.className = `${colors[type] || colors.info} px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all duration-300`;
    d.textContent = msg; c.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 300); }, 3200);
  }
  function copyTextSafe(text, successMsg = 'Đã copy!') {
    if (!text) return;
    const fallback = () => {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast(successMsg, 'success'); } catch { showToast('Không thể copy tự động.', 'warning'); }
      ta.remove();
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => showToast(successMsg, 'success')).catch(fallback);
    else fallback();
  }
  function openConfirm(title, msg, onConfirm, okText = 'Đồng ý', isDanger = false) {
    const m = document.getElementById('confirm-modal'); if (!m) return;
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = msg;
    const okBtn = document.getElementById('confirm-ok-btn');
    okBtn.textContent = okText;
    okBtn.className = isDanger ? 'px-4 py-2 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700' : 'px-4 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900';
    const close = () => m.classList.add('hidden');
    okBtn.onclick = () => { close(); onConfirm(); };
    document.getElementById('confirm-cancel-btn').onclick = close;
    m.classList.remove('hidden');
  }

  // Local Extractive Auto-Summarizer for Textbooks & Lectures
  const AutoSummarizer = {
    summarize(rawText, category = 'textbook') {
      const lines = String(rawText || '').replace(/\r\n/g, '\n').split('\n').map(l => l.trim()).filter(Boolean);
      if (!lines.length) return '';
      const out = [];
      const keyRe = /(định nghĩa|khái niệm|định lý|công thức|tính chất|quy tắc|nguyên lý|bước|thuật toán|lưu ý|chú ý|kết luận|tóm lại|ưu điểm|nhược điểm|là gì|bằng|suy ra|=|\$)/i;
      const warnRe = /(lưu ý|chú ý|quan trọng|tránh nhầm|điều kiện|ngoại lệ)/i;
      const headRe = /^(chương|bài|phần|mục|[IVX]+\.|\d+\.|#+)\s+/i;

      let bulletCount = 0;
      for (const l of lines) {
        if (headRe.test(l) && l.length < 95) {
          out.push(`## ${l.replace(/^#+\s*/, '')}`);
          continue;
        }
        if (warnRe.test(l) && l.length < 280) {
          out.push(`!! **Ghi chú:** ${l}`);
          continue;
        }
        const sentences = l.split(/(?<=[.!?])\s+/);
        for (const s of sentences) {
          const st = s.trim();
          if (st.length < 15) continue;
          if (keyRe.test(st) || st.startsWith('-') || st.startsWith('•') || bulletCount < 4) {
            out.push(`- ${st.replace(/^[-•*]\s*/, '')}`);
            bulletCount++;
          }
        }
        if (out.length >= 28) break;
      }
      if (!out.length) {
        lines.slice(0, 12).forEach(l => out.push(`- ${l}`));
      }
      const header = category === 'lecture' ? '## Tóm tắt trọng tâm bài giảng' : '## Tóm tắt nội dung chính giáo trình';
      if (!out[0]?.startsWith('## ')) out.unshift(header);
      return out.join('\n');
    }
  };

  // Safe Math & Casio Engine
  const SafeMath = (() => {
    const FUNCS = { sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, log: Math.log10, abs: Math.abs, exp: Math.exp };
    const CONSTS = { pi: Math.PI, e: Math.E };
    function fact(n) { if (n < 0 || Math.abs(n - Math.round(n)) > 1e-9 || n > 170) throw new Error('fact'); let r = 1; for (let i = 2; i <= Math.round(n); i++) r *= i; return r; }
    function nCr(n, k) { n = Math.round(n); k = Math.round(k); if (n < 0 || k < 0 || k > n || n > 170) throw new Error('c'); k = Math.min(k, n - k); let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); }
    function nPr(n, k) { n = Math.round(n); k = Math.round(k); if (n < 0 || k < 0 || k > n || n > 170) throw new Error('p'); let r = 1; for (let i = 0; i < k; i++) r *= (n - i); return r; }
    function convertLatex(s) {
      let out = s;
      for (let i = 0; i < 3; i++) { out = out.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))'); out = out.replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)'); }
      return out.replace(/\\cdot|\\times/g, '*').replace(/\\div/g, '/').replace(/\\pi/g, 'pi').replace(/\\left|\\right/g, '').replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\{/g, '(').replace(/\}/g, ')');
    }
    function preprocess(raw) {
      if (!raw) return '';
      let s = String(raw).trim().replace(/\$/g, '');
      s = convertLatex(s).replace(/ncr/gi, 'C').replace(/npr/gi, 'P').replace(/[×·]/g, '*').replace(/[÷:]/g, '/').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, '');
      s = s.replace(/(\d)([a-z(])/gi, (m, d, ch) => (ch === 'C' || ch === 'P') ? `${d}${ch}` : `${d}*${ch}`);
      s = s.replace(/\)(\d|[a-z(])/gi, (m, ch) => (ch === 'C' || ch === 'P') ? `)${ch}` : `)*${ch}`);
      return s;
    }
    function tokenize(expr, comb = false) {
      const tokens = []; let i = 0;
      while (i < expr.length) {
        const ch = expr[i];
        if (/[0-9.]/.test(ch)) { const m = expr.slice(i).match(/^\d+(\.\d+)?/); if (!m) return null; tokens.push({ type: 'num', val: parseFloat(m[0]) }); i += m[0].length; }
        else if (comb && (ch === 'C' || ch === 'P') && !/[a-z_]/i.test(expr[i + 1] || '')) { tokens.push({ type: 'op', val: ch }); i++; }
        else if (/[a-z_]/i.test(ch)) { const m = expr.slice(i).match(/^[a-z_][a-z0-9_]*/i); if (!m) return null; tokens.push({ type: 'id', val: m[0].toLowerCase() }); i += m[0].length; }
        else if ('+-*/^!'.includes(ch)) { tokens.push({ type: 'op', val: ch }); i++; }
        else if (ch === '(') { tokens.push({ type: 'lparen' }); i++; } else if (ch === ')') { tokens.push({ type: 'rparen' }); i++; } else if (ch === ',') { tokens.push({ type: 'comma' }); i++; }
        else return null;
      }
      return tokens;
    }
    function extractVars(tokens) {
      const vars = new Set(), trig = new Set(['sin', 'cos', 'tan', 'ncr', 'npr']);
      for (let i = 0; i < tokens.length; i++) { const t = tokens[i]; if (t.type === 'id' && !((FUNCS[t.val] || trig.has(t.val)) && tokens[i + 1]?.type === 'lparen') && !CONSTS.hasOwnProperty(t.val)) vars.add(t.val); }
      return vars;
    }
    function evalTokens(tokens, env = {}, deg = false) {
      let pos = 0; const toRad = v => deg ? (v * Math.PI) / 180 : v;
      const parseExpr = () => { let l = parseTerm(); while (tokens[pos]?.type === 'op' && (tokens[pos].val === '+' || tokens[pos].val === '-')) { const op = tokens[pos++].val, r = parseTerm(); l = op === '+' ? l + r : l - r; } return l; };
      const parseTerm = () => { let l = parseUnary(); while (tokens[pos]?.type === 'op' && (tokens[pos].val === '*' || tokens[pos].val === '/')) { const op = tokens[pos++].val, r = parseUnary(); if (op === '/') { if (Math.abs(r) < 1e-12) throw new Error('div0'); l /= r; } else l *= r; } return l; };
      const parseUnary = () => (tokens[pos]?.type === 'op' && (tokens[pos].val === '+' || tokens[pos].val === '-')) ? (tokens[pos++].val === '-' ? -parseUnary() : parseUnary()) : parseComb();
      const parseComb = () => { let l = parsePower(); while (tokens[pos]?.type === 'op' && (tokens[pos].val === 'C' || tokens[pos].val === 'P')) { const op = tokens[pos++].val, r = parsePower(); l = op === 'C' ? nCr(l, r) : nPr(l, r); } return l; };
      const parsePower = () => { const b = parsePost(); if (tokens[pos]?.type === 'op' && tokens[pos].val === '^') { pos++; return Math.pow(b, parseUnary()); } return b; };
      const parsePost = () => { let v = parseAtom(); while (tokens[pos]?.type === 'op' && tokens[pos].val === '!') { pos++; v = fact(v); } return v; };
      const parseAtom = () => {
        if (pos >= tokens.length) throw new Error('eof'); const t = tokens[pos];
        if (t.type === 'num') { pos++; return t.val; }
        if (t.type === 'lparen') { pos++; const v = parseExpr(); if (tokens[pos]?.type !== 'rparen') throw new Error('rp'); pos++; return v; }
        if (t.type === 'id') {
          if (CONSTS.hasOwnProperty(t.val)) { pos++; return CONSTS[t.val]; }
          if (tokens[pos + 1]?.type === 'lparen') {
            const fn = t.val; pos += 2; const a = parseExpr();
            if ((fn === 'ncr' || fn === 'npr') && tokens[pos]?.type === 'comma') { pos++; const b = parseExpr(); if (tokens[pos]?.type !== 'rparen') throw new Error('rp'); pos++; return fn === 'ncr' ? nCr(a, b) : nPr(a, b); }
            if (tokens[pos]?.type !== 'rparen') throw new Error('rp'); pos++;
            if (fn === 'sin') return Math.sin(toRad(a)); if (fn === 'cos') return Math.cos(toRad(a)); if (fn === 'tan') return Math.tan(toRad(a));
            if (FUNCS[fn]) return FUNCS[fn](a);
          }
          if (env.hasOwnProperty(t.val)) { pos++; return env[t.val]; }
          throw new Error('unk');
        }
        throw new Error('unexp');
      };
      const val = parseExpr(); if (pos !== tokens.length || !Number.isFinite(val)) throw new Error('inv'); return val;
    }
    function areEquivalent(a, b) {
      const pA = preprocess(a).toLowerCase(), pB = preprocess(b).toLowerCase();
      if (!pA || !pB) return false; if (pA === pB) return true;
      const tA = tokenize(pA), tB = tokenize(pB); if (!tA?.length || !tB?.length) return false;
      const vA = extractVars(tA), vB = extractVars(tB); if (vA.size !== vB.size) return false;
      for (const v of vA) if (!vB.has(v)) return false;
      const vl = Array.from(vA), seeds = [1.731, 2.419, 3.197];
      try { for (let s = 0; s < seeds.length; s++) { const env = {}; vl.forEach((v, i) => { env[v] = seeds[s] + i * 0.713; }); const x = evalTokens(tA, env), y = evalTokens(tB, env); if (Math.abs(x - y) > 1e-6 * Math.max(1, Math.abs(x), Math.abs(y))) return false; } return true; } catch { return false; }
    }
    function evalNumeric(raw) {
      if (raw === null || raw === undefined) return null;
      const tr = String(raw).trim(); if (/^[+-]?\d+(\.\d+)?e[+-]?\d+$/i.test(tr)) return Number(tr);
      const p = preprocess(tr).toLowerCase(); if (!p) return null;
      const ts = tokenize(p); if (!ts?.length || extractVars(ts).size > 0) return null;
      try { return evalTokens(ts, {}); } catch { return null; }
    }
    function evalCasio(raw, { deg = true, ans = 0 } = {}) {
      const p = preprocess(raw); if (!p) throw new Error('empty');
      const ts = tokenize(p, true); if (!ts?.length) throw new Error('syntax');
      return evalTokens(ts, { ans }, deg);
    }
    function toFraction(x) {
      if (!Number.isFinite(x)) return null; if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
      const sign = x < 0 ? '-' : '', ax = Math.abs(x); let h1 = 1, h2 = 0, k1 = 0, k2 = 1, b = ax;
      for (let i = 0; i < 16; i++) { const a = Math.floor(b), ah = h1, ak = k1; h1 = a * h1 + h2; h2 = ah; k1 = a * k1 + k2; k2 = ak; if (k1 > 10000) break; if (Math.abs(ax - h1 / k1) < 1e-8) return `${sign}${h1}/${k1}`; if (Math.abs(b - a) < 1e-12) break; b = 1 / (b - a); }
      return null;
    }
    return { preprocess, areEquivalent, evalNumeric, evalCasio, toFraction };
  })();

  const EssayGrader = {
    normText(s) { return String(s || '').trim().toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/(\d),(\d)/g, '$1.$2').replace(/[×·]/g, '*').replace(/=>|->|→/g, '=').replace(/\s+/g, ''); },
    stripShortLhs(s, maxLen = 6) { const str = String(s || ''); if (!str.includes('=')) return str; const [l, ...r] = str.split('='); return l.trim().length <= maxLen ? r.join('=').trim() : str; },
    matchAnswer(uIn, spec) {
      const u = String(uIn || '').trim(); if (!u) return false;
      const uB = this.stripShortLhs(u, 4), vs = String(spec || '').split('|').map(x => x.trim()).filter(Boolean);
      for (const tg of vs) {
        const tB = this.stripShortLhs(tg, 4);
        if (this.normText(u) === this.normText(tg) || this.normText(uB) === this.normText(tB)) return true;
        const nU = SafeMath.evalNumeric(uB), nT = SafeMath.evalNumeric(tB);
        if (nU !== null && nT !== null && Math.abs(nU - nT) <= 1e-4 * Math.max(1, Math.abs(nT))) return true;
        const uRe = /^([+-]?\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?)\s*([a-zA-Z°/%²³^0-9]+)$/, mU = uB.match(uRe), mT = tB.match(uRe);
        if (mU && mT) { const vU = SafeMath.evalNumeric(mU[1]), vT = SafeMath.evalNumeric(mT[1]); if (vU !== null && vT !== null && this.normText(mU[2]) === this.normText(mT[2]) && Math.abs(vU - vT) <= 1e-4 * Math.max(1, Math.abs(vT))) return true; }
      }
      return false;
    },
    grade(q, userText) {
      if (q.type === 'short_answer' || q.type === 'essay_answer') {
        const ok = this.matchAnswer(userText, q.answer || ''); return { isCorrect: ok, scoreRatio: ok ? 1 : 0, breakdown: [], missingPresentation: false };
      }
      const raw = String(userText || '').trim();
      if (!raw) return { isCorrect: false, scoreRatio: 0, breakdown: [], missingPresentation: true };
      let spec = (q.keypoints || '').trim();
      if (!spec) { const p = []; if (q.formula?.trim()) p.push(q.formula.trim()); if (q.answer?.trim()) p.push(q.answer.trim()); spec = p.join(' ;; '); }
      const pts = spec.split(';;').map(x => x.trim()).filter(Boolean);
      if (!pts.length) { const ok = this.matchAnswer(raw, q.answer || ''); return { isCorrect: ok, scoreRatio: ok ? 1 : 0, breakdown: [], missingPresentation: false }; }
      const nBody = this.normText(raw), norm = raw.replace(/(\d),(\d)/g, '$1.$2').replace(/=>|->|→/g, '=');
      const chunks = norm.split(/[\n;=,]/).map(c => c.trim()).filter(Boolean), nums = norm.match(/[+-]?\d+(?:\.\d+)?(?:\/\d+)?/g) || [];
      const isBare = raw.length < 12 && /^[+-]?\d+(?:[.,]\d+)?(?:\/\d+)?\s*[a-zA-Z%²³^0-9]*$/.test(raw);
      const missingPresentation = isBare && (pts.length >= 2 || raw.length < 10);
      const breakdown = pts.map((pt, idx) => {
        const alts = pt.split('|').map(a => a.trim()).filter(Boolean); let matched = false;
        for (const alt of alts) {
          const nA = this.normText(alt); if (!nA) continue;
          if (nBody.includes(nA)) { matched = true; break; }
          const nN = SafeMath.evalNumeric(alt);
          if (nN !== null && nums.some(c => { const cv = SafeMath.evalNumeric(c); return cv !== null && Math.abs(cv - nN) <= 1e-4 * Math.max(1, Math.abs(nN)); })) { matched = true; break; }
          const altR = this.stripShortLhs(alt, 8);
          if (chunks.some(ch => SafeMath.areEquivalent(this.stripShortLhs(ch, 8), altR) || SafeMath.areEquivalent(ch, alt))) { matched = true; break; }
        }
        return { label: `Ý ${idx + 1}: ${alts[0]}`, matched };
      });
      const mc = breakdown.filter(b => b.matched).length;
      let ratio = breakdown.length ? mc / breakdown.length : 0;
      if (missingPresentation) ratio = Math.min(ratio, 0.25);
      return { isCorrect: !missingPresentation && mc === breakdown.length, scoreRatio: Math.round(ratio * 100) / 100, breakdown, missingPresentation };
    }
  };

  // Universal ExamParser
  const ExamParser = {
    parseSummaryKeyText(rawKey) {
      const text = String(rawKey || '').trim(), map = {}; if (!text) return map;
      const pure = text.replace(/[\s,;|\-]/g, '');
      if (/^[A-E]+$/i.test(pure) && !/\d/.test(text)) { pure.toUpperCase().split('').forEach((c, i) => { map[i + 1] = c; }); return map; }
      const lines = text.replace(/\r\n/g, '\n').split('\n').map(l => l.trim()).filter(Boolean);
      let pNums = null;
      for (const l of lines) {
        if (/^(\d+\s+)+\d+$/.test(l)) { pNums = l.split(/\s+/).map(Number); continue; }
        if (pNums && /^([A-E]\s+)*[A-E]$/i.test(l)) { const ls = l.toUpperCase().split(/\s+/); if (ls.length === pNums.length) { pNums.forEach((n, i) => { map[n] = ls[i]; }); pNums = null; continue; } }
        pNums = null;
        const ms = [...l.matchAll(/(?:[Cc][âÂ][Uu]\s*)?(\d+)\s*[:.\-\)]*\s*([A-E])(?=\s|$|[,;|.\-])/g)];
        if (ms.length >= 2) { ms.forEach(m => { map[parseInt(m[1], 10)] = m[2].toUpperCase(); }); continue; }
        const sM = l.match(/^(?:câu\s*)?(\d+)\s*[:.\-\)]\s*(.+)$/i);
        if (sM) { const v = sM[2].trim(); map[parseInt(sM[1], 10)] = /^[A-E]$/i.test(v) ? v.toUpperCase() : v; continue; }
        if (ms.length === 1) map[parseInt(ms[0][1], 10)] = ms[0][2].toUpperCase();
      }
      return map;
    },
    buildSummaryKeyString(qs) { return (qs || []).map((q, i) => (q.type === 'mcq' && q.answer) ? `${i + 1}${q.answer.toUpperCase()}` : '').filter(Boolean).join(' '); },
    parse(rawInput, extKey = '') {
      const raw = String(rawInput || '').trim(); if (!raw) return { meta: {}, questions: [], errors: ['Nội dung trống.'], warnings: [] };
      if (raw.startsWith('{') || raw.startsWith('[')) {
        try {
          const p = JSON.parse(raw);
          if (!Array.isArray(p) && Array.isArray(p.exams)) return { isBundle: true, exams: p.exams, materials: p.materials || p.knowledge || [], codeProblems: p.codeProblems || [], meta: { title: `Gói (${p.exams.length} đề)` }, questions: p.exams[0]?.questions || [], errors: [], warnings: [] };
          const meta = Array.isArray(p) ? { title: 'Đề JSON', subject: 'Chung', timeLimit: 45 } : { title: p.title || 'Đề JSON', subject: p.subject || 'Chung', timeLimit: Number(p.timeLimit) || 45, description: p.description || '' };
          const qs = (Array.isArray(p) ? p : (p.questions || [])).map(x => this.normalizeQuestion(x)).filter(q => q.question);
          return { meta, questions: qs, errors: qs.length ? [] : ['JSON không hợp lệ.'], warnings: [] };
        } catch (err) { return { meta: {}, questions: [], errors: ['Lỗi JSON: ' + err.message], warnings: [] }; }
      }
      const rawLines = [];
      raw.replace(/\r\n/g, '\n').split('\n').forEach(l => {
        const pts = l.split(/(?:\s{2,}|\t)(?=\*?[A-E]\s*[.:)])/);
        if (pts.length >= 2 && /^\s*\*?[A-E]\s*[.:)]/.test(pts[0])) pts.forEach(p => rawLines.push(p.trim())); else rawLines.push(l);
      });
      const meta = { title: '', subject: '', timeLimit: 45, description: '' }, questions = [], warnings = [], errors = [], sumLines = [];
      let cur = null, fld = null, blank = false, inSum = false, cnt = 0;
      const fin = () => {
        if (!cur) return; if (!cur.question.trim()) { cur = null; fld = null; blank = false; return; }
        const hasO = cur.options.filter(Boolean).length >= 2;
        if (!cur.type) cur.type = hasO ? 'mcq' : ((cur.keypoints.trim() || cur.formula.trim()) ? 'essay' : 'short_answer');
        if (cur.type === 'mcq') cur.answer = cur.answer.trim().toUpperCase().replace(/[^A-E]/g, '').slice(0, 1);
        questions.push({ id: uid('q'), qNum: cur.qNum || (++cnt), type: cur.type, question: cur.question.trim(), options: cur.options.map(o => o.trim()), answer: cur.answer.trim(), formula: cur.formula.trim(), keypoints: cur.keypoints.trim(), explanation: cur.explanation.trim() });
        cur = null; fld = null; blank = false;
      };
      const ens = (t = '', qn = null) => { if (!cur) cur = { type: t, qNum: qn, question: '', options: [], answer: '', formula: '', keypoints: '', explanation: '' }; else { if (t && !cur.type) cur.type = t; if (qn && !cur.qNum) cur.qNum = qn; } };

      for (let i = 0; i < rawLines.length; i++) {
        const line = rawLines[i], tr = line.trim();
        if (!tr) { if (cur && (cur.options.length >= 2 || cur.answer || cur.formula || cur.keypoints)) blank = true; continue; }
        if (!cur && !inSum && tr.startsWith('@')) { const m = tr.match(/^@([A-Z]+)\s*:\s*(.*)$/i); if (m) { const k = m[1].toUpperCase(), v = m[2].trim(); if (k === 'TITLE') meta.title = v; else if (k === 'SUBJECT') meta.subject = v; else if (k === 'TIME') meta.timeLimit = parseInt(v, 10) || 45; else if (k === 'KEY') { sumLines.push(v); inSum = true; } continue; } }
        const sHdr = tr.match(/^(?:TỔNG\s*ĐÁP\s*ÁN|BẢNG\s*ĐÁP\s*ÁN|KEY)\s*[:\-]?\s*(.*)$/i);
        if (sHdr) { fin(); inSum = true; if (sHdr[1].trim()) sumLines.push(sHdr[1].trim()); continue; }
        const aMul = tr.match(/^(?:ĐÁP\s*ÁN|ANSWER|ANS)\s*[:\-]?\s*(.*)$/i);
        if (aMul) { const r = aMul[1].trim(), hm = !r.includes('|') && ((r.match(/(?:[Cc][âÂ][Uu]\s*)?\d+\s*[:.\-\)]*\s*[A-E](?=\s|$|[,;|.\-])/g) || []).length >= 2 || /^[A-E](?:\s+[A-E]){1,}$/i.test(r)), nh = /^(?:[Cc][âÂ][Uu]\s*)?\d+\s*[:.\-\)]*\s*[A-E](?=\s|$|[,;|.\-])/.test((rawLines[i + 1] || '').trim()); if (!cur || hm || (!r && nh)) { fin(); inSum = true; if (r) sumLines.push(r); continue; } }
        if (/^---+$/.test(tr)) { fin(); inSum = false; continue; }
        const qM = line.match(/^\s*\*?\s*(?:Q|CÂU(?:\s*(\d+))?)\s*[:.]\s*(.*)$/i);
        if (qM) { const num = qM[1] ? parseInt(qM[1], 10) : null; if (inSum && num && /^[A-E]$/i.test(qM[2].trim())) { sumLines.push(tr); continue; } inSum = false; if (cur?.question) fin(); ens('', num); let qt = qM[2]; if (/^\[(?:TỰ\s*LUẬN(?:\s*TRÌNH\s*BÀY)?|ESSAY)\]/i.test(qt.trim())) { cur.type = 'essay'; qt = qt.replace(/^\[(?:TỰ\s*LUẬN(?:\s*TRÌNH\s*BÀY)?|ESSAY)\]\s*/i, ''); } cur.question = qt; fld = 'question'; blank = false; continue; }
        if (inSum) { if (/^(?:[Cc][âÂ][Uu]\s*)?\d+\s*[:.\-\)]*\s*[A-E](?=\s|$|[,;|.\-])/.test(tr) || /^(\d+\s+)+\d+$/.test(tr) || /^([A-E]\s+)*[A-E]$/i.test(tr) || /^[A-E]+$/i.test(tr.replace(/[\s,;|\-]/g, ''))) { sumLines.push(tr); continue; } else inSum = false; }
        const oM = line.match(/^\s*(\*)?\s*([A-E])\s*(\*)?\s*[:.)]\s*(\*)?\s*(.*)$/), ts = Boolean(oM && line.match(/[A-E]\s*[:.)]\*(?!\*)/));
        if (oM && (!cur || cur.type === 'mcq' || !cur.type)) { ens('mcq'); const l = oM[2], oi = l.charCodeAt(0) - 65; while (cur.options.length <= oi) cur.options.push(''); cur.options[oi] = ((!ts && oM[4] ? '*' : '') + oM[5]).replace(/\s*\(đáp án đúng\)\s*$/i, '').trim(); if (oM[1] || oM[3] || ts) cur.answer = l; fld = `opt_${oi}`; blank = false; continue; }
        const kpM = line.match(/^\s*(?:Ý\s*CHÍNH|RUBRIC|KEYPOINTS?)\s*:\s*(.*)$/i); if (kpM) { ens('essay'); cur.keypoints = kpM[1]; fld = 'keypoints'; blank = false; continue; }
        const fM = line.match(/^\s*(?:FORMULA|CÔNG\s*THỨC|CT)\s*:\s*(.*)$/i); if (fM) { ens('essay'); cur.formula = fM[1]; fld = 'formula'; blank = false; continue; }
        const aM = line.match(/^\s*(?:ANS|ANSWER|ĐÁP\s*ÁN)\s*:\s*(.*)$/i); if (aM) { ens(''); cur.answer = aM[1]; fld = 'answer'; blank = false; continue; }
        const eM = line.match(/^\s*(?:EXP|GIẢI\s*THÍCH|HD)\s*:\s*(.*)$/i); if (eM) { ens(''); cur.explanation = eM[1]; fld = 'explanation'; blank = false; continue; }
        if (!cur || (blank && (cur.options.length >= 2 || cur.answer || cur.formula || cur.keypoints))) { if (cur) fin(); ens(''); cur.question = tr.replace(/^\*\s*/, ''); fld = 'question'; blank = false; continue; }
        if (cur && fld) { if (fld === 'question') cur.question += '\n' + line; else if (fld === 'explanation') cur.explanation += '\n' + line; else if (fld.startsWith('opt_')) cur.options[parseInt(fld.split('_')[1], 10)] += '\n' + line; else if (fld === 'keypoints') cur.keypoints += ' ' + tr; else if (fld === 'formula') cur.formula += ' ' + tr; else if (fld === 'answer') cur.answer += ' ' + tr; }
      }
      fin();
      const sumMap = { ...this.parseSummaryKeyText(sumLines.join('\n')), ...this.parseSummaryKeyText(extKey) };
      questions.forEach((q, idx) => { const v = sumMap[q.qNum] ?? sumMap[idx + 1]; if (v !== undefined && v !== '') { if (q.type === 'mcq' && /^[A-E]$/i.test(String(v))) q.answer = String(v).toUpperCase(); else if (q.type !== 'mcq') q.answer = String(v); } delete q.qNum; if (q.type === 'mcq' && !q.answer) warnings.push(`Câu ${idx + 1} chưa có đáp án.`); });
      if (!questions.length) errors.push('Không nhận diện được câu hỏi nào.');
      return { meta, questions, summaryMap: sumMap, warnings, errors };
    },
    normalizeQuestion(item) {
      let type = item.type; if (type === 'essay_answer') type = 'short_answer';
      if (!['mcq', 'short_answer', 'essay'].includes(type)) type = (item.options?.length >= 2) ? 'mcq' : ((item.keypoints || item.formula) ? 'essay' : 'short_answer');
      return { id: item.id || uid('q'), type, question: String(item.question || '').trim(), options: Array.isArray(item.options) ? item.options.map(String) : [], answer: String(item.answer || '').trim(), formula: String(item.formula || '').trim(), keypoints: String(item.keypoints || '').trim(), explanation: String(item.explanation || '').trim() };
    },
    serializeToText(exam) {
      const lines = [], keys = [];
      (exam.questions || []).forEach((q, idx) => {
        if (idx > 0) lines.push(''); const n = idx + 1;
        if (q.type === 'mcq') { lines.push(`Câu ${n}: ${q.question}`); (q.options || []).forEach((o, i) => lines.push(`${String.fromCharCode(65 + i)}. ${o}`)); if (q.answer) keys.push(`${n}${q.answer}`); }
        else if (q.type === 'short_answer') { lines.push(`Câu ${n}: ${q.question}`); lines.push(`Đáp án: ${q.answer}`); }
        else { lines.push(`Câu ${n}: [TỰ LUẬN] ${q.question}`); if (q.keypoints) lines.push(`Ý chính: ${q.keypoints}`); if (q.formula) lines.push(`Công thức: ${q.formula}`); if (q.answer) lines.push(`Đáp án: ${q.answer}`); }
        if (q.explanation) lines.push(`Giải thích: ${q.explanation}`);
      });
      if (keys.length) { lines.push(''); lines.push(`TỔNG ĐÁP ÁN: ${keys.join(' ')}`); }
      return lines.join('\n');
    }
  };

  // Multi-Language Code Runner (Wandbox API for C/C++/Java/Python + Pyodide Local Fallback)
  const CodeRunner = {
    compilers: null,
    pyodide: null,
    async resolveCompilers() {
      if (this.compilers) return this.compilers;
      const defaults = { c: 'gcc-head-c', cpp: 'gcc-head', java: 'openjdk-head', python: 'cpython-head' };
      try {
        const res = await fetch('https://wandbox.org/api/list.json');
        if (res.ok) {
          const list = await res.json();
          const pick = (fn) => list.find(fn)?.name;
          defaults.c = pick(x => x.name === 'gcc-head-c') || pick(x => x.language === 'C' && x.name.startsWith('gcc')) || defaults.c;
          defaults.cpp = pick(x => x.name === 'gcc-head') || pick(x => x.language === 'C++' && x.name.startsWith('gcc')) || defaults.cpp;
          defaults.java = pick(x => x.name === 'openjdk-head') || pick(x => x.language === 'Java') || defaults.java;
          defaults.python = pick(x => x.name === 'cpython-head') || pick(x => x.language === 'Python' && x.name.startsWith('cpython')) || defaults.python;
        }
      } catch {}
      this.compilers = defaults;
      return defaults;
    },
    async runPyodide(code, stdin) {
      if (!this.pyodide) {
        if (typeof window.loadPyodide === 'undefined') {
          await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/pyodide.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
        }
        this.pyodide = await window.loadPyodide();
      }
      const py = this.pyodide;
      py.globals.set('__stdin_data__', stdin || '');
      py.globals.set('__user_code__', code);
      const out = await py.runPythonAsync('import sys, io, traceback\n_out, _err = io.StringIO(), io.StringIO()\nsys.stdin = io.StringIO(__stdin_data__)\nsys.stdout, sys.stderr = _out, _err\ntry:\n exec(__user_code__, {"__name__": "__main__"})\nexcept Exception:\n traceback.print_exc()\n_out.getvalue() + ("\\n[Error]\\n" + _err.getvalue() if _err.getvalue() else "")');
      return { ok: true, output: String(out || ''), compilerError: '', engine: 'Pyodide (Browser)' };
    },
    async execute(lang, code, stdin = '', useLocalPy = false) {
      if (lang === 'python' && useLocalPy) return await this.runPyodide(code, stdin);
      let finalCode = code;
      if (lang === 'java') finalCode = finalCode.replace(/\bpublic\s+class\s+([A-Za-z0-9_]+)/, 'class $1');
      try {
        const map = await this.resolveCompilers();
        const res = await fetch('https://wandbox.org/api/compile.json', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ compiler: map[lang], code: finalCode, stdin: stdin || '' })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return {
          ok: String(data.status || '0') === '0' && !data.compiler_error,
          output: (data.program_output || '') + (data.program_error ? `\n${data.program_error}` : ''),
          compilerError: data.compiler_error || '',
          engine: `Wandbox (${map[lang]})`
        };
      } catch (err) {
        if (lang === 'python') return await this.runPyodide(code, stdin);
        return { ok: false, output: '', compilerError: `Không kết nối được máy chủ biên dịch (${err.message}).`, engine: 'Offline' };
      }
    }
  };

  const Store = {
    getExams() { try { const r = localStorage.getItem(KEYS.EXAMS); if (!r) { localStorage.setItem(KEYS.EXAMS, JSON.stringify(DEFAULT_EXAMS)); return JSON.parse(JSON.stringify(DEFAULT_EXAMS)); } return JSON.parse(r); } catch { return JSON.parse(JSON.stringify(DEFAULT_EXAMS)); } },
    saveExams(l) { localStorage.setItem(KEYS.EXAMS, JSON.stringify(l)); },
    getMaterials() {
      try {
        let r = localStorage.getItem(KEYS.MATERIALS);
        if (!r && localStorage.getItem('uniprep_knowledge_v2')) {
          const old = JSON.parse(localStorage.getItem('uniprep_knowledge_v2')).map(k => ({ ...k, category: 'knowledge', source: 'admin' }));
          const merged = [...old, ...DEFAULT_MATERIALS.filter(d => d.category !== 'knowledge')];
          localStorage.setItem(KEYS.MATERIALS, JSON.stringify(merged)); return merged;
        }
        if (!r) { localStorage.setItem(KEYS.MATERIALS, JSON.stringify(DEFAULT_MATERIALS)); return JSON.parse(JSON.stringify(DEFAULT_MATERIALS)); }
        return JSON.parse(r);
      } catch { return JSON.parse(JSON.stringify(DEFAULT_MATERIALS)); }
    },
    saveMaterials(l) { localStorage.setItem(KEYS.MATERIALS, JSON.stringify(l)); },
    getCodeProblems() { try { const r = localStorage.getItem(KEYS.CODE_PROBS); if (!r) { localStorage.setItem(KEYS.CODE_PROBS, JSON.stringify(DEFAULT_CODE_PROBLEMS)); return JSON.parse(JSON.stringify(DEFAULT_CODE_PROBLEMS)); } return JSON.parse(r); } catch { return JSON.parse(JSON.stringify(DEFAULT_CODE_PROBLEMS)); } },
    saveCodeProblems(l) { localStorage.setItem(KEYS.CODE_PROBS, JSON.stringify(l)); },
    getCodeDrafts() { try { return JSON.parse(localStorage.getItem(KEYS.CODE_DRAFTS) || '{}'); } catch { return {}; } },
    saveCodeDraft(k, v) { const d = this.getCodeDrafts(); d[k] = v; localStorage.setItem(KEYS.CODE_DRAFTS, JSON.stringify(d)); },
    getMasteredKn() { try { return JSON.parse(localStorage.getItem(KEYS.MASTERED) || '[]'); } catch { return []; } },
    saveMasteredKn(l) { localStorage.setItem(KEYS.MASTERED, JSON.stringify(l)); },
    getHistory() { try { return JSON.parse(localStorage.getItem(KEYS.HISTORY) || '[]'); } catch { return []; } },
    saveHistory(l) { localStorage.setItem(KEYS.HISTORY, JSON.stringify(l)); },
    getMistakes() { try { return JSON.parse(localStorage.getItem(KEYS.MISTAKES) || '[]'); } catch { return []; } },
    saveMistakes(l) { localStorage.setItem(KEYS.MISTAKES, JSON.stringify(l)); },
    getSettings() { try { return Object.assign({ adminPin: '1234' }, JSON.parse(localStorage.getItem(KEYS.SETTINGS) || '{}')); } catch { return { adminPin: '1234' }; } },
    saveSettings(s) { localStorage.setItem(KEYS.SETTINGS, JSON.stringify(s)); }
  };

  // Full GitHub Sync (JSON database + Repo File Tree for Owner documents + Community Issues)
  const GitHubSync = {
    detectDefaults() {
      const host = window.location.hostname || '', parts = (window.location.pathname || '').split('/').filter(Boolean);
      let owner = '', repo = '';
      if (host.endsWith('.github.io')) { owner = host.split('.')[0]; repo = parts.length ? parts[0] : `${owner}.github.io`; }
      return { owner, repo, branch: 'main', path: 'data/database.json' };
    },
    getConfig() { try { return Object.assign(this.detectDefaults(), JSON.parse(localStorage.getItem(KEYS.GH_CFG) || '{}')); } catch { return this.detectDefaults(); } },
    saveConfig(c) { localStorage.setItem(KEYS.GH_CFG, JSON.stringify(c)); },
    getToken() { return localStorage.getItem(KEYS.GH_TOKEN) || ''; },
    saveToken(t) { localStorage.setItem(KEYS.GH_TOKEN, String(t || '').trim()); },
    getCachedRepoFiles() { try { return JSON.parse(localStorage.getItem(KEYS.GH_FILES) || '[]'); } catch { return []; } },
    async pullAll(forceRemote = false) {
      const cfg = this.getConfig(), urls = [];
      if (!forceRemote && window.location.protocol !== 'file:') urls.push(`./${cfg.path}?t=${Date.now()}`);
      if (cfg.owner && cfg.repo) urls.push(`https://raw.githubusercontent.com/${cfg.owner}/${cfg.repo}/${cfg.branch || 'main'}/${cfg.path}?t=${Date.now()}`);
      let data = null;
      for (const u of urls) { try { const r = await fetch(u, { cache: 'no-store' }); if (r.ok) { data = await r.json(); break; } } catch {} }

      let fileCount = 0;
      if (cfg.owner && cfg.repo) {
        try {
          const trRes = await fetch(`https://api.github.com/repos/${cfg.owner}/${cfg.repo}/git/trees/${cfg.branch || 'main'}?recursive=1`);
          if (trRes.ok) {
            const tr = await trRes.json();
            const docFiles = (tr.tree || []).filter(f => f.type === 'blob' && /^(giaotrinh|baigiang|tailieu|docs|dethi)\//i.test(f.path)).map(f => ({
              path: f.path,
              name: f.path.split('/').pop(),
              folder: f.path.split('/')[0].toLowerCase(),
              rawUrl: `https://raw.githubusercontent.com/${cfg.owner}/${cfg.repo}/${cfg.branch || 'main'}/${f.path}`
            }));
            localStorage.setItem(KEYS.GH_FILES, JSON.stringify(docFiles));
            fileCount = docFiles.length;
          }
        } catch {}
      }
      if (!data) return { ok: fileCount > 0, examCount: 0, matCount: 0, fileCount, reason: 'Chưa tìm thấy data/database.json trên repo.' };

      if (Array.isArray(data.exams)) {
        const localUser = Store.getExams().filter(e => e.source === 'user'), rIds = new Set(data.exams.map(e => e.id));
        Store.saveExams([...data.exams.map(e => ({ ...e, source: e.source || 'admin' })), ...localUser.filter(e => !rIds.has(e.id))]);
      }
      const mats = data.materials || (Array.isArray(data.knowledge) ? data.knowledge.map(k => ({ ...k, category: 'knowledge' })) : null);
      if (Array.isArray(mats)) {
        const localMats = Store.getMaterials().filter(m => m.source === 'user'), mIds = new Set(mats.map(m => m.id));
        Store.saveMaterials([...mats.map(m => ({ ...m, source: m.source || 'admin' })), ...localMats.filter(m => !mIds.has(m.id))]);
      }
      if (Array.isArray(data.codeProblems)) Store.saveCodeProblems(data.codeProblems);
      return { ok: true, examCount: (data.exams || []).length, matCount: (mats || []).length, fileCount };
    },
    async pushFile(filePath, contentStringOrBase64, isBase64 = false, message = 'Update via UniPrep Admin') {
      const cfg = this.getConfig(), token = this.getToken();
      if (!cfg.owner || !cfg.repo || !token) throw new Error('Thiếu Owner, Repo hoặc GitHub Token.');
      const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${filePath}`;
      const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' };
      let sha;
      const g = await fetch(`${apiUrl}?ref=${cfg.branch || 'main'}`, { headers });
      if (g.ok) sha = (await g.json()).sha;
      const b64 = isBase64 ? contentStringOrBase64 : btoa(unescape(encodeURIComponent(contentStringOrBase64)));
      const p = await fetch(apiUrl, { method: 'PUT', headers, body: JSON.stringify({ message, content: b64, branch: cfg.branch || 'main', ...(sha ? { sha } : {}) }) });
      if (!p.ok) { const e = await p.json().catch(() => ({})); throw new Error(e.message || `GitHub HTTP ${p.status}`); }
      return await p.json();
    },
    async pushDatabase() {
      const cfg = this.getConfig();
      const payload = JSON.stringify({
        updatedAt: new Date().toISOString(),
        exams: Store.getExams().map(e => ({ ...e, source: 'admin' })),
        materials: Store.getMaterials().map(m => ({ ...m, source: 'admin' })),
        codeProblems: Store.getCodeProblems()
      }, null, 2);
      return await this.pushFile(cfg.path, payload, false, 'Publish UniPrep full database');
    },
    async fetchCommunityIssues() {
      const cfg = this.getConfig(); if (!cfg.owner || !cfg.repo) throw new Error('Chưa cấu hình Owner/Repo.');
      const r = await fetch(`https://api.github.com/repos/${cfg.owner}/${cfg.repo}/issues?state=open&per_page=30`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!r.ok) throw new Error(`GitHub API ${r.status}`);
      const list = await r.json(), out = [];
      for (const iss of list) {
        const m = (iss.body || '').match(/```json\s*([\s\S]*?)```/i) || (iss.body || '').match(/(\{[\s\S]*"kind"[\s\S]*\})/);
        if (m) { try { const obj = JSON.parse(m[1]); out.push({ issueNumber: iss.number, issueUrl: iss.html_url, author: iss.user?.login || 'User', kind: obj.kind || (obj.questions ? 'exam' : 'material'), data: obj }); } catch {} }
      }
      return out;
    },
    buildIssueSubmit(kind, item) {
      const cfg = this.getConfig(); if (!cfg.owner || !cfg.repo) return null;
      const clean = { kind, ...item }; delete clean.id; delete clean.source;
      const fullBody = `[UNIPREP-SUBMISSION]\nĐóng góp ${kind === 'exam' ? 'Đề thi' : 'Giáo trình / Bài giảng'}:\n\n\`\`\`json\n${JSON.stringify(clean)}\n\`\`\``;
      const title = encodeURIComponent(`[Đóng góp ${kind === 'exam' ? 'Đề' : 'Tài liệu'}] ${item.title}`);
      const body = encodeURIComponent(fullBody.length > 3500 ? `[UNIPREP-SUBMISSION]\n(Dữ liệu đã copy sẵn — bấm Ctrl+V để dán vào đây trước khi Submit!)\n` : fullBody);
      return { url: `https://github.com/${cfg.owner}/${cfg.repo}/issues/new?title=${title}&body=${body}`, fullBody };
    }
  };

  window.UniPrepCore = {
    KEYS, DEFAULT_EXAMS, DEFAULT_MATERIALS, DEFAULT_CODE_PROBLEMS, AI_PROMPTS,
    escapeHtml, jsStringLiteral, formatRichText, formatKnowledgeContent, renderMath,
    uid, formatDuration, showToast, copyTextSafe, openConfirm,
    AutoSummarizer, SafeMath, EssayGrader, ExamParser, CodeRunner, Store, GitHubSync
  };
})();
