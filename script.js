(function () {
  const site = window.SITE;
  if (!site) return;

  document.querySelectorAll("[data-bind]").forEach(function (el) {
    const key = el.getAttribute("data-bind");
    if (key === "year") {
      el.textContent = String(new Date().getFullYear());
      return;
    }
    if (site[key] != null) el.textContent = site[key];
  });

  const homeAbout = document.getElementById("home-about");
  (site.homeAbout || []).forEach(function (paragraph) {
    const p = document.createElement("p");
    if (typeof paragraph === "string") {
      p.textContent = paragraph;
    } else {
      p.appendChild(document.createTextNode(paragraph.before || ""));
      const a = document.createElement("a");
      a.href = site.pragmaticInterpUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = paragraph.linkText || "here";
      p.appendChild(a);
      p.appendChild(document.createTextNode(paragraph.after || ""));
    }
    homeAbout.appendChild(p);
  });

  const aboutCopy = document.getElementById("about-copy");
  if (aboutCopy) {
    site.about.forEach(function (paragraph) {
      const p = document.createElement("p");
      p.textContent = paragraph;
      aboutCopy.appendChild(p);
    });
  }

  const skillList = document.getElementById("skill-list");
  if (skillList) {
    site.skills.forEach(function (skill) {
      const li = document.createElement("li");
      li.textContent = skill;
      skillList.appendChild(li);
    });
  }

  function fillLinkList(list) {
    if (!list) return;
    site.socials.forEach(function (social) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = social.href;
      a.textContent = social.label;
      if (social.href.startsWith("http") || social.href.endsWith(".pdf")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  fillLinkList(document.getElementById("social-list"));
  fillLinkList(document.getElementById("footer-links"));

  function renderCards(targetId, items, extraClass) {
    const target = document.getElementById(targetId);
    if (!target || !items) return;
    items.forEach(function (project) {
      const article = document.createElement("article");
      article.className = extraClass || "project-card";

      const h3 = document.createElement("h3");
      h3.textContent = project.title;

      const p = document.createElement("p");
      p.textContent = project.blurb;

      const tags = document.createElement("ul");
      tags.className = "tags";
      (project.tags || []).forEach(function (tag) {
        const li = document.createElement("li");
        li.textContent = tag;
        tags.appendChild(li);
      });

      const links = document.createElement("div");
      links.className = "project-links";

      function addLink(href, label) {
        if (!href) return;
        const a = document.createElement("a");
        a.href = href;
        a.textContent = label;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        links.appendChild(a);
      }

      addLink(project.paperUrl, "Paper");
      addLink(project.liveUrl, "Live");
      addLink(project.repoUrl, "GitHub");

      article.append(h3, p, tags, links);
      target.appendChild(article);
    });
  }

  renderCards("project-grid", site.projects, "project-card");

  const research = site.evaluationAwareness || {};
  function fillParagraphs(targetId, items) {
    const target = document.getElementById(targetId);
    if (!target) return;
    (items || []).forEach(function (text) {
      const p = document.createElement("p");
      p.textContent = text;
      target.appendChild(p);
    });
  }
  function fillList(targetId, items) {
    const target = document.getElementById(targetId);
    if (!target) return;
    (items || []).forEach(function (text) {
      const li = document.createElement("li");
      li.textContent = text;
      target.appendChild(li);
    });
  }
  fillParagraphs("eval-overview", research.overview);
  fillList("eval-objectives", research.objectives);
  fillList("eval-methods", research.methods);

  const relatedProjects = (site.projects || []).filter(function (project) {
    return (research.projectIds || []).indexOf(project.id) !== -1;
  });
  renderCards("eval-project-grid", relatedProjects, "project-card");

  const updates = document.getElementById("eval-updates");
  if (updates) {
    (research.updates || []).forEach(function (item) {
      const article = document.createElement("article");
      article.className = "research-update";
      const h3 = document.createElement("h3");
      h3.textContent = item.label;
      const p = document.createElement("p");
      p.textContent = item.text;
      article.append(h3, p);
      if (item.href) {
        const a = document.createElement("a");
        a.href = item.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = item.linkText || "Open";
        article.appendChild(a);
      }
      updates.appendChild(article);
    });
  }

  function sortedPosts() {
    return (site.blogPosts || []).slice().sort(function (a, b) {
      return String(b.dateISO || "").localeCompare(String(a.dateISO || ""));
    });
  }

  function postHref(post) {
    if (post.externalUrl) return post.externalUrl;
    return "#/blog/" + post.id;
  }

  const blogList = document.getElementById("blog-list");
  const filterBar = document.getElementById("blog-filters");
  let activeFilter = "All";

  function uniqueTags() {
    const tags = {};
    sortedPosts().forEach(function (post) {
      (post.tags || []).forEach(function (tag) {
        tags[tag] = true;
      });
    });
    return ["All"].concat(Object.keys(tags));
  }

  function renderFilters() {
    if (!filterBar) return;
    filterBar.replaceChildren();
    uniqueTags().forEach(function (tag) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = tag;
      button.classList.toggle("is-active", tag === activeFilter);
      button.addEventListener("click", function () {
        activeFilter = tag;
        renderFilters();
        renderBlogList();
      });
      filterBar.appendChild(button);
    });
  }

  function renderBlogList() {
    if (!blogList) return;
    blogList.replaceChildren();
    const posts = sortedPosts().filter(function (post) {
      if (activeFilter === "All") return true;
      return (post.tags || []).indexOf(activeFilter) !== -1;
    });
    if (!posts.length) {
      const empty = document.createElement("p");
      empty.className = "blog-empty";
      empty.textContent = "No posts in this filter.";
      blogList.appendChild(empty);
      return;
    }
    posts.forEach(function (post) {
      const card = document.createElement("article");
      card.className = "blog-card";

      const h3 = document.createElement("h3");
      const link = document.createElement("a");
      link.href = postHref(post);
      link.textContent = post.title;
      if (post.externalUrl) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      h3.appendChild(link);

      const meta = document.createElement("p");
      meta.className = "post-meta";
      meta.textContent = formatMeta(post);

      const excerpt = document.createElement("p");
      excerpt.textContent = post.excerpt || "";

      const read = document.createElement("a");
      read.className = "text-link";
      read.href = postHref(post);
      read.textContent = post.externalUrl ? "Read on Substack" : "Read post";
      if (post.externalUrl) {
        read.target = "_blank";
        read.rel = "noopener noreferrer";
      }

      card.append(h3, meta, excerpt, read);
      blogList.appendChild(card);
    });
  }

  function wordCount(post) {
    let text = (post.title || "") + " " + (post.excerpt || "");
    (post.body || []).forEach(function (block) {
      if (block.text) text += " " + block.text;
      if (block.items) {
        block.items.forEach(function (item) {
          if (typeof item === "string") text += " " + item;
          else text += " " + (item.label || "") + " " + (item.text || "");
        });
      }
    });
    return text.trim().split(/\s+/).filter(Boolean).length;
  }

  function readingTime(post) {
    const minutes = Math.max(1, Math.round(wordCount(post) / 230));
    return minutes + " min read";
  }

  function formatMeta(post) {
    const parts = [];
    if (post.author) parts.push("by " + post.author);
    if (post.date) parts.push(post.date);
    if (!post.externalUrl) parts.push(readingTime(post));
    return parts.join(" · ");
  }

  renderFilters();
  renderBlogList();

  function renderPost(post) {
    document.getElementById("post-title").textContent = post.title;
    document.getElementById("post-meta").textContent = formatMeta(post);
    const body = document.getElementById("post-body");
    body.replaceChildren();

    post.body.forEach(function (block) {
      if (block.type === "h2" || block.type === "h3" || block.type === "h4") {
        const el = document.createElement(block.type);
        el.textContent = block.text;
        body.appendChild(el);
        return;
      }
      if (block.type === "p") {
        const p = document.createElement("p");
        p.textContent = block.text;
        body.appendChild(p);
        return;
      }
      if (block.type === "ol" || block.type === "ul") {
        const list = document.createElement(block.type);
        block.items.forEach(function (item) {
          const li = document.createElement("li");
          li.textContent = item;
          list.appendChild(li);
        });
        body.appendChild(list);
        return;
      }
      if (block.type === "levels") {
        const dl = document.createElement("dl");
        dl.className = "level-list";
        block.items.forEach(function (item) {
          const dt = document.createElement("dt");
          dt.textContent = item.label;
          const dd = document.createElement("dd");
          dd.textContent = item.text;
          dl.append(dt, dd);
        });
        body.appendChild(dl);
      }
    });
  }

  function parseRoute() {
    var hash = location.hash || "#/";
    var legacy = {
      "#about": "#/",
      "#work": "#/projects",
      "#mini": "#/projects",
      "#contact": "#/contact",
      "#top": "#/",
    };
    if (legacy[hash]) {
      location.hash = legacy[hash];
      return parseRoute();
    }
    var path = hash.replace(/^#/, "");
    if (path.charAt(0) !== "/") path = "/" + path;
    var parts = path.split("/").filter(Boolean);
    if (!parts.length) return { page: "home" };
    if (parts[0] === "blog" && parts[1]) return { page: "post", id: parts[1] };
    if (parts[0] === "blog") return { page: "blog" };
    if (parts[0] === "projects") return { page: "projects" };
    if (parts[0] === "mini") {
      location.hash = "#/projects";
      return parseRoute();
    }
    if (parts[0] === "evaluation") return { page: "evaluation" };
    if (parts[0] === "contact") return { page: "contact" };
    return { page: "home" };
  }

  const pages = {
    home: document.getElementById("page-home"),
    blog: document.getElementById("page-blog"),
    post: document.getElementById("page-post"),
    projects: document.getElementById("page-projects"),
    evaluation: document.getElementById("page-evaluation"),
    contact: document.getElementById("page-contact"),
  };

  function showPage(name) {
    Object.keys(pages).forEach(function (key) {
      const visible = key === name;
      pages[key].classList.toggle("is-visible", visible);
      pages[key].hidden = !visible;
    });
    window.scrollTo(0, 0);
  }

  function route() {
    const parsed = parseRoute();
    const nav = document.getElementById("site-nav");
    nav.querySelectorAll("[data-nav]").forEach(function (link) {
      const key = link.getAttribute("data-nav");
      const active =
        key === parsed.page || (parsed.page === "post" && key === "blog");
      link.classList.toggle("is-active", active);
    });

    if (parsed.page === "post") {
      const post = (site.blogPosts || []).find(function (item) {
        return item.id === parsed.id;
      });
      if (!post || post.externalUrl || !post.body) {
        location.hash = "#/blog";
        return;
      }
      renderPost(post);
      document.title = post.title + " | " + site.name;
      showPage("post");
      return;
    }

    const titles = {
      home: site.name,
      blog: "Blog | " + site.name,
      projects: "Projects | " + site.name,
      evaluation: "Suppressing Evaluation Awareness | " + site.name,
      contact: "Contact | " + site.name,
    };
    document.title = titles[parsed.page] || site.name;
    showPage(parsed.page);
  }

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  toggle.addEventListener("click", function () {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  const themeToggle = document.getElementById("theme-toggle");
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
    try {
      localStorage.setItem("sn-theme", theme);
    } catch (err) {}
  }

  applyTheme(currentTheme());
  themeToggle.addEventListener("click", function () {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".nav-card").forEach(function (card) {
    card.addEventListener("pointerenter", function (event) {
      if (reduceMotion) return;
      const rect = card.getBoundingClientRect();
      for (let i = 0; i < 7; i += 1) {
        const spark = document.createElement("span");
        spark.className = "nav-card-spark";
        spark.style.left = event.clientX - rect.left + "px";
        spark.style.top = event.clientY - rect.top + "px";
        spark.style.setProperty("--dx", (Math.random() * 46 - 23).toFixed(1) + "px");
        spark.style.setProperty("--dy", (Math.random() * 46 - 23).toFixed(1) + "px");
        card.appendChild(spark);
        window.setTimeout(function () {
          spark.remove();
        }, 640);
      }
    });
  });

  const canvas = document.getElementById("particle-field");
  if (canvas && canvas.getContext && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    const particles = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    function seed() {
      particles.length = 0;
      const count = Math.min(42, Math.floor(window.innerWidth / 36));
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.2 + 0.3,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          a: Math.random() * 0.28 + 0.08,
        });
      }
    }
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.fillStyle = "rgba(183, 164, 224," + p.a + ")";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      window.requestAnimationFrame(tick);
    }
    resize();
    seed();
    tick();
    window.addEventListener("resize", function () {
      resize();
      seed();
    });
  }

  window.addEventListener("hashchange", route);
  route();
})();
