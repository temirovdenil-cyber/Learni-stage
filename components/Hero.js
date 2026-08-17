import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="px-5 pt-8">
      <div className="market-container">
        <div className="relative overflow-hidden rounded-[30px] bg-[#24075c] shadow-2xl">
          <Image
            src="/images/hero-marketplace.jpg"
            alt="MarketFlash"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#24075c] via-[#24075c]/95 to-[#24075c]/55" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_90%,rgba(255,122,0,0.35),transparent_35%)]" />

          <div className="relative z-10 grid min-h-[470px] items-center gap-12 p-8 sm:p-12 lg:grid-cols-[1fr_430px]">
            <div className="max-w-2xl text-white">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.15em] text-orange-300 backdrop-blur-md">
                <ShieldCheck size={16} />
                Marketplace simple et sécurisée
              </div>

              <h1 className="mt-7 text-4xl font-black leading-[1.02] sm:text-5xl lg:text-6xl">
                Achetez, vendez
                <br />
                et louez{" "}
                <span className="text-orange-400">
                  simplement.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-violet-100">
                Découvrez des milliers d&apos;annonces et trouvez les meilleures
                offres près de chez vous.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/annonces"
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-4 font-black text-white transition hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  Explorer les annonces
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/annonces/create"
                  className="rounded-xl border border-white/30 bg-white/10 px-6 py-4 font-black text-white backdrop-blur-md transition hover:bg-white hover:text-violet-900"
                >
                  Vendre un article
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white/95 p-6 shadow-2xl backdrop-blur-md">
              <p className="text-sm font-bold text-violet-700">
                Recherche rapide
              </p>

              <h2 className="mt-1 text-2xl font-black text-slate-950">
                Que recherchez-vous ?
              </h2>

              <div className="mt-6 space-y-4">
                <div className="relative">
                  <Search
                    size={20}
                    className="pointer-events-none absolute left-5 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="search"
                    placeholder="Objet, marque ou catégorie"
                    className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-14 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>

                <div className="relative">
                  <MapPin
                    size={20}
                    className="pointer-events-none absolute left-5 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Ville ou code postal"
                    className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-14 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>

                <button
                  type="button"
                  className="w-full rounded-xl bg-violet-700 px-5 py-4 font-black text-white transition hover:bg-violet-800"
                >
                  Rechercher
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                  PS5
                </span>

                <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                  iPhone
                </span>

                <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                  Vélo
                </span>

                <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                  MacBook
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}