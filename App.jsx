import { useState } from "react";

const photo = (id) => `https://images.unsplash.com/photo-${id}?w=480`;

const products = [
  { id: 1, name: "Наушники", price: 24990, image: photo("1505740420928-5e560c06d30e"), available: true },
  { id: 2, name: "Клавиатура", price: 18990, image: photo("1587829741301-dc798b83add3"), available: true },
  { id: 3, name: "Мышь", price: 7990, image: photo("1527814050087-3793815479db"), available: true },
  { id: 4, name: "Монитор", price: 79990, image: photo("1527443224154-c4a3942d3acf"), available: true },
  { id: 5, name: "Геймпад", price: 21990, image: photo("1600080972464-8e5f35f63d08"), available: false },
];

const formatPrice = (price) => `${price.toLocaleString("ru-KZ")} ₸`;

function ProductCard({ name, price, image, available, onAdd }) {
  return (
    <article className="product-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{formatPrice(price)}</p>
      <p>{available ? "В наличии" : "Нет в наличии"}</p>
      <button type="button" onClick={onAdd} disabled={!available}>
        Добавить в корзину
      </button>
    </article>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  function addToCart(product) {
    setCart((previousCart) => [...previousCart, product]);
  }

  return (
    <main className="shop">
      <h1>Магазин техники</h1>

      <section aria-label="Корзина">
        <p>Товаров в корзине: {cart.length}</p>
        <p>Общая стоимость: {formatPrice(total)}</p>
        <button type="button" onClick={() => setCart([])}>
          Очистить корзину
        </button>
      </section>

      <section className="product-grid" aria-label="Товары">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            available={product.available}
            onAdd={() => addToCart(product)}
          />
        ))}
      </section>

      <style>{`
        .shop {
          max-width: 1000px;
          margin: 0 auto;
          padding: 24px;
          font-family: Inter, Arial, sans-serif;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 16px;
          margin-top: 24px;
        }

        .product-card {
          padding: 16px;
          border: 1px solid #a2a9b8;
          border-radius: 12px;
        }

        .product-card img {
          display: block;
          width: 100%;
          height: 150px;
          object-fit: cover;
          border-radius: 8px;
        }
      `}</style>
    </main>
  );
}