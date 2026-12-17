const views = {
  "crm-lead-routing": [
    "Lead routing",
    "Territory assignment",
    "#ecb1ff",
    "Leads",
    "Follow each request to a rep and check how duplicates are handled.",
  ],
};
function instrument(p, k, selected = -1) {
  const [title, label, a] = views[p.slug],
    st = {},
    rs = p.rows,
    results = rs.map((r) => p.f(r, k, st)),
    ink = "#e7eef6",
    muted = "#9aafbf",
    tone = (i) =>
      ({ auto: a, block: "#ff918c", review: "#ffd887" })[results[i].r];
  const text = (x, y, t, c = ink, z = 13, anchor = "start") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${z}" fill="${c}">${t}</text>`,
    line = (x, y, u, v, c = muted, w = 1, d = "") =>
      `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`,
    box = (x, y, w, h, c = a, r = 4) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
    dot = (x, y, r, c = a) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    each = (f) =>
      rs
        .map((r, i) => {
          let y = 30 + 34 * i;
          return `<g data-point="${i}" opacity="${selected < 0 || i === selected ? 1 : 0.54}">${f(r, i, y)}</g>`;
        })
        .join(""),
    arc = (x, y, v, r = 25) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${a}" stroke-width="6" transform="rotate(-90 ${x} ${y})" pathLength="100" stroke-dasharray="${v} 100"/>`;
  let art = "";

  art =
    each(
      (r, i, y) =>
        `<path d="M83 96 C150 96,132 ${y},195 ${y}" fill="none" stroke="${tone(i)}" stroke-width="2"/>` +
        dot(195, y, 4, tone(i)) +
        text(
          208,
          y + 4,
          p.slug.startsWith("crm")
            ? r.id + " · " + (r.g || (r.stop ? "Opt out" : "No region"))
            : [
                "Research",
                "$640 payment",
                "$30 renewal",
                "Consent check",
                "Resume research",
              ][i],
        ),
    ) +
    dot(65, 96, 43, "#ffffff14") +
    dot(65, 96, 36, "#27253d") +
    text(
      65,
      101,
      p.slug.startsWith("crm") ? "Router" : "Lead",
      a,
      15,
      "middle",
    );
  return `<svg viewBox="0 0 380 194" role="img" aria-label="${label}">${art}</svg>`;
}
