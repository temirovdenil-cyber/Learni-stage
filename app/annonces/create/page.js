"use client";

import { useState } from "react";
import {
Gavel,
KeyRound,
Save,
ShoppingBag,
Upload,
X,
} from "lucide-react";

export default function CreateListingPage() {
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

console.log("Annonce prête à être envoyée");
}

return (
<main className="min-h-screen bg-[#f7f7f4] px-5 py-10">

<section className="mx-auto max-w-5xl">

<div className="mb-8">

<p className="section-label">
Publication
</p>

<h1 className="section-title">
Déposer une annonce
</h1>

<p className="section-description">
Ajoutez les informations de votre objet et choisissez
si vous souhaitez le vendre, le louer ou le proposer aux enchères.
</p>

</div>

<form
onSubmit={handleSubmit}
className="space-y-7 rounded-xl border border-[#deded8] bg-white p-7"
>

<div>

<p className="form-label">
Type d’annonce
</p>

<div className="grid gap-4 sm:grid-cols-3">

<button
type="button"
onClick={() => setType("sale")}
className={`rounded-xl border p-5 text-left transition ${
type === "sale"
? "border-[#007782] bg-[#e5f3f4]"
: "border-[#deded8] bg-white hover:border-[#007782]"
}`}
>

<ShoppingBag
size={25}
className="text-[#007782]"
/>

<p className="mt-4 font-bold text-[#111111]">
Vente
</p>

<p className="mt-1 text-sm text-gray-500">
Prix fixe
</p>

</button>

<button
type="button"
onClick={() => setType("rental")}
className={`rounded-xl border p-5 text-left transition ${
type === "rental"
? "border-[#007782] bg-[#e5f3f4]"
: "border-[#deded8] bg-white hover:border-[#007782]"
}`}
>

<KeyRound
size={25}
className="text-[#007782]"
/>

<p className="mt-4 font-bold text-[#111111]">
Location
</p>

<p className="mt-1 text-sm text-gray-500">
Prix par jour
</p>

</button>

<button
type="button"
onClick={() => setType("auction")}
className={`rounded-xl border p-5 text-left transition ${
type === "auction"
? "border-[#007782] bg-[#e5f3f4]"
: "border-[#deded8] bg-white hover:border-[#007782]"
}`}
>

<Gavel
size={25}
className="text-[#007782]"
/>

<p className="mt-4 font-bold text-[#111111]">
Enchère
</p>

<p className="mt-1 text-sm text-gray-500">
30 jours maximum
</p>

</button>

</div>

</div>

<input
type="hidden"
name="type"
value={type}
/>

<div>

<label
htmlFor="title"
className="form-label"
>
Titre
</label>

<input
id="title"
name="title"
type="text"
placeholder="Exemple : PlayStation 5 Slim"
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
name="description"
rows="6"
placeholder="Décrivez l’état et les caractéristiques de votre objet."
required
className="form-field resize-none"
></textarea>

</div>

<div className="grid gap-5 sm:grid-cols-2">

<div>

<label
htmlFor="category"
className="form-label"
>
Catégorie
</label>

<select
id="category"
name="category"
required
className="form-field"
>

<option value="">
Choisir une catégorie
</option>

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

<div>

<label
htmlFor="condition"
className="form-label"
>
État
</label>

<select
id="condition"
name="condition"
required
className="form-field"
>

<option value="">
Choisir un état
</option>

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
name="city"
type="text"
placeholder="Exemple : Paris"
required
className="form-field"
/>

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
name="price"
type="number"
min="0"
step="0.01"
placeholder="420"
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
name="rentalPrice"
type="number"
min="0"
step="0.01"
placeholder="25"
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
name="auctionPrice"
type="number"
min="0"
step="0.01"
placeholder="100"
required
className="form-field"
/>

</div>

<div>

<label
htmlFor="auctionEnd"
className="form-label"
>
Date de fin
</label>

<input
id="auctionEnd"
name="auctionEnd"
type="datetime-local"
required
className="form-field"
/>

<p className="mt-2 text-sm text-gray-500">
Durée maximale : 30 jours.
</p>

</div>

</div>

)}

<div>

<label className="form-label">
Photos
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
name="images"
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

<div className="flex justify-end border-t border-[#deded8] pt-7">

<button
type="submit"
className="btn-primary"
>

<Save size={19} />

Publier l’annonce

</button>

</div>

</form>

</section>

</main>
);
}