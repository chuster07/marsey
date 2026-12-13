import catalogoData from "@/data/marsey-catalogo.json";

export type ProductoMarsey = {
  id: string;
  nombre: string;
  categoria: string;
  aptoHombres?: boolean;
  zona?: string;
  presentacion?: string;
  precio_crc: number;
  descripcion: string;
  imagen: string;
  badge?: string;
};

export type CategoriaMarsey = {
  slug: string;
  nombre: string;
  tituloSeo: string;
  descripcion: string;
};

export type BlogPostMarsey = {
  slug: string;
  titulo: string;
  resumen: string;
  fecha: string;
  categoria: string;
  lecturaMin: number;
  keywords: string[];
  contenido: { subtitulo: string; parrafo: string }[];
  productosRecomendados: string[];
};

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://marsey-one.vercel.app";

export const SITE_NAME = "Marsey Costa Rica";
export const WHATSAPP_NUMBER = catalogoData.meta.whatsapp || "50672161394";
export const CONTACT_EMAIL = "chuster2019@vitalessencecr.com";
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "G-6VVG0C7CBC";
export const GSC_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION || "google07ec2880a7c45034";

export const PRODUCTOS: ProductoMarsey[] =
  catalogoData.productos as ProductoMarsey[];

export const CATEGORIAS_MARSEY: CategoriaMarsey[] = [
  {
    slug: "maquillaje",
    nombre: "Maquillaje",
    tituloSeo: "Maquillaje Waterproof SEYTÚ en Costa Rica",
    descripcion:
      "Bases líquidas UP+, maquillaje compacto 2 en 1, labiales mate de larga duración y cosmética resistente al agua y al sudor en Costa Rica.",
  },
  {
    slug: "cuidado-facial",
    nombre: "Cuidado Facial",
    tituloSeo: "Cuidado Facial Botánico SEYTÚ en Costa Rica",
    descripcion:
      "Espumas limpiadoras, sueros con ácido hialurónico, cremas con FPS y rutinas hipoalergénicas para piel grasa, mixta, seca o sensible.",
  },
  {
    slug: "capilar",
    nombre: "Capilar",
    tituloSeo: "Cuidado Capilar SEYTÚ sin Parabenos en Costa Rica",
    descripcion:
      "Shampoos herbales, acondicionadores, mascarillas reparadoras y ampollas para fortalecer el cabello y controlar la caída.",
  },
  {
    slug: "corporal",
    nombre: "Corporal",
    tituloSeo: "Cuidado Corporal SEYTÚ en Costa Rica",
    descripcion:
      "Cremas corporales, exfoliantes, protección solar FPS 50+ y geles botánicos para hidratar y proteger la piel todos los días.",
  },
  {
    slug: "system",
    nombre: "System",
    tituloSeo: "Línea System Antiedad SEYTÚ en Costa Rica",
    descripcion:
      "Tratamientos cosméticos avanzados con péptidos, ácido hialurónico y antioxidantes para firmeza y luminosidad facial.",
  },
  {
    slug: "kits",
    nombre: "Kits",
    tituloSeo: "Kits y Rutinas Completas SEYTÚ en Costa Rica",
    descripcion:
      "Combinaciones recomendadas de limpieza, hidratación y maquillaje SEYTÚ listas para envío a todo Costa Rica.",
  },
];

export const BLOG_POSTS: BlogPostMarsey[] = [
  {
    slug: "maquillaje-waterproof-costa-rica-clima-humedo",
    titulo: "Maquillaje waterproof para el clima húmedo de Costa Rica: guía SEYTÚ",
    resumen:
      "Cómo lograr un acabado mate y duradero resistente al calor, la lluvia y el sudor sin obstruir los poros.",
    fecha: "2026-12-10",
    categoria: "Maquillaje",
    lecturaMin: 4,
    keywords: [
      "maquillaje waterproof Costa Rica",
      "SEYTÚ Maquillaje UP+",
      "maquillaje resistente al sudor",
    ],
    contenido: [
      {
        subtitulo: "1. Preparación ligera antes de la base",
        parrafo:
          "En climas húmedos el error más común es aplicar capas pesadas sin limpiar ni equilibrar el pH. Empieza con una espuma limpiadora suave y un tónico hidratante sin alcohol para controlar el brillo en la zona T.",
      },
      {
        subtitulo: "2. Primer facial para minimizar poros",
        parrafo:
          "El Primer Facial SEYTÚ crea una película sedosa que suaviza la textura de la piel y ayuda a que la base se fije por horas sin cuartearse.",
      },
      {
        subtitulo: "3. Base líquida UP+ y sellado inteligente",
        parrafo:
          "La Base Líquida UP+ con FPS 15 combina cobertura construible, fórmula hipoalergénica y resistencia al agua y sudor. Sella únicamente la zona T con el Maquillaje Compacto 2 en 1 para mantener luminosidad natural.",
      },
    ],
    productosRecomendados: [
      "sy-primer-facial-seytu",
      "sy-maquillaje-liquido-up-fps-15-9-tonos",
      "sy-maquillaje-compacto-2-en-1-8-tonos",
    ],
  },
  {
    slug: "rutina-cuidado-facial-seytu-paso-a-paso",
    titulo: "Rutina de cuidado facial SEYTÚ paso a paso (mañana y noche)",
    resumen:
      "Orden exacto para aplicar limpiador, tónico, suero con ácido hialurónico, contorno de ojos y protector solar.",
    fecha: "2026-12-08",
    categoria: "Cuidado Facial",
    lecturaMin: 5,
    keywords: [
      "rutina facial SEYTÚ",
      "suero hidratación profunda aloe vera",
      "cuidado facial Costa Rica",
    ],
    contenido: [
      {
        subtitulo: "Paso 1 y 2: Limpieza y equilibrio",
        parrafo:
          "Limpia el rostro mañana y noche para retirar sudor, protector solar y residuos ambientales. Aplica tónico hidratante a toques suaves para preparar la absorción de activos.",
      },
      {
        subtitulo: "Paso 3: Suero de hidratación profunda",
        parrafo:
          "Con la piel ligeramente húmeda, aplica el Suero Facial de Hidratación Profunda con Aloe Vera y ácido hialurónico para devolver elasticidad y frescura inmediata.",
      },
      {
        subtitulo: "Paso 4: Protección solar todos los días",
        parrafo:
          "Incluso en días nublados en Costa Rica, el protector solar facial FPS 50 es indispensable para prevenir manchas y envejecimiento prematuro.",
      },
    ],
    productosRecomendados: [
      "sy-tonico-hidratante",
      "sy-suero-facial-de-hidratacion-profunda-con-aloe-vera",
      "sy-protector-solar-facial-fps-50",
    ],
  },
  {
    slug: "como-elegir-tono-maquillaje-liquido-up-seytu",
    titulo: "Cómo elegir tu tono exacto de Maquillaje Líquido UP+ SEYTÚ",
    resumen:
      "Consejos prácticos de subtono cálido, neutro o frío para acertar con tu base SEYTÚ al pedir en línea.",
    fecha: "2026-12-05",
    categoria: "Maquillaje",
    lecturaMin: 4,
    keywords: [
      "tonos maquillaje UP+ SEYTÚ",
      "subtono piel maquillaje",
      "comprar maquillaje SEYTÚ Costa Rica",
    ],
    contenido: [
      {
        subtitulo: "Identifica tu subtono con luz natural",
        parrafo:
          "Observa tu piel junto a una ventana con luz de día: si tu piel se inclina al dorado o durazno tienes subtono cálido; si se inclina al rosado es frío; si combina ambos es neutro.",
      },
      {
        subtitulo: "Asesoría personalizada por WhatsApp",
        parrafo:
          "En Marsey te ayudamos a confirmar tu tono exacto antes de enviar tu pedido para que tu base funda de forma natural entre rostro y cuello.",
      },
    ],
    productosRecomendados: [
      "sy-maquillaje-liquido-up-fps-15-9-tonos",
      "sy-maquillaje-compacto-2-en-1-8-tonos",
      "sy-labial-liquido-mate-kenya-vergara-8-tonos",
    ],
  },
  {
    slug: "cosmetica-hipoalergenica-sin-parabenos-seytu",
    titulo: "Por qué elegir cosmética hipoalergénica y libre de parabenos",
    resumen:
      "Beneficios reales para pieles sensibles, reactivas o propensas a imperfecciones con ingredientes botánicos.",
    fecha: "2026-12-02",
    categoria: "Cuidado Facial",
    lecturaMin: 4,
    keywords: [
      "cosmética hipoalergénica Costa Rica",
      "maquillaje sin parabenos",
      "SEYTÚ libre de crueldad animal",
    ],
    contenido: [
      {
        subtitulo: "Menos irritación en uso diario",
        parrafo:
          "Las fórmulas dermatológicamente probadas y libres de parabenos reducen el riesgo de enrojecimiento, picazón o brotes cuando usas maquillaje todos los días.",
      },
      {
        subtitulo: "Ingredientes botánicos de soporte",
        parrafo:
          "Extractos como aloe vera, vitamina E, moringa y hamamelis acompañan la barrera cutánea mientras aportan color y acabado profesional.",
      },
    ],
    productosRecomendados: [
      "sy-omniplus-gel-premium",
      "sy-crema-hidratante-de-dia-fps-20",
      "sy-suero-facial-de-hidratacion-profunda-con-aloe-vera",
    ],
  },
];

export function formatCRC(amount: number): string {
  return `₡${Number(amount || 0).toLocaleString("es-CR")}`;
}

export function normalizeImagePath(img: string): string {
  if (!img) return "/images/favicon-marsey.png";
  if (img.startsWith("http://") || img.startsWith("https://") || img.startsWith("/")) {
    return img;
  }
  return `/${img}`;
}

export function getProductById(slug: string): ProductoMarsey | undefined {
  return PRODUCTOS.find((p) => p.id === slug);
}

export function getCategoryBySlug(slug: string): CategoriaMarsey | undefined {
  return CATEGORIAS_MARSEY.find((c) => c.slug === slug);
}

export function getCategorySlugByName(nombre: string): string {
  const found = CATEGORIAS_MARSEY.find(
    (c) => c.nombre.toLowerCase() === nombre.toLowerCase(),
  );
  return found ? found.slug : "maquillaje";
}

export function getProductsByCategory(categoriaNombre: string): ProductoMarsey[] {
  return PRODUCTOS.filter(
    (p) => p.categoria.toLowerCase() === categoriaNombre.toLowerCase(),
  );
}

export function getBlogPostBySlug(slug: string): BlogPostMarsey | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}

export function buildWhatsAppUrl(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}
