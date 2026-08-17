import Link from "next/link";
import {
  CreditCard,
  Headphones,
  MapPin,
  MessageSquare,
} from "lucide-react";
import Hero from "@/components/Hero";
import Categories from "@/components/categories";
import ListingCard from "@/components/ListingCard";

const annonces = [
  {
    id: 1,
    title: "PlayStation 5 Slim",
    type: "Vente",
    price: "420 €",
    description: "Très bon état, boîte d'origine et câbles inclus.",
    city: "Paris",
    image: "/images/ps5.jpg",
  },
  {
    id: 2,
    title: "Vélo électrique",
    type: "Location",
    price: "25 €/jour",
    description: "Batterie neuve, grande autonomie et antivol fourni.",
    city: "Lyon",
    image: "/images/velo.jpg",
  },
  {
    id: 3,
    title: "MacBook Pro M3",
    type: "Vente",
    price: "1 250 €",
    description: "MacBook récent en excellent état avec chargeur.",
    city: "Marseille",
    image: "/images/macbook.jpg",
  },
];

const services = [
  {
    icon: CreditCard,
    title: "Paiement sécurisé",
    description: "Des transactions protégées",
  },
  {
    icon: MessageSquare,
    title: "Messagerie",
    description: "Discutez directement",
  },
  {
    icon: MapPin,
    title: "Près de chez vous",
    description: "Découvrez les offres locales",
  },
  {
    icon: Headphones,
    title: "Support",
    description: "Une équipe à votre écoute",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f7f7fb]">
      <Hero />

      <Categories />

      <section className="market-container py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.15em] text-violet-700">
              Nouveautés
            </p>

            <h2 className="mt-2 text-3xl font-black text-slate-950 sm:text-4xl">
              Dernières annonces
            </h2>

            <p className="mt-2 text-slate-500">
              Les nouvelles offres publiées sur MarketFlash.
            </p>
          </div>

          <Link
            href="/annonces"
            className="font-black text-violet-700 transition hover:text-orange-500"
          >
            Voir toutes les annonces →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {annonces.map((annonce) => (
            <ListingCard
              key={annonce.id}
              {...annonce}
            />
          ))}
        </div>
      </section>

      <section className="market-container py-10">
        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="flex items-center gap-4 rounded-xl p-3"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-black text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="market-container pb-16 pt-6">
        <div className="relative overflow-hidden rounded-[28px] bg-[#24075c] px-8 py-12 text-white sm:px-12">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/30 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.15em] text-orange-300">
                Commencez maintenant
              </p>

              <h2 className="mt-3 max-w-2xl text-3xl font-black sm:text-4xl">
                Vous avez quelque chose à vendre ou à louer ?
              </h2>

              <p className="mt-3 text-violet-100">
                Publiez votre annonce gratuitement en quelques minutes.
              </p>
            </div>

            <Link
              href="/annonces/create"
              className="shrink-0 rounded-xl bg-orange-500 px-7 py-4 text-center font-black transition hover:bg-orange-600"
            >
              Déposer une annonce
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}