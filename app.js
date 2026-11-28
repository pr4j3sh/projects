const USER = "pr4j3sh";
const API = `https://api.github.com/users/${USER}/repos?per_page=100&type=owner`;

const grid = document.getElementById("grid");
const stats = document.getElementById("stats");
const search = document.getElementById("search");
const type = document.getElementById("type");
const sort = document.getElementById("sort");

let repos = [];

async function fetchAllRepos() {
  const all = [];
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(`${API}&page=${page}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}: ${res.statusText}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("Unexpected API response");
    all.push(...data);
    if (data.length < 100) break;
  }
  return all;
}

function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });
}

function matches(repo, q) {
  if (!q) return true;
  const hay = [repo.name, repo.description, repo.language, ...(repo.topics || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return hay.includes(q.toLowerCase());
}

function filtered() {
  const q = search.value.trim();
  const t = type.value;
  let list = repos.filter((r) => matches(r, q));
  if (t === "sources") list = list.filter((r) => !r.fork && !r.archived);
  if (t === "forks") list = list.filter((r) => r.fork);
  if (t === "archived") list = list.filter((r) => r.archived);

  const by = sort.value;
  list.sort((a, b) => {
    if (by === "stars") return (b.stargazers_count || 0) - (a.stargazers_count || 0) || a.name.localeCompare(b.name);
    if (by === "name") return a.name.localeCompare(b.name);
    if (by === "created") return new Date(b.created_at) - new Date(a.created_at);
    return new Date(b.updated_at || b.pushed_at || 0) - new Date(a.updated_at || a.pushed_at || 0);
  });
  return list;
}

function card(r) {
  const badges = [];
  if (r.private) badges.push('<span class="badge private">private</span>');
  if (r.fork) badges.push('<span class="badge">fork</span>');
  if (r.archived) badges.push('<span class="badge">archived</span>');
  const desc = r.description ? escapeHtml(r.description) : "No description.";
  const lang = r.language ? `<span class="lang">${escapeHtml(r.language)}</span>` : "<span></span>";
  return `<a class="card" href="${r.html_url}" target="_blank" rel="noreferrer">
    <div class="card-head"><h2>${escapeHtml(r.name)}</h2>${lang}</div>
    ${badges.length ? `<div class="badges">${badges.join("")}</div>` : ""}
    <p class="desc">${desc}</p>
    <div class="meta">
      <span class="stars">${r.stargazers_count || 0}</span>
      <span class="forks">${r.forks_count || 0}</span>
      <span class="updated">${fmtDate(r.updated_at || r.pushed_at)}</span>
    </div>
  </a>`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function render() {
  const list = filtered();
  const total = repos.length;
  const pub = repos.filter((r) => !r.private).length;
  const priv = total - pub;
  stats.textContent = `${list.length} shown / ${total} repos (${pub} public${priv ? `, ${priv} private*` : ""}) · *private repos appear only when API access allows`;
  if (!list.length) {
    grid.innerHTML = `<div class="empty">No repositories match this filter.</div>`;
    return;
  }
  grid.innerHTML = list.map(card).join("");
}

async function main() {
  try {
    repos = await fetchAllRepos();
    render();
  } catch (err) {
    console.error(err);
    grid.innerHTML = `<div class="error">Failed to load repositories. ${escapeHtml(err.message)}<br><small>GitHub API may be rate-limited; try again shortly.</small></div>`;
    stats.textContent = "";
  }
}

search.addEventListener("input", render);
type.addEventListener("change", render);
sort.addEventListener("change", render);
main();
