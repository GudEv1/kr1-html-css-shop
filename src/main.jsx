import ThemeToggle from "./ThemeToggle";
import { Editorial, FeaturePage } from "./Editorial";
import { Footer, ScrollTop, Address, Phone, Breadcrumbs } from "./Layout";
import { href, route, titles } from "./routes";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Card, Collection, Print } from "./Collection";
import Order from "./Order";
import { products, money } from "./products";
import "./style.css";

function Home({ saved, toggle }) {
  const [index, setIndex] = useState(0);
  const p = products[index];
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <i /> Коллекция 2026
          </div>
          <h1>
            Искусство
            <br />в <em>форме</em>
            <br />
            постера.
          </h1>
          <p>
            Авторская графика для дома. 12 постеров в четырёх сериях — от
            строгой геометрии до ботаники.
          </p>
          <a className="button" href={href("catalog")}>
            Смотреть каталог <span>↗</span>
          </a>
        </div>
        <div className={"gallery " + p.id + "-stage"}>
          <div className="framed" key={p.id}>
            <Print product={p} />
          </div>
          <div className="caption">
            <div aria-live="polite">
              <small>
                ЭТЮД {p.year} / {products.length}
              </small>
              <strong>{p.name}</strong>
            </div>
            <div className="arrows">
              {[
                [-1, "Предыдущий", "←"],
                [1, "Следующий", "→"],
              ].map(([step, label, icon]) => (
                <button
                  key={step}
                  aria-label={label + " постер"}
                  onClick={() =>
                    setIndex((index + step + products.length) % products.length)
                  }
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="home-list">
        <div className="section-title">
          <h2>Выбор студии</h2>
          <a href={href("catalog")}>Все постеры ↗</a>
        </div>
        <div className="grid">
          {products.slice(0, 6).map((product) => (
            <Card key={product.id} {...{ product, saved, toggle }} />
          ))}
        </div>
      </section>
    </>
  );
}

function Detail({ product }) {
  return (
    <section>
      <div className="detail">
        <div className={"stage " + product.id + "-stage"}>
          <Print product={product} />
        </div>
        <div>
          <small>Коллекция 2026 / Этюд {product.year}</small>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <dl>
            {Object.entries({
              Серия: product.series,
              Цвет: product.color,
              Формат: "30 × 40 см",
              Бумага: "Матовая, 250 г/м²",
              Комплектация: "Без рамы",
            }).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h2>{money(product.price)}</h2>
          <a className="button" href={href("order", product.id)}>
            Оформить заявку →
          </a>
        </div>
      </div>
    </section>
  );
}

function Contacts() {
  return (
    <section className="narrow">
      <small>Связь со студией</small>
      <h1>Контакты</h1>
      <dl>
        <div>
          <dt>Адрес</dt>
          <dd>
            <Address />
          </dd>
        </div>
        <div>
          <dt>Телефон</dt>
          <dd>
            <Phone />
          </dd>
        </div>
        <div>
          <dt>Почта</dt>
          <dd>
            <a href="mailto:info@shopproject.ru">info@shopproject.ru</a>
          </dd>
        </div>
      </dl>
      <a className="button" href={href("order")}>
        Задать вопрос →
      </a>
    </section>
  );
}

function readSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem("forma-favorites") || "[]");
    return products
      .map((p) => p.id)
      .filter((id) => Array.isArray(ids) && ids.includes(id));
  } catch {
    return [];
  }
}

function App() {
  const [[page, id], setRoute] = useState(route);
  const [saved, setSaved] = useState(readSaved);

  useEffect(() => {
    const navigate = () => {
      setRoute(route());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("forma-favorites", JSON.stringify(saved));
    } catch {
      /* Избранное остаётся доступным в текущем сеансе. */
    }
  }, [saved]);
  const toggle = (id) =>
    setSaved((list) =>
      list.includes(id) ? list.filter((item) => item !== id) : [...list, id],
    );
  const p =
    page === "product" && !id
      ? products[0]
      : products.find((item) => item.id === id);
  useEffect(() => {
    document.title =
      (page === "product" && p
        ? p.name
        : titles[page || "index"] || "Страница") + " — Форма";
  }, [page, p]);
  const screens = {
    studio: <FeaturePage />,
    guide: <FeaturePage guide />,
    "": <Home {...{ saved, toggle }} />,
    catalog: <Collection key="all" {...{ saved, toggle }} />,
    favorites: <Collection key="saved" {...{ saved, toggle }} favorites />,
    product: (p || !id) && <Detail product={p || products[0]} />,
    order: <Order key={id} initialId={p?.id} />,
    contacts: <Contacts />,
  };
  return (
    <>
      <header>
        <div className="shell bar">
          <a
            className="brand"
            href={href("index")}
            aria-label="Форма — главная"
          >
            <i />
            форма<span>.</span>
          </a>
          <nav aria-label="Главное меню">
            {[
              ["", "Главная"],
              ["catalog", "Каталог"],
              ["studio", "Студия"],
              ["guide", "Гид"],
              ["contacts", "Контакты"],
            ].map(([url, title]) => (
              <a
                key={url}
                href={href(url || "index")}
                aria-current={page === url ? "page" : undefined}
              >
                {title}
              </a>
            ))}
          </nav>
          <div className="actions">
            <a
              className="fav-link"
              href={href("favorites")}
              aria-label={"Избранное: " + saved.length}
            >
              ♡ <span>Избранное</span> ({saved.length})
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="shell" key={page}>
        {page !== "order" && <Breadcrumbs page={page} product={p} />}
        {screens[page] || (
          <section>
            <h1>Страница не найдена</h1>
            <a href={href("catalog")}>Перейти в каталог →</a>
          </section>
        )}
        {screens[page] && (
          <Editorial
            key={page + (id || "")}
            page={page || "index"}
            initialId={id}
          />
        )}
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
