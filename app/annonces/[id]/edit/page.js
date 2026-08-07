"use client";

import Link from "next/link";
import { useState } from "react";
import {
ArrowLeft,
Save,
Upload,
X,
} from "lucide-react";

export default function EditListingPage() {
const [type, setType] = useState("sale");
const [images, setImages] = useState([]);

function handleImages(event) {
const files = Array.from(event.target.files);

const newImages = files.map((file) => ({
file,
preview: URL.createObjectURL(file),
}));

setImages([
...images,
...newImages,
]);
}

function removeImage(index) {
setImages(
images.filter(
(image, imageIndex) => imageIndex !== index
)
);
}

function handleSubmit(event) {
event.preventDefault();

console.log("Annonce modifiée");
}

return (
<main className="min-h-screen bg-[#f7f7f4] px-5 py-10">

<section className="mx-auto max-w-5xl">

<Link
href="/mes-annonces"
className="mb-6 inline-flex items-center gap-2 font-semibold text-[#007782]"
>

<ArrowLeft size={19} />

Retour à mes annonces

</Link>

<div className="overflow-hidden rounded-xl border border-[#deded8] bg-white">

<div className="border-b border-[#deded8] px-7 py-7">

<p className="section-label">
Modification
</p>

<h1 className="mt-2 text-3xl font-black text-[#111111]">
Modifier l’annonce
</h1>

<p className="mt-2 text-gray-500">
Modifiez les informations de votre objet.
</p>

</div>

<form
onSubmit={handleSubmit}
className="space-y-7 p-7"
>

<div>

<label
htmlFor="title"
className="form-label"
>
Titre
</label>

<input
id="title"
type="text"
defaultValue="PlayStation 5 Slim"
required
className="form-field"
/>

</div>

<div>

<label
htmlFor="description"
className="form-label"
>
Description
</label>

<textarea
id="description"
rows="6"
defaultValue="Console en très bon état avec une manette et tous les câbles."
required
className="form-field resize-none"
></textarea>

</div>

<div className="grid gap-5 sm:grid-cols-2">

<div>

<label
htmlFor="type"
className="form-label"
>
Type d’annonce
</label>

<select
id="type"
value={type}
onChange={(event) => setType(event.target.value)}
className="form-field"
>

<option value="sale">
Vente
</option>

<option value="rental">
Location
</option>

<option value="auction">
Enchère
</option>

</select>

</div>

<div>

<label
htmlFor="category"
className="form-label"
>
Catégorie
</label>

<select
id="category"
defaultValue="games"
className="form-field"
>

<option value="electronics">
Électronique
</option>

<option value="games">
Jeux vidéo
</option>

<option value="home">
Maison
</option>

<option value="fashion">
Mode
</option>

<option value="vehicles">
Véhicules
</option>

<option value="tools">
Bricolage
</option>

</select>

</div>

</div>

<div className="grid gap-5 sm:grid-cols-2">

<div>

<label
htmlFor="condition"
className="form-label"
>
État
</label>

<select
id="condition"
defaultValue="very-good"
className="form-field"
>

<option value="new">
Neuf
</option>

<option value="very-good">
Très bon état
</option>

<option value="good">
Bon état
</option>

<option value="used">
État correct
</option>

</select>

</div>

<div>

<label
htmlFor="city"
className="form-label"
>
Ville
</label>

<input
id="city"
type="text"
defaultValue="Paris"
required
className="form-field"
/>

</div>

</div>

{type === "sale" && (

<div>

<label
htmlFor="price"
className="form-label"
>
Prix de vente
</label>

<input
id="price"
type="number"
defaultValue="420"
min="0"
required
className="form-field"
/>

</div>

)}

{type === "rental" && (

<div>

<label
htmlFor="rentalPrice"
className="form-label"
>
Prix par jour
</label>

<input
id="rentalPrice"
type="number"
defaultValue="25"
min="0"
required
className="form-field"
/>

</div>

)}

{type === "auction" && (

<div className="grid gap-5 sm:grid-cols-2">

<div>

<label
htmlFor="auctionPrice"
className="form-label"
>
Prix de départ
</label>

<input
id="auctionPrice"
type="number"
defaultValue="100"
min="0"
required
className="form-field"
/>

</div>

<div>

<label
htmlFor="auctionEnd"
className="form-label"
>
Fin de l’enchère
</label>

<input
id="auctionEnd"
type="datetime-local"
required
className="form-field"
/>

</div>

</div>

)}

<div>

<label className="form-label">
Ajouter des images
</label>

<label
htmlFor="images"
className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#deded8] bg-[#f7f7f4] px-6 py-10 text-center hover:border-[#007782]"
>

<Upload
size={28}
className="text-[#007782]"
/>

<p className="mt-3 font-bold text-[#111111]">
Sélectionner des images
</p>

<p className="mt-1 text-sm text-gray-500">
JPG, PNG ou WEBP
</p>

<input
id="images"
type="file"
accept="image/*"
multiple
onChange={handleImages}
className="hidden"
/>

</label>

{images.length > 0 && (

<div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">

{images.map((image, index) => (

<div
key={image.preview}
className="relative aspect-square overflow-hidden rounded-lg"
>

<img
src={image.preview}
alt={`Aperçu ${index + 1}`}
className="h-full w-full object-cover"
/>

<button
type="button"
onClick={() => removeImage(index)}
className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-red-600 shadow"
>

<X size={17} />

</button>

</div>

))}

</div>

)}

</div>

<div className="flex flex-col-reverse gap-3 border-t border-[#deded8] pt-7 sm:flex-row sm:justify-end">

<Link
href="/mes-annonces"
className="btn-secondary"
>
Annuler
</Link>

<button
type="submit"
className="btn-primary"
>

<Save size={19} />

Enregistrer

</button>

</div>

</form>

</div>

</section>

</main>
);
}