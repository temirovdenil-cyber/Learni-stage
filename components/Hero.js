import Image from "next/image";
import Link from "next/link";
import {
ArrowRight,
MapPin,
Search,
} from "lucide-react";

export default function Hero() {
return (
<section className="bg-[#f7f7f4] px-5 py-8">

<div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.35fr_0.65fr]">

<div className="relative min-h-[430px] overflow-hidden rounded-2xl">

<Image
src="/images/macbook.jpg"
alt="Objets disponibles sur la marketplace"
fill
priority
sizes="(max-width: 1024px) 100vw, 65vw"
className="object-cover"
/>

<div className="absolute inset-0 bg-black/55"></div>

<div className="relative z-10 flex min-h-[430px] max-w-2xl flex-col justify-center px-8 py-12 text-white sm:px-12">

<p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8dd4d9]">
Vente, location et enchères
</p>

<h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
Trouvez des objets près de chez vous.
</h1>

<p className="mt-5 max-w-xl text-lg leading-8 text-gray-200">
Achetez, louez ou proposez vos objets aux enchères simplement.
</p>

<div className="mt-8 flex flex-wrap gap-3">

<Link
href="/annonces"
className="flex items-center gap-2 rounded-lg bg-[#007782] px-6 py-4 font-bold text-white transition hover:bg-[#00636c]"
>
Voir les annonces

<ArrowRight size={19} />
</Link>

<Link
href="/annonces/create"
style={{
backgroundColor: "#ffffff",
color: "#007782",
border: "1px solid #ffffff",
}}
className="rounded-lg px-6 py-4 font-bold transition hover:bg-[#f1f1ec]"
>
Déposer une annonce
</Link>

</div>

</div>

</div>

<div className="grid gap-6">

<div className="rounded-2xl bg-white p-7 shadow-sm">

<p className="text-sm font-bold uppercase tracking-[0.16em] text-[#007782]">
Recherche
</p>

<h2 className="mt-3 text-3xl font-black text-[#111111]">
Que recherchez-vous ?
</h2>

<div className="mt-6 space-y-4">

<div className="relative">

<Search
size={19}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
type="search"
placeholder="Objet, marque ou catégorie"
className="w-full rounded-lg border border-[#deded8] bg-white py-4 pl-12 pr-4 text-gray-900 outline-none focus:border-[#007782]"
/>

</div>

<div className="relative">

<MapPin
size={19}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
type="text"
placeholder="Ville ou code postal"
className="w-full rounded-lg border border-[#deded8] bg-white py-4 pl-12 pr-4 text-gray-900 outline-none focus:border-[#007782]"
/>

</div>

<button
type="button"
className="w-full rounded-lg bg-[#007782] px-5 py-4 font-bold text-white transition hover:bg-[#00636c]"
>
Rechercher
</button>

</div>

</div>

<div className="rounded-2xl border border-[#deded8] bg-[#e5f3f4] p-7">

<p className="text-sm font-bold text-[#007782]">
Location
</p>

<h2 className="mt-2 text-2xl font-black text-[#111111]">
Louez seulement quand vous en avez besoin.
</h2>

<p className="mt-3 leading-7 text-gray-600">
Trouvez du matériel et des équipements disponibles pour quelques jours.
</p>

<Link
href="/annonces?type=rental"
className="mt-5 inline-flex items-center gap-2 font-bold text-[#007782] hover:text-[#00636c]"
>
Voir les locations

<ArrowRight size={18} />

</Link>

</div>

</div>

</div>

</section>
);
}