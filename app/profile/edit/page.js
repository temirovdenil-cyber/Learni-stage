"use client";

import { useState } from "react";
import Link from "next/link";
import {
ArrowLeft,
Camera,
Mail,
MapPin,
Save,
UserRound,
} from "lucide-react";

export default function EditProfilePage() {
const [firstName, setFirstName] = useState("Denil");
const [lastName, setLastName] = useState("Kobzev");
const [email, setEmail] = useState("denil@email.com");
const [city, setCity] = useState("Paris");
const [description, setDescription] = useState(
"Je propose principalement des produits électroniques et des objets en très bon état."
);

function handleSubmit(event) {
event.preventDefault();

console.log({
firstName,
lastName,
email,
city,
description,
});
}

return (
<main className="min-h-screen bg-[#f7f7f4] px-5 py-10">

<section className="mx-auto max-w-4xl">

<Link
href="/profil"
className="mb-6 inline-flex items-center gap-2 font-semibold text-[#007782]"
>

<ArrowLeft size={19} />

Retour au profil

</Link>

<div className="rounded-xl border border-[#deded8] bg-white p-7 sm:p-10">

<p className="section-label">
Mon compte
</p>

<h1 className="section-title">
Modifier mon profil
</h1>

<p className="section-description">
Mettez à jour vos informations personnelles.
</p>

<form
onSubmit={handleSubmit}
className="mt-9 space-y-7"
>

<div className="flex flex-col gap-5 border-b border-[#deded8] pb-7 sm:flex-row sm:items-center">

<div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#e5f3f4] text-[#007782]">

<UserRound size={42} />

</div>

<div>

<h2 className="text-lg font-black text-[#111111]">
Photo de profil
</h2>

<p className="mt-1 text-sm text-gray-500">
Formats acceptés : JPG, PNG et WEBP.
</p>

<label
htmlFor="avatar"
className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#deded8] px-4 py-3 font-bold text-[#111111] hover:bg-[#f1f1ec]"
>

<Camera size={18} />

Choisir une photo

<input
id="avatar"
type="file"
accept="image/*"
className="hidden"
/>

</label>

</div>

</div>

<div className="grid gap-5 sm:grid-cols-2">

<div>

<label
htmlFor="firstName"
className="form-label"
>
Prénom
</label>

<input
id="firstName"
type="text"
value={firstName}
onChange={(event) => setFirstName(event.target.value)}
className="form-field"
/>

</div>

<div>

<label
htmlFor="lastName"
className="form-label"
>
Nom
</label>

<input
id="lastName"
type="text"
value={lastName}
onChange={(event) => setLastName(event.target.value)}
className="form-field"
/>

</div>

</div>

<div>

<label
htmlFor="email"
className="form-label"
>
Adresse e-mail
</label>

<div className="relative">

<Mail
size={19}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
id="email"
type="email"
value={email}
onChange={(event) => setEmail(event.target.value)}
className="form-field pl-11"
/>

</div>

</div>

<div>

<label
htmlFor="city"
className="form-label"
>
Ville
</label>

<div className="relative">

<MapPin
size={19}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
id="city"
type="text"
value={city}
onChange={(event) => setCity(event.target.value)}
className="form-field pl-11"
/>

</div>

</div>

<div>

<label
htmlFor="description"
className="form-label"
>
Présentation
</label>

<textarea
id="description"
rows="6"
value={description}
onChange={(event) => setDescription(event.target.value)}
className="form-field resize-none"
></textarea>

</div>

<div className="flex flex-col-reverse gap-3 border-t border-[#deded8] pt-7 sm:flex-row sm:justify-end">

<Link
href="/profil"
className="btn-secondary"
>
Annuler
</Link>

<button
type="submit"
className="btn-primary"
>

<Save size={18} />

Enregistrer

</button>

</div>

</form>

</div>

</section>

</main>
);
}