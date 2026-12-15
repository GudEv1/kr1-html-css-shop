export const titles = {
  index: "Главная",
  catalog: "Каталог",
  product: "Постер",
  order: "Оформление заявки",
  contacts: "Контакты",
  favorites: "Избранное",
  studio: "Студия",
  guide: "Гид по постерам",
};
export function href(page = "index", id) {
  if (location.protocol === "file:" || location.pathname.endsWith("/demo.html"))
    return (
      "./demo.html#/" + (page === "index" ? "" : page) + (id ? "/" + id : "")
    );
  return "./" + page + ".html" + (id ? "?id=" + encodeURIComponent(id) : "");
}
export function route() {
  if (location.hash.startsWith("#/")) {
    const [page, id] = location.hash.slice(2).split("/");
    return [page === "index" ? "" : page, id];
  }
  const file = location.pathname
    .split("/")
    .pop()
    .replace(/\.html$/, "");
  return [
    ["", "index", "demo"].includes(file) ? "" : file,
    new URLSearchParams(location.search).get("id"),
  ];
}
