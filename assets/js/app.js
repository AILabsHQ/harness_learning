/* ==========================================================================
   Agent 学习手册 · 站点脚本
   - 自动生成侧边栏、面包屑、本页目录、上一篇/下一篇
   - 学习进度（localStorage）、主题切换、页面搜索、代码复制
   无外部依赖，支持直接以 file:// 打开。
   ========================================================================== */
(function () {
  "use strict";

  var NAV = [
    {
      title: "开始",
      intro: "先读这一页，了解整套教程的结构与使用方法。",
      items: [
        { id: "index.html", title: "学习门户", desc: "总览、学习路线图、进度跟踪", time: "10 分钟" }
      ]
    },
    {
      title: "01 · Agent 基础",
      intro: "建立正确的心智模型：模型只是引擎，Harness 才是整台机器。",
      items: [
        { id: "01-foundations/01-what-is-agent.html", title: "什么是 Agent", desc: "Agent 定义、能力光谱、Agent = Model + Harness", time: "15 分钟" },
        { id: "01-foundations/02-llm-essentials.html", title: "LLM 必备知识", desc: "Token、上下文窗口、工具调用、提示与上下文工程", time: "18 分钟" },
        { id: "01-foundations/03-agent-architecture.html", title: "Agent 架构与模式", desc: "ReAct、Plan-Execute、Reflection 与参考架构", time: "20 分钟" }
      ]
    },
    {
      title: "02 · Harness 工程",
      intro: "把模型变成可靠 Agent 的运行时：上下文、工具、记忆、权限、评测。",
      items: [
        { id: "02-harness/01-harness-overview.html", title: "Harness 总览", desc: "七个子系统、演进史与设计原则", time: "20 分钟" },
        { id: "02-harness/02-context-engineering.html", title: "上下文工程", desc: "上下文腐烂、压缩、卸载、隔离与缓存", time: "22 分钟" },
        { id: "02-harness/03-tools-permissions.html", title: "工具、权限与沙箱", desc: "工具设计、MCP、审批、沙箱与提示注入", time: "24 分钟" },
        { id: "02-harness/04-memory-sessions.html", title: "记忆与会话", desc: "事件溯源、恢复、分支与长期记忆", time: "20 分钟" },
        { id: "02-harness/05-multi-agent.html", title: "多 Agent 协作", desc: "Spawn/Fork、编排模式、成本与可靠性", time: "18 分钟" },
        { id: "02-harness/06-evaluation.html", title: "评测与可观测性", desc: "Trace、评测集、可靠性数学与 CI 回归", time: "20 分钟" }
      ]
    },
    {
      title: "03 · DeepSeek Harness",
      intro: "阅读一个真实工业级 Agent Runtime：Cordis 插件树、事件溯源会话与可替换内核。",
      items: [
        { id: "03-deepseek-harness/01-overview.html", title: "DSH 概览", desc: "定位、版本、运行方式与核心能力", time: "15 分钟" },
        { id: "03-deepseek-harness/02-architecture.html", title: "插件化架构", desc: "Cordis、核心包、配置分层与事件域", time: "28 分钟" },
        { id: "03-deepseek-harness/03-code-reading.html", title: "源码阅读路线", desc: "从启动到 Agent Loop 的八步阅读法", time: "30 分钟" },
        { id: "03-deepseek-harness/04-hands-on.html", title: "跑起来与写插件", desc: "本地运行、--dump-config、第一个 Cordis 插件", time: "25 分钟" }
      ]
    },
    {
      title: "04 · 开发与集成",
      intro: "从理解走向交付：自己写一个 Mini Harness，选型、接入系统、上生产。",
      items: [
        { id: "04-building/01-mini-harness.html", title: "从零写 Mini Harness", desc: "可运行的 Python Agent Loop 与工具系统", time: "35 分钟" },
        { id: "04-building/02-frameworks.html", title: "框架与协议选型", desc: "OpenAI Agents SDK、LangGraph、ADK、MCP/A2A", time: "22 分钟" },
        { id: "04-building/03-integration.html", title: "项目集成方案", desc: "六种集成形态、权限、多租户与上线路径", time: "25 分钟" },
        { id: "04-building/04-production.html", title: "生产化与安全", desc: "可靠性、安全威胁、成本与发布检查清单", time: "26 分钟" }
      ]
    },
    {
      title: "05 · 进阶",
      intro: "用项目固化能力，并建立持续跟踪前沿的资源体系。",
      items: [
        { id: "05-advanced/01-projects.html", title: "实战项目与 12 周路线", desc: "五个项目、验收标准与能力自评", time: "20 分钟" },
        { id: "05-advanced/02-resources.html", title: "资源、论文与术语表", desc: "精选链接、经典论文与 90+ 术语", time: "参考" }
      ]
    },
    {
      title: "06 · LangChain 实战",
      intro: "用 LangChain 1.x 把 Harness 概念落地：模型、工具、create_agent、中间件、记忆、RAG 与 LangSmith。",
      items: [
        { id: "06-langchain/01-overview.html", title: "LangChain 1.x 全景", desc: "版本变化、家族四层、四大场景与最小示例", time: "18 分钟" },
        { id: "06-langchain/02-models-messages.html", title: "模型、消息与提示词", desc: "init_chat_model、invoke/stream、Message 与模板", time: "22 分钟" },
        { id: "06-langchain/03-tools-structured.html", title: "Tools 与结构化输出", desc: "@tool、bind_tools、response_format 与策略", time: "22 分钟" },
        { id: "06-langchain/04-agents.html", title: "create_agent 与 AgentState", desc: "基础/进阶用法、流式、错误处理与 HITL", time: "24 分钟" },
        { id: "06-langchain/05-middleware.html", title: "中间件 12 件套", desc: "Hook 顺序、官方中间件、自定义与组合", time: "26 分钟" },
        { id: "06-langchain/06-context-memory.html", title: "上下文与记忆", desc: "checkpointer、Store、裁剪与摘要", time: "24 分钟" },
        { id: "06-langchain/07-rag-milvus.html", title: "RAG 与 Milvus", desc: "五步流程、Milvus、检索工具与客服项目", time: "30 分钟" },
        { id: "06-langchain/08-langsmith.html", title: "LangSmith 观测与评测", desc: "Trace、数据集、评估器与生产监控", time: "20 分钟" },
        { id: "06-langchain/09-project-selection.html", title: "项目与选型", desc: "综合项目、框架对比与 0.3→1.x 迁移", time: "18 分钟" }
      ]
    }
  ];

  var root = document.body.getAttribute("data-root") || "";
  var pageId = document.body.getAttribute("data-page") || "";
  var PKEY = "harness-learning-progress-v1";
  var TKEY = "harness-learning-theme-v1";

  var allPages = [];
  NAV.forEach(function (section) {
    section.items.forEach(function (item) {
      allPages.push({ section: section, item: item });
    });
  });

  function findPage(id) {
    for (var i = 0; i < allPages.length; i++) {
      if (allPages[i].item.id === id) return allPages[i];
    }
    return null;
  }

  /* ---------------------------- 进度存储 ---------------------------- */

  function loadProgress() {
    try {
      var raw = localStorage.getItem(PKEY);
      var data = raw ? JSON.parse(raw) : null;
      if (!data || typeof data !== "object") return { pages: {} };
      if (!data.pages || typeof data.pages !== "object") data.pages = {};
      return data;
    } catch (e) {
      return { pages: {} };
    }
  }

  function saveProgress(data) {
    try { localStorage.setItem(PKEY, JSON.stringify(data)); } catch (e) { /* 隐私模式下忽略 */ }
  }

  function getPageState(id) {
    var data = loadProgress();
    return data.pages[id] || {};
  }

  function patchPageState(id, patch) {
    var data = loadProgress();
    var next = {};
    var current = data.pages[id] || {};
    Object.keys(current).forEach(function (k) { next[k] = current[k]; });
    Object.keys(patch).forEach(function (k) { next[k] = patch[k]; });
    data.pages[id] = next;
    saveProgress(data);
    return next;
  }

  var contentPages = allPages.filter(function (p) { return p.item.id !== "index.html"; });

  /* 进入页面即记为已读（首页除外） */
  if (pageId && pageId !== "index.html") {
    var st = getPageState(pageId);
    if (!st.visited) patchPageState(pageId, { visited: true });
  }

  /* ---------------------------- 主题 ---------------------------- */

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(TKEY, theme); } catch (e) { /* ignore */ }
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "切换到浅色模式" : "切换到深色模式");
      var label = btn.querySelector("[data-theme-label]");
      if (label) label.textContent = theme === "dark" ? "深色" : "浅色";
    }
  }

  /* ---------------------------- 侧边栏 ---------------------------- */

  function buildSidebar() {
    var sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    var progress = loadProgress();

    var brand = document.createElement("a");
    brand.className = "brand";
    brand.href = root + "index.html";
    brand.innerHTML =
      '<div class="brand-mark">AH</div>' +
      '<div><div class="brand-title">Agent 学习手册</div>' +
      '<div class="brand-sub">Model + Harness</div></div>';

    var search = document.createElement("div");
    search.className = "nav-search";
    search.innerHTML =
      '<input id="nav-search" type="search" placeholder="搜索页面（按 / 聚焦）" autocomplete="off" aria-label="搜索页面">';

    var nav = document.createElement("nav");
    nav.className = "nav";
    nav.setAttribute("aria-label", "教程导航");

    NAV.forEach(function (section) {
      var sec = document.createElement("div");
      sec.className = "nav-section";

      var title = document.createElement("div");
      title.className = "nav-section-title";
      title.textContent = section.title;
      sec.appendChild(title);

      section.items.forEach(function (item) {
        var link = document.createElement("a");
        link.className = "nav-link";
        link.href = root + item.id;
        link.setAttribute("data-search", (item.title + " " + item.desc + " " + section.title).toLowerCase());
        if (item.id === pageId) link.classList.add("active");

        var state = progress.pages[item.id] || {};
        if (state.visited) link.classList.add("visited");
        if (state.completed) link.classList.add("completed");

        var dot = document.createElement("span");
        dot.className = "nav-dot";
        var text = document.createElement("span");
        text.textContent = item.title;
        link.appendChild(dot);
        link.appendChild(text);

        link.addEventListener("click", closeMobileNav);
        sec.appendChild(link);
      });

      nav.appendChild(sec);
    });

    var empty = document.createElement("div");
    empty.className = "nav-empty";
    empty.textContent = "没有匹配的页面";
    nav.appendChild(empty);

    var foot = document.createElement("div");
    foot.className = "sidebar-foot";

    var themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "theme-toggle";
    themeBtn.setAttribute("data-theme-toggle", "");
    themeBtn.innerHTML =
      '<span class="theme-icon" aria-hidden="true"></span>' +
      '<span data-theme-label>浅色</span>';
    themeBtn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
    foot.appendChild(themeBtn);

    var note = document.createElement("a");
    note.className = "sidebar-note";
    note.href = root + "05-advanced/02-resources.html";
    note.textContent = "资料与术语";
    foot.appendChild(note);

    var inner = document.createElement("div");
    inner.className = "sidebar-inner";
    inner.appendChild(brand);
    inner.appendChild(search);
    inner.appendChild(nav);
    inner.appendChild(foot);

    sidebar.innerHTML = "";
    sidebar.appendChild(inner);

    var input = document.getElementById("nav-search");
    if (input) {
      input.addEventListener("input", function () {
        var q = input.value.trim().toLowerCase();
        var visible = 0;
        var links = nav.querySelectorAll(".nav-link");
        for (var i = 0; i < links.length; i++) {
          var match = !q || (links[i].getAttribute("data-search") || "").indexOf(q) !== -1;
          links[i].classList.toggle("hidden", !match);
          if (match) visible++;
        }
        var sections = nav.querySelectorAll(".nav-section");
        for (var j = 0; j < sections.length; j++) {
          var any = sections[j].querySelector(".nav-link:not(.hidden)");
          sections[j].style.display = any ? "" : "none";
        }
        empty.classList.toggle("show", visible === 0);
      });
    }

    applyTheme(currentTheme());
  }

  /* ---------------------------- 移动端导航 ---------------------------- */

  function setupMobileNav() {
    if (!document.getElementById("sidebar")) return;

    var bar = document.createElement("div");
    bar.className = "mobile-bar";
    bar.innerHTML =
      '<button class="menu-btn" type="button" aria-label="打开导航" data-menu-btn>' +
      '<span class="hamburger" aria-hidden="true"></span>' +
      "</button>" +
      '<div><div class="mb-title">Agent 学习手册</div>' +
      '<div class="mb-sub">MODEL + HARNESS</div></div>';
    document.body.appendChild(bar);

    var overlay = document.createElement("div");
    overlay.className = "sidebar-overlay";
    overlay.setAttribute("data-overlay", "");
    document.body.appendChild(overlay);

    var sidebar = document.getElementById("sidebar");
    var btn = bar.querySelector("[data-menu-btn]");

    function open() {
      sidebar.classList.add("open");
      overlay.classList.add("show");
      document.body.style.overflow = "hidden";
      btn.setAttribute("aria-label", "关闭导航");
    }
    function close() {
      sidebar.classList.remove("open");
      overlay.classList.remove("show");
      document.body.style.overflow = "";
      btn.setAttribute("aria-label", "打开导航");
    }

    btn.addEventListener("click", function () {
      if (sidebar.classList.contains("open")) close(); else open();
    });
    overlay.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    window.__closeMobileNav = close;
  }

  function closeMobileNav() {
    if (window.__closeMobileNav) window.__closeMobileNav();
  }

  /* ---------------------------- 面包屑 ---------------------------- */

  function buildBreadcrumb() {
    var article = document.querySelector(".article");
    if (!article || pageId === "index.html") return;
    var found = findPage(pageId);
    if (!found) return;

    var bc = document.createElement("nav");
    bc.className = "breadcrumb";
    bc.setAttribute("aria-label", "面包屑");
    var sectionName = found.section.title.replace(/^\d{2}\s*·\s*/, "");
    bc.innerHTML =
      '<a href="' + root + 'index.html">首页</a>' +
      '<span class="sep">/</span>' +
      "<span>" + sectionName + "</span>" +
      '<span class="sep">/</span>' +
      '<span class="current">' + found.item.title + "</span>";
    article.insertBefore(bc, article.firstChild);
  }

  /* ---------------------------- 本页目录 ---------------------------- */

  function buildToc() {
    var toc = document.getElementById("page-toc");
    if (!toc) return;

    var heads = Array.prototype.slice.call(
      document.querySelectorAll(".article h2, .article h3")
    );
    if (heads.length < 2) {
      toc.style.display = "none";
      return;
    }

    var title = document.createElement("div");
    title.className = "toc-title";
    title.textContent = "本页目录";
    toc.appendChild(title);

    var list = document.createElement("div");
    list.className = "toc-list";

    heads.forEach(function (h, i) {
      if (!h.id) h.id = "sec-" + (i + 1);
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.replace(/^#\s*/, "");
      if (h.tagName === "H3") a.className = "toc-sub";
      list.appendChild(a);
    });

    toc.appendChild(list);

    if ("IntersectionObserver" in window) {
      var links = Array.prototype.slice.call(list.querySelectorAll("a"));
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = entry.target.id;
            links.forEach(function (a) {
              a.classList.toggle("active", a.getAttribute("href") === "#" + id);
            });
          });
        },
        { rootMargin: "-15% 0px -72% 0px", threshold: 0 }
      );
      heads.forEach(function (h) { observer.observe(h); });
    }
  }

  /* ---------------------------- 上一篇 / 下一篇 ---------------------------- */

  function buildFooterNav() {
    var article = document.querySelector(".article");
    if (!article || pageId === "index.html") return;

    var idx = -1;
    for (var i = 0; i < allPages.length; i++) {
      if (allPages[i].item.id === pageId) { idx = i; break; }
    }
    if (idx === -1) return;

    var prev = idx > 0 ? allPages[idx - 1].item : null;
    var next = idx < allPages.length - 1 ? allPages[idx + 1].item : null;

    var nav = document.createElement("nav");
    nav.className = "footer-nav";
    nav.setAttribute("aria-label", "上下篇导航");

    if (prev) {
      var a1 = document.createElement("a");
      a1.href = root + prev.id;
      a1.innerHTML = '<span class="dir">上一篇</span>' + prev.title;
      nav.appendChild(a1);
    } else {
      var empty1 = document.createElement("span");
      empty1.className = "empty";
      nav.appendChild(empty1);
    }

    if (next) {
      var a2 = document.createElement("a");
      a2.className = "next";
      a2.href = root + next.id;
      a2.innerHTML = '<span class="dir">下一篇</span>' + next.title;
      nav.appendChild(a2);
    } else {
      var empty2 = document.createElement("span");
      empty2.className = "empty";
      nav.appendChild(empty2);
    }

    article.appendChild(nav);
  }

  /* ---------------------------- 标记完成 ---------------------------- */

  function setupMarkRead() {
    var slot = document.getElementById("mark-read");
    if (!slot) return;

    var state = getPageState(pageId);
    var done = !!state.completed;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";

    function render() {
      btn.textContent = done ? "已完成，点击取消" : "标记本页为已完成";
      btn.classList.toggle("primary", done);
    }
    render();

    btn.addEventListener("click", function () {
      done = !done;
      patchPageState(pageId, { completed: done, visited: true });
      var link = document.querySelector('.nav-link[href="' + root + pageId + '"]');
      if (link) link.classList.toggle("completed", done);
      render();
    });

    slot.appendChild(btn);
  }

  /* ---------------------------- 代码复制 & 阅读时间 ---------------------------- */

  function setupCodeBlocks() {
    var pres = document.querySelectorAll("pre");
    for (var i = 0; i < pres.length; i++) {
      (function (pre) {
        if (pre.parentElement && pre.parentElement.classList.contains("code-shell")) return;

        var shell = document.createElement("div");
        shell.className = "code-shell";
        pre.parentNode.insertBefore(shell, pre);
        shell.appendChild(pre);

        var head = document.createElement("div");
        head.className = "code-head";

        var lang = document.createElement("span");
        lang.textContent = pre.getAttribute("data-lang") || "code";
        head.appendChild(lang);

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "copy-btn";
        btn.textContent = "复制";
        btn.addEventListener("click", function () {
          var text = pre.innerText;
          function ok() {
            btn.textContent = "已复制";
            setTimeout(function () { btn.textContent = "复制"; }, 1600);
          }
          function fail() {
            btn.textContent = "复制失败";
            setTimeout(function () { btn.textContent = "复制"; }, 1600);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(ok, fail);
          } else {
            try {
              var ta = document.createElement("textarea");
              ta.value = text;
              ta.style.position = "fixed";
              ta.style.opacity = "0";
              document.body.appendChild(ta);
              ta.select();
              document.execCommand("copy");
              document.body.removeChild(ta);
              ok();
            } catch (e) { fail(); }
          }
        });
        head.appendChild(btn);
        shell.insertBefore(head, pre);
      })(pres[i]);
    }
  }

  function setReadingTime() {
    var el = document.querySelector("[data-reading-time]");
    if (!el) return;
    var article = document.querySelector(".article");
    if (!article) return;
    var text = article.innerText || "";
    var mins = Math.max(3, Math.round(text.length / 480));
    el.textContent = "约 " + mins + " 分钟";
  }

  /* ---------------------------- 首页目录 & 进度 ---------------------------- */

  function buildCourseDirectory() {
    var mount = document.getElementById("course-directory");
    if (!mount) return;

    var progress = loadProgress();
    NAV.forEach(function (section) {
      if (section.title === "开始") return;

      var wrap = document.createElement("section");
      wrap.className = "course-section";

      var head = document.createElement("div");
      head.className = "course-section-head";
      var num = document.createElement("span");
      num.className = "num";
      num.textContent = section.title.split("·")[0].trim();
      var h3 = document.createElement("h3");
      h3.textContent = section.title.split("·")[1].trim();
      var p = document.createElement("p");
      p.textContent = section.intro;
      head.appendChild(num);
      head.appendChild(h3);
      head.appendChild(p);
      wrap.appendChild(head);

      var grid = document.createElement("div");
      grid.className = "course-grid";

      section.items.forEach(function (item) {
        var state = progress.pages[item.id] || {};
        var card = document.createElement("a");
        card.className = "course-card";
        card.href = root + item.id;
        card.setAttribute("data-page-card", item.id);
        if (state.visited) card.classList.add("is-visited");
        if (state.completed) card.classList.add("is-done");

        var status = document.createElement("span");
        status.className = "cc-status";
        status.setAttribute("data-card-status", "");
        status.textContent = state.completed ? "已完成" : state.visited ? "已读" : "";

        var t = document.createElement("span");
        t.className = "cc-title";
        t.textContent = item.title;

        var d = document.createElement("span");
        d.className = "cc-desc";
        d.textContent = item.desc;

        var time = document.createElement("span");
        time.className = "cc-desc";
        time.textContent = "预计 " + item.time;

        card.appendChild(status);
        card.appendChild(t);
        card.appendChild(d);
        card.appendChild(time);
        grid.appendChild(card);
      });

      wrap.appendChild(grid);
      mount.appendChild(wrap);
    });
  }

  function setupProgressOverview() {
    var fill = document.querySelector("[data-progress-fill]");
    if (!fill) return;

    var progress = loadProgress();
    var visited = 0;
    var done = 0;
    contentPages.forEach(function (p) {
      var st = progress.pages[p.item.id] || {};
      if (st.visited) visited++;
      if (st.completed) done++;
    });

    var pct = contentPages.length ? Math.round((done / contentPages.length) * 100) : 0;
    fill.style.width = pct + "%";

    var text = document.querySelector("[data-progress-text]");
    if (text) {
      text.textContent = "已完成 " + done + " / " + contentPages.length + " 页 · 已读 " + visited + " 页";
    }
    var pctEl = document.querySelector("[data-progress-pct]");
    if (pctEl) pctEl.textContent = pct + "%";
  }

  /* ---------------------------- 键盘快捷键 ---------------------------- */

  function setupShortcuts() {
    document.addEventListener("keydown", function (e) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (document.activeElement && document.activeElement.isContentEditable);
      if (e.key === "/" && !typing) {
        var input = document.getElementById("nav-search");
        if (input) {
          e.preventDefault();
          if (window.innerWidth <= 960) {
            var sidebar = document.getElementById("sidebar");
            if (sidebar) sidebar.classList.add("open");
            var overlay = document.querySelector("[data-overlay]");
            if (overlay) overlay.classList.add("show");
          }
          input.focus();
        }
      }
    });
  }

  /* ---------------------------- 初始化 ---------------------------- */

  function init() {
    buildSidebar();
    setupMobileNav();
    buildBreadcrumb();
    buildToc();
    setupMarkRead();
    setupCodeBlocks();
    setReadingTime();
    buildCourseDirectory();
    setupProgressOverview();
    buildFooterNav();
    setupShortcuts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
