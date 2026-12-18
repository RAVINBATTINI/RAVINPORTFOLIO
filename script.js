(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  // Strict dataset from uploaded files + 200–250 word essays for each dedicated card page
  const cards = [
    {
      id: 'about',
      category: 'About',
      label: '01 — A little about me',
      title: 'Curiosity into creation.',
      tag: 'B.Tech CSE · Kamala Institute of Technology and Science',
      body: "I'm Ravin Battini, a B.Tech Computer Science and Engineering student at Kamala Institute of Technology and Science, fascinated by computers, technology, and artificial intelligence.",
      essay: [
        "I am Ravin Battini, a B.Tech Computer Science and Engineering student at Kamala Institute of Technology and Science. From the moment I started working with computers, I have been drawn to the quiet logic behind how software operates and how thoughtful engineering turns abstract ideas into dependable, everyday tools. Rather than treating technology as something distant or mysterious, I approach it with genuine curiosity—asking how systems are put together, why design choices matter, and what becomes possible when creativity meets clean execution.",
        "My academic journey in Computer Science and Engineering gives me a structured foundation while encouraging me to experiment outside the classroom. I am particularly fascinated by the expanding possibilities of artificial intelligence and how intelligent features can make modern software feel sharper, more helpful, and more intuitive. At the same time, I value fundamentals: writing clear code, understanding user flow, and building projects that solve practical problems rather than existing only as theory.",
        "Whether I am designing a web interface, refining a student project, or learning a new workflow, my focus remains the same—turning curiosity into creation. Every build teaches me something new about structure, patience, and attention to detail. This portfolio is a living snapshot of that process, capturing what I am studying, what I have built so far, and the direction I am actively working toward."
      ],
      visualClass: 'vis-about',
      monogram: '01',
      tags: ['B.Tech CSE', 'KITS', 'Artificial Intelligence', 'Builder Mindset'],
      links: [],
      driftSpeed: -0.06
    },
    {
      id: 'kits',
      category: 'Projects',
      label: 'Project · Web Development',
      title: 'KITS Timetable Planner',
      tag: 'HTML, CSS, JavaScript, Supabase',
      body: 'A website project being developed to manage and generate college timetables using HTML, CSS, JavaScript, and Supabase, with coding assistance from ChatGPT and Claude.',
      essay: [
        "The KITS Timetable Planner is an active web development project created to simplify how college timetables are managed and generated. Scheduling classes across multiple subjects, sections, and time slots is a detailed coordination task, and the goal of this project is to replace tedious manual adjustments with a cleaner, browser-based interface that organizes everything in one accessible place.",
        "Built using core web technologies—HTML for semantic structure, CSS for responsive styling and clear visual hierarchy, and JavaScript for interactive logic—the application connects with Supabase to handle backend data needs smoothly. Throughout development, I also worked with coding assistance from ChatGPT and Claude, using them as collaborative tools to iterate faster, inspect edge cases, and refine how different parts of the planner communicate with each other.",
        "Working on this project has pushed me to think beyond simple static pages. It requires organizing real-world schedules, thinking carefully about layout clarity on both desktop and mobile screens, and maintaining readable code across multiple files as features evolve. You can inspect the live deployment on GitHub Pages or browse the full repository on GitHub to follow how the KITS Timetable Planner is structured and updated over time."
      ],
      visualClass: 'vis-kits',
      visualHtml: '<div class="calendar-art"><div class="calendar-top"></div><div class="calendar-grid">' + '<i></i>'.repeat(20) + '</div></div>',
      tags: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
      links: [
        { label: 'Open live project', url: 'https://ravinbattini.github.io/KITSTIMETABLEMANGER', secondary: false },
        { label: 'View GitHub repo', url: 'https://github.com/RAVINBATTINI/KITSTIMETABLEMANGER/tree/main', secondary: true }
      ],
      driftSpeed: 0.08
    },
    {
      id: 'database',
      category: 'Projects',
      label: 'Project · C Programming',
      title: 'Student Database System',
      tag: 'Console application · student_database.c',
      body: 'A beginner-level, console-based student database project developed using C programming to practice structured data handling.',
      essay: [
        "The Student Database System (student_database.c) is a beginner-level, console-based application developed using the C programming language. Every strong foundation in software engineering starts with understanding how data is stored, read, updated, and displayed at a fundamental level, and building a terminal-driven database directly in C is one of the clearest ways to practice those mechanics.",
        "Working inside a console environment strips away decorative visual layers and puts full focus on program flow, logic, and memory-conscious thinking. Structuring a student database requires defining clear fields, keeping user menus easy to follow, handling input reliably, and ensuring that records stay organized as operations run inside the program.",
        "Even though it is a beginner-level project, student_database.c represents an important milestone in my learning curve. It helped bridge the gap between reading syntax rules and actually assembling a complete, runnable program that serves a recognizable real-world purpose. Starting with core languages like C makes moving into higher-level tools—such as Python, JavaScript, and modern web databases like Supabase—far more intuitive, because the underlying logic of how applications manage information is already familiar."
      ],
      visualClass: 'vis-c',
      visualHtml: '<div class="terminal"><div class="terminal-head"><i></i><i></i><i></i></div><span>student_database.c</span><strong>C</strong><span>Console-based project_</span></div>',
      tags: ['C Programming', 'Console Application', 'student_database.c'],
      links: [],
      driftSpeed: -0.05
    },
    {
      id: 'exploring',
      category: 'Exploring',
      label: "03 — What I'm exploring",
      title: 'Learning by building.',
      tag: 'Web development & AI integration',
      body: 'Focused on web development, interface design, and exploring how artificial intelligence can be integrated into practical web applications.',
      essay: [
        "My approach to learning is simple: I understand technology best by actively building with it. Right now, my main areas of exploration center on modern web development—understanding how well-crafted websites are designed, structured, and made responsive—alongside learning how artificial intelligence can be thoughtfully integrated into web applications.",
        "On the web side, I am paying close attention to both visual presentation and interaction feel. Good design is not only about colors or typography; it is about pacing, clear hierarchy, smooth transitions, and making sure a visitor can navigate comfortably on a phone or a desktop screen without friction. Breaking down how interfaces respond to scrolling, filtering, and clicks helps me turn inspiration into working code.",
        "At the same time, AI integration opens up exciting ways to make websites more capable and interactive. Rather than chasing buzzwords, I am interested in practical combinations where clean front-end engineering meets smart backend workflows. Every small experiment—whether testing a layout pattern, adjusting scroll motion, or organizing project data—adds another tool to my kit and brings me closer to building complete, polished web experiences from scratch."
      ],
      visualClass: 'vis-explore',
      monogram: '03',
      tags: ['Web Development', 'AI Integration', 'UI/UX', 'Responsive Design'],
      links: [],
      driftSpeed: 0.09
    },
    {
      id: 'skills',
      category: 'Exploring',
      label: 'Skills & Tools',
      title: 'Core toolkit.',
      tag: 'Languages, platforms & office tools',
      body: 'Programming languages, web technologies, backend platforms, version control, and productivity tools currently in my workflow.',
      essay: [
        "A reliable builder relies on a balanced set of languages, platforms, and everyday productivity tools. My current toolkit spans programming fundamentals, front-end web development, database tooling, version control, and office software—allowing me to move smoothly between writing code, organizing project documentation, and presenting ideas clearly.",
        "For programming and web creation, I work with C Programming, Python, HTML, CSS, and JavaScript. C anchors my understanding of core logic and console applications, Python supports versatile scripting and learning, and the trio of HTML, CSS, and JavaScript powers the interactive websites I design and deploy. On the backend and workflow side, I use Supabase to manage application data and Git & GitHub to track changes, organize repositories, and publish live web projects.",
        "Alongside technical tools, I am comfortable with Microsoft Word, Microsoft Excel, Microsoft PowerPoint, and SAP. These tools matter just as much in real-world environments where structured notes, organized spreadsheets, clean slide decks, and enterprise software fluency help teams stay aligned. Together, this toolkit reflects both where I am today and the strong base I am steadily expanding as I take on more ambitious software projects."
      ],
      visualClass: 'vis-skills',
      monogram: '{}',
      tags: ['C Programming', 'Python', 'Supabase', 'Git & GitHub', 'HTML', 'CSS', 'JavaScript', 'MS Word', 'MS Excel', 'MS PowerPoint', 'SAP'],
      links: [],
      driftSpeed: -0.07
    },
    {
      id: 'direction',
      category: 'About',
      label: 'Career Goal',
      title: 'My direction',
      tag: 'Software Engineering → System Architect',
      body: 'Immediate goal: grow as a software professional at a product-based company. Long-term vision: become a System Architect.',
      essay: [
        "Having a clear direction keeps daily learning focused. My immediate career goal is to grow as a software professional inside a product-based company where I can contribute to real software products, collaborate closely with experienced engineers, and sharpen my ability to write clean, maintainable, production-ready code. Product-focused environments appeal to me because every technical decision connects directly to how people actually use what you build.",
        "In the long run, I aspire to become a System Architect. What draws me to system architecture is the big-picture thinking it requires—understanding how databases, interfaces, APIs, performance constraints, and user needs all fit together into one cohesive, dependable whole. Good architecture anticipates growth before problems appear and balances simplicity with capability.",
        "I know reaching that level takes years of hands-on building, debugging, and learning from real systems. That is why every project I work on today—from a console-based C database to a multi-file web timetable planner—is a deliberate step along that path. By strengthening my fundamentals now and staying curious about modern tools and AI integration, I am building the mindset required to design reliable systems in the future."
      ],
      visualClass: 'vis-direction',
      monogram: '↗',
      tags: ['Product-Based Companies', 'Software Engineering', 'System Architect'],
      links: [],
      driftSpeed: 0.06
    },
    {
      id: 'personal',
      category: 'About',
      label: 'Personal Interests',
      title: 'Beyond the screen',
      tag: 'Podcasts & cooking',
      body: 'Outside technology, I enjoy podcasts about Indian history, geopolitics, and intelligence-related topics, and I love cooking.',
      essay: [
        "While technology and coding take up much of my academic and project time, stepping away from the screen is just as important for staying grounded and curious. Outside of software, two things I genuinely enjoy are listening to in-depth podcasts and spending time cooking.",
        "When I put on a podcast, I gravitate toward Indian history, geopolitics, and intelligence-related topics. Each of these subjects rewards patience and context—understanding how past decisions shape present events, how nations navigate complex relationships, and how strategy operates behind the scenes. In many ways, that same curiosity about patterns and cause-and-effect mirrors what I enjoy about computer science and system design.",
        "Cooking is my hands-on creative outlet away from the keyboard. Like building a web project, cooking is a mix of structure and instinct: preparing the right ingredients, paying attention to timing, adjusting as you go, and sharing the finished result with others. Whether exploring a new story through a podcast or putting together a good meal, these interests keep my perspective broad and remind me that good work always draws energy from a balanced life."
      ],
      visualClass: 'vis-personal',
      monogram: '✦',
      tags: ['Indian History', 'Geopolitics', 'Podcasts', 'Cooking'],
      links: [],
      driftSpeed: -0.08
    },
    {
      id: 'how-i-work',
      category: 'About',
      label: 'Work Ethic',
      title: 'How I work',
      tag: 'Teamwork, leadership & mindset',
      body: 'I value teamwork, leadership, a positive mindset, and encouraging the people around me to do their best work.',
      essay: [
        "Technical skills open doors, but how you work with other people determines how far a project can actually go. My approach to collaboration is built around four simple values: teamwork, leadership, a positive mindset, and actively encouraging the people around me.",
        "In group settings, I believe strong teamwork starts with clear communication and willingness to share credit. Good leadership is not about controlling every detail—it is about helping keep momentum steady, staying calm when something breaks, and making sure everyone feels supported enough to contribute their best ideas. Challenges and bugs are a normal part of building anything worthwhile, so keeping a constructive attitude helps turn setbacks into solvable steps instead of roadblocks.",
        "Encouraging teammates also creates an environment where people learn faster together. When someone is stuck on a problem or trying something unfamiliar, a little patience and backing go a long way. Whether I am collaborating on a college project, leading a discussion, or building software with future engineering teams, I aim to bring reliability, steady energy, and respect for everyone contributing to the goal."
      ],
      visualClass: 'vis-work',
      monogram: '★',
      tags: ['Teamwork', 'Leadership', 'Positive Mindset', 'Collaboration'],
      links: [],
      driftSpeed: 0.07
    },
    {
      id: 'email',
      category: 'Connect',
      label: '04 — Get in touch',
      title: 'Email',
      tag: 'ravinbattini1011@gmail.com',
      body: 'Have an idea, want to collaborate on a project, or just want to say hello? Send an email directly.',
      essay: [
        "Email is the most direct way to reach me for thoughtful conversations, project collaborations, academic discussions, or opportunities to learn and contribute. Whether you have feedback on a project featured in this portfolio, want to discuss web development and AI integration, or simply want to connect around shared interests, my inbox is open.",
        "When reaching out about a collaboration or technical question, feel free to include a brief note on what you are building and how you think we could work together. Clear context always helps me respond faster and more meaningfully. I make a point to read messages carefully and reply thoughtfully.",
        "You can write to me directly at ravinbattini1011@gmail.com using the button below. If you prefer a quicker, more casual check-in or want to browse my code first, you can also jump straight to my GitHub, Instagram, or WhatsApp cards from the archive."
      ],
      visualClass: 'vis-connect',
      monogram: '@',
      tags: ['Direct Contact', 'Collaboration', 'ravinbattini1011@gmail.com'],
      links: [{ label: 'Send Email', url: 'mailto:ravinbattini1011@gmail.com', secondary: false }],
      driftSpeed: -0.05
    },
    {
      id: 'github',
      category: 'Connect',
      label: '04 — Get in touch',
      title: 'GitHub',
      tag: 'github.com/RAVINBATTINI',
      body: 'Explore my code, repositories, and ongoing web development builds directly on GitHub.',
      essay: [
        "My GitHub profile (github.com/RAVINBATTINI) is where ideas from this portfolio live as actual code. From HTML, CSS, and JavaScript web projects to repository updates and live GitHub Pages deployments, GitHub gives a transparent view of how I structure files, iterate on features, and steadily improve my craft.",
        "Using Git and GitHub is a core part of my daily workflow. It lets me track every revision cleanly, experiment without losing working baselines, and share live builds like the KITS Timetable Planner directly with anyone who wants to inspect how it works. Reading through repositories also reflects the practical side of learning by building—seeing real progress commit by commit.",
        "If you are a fellow student, developer, or reviewer who wants to check out my current codebases, feel free to visit my profile using the link below. I am always glad to connect with people who enjoy building software and sharing practical feedback."
      ],
      visualClass: 'vis-connect',
      monogram: 'GH',
      tags: ['Git & GitHub', 'Repositories', 'Open Code'],
      links: [{ label: 'Open GitHub', url: 'https://github.com/RAVINBATTINI', secondary: false }],
      driftSpeed: 0.08
    },
    {
      id: 'instagram',
      category: 'Connect',
      label: '04 — Get in touch',
      title: 'Instagram',
      tag: '@rawinn_____028',
      body: 'Connect with me on Instagram for a more casual look beyond code and project files.',
      essay: [
        "If you want to connect on a more casual, everyday level outside of code repositories and formal emails, you can find me on Instagram at @rawinn_____028. While GitHub and this portfolio archive highlight my structured Computer Science projects and technical toolkit, Instagram offers a lighter space to stay in touch.",
        "I appreciate genuine conversations and connecting with curious people from different backgrounds—whether you are fellow students, builders working on your own ideas, or someone who simply came across this portfolio and wanted to say hello. Social platforms make it easy to keep a friendly connection going without needing a long formal message.",
        "Tap the link below to open my Instagram profile directly and say hi. You can also explore the Email, GitHub, and WhatsApp cards in the archive depending on how you prefer to get in touch."
      ],
      visualClass: 'vis-connect',
      monogram: 'IG',
      tags: ['Social', '@rawinn_____028', 'Connect'],
      links: [{ label: 'Open Instagram', url: 'https://www.instagram.com/rawinn_____028?knvt=eTBsbThlaTA2MDJq', secondary: false }],
      driftSpeed: -0.06
    },
    {
      id: 'whatsapp',
      category: 'Connect',
      label: '04 — Get in touch',
      title: 'WhatsApp',
      tag: 'Direct message',
      body: 'Reach out directly on WhatsApp for quick conversations, coordination, or project follow-ups.',
      essay: [
        "For quick, direct conversations, WhatsApp is often the fastest way to reach me. Whether we are coordinating on a college project, following up on a web build, or simply having a brief back-and-forth that does not need a full email thread, a direct message keeps things simple and immediate.",
        "When sending a first message, a quick introduction with your name and what you are reaching out about helps get the conversation moving right away. From there, it is easy to share links, review ideas, or move larger technical details over to email or GitHub if needed.",
        "Use the button below to open a direct WhatsApp chat instantly. I look forward to connecting and hearing what you are working on."
      ],
      visualClass: 'vis-connect',
      monogram: 'WA',
      tags: ['Quick Chat', 'Direct Message', 'WhatsApp'],
      links: [{ label: 'Open WhatsApp', url: 'https://wa.me/919491802404?s=t', secondary: false }],
      driftSpeed: 0.05
    }
  ];

  // Entry gate (no audio)
  const entry = $('#entry');
  const site = $('#site');
  const vRail = $('#vScrollRail');
  $('#enterSite').addEventListener('click', () => {
    entry.classList.add('gone');
    site.classList.add('ready');
    vRail.classList.add('visible');
    setTimeout(() => { entry.style.display = 'none'; }, 850);
  });

  // Render staggered floating cards
  const feed = $('#cardFeed');
  cards.forEach((c, idx) => {
    const el = document.createElement('article');
    el.className = 'project-card';
    el.dataset.category = c.category;
    el.dataset.id = c.id;
    el.dataset.slot = String(idx);
    el.dataset.speed = String(c.driftSpeed || 0.05);
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `Open full page for ${c.title}`);

    const visualInner = c.visualHtml ? c.visualHtml : `<div class="art-monogram">${c.monogram}</div>`;
    const chipsHtml = (c.tags || []).slice(0, 4).map(t => `<span>${t}</span>`).join('');
    const numStr = String(idx + 1).padStart(2, '0');

    el.innerHTML = `
      <div class="card-visual ${c.visualClass}">
        <div class="card-visual-top">
          <span class="card-pill">${c.category}</span>
          <span class="card-index">${numStr} / ${cards.length}</span>
        </div>
        <div class="card-visual-inner">${visualInner}</div>
      </div>
      <div class="card-meta">
        <div class="card-meta-head">
          <div>
            <div class="card-title">${c.title}</div>
            <div class="card-tag">${c.tag}</div>
          </div>
          <span class="arrow" aria-hidden="true">↗</span>
        </div>
        <p class="card-summary">${c.body}</p>
        <div class="card-chips">${chipsHtml}</div>
        <div class="card-foot">
          <span>Read full story (~220 words)</span>
          <span>Open page ↗</span>
        </div>
      </div>
    `;

    // 3D magnetic mouse tilt on hover
    if (!reduced && finePointer) {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 11;
        el.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        el.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        el.style.setProperty('--glare-x', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--glare-y', (py * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    }

    el.addEventListener('click', () => navigateToCard(c.id));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigateToCard(c.id);
      }
    });
    feed.appendChild(el);
  });

  // Filters with live discipline counts
  const filtersEl = $('#filters');
  const filterToggle = $('#filterToggle');
  const categoryCounts = cards.reduce((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1;
    return acc;
  }, {});
  const categories = ['All', ...Object.keys(categoryCounts)];

  function applyFilter(cat) {
    $$('.chip').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
    let slotIdx = 0;
    $$('.project-card').forEach(card => {
      const show = cat === 'All' || card.dataset.category === cat;
      card.hidden = !show;
      if (show) {
        card.dataset.slot = String(slotIdx % 12);
        slotIdx++;
      }
    });
  }

  categories.forEach((cat, i) => {
    const count = cat === 'All' ? cards.length : categoryCounts[cat];
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.cat = cat;
    b.className = 'chip' + (i === 0 ? ' active' : '');
    b.innerHTML = `${cat} <span class="count">${count}</span>`;
    b.addEventListener('click', () => applyFilter(cat));
    filtersEl.appendChild(b);
  });

  filterToggle.addEventListener('click', () => {
    const collapsed = filtersEl.classList.toggle('collapsed');
    filterToggle.setAttribute('aria-expanded', String(!collapsed));
  });

  // Hash-based routing to dedicated Detail Page View (#card/<id>)
  const mainView = $('#mainView');
  const detailView = $('#detailView');
  let currentCardIndex = 0;

  function renderDetailPage(cardId) {
    const idx = cards.findIndex(c => c.id === cardId);
    if (idx === -1) return false;
    currentCardIndex = idx;
    const c = cards[idx];

    $('#detailCounter').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    const visualBox = $('#detailVisual');
    visualBox.className = `detail-visual ${c.visualClass}`;
    visualBox.innerHTML = c.visualHtml ? c.visualHtml : `<div class="art-monogram">${c.monogram}</div>`;

    $('#detailLabel').textContent = c.label;
    $('#detailTitle').textContent = c.title;
    $('#detailSub').textContent = c.tag;
    $('#detailEssay').innerHTML = c.essay.map(p => `<p>${p}</p>`).join('');

    const tagsEl = $('#detailTags');
    tagsEl.innerHTML = '';
    (c.tags || []).forEach(t => {
      const s = document.createElement('span');
      s.textContent = t;
      tagsEl.appendChild(s);
    });

    const actionsEl = $('#detailActions');
    actionsEl.innerHTML = '';
    (c.links || []).forEach(l => {
      const a = document.createElement('a');
      a.href = l.url;
      if (!l.url.startsWith('mailto:')) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      if (l.secondary) a.className = 'secondary';
      a.textContent = `${l.label} ↗`;
      actionsEl.appendChild(a);
    });

    mainView.hidden = true;
    detailView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return true;
  }

  function showArchiveView() {
    detailView.hidden = true;
    mainView.hidden = false;
  }

  function navigateToCard(cardId) {
    window.location.hash = `card/${cardId}`;
  }

  function handleRoute() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#card/')) {
      const id = hash.slice(6);
      if (!entry.classList.contains('gone')) {
        entry.classList.add('gone');
        site.classList.add('ready');
        vRail.classList.add('visible');
        entry.style.display = 'none';
      }
      if (renderDetailPage(id)) return;
    }
    showArchiveView();
  }

  $('#backToArchive').addEventListener('click', () => {
    window.location.hash = 'archive';
  });
  $('#prevCard').addEventListener('click', () => {
    const prev = (currentCardIndex - 1 + cards.length) % cards.length;
    navigateToCard(cards[prev].id);
  });
  $('#nextCard').addEventListener('click', () => {
    const next = (currentCardIndex + 1) % cards.length;
    navigateToCard(cards[next].id);
  });
  window.addEventListener('hashchange', handleRoute);

  // Drawer
  const drawer = $('#drawer');
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $('#menuOpen').addEventListener('click', () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  $('#menuClose').addEventListener('click', closeDrawer);
  $$('.drawer a').forEach(a => a.addEventListener('click', () => {
    if (a.dataset.filter) {
      applyFilter(a.dataset.filter);
      showArchiveView();
    }
    closeDrawer();
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDrawer();
      if (!detailView.hidden) window.location.hash = 'archive';
    }
  });

  // Smooth inertia / lerp scroll engine driving vertical progress rail + per-card parallax float
  const progress = $('#progress');
  const vThumb = $('#vScrollThumb');
  const vPct = $('#vScrollPct');
  const hero = $('#home');
  const stickyBar = $('#archiveStickyBar');
  const cardEls = $$('.project-card');

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  let smoothY = window.scrollY;

  function renderLoop() {
    const targetY = window.scrollY;
    smoothY += (targetY - smoothY) * (reduced ? 1 : 0.12);

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = maxScroll > 0 ? clamp(smoothY / maxScroll, 0, 1) : 0;

    progress.style.width = (ratio * 100).toFixed(2) + '%';
    vThumb.style.transform = `scaleY(${ratio.toFixed(4)})`;
    vPct.textContent = String(Math.round(ratio * 100)).padStart(2, '0');

    if (!mainView.hidden) {
      const heroT = clamp(smoothY / Math.max(1, hero.offsetHeight), 0, 1);
      hero.style.setProperty('--scroll-shift', (heroT * 42).toFixed(1) + 'px');

      const archiveTop = $('#archive').getBoundingClientRect().top;
      stickyBar.classList.toggle('compact', archiveTop < -40);

      if (!reduced) {
        const vh = window.innerHeight || 800;
        const isDesktop = window.innerWidth >= 860;

        cardEls.forEach(card => {
          if (card.hidden) return;
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.top + rect.height * 0.5;
          const distFromCenter = cardCenter - vh * 0.5;
          const speed = Number(card.dataset.speed) || 0.05;

          // Parallax floating drift (opposite speeds make cards glide past each other)
          const floatY = isDesktop ? clamp(distFromCenter * speed, -48, 48) : clamp(distFromCenter * 0.03, -24, 24);

          // Soft fade-in only near the very bottom edge so visible cards stay crisp
          const enterP = clamp((vh + 80 - rect.top) / 260, 0, 1);
          const opacity = 0.25 + enterP * 0.75;

          const norm = clamp(distFromCenter / vh, -0.7, 0.7);
          const mediaY = (-norm * 20).toFixed(1) + 'px';
          const mediaScale = (1.04 + Math.abs(norm) * 0.04).toFixed(3);

          card.style.setProperty('--float-y', floatY.toFixed(2) + 'px');
          card.style.setProperty('--card-opacity', opacity.toFixed(3));

          const inner = card.querySelector('.card-visual-inner');
          if (inner) {
            inner.style.setProperty('--media-y', mediaY);
            inner.style.setProperty('--media-scale', mediaScale);
          }
        });
      }
    }

    requestAnimationFrame(renderLoop);
  }

  // Subtle Eye & Orb Tracking (desktop pointer)
  if (!reduced && finePointer) {
    let pFrame = 0;
    window.addEventListener('pointermove', e => {
      if (pFrame) return;
      pFrame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        document.documentElement.style.setProperty('--mx', (x * 16) + 'px');
        document.documentElement.style.setProperty('--my', (y * 12) + 'px');
        $$('.pupil').forEach(p => {
          p.style.setProperty('--px', (x * 6) + 'px');
          p.style.setProperty('--py', (y * 6) + 'px');
        });
        pFrame = 0;
      });
    }, { passive: true });
  }

  handleRoute();
  requestAnimationFrame(renderLoop);
})();
