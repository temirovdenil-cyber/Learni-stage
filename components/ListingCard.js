"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { useState } from "react";

export default function ListingCard({
  id,
  title,
  type,
  price,
  description,
  city,
  image,
}) {
  const [favorite, setFavorite] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-lg bg-violet-700 px-3 py-1.5 text-xs font-black text-white shadow">
          {type}
        </span>

        <button
          type="button"
          onClick={() => setFavorite(!favorite)}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105"
        >
          <Heart
            size={20}
            className={
              favorite
                ? "fill-orange-500 text-orange-500"
                : "text-slate-700"
            }
          />
        </button>
      </div>

      <div className="p-5">
        <h2 className="text-lg font-black text-slate-950">
          {title}
        </h2>

        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
          {description}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} className="text-violet-600" />
          {city}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <p className="text-2xl font-black text-orange-500">
            {price}
          </p>

          <Link
            href={`/annonces/${id}`}
            className="rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-black text-white transition hover:bg-violet-800"
          >
            Voir l'annonce
          </Link>
        </div>
      </div>
    </article>
  );
}