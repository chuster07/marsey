type Tier = {
  name: string;
  price: string;
  note: string;
  includes: string[];
};

const TIERS: Tier[] = [
  {
    name: "Clienta Marsey",
    price: "Acceso Abierto",
    note: "Para quienes quieren cuidar su piel con productos oficiales.",
    includes: [
      "Asesoría personalizada por WhatsApp sin costo",
      "Acceso a los 82 productos oficiales SEYTÚ Costa Rica",
      "Envíos coordinados a la GAM y todo el país",
    ],
  },
  {
    name: "Club Guaria Morada",
    price: "Beneficios VIP",
    note: "Para clientas frecuentes y rutinas completas de cuidado.",
    includes: [
      "Seguimiento de rutina AM/PM según cambios de clima",
      "Aviso anticipado de lanzamientos y tonos de temporada",
      "Kits curados de cuidado facial y maquillaje waterproof",
      "Atención prioritaria para reposiciones",
    ],
  },
];

const PREVIEW = [
  {
    kind: "Guía",
    title: "Cómo preparar tu piel antes del Maquillaje UP+ en clima húmedo",
  },
  {
    kind: "Rutina",
    title: "Hidratación profunda en 3 pasos con ácido hialurónico y aloe vera",
  },
  {
    kind: "Nota",
    title: "Por qué las fórmulas hipoalergénicas libres de parabenos marcan diferencia",
  },
];

export default function Community() {
  return (
    <section className="editorial community" id="community">
      <div className="editorial-inner">
        <header className="editorial-head">
          <p className="editorial-label">Comunidad Marsey</p>
          <h2 className="editorial-title">
            Acompañamiento real, <br />
            no solo un frasco
          </h2>
          <p className="editorial-lede">
            Un espacio pensado para que aproveches cada fórmula botánica al
            máximo, con guías prácticas y asesoría cercana en Costa Rica.
          </p>
        </header>

        <div className="community-grid">
          <div className="tiers">
            {TIERS.map((tier) => (
              <div className="tier" key={tier.name}>
                <div className="tier-head">
                  <h3 className="tier-name">{tier.name}</h3>
                  <span className="tier-price">{tier.price}</span>
                </div>
                <p className="tier-note">{tier.note}</p>
                <ul className="tier-list">
                  {tier.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="preview">
            <p className="editorial-label">Guías destacadas</p>
            <ul className="preview-list">
              {PREVIEW.map((item) => (
                <li className="preview-row" key={item.title}>
                  <span className="preview-kind">{item.kind}</span>
                  <span className="preview-title">{item.title}</span>
                  <span className="preview-lock" aria-label="Club Marsey">
                    ·
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="community-actions">
          <a
            className="editorial-button"
            href="https://wa.me/50672161394?text=Hola%20Marsey%2C%20quiero%20unirme%20al%20Club%20Marsey%20y%20recibir%20asesor%C3%ADa."
            target="_blank"
            rel="noopener noreferrer"
          >
            Unirme por WhatsApp
          </a>
          <a
            className="editorial-button editorial-button-quiet"
            href="#catalogo"
          >
            Explorar catálogo
          </a>
          <p className="community-note">Atención directa en Costa Rica.</p>
        </div>
      </div>
    </section>
  );
}
