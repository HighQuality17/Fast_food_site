const whatsappUrl =
  "https://wa.me/573001234567?text=Hola%20Mc%20Chamo%2C%20quiero%20hacer%20un%20pedido";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Menú", href: "#menu" },
  { label: "Combos", href: "#combos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Contacto", href: "#contacto" },
];

const trustItems = ["Plancha al momento", "Empaque térmico", "WhatsApp directo"];

const heroStats = [
  { value: "25", label: "minutos promedio" },
  { value: "4.9", label: "rating de clientes" },
  { value: "12-11", label: "servicio diario" },
];

const flavorNotes = ["Cheddar doble", "Pan brioche", "Salsa ahumada", "Papas crocantes", "Malteadas frías"];

const menuItems = [
  {
    name: "Hamburguesa Clásica",
    description: "Carne sellada, cheddar, vegetales frescos y salsa Mc Chamo.",
    price: "$18.900",
    badge: "Casa",
    tone: "ember",
    image: "/images/classic-burger.svg",
    imageAlt: "Hamburguesa clásica de Mc Chamo con queso y vegetales frescos",
  },
  {
    name: "Doble Cheese Burger",
    description: "Doble carne, doble cheddar, cebolla grillada y pan brioche tostado.",
    price: "$26.900",
    badge: "Intensa",
    tone: "gold",
    image: "/images/double-cheese-burger.svg",
    imageAlt: "Doble Cheese Burger de Mc Chamo con queso cheddar fundido",
  },
  {
    name: "Perro Especial",
    description: "Salchicha premium, papas hilo, queso gratinado y salsas de la casa.",
    price: "$16.900",
    badge: "Calle",
    tone: "green",
    image: "/images/hotdog.svg",
    imageAlt: "Perro especial de Mc Chamo con queso y salsas artesanales",
  },
  {
    name: "Papas Mc Chamo",
    description: "Papas crocantes con queso fundido, tocineta y topping cremoso.",
    price: "$14.900",
    badge: "Crunch",
    tone: "cream",
    image: "/images/loaded-fries.svg",
    imageAlt: "Papas Mc Chamo con queso fundido y tocineta",
  },
  {
    name: "Combo Mc Chamo",
    description: "Hamburguesa clásica, papas doradas, bebida fría y salsa ahumada.",
    price: "$31.900",
    badge: "Completo",
    tone: "night",
    image: "/images/combo-meal.svg",
    imageAlt: "Combo Mc Chamo con hamburguesa, papas y bebida",
  },
  {
    name: "Malteada Artesanal",
    description: "Malteada cremosa de vainilla con topping suave y acabado frío.",
    price: "$12.900",
    badge: "Fría",
    tone: "rose",
    image: "/images/milkshake.svg",
    imageAlt: "Malteada artesanal de vainilla de Mc Chamo",
  },
];

const combos = [
  {
    badge: "Más vendido",
    title: "Combo Callejero",
    description: "Doble Cheese Burger, papas Mc Chamo, bebida y salsa de la casa.",
    price: "$34.900",
    image: "/images/combo-meal.svg",
    imageAlt: "Combo Callejero con hamburguesa doble, papas y bebida",
  },
  {
    badge: "Para compartir",
    title: "Dúo Chamo",
    description: "Dos hamburguesas clásicas, papas para compartir y dos bebidas frías.",
    price: "$52.900",
    image: "/images/double-cheese-burger.svg",
    imageAlt: "Promoción Dúo Chamo con hamburguesas y bebidas",
  },
  {
    badge: "Nuevo",
    title: "Crunch Nocturno",
    description: "Perro especial, papas cargadas y malteada artesanal pequeña.",
    price: "$39.900",
    image: "/images/combo-crunch.svg",
    imageAlt: "Combo Crunch Nocturno con perro, papas y malteada",
  },
];

const benefits = [
  {
    label: "01",
    title: "Plancha con intención",
    description: "Proteínas selladas al momento para conservar textura, jugosidad y aroma.",
  },
  {
    label: "02",
    title: "Capas de sabor",
    description: "Salsas propias, vegetales crocantes y queso fundido en el punto correcto.",
  },
  {
    label: "03",
    title: "Viaja impecable",
    description: "Empaque firme para proteger temperatura, forma y presentación del pedido.",
  },
  {
    label: "04",
    title: "Pedido sin fricción",
    description: "Ordena por WhatsApp, confirma el combo y recibe atención directa.",
  },
];

const processSteps = [
  "Elige tu antojo o combo favorito.",
  "Confirmamos disponibilidad y tiempo de salida.",
  "Lo empacamos caliente y listo para disfrutar.",
];

const testimonials = [
  {
    quote:
      "La doble cheese llegó caliente, bien armada y con una salsa brutal. Se siente mucho más cuidada que una burger normal.",
    name: "Valentina Ríos",
    detail: "Pedido a domicilio",
  },
  {
    quote:
      "Pedimos el Dúo Chamo para ver el partido y todo llegó rápido. Las papas venían crocantes y la porción fue perfecta.",
    name: "Daniel Pérez",
    detail: "Cliente frecuente",
  },
  {
    quote:
      "El perro especial tiene muy buen balance, nada pesado. Buen empaque, buen sabor y atención clara por WhatsApp.",
    name: "Laura Méndez",
    detail: "Compra verificada",
  },
];

function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-two" aria-hidden="true" />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <FlavorStrip />
        <FeaturedMenu />
        <ComboSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-bar">
        <a className="brand" href="#inicio" aria-label="Ir al inicio de Mc Chamo">
          <span className="brand-mark" aria-hidden="true">
            MC
          </span>
          <span className="brand-copy">
            <span className="brand-kicker">Burger Lab</span>
            <span className="brand-name">Mc Chamo</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={whatsappUrl} aria-label="Ordenar por WhatsApp">
          Ordenar ahora
        </a>
      </div>
      <nav className="mobile-nav" aria-label="Navegación móvil">
        {navigation.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="hero-section" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow">Comida rápida con actitud premium</span>
        <h1 id="hero-title">
          Mc Chamo: hamburguesas, perros y combos con <span>sabor callejero.</span>
        </h1>
        <p>
          Cocina nocturna con ingredientes frescos, empaque impecable, salsas propias y pedidos
          directos por WhatsApp para resolver el antojo sin fricción.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#menu">
            Ver menú
          </a>
          <a className="button secondary" href={whatsappUrl}>
            Pedir por WhatsApp
          </a>
        </div>
        <ul className="trust-row" aria-label="Razones para elegir Mc Chamo">
          {trustItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="hero-visual" aria-label="Presentación visual de Mc Chamo">
        <div className="hero-badge-card hero-badge-card-top">
          <span>Especial</span>
          <strong>Doble queso + papas</strong>
        </div>
        <div className="hero-image-card">
          <img
            src="/images/hero-burger.svg"
            alt="Hamburguesa premium de Mc Chamo con papas y bebida"
            width={920}
            height={760}
            decoding="async"
          />
        </div>
        <dl className="hero-stats" aria-label="Datos destacados del servicio">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function FlavorStrip() {
  return (
    <section className="flavor-strip" aria-label="Notas de sabor destacadas">
      <ul>
        {flavorNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}

function FeaturedMenu() {
  return (
    <section className="section menu-section" id="menu" aria-labelledby="menu-title">
      <SectionHeading
        titleId="menu-title"
        eyebrow="Menú destacado"
        title="Antojos diseñados para verse premium y saberse callejeros."
        description="Favoritos de la casa con porciones generosas, precios claros y ese acabado caliente que hace que cada pedido se sienta especial."
      />
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <article
            className={`menu-card menu-card-${item.tone}`}
            key={item.name}
            aria-labelledby={`menu-item-${index}`}
          >
            <div className="product-image-wrap">
              <img
                src={item.image}
                alt={item.imageAlt}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="card-content">
              <span className="badge">{item.badge}</span>
              <h3 id={`menu-item-${index}`}>{item.name}</h3>
              <p>{item.description}</p>
            </div>
            <div className="card-footer">
              <strong>{item.price}</strong>
              <a href={whatsappUrl} aria-label={`Ordenar ${item.name}`}>
                Ordenar
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ComboSection() {
  return (
    <section className="section combo-section" id="combos" aria-labelledby="combo-title">
      <div className="combo-panel">
        <div className="combo-intro">
          <span className="eyebrow">Combos y promociones</span>
          <h2 id="combo-title">Planes con más sabor, más escena y mejor precio.</h2>
          <p>
            Promos pensadas para almuerzos rápidos, noches con amigos y pedidos que necesitan llegar
            calientes, completos y bien presentados.
          </p>
        </div>
        <div className="combo-grid">
          {combos.map((combo, index) => (
            <article className="combo-card" key={combo.title} aria-labelledby={`combo-item-${index}`}>
              <div className="combo-image-wrap">
                <img
                  src={combo.image}
                  alt={combo.imageAlt}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="combo-card-copy">
                <span className="badge">{combo.badge}</span>
                <h3 id={`combo-item-${index}`}>{combo.title}</h3>
                <p>{combo.description}</p>
              </div>
              <div className="combo-price-row">
                <strong>{combo.price}</strong>
                <a href={whatsappUrl} aria-label={`Pedir ${combo.title}`}>
                  Pedir combo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="section experience-section" id="experiencia" aria-labelledby="experience-title">
      <SectionHeading
        titleId="experience-title"
        eyebrow="Experiencia Mc Chamo"
        title="Rápido, sí. Improvisado, nunca."
        description="Cada pedido está pensado para antojar en pantalla, viajar bien y mantener su carácter desde la plancha hasta tu mesa."
      />
      <div className="experience-layout">
        <div className="kitchen-card">
          <span className="kitchen-label">Operación caliente</span>
          <ol>
            {processSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <article className="benefit-card" key={benefit.title} aria-labelledby={`benefit-${index}`}>
              <span className="benefit-index" aria-hidden="true">
                {benefit.label}
              </span>
              <h3 id={`benefit-${index}`}>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="section testimonials-section" id="opiniones" aria-labelledby="testimonials-title">
      <SectionHeading
        titleId="testimonials-title"
        eyebrow="Opiniones"
        title="Clientes que vuelven por sabor, rapidez y detalle."
      />
      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <figure className="testimonial-card" key={testimonial.name}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <span className="avatar" aria-hidden="true">
                {testimonial.name.charAt(0)}
              </span>
              <span>
                <strong>{testimonial.name}</strong>
                {testimonial.detail}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="section contact-section" id="contacto" aria-labelledby="contact-title">
      <div className="contact-card">
        <div className="contact-copy">
          <span className="eyebrow">Ordena hoy</span>
          <h2 id="contact-title">¿Listo para convertir el antojo en pedido?</h2>
          <p>
            Pide ahora y disfruta el sabor de Mc Chamo: comida caliente, atención directa y combos
            listos para compartir.
          </p>
          <a className="button primary dark" href={whatsappUrl} aria-label="Pedir a Mc Chamo por WhatsApp">
            Pedir por WhatsApp
          </a>
        </div>
        <address className="contact-details" aria-label="Información de contacto de Mc Chamo">
          <div>
            <strong>Dirección</strong>
            Calle 24 #18-42, zona centro
          </div>
          <div>
            <strong>Horario</strong>
            Lunes a domingo, 12:00 p. m. - 11:00 p. m.
          </div>
          <div>
            <strong>Pedidos</strong>
            <a href={whatsappUrl}>WhatsApp: +57 300 123 4567</a>
          </div>
          <div>
            <strong>Redes</strong>
            <span className="contact-link-list">
              <a href="https://www.instagram.com/mcchamo.co">Instagram: @mcchamo.co</a>
              <a href="https://www.tiktok.com/@mcchamo.co">TikTok: @mcchamo.co</a>
            </span>
          </div>
        </address>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <a className="brand" href="#inicio" aria-label="Ir al inicio de Mc Chamo">
          <span className="brand-mark" aria-hidden="true">
            MC
          </span>
          <span className="brand-copy">
            <span className="brand-kicker">Burger Lab</span>
            <span className="brand-name">Mc Chamo</span>
          </span>
        </a>
        <p>Comida rápida moderna con sabor callejero, ingredientes frescos y pedidos fáciles.</p>
      </div>
      <nav aria-label="Navegación del pie de página">
        {navigation.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="footer-meta">
        <a href="https://www.instagram.com/mcchamo.co" aria-label="Abrir Instagram de Mc Chamo">
          @mcchamo.co
        </a>
        <span>© 2026 Mc Chamo. Todos los derechos reservados.</span>
      </div>
    </footer>
  );
}

function SectionHeading({
  titleId,
  eyebrow,
  title,
  description,
}: {
  titleId?: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={titleId}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export default App;
