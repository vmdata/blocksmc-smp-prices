/* BlocksMC SMP item prices — search, filter and sort a static JSON table. */

const PAGE_SIZE = 96;

const els = {
  summary: document.getElementById("summary"),
  search: document.getElementById("search"),
  clear: document.getElementById("clear"),
  count: document.getElementById("count"),
  rows: document.getElementById("rows"),
  table: document.getElementById("results"),
  more: document.getElementById("more"),
  filters: Array.from(document.querySelectorAll('input[name="filter"]')),
  sortButtons: Array.from(document.querySelectorAll(".sort-button")),
};

const state = {
  items: [],
  icons: {},
  query: "",
  filter: "all",
  sortKey: "price",
  sortDir: "desc",
  shown: PAGE_SIZE,
  view: [],
};

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalise(value) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function money(value) {
  return `$${number.format(value)}`;
}

function initials(name) {
  const first = name.trim().charAt(0);
  return first ? first.toUpperCase() : "?";
}

/* ------------------------------------------------------------- filtering */

function matchesQuery(item, query) {
  if (!query) return true;
  return item.searchName.includes(query) || item.searchId.includes(query);
}

function passesFilter(item) {
  if (state.filter === "priced") return item.supported;
  if (state.filter === "unpriced") return !item.supported;
  return true;
}

function compare(a, b) {
  if (state.sortKey === "name") {
    const order = a.name.localeCompare(b.name);
    return state.sortDir === "asc" ? order : -order;
  }
  if (a.worth !== b.worth) {
    const order = a.worth - b.worth;
    return state.sortDir === "asc" ? order : -order;
  }
  return a.name.localeCompare(b.name);
}

function rebuild() {
  const query = normalise(state.query);
  state.view = state.items
    .filter((item) => passesFilter(item) && matchesQuery(item, query))
    .sort(compare);
  state.shown = PAGE_SIZE;
  render();
}

/* -------------------------------------------------------------- rendering */

function iconNode(item) {
  const tile = document.createElement("span");
  tile.className = "tile";

  const icon = state.icons[item.id];
  if (icon) {
    const img = document.createElement("img");
    img.src = icon;
    img.alt = "";
    img.width = 40;
    img.height = 40;
    img.decoding = "async";
    img.loading = "lazy";
    img.addEventListener(
      "error",
      () => {
        img.remove();
        const fallback = document.createElement("span");
        fallback.className = "placeholder";
        fallback.setAttribute("aria-hidden", "true");
        fallback.textContent = initials(item.name);
        tile.append(fallback);
      },
      { once: true },
    );
    tile.append(img);
  } else {
    const fallback = document.createElement("span");
    fallback.className = "placeholder";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = initials(item.name);
    tile.append(fallback);
  }
  return tile;
}

function row(item, index) {
  const tr = document.createElement("tr");

  const rank = document.createElement("td");
  rank.className = "cell-rank";
  rank.textContent = number.format(index + 1);

  const name = document.createElement("th");
  name.scope = "row";
  name.className = "cell-item";
  const line = document.createElement("span");
  line.className = "item-line";
  const label = document.createElement("span");
  label.textContent = item.name;
  line.append(iconNode(item), label);
  name.append(line);

  const price = document.createElement("td");
  price.className = item.supported ? "cell-price" : "cell-price none";
  price.textContent = item.supported ? money(item.worth) : "No price";

  const stack = document.createElement("td");
  stack.className = "cell-stack";
  stack.textContent = item.supported ? money(item.worth * 64) : "—";

  tr.append(rank, name, price, stack);
  return tr;
}

function applySortState() {
  for (const th of els.table.querySelectorAll("thead th[aria-sort]")) {
    th.setAttribute("aria-sort", "none");
  }
  const button = els.table.querySelector(`.sort-button[data-sort="${state.sortKey}"]`);
  if (button) {
    const th = button.closest("th");
    th.setAttribute("aria-sort", state.sortDir === "asc" ? "ascending" : "descending");
  }
}

function render() {
  const slice = state.view.slice(0, state.shown);

  const fragment = document.createDocumentFragment();
  if (slice.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.className = "empty";
    td.colSpan = 4;
    td.textContent = state.query
      ? `No items match “${state.query.trim()}”.`
      : "No items to show with this filter.";
    tr.append(td);
    fragment.append(tr);
  } else {
    slice.forEach((item, index) => fragment.append(row(item, index)));
  }
  els.rows.replaceChildren(fragment);

  const total = state.items.length;
  if (slice.length > 0) {
    els.count.innerHTML =
      `Showing <strong>${number.format(slice.length)}</strong> of ` +
      `<strong>${number.format(state.view.length)}</strong> matching items` +
      (state.view.length === total ? "." : ` (${number.format(total)} in total).`);
  } else {
    els.count.textContent = "No matching items.";
  }

  const remaining = state.view.length - slice.length;
  els.more.hidden = remaining <= 0;
  els.more.textContent = `Show ${number.format(Math.min(remaining, PAGE_SIZE))} more items`;

  els.clear.hidden = state.query.length === 0;
  applySortState();

  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.filter !== "all") params.set("show", state.filter);
  if (!(state.sortKey === "price" && state.sortDir === "desc")) {
    params.set("sort", `${state.sortKey}-${state.sortDir}`);
  }
  const search = params.toString();
  history.replaceState(null, "", search ? `?${search}` : location.pathname);
}

/* ----------------------------------------------------------------- events */

function onQueryChange(value) {
  state.query = value;
  rebuild();
}

els.search.addEventListener("input", (event) => onQueryChange(event.target.value));

els.clear.addEventListener("click", () => {
  els.search.value = "";
  onQueryChange("");
  els.search.focus();
});

for (const radio of els.filters) {
  radio.addEventListener("change", () => {
    if (!radio.checked) return;
    state.filter = radio.value;
    rebuild();
  });
}

for (const button of els.sortButtons) {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
    } else {
      state.sortKey = key;
      state.sortDir = key === "price" ? "desc" : "asc";
    }
    rebuild();
  });
}

els.more.addEventListener("click", () => {
  state.shown += PAGE_SIZE;
  render();
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const typing =
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target.isContentEditable;

  if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    els.search.focus();
    els.search.select();
    return;
  }

  if (event.key === "Escape" && state.query) {
    els.search.value = "";
    onQueryChange("");
  }
});

/* ------------------------------------------------------------------- boot */

function readUrlState() {
  const params = new URLSearchParams(location.search);
  const query = params.get("q") ?? "";
  const show = params.get("show");
  const sort = params.get("sort");

  els.search.value = query;
  state.query = query;

  if (show === "priced" || show === "unpriced" || show === "all") {
    state.filter = show;
    for (const radio of els.filters) radio.checked = radio.value === show;
  }

  if (sort) {
    const [key, dir] = sort.split("-");
    if ((key === "price" || key === "name") && (dir === "asc" || dir === "desc")) {
      state.sortKey = key;
      state.sortDir = dir;
    }
  }
}

async function boot() {
  try {
    const [itemsResponse, iconsResponse] = await Promise.all([
      fetch("items.json"),
      fetch("icons.json"),
    ]);
    if (!itemsResponse.ok) throw new Error(`items.json: ${itemsResponse.status}`);

    const items = await itemsResponse.json();
    state.icons = iconsResponse.ok ? await iconsResponse.json() : {};

    state.items = Object.entries(items).map(([id, entry]) => ({
      id,
      name: entry.name,
      worth: Number(entry.worth) || 0,
      supported: Boolean(entry.supported),
      checked: entry.last_checked,
      searchName: normalise(entry.name),
      searchId: normalise(id.replace(/^minecraft:/, "").replace(/_/g, " ")),
    }));

    const priced = state.items.filter((item) => item.supported).length;
    const checked = state.items[0]?.checked ?? "";
    els.summary.innerHTML =
      `${number.format(state.items.length)} items · ` +
      `${number.format(priced)} with a price · ` +
      `${number.format(state.items.length - priced)} without a price` +
      (checked ? ` · <span class="nowrap">checked ${escapeHtml(checked)}</span>` : "");

    readUrlState();
    rebuild();
  } catch (error) {
    els.summary.textContent =
      "The item list could not be loaded. Please try again, or open items.json directly.";
    els.count.textContent = String(error);
  }
}

boot();
