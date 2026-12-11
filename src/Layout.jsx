import React, { useEffect, useState } from "react";
import { href } from "./routes";
export const mapURL =
  "https://yandex.ru/maps/?text=" +
  encodeURIComponent("Москва, улица Учебная, дом 1");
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
            <a href="tel:+79000000000">+7 (900) 000-00-00</a>
            <a href={mapURL} target="_blank" rel="noreferrer">
              Москва, ул. Учебная, д. 1 ↗
            </a>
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
