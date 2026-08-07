import Link from "next/link";
import Hero from "@/components/Hero";
import Categories from "@/components/categories";
import ListingCard from "@/components/ListingCard";

const annonces = [
{
id: 1,
title: "PlayStation 5 Slim",
type: "Vente",
price: "420 €",
description: "Très bon état, boîte et câbles inclus.",
city: "Paris",
image: "/images/ps5.jpg",
},
{
id: 2,
title: "Vélo électrique",
type: "Location",
price: "25 €/jour",
description: "Batterie neuve et antivol fourni.",
city: "Lyon",
image: "/images/velo.jpg",
},
{
id: 3,
title: "MacBook Pro M3",
type: "Enchère",
price: "600 €",
description: "Prix de départ de l’enchère.",
city: "Marseille",
image: "/images/macbook.jpg",
},
];

export default function HomePage() {
return (
<main className="min-h-screen bg-[#f7f7f4]">

<Hero />

<Categories />

<section className="mx-auto max-w-7xl px-5 py-12">

<div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

<div>

<p className="section-label">
Nouveautés
</p>

<h2 className="section-title">
Les dernières annonces
</h2>

<p className="section-description">
Découvrez les nouvelles annonces publiées sur la marketplace.
</p>

</div>

<Link
href="/annonces"
className="font-bold text-[#111111] transition hover:text-[#007782]"
>
Voir toutes les annonces
</Link>

</div>

<div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

{annonces.map((annonce) => (

<ListingCard
key={annonce.id}
{...annonce}
/>

))}

</div>

</section>

<section className="border-y border-[#deded8] bg-white px-5 py-14">

<div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

<div>

<p className="section-label">
Vendre
</p>

<h3 className="mt-3 text-2xl font-black text-[#111111]">
Publiez votre annonce gratuitement.
</h3>

<p className="mt-3 leading-7 text-gray-500">
Ajoutez vos photos, votre prix et votre description en quelques minutes.
</p>

</div>

<div>

<p className="section-label">
Louer
</p>

<h3 className="mt-3 text-2xl font-black text-[#111111]">
Rentabilisez les objets que vous utilisez peu.
</h3>

<p className="mt-3 leading-7 text-gray-500">
Proposez vos équipements à la location pour une journée ou plusieurs semaines.
</p>

</div>

<div>

<p className="section-label">
Enchérir
</p>

<h3 className="mt-3 text-2xl font-black text-[#111111]">
Remportez des objets au meilleur prix.
</h3>

<p className="mt-3 leading-7 text-gray-500">
Participez aux enchères pendant une durée maximale de 30 jours.
</p>

</div>

</div>

</section>

</main>
);
}