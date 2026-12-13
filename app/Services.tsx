type Service = {
  title: string;
  summary: string;
  categories: string[];
};

const SERVICES: Service[] = [
  {
    title: "Cuidado Facial Botánico",
    summary:
      "Limpieza, sueros con ácido hialurónico y protección diaria formulados para la humedad y el sol de Costa Rica.",
    categories: ["Hipoalergénico", "Ácido Hialurónico", "Aloe Vera"],
  },
  {
    title: "Maquillaje Waterproof UP+",
    summary:
      "Bases con colágeno hidrolizado, primers acabado seda y labiales de larga duración resistentes al agua y sudor.",
    categories: ["Waterproof", "Colágeno", "Acabado Seda"],
  },
  {
    title: "Línea Capilar & Nutrición",
    summary:
      "Shampoos, mascarillas y complejos herbales libres de parabenos para restaurar brillo, fuerza y suavidad.",
    categories: ["Sin Parabenos", "Extractos", "Brillo"],
  },
  {
    title: "Línea System & Cuidado Masculino",
    summary:
      "Soluciones avanzadas para manchas, poros y firmeza junto a rutinas prácticas de cuidado diario para hombre.",
    categories: ["System", "Control Poros", "Firmeza"],
  },
  {
    title: "Asesoría Directa & Envíos en Costa Rica",
    summary:
      "Te acompañamos a elegir los tonos y activos ideales para tu piel, con despacho rápido en la GAM y todo el país.",
    categories: ["WhatsApp Directo", "GAM 24h", "Todo CR"],
  },
];

export default function Services() {
  return (
    <section className="editorial services" id="services">
      <div className="editorial-inner">
        <header className="editorial-head">
          <p className="editorial-label">Especialidad Marsey</p>
          <h2 className="editorial-title">
            Cinco pilares, <br />
            una piel real
          </h2>
          <p className="editorial-lede">
            Cada rutina se arma según tu tipo de piel y tu ritmo diario — sin
            pasos innecesarios ni fórmulas pesadas.
          </p>
        </header>

        <ol className="service-list">
          {SERVICES.map((service, i) => (
            <li className="service-row" key={service.title}>
              <span className="service-index" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="service-body">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-summary">{service.summary}</p>
              </div>

              <ul className="service-tags">
                {service.categories.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="editorial-foot">
          <a className="editorial-link" href="#start">
            Solicitar asesoría personalizada
          </a>
        </p>
      </div>
    </section>
  );
}
