"use client";

import { useMemo, useState } from "react";
import Filters from "@/components/Filters";
import ListingCard from "@/components/ListingCard";

const annonces = [
{
id: 1,
title: "PlayStation 5 Slim",
type: "Vente",
category: "Jeux vidéo",
condition: "Très bon état",
price: 420,
priceLabel: "420 €",
description: "Boîte et câbles inclus.",
city: "Paris",
image: "/images/ps5.jpg",
},
{
id: 2,
title: "Vélo électrique",
type: "Location",
category: "Véhicules",
condition: "Bon état",
price: 25,
priceLabel: "25 €/jour",
description: "Batterie neuve et antivol fourni.",
city: "Lyon",
image: "/images/velo.jpg",
},
{
id: 3,
title: "MacBook Pro M3",
type: "Enchère",
category: "Électronique",
condition: "Très bon état",
price: 600,
priceLabel: "600 €",
description: "Prix de départ de l’enchère.",
city: "Marseille",
image: "/images/macbook.jpg",
},
];

const initialFilters = {
search: "",
type: "",
category: "",
city: "",
condition: "",
minPrice: "",
maxPrice: "",
};

export default function ListingsPage() {
const [filters, setFilters] = useState(initialFilters);
const [sort, setSort] = useState("recent");

const filteredListings = useMemo(() => {
const results = annonces.filter((annonce) => {
const searchText = filters.search.toLowerCase();
const cityText = filters.city.toLowerCase();

const matchesSearch =
!searchText ||
annonce.title.toLowerCase().includes(searchText) ||
annonce.description.toLowerCase().includes(searchText);

const matchesType =
!filters.type ||
annonce.type === filters.type;

const matchesCategory =
!filters.category ||
annonce.category === filters.category;

const matchesCity =
!cityText ||
annonce.city.toLowerCase().includes(cityText);

const matchesCondition =
!filters.condition ||
annonce.condition === filters.condition;

const matchesMinPrice =
!filters.minPrice ||
annonce.price >= Number(filters.minPrice);

const matchesMaxPrice =
!filters.maxPrice ||
annonce.price <= Number(filters.maxPrice);

return (
matchesSearch &&
matchesType &&
matchesCategory &&
matchesCity &&
matchesCondition &&
matchesMinPrice &&
matchesMaxPrice
);
});

if (sort === "price-low") {
return [...results].sort(
(first, second) => first.price - second.price
);
}

if (sort === "price-high") {
return [...results].sort(
(first, second) => second.price - first.price
);
}

return results;
}, [filters, sort]);

return (
<main className="min-h-screen bg-[#f7f7f4]">

<section className="border-b border-[#deded8] bg-white px-5 py-10">

<div className="mx-auto max-w-7xl">

<p className="section-label">
Marketplace
</p>

<h1 className="section-title">
Toutes les annonces
</h1>

<p className="section-description">
Recherchez et filtrez les objets disponibles à la vente, à la location ou aux enchères.
</p>

</div>

</section>

<section className="mx-auto max-w-7xl px-5 py-10">

<div className="grid gap-8 lg:grid-cols-[280px_1fr]">

<Filters
filters={filters}
setFilters={setFilters}
/>

<div>

<div className="mb-7 flex flex-col gap-4 rounded-xl border border-[#deded8] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">

<div>

<h2 className="text-2xl font-black text-[#111111]">
Résultats
</h2>

<p className="mt-1 text-sm text-gray-500">
{filteredListings.length} annonce(s)
</p>

</div>

<select
value={sort}
onChange={(event) => setSort(event.target.value)}
className="rounded-lg border border-[#deded8] bg-white px-4 py-3 text-gray-700 outline-none focus:border-[#007782]"
>

<option value="recent">
Plus récentes
</option>

<option value="price-low">
Prix croissant
</option>

<option value="price-high">
Prix décroissant
</option>

</select>

</div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-[#667085]">
            <span className="font-bold text-[#17212B]">
              {filteredProducts.length}
            </span>{" "}
            produit
            {filteredProducts.length !== 1 ? "s" : ""}
          </p>

          {(search || category || condition) && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("");
                setCondition("");
                setSort("recent");
              }}
              className="text-sm font-bold text-[#0B6E99] transition hover:text-[#0F2A43]"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>  

) : (

<div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">

{filteredListings.map((annonce) => (

<ListingCard
key={annonce.id}
id={annonce.id}
title={annonce.title}
type={annonce.type}
price={annonce.priceLabel}
description={annonce.description}
city={annonce.city}
image={annonce.image}
/>

))}

</div>

)}

</div>

</div>

</section>

</main>
);
}