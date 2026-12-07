import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Truck,
  ShieldCheck,
  Leaf,
  Clock,
  ArrowRight,
  Flame,
  Sparkles,
  Tag,
  Gift,
} from "lucide-react";
import { productService } from "../services/product.service";
import type { ProduitWithType, TypeProduit } from "../lib/types";
import ProductCard from "../components/ProductCard";
import VideoCarousel from "../components/VideoCarousel";
import { BUSINESS } from "../lib/db";

/**
 * Category image mapping — pointing to your local files in /public/images/
 */
const categoryImages: Record<number, string> = {
  1: "/images/pexels-photo-32994324.avif",
  2: "/images/pexels-photo-678414.avif",
  3: "/images/pexels-photo-616484.avif",
  4: "/images/pexels-photo-5056631.avif",
  5: "/images/pexels-photo-34940649.avif",
};

interface HomePageProps {
  currentLang?: "FR" | "EN";
}

export default function HomePage({ currentLang = "FR" }: HomePageProps) {
  const [products, setProducts] = useState<ProduitWithType[]>([]);
  const [types, setTypes] = useState<TypeProduit[]>([]);
  const [loading, setLoading] = useState(true);
  const [prizeIndex, setPrizeIndex] = useState<number | null>(null);
  const [spinPulse, setSpinPulse] = useState(false);

  useEffect(() => {
    (async () => {
      const [prods, cats] = await Promise.all([
        productService.getAllProducts(),
        productService.getAllTypes(),
      ]);
      setProducts(prods);
      setTypes(cats);
      setLoading(false);
    })();
  }, []);

  const marqueeText =
    currentLang === "FR"
      ? "🔥 BIENVENUE CHEZ VERHOJUST ÉPICERIE • Épices sèches, huiles & miels authentiques • Livraison rapide à Yaoundé et Douala • Tentez la surprise du jour et commandez en un clic !"
      : "🔥 WELCOME TO VERHOJUST GROCERY • Authentic dry spices, oils & honey • Fast delivery in Yaounde and Douala • Try today's surprise and order in one click!";

  const dailyPrizes =
    currentLang === "FR"
      ? [
          "🎉 BOOM ! -10% de réduction sur votre sélection d'épices sèches aujourd'hui !",
          "🚀 SUPER COUP ! Livraison express prioritaire sur Yaoundé & Douala !",
          "🍯 CHANCE ÉPICÉE ! Découverte spéciale miels, huiles & saveurs du terroir !",
          "🔥 FLASH PROMO ! Offre spéciale du jour sur nos produits phares en stock !",
        ]
      : [
          "🎉 BOOM! 10% off your dry spices selection today!",
          "🚀 GREAT CATCH! Priority express delivery across Yaounde & Douala!",
          "🍯 SPICY LUCK! Special discovery on honey, oils & local flavors!",
          "🔥 FLASH DEAL! Special daily offer on our top in-stock products!",
        ];

  const handleRevealPrize = () => {
    setSpinPulse(true);
    setTimeout(() => setSpinPulse(false), 450);
    setPrizeIndex((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % dailyPrizes.length;
    });
  };

  return (
    <div>
      {/* Animation locale pour le bandeau défilant */}
      <style>{`
        @keyframes verhojustMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .verhojust-marquee-track {
          display: flex;
          width: max-content;
          animation: verhojustMarquee 22s linear infinite;
        }
        .verhojust-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Bandeau dynamique défilant en haut */}
      <div className="bg-amber-400 text-neutral-950 text-xs sm:text-sm font-bold py-2.5 overflow-hidden border-b border-amber-500/30">
        <div className="verhojust-marquee-track">
          <span className="px-6 whitespace-nowrap">{marqueeText}</span>
          <span className="px-6 whitespace-nowrap" aria-hidden="true">
            {marqueeText}
          </span>
          <span className="px-6 whitespace-nowrap" aria-hidden="true">
            {marqueeText}
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-emerald-50">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 -left-20 w-72 h-72 rounded-full bg-primary-200 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-emerald-200 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-12 md:py-24">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="animate-slide-up">
              <span className="badge bg-primary-100 text-primary-700 mb-4">
                <Leaf className="w-3.5 h-3.5" />{" "}
                {currentLang === "FR"
                  ? "Produits frais & de qualité"
                  : "Fresh & quality products"}
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-900 leading-tight mb-4">
                {currentLang === "FR" ? "Votre épicerie" : "Your"}
                <span className="text-primary-600">
                  {" "}
                  {currentLang === "FR" ? "premium" : "premium grocery store"}{" "}
                </span>
                {currentLang === "FR"
                  ? "à Yaoundé et Douala"
                  : "in Yaounde and Douala"}
              </h1>
              <p className="text-lg text-neutral-600 mb-8 max-w-lg leading-relaxed">
                {currentLang === "FR"
                  ? "Découvrez une sélection soignée de produits frais et d'épicerie, livrés rapidement à Yaoundé et Douala."
                  : "Discover a curated selection of fresh products and groceries, delivered quickly to Yaounde and Douala."}
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#boutique-produits" className="btn-primary">
                  {currentLang === "FR"
                    ? "Voir tous les produits"
                    : "See all products"}{" "}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link to="/catalogue" className="btn-secondary">
                  {currentLang === "FR"
                    ? "Explorer le catalogue"
                    : "Browse catalog"}
                </Link>
              </div>
            </div>

            {/* Grille des 4 images fixes */}
            <div className="hidden md:block relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden shadow-lg mt-8">
                  <img
                    src="/images/pexels-photo-4198015.jpg"
                    alt="Poivre & Sélection"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/pexels-photo-4198928 (1).avif"
                    alt="Mbongo & Mélanges"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg mt-8">
                  <img
                    src="/images/pexels-photo-4198933.avif"
                    alt="Graines & Saveurs"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/pexels-photo-1340116.avif"
                    alt="Épices Verhojust"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features — Premium Banner */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            {
              icon: Truck,
              title: currentLang === "FR" ? "Livraison rapide" : "Fast delivery",
              desc:
                currentLang === "FR"
                  ? "Yaoundé et Douala"
                  : "Yaounde and Douala",
              gradient: "from-blue-500 to-cyan-400",
              bg: "bg-blue-50",
            },
            {
              icon: Leaf,
              title: currentLang === "FR" ? "Produits frais" : "Fresh products",
              desc:
                currentLang === "FR"
                  ? "Directement de nos fournisseurs"
                  : "Directly from suppliers",
              gradient: "from-emerald-500 to-green-400",
              bg: "bg-emerald-50",
            },
            {
              icon: ShieldCheck,
              title:
                currentLang === "FR" ? "Paiement sécurisé" : "Secure payment",
              desc:
                currentLang === "FR"
                  ? "Espèces, Mobile Money, carte"
                  : "Cash, Mobile Money, card",
              gradient: "from-amber-500 to-orange-400",
              bg: "bg-amber-50",
            },
            {
              icon: Clock,
              title: currentLang === "FR" ? "Service 7j/7" : "24/7 Service",
              desc:
                currentLang === "FR"
                  ? "Toujours à votre service"
                  : "Always at your service",
              gradient: "from-rose-500 to-pink-400",
              bg: "bg-rose-50",
            },
          ].map((f) => (
            <div
              key={f.title}
              className={`group relative ${f.bg} rounded-2xl p-5 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-white/60 overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                >
                  <f.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-sm text-neutral-900 mb-1">
                  {f.title}
                </h3>
                <p className="text-xs text-neutral-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Carousel */}
      <VideoCarousel />

      {/* Affiches promo dynamiques juste avant les produits */}
      <section className="max-w-7xl mx-auto px-4 pt-6 pb-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-gradient-to-r from-emerald-700 to-primary-600 text-white p-4 shadow-md flex items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full mb-1.5">
                <Flame className="w-3 h-3 text-amber-300" />
                {currentLang === "FR" ? "Offre du jour" : "Daily deal"}
              </span>
              <p className="font-display font-bold text-base leading-snug">
                {currentLang === "FR"
                  ? "Épices & saveurs prêtes à commander"
                  : "Spices & flavors ready to order"}
              </p>
              <p className="text-xs text-emerald-100 mt-0.5">
                {currentLang === "FR"
                  ? "Sélection directe en boutique"
                  : "Direct shop selection"}
              </p>
            </div>
            <a
              href="#boutique-produits"
              className="shrink-0 rounded-xl bg-amber-400 text-neutral-950 font-bold text-xs px-3.5 py-2 hover:bg-amber-300 transition-colors"
            >
              {currentLang === "FR" ? "Acheter" : "Shop"}
            </a>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-neutral-950 p-4 shadow-md flex items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider bg-white/35 px-2.5 py-0.5 rounded-full mb-1.5">
                <Tag className="w-3 h-3" />
                {currentLang === "FR" ? "Livraison avantage" : "Delivery perk"}
              </span>
              <p className="font-display font-bold text-base leading-snug">
                {currentLang === "FR"
                  ? `Gratuite dès ${new Intl.NumberFormat("fr-FR").format(BUSINESS.freeDeliveryThreshold)} ${BUSINESS.currency}`
                  : `Free from ${new Intl.NumberFormat("en-US").format(BUSINESS.freeDeliveryThreshold)} ${BUSINESS.currency}`}
              </p>
              <p className="text-xs text-neutral-900/80 mt-0.5">
                {currentLang === "FR"
                  ? "Yaoundé & Douala"
                  : "Yaounde & Douala"}
              </p>
            </div>
            <Link
              to="/catalogue"
              className="shrink-0 rounded-xl bg-neutral-950 text-white font-bold text-xs px-3.5 py-2 hover:bg-neutral-800 transition-colors"
            >
              {currentLang === "FR" ? "Voir" : "View"}
            </Link>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-primary-800 to-teal-700 text-white p-4 shadow-md flex items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full mb-1.5">
                <Sparkles className="w-3 h-3 text-amber-300" />
                {currentLang === "FR" ? "Accès direct" : "Direct access"}
              </span>
              <p className="font-display font-bold text-base leading-snug">
                {currentLang === "FR"
                  ? "Tous les produits affichés ci-dessous"
                  : "All products displayed below"}
              </p>
              <p className="text-xs text-primary-100 mt-0.5">
                {currentLang === "FR"
                  ? "Ajoutez au panier sans attendre"
                  : "Add to cart right away"}
              </p>
            </div>
            <Link
              to="/panier"
              className="shrink-0 rounded-xl bg-white text-primary-800 font-bold text-xs px-3.5 py-2 hover:bg-primary-50 transition-colors"
            >
              {currentLang === "FR" ? "Panier" : "Cart"}
            </Link>
          </div>
        </div>
      </section>

      {/* Petit jeu interactif : Surprise du jour VERHOJUST */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="rounded-2xl bg-gradient-to-r from-amber-50 via-emerald-50 to-amber-50 border-2 border-dashed border-amber-400 p-4 md:p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div
                className={`w-12 h-12 rounded-2xl bg-amber-400 text-neutral-950 flex items-center justify-center shrink-0 shadow transition-transform duration-300 ${
                  spinPulse ? "scale-125 rotate-12" : "animate-bounce"
                }`}
              >
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-primary-700">
                  {currentLang === "FR"
                    ? "🎯 Jeu surprise VERHOJUST"
                    : "🎯 VERHOJUST Surprise Game"}
                </p>
                <h3 className="font-display font-bold text-base md:text-lg text-neutral-900">
                  {prizeIndex === null
                    ? currentLang === "FR"
                      ? "Boum ! Cliquez sur le bouton pour découvrir la surprise promo du jour !"
                      : "Boom! Click the button to reveal today's promo surprise!"
                    : dailyPrizes[prizeIndex]}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleRevealPrize}
                className="rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-extrabold text-xs sm:text-sm px-4 py-3 shadow transition-all active:scale-95 cursor-pointer"
              >
                {currentLang === "FR"
                  ? "🎲 Tirer ma surprise"
                  : "🎲 Draw my surprise"}
              </button>
              <a
                href="#boutique-produits"
                className="rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs sm:text-sm px-4 py-3 shadow transition-all active:scale-95"
              >
                {currentLang === "FR"
                  ? "🛒 Voir les articles"
                  : "🛒 See items"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tous les produits directement après le carrousel, les promos et le mini-jeu */}
      <section id="boutique-produits" className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-neutral-900">
              {currentLang === "FR"
                ? "Tous nos produits"
                : "All our products"}
            </h2>
            <p className="text-neutral-500 mt-1">
              {currentLang === "FR"
                ? "Parcourez directement notre boutique et commandez en ligne"
                : "Browse our shop directly and order online"}
            </p>
          </div>
          <Link
            to="/catalogue"
            className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            {currentLang === "FR"
              ? "Filtres & catalogue complet"
              : "Filters & full catalog"}{" "}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card overflow-hidden animate-pulse">
                <div className="aspect-square bg-neutral-200" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-neutral-200 rounded w-3/4" />
                  <div className="h-3 bg-neutral-200 rounded w-full" />
                  <div className="h-6 bg-neutral-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((p) => (
              <ProductCard key={p.idProduit} produit={p} />
            ))}
          </div>
        )}
      </section>

      {/* Categories — Photo Cards (placées après les produits) */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-neutral-900">
              {currentLang === "FR" ? "Nos catégories" : "Our categories"}
            </h2>
            <p className="text-neutral-500 mt-1">
              {currentLang === "FR"
                ? "Parcourez par type de produit"
                : "Browse by product type"}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {types.map((t) => (
            <Link
              key={t.idTypeProduit}
              to={`/catalogue?type=${t.idTypeProduit}`}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={
                  categoryImages[t.idTypeProduit] ??
                  "/images/pexels-photo-678414.avif"
                }
                alt={t.nomTypeProduit}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-display font-bold text-sm md:text-base drop-shadow-lg leading-tight">
                  {t.nomTypeProduit}
                </p>
                <p className="text-white/70 text-xs mt-1 line-clamp-2 drop-shadow">
                  {t.descriptionTypeProduit}
                </p>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-primary-700 to-emerald-700 p-8 md:p-12 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="font-display text-2xl md:text-4xl font-bold mb-3">
              {currentLang === "FR"
                ? "Faites vos courses en ligne dès aujourd'hui"
                : "Shop your groceries online today"}
            </h2>
            <p className="text-primary-100 mb-6 max-w-xl mx-auto">
              {currentLang === "FR"
                ? `Inscrivez-vous gratuitement et profitez d'une livraison rapide à Yaoundé et Douala. Frais de livraison: ${BUSINESS.deliveryFee} ${BUSINESS.currency}. Livraison gratuite dès ${new Intl.NumberFormat("fr-FR").format(BUSINESS.freeDeliveryThreshold)} ${BUSINESS.currency}.`
                : `Sign up for free and enjoy fast delivery in Yaounde and Douala. Delivery fee: ${BUSINESS.deliveryFee} ${BUSINESS.currency}. Free delivery from ${new Intl.NumberFormat("en-US").format(BUSINESS.freeDeliveryThreshold)} ${BUSINESS.currency}.`}
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-primary-700 hover:bg-primary-50 transition-all hover:shadow-lg"
            >
              {currentLang === "FR"
                ? "Commencer maintenant"
                : "Get started now"}{" "}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}