import "./App.css";

const whatsappUrl = "https://wa.me/523337491813";
const mapsUrl = "https://maps.app.goo.gl/6Zpih13P4VBTYFTT8";

const desayunos = [
  { name: "Huevos al gusto", desc: "Preparados al momento con guarnición de la casa y pan artesanal.", price: "$--" },
  { name: "Chilaquiles", desc: "Rojos o verdes, crema, queso, cebolla y proteína opcional.", price: "$--" },
  { name: "Lonche de chilaquiles", desc: "Pan crujiente relleno de chilaquiles, queso y salsa cremosa.", price: "$--" },
  { name: "Omelette", desc: "Con vegetales frescos, queso y ensalada ligera de temporada.", price: "$--" },
  { name: "Croque Madame", desc: "Pan artesanal, mezcla de quesos, jamón de pavo y huevo estrellado.", price: "$--" },
  { name: "Lonche bañado", desc: "Relleno tradicional con salsa roja, cebolla curtida y aguacate.", price: "$--" },
  { name: "Molletes", desc: "Frijoles refritos, queso fundido y pico de gallo hecho en casa.", price: "$--" },
  { name: "Pan francés", desc: "Dorado con canela, crema suave y frutos rojos.", price: "$--" },
  { name: "Waffles", desc: "Crujientes por fuera, suaves por dentro, con fruta y topping dulce.", price: "$--" },
  { name: "Hot cakes", desc: "Esponjosos, servidos con fruta, mantequilla y miel de la casa.", price: "$--" },
];

const bebidas = [
  ["Café espresso", "$--"],
  ["Americano", "$--"],
  ["Café latte", "$--"],
  ["Chai", "$--"],
  ["Chocolate", "$--"],
  ["Jugo de naranja", "$--"],
  ["Refrescos", "$--"],
];

export default function App() {
  return (
    <div className="app">
      <nav className="navbar" aria-label="Navegación principal">
        <a className="brand" href="#inicio" aria-label="Ir al inicio de Laurel">
          <img src="/logo.png" alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />
          <span>Laurel</span>
        </a>
        <div className="nav-links">
          <a href="#desayunos">Desayunos</a>
          <a href="#bebidas">Bebidas</a>
          <a href="#ubicacion">Ubicación</a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </nav>

      <header className="hero" id="inicio">
        <div className="hero-art" aria-hidden="true">☕</div>
        <div className="hero-content">
          <p className="eyebrow">Cafetería · desayunos · brunch</p>
          <h1>Laurel</h1>
          <h2>Desayunos artesanales y café para comenzar bien el día</h2>
          <p>Platillos preparados al momento, bebidas calientes y un ambiente ideal para disfrutar.</p>
          <div className="hero-buttons">
            <a href="#desayunos">Ver menú</a>
            <a className="secondary" href={whatsappUrl} target="_blank" rel="noreferrer">Contactar por WhatsApp</a>
            <a className="ghost" href={mapsUrl} target="_blank" rel="noreferrer">Cómo llegar</a>
          </div>
        </div>
      </header>

      <main>
        <section className="intro-cards" aria-label="Experiencia Laurel">
          <Feature title="Platillos preparados al momento" text="Cocina fresca, porciones cuidadas y sabor casero en cada desayuno." />
          <Feature title="Desayunos y café" text="Opciones dulces, saladas y bebidas calientes para acompañar tu mañana." />
          <Feature title="Ambiente tranquilo para disfrutar" text="Un espacio cálido, elegante y relajado para venir sin prisa." />
        </section>

        <section className="menu-section" id="desayunos">
          <div className="section-heading">
            <p className="eyebrow">Menú de la mañana</p>
            <h2>Desayunos</h2>
            <p>Precios editables. Cambia los valores en el arreglo de productos para actualizar el menú.</p>
          </div>
          <div className="breakfast-layout">
            <div className="menu-list">
              {desayunos.map((item) => <MenuItem key={item.name} {...item} />)}
            </div>
            <div className="image-stack" aria-label="Imágenes sugeridas de desayunos">
              <img src="/chilaquiles.jpg" alt="Chilaquiles Laurel" />
              <img src="/waffles.jpg" alt="Waffles Laurel" />
              <img src="/desayuno.jpg" alt="Desayuno Laurel" />
            </div>
          </div>
        </section>

        <section className="drinks-section" id="bebidas">
          <div>
            <p className="eyebrow">Bebidas</p>
            <h2>Café, jugos y algo más</h2>
            <p>El complemento perfecto para desayunar, platicar o hacer una pausa.</p>
          </div>
          <div className="drinks-card">
            {bebidas.map(([name, price]) => <DrinkItem key={name} name={name} price={price} />)}
          </div>
        </section>

        <section className="experience" id="experiencia">
          <p className="eyebrow">Experiencia Laurel</p>
          <h2>Artesanal, cálido y con detalles que se sienten</h2>
          <div className="experience-grid">
            <Feature title="Platillos preparados al momento" text="Cada orden se prepara con atención, cuidando textura, temperatura y presentación." />
            <Feature title="Desayunos y café" text="Clásicos de brunch, pan dulce, café espresso y bebidas reconfortantes." />
            <Feature title="Ambiente tranquilo para disfrutar" text="Diseño oscuro, acentos crema y una sensación de menú de pizarrón contemporáneo." />
          </div>
        </section>

        <section className="location" id="ubicacion">
          <div className="location-copy">
            <p className="eyebrow">Ubicación</p>
            <h2>Visítanos en Guadalajara</h2>
            <p>Abre la ubicación en Google Maps para calcular tu ruta y llegar directo a Laurel.</p>
            <a href={mapsUrl} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
          </div>
          <iframe title="Mapa aproximado de Laurel en Guadalajara, Jalisco" src="https://www.google.com/maps?q=Guadalajara,Jalisco,Mexico&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </section>

        <section className="contact" id="contacto">
          <div>
            <p className="eyebrow">Contacto</p>
            <h2>Reserva o consulta por WhatsApp</h2>
            <p>Reserva, consulta disponibilidad o pide información por WhatsApp.</p>
          </div>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">Enviar WhatsApp</a>
        </section>
      </main>

      <footer className="footer">
        <div>
          <h2>Laurel</h2>
          <p>Desayunos y café</p>
          <p>WhatsApp: +52 1 33 3749 1813</p>
        </div>
        <a href={mapsUrl} target="_blank" rel="noreferrer">Ubicación</a>
      </footer>

      <a className="whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp">💬</a>
    </div>
  );
}

function MenuItem({ name, desc, price }) {
  return (
    <article className="menu-item">
      <div className="menu-item-title">
        <h3>{name}</h3>
        <span>{price}</span>
      </div>
      <p>{desc}</p>
    </article>
  );
}

function DrinkItem({ name, price }) {
  return (
    <div className="drink-item">
      <span>{name}</span>
      <i aria-hidden="true"></i>
      <strong>{price}</strong>
    </div>
  );
}

function Feature({ title, text }) {
  return (
    <article className="feature-card">
      <span aria-hidden="true">✦</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
