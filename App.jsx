import { useMemo, useState } from "react"
import Storefront from "./Storefront.jsx"
import "./src/styles.css"

const initialProducts = [
  { id: "PX-001", name: "Игровая консоль Nova X", category: "Консоли", price: 289990, stock: 18, sold: 142, status: "В продаже", icon: "▣", color: "mint" },
  { id: "PX-002", name: "Механическая клавиатура K70", category: "Периферия", price: 64990, stock: 4, sold: 87, status: "Мало на складе", icon: "⌨", color: "purple" },
  { id: "PX-003", name: "Беспроводная мышь Pulse Pro", category: "Периферия", price: 32990, stock: 32, sold: 96, status: "В продаже", icon: "◉", color: "orange" },
  { id: "PX-004", name: "Монитор UltraView 27″", category: "Мониторы", price: 189990, stock: 0, sold: 41, status: "Нет в наличии", icon: "▤", color: "blue" },
  { id: "PX-005", name: "Игровая гарнитура Echo X", category: "Аудио", price: 45990, stock: 12, sold: 68, status: "В продаже", icon: "◖", color: "pink" },
]

const orders = [
  { id: "#ORD-2841", customer: "Александр Петров", items: "Nova X · 1 шт.", date: "Сегодня, 14:32", amount: 289990, status: "В обработке", paymentStatus: "Оплачен", initials: "АП" },
  { id: "#ORD-2840", customer: "Мария Соколова", items: "Echo X · 2 шт.", date: "Сегодня, 13:18", amount: 91980, status: "В обработке", paymentStatus: "Не оплачен", initials: "МС" },
  { id: "#ORD-2839", customer: "Данияр Ахметов", items: "K70 · 1 шт.", date: "Сегодня, 11:54", amount: 64990, status: "Собирается", paymentStatus: "Оплачен", initials: "ДА" },
  { id: "#ORD-2838", customer: "Елена Волкова", items: "Pulse Pro · 1 шт.", date: "Вчера, 18:07", amount: 32990, status: "Доставлен", paymentStatus: "Оплачен", initials: "ЕВ" },
]

const customers = [
  { name: "Александр Петров", email: "alex.petrov@example.kz", orders: 8, spent: 734900, joined: "12 мая 2025", initials: "АП" },
  { name: "Мария Соколова", email: "m.sokolova@example.kz", orders: 5, spent: 418000, joined: "28 июня 2025", initials: "МС" },
  { name: "Данияр Ахметов", email: "d.akhmetov@example.kz", orders: 3, spent: 192500, joined: "4 августа 2025", initials: "ДА" },
  { name: "Елена Волкова", email: "e.volkova@example.kz", orders: 6, spent: 526990, joined: "19 сентября 2025", initials: "ЕВ" },
]

const team = [
  { name: "Диас", email: "dias@pixelstore.kz", role: "Владелец", initials: "Д", tone: "mint" },
  { name: "Тимур Ким", email: "timur@pixelstore.kz", role: "Администратор", initials: "ТК", tone: "purple" },
  { name: "Наталья Орлова", email: "natalia@pixelstore.kz", role: "Менеджер", initials: "НО", tone: "orange" },
  { name: "Руслан Иманов", email: "ruslan@pixelstore.kz", role: "Склад", initials: "РИ", tone: "blue" },
]

const plans = [
  { name: "Старт", price: "Бесплатно", period: "навсегда", description: "Для небольшого магазина и знакомства с CRM.", features: ["До 50 товаров", "1 пользователь", "Базовая аналитика", "Управление заказами"], current: true },
  { name: "Бизнес", price: "₸ 9 900", period: "в месяц", description: "Все инструменты для растущей команды.", features: ["До 2 000 товаров", "До 10 пользователей", "Расширенная аналитика", "Роли и права доступа"], popular: true },
  { name: "Масштаб", price: "₸ 24 900", period: "в месяц", description: "Максимум возможностей для большой команды.", features: ["Безлимит товаров", "Безлимит пользователей", "Приоритетная поддержка", "API и интеграции"] },
]

const navItems = [
  { id: "overview", label: "Обзор", icon: "▦", group: "Магазин" },
  { id: "products", label: "Товары", icon: "▣" },
  { id: "orders", label: "Заказы", icon: "▤", count: "12" },
  { id: "customers", label: "Клиенты", icon: "♙" },
  { id: "billing", label: "Тарифы и оплата", icon: "◈", group: "Компания" },
  { id: "team", label: "Команда и роли", icon: "♧" },
  { id: "architecture", label: "Архитектура", icon: "⌘" },
]

const money = (value) => `₸ ${value.toLocaleString("ru-RU")}`

function Icon({ name }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    box: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9" /></>,
  }
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.box}</svg>
}

function Status({ children }) {
  const tone = children === "Оплачен" || children === "Доставлен" || children === "В продаже"
    ? "success"
    : children === "В обработке" || children === "Мало на складе"
      ? "warning"
      : "neutral"
  return <span className={`status status-${tone}`}><i />{children}</span>
}

export default function App() {
  const [view, setView] = useState("store")
  const [page, setPage] = useState("overview")
  const [products, setProducts] = useState(initialProducts)
  const [paymentStatuses, setPaymentStatuses] = useState(() => Object.fromEntries(orders.map((order) => [order.id, order.paymentStatus])))
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("Все товары")
  const [modal, setModal] = useState("")
  const [authMode, setAuthMode] = useState("login")
  const [toast, setToast] = useState("")

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesSearch = `${product.name} ${product.id} ${product.category}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (category === "Все товары" || category === product.category)
  }), [products, search, category])

  function showToast(message) {
    setToast(message)
    window.setTimeout(() => setToast(""), 3000)
  }

  function updatePaymentStatus(orderId, status) {
    setPaymentStatuses((current) => ({ ...current, [orderId]: status }))
  }

  function addProduct(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name")).trim()
    const price = Number(form.get("price"))
    const stock = Number(form.get("stock"))
    if (!name || price <= 0 || stock < 0) return
    const product = {
      id: `PX-${String(products.length + 1).padStart(3, "0")}`,
      name, category: String(form.get("category")), price, stock, sold: 0,
      status: stock ? "В продаже" : "Нет в наличии",
      icon: "▣", color: "mint",
    }
    setProducts((current) => [product, ...current])
    setSearch("")
    setCategory("Все товары")
    setPage("products")
    setModal("")
    showToast("Товар добавлен в каталог")
  }

  const activeNav = navItems.find((item) => item.id === page)

  if (view === "store") {
    return <Storefront onAdmin={() => { setView("crm-login"); window.scrollTo(0, 0) }} />
  }

  if (view === "crm-login") {
    return <CrmLogin onCancel={() => setView("store")} onSuccess={() => setView("crm")} />
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" onClick={() => setPage("overview")} aria-label="Pixel Store CRM, главная">
          <span className="brand-mark"><span /></span>
          <span className="brand-name">pixel<span>store</span><small>ПАНЕЛЬ УПРАВЛЕНИЯ</small></span>
        </a>
        <button className="store-switcher" type="button" onClick={() => showToast("У вас один магазин")}>
          <span className="store-avatar">P</span><span className="store-copy"><strong>Pixel Store</strong><small>Основной магазин</small></span><span className="switch-caret">⌄</span>
        </button>
        <nav className="side-nav" aria-label="Разделы CRM">
          {navItems.map((item) => (
            <div key={item.id}>
              {item.group && <p className="nav-group">{item.group}</p>}
              <button className={`side-link ${page === item.id ? "side-link-active" : ""}`} type="button" onClick={() => { setPage(item.id); setSearch("") }}>
                <span className="nav-icon">{item.icon}</span><span>{item.label}</span>{item.count && <span className="nav-count">{item.count}</span>}
              </button>
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><span className="help-mark">?</span><strong>Нужна помощь?</strong><p>Мы на связи и готовы помочь.</p><button type="button" onClick={() => showToast("Напишите нам: support@pixelstore.kz")}>Связаться с поддержкой <Icon name="arrow" /></button></div>
          <button className="user-card" type="button" onClick={() => { setAuthMode("login"); setModal("auth") }}>
            <span className="avatar avatar-mint">Д</span><span className="user-copy"><strong>Диас</strong><small>Владелец магазина</small></span><span className="user-menu">···</span>
          </button>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumbs"><span>Pixel Store</span><Icon name="chevron" /><strong>{activeNav?.label}</strong></div>
          <div className="top-actions">
            <button className="back-to-shop" type="button" onClick={() => { setView("store"); window.scrollTo(0, 0) }}>← В магазин</button>
            <label className="global-search"><Icon name="search" /><input value={search} onChange={(event) => { setSearch(event.target.value); setPage("products") }} placeholder="Поиск товаров..." /><kbd>⌘ K</kbd></label>
            <button className="icon-button notification-button" type="button" aria-label="Уведомления" onClick={() => showToast("Новых уведомлений нет")}><Icon name="bell" /><i /></button>
            <span className="top-divider" />
            <button className="workspace-button" type="button" onClick={() => { setAuthMode("login"); setModal("auth") }}><span className="avatar avatar-mint">Д</span><span>Диас</span><span className="switch-caret">⌄</span></button>
          </div>
        </header>

        <div className="page-content">
          {page === "overview" && <Overview products={products} onNavigate={setPage} paymentStatuses={paymentStatuses} onPaymentStatusChange={updatePaymentStatus} />}
          {page === "products" && <Products products={visibleProducts} allProducts={products} category={category} setCategory={setCategory} onAdd={() => setModal("product")} />}
          {page === "orders" && <Orders paymentStatuses={paymentStatuses} onPaymentStatusChange={updatePaymentStatus} />}
          {page === "customers" && <Customers onNotify={showToast} />}
          {page === "billing" && <Billing onChoose={() => showToast("Подключите сервер оплаты для оформления тарифа")} />}
          {page === "team" && <Team onNotify={showToast} />}
          {page === "architecture" && <Architecture />}
        </div>
        <footer className="footer"><span>© 2026 Pixel Store CRM</span><span className="demo-label"><i /> Демо-интерфейс · данные примера</span><button type="button" onClick={() => setPage("architecture")}>Документация API</button></footer>
      </main>

      {modal === "product" && <Modal title="Добавить товар" onClose={() => setModal("")}><form className="modal-form" onSubmit={addProduct}><label>Название товара<input name="name" required placeholder="Например, геймпад Nova Pro" autoFocus /></label><div className="form-grid"><label>Категория<select name="category"><option>Консоли</option><option>Периферия</option><option>Мониторы</option><option>Аудио</option><option>Аксессуары</option></select></label><label>Цена, ₸<input name="price" type="number" min="1" required placeholder="49990" /></label></div><label>Количество на складе<input name="stock" type="number" min="0" required placeholder="10" /></label><p className="modal-note">Товар сохранится в демо-состоянии текущей сессии.</p><div className="modal-actions"><button className="button button-quiet" type="button" onClick={() => setModal("")}>Отмена</button><button className="button button-primary" type="submit"><Icon name="plus" /> Добавить товар</button></div></form></Modal>}
      {modal === "auth" && <Modal title={authMode === "login" ? "Вход в Pixel Store" : "Создать аккаунт"} onClose={() => setModal("")}><div className="auth-switch"><button className={authMode === "login" ? "selected" : ""} type="button" onClick={() => setAuthMode("login")}>Войти</button><button className={authMode === "register" ? "selected" : ""} type="button" onClick={() => setAuthMode("register")}>Регистрация</button></div><form className="modal-form" onSubmit={(event) => { event.preventDefault(); setModal(""); showToast("Подключите backend для работы с аккаунтами") }}>{authMode === "register" && <label>Имя<input required placeholder="Ваше имя" /></label>}<label>Рабочий e-mail<input type="email" required placeholder="you@company.kz" /></label><label>Пароль<input type="password" minLength="8" required placeholder="Не менее 8 символов" /></label><p className="modal-note">Демонстрационная форма. Авторизация и хранение учетных данных не подключены.</p><button className="button button-primary button-full" type="submit">{authMode === "login" ? "Войти" : "Создать аккаунт"} <Icon name="arrow" /></button></form></Modal>}
      {toast && <div className="toast"><span>✓</span>{toast}</div>}
    </div>
  )
}

function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-description">{description}</p></div>{action}</div>
}

function Overview({ products, onNavigate, paymentStatuses, onPaymentStatusChange }) {
  return <>
    <PageHeading eyebrow="СРЕДА, 2 ДЕКАБРЯ 2026" title="Добрый день, Диас 👋" description="Вот что происходит в вашем магазине сегодня." action={<button className="button button-quiet" type="button" onClick={() => window.print()}><Icon name="download" /> Экспорт отчёта</button>} />
    <div className="metrics-grid">
      <Metric title="Выручка за месяц" value="₸ 4 284 900" change="+12,8%" icon="₸" detail="к прошлому месяцу" />
      <Metric title="Заказы" value="284" change="+8,2%" icon="↗" detail="к прошлому месяцу" />
      <Metric title="Товары в каталоге" value={String(products.length + 120)} change="12 новых" icon="▣" detail="за последние 30 дней" />
      <Metric title="Клиенты" value="1 842" change="+18,4%" icon="♙" detail="к прошлому месяцу" />
    </div>
    <div className="dashboard-grid">
      <section className="panel revenue-panel">
        <div className="panel-heading"><div><h2>Выручка</h2><p>Динамика продаж вашего магазина</p></div><select aria-label="Период графика" defaultValue="30"><option value="30">Последние 30 дней</option><option value="7">Последние 7 дней</option></select></div>
        <div className="revenue-total">₸ 4 284 900 <span>↗ 12,8%</span></div>
        <div className="chart" role="img" aria-label="График выручки за неделю"><div className="chart-y"><span>₸ 500k</span><span>₸ 375k</span><span>₸ 250k</span><span>₸ 125k</span><span>₸ 0</span></div><svg viewBox="0 0 700 206" preserveAspectRatio="none"><defs><pattern id="chart-grid" width="700" height="41" patternUnits="userSpaceOnUse"><path d="M0 40.5H700" stroke="#262a27" strokeWidth="1" strokeDasharray="3 5" /></pattern></defs><rect width="700" height="206" fill="url(#chart-grid)" /><path d="M0 160 C34 151 51 115 83 126 S132 170 166 130 S210 106 250 120 S301 145 333 97 S379 116 416 85 S468 101 500 65 S548 92 583 50 S636 79 666 29 S689 46 700 20 L700 206 L0 206Z" fill="#39d98a" opacity=".08" /><path d="M0 160 C34 151 51 115 83 126 S132 170 166 130 S210 106 250 120 S301 145 333 97 S379 116 416 85 S468 101 500 65 S548 92 583 50 S636 79 666 29 S689 46 700 20" fill="none" stroke="#39d98a" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /><circle cx="500" cy="65" r="4" fill="#39d98a" stroke="#171a18" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg><div className="chart-x"><span>3 ноя</span><span>8 ноя</span><span>13 ноя</span><span>18 ноя</span><span>23 ноя</span><span>28 ноя</span><span>2 дек</span></div></div>
      </section>
      <section className="panel channel-panel"><div className="panel-heading"><div><h2>Источники заказов</h2><p>За последние 30 дней</p></div><button className="subtle-menu" type="button" aria-label="Еще">···</button></div><div className="donut-wrap"><div className="donut"><svg viewBox="0 0 120 120" aria-hidden="true"><g transform="rotate(-90 60 60)"><circle className="donut-track" cx="60" cy="60" r="54" /><circle className="donut-segment-green" cx="60" cy="60" r="54" /><circle className="donut-segment-purple" cx="60" cy="60" r="54" /></g></svg><div><strong>284</strong><span>заказа</span></div></div></div><div className="legend-list"><div><i className="legend-dot green" /><span>Интернет-магазин</span><strong>62%</strong></div><div><i className="legend-dot purple-dot" /><span>Instagram</span><strong>24%</strong></div><div><i className="legend-dot dark-dot" /><span>Прочее</span><strong>14%</strong></div></div></section>
    </div>
    <div className="dashboard-grid lower-grid"><section className="panel table-panel"><PanelTitle title="Последние заказы" subtitle="Недавние покупки в магазине" action={<button className="text-button" type="button" onClick={() => onNavigate("orders")}>Все заказы <Icon name="arrow" /></button>} /><OrdersTable compact paymentStatuses={paymentStatuses} onPaymentStatusChange={onPaymentStatusChange} /></section><section className="panel stock-panel"><PanelTitle title="Запасы заканчиваются" subtitle="Проверьте товары с низким остатком" action={<button className="text-button" type="button" onClick={() => onNavigate("products")}>Все товары <Icon name="arrow" /></button>} /><div className="stock-item"><ProductIcon color="purple">⌨</ProductIcon><div><strong>Клавиатура K70</strong><span>Периферия</span></div><b>4 шт.</b></div><div className="stock-item"><ProductIcon color="orange">◖</ProductIcon><div><strong>Гарнитура Echo X</strong><span>Аудио</span></div><b>6 шт.</b></div><div className="stock-tip"><span>!</span> 2 товара требуют внимания</div></section></div>
  </>
}

function Metric({ title, value, change, icon, detail }) {
  return <article className="metric-card"><div className="metric-top"><span>{title}</span><span className="metric-icon">{icon}</span></div><strong className="metric-value">{value}</strong><div className="metric-foot"><span className={change.startsWith("+") || change.includes("новых") ? "metric-change" : ""}>{change}</span><span>{detail}</span></div></article>
}

function PanelTitle({ title, subtitle, action }) {
  return <div className="panel-heading"><div><h2>{title}</h2><p>{subtitle}</p></div>{action}</div>
}

function ProductIcon({ color, children }) {
  return <span className={`product-icon product-${color}`}>{children}</span>
}

function Products({ products, allProducts, category, setCategory, onAdd }) {
  const categories = ["Все товары", ...new Set(allProducts.map((product) => product.category))]
  return <><PageHeading eyebrow="КАТАЛОГ" title="Товары" description="Управляйте ассортиментом и остатками на складе." action={<button className="button button-primary" type="button" onClick={onAdd}><Icon name="plus" /> Добавить товар</button>} /><div className="metrics-grid compact-metrics"><Metric title="Всего товаров" value={String(allProducts.length + 120)} change="+12" icon="▣" detail="за этот месяц" /><Metric title="Активны" value="116" change="94%" icon="✓" detail="от всего каталога" /><Metric title="Мало на складе" value="8" change="Нужно проверить" icon="!" detail="товаров" /></div><section className="panel catalog-panel"><div className="catalog-toolbar"><div className="filter-tabs">{categories.map((item) => <button key={item} className={category === item ? "filter-active" : ""} type="button" onClick={() => setCategory(item)}>{item}</button>)}</div><span className="result-count">{products.length} товаров</span></div><ProductsTable products={products} /></section></>
}

function ProductsTable({ products }) {
  return <div className="table-scroll"><table className="data-table"><thead><tr><th>Название</th><th>ID товара</th><th>Категория</th><th>Цена</th><th>В наличии</th><th>Продано</th><th>Статус</th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><div className="product-cell"><ProductIcon color={product.color}>{product.icon}</ProductIcon><strong>{product.name}</strong></div></td><td className="muted-cell">{product.id}</td><td>{product.category}</td><td className="price-cell">{money(product.price)}</td><td>{product.stock} шт.</td><td>{product.sold}</td><td><Status>{product.status}</Status></td></tr>)}</tbody></table>{products.length === 0 && <div className="empty-state"><Icon name="search" /><strong>Ничего не найдено</strong><span>Измените поисковый запрос или категорию.</span></div>}</div>
}

function OrdersTable({ compact = false, paymentStatuses, onPaymentStatusChange }) {
  const rows = compact ? orders.slice(0, 4) : orders
  return <div className={`table-scroll ${compact ? "compact-table" : ""}`}><table className="data-table"><thead><tr><th>Заказ</th><th>Клиент</th><th>Дата</th><th>Сумма</th><th>Оплата</th><th>Статус заказа</th></tr></thead><tbody>{rows.map((order) => <tr key={order.id}><td className="order-id">{order.id}</td><td><div className="person-cell"><span className="avatar avatar-small">{order.initials}</span><span>{order.customer}<small>{order.items}</small></span></div></td><td className="muted-cell">{order.date}</td><td className="price-cell">{money(order.amount)}</td><td><PaymentStatusSelect orderId={order.id} value={paymentStatuses[order.id]} onChange={onPaymentStatusChange} /></td><td><Status>{order.status}</Status></td></tr>)}</tbody></table></div>
}

function Orders({ paymentStatuses, onPaymentStatusChange }) {
  return <><PageHeading eyebrow="ПРОДАЖИ" title="Заказы" description="Отслеживайте покупки и статусы доставки." action={<button className="button button-quiet" type="button" onClick={() => window.print()}><Icon name="download" /> Экспорт</button>} /><div className="metrics-grid compact-metrics"><Metric title="Всего заказов" value="284" change="+8,2%" icon="▤" detail="к прошлому месяцу" /><Metric title="В обработке" value="12" change="Требуют внимания" icon="◷" detail="заказов" /><Metric title="Средний чек" value="₸ 15 088" change="+4,6%" icon="₸" detail="к прошлому месяцу" /></div><section className="panel catalog-panel"><div className="catalog-toolbar"><div><h2 className="toolbar-title">Все заказы</h2><p className="toolbar-subtitle">Последние покупки клиентов</p></div><select className="standalone-select" defaultValue="Все статусы"><option>Все статусы</option><option>В обработке</option><option>Собирается</option><option>Доставлен</option></select></div><OrdersTable paymentStatuses={paymentStatuses} onPaymentStatusChange={onPaymentStatusChange} /></section></>
}

function PaymentStatusSelect({ orderId, value, onChange }) {
  return <label className={`payment-status payment-${value === "Оплачен" ? "paid" : "unpaid"}`}>
    <select aria-label={`Оплата заказа ${orderId}`} value={value} onChange={(event) => onChange(orderId, event.target.value)}>
      <option>Оплачен</option>
      <option>Не оплачен</option>
    </select>
    <span className="payment-chevron" aria-hidden="true" />
  </label>
}

function Customers({ onNotify }) {
  return <><PageHeading eyebrow="АУДИТОРИЯ" title="Клиенты" description="Знакомьтесь со своими покупателями и историей заказов." action={<button className="button button-quiet" type="button" onClick={() => window.print()}><Icon name="download" /> Экспорт базы</button>} /><div className="metrics-grid compact-metrics"><Metric title="Всего клиентов" value="1 842" change="+18,4%" icon="♙" detail="к прошлому месяцу" /><Metric title="Новые клиенты" value="126" change="+12,1%" icon="+" detail="за этот месяц" /><Metric title="Повторные покупки" value="38,6%" change="+3,2%" icon="↗" detail="к прошлому месяцу" /></div><section className="panel catalog-panel"><PanelTitle title="Все клиенты" subtitle="Клиенты, недавно взаимодействовавшие с магазином" /><div className="table-scroll"><table className="data-table"><thead><tr><th>Клиент</th><th>Заказов</th><th>Потрачено</th><th>Дата регистрации</th><th /></tr></thead><tbody>{customers.map((customer) => <tr key={customer.email}><td><div className="person-cell"><span className="avatar avatar-small">{customer.initials}</span><span>{customer.name}<small>{customer.email}</small></span></div></td><td>{customer.orders}</td><td className="price-cell">{money(customer.spent)}</td><td className="muted-cell">{customer.joined}</td><td><button className="subtle-menu" type="button" aria-label={`Действия для ${customer.name}`} onClick={() => onNotify(`Карточка клиента: ${customer.name}`)}>···</button></td></tr>)}</tbody></table></div></section></>
}

function Billing({ onChoose }) {
  return <><PageHeading eyebrow="ПОДПИСКА" title="Тарифы и оплата" description="Выберите подходящий план для вашего бизнеса." /><div className="billing-current"><span className="current-icon">◈</span><div><strong>Ваш текущий тариф — Старт</strong><p>Базовый тариф активен · Следующее списание отсутствует</p></div><span className="plan-tag">ТЕКУЩИЙ</span></div><div className="plans-grid">{plans.map((plan) => <article key={plan.name} className={`plan-card ${plan.popular ? "plan-popular" : ""}`}>{plan.popular && <span className="popular-label">ПОПУЛЯРНЫЙ</span>}<p className="plan-name">{plan.name}</p><p className="plan-description">{plan.description}</p><div className="plan-price">{plan.price}<span>{plan.period}</span></div><button className={`button ${plan.current ? "button-quiet" : "button-primary"} button-full`} type="button" onClick={plan.current ? () => {} : onChoose}>{plan.current ? "Текущий тариф" : `Выбрать ${plan.name}`} {!plan.current && <Icon name="arrow" />}</button><div className="plan-divider" /><p className="features-title">В тариф включено:</p>{plan.features.map((feature) => <div className="plan-feature" key={feature}><span>✓</span>{feature}</div>)}</article>)}</div><p className="billing-footnote">Демо-цены указаны в тенге. Подключение платежного провайдера и списания нужно реализовать на backend.</p></>
}

function Team({ onNotify }) {
  return <><PageHeading eyebrow="ДОСТУП И БЕЗОПАСНОСТЬ" title="Команда и роли" description="Управляйте участниками команды и уровнями доступа." action={<button className="button button-primary" type="button" onClick={() => onNotify("Приглашения появятся после подключения backend.")}><Icon name="plus" /> Пригласить участника</button>} /><div className="role-cards">{[{ role: "Владелец", permissions: "Полный контроль, биллинг и управление доступом", amount: "1 участник", tone: "mint" }, { role: "Администратор", permissions: "Настройки магазина, товары, заказы и команда", amount: "1 участник", tone: "purple" }, { role: "Менеджер", permissions: "Товары, заказы и клиентская база", amount: "1 участник", tone: "orange" }, { role: "Склад", permissions: "Остатки товаров и просмотр заказов", amount: "1 участник", tone: "blue" }].map((item) => <article className="role-card" key={item.role}><span className={`role-icon role-${item.tone}`}>♙</span><div><h3>{item.role}</h3><p>{item.permissions}</p></div><span className="role-amount">{item.amount}</span></article>)}</div><section className="panel catalog-panel team-table"><PanelTitle title="Участники" subtitle="Доступы сотрудников вашего магазина" action={<span className="team-limit">4 из 10 мест</span>} /><div className="table-scroll"><table className="data-table"><thead><tr><th>Участник</th><th>Роль</th><th>Статус</th><th>Дата добавления</th><th /></tr></thead><tbody>{team.map((member, index) => <tr key={member.email}><td><div className="person-cell"><span className={`avatar avatar-small avatar-${member.tone}`}>{member.initials}</span><span>{member.name}<small>{member.email}</small></span></div></td><td><span className="role-badge">{member.role}</span></td><td><Status>Активен</Status></td><td className="muted-cell">{["12 мая 2025", "20 июня 2025", "8 августа 2025", "15 сентября 2025"][index]}</td><td><button className="subtle-menu" type="button" aria-label={`Действия: ${member.name}`} onClick={() => onNotify(`Настройки доступа: ${member.name}`)}>···</button></td></tr>)}</tbody></table></div></section><p className="security-note"><span>✳</span> Роли и разрешения в этом макете демонстрационные. Реальные права доступа должны проверяться сервером на каждом запросе.</p></>
}

function Architecture() {
  return <><PageHeading eyebrow="ТЕХНИЧЕСКАЯ ДОКУМЕНТАЦИЯ" title="Архитектура CRM" description="Как части Pixel Store взаимодействуют между собой и защищают данные." /><div className="architecture-flow"><div className="flow-node"><span className="flow-icon">▦</span><strong>Frontend</strong><small>React · HTTPS</small><span>Валидация форм · интерфейс · JWT в защищённой cookie</span></div><span className="flow-arrow">→</span><div className="flow-node flow-main"><span className="flow-icon">⌘</span><strong>Backend API</strong><small>REST · Node.js / NestJS</small><span>Аутентификация · RBAC · бизнес-логика · аудит</span></div><span className="flow-arrow">→</span><div className="flow-node"><span className="flow-icon">◫</span><strong>PostgreSQL</strong><small>Хранилище данных</small><span>Изоляция магазина · связи · резервные копии</span></div></div><div className="architecture-grid"><section className="panel architecture-panel"><PanelTitle title="Структура базы данных" subtitle="Ключевые таблицы PostgreSQL" /><div className="schema-list">{[{ name: "users", fields: "id · email · password_hash · created_at", tag: "Аккаунты" }, { name: "stores", fields: "id · owner_id · name · plan_id", tag: "Магазины" }, { name: "memberships", fields: "user_id · store_id · role_id", tag: "Роли" }, { name: "roles / permissions", fields: "id · key · permission_key", tag: "Доступ" }, { name: "products", fields: "id · store_id · sku · price · stock", tag: "Каталог" }, { name: "customers / orders", fields: "store_id · customer_id · total · status", tag: "Продажи" }, { name: "plans / subscriptions", fields: "id · store_id · status · period_end", tag: "Оплата" }, { name: "audit_logs", fields: "user_id · action · entity · created_at", tag: "Аудит" }].map((table) => <div className="schema-row" key={table.name}><code>{table.name}</code><span>{table.fields}</span><em>{table.tag}</em></div>)}</div></section><section className="panel architecture-panel"><PanelTitle title="Основные API-маршруты" subtitle="Версионированный REST API · /api/v1" /><div className="endpoint-list">{[{ method: "POST", path: "/auth/register", description: "Создать аккаунт" }, { method: "POST", path: "/auth/login", description: "Вход и сессия" }, { method: "GET", path: "/products", description: "Список товаров магазина" }, { method: "POST", path: "/products", description: "Создать товар · products:write" }, { method: "PATCH", path: "/orders/:id", description: "Обновить статус заказа" }, { method: "GET", path: "/billing/plans", description: "Три тарифа и лимиты" }, { method: "POST", path: "/billing/checkout", description: "Начать оплату тарифа" }].map((endpoint) => <div className="endpoint-row" key={endpoint.path}><span className={`method method-${endpoint.method.toLowerCase()}`}>{endpoint.method}</span><code>{endpoint.path}</code><span>{endpoint.description}</span></div>)}</div></section></div><section className="panel security-panel"><PanelTitle title="Защита данных" subtitle="Рекомендации перед запуском в production" /><div className="security-grid"><div><span className="security-check">✓</span><span><strong>Хеширование паролей</strong><small>Argon2id или bcrypt; никогда не хранить пароли в открытом виде.</small></span></div><div><span className="security-check">✓</span><span><strong>Проверка прав на сервере</strong><small>RBAC и обязательная проверка store_id на каждом запросе.</small></span></div><div><span className="security-check">✓</span><span><strong>Защищённые сессии</strong><small>HTTPS, короткоживущие токены, httpOnly / Secure cookies.</small></span></div><div><span className="security-check">✓</span><span><strong>Безопасные платежи</strong><small>Только токены платёжного провайдера; не хранить данные карт.</small></span></div><div><span className="security-check">✓</span><span><strong>Валидация и ограничение запросов</strong><small>Проверять входные данные, ограничивать попытки входа и запросы.</small></span></div><div><span className="security-check">✓</span><span><strong>Журналирование без секретов</strong><small>Аудит действий команды; исключить пароли и платёжные данные из логов.</small></span></div></div></section><div className="prototype-warning"><strong>Важно: это frontend-прототип.</strong> База данных, серверный API, регистрация, права доступа и настоящие платежи ещё не подключены. Нельзя использовать демонстрационные формы для реальных аккаунтов или персональных данных.</div></>
}

function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><p className="eyebrow">PIXEL STORE CRM</p><h2 id="modal-title">{title}</h2></div><button className="icon-button" type="button" aria-label="Закрыть" onClick={onClose}><Icon name="close" /></button></div>{children}</section></div>
}

function CrmLogin({ onCancel, onSuccess }) {
  function submitLogin(event) {
    event.preventDefault()
    onSuccess()
  }

  return (
    <main className="crm-login-screen">
      <section className="crm-login-card" aria-labelledby="crm-login-title">
        <button className="crm-login-back" type="button" onClick={onCancel}>← В магазин</button>
        <div className="crm-login-brand"><span className="brand-mark"><span /></span><span className="brand-name">pixel<span>store</span><small>ПАНЕЛЬ УПРАВЛЕНИЯ</small></span></div>
        <p className="eyebrow">ЗАКРЫТЫЙ РАЗДЕЛ</p>
        <h1 id="crm-login-title">Вход в CRM</h1>
        <p className="crm-login-description">Введите рабочую почту и пароль, чтобы продолжить</p>
        <form className="crm-login-form" onSubmit={submitLogin}>
          <label>Рабочая почта<input type="email" name="email" autoComplete="username" required placeholder="you@company.kz" /></label>
          <label>Пароль<input type="password" name="password" autoComplete="current-password" minLength="8" required placeholder="Не менее 8 символов" /></label>
          <button className="button button-primary button-full" type="submit">Войти в CRM <Icon name="arrow" /></button>
        </form>
        <p className="crm-login-notice">Демо-режим: данные не отправляются и не проверяются. Для настоящей защиты необходим backend с проверкой аккаунта и прав доступа</p>
      </section>
    </main>
  )
}
