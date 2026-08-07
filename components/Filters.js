"use client";

import {
ChevronDown,
MapPin,
RotateCcw,
Search,
SlidersHorizontal,
} from "lucide-react";

export default function Filters({
filters,
setFilters,
}) {
function updateFilter(name, value) {
setFilters({
...filters,
[name]: value,
});
}

function resetFilters() {
setFilters({
search: "",
type: "",
category: "",
city: "",
condition: "",
minPrice: "",
maxPrice: "",
});
}

return (
<aside className="h-fit rounded-xl border border-[#deded8] bg-white p-5 lg:sticky lg:top-28">

<div className="flex items-center justify-between border-b border-[#deded8] pb-4">

<div className="flex items-center gap-3">

<SlidersHorizontal
size={21}
className="text-[#007782]"
/>

<div>

<h2 className="font-bold text-[#111111]">
Filtres
</h2>

<p className="text-sm text-gray-500">
Affinez les résultats
</p>

</div>

</div>

<button
type="button"
onClick={resetFilters}
aria-label="Réinitialiser les filtres"
className="rounded-lg p-2 text-gray-500 hover:bg-[#f1f1ec]"
>

<RotateCcw size={18} />

</button>

</div>

<div className="mt-5 space-y-6">

<div>

<label
htmlFor="filter-search"
className="form-label"
>
Recherche
</label>

<div className="relative">

<Search
size={18}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
id="filter-search"
type="search"
value={filters.search}
onChange={(event) =>
updateFilter("search", event.target.value)
}
placeholder="Objet ou marque"
className="form-field pl-11"
/>

</div>

</div>

<div>

<label
htmlFor="filter-type"
className="form-label"
>
Type d’annonce
</label>

<div className="relative">

<select
id="filter-type"
value={filters.type}
onChange={(event) =>
updateFilter("type", event.target.value)
}
className="form-field appearance-none pr-10"
>

<option value="">
Tous les types
</option>

<option value="Vente">
Vente
</option>

<option value="Location">
Location
</option>

<option value="Enchère">
Enchère
</option>

</select>

<ChevronDown
size={18}
className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

</div>

</div>

<div>

<label
htmlFor="filter-category"
className="form-label"
>
Catégorie
</label>

<div className="relative">

<select
id="filter-category"
value={filters.category}
onChange={(event) =>
updateFilter("category", event.target.value)
}
className="form-field appearance-none pr-10"
>

<option value="">
Toutes les catégories
</option>

<option value="Électronique">
Électronique
</option>

<option value="Jeux vidéo">
Jeux vidéo
</option>

<option value="Maison">
Maison
</option>

<option value="Mode">
Mode
</option>

<option value="Véhicules">
Véhicules
</option>

<option value="Bricolage">
Bricolage
</option>

</select>

<ChevronDown
size={18}
className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

</div>

</div>

<div>

<label
htmlFor="filter-city"
className="form-label"
>
Ville
</label>

<div className="relative">

<MapPin
size={18}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
id="filter-city"
type="text"
value={filters.city}
onChange={(event) =>
updateFilter("city", event.target.value)
}
placeholder="Paris, Lyon..."
className="form-field pl-11"
/>
</div>
</div>
<div>
<label className="form-label">
Prix
</label>
<div className="grid grid-cols-2 gap-3">
<input
type="number"
min="0"
value={filters.minPrice}
onChange={(event) =>
updateFilter("minPrice", event.target.value)
}
placeholder="Minimum"
className="form-field"
/>
<input
type="number"
min="0"
value={filters.maxPrice}
onChange={(event) =>
updateFilter("maxPrice", event.target.value)
}
placeholder="Maximum"
className="form-field"
/>
</div>
</div>
<div>
<label
htmlFor="filter-condition"
className="form-label"
>
État
</label>
<div className="relative">
<select
id="filter-condition"
value={filters.condition}
onChange={(event) =>
updateFilter("condition", event.target.value)
}
className="form-field appearance-none pr-10"
>
<option value="">
Tous les états
</option>
<option value="Neuf">
Neuf
</option>
<option value="Très bon état">
Très bon état
</option>
<option value="Bon état">
Bon état
</option>
<option value="État correct">
État correct
</option>
</select>
<ChevronDown
size={18}
className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
/>
</div>
</div>
<button
type="button"
onClick={resetFilters}
className="btn-secondary w-full"
>
<RotateCcw size={18} />
Réinitialiser
</button>
</div>
</aside>
);
}