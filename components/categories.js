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
<section className="mx-auto max-w-7xl px-5 py-12">

<div className="mb-7 flex items-end justify-between">

<div>

<p className="text-sm font-bold uppercase tracking-[0.18em] text-[#007782]">
Catégories
</p>

<h2 className="mt-2 text-3xl font-black text-[#111111]">
Explorez les annonces
</h2>

<p className="mt-2 text-gray-500">
Trouvez rapidement les objets qui vous intéressent.
</p>

</div>

<Link
href="/annonces"
className="hidden font-bold text-[#111111] hover:text-[#007782] sm:block"
>
Voir tout
</Link>

</div>

<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

{categories.map((category) => {

const Icon = category.icon;

return (
<Link
key={category.slug}
href={`/annonces?category=${category.slug}`}
className="group rounded-xl border border-[#deded8] bg-white p-5 transition hover:border-[#007782] hover:shadow-md"
>

<div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f1f1ec] text-[#111111] transition group-hover:bg-[#e5f3f4] group-hover:text-[#007782]">

<Icon size={24} />

</div>

<h3 className="mt-4 font-bold text-gray-900">
{category.name}
</h3>

<p className="mt-1 text-sm text-gray-500">
Voir les annonces
</p>

</Link>
);
})}

</div>

</section>
);
}