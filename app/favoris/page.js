import ListingCard from "@/components/ListingCard";

export default function FavoritesPage() {
return (
<main className="min-h-screen bg-[#f4f6f9]">

<section className="bg-[#071a3d] px-6 py-12 text-white">
<div className="container-market">
<p className="section-label text-orange-400">
Mon espace
</p>
<h1 className="mt-3 text-5xl font-black">
Mes favoris
</h1>

<p className="mt-4 max-w-xl text-blue-100">
Retrouvez rapidement toutes les annonces que vous avez enregistrées.
</p>

</div>

</section>

<section className="container-market py-10">

<div className="mb-8 flex items-center justify-between">

<div>
<h2 className="text-3xl font-black text-[#071a3d]">
Annonces sauvegardées
</h2>
<p className="mt-2 text-gray-500">
3 annonces enregistrées
</p>

</div>

</div>
<div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

<ListingCard
id={1}
title="PlayStation 5 Slim"
type="Vente"
price="420 €"
oldPrice="499 €"
discount="16"
description="Très bon état, boîte complète."
city="Paris"
image="/images/ps5.jpg"
seller="Denil"
rating="4,9"
/>

<ListingCard
id={2}
title="MacBook Pro M3"
type="Enchère"
price="600 €"
description="Prix de départ."
city="Marseille"
image="/images/macbook.jpg"
seller="Lucas"
rating="4,8"
/>

<ListingCard
id={3}
title="Vélo électrique"
type="Location"
price="25 €/jour"
description="Autonomie 70 km."
city="Lyon"
image="/images/velo.jpg"
seller="Emma"
rating="5"
/>

</div>

</section>

</main>
);
}