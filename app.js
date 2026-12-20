/*
  ODK-FEST — gedeelde code voor alle pagina's.
  Vult de header, footer en de inhoud van elke pagina vanuit content.js.
  Normaal hoef je hier niets aan te veranderen.
*/
{
  const S = SITE;
  const page = document.body.dataset.page;
  const $ = id => document.getElementById(id);
  const all = sel => document.querySelectorAll(sel);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const maanden = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
  const datum = d => { const [y, m, dd] = d.split("-").map(Number); return `${dd} ${maanden[m - 1]} ${y}`; };
  const dagNaam = id => (S.dagen.find(d => d.id === id) || {}).naam || "";
  // Tekst veilig maken en e-mailadressen klikbaar maken
  const txt = s => esc(s).replace(/[\w.+-]+@[\w-]+\.[\w.]+\w/g, m => `<a href="mailto:${m}">${m}</a>`);

  // ---------- Header & footer (op elke pagina hetzelfde) ----------
  const menu = [
    ["home", "index.html", "Home"],
    ["artiesten", "artiesten.html", "Artiesten"],
    ["locatie", "locatie.html", "Locatie"],
    ["partners", "partners.html", "Partners"],
    ["faq", "faq.html", "FAQ"]
  ];
  $("top").innerHTML = `
    <a class="logo" href="index.html"><img src="img/logo-yellow.png" alt="" width="36" height="37">ODK-FEST</a>
    <nav class="scroll" aria-label="Hoofdmenu">
      ${menu.map(([id, href, label]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
    <a class="btn small ticket-btn" href="#">Tickets</a>`;

  // Gele balk bovenaan (SITE.banner)
  if (S.banner && S.banner.tekst) {
    // De tekst loopt als lichtkrant van rechts naar links; twee identieke helften = naadloze lus.
    const B = S.banner, extern = /^https?:/.test(B.link || "");
    const label = B.link ? `${B.tekst} ${B.linkLabel || "Lees meer"}` : B.tekst;
    const item = `<span class="banner-item">${esc(B.tekst)}${B.link ? ` <strong>${esc(B.linkLabel || "Lees meer")} →</strong>` : ""}</span>`;
    const half = `<span class="banner-half">${item.repeat(6)}</span>`;
    const inner = `<span class="banner-track" aria-hidden="true">${half}${half}</span>`;
    $("top").insertAdjacentHTML("beforebegin", B.link
      ? `<a class="banner" href="${esc(B.link)}" aria-label="${esc(label)}"${extern ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>`
      : `<p class="banner" aria-label="${esc(label)}" role="note">${inner}</p>`);
    // De balk blijft bovenaan plakken; de menubalk schuift er net onder (--banner-h).
    const bar = $("top").previousElementSibling;
    const zetHoogte = () => document.documentElement.style.setProperty("--banner-h", bar.offsetHeight + "px");
    zetHoogte();
    new ResizeObserver(zetHoogte).observe(bar);
  }

  $("foot").innerHTML = `
    <div class="wrap foot-grid">
      <div>
        <p class="logo big"><img src="img/logo-yellow.png" alt="" width="64" height="65">ODK-FEST</p>
        <p>Overdreven Kitsch · <span class="plaats"></span></p>
      </div>
      <div>
        <h3>Volg ons</h3>
        <p class="socials">${S.socials.map(s => ext(s.url, s.naam)).join("")}</p>
      </div>
      <div>
        <h3>Contact</h3>
        <p><a class="mail" href="#"></a></p>
      </div>
    </div>`;

  // ---------- Gedeelde gegevens ----------
  all(".editie").forEach(e => (e.textContent = S.editie));
  all(".plaats").forEach(e => (e.textContent = S.plaats));
  all(".thema").forEach(e => { if (S.thema) e.textContent = S.thema; else e.remove(); });
  if (S.data) all(".data").forEach(e => (e.textContent = S.data));
  all(".mail").forEach(a => { a.href = `mailto:${S.email}`; a.textContent = S.email; });
  all(".sample").forEach(e => { if (S.voorbeeld) e.textContent = "Voorbeeldinhoud: de artiesten en het nieuws van 2026."; else e.remove(); });

  all(".ticket-btn").forEach(b => {
    if (S.ticketUrl) {
      b.href = S.ticketUrl; b.target = "_blank"; b.rel = "noopener";
      if (b.classList.contains("main")) b.textContent = "Bestel je tickets";
    } else {
      b.classList.add("off");
      b.removeAttribute("href");
      b.setAttribute("aria-disabled", "true");
      b.title = "Ticketverkoop start binnenkort";
    }
  });

  // Foto of kleurvlak met beginletter
  const tints = ["#ff0080", "#0a9e94", "#ffb627", "#3a0a20", "#e8174f"];
  const pic = (a, i) => a.foto
    ? `<img class="pic" src="${esc(a.foto)}" alt="${esc(a.naam)}" loading="lazy">`
    : `<div class="pic blank" style="background:${tints[i % tints.length]}" aria-hidden="true">${esc(a.naam.replace(/^(DJ|The)\s+/i, "").charAt(0))}</div>`;

  // ---------- Home ----------
  if (page === "home") {
    // Artiesten met dezelfde aankondigingsdatum worden één nieuwsbericht
    const groepen = {};
    S.artiesten.forEach(a => { if (a.aangekondigd) (groepen[a.aangekondigd] ||= []).push(a); });
    const labels = { artiest: "Nieuwe artiest", locatie: "Locatie", partner: "Partner in de kijker", tickets: "Tickets", algemeen: "Nieuws" };
    const chip = t => `<span class="chip chip-${esc(t)}">${esc(labels[t] || labels.algemeen)}</span>`;
    const items = [
      ...Object.entries(groepen).map(([d, lijst]) => ({ datum: d, artiesten: lijst })),
      ...S.partners.filter(p => p.aangekondigd).map(p => ({ datum: p.aangekondigd, partner: p })),
      ...S.nieuws.map(n => ({ ...n }))
    ].sort((a, b) => b.datum.localeCompare(a.datum)).slice(0, 6);

    if (!items.length) {
      $("news").innerHTML = `<div class="empty"><p>De eerste nieuwtjes voor ${esc(S.editie)} komen eraan. Volg ons op ${S.socials.slice(0, 2).map(s => ext(s.url, s.naam)).join(" of ")} om niets te missen.</p></div>`;
    } else $("news").innerHTML = items.map((n, i) => {
      if (n.partner) {
        const p = n.partner;
        return `
        <article class="post">
          ${p.logo ? `<img class="pic wide logo-pic" src="${esc(p.logo)}" alt="${esc(p.naam)}" loading="lazy">` : ""}
          ${chip("partner")}
          <time datetime="${esc(n.datum)}">${esc(datum(n.datum))}</time>
          <h3>${esc(p.naam)}</h3>
          ${p.intro ? `<p>${esc(p.intro)}</p>` : ""}
          <a class="post-link" href="partners.html">Alle partners</a>
        </article>`;
      }
      if (!n.artiesten) return `
        <article class="post">
          ${n.foto ? `<img class="pic wide" src="${esc(n.foto)}" alt="" loading="lazy">` : ""}
          ${chip(n.type)}
          <time datetime="${esc(n.datum)}">${esc(datum(n.datum))}</time>
          <h3>${esc(n.titel)}</h3>
          <p>${esc(n.tekst)}</p>
          ${n.link ? `<a class="post-link" href="${esc(n.link)}">${esc(n.linkLabel || "Lees meer")}</a>` : ""}
        </article>`;
      const een = n.artiesten.length === 1 ? n.artiesten[0] : null;
      return `
        <article class="post artist-post">
          ${een ? pic(een, i) : ""}
          ${chip("artiest")}
          <time datetime="${esc(n.datum)}">${esc(datum(n.datum))}</time>
          <h3>${een ? `Nieuw op ODK: ${esc(een.naam)}` : `${n.artiesten.length} nieuwe namen`}</h3>
          ${een && een.intro ? `<p>${esc(een.intro)}</p>` : ""}
          <p class="names">${n.artiesten.map(a => `<a href="artiesten.html#${slug(a.naam)}">${esc(a.naam)}</a>`).join("")}</p>
        </article>`;
    }).join("");

    $("over").innerHTML = `
      <div class="over-text">
        <h2>Overdreven Kitsch</h2>
        ${S.over.map(p => `<p>${esc(p)}</p>`).join("")}
      </div>
      ${S.quote ? `<figure class="quote">
        <blockquote>${esc(S.quote.tekst)}</blockquote>
        <figcaption>${esc(S.quote.wie)}</figcaption>
      </figure>` : ""}`;
    $("sfeer").innerHTML = S.sfeer.map(f => `<img src="${esc(f.foto)}" alt="${esc(f.alt)}" loading="lazy">`).join("");

    $("eds").innerHTML = S.edities.map(e => `
      <article class="ed">
        <p class="year">${esc(e.jaar)}</p>
        <p class="name">${esc(e.naam)}</p>
        <div class="links">${e.links.map(l => ext(l.url, l.label)).join("")}</div>
      </article>`).join("");

    // Illustratie
    const NS = "http://www.w3.org/2000/svg";
    const add = (g, tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); $(g).appendChild(el); };
    for (let i = 0; i < 18; i++) {
      const a1 = (i / 18) * Math.PI * 2, a2 = a1 + Math.PI / 36, R = 420, cx = 250, cy = 165;
      add("rays", "polygon", { points: `${cx},${cy} ${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)} ${cx + R * Math.cos(a2)},${cy + R * Math.sin(a2)}` });
    }
    for (let x = 95, i = 0; x < 405; x += 31, i++) if (i % 2 === 0) add("stripes", "rect", { x, y: 340, width: 31, height: 105 });
    for (let y = 70; y < 270; y += 18) add("tiles", "line", { x1: 140, y1: y, x2: 360, y2: y });
    for (let k = -5; k <= 5; k++) add("tiles", "ellipse", { cx: 250, cy: 165, rx: Math.abs(k) * 21 || 0.5, ry: 105 });
    [[215, 120, 6], [290, 105, 4], [200, 200, 3.5], [310, 190, 5], [255, 145, 3]].forEach(([cx, cy, r], i) =>
      add("glints", "circle", { cx, cy, r, style: `animation-delay:${i * 0.45}s` }));
    const cols = ["#ffd600", "#2fd3c7", "#ffffff", "#3a0a20"];
    [[40, 60], [460, 40], [30, 250], [470, 210], [120, 300], [380, 290], [60, 400], [140, 30], [360, 20], [20, 150]].forEach(([x, y], i) =>
      add("confetti", "rect", { x, y, width: 12, height: 6, rx: 2, fill: cols[i % 4], transform: `rotate(${(i * 37) % 90} ${x} ${y})` }));
  }

  // ---------- Artiesten ----------
  if (page === "artiesten") {
    let n = 0;
    $("artists").innerHTML = S.dagen.map(d => {
      const lijst = S.artiesten.filter(a => a.dag === d.id).sort((a, b) => !!b.headliner - !!a.headliner);
      if (!lijst.length) return "";
      return `
        <section class="day-block" data-dag="${esc(d.id)}">
          <h2>${esc(d.naam)}</h2>
          <div class="artist-grid">
            ${lijst.map(a => `
              <article class="artist${a.headliner ? " headliner" : ""}" id="${slug(a.naam)}">
                ${pic(a, n++)}
                <div class="artist-body">
                  <h3>${esc(a.naam)}</h3>
                  ${a.intro ? `<p>${esc(a.intro)}</p>` : ""}
                </div>
              </article>`).join("")}
          </div>
        </section>`;
    }).join("") || `<div class="empty"><p>De eerste namen voor ${esc(S.editie)} maken we binnenkort bekend. Volg ons op ${S.socials.slice(0, 2).map(s => ext(s.url, s.naam)).join(" of ")} om het als eerste te weten.</p></div>`;

    const opts = S.artiesten.length ? [{ id: "", naam: "Alle dagen" }, ...S.dagen] : [];
    $("filters").innerHTML = opts.map(o => `<button type="button" data-dag="${esc(o.id)}" aria-pressed="${o.id === ""}">${esc(o.naam)}</button>`).join("");
    $("filters").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      all("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
      all(".day-block").forEach(s => (s.hidden = b.dataset.dag && s.dataset.dag !== b.dataset.dag));
    });
  }

  // ---------- Locatie ----------
  if (page === "locatie") {
    const L = S.locatie;
    if (L.bekend) {
      $("loc-text").textContent = L.tekst;
      $("loc-card").innerHTML = `
        <p class="pin-big">${esc(L.naam)}</p>
        <p>${esc(L.adres)}</p>
        ${L.navigeer ? `<p class="pin-hint">Navigeer naar: <strong>${esc(L.navigeer)}</strong></p>` : ""}`;
      if (L.mapsUrl) Object.assign($("maps"), { href: L.mapsUrl, target: "_blank", rel: "noopener" });
      else $("maps").remove();
    } else {
      $("loc-text").innerHTML = `De locatie van ODK-FEST ${esc(S.editie)} maken we binnenkort bekend. Volg ons op ${S.socials.slice(0, 2).map(s => ext(s.url, s.naam)).join(" of ")} om het als eerste te weten.`;
      $("loc-card").innerHTML = `
        <p class="pin-big">Nog even geduld…</p>
        <p>Ergens in <span>${esc(S.plaats)}</span>. Meer verklappen we nog niet.</p>`;
      $("maps").remove();
    }
  }

  // ---------- Partners ----------
  if (page === "partners") {
    $("partner-list").innerHTML = S.partners.length
      ? S.partners.map(p => {
          const inner = p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.naam)}">` : esc(p.naam);
          return p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${inner}</a>` : `<span>${inner}</span>`;
        }).join("")
      : `<p class="note">Onze partners voor ${esc(S.editie)} maken we binnenkort bekend.</p>`;
    const sb = $("sponsor-btn");
    if (S.sponsordossierUrl) Object.assign(sb, { href: S.sponsordossierUrl, target: "_blank", rel: "noopener", textContent: "Download het sponsordossier" });
    else sb.href = `mailto:${S.email}?subject=${encodeURIComponent("Sponsordossier ODK-FEST " + S.editie)}`;
  }

  // ---------- FAQ ----------
  if (page === "faq") {
    $("faq-nav").innerHTML = S.faq.map(c => `<a href="#${slug(c.categorie)}">${esc(c.categorie)}</a>`).join("") +
      (S.huisregels.length ? `<a href="#huisregels">Huisregels</a>` : "");
    $("faq-list").innerHTML = S.faq.length
      ? S.faq.map(c => `
        <section class="faq-cat" id="${slug(c.categorie)}">
          <h2>${esc(c.categorie)}</h2>
          ${c.vragen.map(f => `<details><summary>${esc(f.vraag)}</summary><p>${txt(f.antwoord)}</p></details>`).join("")}
        </section>`).join("")
      : `<p class="note">De veelgestelde vragen voor ${esc(S.editie)} volgen binnenkort.</p>`;
    $("rules").innerHTML = S.huisregels.length
      ? S.huisregels.map((h, i) => `
        <article class="rule-card">
          <h3><span>${i + 1}</span>${esc(h.titel)}</h3>
          <ul>${h.regels.map(r => `<li>${txt(r)}</li>`).join("")}</ul>
        </article>`).join("")
      : `<p class="note">De huisregels voor ${esc(S.editie)} volgen binnenkort.</p>`;
  }
}
