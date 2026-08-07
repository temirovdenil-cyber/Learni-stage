"use client";

import Image from "next/image";
import Link from "next/link";
import {
Heart,
MapPin,
} from "lucide-react";
import { useState } from "react";

export default function ListingCard({
id = 1,
title,
type,
price,
description,
city,
image,
}) {
const [favorite, setFavorite] = useState(false);

return (
<article className="group overflow-hidden rounded-xl border border-[#deded8] bg-white transition hover:-translate-y-1 hover:shadow-lg">

<div className="relative aspect-[4/3] overflow-hidden bg-[#f1f1ec]">

<Image
src={image}
alt={title}
fill
sizes="(max-width: 640px) 100vw, 33vw"
className="object-cover transition duration-300 group-hover:scale-105"
/>

<button
type="button"
onClick={() => setFavorite(!favorite)}
aria-label="Ajouter aux favoris"
className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow"
>

<Heart
size={20}
className={
favorite
? "fill-[#007782] text-[#007782]"
: "text-[#111111]"
}
/>

</button>

</div>

<div className="p-4">

<p className="text-xs font-bold uppercase tracking-[0.12em] text-[#007782]">
{type}
</p>

<h2 className="mt-2 line-clamp-2 text-lg font-black text-[#111111]">
{title}
</h2>

<p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
{description}
</p>

<div className="mt-4 flex items-center gap-2 text-sm text-gray-500">

<MapPin size={16} />

{city}

</div>

<div className="mt-5 flex items-center justify-between gap-4">

<p className="text-2xl font-black text-[#111111]">
{price}
</p>

<Link
href={`/annonces/${id}`}
className="rounded-lg bg-[#007782] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#00636c]"
>
Voir
</Link>

</div>

</div>

</article>
);
}