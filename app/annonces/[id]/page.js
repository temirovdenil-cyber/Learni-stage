import Link from "next/link";
import {
ArrowLeft,
Heart,
MapPin,
MessageCircle,
Share2,
} from "lucide-react";
import ListingGallery from "@/components/ListingGallery";

const images = [
"/images/ps5.jpg",
"/images/velo.jpg",
"/images/macbook.jpg",
];

export default async function ListingDetailsPage({
params,
}) {
const { id } = await params;

return (
<main className="min-h-screen bg-[#f7f7f4] px-5 py-10">

<section className="mx-auto max-w-7xl">

<Link
href="/annonces"
className="mb-6 inline-flex items-center gap-2 font-semibold text-[#007782]"
>

<ArrowLeft size={19} />

Retour aux annonces

</Link>

<div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">

<div>

<ListingGallery
images={images}
title="PlayStation 5 Slim"
/>

<div className="mt-6 rounded-xl border border-[#deded8] bg-white p-6">

<h2 className="text-2xl font-bold text-[#111111]">
Description
</h2>

<p className="mt-4 leading-7 text-gray-600">
Console en très bon état, vendue avec une manette officielle,
son câble HDMI, son câble d’alimentation et sa boîte d’origine.
Elle fonctionne parfaitement et ne présente aucun défaut important.
</p>

<div className="mt-7 grid gap-5 border-t border-[#deded8] pt-6 sm:grid-cols-2">

<div>

<p className="text-sm text-gray-500">
Catégorie
</p>

<p className="mt-1 font-semibold text-[#111111]">
Jeux vidéo
</p>

</div>

<div>

<p className="text-sm text-gray-500">
État
</p>

<p className="mt-1 font-semibold text-[#111111]">
Très bon état
</p>

</div>

<div>

<p className="text-sm text-gray-500">
Type
</p>

<p className="mt-1 font-semibold text-[#111111]">
Vente
</p>

</div>

<div>

<p className="text-sm text-gray-500">
Numéro de l’annonce
</p>

<p className="mt-1 font-semibold text-[#111111]">
{id}
</p>

</div>

</div>

</div>

</div>

<aside className="h-fit rounded-xl border border-[#deded8] bg-white p-6 lg:sticky lg:top-28">

<div className="flex items-start justify-between gap-4">

<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#007782]">
Vente
</p>

<div className="flex gap-2">

<button
type="button"
aria-label="Ajouter aux favoris"
className="rounded-full border border-[#deded8] p-2 text-gray-700 hover:bg-[#f1f1ec]"
>

<Heart size={20} />

</button>

<button
type="button"
aria-label="Partager l’annonce"
className="rounded-full border border-[#deded8] p-2 text-gray-700 hover:bg-[#f1f1ec]"
>

<Share2 size={20} />

</button>

</div>

</div>

<h1 className="mt-3 text-3xl font-black text-[#111111]">
PlayStation 5 Slim
</h1>

<div className="mt-4 flex items-center gap-2 text-gray-500">

<MapPin size={18} />

Paris

</div>

<p className="mt-7 text-4xl font-black text-[#111111]">
420 €
</p>

<button
type="button"
className="mt-7 w-full rounded-lg bg-[#007782] px-5 py-4 font-bold text-white hover:bg-[#00636c]"
>
Acheter
</button>

<Link
href="/messages"
className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#007782] px-5 py-4 font-bold text-[#007782] hover:bg-[#e5f3f4]"
>

<MessageCircle size={19} />

Contacter le vendeur

</Link>

<div className="mt-7 border-t border-[#deded8] pt-6">

<p className="text-sm text-gray-500">
Vendeur
</p>

<p className="mt-3 font-bold text-[#111111]">
Denil
</p>

<p className="mt-1 text-sm text-gray-500">
Membre depuis 2026
</p>

<Link
href="/profil"
className="mt-4 inline-block font-semibold text-[#007782] hover:underline"
>
Voir le profil
</Link>

</div>

</aside>

</div>

</section>

</main>
);
}