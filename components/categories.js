import Link from "next/link";
import {
  CarFront,
  Gamepad2,
  House,
  Shirt,
  Smartphone,
  Wrench,
} from "lucide-react";

const categories = [
  {
    name: "Électronique",
    slug: "electronics",
    icon: Smartphone,
  },
  {
    name: "Jeux vidéo",
    slug: "games",
    icon: Gamepad2,
  },
  {
    name: "Maison",
    slug: "home",
    icon: House,
  },
  {
    name: "Mode",
    slug: "fashion",
    icon: Shirt,
  },
  {
    name: "Véhicules",
    slug: "vehicles",
    icon: CarFront,
  },
  {
    name: "Bricolage",
    slug: "tools",
    icon: Wrench,
  },
];

export default function Categories() {
  return (
    <section className="py-7">
      <div className="market-container">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.slug}
                  href={`/annonces?category=${category.slug}`}
                  className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-violet-50"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 transition group-hover:bg-violet-700 group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <div>
                    <p className="font-black text-slate-900">
                      {category.name}
                    </p>

                    <p className="mt-0.5 text-xs text-slate-400">
                      Explorer
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}