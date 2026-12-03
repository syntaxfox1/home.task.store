import { useMemo, useState } from "react"

const categories = [
  { id: "Все товары", label: "Все товары", icon: "▦" },
  { id: "Мыши", label: "Мыши", icon: "◉" },
  { id: "Клавиатуры", label: "Клавиатуры", icon: "⌨" },
  { id: "Наушники", label: "Наушники", icon: "◖" },
  { id: "Мониторы", label: "Мониторы", icon: "▤" },
  { id: "Микрофоны", label: "Микрофоны", icon: "♬" },
  { id: "Веб-камеры", label: "Веб-камеры", icon: "▣" },
  { id: "Коврики", label: "Коврики", icon: "▰" },
]

const products = [
  { id: "mouse-1", name: "Logitech G PRO X SUPERLIGHT 2", brand: "LOGITECH", category: "Мыши", price: 79990, oldPrice: 89990, badge: "ХИТ ПРОДАЖ", image: "photo-1527814050087-3793815479db", imagePosition: "center", tone: "mint", note: "60 г · HERO 2 · до 95 часов" },
  { id: "mouse-2", name: "Razer Basilisk V3", brand: "RAZER", category: "Мыши", price: 34990, badge: "В НАЛИЧИИ", image: "photo-1615663245857-ac93bb7c39e7", imagePosition: "center", tone: "green", note: "26K DPI · 11 программируемых кнопок" },
  { id: "keyboard-1", name: "SteelSeries Apex Pro TKL", brand: "STEELSERIES", category: "Клавиатуры", price: 119990, badge: "ВЫБОР ПРО", image: "photo-1587829741301-dc798b83add3", imagePosition: "center", tone: "purple", note: "TKL · регулируемое срабатывание" },
  { id: "keyboard-2", name: "MCHOSE K87 Pro", brand: "MCHOSE", category: "Клавиатуры", price: 42990, badge: "НОВИНКА", image: "photo-1595225476474-87563907a212", imagePosition: "center", tone: "blue", note: "Механическая · tri-mode подключение" },
  { id: "keyboard-3", name: "AULA F75", brand: "AULA", category: "Клавиатуры", price: 38990, badge: "ПОПУЛЯРНОЕ", image: "photo-1595044426077-d36d9236d54a", imagePosition: "center", tone: "orange", note: "75% · горячая замена переключателей" },
  { id: "keyboard-4", name: "Wooting 60HE+", brand: "WOOTING", category: "Клавиатуры", price: 104990, badge: "ВЫБОР ПРО", image: "photo-1587829741301-dc798b83add3", imagePosition: "center", tone: "purple", note: "60% · Rapid Trigger · Hall Effect" },
  { id: "headphones-1", name: "HyperX Cloud III", brand: "HYPERX", category: "Наушники", price: 54990, badge: "ХИТ ПРОДАЖ", image: "photo-1505740420928-5e560c06d30e", imagePosition: "center", tone: "red", note: "DTS Headphone:X · съёмный микрофон" },
  { id: "headphones-2", name: "Apple AirPods Max", brand: "APPLE", category: "Наушники", price: 289990, badge: "ПРЕМИУМ", image: "photo-1546435770-a3e426bf472b", imagePosition: "center", tone: "blue", note: "Активное шумоподавление · пространственное аудио" },
  { id: "monitor-1", name: "Samsung Odyssey OLED G9", brand: "SAMSUNG", category: "Мониторы", price: 899990, badge: "ПРЕМИУМ", image: "photo-1527443224154-c4a3942d3acf", imagePosition: "center", tone: "purple", note: "49″ OLED · ультраширокий формат" },
  { id: "monitor-2", name: "ASUS ROG Swift OLED", brand: "ASUS ROG", category: "Мониторы", price: 749990, badge: "ВЫБОР ПРО", image: "photo-1593640408182-31c70c8268f5", imagePosition: "center", tone: "red", note: "OLED · высокая частота обновления" },
  { id: "monitor-3", name: "Dell UltraSharp U2723QE", brand: "DELL", category: "Мониторы", price: 329990, badge: "ДЛЯ РАБОТЫ", image: "photo-1527443224154-c4a3942d3acf", imagePosition: "center", tone: "blue", note: "27″ 4K · IPS Black · USB-C" },
  { id: "monitor-4", name: "LG UltraWide 34″", brand: "LG", category: "Мониторы", price: 319990, badge: "ШИРОКИЙ ФОРМАТ", image: "photo-1593640408182-31c70c8268f5", imagePosition: "center", tone: "orange", note: "34″ · UltraWide · для работы и игр" },
  { id: "mic-1", name: "Shure SM7B", brand: "SHURE", category: "Микрофоны", price: 249990, badge: "СТУДИЙНЫЙ КЛАСС", image: "photo-1590602847861-f357a9332bbc", imagePosition: "center", tone: "blue", note: "Динамический XLR · вещательный звук" },
  { id: "mic-2", name: "HyperX QuadCast 2", brand: "HYPERX", category: "Микрофоны", price: 79990, badge: "НОВИНКА", image: "photo-1590602847861-f357a9332bbc", imagePosition: "center", tone: "red", note: "USB · 4 диаграммы направленности" },
  { id: "camera-1", name: "Logitech Brio 4K", brand: "LOGITECH", category: "Веб-камеры", price: 99990, badge: "4K", image: "photo-1587825140708-dfaf72ae4b04", imagePosition: "center", tone: "mint", note: "4K UHD · автофокус · Windows Hello" },
  { id: "camera-2", name: "Elgato Facecam Pro", brand: "ELGATO", category: "Веб-камеры", price: 219990, badge: "ДЛЯ СТРИМА", image: "photo-1587825140708-dfaf72ae4b04", imagePosition: "center", tone: "blue", note: "4K60 · фиксированный фокус" },
  { id: "mat-1", name: "SteelSeries QcK Large", brand: "STEELSERIES", category: "Коврики", price: 14990, badge: "КЛАССИКА", image: "photo-1612287230202-1ff1d85d1bdf", imagePosition: "center", tone: "mint", note: "Тканевая поверхность · нескользящая основа" },
  { id: "mat-2", name: "Razer Firefly V2", brand: "RAZER", category: "Коврики", price: 34990, badge: "RGB", image: "photo-1612287230202-1ff1d85d1bdf", imagePosition: "center", tone: "green", note: "Жёсткая поверхность · RGB-подсветка" },
]

const proPlayers = [
  {
    nickname: "donk",
    image: "https://img-cdn.hltv.org/playerbodyshot/xVbHhluSLk5eWQqcYL-bBY.png?ixlib=java-2.1.0&w=400&s=8e517263589f06013ef1459fe040ec82",
    profile: "https://www.hltv.org/player/21167/donk",
    gear: ["ZOWIE x donk Mouse", "SteelSeries QcK", "HyperX Cloud III"],
    tone: "donk",
  },
  {
    nickname: "magixx",
    image: "https://img-cdn.hltv.org/playerbodyshot/HrWpH_vGGmmidy_5NGYzot.png?ixlib=java-2.1.0&w=400&s=54f03db9912d953797325482ca72ccd1",
    profile: "https://www.hltv.org/player/17258/magixx",
    gear: ["Wooting 80HE", "HyperX Cloud II"],
    tone: "magixx",
  },
  {
    nickname: "sh1ro",
    image: "https://img-cdn.hltv.org/playerbodyshot/KrsTmqu-PCTaMrChcomGkg.png?ixlib=java-2.1.0&w=400&s=967fd451428681f693675db991bdf6c2",
    profile: "https://www.hltv.org/player/16920/sh1ro",
    gear: ["Logitech G Pro X Superlight 2", "Logitech G Pro X2 RAPID", "SteelSeries QcK", "HyperX Cloud III"],
    tone: "sh1ro",
  },
]

const money = (value) => `₸ ${value.toLocaleString("ru-RU")}`

export default function Storefront({ onAdmin }) {
  const [category, setCategory] = useState("Все товары")
  const [search, setSearch] = useState("")
  const [cart, setCart] = useState([])
  const [favorites, setFavorites] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState("")

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "Все товары" || category === product.category
    const matchesSearch = `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  }), [category, search])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0)

  function addToCart(product) {
    setCart((items) => {
      const current = items.find((item) => item.product.id === product.id)
      return current
        ? items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { product, quantity: 1 }]
    })
    setToast(`${product.name} добавлен в корзину`)
    window.setTimeout(() => setToast(""), 2400)
  }

  function toggleFavorite(productId) {
    setFavorites((items) => items.includes(productId) ? items.filter((id) => id !== productId) : [...items, productId])
  }

  return (
    <div className="shop-shell">
      <div className="shop-topline"><span>БЕСПЛАТНАЯ ДОСТАВКА ОТ ₸ 50 000</span><span>Техника для игры, работы и творчества</span><span>Помощь: +7 727 000 00 00</span></div>
      <header className="shop-header">
        <a className="shop-brand" href="#home" aria-label="Pixel Store — на главную"><span className="shop-brand-mark">P</span><span>pixel<span>store</span></span></a>
        <nav className="shop-nav" aria-label="Основная навигация"><a href="#catalog">Каталог</a><a href="#pro-setups">Сетапы</a><a href="#about-shop">О магазине</a></nav>
        <label className="shop-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg><input aria-label="Поиск товаров" placeholder="Найти устройство" value={search} onChange={(event) => { setSearch(event.target.value); setCategory("Все товары") }} /><kbd>⌘ K</kbd></label>
        <div className="shop-actions"><button className={`shop-action ${favorites.length ? "shop-action-active" : ""}`} type="button" aria-label={`Избранное, ${favorites.length} товаров`} onClick={() => { setCategory("Избранное"); setSearch(""); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }) }}>♡<span className="action-label">Избранное</span>{favorites.length > 0 && <i>{favorites.length}</i>}</button><button className="shop-action cart-action" type="button" onClick={() => setCartOpen(true)} aria-label={`Корзина, ${cartCount} товаров`}>♧<span className="action-label">Корзина</span><i>{cartCount}</i></button><button className="shop-admin" type="button" onClick={onAdmin}>CRM <span>↗</span></button></div>
      </header>

      <main>
        <section className="shop-hero" id="home">
          <div className="hero-copy"><p className="shop-eyebrow"><span /> PIXEL STORE · КАЗАХСТАН</p><h1>Устройства,<br /><span>которые выбирают</span></h1><p className="hero-description">Мыши, клавиатуры и звук для твоих игр, работы и повседневных задач</p><a className="hero-button" href="#catalog">Выбрать устройство <span>↘</span></a><div className="hero-trust"><span>⌁</span> Техника с гарантией <i /> Доставка по Казахстану</div></div>
          <div className="hero-art" aria-label="Игровая мышь Logitech G PRO X SUPERLIGHT 2">
            <span className="hero-product-brand">LOGITECH G</span>
            <img className="hero-mouse-image" src="https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_2.0/d_transparent.gif/content/dam/gaming/en/products/pro-x-superlight-2-se-pdp/gallery/pro-x-superlight-2-se-red-top-angle-gallery-1.png" alt="Игровая мышь Logitech G PRO X SUPERLIGHT 2" />
            <span className="hero-product-name">PRO X SUPERLIGHT 2</span>
          </div>
        </section>

        <section className="shop-category-strip" aria-label="Категории товаров">{categories.slice(1).map((item) => <button type="button" key={item.id} onClick={() => { setCategory(item.id); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }) }}><span>{item.icon}</span>{item.label}<b>↗</b></button>)}</section>

        <section className="shop-catalog" id="catalog">
          <div className="shop-section-heading"><div><p className="shop-eyebrow">МАГАЗИН ТЕХНИКИ · PIXEL STORE</p><h2>Каталог <span>устройств</span></h2></div><p>Игровая и офисная техника для повседневных<br className="shop-desktop-break" /> задач, увлечений и работы</p></div>
          <div className="shop-catalog-toolbar"><div className="shop-filters">{categories.map((item) => <button key={item.id} className={category === item.id ? "shop-filter-active" : ""} type="button" onClick={() => setCategory(item.id)}>{item.label}</button>)}{category === "Избранное" && <button className="shop-filter-active" type="button" onClick={() => setCategory("Избранное")}>Избранное</button>}</div><span className="catalog-result">{category === "Избранное" ? favorites.length : visibleProducts.length} товаров</span></div>
          <p className="price-disclaimer">Цены указаны в тенге и являются демонстрационными — уточняются при подключении реальных поставщиков</p>
          {category === "Избранное" ? (
            <ProductGrid products={products.filter((product) => favorites.includes(product.id))} favorites={favorites} onAdd={addToCart} onFavorite={toggleFavorite} />
          ) : <ProductGrid products={visibleProducts} favorites={favorites} onAdd={addToCart} onFavorite={toggleFavorite} />}
        </section>

        <section className="pro-section" id="pro-setups"><div className="shop-section-heading"><div><p className="shop-eyebrow">CS2 · TEAM SPIRIT</p><h2>Сетапы <span>игроков</span></h2></div></div><div className="pro-grid">{proPlayers.map((player) => <article className={`pro-card pro-player-${player.tone}`} key={player.nickname}><div className="pro-card-image"><img src={player.image} alt={`${player.nickname} — фото игрока`} loading="lazy" /><a className="pro-photo-source" href={player.profile} target="_blank" rel="noreferrer" aria-label={`Источник фотографии ${player.nickname}, HLTV`}>HLTV ↗</a></div><div className="pro-card-body"><div className="pro-person"><div><h3>{player.nickname}</h3><span>CS2 · Team Spirit</span></div></div><div className="pro-gear">{player.gear.map((device) => <span key={device}>{device}</span>)}</div></div></article>)}</div></section>

        <section className="shop-benefits" id="about-shop"><div><span>↗</span><p><strong>Оригинальная техника</strong><small>Проверяем поставки и серийные номера</small></p></div><div><span>◷</span><p><strong>Гарантия до 2 лет</strong><small>Официальная поддержка по каждой покупке</small></p></div><div><span>⌁</span><p><strong>Доставка по Казахстану</strong><small>Бережно доставим в ваш город</small></p></div><div><span>♡</span><p><strong>Помогаем выбрать</strong><small>Подскажем, что подойдёт именно тебе</small></p></div></section>
      </main>
      <footer className="shop-footer"><a className="shop-brand" href="#home"><span className="shop-brand-mark">P</span><span>pixel<span>store</span></span></a><span>Техника для игры, работы и творчества</span><span>© 2026 Pixel Store</span><button type="button" onClick={onAdmin}>Управление магазином ↗</button></footer>

      {cartOpen && <div className="cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}><aside className="cart-drawer" aria-label="Корзина"><div className="cart-heading"><div><p className="shop-eyebrow">PIXEL STORE</p><h2>Корзина <span>({cartCount})</span></h2></div><button type="button" aria-label="Закрыть корзину" onClick={() => setCartOpen(false)}>×</button></div>{cart.length ? <><div className="cart-items">{cart.map((item) => <article className="cart-item" key={item.product.id}><img src={`https://images.unsplash.com/${item.product.image}?auto=format&fit=crop&w=160&q=75`} alt="" /><div><strong>{item.product.name}</strong><small>{money(item.product.price)}</small><div className="cart-quantity"><button type="button" aria-label="Уменьшить количество" onClick={() => setCart((items) => items.flatMap((entry) => entry.product.id !== item.product.id ? [entry] : entry.quantity > 1 ? [{ ...entry, quantity: entry.quantity - 1 }] : []))}>−</button><span>{item.quantity}</span><button type="button" aria-label="Увеличить количество" onClick={() => setCart((items) => items.map((entry) => entry.product.id === item.product.id ? { ...entry, quantity: entry.quantity + 1 } : entry))}>+</button></div></div><b>{money(item.product.price * item.quantity)}</b></article>)}</div><div className="cart-summary"><div><span>Итого</span><strong>{money(cartTotal)}</strong></div><button type="button" onClick={() => { setCartOpen(false); setToast("Оформление заказа подключим следующим этапом"); window.setTimeout(() => setToast(""), 2800) }}>Перейти к оформлению <span>→</span></button><small>Демо-магазин · онлайн-оплата пока не подключена</small></div></> : <div className="cart-empty"><span>♧</span><strong>Корзина пока пуста</strong><p>Добавь товары из каталога, чтобы собрать свой сетап</p><button type="button" onClick={() => { setCartOpen(false); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }) }}>Перейти в каталог</button></div>}</aside></div>}
      {toast && <div className="shop-toast"><span>✓</span>{toast}</div>}
    </div>
  )
}

function ProductGrid({ products: shownProducts, favorites, onAdd, onFavorite }) {
  if (!shownProducts.length) return <div className="shop-empty"><span>⌕</span><strong>Ничего не найдено</strong><p>Попробуй изменить запрос или выбрать другую категорию</p></div>
  return <div className="product-grid">{shownProducts.map((product, index) => <article className="shop-product-card" key={product.id}><div className={`product-visual visual-${product.tone}`}><img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=700&q=80`} alt={product.name} loading={index > 5 ? "lazy" : "eager"} style={{ objectPosition: product.imagePosition }} onError={(event) => { event.currentTarget.style.display = "none" }} /><span className="product-badge">{product.badge}</span><button className={`favorite-button ${favorites.includes(product.id) ? "favorite-active" : ""}`} type="button" aria-label={favorites.includes(product.id) ? "Убрать из избранного" : "В избранное"} onClick={() => onFavorite(product.id)}>{favorites.includes(product.id) ? "♥" : "♡"}</button><span className="visual-category">{product.category.toUpperCase()}</span></div><div className="shop-product-info"><span className="product-brand">{product.brand}</span><h3>{product.name}</h3><p className="product-note">{product.note}</p><div className="product-purchase"><div><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><button type="button" aria-label={`Добавить ${product.name} в корзину`} onClick={() => onAdd(product)}>＋</button></div></div></article>)}</div>
}
