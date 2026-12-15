import { href } from "./routes";
import React, { useState } from "react";
import { products, money } from "./products";

export function Print({ product }) {
  return (
    <div className={"print " + product.id} aria-hidden="true">
      <div className="print-meta">
        <span>ФОРМА / GRAPHIC STUDIES</span>
        <span>2026</span>
      </div>
      <div className="motif">
        <i />
        <b />
      </div>
      <div className="print-title">{product.title}</div>
      <div className="print-meta">
        <span>COLOR STUDY</span>
        <span>PLATE {product.year}</span>
      </div>
    </div>
  );
}

export function Card({ product, saved, toggle }) {
  return (
    <article className="card">
      <div className={"stage " + product.id + "-stage"}>
        <a
          href={href("product", product.id)}
          aria-label={"Открыть постер «" + product.name + "»"}
        >
          <Print product={product} />
        </a>
        <button
          className="heart"
          aria-label={"Избранное — " + product.name}
          aria-pressed={saved.includes(product.id)}
          onClick={() => toggle(product.id)}
        >
          {saved.includes(product.id) ? "♥" : "♡"}
        </button>
      </div>
      <div className="card-line">
        <h3>
          <a href={href("product", product.id)}>{product.name}</a>
        </h3>
        <span>{money(product.price)}</span>
      </div>
      <small>{product.series} · 30 × 40 см</small>
    </article>
  );
}

export function Collection({ saved, toggle, favorites }) {
  const [query, setQuery] = useState("");
  const [series, setSeries] = useState("Все");
  const [sort, setSort] = useState("default");
  const [ceiling, setCeiling] = useState("");
  const items = products.filter(
    (p) =>
      (!favorites || saved.includes(p.id)) &&
      p.name
        .toLocaleLowerCase("ru")
        .includes(query.trim().toLocaleLowerCase("ru")) &&
      (series === "Все" || series === p.series) &&
      (!ceiling || p.price <= Number(ceiling)),
  );
  if (sort !== "default")
    items.sort((a, b) =>
      sort === "asc" ? a.price - b.price : b.price - a.price,
    );
  return (
    <section>
      <h1>{favorites ? "Избранное" : "Каталог постеров"}</h1>
      <div className="filters">
        <label>
          Поиск
          <input
            type="search"
            placeholder="Название постера"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          Серия
          <select value={series} onChange={(e) => setSeries(e.target.value)}>
            {["Все", ...new Set(products.map((product) => product.series))].map(
              (v) => (
                <option key={v}>{v}</option>
              ),
            )}
          </select>
        </label>
        <label>
          Цена до, ₽
          <input
            type="number"
            min="0"
            placeholder="Любая"
            value={ceiling}
            onChange={(e) => setCeiling(e.target.value)}
          />
        </label>
        <label>
          Порядок
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">По коллекции</option>
            <option value="asc">Сначала дешевле</option>
            <option value="desc">Сначала дороже</option>
          </select>
        </label>
      </div>
      {items.length ? (
        <div className="grid">
          {items.map((p) => (
            <Card key={p.id} product={p} saved={saved} toggle={toggle} />
          ))}
        </div>
      ) : (
        <p role="status">
          {favorites && !saved.length
            ? "Пока пусто. Нажми сердечко на постере, чтобы сохранить его здесь."
            : "Нет подходящих постеров. Попробуй другую серию или цену."}
        </p>
      )}
    </section>
  );
}
