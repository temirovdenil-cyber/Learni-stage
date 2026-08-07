import Link from "next/link";
import {
CalendarDays,
Edit3,
MapPin,
Package,
Star,
UserRound,
} from "lucide-react";
import ListingCard from "@/components/ListingCard";

export default function ProfilePage() {
return (
<main className="min-h-screen bg-[#f7f7f4] px-5 py-10">

<section className="mx-auto max-w-7xl">

<div className="overflow-hidden rounded-xl border border-[#deded8] bg-white">

<div className="h-36 bg-[#007782]"></div>

<div className="px-6 pb-8 sm:px-10">

<div className="-mt-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

<div className="flex flex-col gap-4 sm:flex-row sm:items-end">

<div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-[#e5f3f4] text-[#007782]">

<UserRound size={48} />

</div>

<div className="pb-1">

<h1 className="text-3xl font-black text-[#111111]">
Denil Kobzev
</h1>

<p className="mt-2 flex items-center gap-2 text-gray-500">

<MapPin size={18} />

Paris, France

</p>

</div>

</div>

<Link
href="/profil/edit"
className="btn-primary"
>

<Edit3 size={18} />

Modifier le profil

</Link>

</div>

<div className="mt-8 grid gap-4 md:grid-cols-3">

<div className="surface-card p-5">

<div className="flex items-center gap-3">

<Package
size={21}
className="text-[#007782]"
/>

<p className="font-bold text-[#111111]">
Annonces publiées
</p>

</div>

<p className="mt-3 text-3xl font-black text-[#111111]">
8
</p>

</div>

<div className="surface-card p-5">

<div className="flex items-center gap-3">

<Star
size={21}
className="text-[#007782]"
/>

<p className="font-bold text-[#111111]">
Note moyenne
</p>

</div>

<p className="mt-3 text-3xl font-black text-[#111111]">
4,9 / 5
</p>

</div>

<div className="surface-card p-5">

<div className="flex items-center gap-3">

<CalendarDays
size={21}
className="text-[#007782]"
/>

<p className="font-bold text-[#111111]">
Membre depuis
</p>

</div>

<p className="mt-3 text-3xl font-black text-[#111111]">
2026
</p>

</div>

</div>

<div className="mt-8 rounded-xl bg-[#f1f1ec] p-6">

<h2 className="text-xl font-black text-[#111111]">
À propos
</h2>

<p className="mt-3 max-w-3xl leading-7 text-gray-600">
Je propose principalement des produits électroniques et des objets en très bon état.
</p>

</div>

</div>

</div>

<div className="mt-12">

<div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

<div>

<p className="section-label">
Annonces récentes
</p>

<h2 className="section-title">
Les annonces de Denil
</h2>

</div>

<Link
href="/mes-annonces"
className="font-bold text-[#111111] hover:text-[#007782]"
>
Voir toutes les annonces
</Link>

</div>

<div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

<ListingCard
id={1}
title="PlayStation 5 Slim"
type="Vente"
price="420 €"
description="Très bon état, boîte incluse."
city="Paris"
image="/images/ps5.jpg"
/>

<ListingCard
id={2}
title="Vélo électrique"
type="Location"
price="25 €/jour"
description="Batterie neuve et antivol fourni."
city="Paris"
image="/images/velo.jpg"
/>

<ListingCard
id={3}
title="MacBook Pro M3"
type="Enchère"
price="600 €"
description="Prix de départ de l’enchère."
city="Paris"
image="/images/macbook.jpg"
/>

</div>

</div>

</section>

</main>
);
}