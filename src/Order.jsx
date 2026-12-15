import { Breadcrumbs } from "./Layout";
import { href } from "./routes";
import React, { useState } from "react";
import { products, money } from "./products";

export default function Order({ initialId }) {
  const [id, setId] = useState(initialId || products[0].id);
  const [quantity, setQuantity] = useState("1");
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);
  const product = products.find((p) => p.id === id) || products[0];
  const total = money(product.price * Number(quantity));
  const path = <Breadcrumbs page="order" product={product} />;
  if (done)
    return (
      <>
        {" "}
        {path}
        <section className="narrow">
          <h1>Заявка оформлена</h1>
          <p role="status">
            {name}, твой выбор — «{product.name}», {quantity} шт. на {total}.
            Это учебная заявка, данные остались в браузере.
          </p>
          <a className="button" href={href("catalog")}>
            В каталог →
          </a>
        </section>
      </>
    );
  return (
    <>
      {" "}
      {path}
      <section>
        <h1>Оформление заявки</h1>
        <form
          className="order"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <div>
            <h2>Твой постер</h2>
            <label>
              Постер
              <select value={id} onChange={(e) => setId(e.target.value)}>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Количество
              <input
                required
                type="number"
                min="1"
                max="99"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </label>
            <p className="total">
              Итого <strong>{total}</strong>
            </p>
          </div>
          <div>
            <h2>Контактные данные</h2>
            <label>
              Имя
              <input
                required
                autoComplete="given-name"
                pattern=".*\S.*"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              Электронная почта
              <input type="email" required autoComplete="email" />
            </label>
            <label>
              Телефон
              <input
                type="tel"
                required
                autoComplete="tel"
                pattern="[+0-9\s\(\)\-]{7,20}"
              />
            </label>
            <label>
              Тема
              <select>
                <option>Заказ постера</option>
                <option>Консультация</option>
                <option>Доставка</option>
              </select>
            </label>
            <label>
              Желаемая дата
              <input type="date" />
            </label>
            <label>
              Комментарий
              <textarea rows="2" />
            </label>
            <label className="check">
              <input type="checkbox" required /> Согласна / согласен на
              обработку данных
            </label>
            <button className="button">Оформить заявку →</button>
          </div>
        </form>
      </section>
    </>
  );
}
