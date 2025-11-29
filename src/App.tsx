import { useEffect, useMemo, useState } from 'react'
import type { IconType } from 'react-icons'
import {
  PiArmchairLight,
  PiCalendarCheckLight,
  PiClockLight,
  PiCoffeeBeanLight,
  PiCoffeeLight,
  PiFeatherLight,
  PiHandHeartLight,
  PiLeafLight,
  PiMapPinLight,
  PiMusicNoteSimpleLight,
  PiUsersLight,
  PiShoppingCartSimpleLight,
  PiPlusLight,
  PiMinusLight,
  PiSealPercentLight,
  PiLightningLight,
} from 'react-icons/pi'
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa6'
import { PiListLight, PiXLight } from 'react-icons/pi'

const featuredDrinks = [
  {
    name: "Latte Bruma",
    description: "Suave espresso de origen único con leche vaporizada y espuma de panela.",
    price: "$4.80",
  },
  {
    name: "Cold Brew Cacao",
    description: "Infusión fría de 18 horas con notas de cacao, servida con hielo y un toque de canela.",
    price: "$4.50",
  },
  {
    name: "Capuchino Especiado",
    description: "Blend de especias amazónicas, leche de avena y un final de cardamomo.",
    price: "$5.20",
  },
]

const pairings = [
  {
    name: "Torta de Nuez y Miel",
    description: "Crocante por fuera, húmeda por dentro. Glaseado de miel de bosque nativo.",
  },
  {
    name: "Croissant de Castañas",
    description: "Masa laminada con mantequilla artesanal y castañas caramelizadas.",
  },
  {
    name: "Galletas Bruma",
    description: "Chip de chocolate negro y sal de mar. Perfectas para compartir (o no).",
  },
]

const experiences: Array<{ title: string; detail: string; icon: IconType }> = [
  {
    title: "Tostado lento",
    detail: "Seleccionamos granos de pequeños productores y los tostamos en lotes reducidos para resaltar notas achocolatadas.",
    icon: PiCoffeeBeanLight,
  },
  {
    title: "Rituales de calma",
    detail: "Cada bebida se prepara sin prisa, cuidando la ritualidad y el aroma que convierte cada visita en una pausa consciente.",
    icon: PiFeatherLight,
  },
  {
    title: "Diseño acogedor",
    detail: "Iluminación cálida, texturas naturales y zonas lounge que evocan la serenidad de la niebla matutina.",
    icon: PiArmchairLight,
  },
]

const testimonials = [
  {
    name: "Camila · Artista visual",
    text: "Bruma es mi refugio creativo. El aroma del café y la calma del espacio me hacen volver cada semana.",
  },
  {
    name: "Martín · Barista invitado",
    text: "El respeto por el grano es notable. Aquí se disfruta el café como una experiencia completa, no solo una bebida.",
  },
  {
    name: "Laura · Emprendedora",
    text: "Se siente la calidez desde que entras. La atención y el menú dulce son una combinación perfecta.",
  },
]

type Product = {
  id: string
  name: string
  description: string
  price: number
  category: string
  tags?: string[]
  image: string
}

const products: Product[] = [
  {
    id: "espresso-selva",
    name: "Espresso Selva Oscura",
    description: "Blend de granos amazónicos tostados medio, servido con una mini tableta de cacao 70%.",
    price: 3200,
    category: "Bebidas calientes",
    tags: ["Signature", "Origen único"],
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "latte-panela",
    name: "Latte Panela & Especias",
    description: "Leche vaporizada con infusión de cardamomo y panela orgánica. Espuma sedosa.",
    price: 3600,
    category: "Bebidas calientes",
    tags: ["Temporada", "Vegetariano"],
    image: "https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "coldbrew-cacao",
    name: "Cold Brew Cacao Nativo",
    description: "Infusión fría de 18 horas con cacao rallado y notas cítricas. Servido con hielo artesanal.",
    price: 3400,
    category: "Bebidas frías",
    tags: ["Enfriado lento"],
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "affogato-castanas",
    name: "Affogato Castañas",
    description: "Helado casero de castañas con shot de espresso y lluvia de nibs de cacao.",
    price: 4100,
    category: "Postres",
    tags: ["Para compartir"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "galleta-selvatica",
    name: "Galletas Selva Tranquila",
    description: "Mix de nueces, semillas tostadas y trozos de chocolate negro con sal marina.",
    price: 2300,
    category: "Panadería",
    tags: ["Vegano"],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "kombucha-bruma",
    name: "Kombucha Bruma",
    description: "Fermento casero con guayaba y lima, final burbujeante y refrescante.",
    price: 2900,
    category: "Bebidas frías",
    tags: ["Probiótico"],
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cappuccino-lucuma",
    name: "Cappuccino Lúcuma & Flor de Sal",
    description: "Espresso doble con leche vaporizada y crema de lúcuma, terminado con flor de sal marina.",
    price: 3800,
    category: "Bebidas calientes",
    tags: ["Signature"],
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "matcha-coco",
    name: "Matcha Coco Selva",
    description: "Matcha ceremonial con leche de coco tostado y sirope de piloncillo.",
    price: 3500,
    category: "Bebidas calientes",
    tags: ["Vegetariano"],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "americano-copal",
    name: "Americano Copal Ahumado",
    description: "Espresso diluido con infusión de copal y ralladura de naranja deshidratada.",
    price: 3000,
    category: "Bebidas calientes",
    tags: ["Sin lácteos"],
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "chocolate-selva",
    name: "Chocolate Selva Profunda",
    description: "Bebida caliente de cacao amazónico con leche de almendras, pimienta rosa y espuma de coco.",
    price: 3400,
    category: "Bebidas calientes",
    tags: ["Vegano"],
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "limonada-maracuya",
    name: "Limonada Maracuyá & Menta",
    description: "Limonada refrescante con maracuyá amazónico y bouquet de menta fresca.",
    price: 2600,
    category: "Bebidas frías",
    tags: ["Sin cafeína"],
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "frappe-coco",
    name: "Frappé Coco Brumoso",
    description: "Café frío batido con crema de coco, hielo picado y escamas de chocolate amargo.",
    price: 3600,
    category: "Bebidas frías",
    tags: ["Sin gluten"],
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "spritz-guayaba",
    name: "Spritz de Guayaba & Lima",
    description: "Soda artesanal, cordial de guayaba, lima fresca y hierbabuena macerada.",
    price: 2800,
    category: "Bebidas frías",
    tags: ["Sin cafeína"],
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "coldbrew-pitaya",
    name: "Cold Brew Pitaya",
    description: "Cold brew infusionado con pitaya y anís estrellado, servido con hielo translúcido.",
    price: 3700,
    category: "Bebidas frías",
    tags: ["Signature"],
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "tostada-amazonica",
    name: "Tostada Amazónica",
    description: "Pan de masa madre, puré de palta, tahini de cacao y pickles de cebolla morada.",
    price: 4200,
    category: "Salados",
    tags: ["Vegetariano"],
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "sandwich-tempeh",
    name: "Sándwich Tempeh & Nuez",
    description: "Pan brioche, tempeh glaseado, hojas baby y aderezo de nuez pecán.",
    price: 4500,
    category: "Salados",
    tags: ["Vegano"],
    image: "https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "arepa-amazonia",
    name: "Arepa Amazónica",
    description: "Arepa de yuca rellena con hongos portobello, queso fresco y chimichurri de hierbas.",
    price: 4300,
    category: "Salados",
    tags: ["Sin gluten"],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "tartin-camote",
    name: "Tartín de Camote y Queso Azul",
    description: "Base crocante con puré de camote especiado, queso azul y nueces tostadas.",
    price: 4600,
    category: "Salados",
    tags: ["Vegetariano"],
    image: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ensalada-quinoa",
    name: "Ensalada Quinoa Tibia",
    description: "Quinoa roja, vegetales asados, pistachos y dressing cítrico con yogur de búfala.",
    price: 4400,
    category: "Salados",
    tags: ["Sin TACC"],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "wrap-pollo",
    name: "Wrap de Pollo y Achiote",
    description: "Tortilla artesanal, pollo braseado al achiote, verduras crocantes y mayo de chipotle.",
    price: 4500,
    category: "Salados",
    tags: ["Proteico"],
    image: "https://images.unsplash.com/photo-1576402187878-974f70c890a5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cheesecake-maracuya",
    name: "Cheesecake Maracuyá Silvestre",
    description: "Textura ultra cremosa con coulis de maracuyá y crumble de almendras.",
    price: 3900,
    category: "Postres",
    tags: ["Gluten friendly"],
    image: "https://images.unsplash.com/photo-1470321386426-0d02424c4296?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "brownie-cafe",
    name: "Brownie Café & Nibs",
    description: "Brownie húmedo con espresso reducido y nibs de cacao tostado.",
    price: 2700,
    category: "Postres",
    tags: ["Sin TACC"],
    image: "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "roll-canela",
    name: "Roll de Canela Amazónica",
    description: "Roll trenzado con canela de Ceylán, cardamomo y glaseado de panela.",
    price: 3100,
    category: "Panadería",
    tags: ["Temporada"],
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "granola-cafe",
    name: "Granola Café Crocante",
    description: "Granola horneada con miel de yateí, chips de coco y polvo de espresso.",
    price: 2500,
    category: "Panadería",
    tags: ["Vegano"],
    image: "https://images.unsplash.com/photo-1584282573065-1fd5c0c8f53f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "medialuna-harina",
    name: "Medialuna de Harina de Algarroba",
    description: "Masa laminada con harina de algarroba, rellena de dulce de leche orgánico.",
    price: 3200,
    category: "Panadería",
    tags: ["Signature"],
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "pan-banana",
    name: "Pan de Banana y Especias",
    description: "Pan húmedo con banana caramelizada, nueces y toque de cardamomo.",
    price: 3000,
    category: "Panadería",
    tags: ["Vegetariano"],
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "bagel-salmon",
    name: "Bagel de Salmón y Eneldo",
    description: "Bagel tostado, salmón curado, queso crema de eneldo y pepinos encurtidos.",
    price: 4800,
    category: "Panadería",
    tags: ["Proteico"],
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "mousse-chocolate",
    name: "Mousse Chocolate Amazona",
    description: "Mousse aireado de chocolate 80%, crocante de cacao y frutos rojos macerados.",
    price: 3800,
    category: "Postres",
    tags: ["Sin gluten"],
    image: "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "tiramisu-cafe",
    name: "Tiramisú Bruma",
    description: "Capas de mascarpone liviano, sabayón de espresso y bizcochos de vainilla artesanal.",
    price: 4100,
    category: "Postres",
    tags: ["Clásico"],
    image: "https://images.unsplash.com/photo-1542042161784-26ab9e041d1c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "flan-panela",
    name: "Flan de Panela",
    description: "Flan sedoso con caramelo de panela y chantilly de leche condensada.",
    price: 3300,
    category: "Postres",
    tags: ["Sin TACC"],
    image: "https://images.unsplash.com/photo-1613470207923-9b527ec75b0b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "budin-chia",
    name: "Budín de Chía y Coco",
    description: "Capas de chía hidratada en leche de coco, compota de mango y crumble de almendras.",
    price: 3200,
    category: "Postres",
    tags: ["Vegano"],
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=600&q=80",
  },
]

const promotionHighlights = [
  { icon: PiSealPercentLight, label: "Packs desayuno", description: "20% off antes de las 11:00" },
  { icon: PiLightningLight, label: "Happy hour frío", description: "2x1 en cold brew de 17:00 a 19:00" },
  { icon: PiCoffeeBeanLight, label: "Suscripción Bruma", description: "Bolsa de café de origen cada semana" },
]

function App() {
  const [cart, setCart] = useState<Record<string, number>>({})
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const categories = useMemo(() => ["Todos", ...Array.from(new Set(products.map((item) => item.category)))], [])
  const navLinks = useMemo(
    () => [
      { label: "Menú", href: "#menu" },
      { label: "Experiencia", href: "#experiencia" },
      { label: "Historia", href: "#historia" },
      { label: "Visítanos", href: "#visitanos" },
    ],
    [],
  )

  const currencyFormatter = useMemo(
    () =>
      new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        minimumFractionDigits: 0,
      }),
    [],
  )

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "Todos") return products
    return products.filter((product) => product.category === selectedCategory)
  }, [selectedCategory])

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([productId, quantity]) => {
        const product = products.find((item) => item.id === productId)
        if (!product) return null
        return { product, quantity, lineTotal: product.price * quantity }
      })
      .filter((entry): entry is { product: Product; quantity: number; lineTotal: number } => entry !== null)
  }, [cart])

  const cartTotal = useMemo(() => cartItems.reduce((total, item) => total + item.lineTotal, 0), [cartItems])

  const whatsappNumber = "5491155551234"

  const whatsappMessage = useMemo(() => {
    if (!cartItems.length) {
      return "Hola Bruma Café, me gustaría hacer un pedido."
    }
    const lines = cartItems.map(
      ({ product, quantity }) => `- ${product.name} x ${quantity} (${currencyFormatter.format(product.price * quantity)})`,
    )
    return [
      "Hola Bruma Café, me gustaría confirmar este pedido:",
      "",
      ...lines,
      "",
      `Total estimado: ${currencyFormatter.format(cartTotal)}`,
      "¿Podrían confirmarme disponibilidad? Muchas gracias.",
    ].join("\n")
  }, [cartItems, cartTotal, currencyFormatter])

  const whatsappUrl = useMemo(
    () => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
    [whatsappMessage, whatsappNumber],
  )

  const addToCart = (productId: string) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }))
  }

  const decreaseFromCart = (productId: string) => {
    setCart((prev) => {
      const current = prev[productId] ?? 0
      if (current <= 1) {
        const nextCart = { ...prev }
        delete nextCart[productId]
        return nextCart
      }
      return {
        ...prev,
        [productId]: current - 1,
      }
    })
  }

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const nextCart = { ...prev }
      delete nextCart[productId]
      return nextCart
    })
  }

  const clearCart = () => setCart({})

  useEffect(() => {
    const animatedElements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-animate]:not(.animate__animated)'),
    )
    if (!animatedElements.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const target = entry.target as HTMLElement
          const animation = target.dataset.animate ?? ''
          const delay = target.dataset.animateDelay ?? ''
          const speed = target.dataset.animateSpeed ?? ''

          target.classList.remove('opacity-0')
          target.classList.add('animate__animated')

          if (animation) {
            animation.split(' ').forEach((cls) => cls && target.classList.add(cls))
          }
          if (delay) {
            if (delay.includes('animate__')) {
              delay.split(' ').forEach((cls) => cls && target.classList.add(cls))
            } else {
              target.style.setProperty('--animate-delay', delay)
              target.style.animationDelay = delay
            }
          }
          if (speed) {
            speed.split(' ').forEach((cls) => cls && target.classList.add(cls))
          }

          observer.unobserve(target)
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -10%' },
    )

    animatedElements.forEach((element) => {
      if (!element.classList.contains('opacity-0') && !element.classList.contains('animate__animated')) {
        element.classList.add('opacity-0')
      }
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [filteredProducts])

  return (
    <div className="min-h-screen bg-[#f4ebe2] text-stone-900">
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-[#f4ebe2]/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4 animate__animated animate__fadeInDown">
          <a href="#inicio" className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#5b3a29]" onClick={() => setIsMenuOpen(false)}>
            <PiCoffeeLight className="h-6 w-6 text-[#5b3a29]" aria-hidden="true" />
            Bruma Café
          </a>
          <nav className="hidden gap-4 text-sm font-medium uppercase tracking-[0.2em] text-stone-600 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3 py-1 transition hover:text-[#5b3a29] after:absolute after:left-1/2 after:top-full after:h-[2px] after:w-0 after:-translate-x-1/2 after:bg-[#5b3a29] after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#reserva"
            className="hidden items-center gap-2 rounded-full bg-[#5b3a29] px-4 py-2 text-sm font-semibold text-[#f8f3ed] shadow-md shadow-[#5b3a29]/20 transition hover:-translate-y-0.5 hover:shadow-lg md:inline-flex"
          >
            <PiCalendarCheckLight className="h-4 w-4" />
            Reservar mesa
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex items-center justify-center rounded-full border border-transparent p-2 text-[#5b3a29] transition hover:border-[#5b3a29]/20 hover:bg-[#5b3a29]/10 md:hidden"
            aria-label="Abrir menú"
          >
            {isMenuOpen ? <PiXLight className="h-6 w-6" /> : <PiListLight className="h-6 w-6" />}
          </button>

          <div
            className={`absolute right-0 top-full mt-2 w-full max-w-xs origin-top-right rounded-3xl border border-[#d9c5b2] bg-white/95 p-6 text-sm font-semibold uppercase tracking-[0.25em] text-[#5b3a29] shadow-lg shadow-[#5b3a29]/15 transition md:hidden ${
              isMenuOpen ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
            }`}
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                  <span className="h-[1px] flex-1 translate-x-4 bg-[#d9c5b2]"></span>
                </a>
              ))}
              <a
                href="#reserva"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#5b3a29] px-4 py-2 text-xs text-[#f8f3ed] shadow-md shadow-[#5b3a29]/25 transition hover:-translate-y-0.5 hover:shadow-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <PiCalendarCheckLight className="h-4 w-4" />
                Reservar mesa
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main id="inicio" className="relative overflow-hidden">
        <section className="relative flex h-[100svh] items-center justify-center">
          <div className="absolute inset-0">
            <img
              className="h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=1920&q=80"
              alt="Barista preparando café de especialidad en una barra acogedora"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
          </div>
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center text-white animate__animated animate__fadeInUp">
            <span className="inline-flex items-center gap-3 rounded-full border border-white/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.5em] text-white/80">
              <PiCoffeeLight className="h-4 w-4" />
              Cafetería de autor
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Bruma Café: el arte de saborear cada sorbo con calma
            </h1>
            <p className="hidden h-tall:block max-w-2xl text-base text-white/80 md:text-lg">
              Una experiencia inmersiva en café de especialidad, sabores amazónicos y rituales que honran el tiempo. Descubre nuestro refugio en tonos tierra envuelto en la serenidad de la bruma.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-[#5b3a29] shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <PiCoffeeBeanLight className="h-5 w-5" />
                Explorar menú
              </a>
              <a
                href="#reserva"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <PiCalendarCheckLight className="h-5 w-5" />
                Reservar pausa
              </a>
            </div>
            <div className="flex w-full flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 px-6 py-5 text-left shadow-lg shadow-black/20 backdrop-blur md:flex-row md:items-center md:justify-between">
              <p className="flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-white/70">
                <PiCalendarCheckLight className="h-8 w-8 text-white" />
                Agenda Bruma
              </p>
              <div className="flex flex-col gap-3 text-sm text-white/90 md:flex-row md:items-center md:gap-6">
                <div className="flex items-center gap-2">
                  <PiClockLight className="h-8 w-8 text-white/80" />
                  <span>Lunes a Domingo · 08:00 — 21:00</span>
                </div>
                <div className="flex items-center gap-2">
                  <PiUsersLight className="h-8 w-8 text-white/80" />
                  <span>Reservas privadas · Talleres mensuales</span>
                </div>
                <div className="flex items-center gap-2">
                  <PiMusicNoteSimpleLight className="h-8 w-8 text-white/80" />
                  <span>Música viva y catas guiadas</span>
                </div>
              </div>
              <a
                href="#visitanos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:bg-white/10"
              >
                <PiMapPinLight className="h-7 w-7 text-white/80" />
                Cómo llegar
        </a>
      </div>
          </div>
        </section>

        <section id="experiencia" className="relative mx-auto max-w-full scroll-mt-24 bg-[#f4ebe2]">
          <div className="mx-auto max-w-6xl px-6 pt-24 pb-32">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-center">
            <div className="opacity-0" data-animate="animate__fadeInLeft">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#8d6953]">Nuestro ritmo</p>
              <h2 className="mt-4 text-4xl font-semibold text-[#3f2a20]">Una experiencia pensada para habitar el tiempo</h2>
              <p className="mt-4 text-base text-stone-600">
                Diseñamos cada detalle para honrar la calma: desde el sonido ambiente hasta la iluminación. Bruma es un espacio
                donde el café se disfruta sin apuro, con gestos sencillos que hacen la diferencia.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {experiences.map((item, index) => {
                const Icon = item.icon
                const delaySeconds = Number(((index % 3) * 0.15).toFixed(2))
                return (
                  <div
                    key={item.title}
                    className="group rounded-3xl border border-[#d9c5b2] bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:bg-white opacity-0"
                    data-animate="animate__fadeInUp"
                    data-animate-delay={delaySeconds ? `${delaySeconds}s` : undefined}
                    data-animate-speed="animate__fast"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#d9c5b2] bg-[#f7efe5] text-[#5b3a29]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#5b3a29]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.detail}</p>
                  </div>
                )
              })}
            </div>
          </div>
          </div>
          <div className="pointer-events-none relative z-10 -mt-12 overflow-hidden leading-none">
            <svg className="block h-32 w-full" preserveAspectRatio="none" viewBox="0 0 1440 120" role="img" aria-hidden="true">
              <path
                fill="#f4ebe2"
                d="M0,45C120,60,240,75,360,74C480,73,600,57,720,48C840,39,960,36,1080,44C1200,52,1320,70,1380,79L1440,88V0H0Z"
              />
              <path
                fill="#f8f3ed"
                d="M0,70C120,90,240,110,360,108C480,106,600,82,720,74C840,66,960,74,1080,83C1200,92,1320,104,1380,108L1440,112V120H0Z"
              />
            </svg>
          </div>
        </section>

        <section id="ordenar" className="relative bg-[#f8f3ed]">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <header className="mx-auto max-w-3xl text-center opacity-0" data-animate="animate__fadeInUp">
              <span className="inline-flex items-center gap-3 rounded-full border border-[#d9c5b2] px-5 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-[#8d6953]">
                <PiShoppingCartSimpleLight className="h-4 w-4" />
                Pedido Bruma
              </span>
              <h2 className="mt-5 text-4xl font-semibold text-[#3f2a20]">Arma tu pedido para retirar o disfrutar en el local</h2>
              <p className="mt-4 text-base text-stone-600">
                Elige tus favoritos, suma maridajes y confírmanos por WhatsApp. Prepararemos todo a ritmo calmado pero con la
                dedicación del primer sorbo.
              </p>
            </header>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {promotionHighlights.map(({ icon: Icon, label, description }, index) => {
                const delaySeconds = index === 0 ? 0 : index === 1 ? 0.2 : index === 2 ? 0.4 : 0
                return (
                  <div
                    key={label}
                    className="rounded-3xl border border-[#e6d5c4] bg-white/70 p-6 shadow-sm shadow-[#8d6953]/10 transition hover:-translate-y-1 hover:bg-white opacity-0"
                    data-animate="animate__fadeInUp"
                    data-animate-delay={delaySeconds ? `${delaySeconds}s` : undefined}
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d9c5b2] bg-[#f7efe5] text-[#5b3a29]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#5b3a29]">{label}</h3>
                    <p className="mt-2 text-sm text-stone-600">{description}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-16 grid gap-10 lg:grid-cols-[1.8fr_1fr]">
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-3">
                  {categories.map((category) => {
                    const isActive = selectedCategory === category
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={[
                          "rounded-full border px-5 py-2 text-sm font-semibold transition",
                          isActive
                            ? "border-[#5b3a29] bg-[#5b3a29] text-[#f8f3ed] shadow-md shadow-[#5b3a29]/20"
                            : "border-[#d9c5b2] bg-white text-[#5b3a29] hover:border-[#5b3a29]/40 hover:text-[#3f2a20]",
                        ].join(" ")}
                      >
                        {category}
                      </button>
                    )
                  })}
                </div>

                <div className="relative mt-8 h-[640px]">
                  <div className="h-full overflow-y-auto pr-4 scrollbar-hide">
                    <div className="grid gap-7 sm:grid-cols-2">
                      {filteredProducts.map((product, index) => {
                        const quantity = cart[product.id] ?? 0
                        const delaySeconds = Number(((index % 4) * 0.15).toFixed(2))
                        return (
                          <article
                            key={product.id}
                            className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#e6d5c4] bg-white shadow-sm shadow-[#8d6953]/15 transition hover:-translate-y-1 hover:shadow-xl opacity-0"
                            data-animate="animate__fadeInUp"
                            data-animate-delay={delaySeconds ? `${delaySeconds}s` : undefined}
                          >
                            <div className="relative h-48 overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
                              <div className="absolute bottom-4 left-4 rounded-full bg-black/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/85">
                                {product.category}
                              </div>
                            </div>
                            <div className="flex flex-1 flex-col gap-4 p-6">
                              <div>
                                <h3 className="text-xl font-semibold text-[#3f2a20]">{product.name}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-600">{product.description}</p>
                              </div>
                              {product.tags && (
                                <div className="flex flex-wrap gap-2">
                                  {product.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-full border border-[#d9c5b2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8d6953]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                              <div className="mt-auto flex items-center justify-between">
                                <span className="text-lg font-semibold text-[#5b3a29]">
                                  {currencyFormatter.format(product.price)}
                                </span>
                                {quantity === 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => addToCart(product.id)}
                                    className="inline-flex items-center gap-2 rounded-full bg-[#5b3a29] px-4 py-2 text-sm font-semibold text-[#f8f3ed] shadow-md shadow-[#5b3a29]/20 transition hover:-translate-y-0.5 hover:shadow-lg"
                                  >
                                    <PiPlusLight className="h-4 w-4" />
                                    Agregar
                                  </button>
                                ) : (
                                  <div className="flex items-center gap-3">
                                    <button
                                      type="button"
                                      onClick={() => decreaseFromCart(product.id)}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d9c5b2] text-[#5b3a29] transition hover:border-[#5b3a29]"
                                    >
                                      <PiMinusLight className="h-4 w-4" />
                                    </button>
                                    <span className="min-w-[2rem] text-center text-sm font-semibold text-[#3f2a20]">
                                      {quantity}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => addToCart(product.id)}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#5b3a29] bg-[#5b3a29] text-[#f8f3ed] transition hover:-translate-y-0.5 hover:border-[#3f2a20] hover:bg-[#3f2a20]"
                                    >
                                      <PiPlusLight className="h-4 w-4" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </article>
                        )
                      })}
                      {filteredProducts.length === 0 && (
                        <div className="sm:col-span-2">
                          <p className="rounded-3xl border border-dashed border-[#d9c5b2] bg-white/80 px-6 py-16 text-center text-sm text-[#8d6953]">
                            Estamos renovando nuestras opciones de esta categoría. Vuelve pronto o elige otra propuesta.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#f8f3ed] to-transparent" aria-hidden />
                </div>
              </div>

              <aside
                className="flex h-[640px] flex-col rounded-[2.5rem] border border-[#d9c5b2] bg-white/90 p-8 shadow-xl shadow-[#5b3a29]/15 backdrop-blur opacity-0"
                data-animate="animate__fadeInRight"
                data-animate-delay="0.3s"
              >
                <header className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#8d6953]">Tu carrito</p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#3f2a20]">Resumen</h3>
                  </div>
                  <div className="rounded-full bg-[#f7efe5] p-2 text-[#5b3a29]">
                    <PiShoppingCartSimpleLight className="h-6 w-6" />
                  </div>
                </header>
                <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-1 scrollbar-hide">
                  {cartItems.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-[#d9c5b2] bg-[#f8f3ed] px-4 py-6 text-sm text-stone-600">
                      Aún no sumaste productos. Elige tus favoritos y prepararemos tu pedido con calma.
                    </p>
                  ) : (
                    cartItems.map(({ product, quantity, lineTotal }) => (
                      <div
                        key={product.id}
                        className="flex items-start justify-between rounded-2xl border border-[#f0e4d6] bg-white/90 px-4 py-4"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#3f2a20]">{product.name}</p>
                          <p className="text-xs text-stone-500">
                            {currencyFormatter.format(product.price)} · Cantidad {quantity}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <p className="text-sm font-semibold text-[#5b3a29]">
                            {currencyFormatter.format(lineTotal)}
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => decreaseFromCart(product.id)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#d9c5b2] text-[#5b3a29] transition hover:border-[#5b3a29]"
                            >
                              <PiMinusLight className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => addToCart(product.id)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#5b3a29] bg-[#5b3a29] text-[#f8f3ed] transition hover:-translate-y-0.5 hover:border-[#3f2a20] hover:bg-[#3f2a20]"
                            >
                              <PiPlusLight className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8d6953] transition hover:text-[#5b3a29]"
                            >
                              Quitar
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-8 space-y-4">
                  <div className="flex items-center justify-between text-sm text-stone-600">
                    <span>Subtotal</span>
                    <span>{currencyFormatter.format(cartTotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-600">
                    <span>Retiro en local</span>
                    <span>Sin cargo</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-semibold text-[#3f2a20]">
                    <span>Total estimado</span>
                    <span>{currencyFormatter.format(cartTotal)}</span>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex flex-1 items-center justify-center rounded-full border border-[#d9c5b2] px-5 py-3 text-sm font-semibold text-[#8d6953] transition hover:border-[#5b3a29] hover:text-[#5b3a29] disabled:cursor-not-allowed disabled:border-[#e6d5c4] disabled:text-[#c9b5a3]"
                      disabled={!cartItems.length}
                    >
                      Vaciar carrito
        </button>
                    {cartItems.length ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5b3a29] px-5 py-3 text-sm font-semibold text-[#f8f3ed] shadow-md shadow-[#5b3a29]/25 transition hover:-translate-y-0.5 hover:shadow-xl"
                      >
                        <PiShoppingCartSimpleLight className="h-5 w-5" />
                        Confirmar
                      </a>
                    ) : (
                      <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#e6d5c4] px-5 py-3 text-sm font-semibold text-white/80">
                        <PiShoppingCartSimpleLight className="h-5 w-5" />
                        Selecciona productos
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-500">
                    Al confirmar, abriremos WhatsApp con un mensaje pre armado. Nuestro equipo responderá en menos de 15 minutos.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="historia" className="relative scroll-mt-24 bg-[#5b3a29] text-[#f8f3ed]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-10" />
          <div className="relative mx-auto max-w-6xl px-6 py-24">
            <div className="grid gap-16 md:grid-cols-2">
              <div className="opacity-0" data-animate="animate__fadeInLeft">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#f8f3ed]/80">Historia Bruma</p>
                <h2 className="mt-4 text-4xl font-semibold">Un refugio inspirado en la selva</h2>
                <p className="mt-4 text-base text-[#f8f3ed]/90">
                  Bruma Café nace del encuentro entre dos hermanos baristas y una exploradora de la Amazonía. Después de convivir con
                  comunidades que protegen la fauna local, decidimos crear un espacio urbano que honre la calma y los sabores del
                  bosque tropical.
                </p>
                <p className="mt-4 text-base text-[#f8f3ed]/90">
                  Nuestro compromiso es trabajar con productores que fomenten prácticas regenerativas, apoyando procesos lentos y
                  conscientes.
                </p>
              </div>
              <div
                className="space-y-6 opacity-0"
                data-animate="animate__fadeInRight"
                data-animate-delay="1s"
              >
                <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white">
                    <PiLeafLight className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">Simbología de la bruma</h3>
                  <p className="mt-3 text-sm text-[#f8f3ed]/85">
                    La bruma nos recuerda que los grandes placeres requieren tiempo. Su presencia suave y colores tierra inspiran
                    la paleta marrón y beige que viste nuestra cafetería.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white">
                    <PiHandHeartLight className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">Impacto positivo</h3>
                  <p className="mt-3 text-sm text-[#f8f3ed]/85">
                    Donamos el 2% de cada venta a proyectos de conservación de fauna, reforestación y programas de educación ambiental
                    en la región.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="relative scroll-mt-24 bg-[#f8f3ed]">
          <div className="absolute -top-10 left-0 right-0 mx-auto h-20 w-20 rounded-full bg-[#d1bba7] blur-2xl" />
          <div className="mx-auto max-w-6xl px-6 pt-24 pb-32">
            <header className="mx-auto max-w-3xl text-center opacity-0" data-animate="animate__fadeInUp">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#8d6953]">Selección Bruma</p>
              <h2 className="mt-4 text-4xl font-semibold text-[#3f2a20]">Bebidas que abrazan el paladar</h2>
              <p className="mt-4 text-base text-stone-600">
                Cada semana renovamos el menú con bebidas inspiradas en la selva tropical. Siempre con un equilibrio perfecto entre
                dulzor, textura y aromas tostados.
              </p>
            </header>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {featuredDrinks.map((drink) => (
                <article
                  key={drink.name}
                  className="flex h-full flex-col rounded-3xl border border-stone-200 bg-[#fbf6f0] p-6 shadow-sm shadow-[#8d6953]/10 transition hover:-translate-y-1 hover:shadow-lg opacity-0"
                  data-animate="animate__fadeInUp"
                >
                  <h3 className="text-xl font-semibold text-[#5b3a29]">{drink.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">{drink.description}</p>
                  <span className="mt-6 inline-flex items-center justify-between text-sm font-semibold text-[#8d6953]">
                    Precio sugerido{" "}
                    <span className="rounded-full bg-[#f0e4d6] px-3 py-1 text-base text-[#5b3a29]">{drink.price}</span>
                  </span>
                </article>
              ))}
            </div>
            <div
              className="mt-16 grid gap-6 rounded-[3rem] border border-[#d9c5b2] bg-[#f7efe5] p-8 md:grid-cols-[1.3fr_1fr] opacity-0"
              data-animate="animate__fadeInUp"
              data-animate-delay="animate__delay-1s"
            >
              <div>
                <h3 className="text-2xl font-semibold text-[#3f2a20]">Maridajes artesanales</h3>
                <p className="mt-4 text-sm text-stone-600">
                  Nuestros panificados y postres se preparan cada mañana con ingredientes locales. Pensados para complementar tus
                  bebidas favoritas.
        </p>
      </div>
              <ul className="grid gap-4 text-sm text-stone-700">
                {pairings.map((pairing) => (
                  <li key={pairing.name} className="rounded-2xl border border-[#e6d5c4] bg-white/70 p-4">
                    <p className="font-semibold text-[#5b3a29]">{pairing.name}</p>
                    <p className="mt-1 text-[13px] leading-5 text-stone-600">{pairing.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="pointer-events-none relative z-10 -mt-12 overflow-hidden leading-none">
          <svg className="block h-32 w-full" preserveAspectRatio="none" viewBox="0 0 1440 120" role="img" aria-hidden="true">
            <path
              fill="#f8f3ed"
              d="M0,45C120,60,240,75,360,74C480,73,600,57,720,48C840,39,960,36,1080,44C1200,52,1320,70,1380,79L1440,88V0H0Z"
            />
            <path
              fill="#f4ebe2"
              d="M0,70C120,90,240,110,360,108C480,106,600,82,720,74C840,66,960,74,1080,83C1200,92,1320,104,1380,108L1440,112V120H0Z"
            />
          </svg>
        </div>

        <section className="bg-[#f4ebe2]">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <header className="mx-auto max-w-3xl text-center opacity-0" data-animate="animate__fadeInUp">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#8d6953]">Historias compartidas</p>
              <h2 className="mt-4 text-4xl font-semibold text-[#3f2a20]">Lo que dicen nuestros visitantes</h2>
            </header>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.name}
                  className="flex h-full flex-col rounded-3xl border border-[#e6d5c4] bg-white/80 p-6 shadow-sm opacity-0"
                  data-animate="animate__fadeInUp"
                >
                  <blockquote className="flex-1 text-sm leading-relaxed text-stone-600">“{testimonial.text}”</blockquote>
                  <figcaption className="mt-6 text-sm font-semibold text-[#5b3a29]">{testimonial.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <div className="px-6">
          <section
            id="visitanos"
            className="relative mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-10 rounded-[3rem] border border-[#d9c5b2] bg-white/85 px-8 py-12 md:flex-row md:items-center md:px-16"
          >
            <div className="md:w-1/2 opacity-0" data-animate="animate__fadeInLeft">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#8d6953]">Visítanos</p>
            <h2 className="mt-4 text-4xl font-semibold text-[#3f2a20]">Un rincón tropical en tu ciudad</h2>
            <p className="mt-4 text-sm text-stone-600">
              Estamos en Calle Sauce 218, Barrio Botánico. A pasos del parque y rodeados de galerías de arte independiente.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-stone-700">
              <li className="flex items-start gap-3">
                <PiUsersLight className="mt-1 h-5 w-5 text-[#8d6953]" />
                <span>Reservas para grupos y eventos privados.</span>
              </li>
              <li className="flex items-start gap-3">
                <PiCalendarCheckLight className="mt-1 h-5 w-5 text-[#8d6953]" />
                <span>Talleres mensuales de métodos y catas guiadas.</span>
              </li>
              <li className="flex items-start gap-3">
                <PiFeatherLight className="mt-1 h-5 w-5 text-[#8d6953]" />
                <span>Wi-Fi calmado y biblioteca comunitaria.</span>
              </li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#reserva"
                className="inline-flex items-center justify-center rounded-full bg-[#8d6953] px-6 py-3 font-semibold text-white shadow-lg shadow-[#8d6953]/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Reservar experiencia
              </a>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#8d6953] px-6 py-3 font-semibold text-[#8d6953] transition hover:-translate-y-0.5 hover:bg-[#8d6953]/10"
              >
                Ver mapa
              </a>
            </div>
          </div>
          <div className="relative md:w-1/2 opacity-0" data-animate="animate__fadeInRight">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] border border-[#d9c5b2] bg-[#f7efe5] shadow-xl shadow-[#5b3a29]/20">
              <iframe
                title="Ubicación Bruma Café"
                src="https://maps.google.com/maps?q=Parque%20Patricios&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full"
                loading="lazy"
              />
            </div>
          </div>
          </section>
        </div>

        <div className="px-6">
          <section
            id="reserva"
            className="mx-auto mt-24 max-w-4xl scroll-mt-24 rounded-[3rem] border border-white/60 bg-[#5b3a29] px-8 py-16 text-center text-[#f8f3ed] shadow-[0_25px_60px_-30px_rgba(45,25,12,0.8)] opacity-0"
            data-animate="animate__fadeInUp"
          >
          <h2 className="text-4xl font-semibold">Reserva tu pausa en Bruma</h2>
          <p className="mt-4 text-sm text-[#f8f3ed]/85">
            Completa el formulario y nos pondremos en contacto para personalizar tu experiencia. Espacios limitados para mantener la
            calma.
          </p>
          <form className="mx-auto mt-8 grid gap-6 text-left md:grid-cols-2">
            <label className="text-sm">
              Nombre completo
              <input
                placeholder="Ana Pérez"
                className="mt-2 w-full rounded-full border border-white/20 bg-white/15 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                type="text"
                name="name"
              />
            </label>
            <label className="text-sm">
              Correo electrónico
              <input
                placeholder="hola@brumacafe.com"
                className="mt-2 w-full rounded-full border border-white/20 bg-white/15 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                type="email"
                name="email"
              />
            </label>
            <label className="text-sm">
              Número de personas
              <input
                placeholder="2"
                className="mt-2 w-full rounded-full border border-white/20 bg-white/15 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                type="number"
                name="guests"
                min={1}
                max={12}
              />
            </label>
            <label className="text-sm">
              Fecha preferida
              <input
                className="mt-2 w-full rounded-full border border-white/20 bg-white/15 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                type="date"
                name="date"
              />
            </label>
            <label className="text-sm md:col-span-2">
              Nota especial
              <textarea
                placeholder="Cuéntanos si celebras algo o si tienes alguna preferencia."
                className="mt-2 h-28 w-full rounded-3xl border border-white/20 bg-white/15 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                name="message"
              />
            </label>
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-[#5b3a29] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Enviar solicitud
              </button>
            </div>
          </form>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[#f8f3ed]/70">
            Respondemos dentro de las próximas 24 horas
          </p>
          </section>
        </div>
      </main>

      <footer className="mt-24 bg-[#5b3a29] text-[#f8f3ed]">
        <div className="pointer-events-none h-8 bg-gradient-to-b from-transparent to-[#5b3a29]" />
        <div
          className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 text-sm md:flex-row md:items-start md:justify-between"
        >
          <div className="max-w-sm space-y-4">
            <a href="#inicio" className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-white">
              <PiCoffeeLight className="h-6 w-6" />
              Bruma Café
            </a>
            <p className="text-[#f8f3ed]/80">
              Un refugio urbano inspirado en la calma del bosque tropical. Café de especialidad, maridajes artesanales y rituales que
              honran el tiempo.
            </p>
          </div>
          <div className="space-y-3 text-[#f8f3ed]/85">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#f8f3ed]/70">Contacto</p>
            <p>Calle Sauce 218 · Barrio Botánico</p>
            <p>contacto@brumacafe.com</p>
            <p>+54 11 5555 1234</p>
            <p className="mt-4 text-xs uppercase tracking-[0.35em] text-[#f8f3ed]/60">Horario · 08:00 — 21:00 · Todos los días</p>
          </div>
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#f8f3ed]/70">Síguenos</p>
            <div className="flex gap-4 text-lg text-[#f8f3ed]">
              <a href="https://instagram.com" className="transition hover:text-[#d9b18f]" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://facebook.com" className="transition hover:text-[#d9b18f]" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://tiktok.com" className="transition hover:text-[#d9b18f]" aria-label="TikTok">
                <FaTiktok />
              </a>
              <a href="https://wa.me/5491155551234" className="transition hover:text-[#d9b18f]" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <p className="mx-auto max-w-6xl px-6 py-6 text-center text-xs uppercase tracking-[0.3em] text-[#f8f3ed]/60">
            © {new Date().getFullYear()} Bruma Café · Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
