// Builds the page from window.SITE (content.js). Content changes never need edits here.
(function () {
  const site = window.SITE || {};

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const has = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value && String(value).trim()));
  const linkList = (links) =>
    (links || [])
      .filter((l) => l && l.url)
      .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label || l.url)}</a>`)
      .join("");

  document.documentElement.lang = site.lang || "en";
  document.title = site.name ? `${site.name}, portfolio` : "Portfolio";

  document.getElementById("brand").textContent = site.name || "";
  if(document.body.dataset.project) document.getElementById("brand").href="index.html#projects";
  document.getElementById("name").textContent = site.name || "";
  document.getElementById("tagline").textContent = site.tagline || "";

  const meta = [];
  if (has(site.location)) meta.push(`<span>${esc(site.location)}</span>`);
  if (has(site.email)) meta.push(`<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`);
  const heroLinks = linkList(site.links);
  document.getElementById("meta").innerHTML = meta.join("") + heroLinks;

  const sections = [];

  if (!document.body.dataset.project && has(site.about)) {
    sections.push({
      id: "about",
      title: "About",
      html: site.about.map((p) => `<p>${esc(p)}</p>`).join(""),
    });
  }

  if (has(site.projects)) {
    sections.push({
      id: "projects",
      title: "Projects",
      html: site.projects.filter(p => !document.body.dataset.project || p.page === "zbozowa.html")
        .map(
          (p) => `
        <article class="card ${p.page === "airtime.html" ? "research-card" : p.page === "your-lawyer.html" ? "lawyer-card" : p.page === "behind-the-stage.html" ? "marcin-card" : "coffee-card"}">
          ${!document.body.dataset.project && p.page === "airtime.html" ? `<div class="project-preview research-preview"><figure class="project-chart"><h3>PiS share of politicians’ speaking time</h3><div class="chart-row"><div class="chart-label"><span>Fakty (TVN)</span><strong>32%</strong></div><div class="track"><div class="bar" style="width:32%"></div></div></div><div class="chart-row"><div class="chart-label"><span>Wiadomości (TVP1)</span><strong>33%</strong></div><div class="track"><div class="bar" style="width:33%"></div></div></div><div class="chart-row"><div class="chart-label"><span>Wydarzenia (Polsat)</span><strong>42%</strong></div><div class="track"><div class="bar" style="width:42%"></div></div></div><div class="chart-row"><div class="chart-label"><span>Panorama (TVP2)</span><strong>62%</strong></div><div class="track"><div class="bar" style="width:62%"></div></div></div><div class="axis"><span>0%</span><span>50%</span><span>100%</span></div></figure></div>` : !document.body.dataset.project && p.page === "zbozowa.html" ? `<div class="project-preview coffee-preview"><img src="assets/zbozowa-reel.jpg" alt="Igor presenting ZBOŻOWA grain coffee" loading="lazy"></div>` : !document.body.dataset.project && p.page === "your-lawyer.html" ? `<div class="project-preview lawyer-preview" style="background:#242424"><img src="${esc(p.logo)}" alt="Your Lawyer logo" loading="lazy" style="display:block;width:94%;height:94%;object-fit:contain"></div>` : !document.body.dataset.project && p.page === "behind-the-stage.html" ? `<div class="project-preview marcin-preview"><img src="assets/marcin-group.png" alt="Group portrait on a stadium stage" loading="lazy" style="display:block;width:100%;height:100%;object-fit:cover;object-position:center"></div>` : has(p.image) ? `<img class="card-image" src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : ""}
          <div class="card-body">
            <div class="card-head">
              <h3>${has(p.logo) && p.page !== "your-lawyer.html" ? `<img class="logo" src="${esc(p.logo)}" alt="">` : ""}${esc(p.title)}</h3>
              <span class="period">${esc(p.period)}</span>
            </div>
            ${has(p.role) ? `<p class="role">${esc(p.role)}</p>` : ""}
            ${has(p.summary) ? `<p>${esc(!document.body.dataset.project && p.page === "zbozowa.html" ? "A grain coffee brand I co-founded, combining visual identity, packaging design and customer communication." : p.summary)}</p>` : ""}
            
            ${(!p.page || document.body.dataset.project) && has(p.highlights) ? `<ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
            ${has(p.tags) ? `<p class="tags">${(document.body.dataset.project ? p.tags : p.tags.slice(0,2)).map((t) => `<span>${esc(t)}</span>`).join("")}</p>` : ""}
            ${!document.body.dataset.project && p.page ? `<p class="project-cta"><a href="${esc(p.page)}">Explore project →</a></p>` : ""}
            ${(!p.page || document.body.dataset.project) && has(p.gallery) ? `<div class="gallery">${p.gallery
              .filter((g) => g && g.src)
              .map((g) => `<figure><img src="${esc(g.src)}" alt="${esc(g.caption || p.title)}" loading="lazy">${has(g.caption) ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`)
              .join("")}</div>` : ""}
            ${(!p.page || document.body.dataset.project) && has(p.links) ? `<p class="links">${linkList(p.links)}</p>` : ""}
          </div>
        </article>`
        )
        .join(""),
    });
  }

  if (!document.body.dataset.project && site.sport) {
    const s = site.sport;
    const projects = sections.find(section => section.id === "projects");
    if (projects) projects.html += `<article id="sport" class="card sport-card"><div class="project-preview sport-preview"><img src="assets/sport-race.jpg" alt="Sprint race on an outdoor blue track" loading="lazy"></div><div class="card-body"><div class="card-head"><h3>Legia Warsaw</h3><span class="period">${esc(s.period)}</span></div><p class="role">Competitive athletics</p><p>Sprint athlete representing Legia Warsaw at two consecutive Polish Indoor Championships.</p><p class="tags"><span>Athletics</span><span>National competition</span></p><p class="project-cta"><a href="sport.html">Explore project →</a></p></div></article>`;
  }

  if (!document.body.dataset.project && has(site.experience)) {
    sections.push({
      id: "experience",
      title: "Experience",
      html: `<ol class="timeline">${site.experience
        .map(
          (e) => `
        <li>
          <div class="card-head">
            <h3>${esc(e.title)}${has(e.org) ? ` <span class="org">${esc(e.org)}</span>` : ""}</h3>
            <span class="period">${esc(e.period)}</span>
          </div>
          ${has(e.description) ? `<p>${esc(e.description)}</p>` : ""}
        </li>`
        )
        .join("")}</ol>`,
    });
  }

  if (!document.body.dataset.project && (has(site.skills) || has(site.languages))) {
    const skills = (site.skills || [])
      .map((s) => `<div class="skill-group"><h3>${esc(s.group)}</h3><p class="tags">${(s.items || []).map((i) => `<span>${esc(i)}</span>`).join("")}</p></div>`)
      .join("");
    const languages = has(site.languages)
      ? `<div class="skill-group"><h3>Languages</h3><ul class="plain">${site.languages
          .map((l) => `<li><strong>${esc(l.name)}</strong>${has(l.level) ? `, ${esc(l.level)}` : ""}</li>`)
          .join("")}</ul></div>`
      : "";
    sections.push({ id: "skills", title: "Skills", html: `<div class="skills">${skills}${languages}</div>` });
  }

  document.getElementById("sections").innerHTML = sections
    .map((s) => `<section class="section" id="${s.id}"><h2>${s.title}</h2>${s.html}</section>`)
    .join("");
  document.getElementById("nav").innerHTML = sections.map((s) => `<a href="#${s.id}">${s.title}</a>`).join("");

  const footer = [];
  if (has(site.email)) footer.push(`<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`);
  footer.push(`<span>${esc(site.name || "")} ${new Date().getFullYear()}</span>`);
  document.getElementById("footer").innerHTML = footer.join("");
})();
