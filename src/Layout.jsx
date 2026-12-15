import React, { useEffect, useState } from "react";
import { href, titles } from "./routes";
const mapURL =
  "https://yandex.ru/maps/?text=" +
  encodeURIComponent("Москва, улица Учебная, дом 1");
export function Phone() {
  return (
    <span className="phone" title="Демонстрационный номер">
      +7 (495) 284-63-17
    </span>
  );
}

export function Address() {
  return (
    <a className="address" href={mapURL} target="_blank" rel="noreferrer">
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.7" />
      </svg>
      Москва, ул. Учебная, д. 1 ↗
    </a>
  );
}

export function Breadcrumbs({ page, product }) {
  if (!page) return null;
  const links = [[href(), titles.index]];
  if (page === "product" || (page === "order" && product)) {
    links.push([href("catalog"), titles.catalog]);
  }
  if (page === "order" && product) {
    links.push([href("product", product.id), product.name]);
  }
  const current = page === "product" ? product?.name : titles[page];
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <ol>
        {links.map(([url, label]) => (
          <li key={url}>
            <a href={url}>{label}</a>
          </li>
        ))}
        <li aria-current="page">{current || "Страница не найдена"}</li>
      </ol>
    </nav>
  );
}

export function Footer() {
  const share = encodeURIComponent(
    "https://gudev1.github.io/kr1-html-css-shop/",
  );
  return (
    <footer>
      <div className="shell">
        <div className="foot-grid">
          <div>
            <a className="brand" href={href()}>
              форма.
            </a>
            <p>
              Студия графических постеров.
              <br />
              Цвет, бумага и геометрия.
            </p>
          </div>
          <div>
            <h2>Магазин</h2>
            {[
              ["catalog", "Каталог"],
              ["studio", "Студия"],
              ["guide", "Гид по постерам"],
              ["order", "Оформить заявку"],
            ].map(([p, label]) => (
              <a key={p} href={href(p)}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h2>Контакты</h2>
            <a href="mailto:info@shopproject.ru">info@shopproject.ru</a>
            <Phone />
            <Address />
          </div>
          <div>
            <h2>Поделиться коллекцией</h2>
            <a
              href={"https://t.me/share/url?url=" + share}
              target="_blank"
              rel="noreferrer"
            >
              Telegram ↗
            </a>
            <a
              href={"https://vk.com/share.php?url=" + share}
              target="_blank"
              rel="noreferrer"
            >
              ВКонтакте ↗
            </a>
          </div>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} Форма. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
export function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    visible && (
      <button
        className="scroll-top"
        aria-label="Наверх"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          })
        }
      >
        ↑
      </button>
    )
  );
}
