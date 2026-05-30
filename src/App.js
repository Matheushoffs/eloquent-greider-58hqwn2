import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingBag,
  Menu,
  X,
  Instagram,
  Facebook,
  Mail,
  Phone,
  ArrowRight,
  Award,
  Droplets,
  History,
  Star,
  ShieldCheck,
  ChevronRight,
  Plus,
  Minus,
  Send,
  CheckCircle,
  Martini,
  MapPin,
  Wine,
  GlassWater,
  MessageCircle,
  Beaker,
  AlertCircle,
} from "lucide-react";

// ============================================================================
// 📁 src/data/products.js
// ============================================================================
const PRODUCTS = [
  {
    id: "vodka-premium",
    name: "Vodka Premium",
    category: "Reserva Especial",
    price: 69.99,
    abv: "40%",
    volume: "750ml",
    image: "/Vodka.jpeg",
    description:
      "Uma vodka ultra-premium destilada com precisão e filtrada através de carvão ativado para uma pureza inigualável.",
    ingredients: "Água Ultra Filtrada, Álcool Etílico Agrícola de alta pureza.",
    method:
      "Tripla destilação em alambiques de cobre, seguida de filtragem em cinco etapas.",
    tastingNotes: ["Cristalina", "Suave", "Equilibrada"],
    serving:
      "Melhor servida sobre uma única esfera de gelo grande ou num clássico Vesper Martini.",
    tag: "Herança & Excelência",
  },
  {
    id: "cachaca-diamantina",
    name: "Cachaça Diamantina Prata",
    category: "Cachaça de Alambique",
    price: 59.99,
    abv: "40%",
    volume: "700ml",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    description:
      "A alma da Chapada Diamantina. Uma expressão pura de caldo de cana fresco e destilado, descansada para atingir a harmonia perfeita.",
    ingredients:
      "Caldo de Cana-de-Açúcar Fermentado (Mosto Fermentado) e Agúa Ultra Filtrada.",
    method:
      "Destilação artesanal em alambique de cobre, descansada em aço inoxidável por 6 meses.",
    tastingNotes: [
      "Cana Fresca",
      "Notas Herbais e Cítricas",
      "Final Persistente E Equilibrado",
    ],
    serving:
      "A base definitiva para uma Caipirinha premium ou pura à temperatura ambiente.",
    tag: "Prata Artesanal",
  },
  {
    id: "licor-mandarinetto",
    name: "Licor Mandarinetto",
    category: "Licores Finos",
    price: 69.99,
    abv: "30%",
    volume: "750ml",
    image: "mandarinetto.png",
    description:
      "Elaborado por maceração controlada de tangerinas maduras, este licor revela notas cítricas vibrantes, dulçor refinado e um final limpo e elegante.",
    ingredients:
      "Água, Álcool Agrícola, Açúcar, Macerado de Tangerina, Ácido Cítrico",
    method: "Maceração a frio de cascas frescas de tangerina.",
    tastingNotes: [
      "Citrino Frescos De Tangerina",
      "Nuances Florais Delicadas",
      "Doçura Equilibrada Com Leve Acidez",
    ],
    serving:
      "Servir bem gelado (2–4°C), puro ou sobre gelo. Ideal para Spritz e coquetéis cítricos.",
    tag: "Receita Original",
  },
  {
    id: "licor-limoncello",
    name: "Licor Limoncello",
    category: "Licores Finos",
    price: 95.0,
    abv: "30%",
    volume: "750ml",
    image:
      "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80",
    description:
      "O brilho dos limões sicilianos encontra a pureza da destilação brasileira. Um digestivo vibrante e aromático.",
    ingredients: "Água, Álcool Agrícola, Açúcar, Macerado de Limão Siciliano.",
    method: "Macerado de limões Sicilianos, produzido em pequenos lotes.",
    tastingNotes: ["Limão Intenso", "Zesty", "Acidez Refrescante"],
    serving: "Mantenha no congelador. Sirva num copo gelado após refeições.",
    tag: "Puro Siciliano",
  },
  {
    id: "licor-doce-de-leite",
    name: "Licor Doce de Leite",
    category: "Licores Finos",
    price: 110.0,
    abv: "15%",
    volume: "750ml",
    image: "./dd3e2385-7db7-43b7-aac0-163049c105d0.jpg",
    description:
      "Sedoso, indulgente e sofisticado. Um tributo à doçura latino-americana com uma estrutura alcoólica refinada.",
    ingredients: "Doce de Leite, Baunilha, Álcool Potável, Açucar.",
    method:
      "Emulsionado a baixa temperatura para manter a cremosidade e o aroma.",
    tastingNotes: ["Leite Cozido", "Caramelo Rico", "Baunilha Pura"],
    serving:
      "Perfeito com sobremesa, sobre gelado de baunilha ou num Espresso Martini.",
    tag: "Indulgência Cremosa",
  },
  {
    id: "licor-frambolino",
    name: "Licor Frambolino",
    category: "Licores Finos",
    price: 95.0,
    abv: "25%",
    volume: "750ml",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    description:
      "Elegante e misterioso. Uma maceração de framboesas silvestres que entrega uma cor rubi profunda e notas intensas.",
    ingredients: "Água, Álcool Agrícola, Açúcar, Macerado de Framboesa.",
    method:
      "Extração lenta da essência da fruta para preservar os aromáticos delicados.",
    tastingNotes: ["Framboesa Silvestre", "Fruta Ácida", "Final Floral"],
    serving: "Um toque num copo de Champanhe ou misturado com gin e tónica.",
    tag: "Colheita Silvestre",
  },
];

// ============================================================================
// 📁 src/data/cocktails.js
// ============================================================================
const COCKTAILS = [
  {
    name: "Limoncello Spritz",
    base: "Licor Limoncello",
    image:
      "https://justdrinks.se/wp-content/uploads/2025/06/limoncello-spritz-citron-syrlig-drink.webp",
    description:
      "Fresco, cítrico e perfeitamente equilibrado. O aperitivo italiano definitivo com um toque da Bahia.",
    ingredients: [
      "60 ml de Licor Limoncello Hoffman's",
      "90 ml de espumante brut",
      "30 ml de água com gás",
      "Gelo",
      "Fatia de limão siciliano",
    ],
    instructions: [
      "Encha uma taça com gelo abundante.",
      "Adicione o Licor Limoncello Hoffman's.",
      "Verta o espumante brut com cuidado para manter as bolhas.",
      "Finalize com a água com gás.",
      "Misture delicadamente de baixo para cima com uma colher longa.",
      "Decore com uma fatia fresca de limão siciliano.",
    ],
    presentation:
      "Servir em taça grande de vinho (estilo balão) com gelo abundante para manter o frescor.",
  },
  {
    name: "Caipirinha Diamantina",
    base: "Cachaça Diamantina Prata",
    image: "/caipirinha.png",
    description:
      "A clássica Caipirinha brasileira, elevada ao nível premium com a pureza da Cachaça Diamantina.",
    ingredients: [
      "60ml Cachaça Diamantina Prata",
      "1 Limão Taiti (cortado em gomos, sem a parte branca central)",
      "2 colheres de bar de açúcar branco (ou xarope simples)",
      "Gelo picado",
    ],
    instructions: [
      "Num copo baixo (Old Fashioned), adicione os gomos de limão e o açúcar.",
      "Com um pilão, macere suavemente para extrair o sumo e os óleos essenciais da casca, sem amargar.",
      "Encha o copo quase até ao topo com gelo picado.",
      "Verta a Cachaça Diamantina Prata sobre o gelo.",
      "Mexa bem de baixo para cima com uma colher de bar para incorporar os sabores.",
      "Decore com uma meia rodela de limão.",
    ],
    presentation:
      "Servir em copo baixo (Old Fashioned) tradicional, acompanhado de um mexedor curto.",
  },
  {
    name: "Hoffman's Vesper",
    base: "Vodka Premium",
    image:
      "https://www.puredrinkology.com/recipes/vesper/images/cover_hu59089fe22e98a5c78e46d658a3d2418e_254588_1000x0_resize_q75_box.jpeg",
    description:
      "A essência da sofisticação. Vodka Hoffman's combinada com notas botânicas num clássico absoluto.",
    ingredients: [
      "60ml Vodka Premium Hoffman's",
      "20ml Gin Seco Premium",
      "10ml Lillet Blanc (ou Vermute Branco Seco)",
      "Casca de limão siciliano",
    ],
    instructions: [
      "Coloque bastante gelo num copo misturador (mixing glass).",
      "Adicione a Vodka Hoffman's, o Gin e o Lillet Blanc.",
      "Mexa vigorosamente por cerca de 20 a 30 segundos até a mistura estar bem gelada.",
      "Coe duplamente para uma taça previamente gelada no congelador.",
      "Aperte levemente a casca de limão siciliano sobre o copo para libertar os óleos e coloque-a na bebida.",
    ],
    presentation:
      "Servir em taça de Martini clássica ou Coupe, sem gelo. A taça deve estar fosca de tão gelada.",
  },
  {
    name: "Doce de Leite Espresso",
    base: "Licor Doce de Leite",
    image: "/Drink-doce.png",
    description:
      "Um final de noite indulgente. A energia do café encontra a cremosidade rica do doce de leite.",
    ingredients: [
      "40ml Licor Doce de Leite Hoffman's",
      "20ml Vodka Premium Hoffman's",
      "30ml Café Espresso fresco (arrefecido)",
      "Chantilly",
      "Calda de caramelo ou doce de leite",
      "Raspas de chocolate ou café",
      "1 pau de canela (opcional)",
    ],
    instructions: [
      "Prepare um café espresso e deixe arrefecer ligeiramente.",
      "Num shaker, adicione o Licor Doce de Leite, a Vodka e o café espresso.",
      "Encha o shaker com gelo e agite vigorosamente por 15 segundos para criar uma espuma densa.",
      "Coe finamente para uma taça de cocktail gelada.",
      "Adicione uma coroa suave de chantilly sobre a bebida.",
      "Finalize decorando com a calda, as raspas e o pau de canela para o aroma.",
    ],
    presentation:
      "Servir em taça Coupe elegante. Os três grãos de café no topo representam saúde, riqueza e felicidade.",
  },
  {
    name: "Frambolino Fizz",
    base: "Licor Frambolino",
    image:
      "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80",
    description:
      "Uma mistura frutada e elegante, ideal para sunsets e momentos de descontração.",
    ingredients: [
      "40ml Licor Frambolino Hoffman's",
      "20ml Sumo de limão fresco",
      "Água tónica premium para completar",
      "Frutos vermelhos frescos (framboesas/amoras)",
      "Ramo de hortelã",
    ],
    instructions: [
      "Num copo alto (Highball ou Collins) cheio de gelo, adicione o Licor Frambolino e o sumo de limão.",
      "Complete o copo com a água tónica.",
      "Mexa suavemente com uma colher longa.",
      "Decore o topo com alguns frutos vermelhos frescos e um ramo de hortelã para o aroma.",
    ],
    presentation:
      "Servir em copo alto (Highball) cilíndrico, acompanhado de um canudo sustentável escuro ou dourado.",
  },
];

// ============================================================================
// 📁 src/components/HelperComponents.jsx
// ============================================================================
const ImageWithFallback = ({ src, alt, className, priority = false }) => {
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
  }, [src]);

  if (error || !src) {
    if (src && src.includes("dd3e2385-7db7-43b7-aac0-163049c105d0.jpg")) {
      return (
        <img
          src="https://images.unsplash.com/photo-1625904835711-cb23db17fcf3?auto=format&fit=crop&w=800&q=80"
          alt={alt}
          className={className}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      );
    }

    return (
      <div
        className={`${className} bg-[#0d1322] flex flex-col items-center justify-center border border-[#c5a059]/20 p-6 text-center shadow-inner glass-panel`}
      >
        <Beaker
          size={48}
          strokeWidth={1}
          className="text-[#c5a059] opacity-40 mb-4 animate-pulse"
          aria-hidden="true"
        />
        <span className="text-[#c5a059] text-[10px] uppercase tracking-[0.2em] font-bold leading-relaxed">
          {alt}
        </span>
        <span className="text-[#e5d5b0]/30 text-[8px] uppercase tracking-widest mt-2 block font-cinzel">
          Hoffman's Reserve
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (src && src.startsWith("http")) {
          setError(true);
        }
      }}
    />
  );
};

const SectionReveal = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 transform ease-luxury ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {children}
    </div>
  );
};

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => onClose(), 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const isError = type === "error";

  return (
    <div
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] ${
        isError ? "bg-red-900" : "bg-[#c5a059]"
      } ${
        isError ? "text-white" : "text-[#0a0f1d]"
      } px-6 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center space-x-4 animate-in slide-in-from-bottom-5 fade-in duration-500 rounded-sm glass-panel`}
      role="alert"
    >
      {isError ? (
        <AlertCircle size={18} aria-hidden="true" />
      ) : (
        <CheckCircle size={18} aria-hidden="true" />
      )}
      <span className="text-[10px] uppercase tracking-[0.2em] font-bold font-sans">
        {message}
      </span>
      <button
        onClick={onClose}
        className="ml-4 opacity-70 hover:opacity-100 hover:scale-110 transition-all focus:outline-none"
        aria-label="Fechar notificação"
      >
        <X size={14} />
      </button>
    </div>
  );
};

const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/5575992447676"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-[90] bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-105 hover:shadow-[0_15px_40px_rgba(37,211,102,0.6)] transition-all duration-500 ease-luxury flex items-center justify-center group active:scale-95"
    aria-label="Fale conosco via WhatsApp"
  >
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="currentColor"
      aria-hidden="true"
      className="group-hover:animate-pulse"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
    <span className="absolute right-16 bg-[#070b14]/90 backdrop-blur-md border border-[#c5a059]/30 text-[#e5d5b0] text-[10px] font-bold px-4 py-2 rounded-sm opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      Fale Connosco
    </span>
  </a>
);

const AgeGate = ({ onVerify }) => {
  const [isExiting, setIsExiting] = useState(false);

  const handleVerify = () => {
    setIsExiting(true);
    try {
      localStorage.setItem("hoffmans_age_verified", "true");
    } catch (e) {
      console.warn("LocalStorage indisponível");
    }
    setTimeout(() => {
      onVerify();
    }, 1000);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden transition-all duration-1000 ease-luxury ${
        isExiting
          ? "opacity-0 scale-110 pointer-events-none blur-md"
          : "opacity-100 scale-100 blur-0"
      }`}
      role="dialog"
      aria-labelledby="age-gate-title"
    >
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80"
          alt="Fundo Hoffman's"
          priority={true}
          className="w-full h-full object-cover opacity-30 grayscale mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1322]/95 via-[#070b14]/90 to-[#05080f]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#c5a059]/20 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-sm md:max-w-md w-full glass-panel p-8 md:p-10 text-center rounded-sm flex flex-col items-center animate-in fade-in zoom-in-95 duration-1000">
        <div className="flex justify-center mb-6 shrink-0 group cursor-default">
          <div className="relative w-16 h-16 flex items-center justify-center transition-transform duration-[2000ms] ease-luxury group-hover:rotate-180">
            <div className="absolute inset-0 border border-[#c5a059]/40 rotate-45 transition-all duration-1000 group-hover:border-[#c5a059] group-hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]"></div>
            <div className="absolute inset-1.5 border border-[#c5a059]/20 transition-all duration-1000 group-hover:border-[#c5a059]/70"></div>
            <span className="text-3xl font-cinzel text-[#c5a059] text-glow-gold group-hover:-rotate-180 transition-transform duration-[2000ms] ease-luxury">
              H
            </span>
          </div>
        </div>

        <h1
          id="age-gate-title"
          className="text-[#e5d5b0] font-cinzel text-3xl md:text-4xl mb-2 tracking-[0.3em] uppercase drop-shadow-2xl shrink-0 transition-all duration-[1000ms] ease-luxury hover:tracking-[0.4em] hover:text-white cursor-default text-glow-white"
        >
          Hoffman's
        </h1>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#c5a059] to-transparent mx-auto mb-6 transition-all duration-1000 group-hover:w-24"></div>

        <p className="text-[#e5d5b0]/80 mb-8 font-serif italic text-sm leading-relaxed px-2 shrink-0 hover:text-white transition-colors duration-700 cursor-default">
          Antes de aceder à nossa reserva exclusiva, confirme que possui a idade
          legal para consumo de bebidas alcoólicas no Brasil.
        </p>

        <div className="flex flex-col space-y-4 w-full shrink-0 mt-auto">
          <button
            onClick={handleVerify}
            className="relative w-full border border-[#c5a059] bg-[#c5a059] text-[#0a0f1d] py-4 tracking-[0.2em] uppercase font-bold font-sans text-[10px] md:text-[11px] transition-all duration-700 ease-luxury hover:bg-transparent hover:text-white hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(197,160,89,0.3)] hover:shadow-[0_0_40px_rgba(197,160,89,0.6)] rounded-sm focus:outline-none"
          >
            Sim, tenho 18 anos ou mais
          </button>
          <button className="w-full text-[#e5d5b0]/50 py-2 tracking-[0.3em] uppercase font-sans font-bold text-[9px] md:text-[10px] transition-all duration-700 ease-luxury hover:text-[#c5a059] hover:tracking-[0.4em] hover:text-glow-gold focus:outline-none active:scale-95">
            Sair
          </button>
        </div>
        <p className="text-[8px] text-[#e5d5b0]/30 font-sans uppercase tracking-[0.4em] mt-8 shrink-0 cursor-default">
          Aprecie com moderação
        </p>
      </div>
    </div>
  );
};

// ============================================================================
// 📁 src/components/Navigation.jsx
// ============================================================================
const Navbar = ({ setView, setMobileMenu, setIsCartOpen, cart, view }) => {
  return (
    <nav
      className="fixed w-full z-[60] transition-all duration-700 bg-[#070b14]/80 backdrop-blur-xl border-b border-[#c5a059]/10 py-4 md:py-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
      role="navigation"
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 flex justify-between items-center">
        <div className="flex-1 flex items-center justify-start gap-6 lg:gap-10">
          <button
            onClick={() => setMobileMenu(true)}
            className="md:hidden text-[#c5a059] hover:text-white hover:scale-110 transition-all duration-300 focus:outline-none"
            aria-label="Abrir menu principal"
          >
            <Menu size={24} />
          </button>

          <div className="hidden md:flex items-center gap-6 lg:gap-10 text-[11px] lg:text-[13px] uppercase tracking-[0.2em] font-bold text-[#e5d5b0]/80 font-sans">
            <button
              onClick={() => setView("collection")}
              className="relative group hover:text-white transition-colors duration-300 focus:outline-none pb-1"
            >
              <span className="relative z-10 drop-shadow-sm group-hover:text-glow-white transition-all duration-300">
                Produtos
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent transition-all duration-700 ease-luxury group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setView("history")}
              className="relative group hover:text-white transition-colors duration-300 focus:outline-none pb-1"
            >
              <span className="relative z-10 drop-shadow-sm group-hover:text-glow-white transition-all duration-300">
                Nossa História
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent transition-all duration-700 ease-luxury group-hover:w-full"></span>
            </button>
          </div>
        </div>

        <div
          onClick={() => setView("home")}
          className="shrink-0 text-center cursor-pointer group flex flex-col items-center focus:outline-none px-4"
          role="button"
          aria-label="Ir para a página inicial"
        >
          <h1 className="text-[#c5a059] font-cinzel text-3xl lg:text-4xl tracking-[0.3em] uppercase transition-all duration-[800ms] ease-luxury group-hover:tracking-[0.4em] group-hover:text-[#f8edcc] text-glow-gold group-hover:drop-shadow-[0_0_25px_rgba(197,160,89,0.8)] group-hover:-translate-y-[1px] ml-[0.3em]">
            Hoffman's
          </h1>
          <span className="block text-[8px] lg:text-[9px] text-[#c5a059]/50 tracking-[0.2em] uppercase mt-1 font-sans transition-all duration-500 group-hover:opacity-100 group-hover:tracking-[0.3em] ml-[0.2em]">
            Herança e Excelência
          </span>
        </div>

        <div className="flex-1 flex items-center justify-end gap-6 lg:gap-10">
          <div className="hidden md:flex items-center gap-6 lg:gap-10 text-[11px] lg:text-[13px] uppercase tracking-[0.2em] font-bold text-[#e5d5b0]/80 font-sans">
            <button
              onClick={() => setView("mixology")}
              className="relative group hover:text-white transition-colors duration-300 focus:outline-none pb-1"
            >
              <span className="relative z-10 drop-shadow-sm group-hover:text-glow-white transition-all duration-300">
                Mixologia
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent transition-all duration-700 ease-luxury group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setView("distributor")}
              className="relative group hover:text-white transition-colors duration-300 focus:outline-none pb-1"
            >
              <span className="relative z-10 drop-shadow-sm group-hover:text-glow-white transition-all duration-300">
                Parcerias
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent transition-all duration-700 ease-luxury group-hover:w-full"></span>
            </button>
          </div>

          {view !== "checkout" && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-[#c5a059] hover:text-white transition-all duration-500 flex items-center space-x-2 focus:outline-none group hover:scale-105 hover:drop-shadow-[0_0_15px_rgba(197,160,89,0.6)] ease-luxury"
              aria-label="Ver Carrinho"
            >
              <span className="hidden md:block text-[11px] lg:text-[13px] uppercase tracking-widest font-bold font-sans">
                Carrinho
              </span>
              <div className="relative">
                <ShoppingBag
                  size={20}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-active:scale-90"
                />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#c5a059] text-[#0a0f1d] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-in zoom-in duration-300 shadow-[0_0_10px_rgba(197,160,89,0.5)]">
                    {cart.reduce((a, b) => a + b.qty, 0)}
                  </span>
                )}
              </div>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

const Footer = ({ setView }) => {
  return (
    <footer
      className="bg-gradient-to-b from-[#03050a] to-[#000000] pt-32 pb-16 px-6 relative"
      role="contentinfo"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8 text-center md:text-left relative group">
            <div className="absolute top-1/2 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 w-[150px] h-[50px] bg-[#c5a059] blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-1000 pointer-events-none"></div>
            <h4 className="text-[#c5a059] font-cinzel text-2xl tracking-[0.3em] uppercase text-glow-gold transition-all duration-700 ease-luxury group-hover:tracking-[0.35em] cursor-default relative z-10">
              Hoffman's
            </h4>
            <address className="text-[#666] text-[10px] font-sans leading-relaxed uppercase tracking-[0.2em] font-bold not-italic hover:text-[#e5d5b0]/70 transition-colors duration-500">
              INDÚSTRIAS HOFFMAN'S DE BEBIDAS LTDA
              <br />
              ROD. BR 242, DISTRITO INDUSTRIAL
              <br />
              PALMEIRAS-BA | BRASIL
            </address>
          </div>

          <div>
            <h5 className="text-[#c5a059] text-[10px] font-sans tracking-[0.4em] uppercase font-bold mb-8 text-center md:text-left drop-shadow-sm">
              Acesso Exclusivo
            </h5>
            <ul className="space-y-5 text-[#e5d5b0]/60 font-sans text-[10px] uppercase tracking-widest text-center md:text-left font-bold">
              <li
                onClick={() => setView("collection")}
                className="hover:text-white cursor-pointer transition-all duration-300 flex items-center justify-center md:justify-start space-x-3 group"
              >
                <ChevronRight
                  size={12}
                  className="text-[#c5a059] group-hover:translate-x-2 transition-transform duration-500 ease-luxury"
                  aria-hidden="true"
                />
                <span className="group-hover:text-glow-white transition-all duration-300">
                  Nossos Produtos
                </span>
              </li>
              <li
                onClick={() => setView("history")}
                className="hover:text-white cursor-pointer transition-all duration-300 flex items-center justify-center md:justify-start space-x-3 group"
              >
                <ChevronRight
                  size={12}
                  className="text-[#c5a059] group-hover:translate-x-2 transition-transform duration-500 ease-luxury"
                  aria-hidden="true"
                />
                <span className="group-hover:text-glow-white transition-all duration-300">
                  Nossa História
                </span>
              </li>
              <li
                onClick={() => setView("mixology")}
                className="hover:text-white cursor-pointer transition-all duration-300 flex items-center justify-center md:justify-start space-x-3 group"
              >
                <ChevronRight
                  size={12}
                  className="text-[#c5a059] group-hover:translate-x-2 transition-transform duration-500 ease-luxury"
                  aria-hidden="true"
                />
                <span className="group-hover:text-glow-white transition-all duration-300">
                  Mixologia
                </span>
              </li>
              <li
                onClick={() => setView("distributor")}
                className="hover:text-white cursor-pointer transition-all duration-300 flex items-center justify-center md:justify-start space-x-3 group"
              >
                <ChevronRight
                  size={12}
                  className="text-[#c5a059] group-hover:translate-x-2 transition-transform duration-500 ease-luxury"
                  aria-hidden="true"
                />
                <span className="group-hover:text-glow-white transition-all duration-300">
                  Parcerias B2B
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-[#c5a059] text-[10px] font-sans tracking-[0.4em] uppercase font-bold mb-8 text-center md:text-left drop-shadow-sm">
              Conectar
            </h5>
            <div className="flex space-x-6 justify-center md:justify-start">
              <a
                href="https://instagram.com/hoffmansbebidas"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border border-[#c5a059]/30 flex items-center justify-center rounded-full hover:bg-[#c5a059] hover:text-[#0a0f1d] text-[#c5a059] transition-all duration-500 ease-luxury hover:scale-110 hover:shadow-[0_0_20px_rgba(197,160,89,0.5)]"
                aria-label="Instagram Oficial"
              >
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/5575992447676"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border border-[#c5a059]/30 flex items-center justify-center rounded-full hover:bg-[#c5a059] hover:text-[#0a0f1d] text-[#c5a059] transition-all duration-500 ease-luxury hover:scale-110 hover:shadow-[0_0_20px_rgba(197,160,89,0.5)]"
                aria-label="Contacto via WhatsApp"
              >
                <Phone size={18} aria-hidden="true" />
              </a>
              <a
                href="mailto:hoffmansbebidas@hotmail.com"
                className="w-12 h-12 border border-[#c5a059]/30 flex items-center justify-center rounded-full hover:bg-[#c5a059] hover:text-[#0a0f1d] text-[#c5a059] transition-all duration-500 ease-luxury hover:scale-110 hover:shadow-[0_0_20px_rgba(197,160,89,0.5)]"
                aria-label="E-mail de Contacto"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-[#c5a059] text-[10px] font-sans tracking-[0.4em] uppercase font-bold mb-8 text-center md:text-left drop-shadow-sm">
              Assinatura Hoffman's
            </h5>
            <p className="text-[11px] text-[#e5d5b0]/60 font-serif italic leading-relaxed text-center md:text-left">
              Assine para receber convites exclusivos da nossa Confraria
              Privada.
            </p>
            <form
              className="flex border-b border-[#c5a059]/30 pb-3 mt-6 items-center group focus-within:border-[#c5a059] transition-colors duration-500"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="newsletter" className="sr-only">
                Subscrever newsletter
              </label>
              <input
                id="newsletter"
                type="email"
                placeholder="O SEU E-MAIL"
                className="bg-transparent font-sans text-[10px] font-bold tracking-widest w-full focus:outline-none placeholder:text-[#e5d5b0]/30 uppercase text-white"
                required
              />
              <button
                type="submit"
                className="text-[#c5a059] hover:text-white transition-all duration-300 hover:translate-x-1"
                aria-label="Submeter email"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-16 pb-8 relative flex flex-col items-center">
          <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
          <p className="text-[9px] font-sans text-[#e5d5b0]/40 text-center max-w-4xl leading-relaxed uppercase tracking-[0.2em] mb-14 hover:text-[#e5d5b0]/70 transition-colors duration-700 cursor-default">
            O USO IMODERADO DE BEBIDAS ALCOÓLICAS FAZ MAL À SAÚDE. PROIBIDA A
            VENDA A MENORES DE 18 ANOS.
          </p>

          <div className="relative group cursor-default py-4 flex flex-col items-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-[30px] bg-[#c5a059] blur-[20px] rounded-full transition-all duration-[1500ms] ease-luxury opacity-0 group-hover:w-[150px] group-hover:opacity-30 pointer-events-none"></div>

            <span className="relative z-10 text-[10px] text-[#c5a059] tracking-[0.8em] font-serif uppercase transition-all duration-[1000ms] ease-luxury group-hover:text-[#f8edcc] group-hover:drop-shadow-[0_0_15px_rgba(197,160,89,1)] ml-[0.8em] pb-1">
              Deus é Fiel
            </span>

            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gradient-to-r from-transparent via-[#f8edcc] to-transparent transition-all duration-[1000ms] ease-luxury group-hover:w-[100px] opacity-0 group-hover:opacity-100 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const CartSidebar = ({
  isCartOpen,
  setIsCartOpen,
  cart,
  updateQty,
  removeFromCart,
  cartTotal,
  setView,
}) => {
  return (
    <div
      className={`fixed inset-0 z-[80] transition-all duration-700 ease-luxury ${
        isCartOpen ? "visible" : "invisible pointer-events-none"
      }`}
      aria-hidden={!isCartOpen}
    >
      <div
        className={`absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-700 ease-luxury ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => setIsCartOpen(false)}
      />
      <div
        className={`absolute top-0 right-0 h-full w-full max-w-md bg-[#0d1322]/95 backdrop-blur-2xl border-l border-[#c5a059]/20 p-8 transform transition-transform duration-700 ease-luxury flex flex-col shadow-[-20px_0_50px_rgba(0,0,0,0.8)] ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-12 shrink-0">
          <h2 className="text-xl font-cinzel uppercase tracking-widest text-[#c5a059] text-glow-gold">
            Meu Carrinho
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-[#c5a059] hover:text-white hover:rotate-90 transition-all duration-500 focus:outline-none p-2"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center opacity-60 space-y-4 animate-in fade-in duration-700">
              <ShoppingBag
                size={48}
                className="text-[#c5a059]"
                aria-hidden="true"
              />
              <p className="text-xs uppercase tracking-widest font-sans">
                O seu carrinho está vazio.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setView("collection");
                }}
                className="text-[#c5a059] border-b border-[#c5a059]/50 text-[10px] pb-1 uppercase tracking-widest mt-4 hover:text-white hover:border-white transition-colors duration-500 font-sans"
              >
                Descubra a Coleção
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex space-x-4 pb-6 group animate-in slide-in-from-right-8 duration-700 ease-luxury relative"
              >
                <div className="absolute bottom-0 left-0 w-full h-[1px] separator-gradient"></div>
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover border border-[#c5a059]/20 group-hover:border-[#c5a059]/60 group-hover:shadow-[0_0_15px_rgba(197,160,89,0.2)] transition-all duration-500 ease-luxury rounded-sm"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-white leading-tight group-hover:text-[#c5a059] transition-colors duration-500 font-sans">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#c5a059] mt-1 font-serif tracking-wider">
                      R$ {item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-[#c5a059]/30 rounded-sm bg-[#0a0f1d]/50">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="p-2 hover:bg-[#c5a059]/20 text-[#c5a059] transition-colors active:scale-90"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="px-3 text-[10px] font-bold font-sans">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="p-2 hover:bg-[#c5a059]/20 text-[#c5a059] transition-colors active:scale-90"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-[9px] uppercase tracking-widest opacity-60 hover:opacity-100 hover:text-red-400 transition-colors focus:outline-none font-sans"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="mt-8 pt-8 shrink-0 bg-[#070b14] relative animate-in slide-in-from-bottom-8 duration-700 ease-luxury">
            <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
            <div className="flex justify-between items-end mb-8">
              <span className="text-xs uppercase tracking-widest opacity-70 font-sans">
                Total Estimado
              </span>
              <span className="text-3xl font-serif text-[#c5a059] text-glow-gold drop-shadow-[0_0_10px_rgba(197,160,89,0.3)]">
                R$ {cartTotal.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false);
                setView("checkout");
              }}
              className="w-full bg-[#c5a059] text-[#0a0f1d] py-5 font-bold uppercase tracking-widest text-[10px] transition-all duration-500 hover:bg-[#f8edcc] hover:scale-[1.02] shadow-[0_10px_30px_rgba(197,160,89,0.4)] hover:shadow-[0_15px_40px_rgba(197,160,89,0.7)] focus:outline-none active:scale-95 flex justify-center items-center space-x-2 rounded-sm font-sans"
            >
              <span>Prosseguir para Checkout</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 📁 src/views/Views.jsx
// ============================================================================
function HomeView({ setView, setSelectedProduct }) {
  return (
    <>
      <section className="relative min-h-[90vh] py-32 flex items-center justify-center overflow-hidden group">
        <div className="absolute inset-0 noise-overlay z-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="https://images.unsplash.com/photo-1569158062233-044146a782b8?auto=format&fit=crop&w=1920&q=80"
            className="w-full h-full object-cover opacity-50 grayscale mix-blend-overlay transform scale-105 group-hover:scale-110 transition-transform duration-[30000ms] ease-out"
            src="https://assets.mixkit.co/videos/preview/mixkit-pouring-vodka-into-a-glass-with-ice-40081-large.mp4"
            aria-hidden="true"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1322]/90 via-[#070b14]/70 to-[#070b14] z-10" />

        <div className="relative z-30 text-center px-6 w-full max-w-5xl">
          <SectionReveal>
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c5a059]"></div>
              <span className="text-[#c5a059] text-[10px] md:text-xs tracking-[0.6em] uppercase font-bold font-sans drop-shadow-sm">
                Reserva da Chapada • Bahia
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#c5a059]"></div>
            </div>

            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-cinzel text-white mb-8 leading-[0.9] tracking-tight text-glow-white overflow-visible py-2">
              Herança em <br />
              <span className="font-serif italic text-[#c5a059] font-light text-glow-gold">
                Cada Gota
              </span>
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16">
              <button
                onClick={() => setView("collection")}
                className="w-full sm:w-auto bg-[#c5a059] text-[#0a0f1d] px-12 py-5 tracking-[0.3em] uppercase font-bold text-[10px] transition-all duration-500 hover:bg-[#f8edcc] hover:scale-[1.02] shadow-[0_10px_30px_rgba(197,160,89,0.4)] hover:shadow-[0_15px_40px_rgba(197,160,89,0.7)] focus:outline-none active:scale-95 rounded-sm font-sans"
              >
                Explorar Produtos
              </button>
              <button
                onClick={() => setView("history")}
                className="w-full sm:w-auto border border-[#c5a059]/50 text-[#c5a059] bg-[#0d1322]/50 backdrop-blur-sm px-12 py-5 tracking-[0.3em] uppercase font-bold text-[10px] transition-all duration-500 hover:bg-[#c5a059]/10 hover:border-[#c5a059] hover:text-white hover:scale-[1.02] focus:outline-none active:scale-95 rounded-sm font-sans"
              >
                Nossa História
              </button>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section
        className="py-20 bg-[#0d1322] border-y border-[#c5a059]/10 relative"
        aria-label="Credenciais da Marca"
      >
        <div className="absolute inset-0 noise-overlay z-0 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center opacity-80">
              <div className="space-y-4 flex flex-col items-center justify-center hover:opacity-100 hover:scale-105 transition-all duration-500 ease-luxury cursor-default group">
                <Award
                  size={36}
                  className="text-[#c5a059] group-hover:drop-shadow-[0_0_15px_rgba(197,160,89,0.8)] transition-all duration-500"
                  aria-hidden="true"
                />
                <p className="text-[9px] uppercase tracking-widest font-bold font-sans text-center">
                  Padrão de Excelência
                  <br />
                  <span className="opacity-70 font-serif italic text-[11px] tracking-wider mt-1 block capitalize">
                    Produção Premium
                  </span>
                </p>
              </div>
              <div className="space-y-4 flex flex-col items-center justify-center hover:opacity-100 hover:scale-105 transition-all duration-500 ease-luxury cursor-default group">
                <Star
                  size={36}
                  className="text-[#c5a059] group-hover:drop-shadow-[0_0_15px_rgba(197,160,89,0.8)] transition-all duration-500"
                  aria-hidden="true"
                />
                <p className="text-[9px] uppercase tracking-widest font-bold font-sans text-center">
                  Terroir Único
                  <br />
                  <span className="opacity-70 font-serif italic text-[11px] tracking-wider mt-1 block capitalize">
                    Chapada Diamantina
                  </span>
                </p>
              </div>
              <div className="space-y-4 flex flex-col items-center justify-center hover:opacity-100 hover:scale-105 transition-all duration-500 ease-luxury cursor-default group">
                <History
                  size={36}
                  className="text-[#c5a059] group-hover:drop-shadow-[0_0_15px_rgba(197,160,89,0.8)] transition-all duration-500"
                  aria-hidden="true"
                />
                <p className="text-[9px] uppercase tracking-widest font-bold font-sans text-center">
                  Herança & Tradição
                  <br />
                  <span className="opacity-70 font-serif italic text-[11px] tracking-wider mt-1 block capitalize">
                    Arte da Destilação
                  </span>
                </p>
              </div>
              <div className="space-y-4 flex flex-col items-center justify-center hover:opacity-100 hover:scale-105 transition-all duration-500 ease-luxury cursor-default group">
                <ShieldCheck
                  size={36}
                  className="text-[#c5a059] group-hover:drop-shadow-[0_0_15px_rgba(197,160,89,0.8)] transition-all duration-500"
                  aria-hidden="true"
                />
                <p className="text-[9px] uppercase tracking-widest font-bold font-sans text-center">
                  Pureza Garantida
                  <br />
                  <span className="opacity-70 font-serif italic text-[11px] tracking-wider mt-1 block capitalize">
                    Ingredientes Selecionados
                  </span>
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section
        className="py-32 md:py-48 px-6 bg-gradient-to-b from-[#070b14] via-[#0d1322] to-[#05080f] relative"
        aria-label="Produto em Destaque"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 md:gap-24 relative z-10">
          <div
            className="lg:w-1/2 relative group w-full cursor-pointer"
            onClick={() => {
              setSelectedProduct(PRODUCTS[0]);
              setView("product");
            }}
          >
            <div className="absolute -inset-12 bg-[#c5a059]/10 blur-[100px] rounded-full opacity-50 group-hover:opacity-100 transition-all duration-[1500ms]" />
            <div className="relative z-10 w-full aspect-[3/4] glass-panel p-2 transition-transform duration-[1500ms] ease-luxury group-hover:-translate-y-4 rounded-sm">
              <ImageWithFallback
                src={PRODUCTS[0].image}
                alt="Destaque Principal - Vodka Premium"
                priority={true}
                className="w-full h-full object-cover transition-transform duration-[3000ms] ease-out group-hover:scale-[1.03] rounded-sm"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-10">
            <SectionReveal>
              <div className="flex items-center space-x-4 mb-6">
                <span
                  className="w-12 h-px bg-gradient-to-r from-[#c5a059] to-transparent"
                  aria-hidden="true"
                ></span>
                <h4 className="text-[#c5a059] text-[10px] tracking-[0.4em] uppercase font-bold font-sans">
                  Produto Estrela
                </h4>
              </div>
              <h3 className="text-5xl md:text-7xl font-cinzel text-white leading-normal mb-8 text-glow-white overflow-visible py-2">
                Vodka Premium <br />
                <span className="font-serif italic text-[#c5a059] font-light text-glow-gold">
                  Reserva Selecionada
                </span>
              </h3>
              <p className="text-[#e5d5b0]/80 text-lg leading-relaxed font-serif italic mb-12">
                Destilada com precisão e engarrafada sob rigorosos padrões de
                qualidade. A pureza das águas da Chapada Diamantina resulta em
                uma bebida de perfil limpo, textura sedosa e acabamento
                refinado.
              </p>

              <div className="grid grid-cols-2 gap-12 border-t border-[#c5a059]/20 pt-12 relative">
                <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
                <div className="group cursor-default">
                  <span className="block text-4xl font-cinzel text-[#c5a059] mb-2 transition-transform duration-700 ease-luxury group-hover:-translate-y-2 group-hover:text-glow-gold">
                    40%
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold font-sans opacity-60 group-hover:opacity-100 transition-opacity">
                    Volume Alcoólico
                  </span>
                </div>
                <div className="group cursor-default">
                  <span className="block text-4xl font-cinzel text-[#c5a059] mb-2 transition-transform duration-700 ease-luxury group-hover:-translate-y-2 group-hover:text-glow-gold">
                    750ml
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold font-sans opacity-60 group-hover:opacity-100 transition-opacity">
                    Capacidade
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedProduct(PRODUCTS[0]);
                  setView("product");
                }}
                className="mt-16 flex items-center space-x-4 text-[#c5a059] text-[10px] uppercase tracking-widest font-bold font-sans group hover:text-white transition-all duration-500 border border-[#c5a059]/30 px-8 py-5 hover:bg-[#c5a059]/10 hover:border-[#c5a059] hover:shadow-[0_0_20px_rgba(197,160,89,0.2)] focus:outline-none rounded-sm active:scale-95"
              >
                <span>Descobrir Detalhes</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-3 transition-transform duration-500 ease-luxury"
                />
              </button>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}

function CollectionView({ setSelectedProduct, setView }) {
  return (
    <div className="min-h-screen relative w-full bg-[#070b14]">
      <div className="absolute inset-0 noise-overlay z-20 pointer-events-none"></div>

      <section className="relative min-h-[60vh] lg:min-h-[75vh] py-32 flex items-center justify-center overflow-hidden group">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1598113264069-5282dd3a6fec?auto=format&fit=crop&w=1920&q=80"
            alt="A Coleção Background"
            priority={true}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-30 grayscale mix-blend-overlay transform scale-100 group-hover:scale-[1.05] transition-transform duration-[30000ms] ease-out"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/70 to-[#0d1322]/40 z-10 pointer-events-none" />
        <div className="relative z-20 text-center px-6 max-w-4xl">
          <SectionReveal>
            <span className="text-[#c5a059] text-[10px] tracking-[0.5em] uppercase font-bold font-sans mb-6 block">
              Reserva Especial
            </span>
            <h2 className="text-5xl md:text-8xl font-cinzel text-white text-glow-white mb-8 py-2 overflow-visible">
              A Coleção
            </h2>
            <p className="text-[#e5d5b0]/80 text-lg md:text-xl font-serif italic leading-relaxed">
              Obras primas da destilação artesanal, onde o rigor técnico se
              encontra com a arte pura para paladares exigentes.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section
        className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-30"
        aria-label="Catálogo de Produtos"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24 relative z-10">
          {PRODUCTS.map((product, index) => (
            <div
              key={product.id}
              className="group cursor-pointer flex flex-col items-center focus:outline-none"
              role="button"
              tabIndex={0}
              onClick={() => {
                setSelectedProduct(product);
                setView("product");
              }}
              onKeyDown={(e) =>
                e.key === "Enter" &&
                (setSelectedProduct(product), setView("product"))
              }
              aria-label={`Ver detalhes de ${product.name}`}
            >
              <div className="relative w-full aspect-[3/4] mb-8 overflow-hidden glass-panel group-hover:-translate-y-4 transition-all duration-[800ms] ease-luxury rounded-sm">
                <ImageWithFallback
                  src={product.image}
                  alt={`Garrafa de ${product.name}`}
                  priority={index < 3}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.07] transition-all duration-[2000ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none z-20"></div>

                <div className="absolute top-4 right-4 border border-[#c5a059]/50 px-3 py-1 text-[8px] text-[#c5a059] uppercase tracking-widest font-bold font-sans backdrop-blur-md bg-[#0d1322]/40 pointer-events-none shadow-lg z-30">
                  {product.tag}
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-luxury bg-gradient-to-t from-[#c5a059] to-[#c5a059]/90 backdrop-blur-md z-30">
                  <span className="text-[#0a0f1d] text-[10px] font-bold uppercase tracking-widest flex items-center justify-center space-x-2 font-sans">
                    <span>Explorar Rótulo</span>{" "}
                    <ArrowRight size={12} className="animate-pulse" />
                  </span>
                </div>
              </div>

              <div className="text-center w-full px-4 overflow-visible">
                <span className="text-[#c5a059] text-[9px] tracking-[0.4em] uppercase mb-3 block opacity-80 transition-opacity duration-500 group-hover:opacity-100 font-sans font-bold">
                  {product.category}
                </span>
                <h3 className="text-xl md:text-2xl font-cinzel text-white tracking-wide mb-3 uppercase transition-colors duration-500 group-hover:text-[#c5a059] group-hover:text-glow-gold leading-normal py-2 overflow-visible">
                  {product.name}
                </h3>
                <p className="text-[#e5d5b0]/60 text-[10px] uppercase tracking-widest mb-3 font-medium transition-colors duration-500 group-hover:text-[#e5d5b0] font-sans">
                  {product.volume} • {product.abv} ABV
                </p>
                <p className="text-[#c5a059] font-serif text-xl tracking-wider transition-all duration-500 group-hover:scale-110 group-hover:text-glow-gold origin-center inline-block">
                  R$ {product.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProductDetailView({
  product,
  addToCart,
  setView,
  setSelectedProduct,
}) {
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    3
  );

  return (
    <div className="min-h-screen relative w-full bg-gradient-to-b from-[#0d1322] via-[#070b14] to-[#05080f]">
      <div className="absolute inset-0 noise-overlay z-0"></div>
      <section className="py-12 md:py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <button
          onClick={() => setView("collection")}
          className="flex items-center space-x-3 text-[#c5a059] text-[10px] font-bold uppercase tracking-widest mb-16 hover:text-white transition-all duration-300 focus:outline-none group font-sans"
          aria-label="Voltar para a página da coleção"
        >
          <ChevronRight
            size={16}
            className="rotate-180 group-hover:-translate-x-2 transition-transform duration-500 ease-luxury"
            aria-hidden="true"
          />
          <span className="relative overflow-hidden pb-1">
            Regressar à Coleção
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent transition-all duration-500 ease-luxury group-hover:w-full"></span>
          </span>
        </button>

        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <SectionReveal>
            <div className="relative group w-full">
              <div className="absolute -inset-12 bg-[#c5a059]/10 blur-[100px] rounded-full opacity-60 transition-opacity duration-1000 group-hover:opacity-100" />
              <div className="relative z-10 w-full aspect-[3/4] glass-panel p-2 rounded-sm transition-transform duration-[2000ms] ease-luxury group-hover:-translate-y-2">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  priority={true}
                  className="w-full h-full object-cover rounded-sm transition-transform duration-[3000ms] ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none z-20"></div>
              </div>
              <div className="absolute -right-5 top-16 border border-[#c5a059]/40 bg-[#0d1322]/90 backdrop-blur-md px-8 py-3 rotate-90 origin-bottom-right hidden md:block z-30 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                <span className="text-[#c5a059] text-[9px] uppercase tracking-[0.5em] font-bold whitespace-nowrap font-sans">
                  {product.tag}
                </span>
              </div>
            </div>
          </SectionReveal>

          <div className="space-y-10">
            <SectionReveal>
              <span className="text-[#c5a059] text-[10px] tracking-[0.5em] uppercase font-bold mb-4 flex items-center font-sans before:content-[''] before:w-12 before:h-px before:bg-gradient-to-r before:from-[#c5a059] before:to-transparent before:mr-4">
                {product.category}
              </span>
              <h2 className="text-4xl md:text-6xl font-cinzel text-white mb-6 leading-normal text-glow-white overflow-visible py-4">
                {product.name}
              </h2>
              <div className="flex items-center space-x-6 text-xl font-serif text-[#c5a059]">
                <span className="text-4xl text-glow-gold">
                  R$ {product.price.toFixed(2)}
                </span>
                <span
                  className="text-white/20 h-8 w-px bg-white/20"
                  aria-hidden="true"
                ></span>
                <span className="text-xs uppercase tracking-widest opacity-80 mt-2 font-sans font-medium">
                  {product.volume} • {product.abv} ABV
                </span>
              </div>
            </SectionReveal>

            <SectionReveal>
              <p className="text-lg text-[#e5d5b0]/90 leading-relaxed font-serif italic glass-panel p-8 border-l-[3px] border-l-[#c5a059] border-t-0 border-r-0 border-b-0 rounded-r-sm hover:bg-[#0d1322]/80 transition-colors duration-500">
                "{product.description}"
              </p>
            </SectionReveal>

            <SectionReveal>
              <div className="grid grid-cols-2 gap-12 py-8 relative">
                <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
                <div className="absolute bottom-0 left-0 w-full h-[1px] separator-gradient"></div>
                <div className="space-y-5">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#c5a059] flex items-center space-x-3 font-sans">
                    <Wine size={16} /> <span>Notas de Prova</span>
                  </h4>
                  <ul className="space-y-4">
                    {product.tastingNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-center space-x-3 text-sm font-serif italic font-light opacity-90 hover:text-white hover:translate-x-2 transition-transform duration-300 ease-luxury cursor-default"
                      >
                        <span
                          className="w-1.5 h-1.5 bg-[#c5a059] rounded-full shadow-[0_0_8px_rgba(197,160,89,0.8)]"
                          aria-hidden="true"
                        ></span>{" "}
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-5">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#c5a059] flex items-center space-x-3 font-sans">
                    <Martini size={16} /> <span>Sugestão de Serviço</span>
                  </h4>
                  <p className="text-sm font-serif font-light leading-relaxed opacity-90">
                    {product.serving}
                  </p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal>
              <div className="space-y-5 glass-panel p-8 rounded-sm hover:border-[#c5a059]/40 transition-colors duration-500">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#c5a059] font-sans">
                  Ficha Técnica
                </h4>
                <div className="text-[11px] space-y-4 opacity-80 uppercase tracking-widest font-sans font-medium">
                  <p className="flex justify-between items-start pb-4 relative">
                    <strong className="text-[#c5a059] shrink-0 mr-4">
                      Ingredientes:
                    </strong>{" "}
                    <span className="text-right max-w-[240px] leading-relaxed">
                      {product.ingredients}
                    </span>
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></span>
                  </p>
                  <p className="flex justify-between items-start pt-2">
                    <strong className="text-[#c5a059] shrink-0 mr-4">
                      Método:
                    </strong>{" "}
                    <span className="text-right max-w-[240px] leading-relaxed">
                      {product.method}
                    </span>
                  </p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal>
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-[#c5a059] text-[#0a0f1d] py-6 tracking-[0.3em] uppercase font-bold text-[11px] transition-all duration-500 hover:bg-[#f8edcc] hover:scale-[1.02] shadow-[0_10px_30px_rgba(197,160,89,0.4)] hover:shadow-[0_15px_40px_rgba(197,160,89,0.7)] flex justify-center items-center space-x-4 rounded-sm focus:outline-none active:scale-95 group font-sans"
              >
                <span>Adicionar ao Carrinho</span>
                <ShoppingBag
                  size={18}
                  aria-hidden="true"
                  className="group-hover:scale-110 transition-transform duration-300"
                />
              </button>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Relacionados */}
      <section
        className="py-24 bg-[#070b14] relative"
        aria-label="Produtos Relacionados"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <h3 className="text-4xl font-cinzel text-[#c5a059] text-glow-gold overflow-visible py-2">
                Explorar Outras Referências
              </h3>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {relatedProducts.map((rel) => (
              <SectionReveal key={rel.id}>
                <div
                  className="group cursor-pointer flex flex-col items-center glass-panel p-8 transition-all duration-700 ease-luxury rounded-sm hover:-translate-y-3 focus:outline-none"
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProduct(rel)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setSelectedProduct(rel)
                  }
                  aria-label={`Ver ${rel.name}`}
                >
                  <div className="w-full aspect-[3/4] mb-8 overflow-hidden">
                    <ImageWithFallback
                      src={rel.image}
                      alt={`Garrafa de ${rel.name}`}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.08] transition-all duration-[1500ms] ease-out rounded-sm"
                    />
                  </div>
                  <span className="text-[#c5a059] text-[9px] uppercase tracking-[0.3em] font-bold font-sans mb-4">
                    {rel.category}
                  </span>
                  <h4 className="font-cinzel text-white uppercase text-center text-lg tracking-wide group-hover:text-[#c5a059] group-hover:text-glow-gold transition-colors duration-500 leading-normal py-2 overflow-visible">
                    {rel.name}
                  </h4>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function MixologyView() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedRecipe(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="min-h-screen relative w-full bg-gradient-to-b from-[#0d1322] via-[#070b14] to-[#05080f]">
      <div className="absolute inset-0 noise-overlay z-0"></div>
      {selectedRecipe && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-500 ease-luxury"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recipe-title"
        >
          <div
            className="absolute inset-0 bg-[#0d1322]/95 backdrop-blur-2xl"
            onClick={() => setSelectedRecipe(null)}
          ></div>

          {/* 1. Contêiner principal do Modal (Sem o overflow) */}
          <div className="relative glass-panel w-full max-w-5xl max-h-[90vh] shadow-[0_40px_100px_rgba(0,0,0,0.9)] z-10 rounded-sm flex flex-col">
            {/* 2. Botão Fechar (Agora fica fixo em relação ao contêiner principal) */}
            <button
              onClick={() => setSelectedRecipe(null)}
              className="absolute top-6 right-4 md:top-6 md:right-6 z-[130] w-12 h-12 bg-[#0d1322]/80 backdrop-blur-md text-[#c5a059] border border-[#c5a059]/20 rounded-full flex items-center justify-center hover:bg-[#c5a059] hover:text-[#0a0f1d] hover:rotate-90 transition-all duration-700 ease-luxury focus:outline-none shadow-lg"
              aria-label="Fechar receita"
            >
              <X size={20} />
            </button>

            {/* 3. Nova div exclusiva para o Scroll do conteúdo */}
            <div className="overflow-y-auto custom-scrollbar flex flex-col md:flex-row w-full h-full rounded-sm">
              {/* Lado Esquerdo - Imagem */}
              <div className="md:w-5/12 h-72 md:h-auto relative overflow-hidden group shrink-0">
                <ImageWithFallback
                  src={selectedRecipe.image}
                  alt={selectedRecipe.name}
                  priority={true}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3000ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#070b14] hidden md:block pointer-events-none opacity-80"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent md:hidden pointer-events-none opacity-90"></div>
              </div>

              {/* Lado Direito - Textos e Receita */}
              <div className="md:w-7/12 p-8 pt-28 md:p-14 md:pt-32 pb-24 md:pb-32 space-y-12 bg-[#0d1322]/50">
                <div className="overflow-visible">
                  <span className="text-[#c5a059] text-[10px] font-bold uppercase tracking-[0.3em] font-sans border border-[#c5a059]/30 px-4 py-2 inline-block mb-8 shadow-sm">
                    Base: {selectedRecipe.base}
                  </span>
                  <h3
                    id="recipe-title"
                    className="text-4xl md:text-5xl lg:text-6xl font-cinzel text-white mb-6 text-glow-white leading-normal py-2 overflow-visible"
                  >
                    {selectedRecipe.name}
                  </h3>
                  <p className="text-[#e5d5b0]/80 font-serif italic text-lg leading-relaxed border-l-[3px] border-[#c5a059] pl-6 bg-gradient-to-r from-[#c5a059]/10 to-transparent py-4">
                    {selectedRecipe.description}
                  </p>
                </div>

                <div className="space-y-6">
                  <h4 className="text-[#c5a059] text-[11px] uppercase tracking-widest font-bold font-sans flex items-center space-x-3">
                    <span className="w-8 h-px bg-gradient-to-r from-[#c5a059] to-transparent"></span>
                    <span>Ingredientes</span>
                  </h4>
                  <ul className="space-y-4 glass-panel p-6 rounded-sm">
                    {selectedRecipe.ingredients.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start space-x-4 text-sm font-serif text-[#e5d5b0] hover:translate-x-2 hover:text-white transition-all duration-300 ease-luxury cursor-default"
                      >
                        <span
                          className="text-[#c5a059] mt-1 shadow-[0_0_8px_rgba(197,160,89,0.8)] rounded-full w-1.5 h-1.5 shrink-0"
                          aria-hidden="true"
                        ></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <h4 className="text-[#c5a059] text-[11px] uppercase tracking-widest font-bold font-sans flex items-center space-x-3">
                    <span className="w-8 h-px bg-gradient-to-r from-[#c5a059] to-transparent"></span>
                    <span>Preparação Passo a Passo</span>
                  </h4>
                  <ol className="space-y-8">
                    {selectedRecipe.instructions.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start space-x-5 text-sm font-serif text-[#e5d5b0]/90 leading-relaxed hover:text-white transition-colors cursor-default"
                      >
                        <span className="text-[#c5a059] font-cinzel text-lg font-bold text-glow-gold">
                          {i + 1}.
                        </span>
                        <span className="pt-1">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {selectedRecipe.presentation && (
                  <div className="pt-8 pb-8 relative mt-10 mb-12">
                    <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
                    <h4 className="text-[#c5a059] text-[11px] uppercase tracking-widest font-bold font-sans flex items-center space-x-3 mb-6">
                      <Wine
                        size={18}
                        className="text-[#c5a059]"
                        aria-hidden="true"
                      />
                      <span>Apresentação</span>
                    </h4>
                    <p className="text-sm font-serif italic text-[#e5d5b0]/90 leading-relaxed pl-8 border-l-2 border-[#c5a059]/40 ml-2">
                      {selectedRecipe.presentation}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      )
      <section className="relative min-h-[60vh] lg:min-h-[75vh] py-32 flex items-center justify-center overflow-hidden group">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80"
            alt="Arte da Mixologia"
            priority={true}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-50 grayscale mix-blend-overlay transform scale-100 group-hover:scale-[1.05] transition-transform duration-[30000ms] ease-out"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/70 to-[#0d1322]/40 z-10 pointer-events-none" />
        <div className="relative z-20 text-center px-6 max-w-4xl">
          <SectionReveal>
            <span className="text-[#c5a059] text-[10px] tracking-[0.5em] uppercase font-bold font-sans mb-6 block">
              A Arte do Serviço
            </span>
            <h2 className="text-6xl md:text-8xl font-cinzel text-white text-glow-white mb-8 py-2 overflow-visible">
              Mixologia
            </h2>
            <p className="text-[#e5d5b0]/80 text-lg md:text-xl font-serif italic leading-relaxed">
              Descubra como os nossos destilados ganham vida em criações
              assinadas, perfeitas para os paladares mais exigentes.
            </p>
          </SectionReveal>
        </div>
      </section>
      <section
        className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10"
        aria-label="Receitas de Cocktails"
      >
        <div className="space-y-40">
          {COCKTAILS.map((cocktail, index) => (
            <SectionReveal key={index}>
              <div
                className={`flex flex-col md:flex-row items-center gap-16 md:gap-24 ${
                  index % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div
                  className="md:w-1/2 relative w-full cursor-pointer focus:outline-none group"
                  onClick={() => setSelectedRecipe(cocktail)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Ver receita para ${cocktail.name}`}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setSelectedRecipe(cocktail)
                  }
                >
                  <div className="absolute inset-0 glass-panel translate-x-6 translate-y-6 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-[1000ms] ease-luxury rounded-sm"></div>
                  <div className="relative z-10 w-full aspect-[4/3] overflow-hidden rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.6)] group-hover:shadow-[0_30px_60px_rgba(197,160,89,0.2)] transition-shadow duration-[1000ms]">
                    <ImageWithFallback
                      src={cocktail.image}
                      alt={cocktail.name}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-[2000ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>
                  </div>
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[#0d1322]/50 backdrop-blur-sm rounded-sm">
                    <span className="bg-[#c5a059] text-[#0a0f1d] px-10 py-5 text-[10px] uppercase tracking-[0.2em] font-bold font-sans shadow-2xl flex items-center space-x-3 transition-transform duration-500 hover:scale-105 rounded-sm">
                      <span>Desvendar Receita</span>
                      <Wine size={16} />
                    </span>
                  </div>
                </div>
                <div
                  className={`md:w-1/2 space-y-10 px-4 md:px-0 text-center ${
                    index % 2 !== 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <span className="text-[#c5a059] text-[9px] font-bold uppercase tracking-[0.4em] font-sans border border-[#c5a059]/30 px-5 py-2 inline-block rounded-sm bg-[#0d1322]/50 backdrop-blur-sm shadow-sm">
                    Base: {cocktail.base}
                  </span>
                  <h3 className="text-4xl md:text-6xl font-cinzel text-white leading-normal drop-shadow-md py-2 overflow-visible">
                    {cocktail.name}
                  </h3>
                  <p className="text-[#e5d5b0]/80 font-serif italic text-lg leading-relaxed">
                    {cocktail.description}
                  </p>
                  <div
                    className={`flex ${
                      index % 2 !== 0
                        ? "justify-center md:justify-end"
                        : "justify-center md:justify-start"
                    }`}
                  >
                    <button
                      onClick={() => setSelectedRecipe(cocktail)}
                      className="relative group text-[#c5a059] pb-2 text-[10px] uppercase tracking-[0.3em] font-bold font-sans hover:text-white transition-colors focus:outline-none overflow-hidden"
                    >
                      <span className="relative z-10 group-hover:text-glow-white transition-all duration-300">
                        Ver Receita Completa
                      </span>
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent transition-all duration-500 ease-luxury group-hover:via-white"></span>
                      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-700 ease-luxury group-hover:w-full"></span>
                    </button>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

function HistoryView() {
  return (
    <div className="min-h-screen relative w-full bg-gradient-to-b from-[#0d1322] via-[#070b14] to-[#05080f]">
      <div className="absolute inset-0 noise-overlay z-20 pointer-events-none"></div>

      <section className="relative min-h-[60vh] lg:min-h-[75vh] py-32 flex items-center justify-center overflow-hidden group">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <ImageWithFallback
            src="/chapada.jpg"
            alt="Nossa História Background"
            priority={true}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40 grayscale mix-blend-overlay transform scale-100 group-hover:scale-[1.05] transition-transform duration-[30000ms] ease-out"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/70 to-[#0d1322]/40 z-10 pointer-events-none" />
        <div className="relative z-20 text-center px-6 max-w-4xl">
          <SectionReveal>
            <span className="text-[#c5a059] text-[10px] tracking-[0.5em] uppercase font-bold font-sans mb-6 block">
              Herança de Propósito
            </span>
            <h2 className="text-6xl md:text-8xl font-cinzel text-white text-glow-white mb-8 py-2 overflow-visible">
              Nossa História
            </h2>
            <p className="text-[#e5d5b0]/80 text-lg md:text-xl font-serif italic leading-relaxed">
              Nascida no coração da Bahia, a indústria Hoffman`s transcende a
              simples produção de bebidas.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-30">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <div className="md:w-1/2 relative group">
            <div className="absolute -inset-8 bg-[#c5a059]/10 blur-[80px] rounded-full opacity-50 group-hover:opacity-100 transition-all duration-1000 pointer-events-none" />
            <div className="relative z-10 aspect-[4/5] glass-panel p-2 rounded-sm overflow-hidden">
              <ImageWithFallback
                src="/Terroir.png"
                alt="Campos e Terroir"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[3000ms] ease-out rounded-sm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent opacity-80 pointer-events-none" />
            </div>
          </div>
          <div className="md:w-1/2 space-y-8">
            <SectionReveal>
              <div className="flex items-center space-x-4 mb-6">
                <span
                  className="w-12 h-px bg-gradient-to-r from-[#c5a059] to-transparent"
                  aria-hidden="true"
                ></span>
                <span className="text-[#c5a059] text-[10px] tracking-[0.4em] uppercase font-bold font-sans">
                  As Nossas Raízes
                </span>
              </div>
              <h3 className="text-4xl md:text-6xl font-cinzel text-white leading-normal mb-8 text-glow-white py-4 overflow-visible">
                Uma Herança <br />
                <span className="font-serif italic text-[#c5a059] font-light text-glow-gold">
                  Familiar
                </span>
              </h3>
              <div className="space-y-6 text-[#e5d5b0]/80 font-serif text-lg leading-relaxed">
                <p>
                  Tudo começou com uma visão ousada: criar destilados que
                  capturassem a essência crua e inexplorada do Brasil, lapidados
                  pelo rigor, pela precisão e pela sofisticação da destilação
                  clássica europeia. O nome Hoffman’s nasce como um selo de
                  compromisso com essa busca implacável pela perfeição
                  sensorial.
                </p>
                <p>
                  Movidos por uma dedicação técnica à arte da composição dos
                  líquidos, encontramos na Chapada Diamantina o nosso lugar
                  perfeito. O clima ameno, a pureza cristalina das águas de
                  nascente e o solo excepcionalmente rico proporcionaram o
                  <em>terroir</em> definitivo para o cultivo e o desenvolvimento
                  de notas aromáticas complexas.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0f1d] relative z-30 border-y border-[#c5a059]/10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-[#c5a059]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <SectionReveal>
            <div className="text-center mb-20">
              <span className="text-[#c5a059] text-[10px] tracking-[0.4em] uppercase font-bold font-sans mb-4 block">
                Marcos Históricos
              </span>
              <h3 className="text-4xl md:text-5xl font-cinzel text-white text-glow-white mb-6 py-2 overflow-visible">
                A Jornada do Tempo
              </h3>
            </div>
          </SectionReveal>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 md:before:ml-[50%] before:-translate-x-px md:before:-translate-x-px before:w-[2px] before:bg-gradient-to-b before:from-[#c5a059]/10 before:via-[#c5a059]/50 before:to-[#c5a059]/10">
            <SectionReveal>
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#c5a059]/40 bg-[#070b14] text-[#c5a059]/60 group-hover:border-[#c5a059] group-hover:text-[#c5a059] group-hover:shadow-[0_0_15px_rgba(197,160,89,0.5)] transition-all duration-500 shrink-0 md:order-1 md:group-odd:-ml-5 md:group-even:-mr-5 z-10 ml-0 mr-6 md:mx-auto">
                  <Star size={16} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-8 rounded-sm hover:border-[#c5a059]/40 transition-colors duration-500 text-left md:group-even:text-right">
                  <span className="text-[#c5a059] font-cinzel text-xl md:text-2xl font-bold block mb-2 group-hover:text-glow-gold transition-all">
                    A visão
                  </span>
                  <h4 className="text-white text-[12px] uppercase tracking-widest font-bold font-sans mb-4">
                    Descoberta
                  </h4>
                  <p className="text-[#e5d5b0]/70 font-serif text-sm leading-relaxed">
                    A Hoffman's nasce do objetivo de elevar os destilados
                    brasileiros ao mais alto nivel. O primeiro passo não foi a
                    produção em si, mas o desenho meticuloso dos processos, a
                    seleção rigorosa da matéria-prima e o estudo profundo das
                    melhores técnicas de destilação para garantir um produto
                    impecável.
                  </p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal>
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#c5a059]/40 bg-[#070b14] text-[#c5a059]/60 group-hover:border-[#c5a059] group-hover:text-[#c5a059] group-hover:shadow-[0_0_15px_rgba(197,160,89,0.5)] transition-all duration-500 shrink-0 md:order-1 md:group-odd:-ml-5 md:group-even:-mr-5 z-10 ml-0 mr-6 md:mx-auto">
                  <Award size={16} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-8 rounded-sm hover:border-[#c5a059]/40 transition-colors duration-500 text-left md:group-even:text-right">
                  <span className="text-[#c5a059] font-cinzel text-xl md:text-2xl font-bold block mb-2 group-hover:text-glow-gold transition-all">
                    O Metodo
                  </span>
                  <h4 className="text-white text-[12px] uppercase tracking-widest font-bold font-sans mb-4">
                    Precisão e terroir
                  </h4>
                  <p className="text-[#e5d5b0]/70 font-serif text-sm leading-relaxed">
                    Nas terras da Chapada Diamantina, unimos a ciência exata à
                    sensibilidade artesanal. A estrutura foi projetada para
                    garantir controle de qualidade absoluto, desde o tratamento
                    da água de nascente até o envase. O desenvolvimento rigoroso
                    de formulações originais assegura notas puras e complexas em
                    cada criação.
                  </p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal>
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#c5a059]/40 bg-[#070b14] text-[#c5a059]/60 group-hover:border-[#c5a059] group-hover:text-[#c5a059] group-hover:shadow-[0_0_15px_rgba(197,160,89,0.5)] transition-all duration-500 shrink-0 md:order-1 md:group-odd:-ml-5 md:group-even:-mr-5 z-10 ml-0 mr-6 md:mx-auto">
                  <ShieldCheck size={16} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-8 rounded-sm hover:border-[#c5a059]/40 transition-colors duration-500 text-left md:group-even:text-right">
                  <span className="text-[#c5a059] font-cinzel text-xl md:text-2xl font-bold block mb-2 group-hover:text-glow-gold transition-all">
                    O Marco Zero
                  </span>
                  <h4 className="text-white text-[12px] uppercase tracking-widest font-bold font-sans mb-4">
                    A Coleção Inaugural
                  </h4>
                  <p className="text-[#e5d5b0]/70 font-serif text-sm leading-relaxed">
                    Iniciamos nossa trajetória apresentando uma linha de
                    destilados e licores desenhada para os paladares mais
                    exigentes. Cada garrafa reflete nossa dedicação técnica e o
                    compromisso inegociável com a excelência, marcando o início
                    de um novo padrão no mercado
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section
        id="filosofia-marca"
        className="py-24 md:py-32 px-6 md:px-12 relative z-30"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[600px] bg-[#c5a059]/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center space-y-24 relative z-10">
          <SectionReveal>
            <h3 className="text-5xl md:text-7xl font-cinzel mb-8 text-white drop-shadow-lg hover:text-glow-white transition-all duration-700 cursor-default py-2 overflow-visible">
              Filosofia & Tradição
            </h3>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c5a059] to-transparent mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-[#e5d5b0]/80 font-serif italic leading-relaxed max-w-3xl mx-auto">
              O nosso compromisso inabalável com a excelência em cada etapa do
              processo.
            </p>
          </SectionReveal>

          <div className="grid md:grid-cols-3 gap-12 pt-12">
            <SectionReveal>
              <div className="group space-y-10 glass-panel p-14 transition-all duration-[800ms] ease-luxury h-full flex flex-col items-center rounded-sm hover:-translate-y-4 cursor-default">
                <div className="w-20 h-20 rounded-full border border-[#c5a059]/30 flex items-center justify-center bg-[#0d1322] group-hover:scale-110 group-hover:border-[#c5a059] transition-all duration-[800ms] ease-luxury shadow-[0_0_20px_rgba(197,160,89,0)] group-hover:shadow-[0_0_30px_rgba(197,160,89,0.4)]">
                  <Droplets
                    className="text-[#c5a059] group-hover:text-white transition-colors duration-500"
                    size={32}
                  />
                </div>
                <h4 className="text-[13px] uppercase tracking-[0.25em] font-bold text-white font-sans group-hover:text-glow-white transition-all duration-500">
                  Água Diamante
                </h4>
                <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent group-hover:w-32 transition-all duration-[800ms] ease-luxury"></div>
                <p className="text-xs opacity-70 font-serif italic leading-relaxed text-center group-hover:opacity-100 transition-opacity duration-500">
                  A base cristalina das nossas bebidas. Filtrada naturalmente
                  por quartzitos milenares da Chapada.
                </p>
              </div>
            </SectionReveal>
            <SectionReveal>
              <div className="group space-y-10 glass-panel p-14 transition-all duration-[800ms] ease-luxury h-full flex flex-col items-center rounded-sm hover:-translate-y-4 cursor-default">
                <div className="w-20 h-20 rounded-full border border-[#c5a059]/30 flex items-center justify-center bg-[#0d1322] group-hover:scale-110 group-hover:border-[#c5a059] transition-all duration-[800ms] ease-luxury shadow-[0_0_20px_rgba(197,160,89,0)] group-hover:shadow-[0_0_30px_rgba(197,160,89,0.4)]">
                  <History
                    className="text-[#c5a059] group-hover:text-white transition-colors duration-500"
                    size={32}
                  />
                </div>
                <h4 className="text-[13px] uppercase tracking-[0.25em] font-bold text-white font-sans group-hover:text-glow-white transition-all duration-500">
                  Cobre & Fogo
                </h4>
                <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent group-hover:w-32 transition-all duration-[800ms] ease-luxury"></div>
                <p className="text-xs opacity-70 font-serif italic leading-relaxed text-center group-hover:opacity-100 transition-opacity duration-500">
                  Destilação descontínua efetuada em pequenos lotes numerados
                  para garantir total controlo aromático.
                </p>
              </div>
            </SectionReveal>
            <SectionReveal>
              <div className="group space-y-10 glass-panel p-14 transition-all duration-[800ms] ease-luxury h-full flex flex-col items-center rounded-sm hover:-translate-y-4 cursor-default">
                <div className="w-20 h-20 rounded-full border border-[#c5a059]/30 flex items-center justify-center bg-[#0d1322] group-hover:scale-110 group-hover:border-[#c5a059] transition-all duration-[800ms] ease-luxury shadow-[0_0_20px_rgba(197,160,89,0)] group-hover:shadow-[0_0_30px_rgba(197,160,89,0.4)]">
                  <GlassWater
                    className="text-[#c5a059] group-hover:text-white transition-colors duration-500"
                    size={32}
                  />
                </div>
                <h4 className="text-[13px] uppercase tracking-[0.25em] font-bold text-white font-sans group-hover:text-glow-white transition-all duration-500">
                  Tempo Nobre
                </h4>
                <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent group-hover:w-32 transition-all duration-[800ms] ease-luxury"></div>
                <p className="text-xs opacity-70 font-serif italic leading-relaxed text-center group-hover:opacity-100 transition-opacity duration-500">
                  Descanso paciente em ambientes controlados termicamente para
                  garantir uma maturação e suavidade.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

function DistributorView({ showToast }) {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    local: "",
    segmento: "Bares e Coquetelaria",
    mensagem: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const subject = encodeURIComponent(
      `Novo Pedido de Parceria: ${formData.nome}`
    );
    const body = encodeURIComponent(
      `Olá, a Hoffman's recebeu um novo pedido de parceria através do site.\n\n` +
        `Detalhes do Contacto:\n` +
        `-----------------------------------\n` +
        `Nome / Empresa: ${formData.nome}\n` +
        `E-mail: ${formData.email}\n` +
        `Localização: ${formData.local}\n` +
        `Segmento: ${formData.segmento}\n\n` +
        `Mensagem Opcional:\n${formData.mensagem}\n` +
        `-----------------------------------`
    );

    window.location.href = `mailto:hoffmansbebidas@hotmail.com?subject=${subject}&body=${body}`;
    showToast("A preparar o seu e-mail de contacto...", "success");

    setFormData({
      nome: "",
      email: "",
      local: "",
      segmento: "Bares e Coquetelaria",
      mensagem: "",
    });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen relative w-full bg-gradient-to-b from-[#0d1322] via-[#070b14] to-[#05080f]">
      <div className="absolute inset-0 noise-overlay z-0 mix-blend-overlay"></div>
      <div className="py-32 px-6 max-w-4xl mx-auto relative z-10">
        <SectionReveal>
          <div className="text-center mb-20 relative z-10">
            <span className="text-[#c5a059] text-[10px] tracking-[0.5em] uppercase font-bold mb-6 flex items-center justify-center space-x-4 font-sans">
              <span
                className="w-8 h-px bg-gradient-to-r from-transparent to-[#c5a059]"
                aria-hidden="true"
              ></span>
              <span>Parcerias de Valor</span>
              <span
                className="w-8 h-px bg-gradient-to-l from-transparent to-[#c5a059]"
                aria-hidden="true"
              ></span>
            </span>
            <h2 className="text-5xl md:text-6xl font-cinzel text-white mb-8 text-glow-white overflow-visible py-2">
              Seja um Parceiro Hoffman's
            </h2>
            <p className="text-[#e5d5b0]/80 font-serif max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
              Leve a herança e excelência da Chapada Diamantina para o seu
              estabelecimento. Procuramos distribuidores que partilham a nossa
              paixão.
            </p>
            <a
              href="https://wa.me/5575992447676"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 text-[#25D366] border border-[#25D366]/50 px-8 py-3 rounded-sm hover:bg-[#25D366] hover:text-white hover:scale-105 transition-all duration-500 ease-luxury text-[11px] uppercase tracking-widest font-bold shadow-[0_10px_30px_rgba(37,211,102,0.1)] hover:shadow-[0_10px_30px_rgba(37,211,102,0.3)] font-sans backdrop-blur-sm"
            >
              <MessageCircle size={18} />{" "}
              <span>Falar diretamente via WhatsApp</span>
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-panel p-8 md:p-16 space-y-10 relative rounded-sm z-10 transition-colors duration-500"
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent opacity-80"></div>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3 group">
                <label className="text-[9px] font-bold uppercase tracking-widest text-[#c5a059] group-focus-within:text-white transition-colors font-sans">
                  Nome / Empresa
                </label>
                <input
                  type="text"
                  required
                  value={formData.nome}
                  onChange={(e) =>
                    setFormData({ ...formData, nome: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                />
              </div>
              <div className="space-y-3 group">
                <label className="text-[9px] font-bold uppercase tracking-widest text-[#c5a059] group-focus-within:text-white transition-colors font-sans">
                  E-mail Corporativo
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3 group">
                <label className="text-[9px] font-bold uppercase tracking-widest text-[#c5a059] group-focus-within:text-white transition-colors font-sans">
                  Localização (Cidade / País)
                </label>
                <input
                  type="text"
                  required
                  value={formData.local}
                  onChange={(e) =>
                    setFormData({ ...formData, local: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                />
              </div>
              <div className="space-y-3 group">
                <label className="text-[9px] font-bold uppercase tracking-widest text-[#c5a059] group-focus-within:text-white transition-colors font-sans">
                  Segmento de Atuação
                </label>
                <select
                  value={formData.segmento}
                  onChange={(e) =>
                    setFormData({ ...formData, segmento: e.target.value })
                  }
                  className="w-full bg-[#0d1322] border-b border-[#c5a059]/30 py-3 text-[11px] text-white outline-none focus:border-[#c5a059] transition-colors uppercase tracking-widest cursor-pointer font-sans"
                >
                  <option>Bares e Coquetelaria</option>
                  <option>Restaurantes e Hotelaria</option>
                  <option>Adegas e Lojas Especializadas</option>
                  <option>Eventos e Buffets</option>
                  <option>Distribuidores e Parcerias Comerciais</option>
                  <option>Revendedores</option>
                </select>
              </div>
            </div>
            <div className="space-y-3 group">
              <label className="text-[9px] font-bold uppercase tracking-widest text-[#c5a059] group-focus-within:text-white transition-colors font-sans">
                Mensagem (Opcional)
              </label>
              <textarea
                rows="4"
                value={formData.mensagem}
                onChange={(e) =>
                  setFormData({ ...formData, mensagem: e.target.value })
                }
                className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors resize-none"
              ></textarea>
            </div>

            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full bg-[#c5a059] text-[#0a0f1d] py-5 tracking-[0.3em] uppercase font-bold text-[10px] disabled:opacity-50 transition-all duration-500 flex items-center justify-center space-x-4 mt-8 hover:bg-[#f8edcc] hover:scale-[1.01] hover:shadow-[0_10px_30px_rgba(197,160,89,0.4)] active:scale-95 rounded-sm font-sans group"
            >
              <Send
                size={14}
                className="group-hover:translate-x-2 transition-transform duration-500 ease-luxury"
              />{" "}
              <span>
                {isSubmitting
                  ? "A Processar..."
                  : "Submeter Pedido de Parceria"}
              </span>
            </button>
          </form>
        </SectionReveal>
      </div>
    </div>
  );
}

function CheckoutView({ cart, cartTotal, setView, setCart, showToast }) {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    rua: "",
    numero: "",
    bairro: "",
    complemento: "",
    cidade: "",
    estado: "",
  });

  useEffect(() => {
    if (cart.length === 0) setView("collection");
  }, [cart, setView]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const phoneNumber = "5575992447676";
    let message = `🍹 Olá! Gostaria de realizar um pedido através do site.\n`;
    message += `Seguem abaixo as informações para confirmação do pedido:\n\n`;
    message += `👤 Cliente: ${formData.nome}\n`;
    message += `📞 Telefone: ${formData.telefone}\n\n`;
    message += `📍 Endereço para entrega:\n`;
    message += `Rua: ${formData.rua}\n`;
    message += `Número: ${formData.numero}\n`;
    message += `Bairro: ${formData.bairro}\n`;
    if (formData.complemento.trim() !== "")
      message += `Complemento: ${formData.complemento}\n`;
    message += `Cidade: ${formData.cidade} - ${formData.estado}\n\n`;
    message += `🛒 Produtos solicitados:\n`;
    cart.forEach((item, index) => {
      const emoji = index % 2 === 0 ? "🍸" : "🍾";
      message += `${emoji} ${item.name} — Quantidade: ${item.qty}\n`;
    });
    message += `\n💵 Valor total estimado:\n`;
    message += `R$ ${cartTotal.toFixed(2)}\n\n`;
    message += `Pedido enviado automaticamente pelo site.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
      "_blank"
    );
    setCart([]);
    showToast("Pedido gerado! Conclua o atendimento no WhatsApp.", "success");
    setView("home");
  };

  if (cart.length === 0) return null;

  return (
    <div className="min-h-screen relative w-full bg-gradient-to-b from-[#0d1322] via-[#070b14] to-[#05080f]">
      <div className="absolute inset-0 noise-overlay z-0 mix-blend-overlay"></div>
      <div className="py-16 px-6 max-w-7xl mx-auto relative z-10">
        <SectionReveal>
          <div className="mb-12 flex items-center justify-between relative z-10">
            <div>
              <h2 className="text-3xl md:text-5xl font-cinzel text-white mb-2 text-glow-white overflow-visible py-2">
                Finalizar Pedido
              </h2>
              <p className="text-[#e5d5b0]/60 text-xs uppercase tracking-widest font-sans">
                Preencha seus dados para entrega
              </p>
            </div>
            <button
              onClick={() => setView("collection")}
              className="text-[#c5a059] group flex items-center space-x-2 text-[10px] uppercase tracking-widest hover:text-white transition-colors focus:outline-none font-sans font-bold"
            >
              <ChevronRight
                size={14}
                className="rotate-180 group-hover:-translate-x-1 transition-transform"
                aria-hidden="true"
              />{" "}
              <span>Voltar à Coleção</span>
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 relative z-10">
            <div className="lg:col-span-7 space-y-12">
              <form
                id="whatsapp-checkout-form"
                onSubmit={handleSubmit}
                className="glass-panel p-8 rounded-sm transition-colors duration-500"
              >
                <h3 className="text-[#c5a059] text-[11px] font-bold uppercase tracking-widest mb-8 flex items-center font-sans">
                  <MapPin size={16} className="mr-3" /> Dados do Cliente e
                  Entrega
                </h3>
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-3 md:col-span-2 group">
                    <label className="text-[9px] uppercase tracking-widest text-[#e5d5b0]/70 font-bold group-focus-within:text-[#c5a059] transition-colors font-sans">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nome}
                      onChange={(e) =>
                        setFormData({ ...formData, nome: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                      placeholder="Ex: João da Silva"
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2 group">
                    <label className="text-[9px] uppercase tracking-widest text-[#e5d5b0]/70 font-bold group-focus-within:text-[#c5a059] transition-colors font-sans">
                      Telefone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.telefone}
                      onChange={(e) =>
                        setFormData({ ...formData, telefone: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                      placeholder="Ex: (75) 99999-9999"
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2 group">
                    <label className="text-[9px] uppercase tracking-widest text-[#e5d5b0]/70 font-bold group-focus-within:text-[#c5a059] transition-colors font-sans">
                      Rua / Avenida
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.rua}
                      onChange={(e) =>
                        setFormData({ ...formData, rua: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                      placeholder="Ex: Rua das Flores"
                    />
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[9px] uppercase tracking-widest text-[#e5d5b0]/70 font-bold group-focus-within:text-[#c5a059] transition-colors font-sans">
                      Número
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.numero}
                      onChange={(e) =>
                        setFormData({ ...formData, numero: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                      placeholder="Ex: 123"
                    />
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[9px] uppercase tracking-widest text-[#e5d5b0]/70 font-bold group-focus-within:text-[#c5a059] transition-colors font-sans">
                      Bairro
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.bairro}
                      onChange={(e) =>
                        setFormData({ ...formData, bairro: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                      placeholder="Ex: Centro"
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2 group">
                    <label className="text-[9px] uppercase tracking-widest text-[#e5d5b0]/70 font-bold group-focus-within:text-[#c5a059] transition-colors font-sans">
                      Complemento (Opcional)
                    </label>
                    <input
                      type="text"
                      value={formData.complemento}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          complemento: e.target.value,
                        })
                      }
                      className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                      placeholder="Ex: Apto 402, Bloco B"
                    />
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[9px] uppercase tracking-widest text-[#e5d5b0]/70 font-bold group-focus-within:text-[#c5a059] transition-colors font-sans">
                      Cidade
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.cidade}
                      onChange={(e) =>
                        setFormData({ ...formData, cidade: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                      placeholder="Ex: Palmeiras"
                    />
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[9px] uppercase tracking-widest text-[#e5d5b0]/70 font-bold group-focus-within:text-[#c5a059] transition-colors font-sans">
                      Estado
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.estado}
                      onChange={(e) =>
                        setFormData({ ...formData, estado: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-[#c5a059]/30 py-3 text-sm text-white outline-none focus:border-[#c5a059] transition-colors"
                      placeholder="Ex: BA"
                    />
                  </div>
                </div>
              </form>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-panel p-8 rounded-sm sticky top-32 transition-colors duration-500">
                <h3 className="text-[#c5a059] text-[11px] font-bold uppercase tracking-widest mb-8 pb-4 relative font-sans">
                  Resumo do Pedido
                  <div className="absolute bottom-0 left-0 w-full h-[1px] separator-gradient"></div>
                </h3>

                <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto custom-scrollbar pr-2">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center text-sm group relative pb-4"
                    >
                      <div className="absolute bottom-0 left-0 w-full h-[1px] separator-gradient opacity-30"></div>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-16 bg-[#070b14] border border-[#c5a059]/20 flex items-center justify-center p-1 group-hover:border-[#c5a059]/60 transition-colors duration-500 shadow-sm">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                          />
                        </div>
                        <div>
                          <p className="text-white font-serif uppercase text-[10px] group-hover:text-[#c5a059] transition-colors duration-500">
                            {item.name}
                          </p>
                          <p className="text-[#c5a059] text-[10px] font-sans">
                            Qtd: {item.qty}
                          </p>
                        </div>
                      </div>
                      <span className="text-[#e5d5b0] font-serif tracking-wider">
                        R$ {(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-6 mb-8 relative">
                  <div className="absolute top-0 left-0 w-full h-[1px] separator-gradient"></div>
                  <div className="flex justify-between text-lg font-cinzel text-white pt-2">
                    <span>Total Estimado</span>
                    <span className="text-[#c5a059] text-glow-gold drop-shadow-[0_0_10px_rgba(197,160,89,0.3)]">
                      R$ {cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-[9px] text-[#e5d5b0]/50 uppercase tracking-widest mt-2 text-right font-sans">
                    O frete será calculado via WhatsApp
                  </p>
                </div>

                <button
                  type="submit"
                  form="whatsapp-checkout-form"
                  className="w-full bg-[#25D366] text-white py-5 font-bold uppercase tracking-widest text-[10px] transition-all duration-500 hover:bg-[#1ebd5a] hover:scale-[1.02] shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:shadow-[0_15px_40px_rgba(37,211,102,0.5)] flex justify-center items-center rounded-sm focus:outline-none active:scale-95 group font-sans"
                >
                  <MessageCircle
                    size={16}
                    className="mr-3 group-hover:animate-pulse"
                    aria-hidden="true"
                  />
                  <span>Enviar Pedido via WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}

// ============================================================================
// 📁 src/App.jsx
// ============================================================================
export default function App() {
  const [view, setView] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "success" });

  const showToast = (message, type = "success") => setToast({ message, type });

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    showToast(`Adicionado: ${product.name}`);
  };

  const removeFromCart = (id) => setCart(cart.filter((item) => item.id !== id));

  const updateQty = (id, delta) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.qty + delta);
          return { ...item, qty: newQty };
        }
        return item;
      })
    );
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  useEffect(() => {
    try {
      const verified = localStorage.getItem("hoffmans_age_verified");
      if (verified === "true") {
        setIsVerified(true);
      }
    } catch (e) {
      console.warn("LocalStorage indisponível");
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenu(false);
  }, [view, selectedProduct]);

  if (!isVerified) return <AgeGate onVerify={() => setIsVerified(true)} />;

  return (
    <div className="bg-gradient-to-b from-[#0d1322] via-[#070b14] to-[#05080f] text-[#e5d5b0] font-sans selection:bg-[#c5a059] selection:text-[#0a0f1d] min-h-screen overflow-x-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');
          .font-serif { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Inter', sans-serif; }
          .font-cinzel { font-family: 'Cinzel', serif; }
          
          .ease-luxury { transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94); }
          
          .glass-panel { 
            background: rgba(13, 19, 34, 0.4); 
            backdrop-filter: blur(16px); 
            -webkit-backdrop-filter: blur(16px); 
            border: 1px solid rgba(197, 160, 89, 0.1); 
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
          }
          
          .glass-panel:hover {
            border: 1px solid rgba(197, 160, 89, 0.3);
            box-shadow: 0 10px 40px rgba(197, 160, 89, 0.15), inset 0 0 20px rgba(197, 160, 89, 0.05);
          }

          .noise-overlay {
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.06'/%3E%3C/svg%3E");
            pointer-events: none;
          }

          .text-glow-gold { text-shadow: 0 0 20px rgba(197, 160, 89, 0.5); }
          .text-glow-white { text-shadow: 0 0 30px rgba(255, 255, 255, 0.4); }
          
          .separator-gradient {
            background: linear-gradient(90deg, transparent 0%, rgba(197, 160, 89, 0.3) 50%, transparent 100%);
          }
        `}
      </style>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />
      {view !== "checkout" && <FloatingWhatsApp />}

      <Navbar
        setView={setView}
        setMobileMenu={setMobileMenu}
        setIsCartOpen={setIsCartOpen}
        cart={cart}
        view={view}
      />

      <CartSidebar
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cart={cart}
        updateQty={updateQty}
        removeFromCart={removeFromCart}
        cartTotal={cartTotal}
        setView={setView}
      />

      {mobileMenu && (
        <div className="fixed inset-0 bg-[#0d1322]/95 backdrop-blur-2xl z-[70] flex flex-col p-12 animate-in fade-in duration-500 ease-luxury">
          <button
            onClick={() => setMobileMenu(false)}
            className="self-end text-[#c5a059] mb-12 hover:text-white hover:rotate-90 transition-all duration-700 ease-luxury focus:outline-none"
          >
            <X size={32} />
          </button>
          <div className="space-y-8 text-center flex flex-col items-center flex-1 justify-center">
            {[
              { label: "Início", v: "home" },
              { label: "Produtos", v: "collection" },
              { label: "Nossa História", v: "history" },
              { label: "Mixologia", v: "mixology" },
              { label: "Distribuidores", v: "distributor" },
            ].map((item, i) => (
              <button
                key={item.label}
                onClick={() => setView(item.v)}
                className="text-[#e5d5b0] text-3xl md:text-4xl font-serif tracking-widest hover:text-[#c5a059] hover:scale-110 hover:text-glow-gold transition-all duration-700 ease-luxury uppercase focus:outline-none"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="pt-20 md:pt-24 relative z-20" id="main-content">
        {view === "home" && (
          <HomeView setView={setView} setSelectedProduct={setSelectedProduct} />
        )}
        {view === "collection" && (
          <CollectionView
            setSelectedProduct={setSelectedProduct}
            setView={setView}
          />
        )}
        {view === "product" && selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            addToCart={addToCart}
            setView={setView}
            setSelectedProduct={setSelectedProduct}
          />
        )}
        {view === "history" && <HistoryView />}
        {view === "mixology" && <MixologyView />}
        {view === "distributor" && <DistributorView showToast={showToast} />}
        {view === "checkout" && (
          <CheckoutView
            cart={cart}
            cartTotal={cartTotal}
            setView={setView}
            setCart={setCart}
            showToast={showToast}
          />
        )}
      </main>

      <Footer setView={setView} />
    </div>
  );
}
