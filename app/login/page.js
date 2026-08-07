import Link from "next/link";
import {
LockKeyhole,
Mail,
} from "lucide-react";

export default function LoginPage() {
return (
<main className="min-h-screen bg-[#f7f7f4] px-5 py-12">

<section className="mx-auto grid max-w-5xl overflow-hidden rounded-xl border border-[#deded8] bg-white lg:grid-cols-2">

<div className="hidden bg-[#007782] p-12 text-white lg:flex lg:flex-col lg:justify-between">

<div>

<p className="text-sm font-bold uppercase tracking-[0.14em] text-[#bfe7ea]">
MarketFlash
</p>

<h1 className="mt-5 text-4xl font-black leading-tight">
Connectez-vous à votre espace.
</h1>

<p className="mt-5 max-w-md leading-7 text-[#d7f0f2]">
Retrouvez vos annonces, vos messages, vos favoris et vos enchères.
</p>

</div>

<p className="text-sm text-[#bfe7ea]">
Vente, location et enchères entre particuliers.
</p>

</div>

<div className="p-7 sm:p-10 lg:p-12">

<p className="section-label">
Connexion
</p>

<h2 className="section-title">
Bienvenue
</h2>

<p className="section-description">
Saisissez vos identifiants pour accéder à votre compte.
</p>

<form className="mt-8 space-y-6">

<div>

<label
htmlFor="email"
className="form-label"
>
Adresse e-mail
</label>

<div className="flex overflow-hidden rounded-lg border border-[#deded8] bg-white focus-within:border-[#007782] focus-within:ring-4 focus-within:ring-[#007782]/10">

<div className="flex w-14 shrink-0 items-center justify-center border-r border-[#deded8] bg-[#f7f7f4] text-gray-500">

<Mail size={20} />

</div>

<input
id="email"
type="email"
placeholder="exemple@email.com"
required
className="min-w-0 flex-1 bg-white px-4 py-4 text-[#111111] outline-none placeholder:text-gray-400"
/>

</div>

</div>

<div>

<div className="mb-2 flex items-center justify-between gap-4">

<label
htmlFor="password"
className="text-sm font-bold text-[#202124]"
>
Mot de passe
</label>

<Link
href="/password-forgot"
className="text-sm font-semibold text-[#007782] hover:underline"
>
Mot de passe oublié ?
</Link>

</div>

<div className="flex overflow-hidden rounded-lg border border-[#deded8] bg-white focus-within:border-[#007782] focus-within:ring-4 focus-within:ring-[#007782]/10">

<div className="flex w-14 shrink-0 items-center justify-center border-r border-[#deded8] bg-[#f7f7f4] text-gray-500">

<LockKeyhole size={20} />

</div>

<input
id="password"
type="password"
placeholder="Votre mot de passe"
required
className="min-w-0 flex-1 bg-white px-4 py-4 text-[#111111] outline-none placeholder:text-gray-400"
/>

</div>

</div>

<label className="flex items-center gap-3 text-sm text-gray-600">

<input
type="checkbox"
className="h-4 w-4 accent-[#007782]"
/>

Se souvenir de moi

</label>

<button
type="submit"
className="btn-primary w-full"
>
Se connecter
</button>

</form>

<p className="mt-8 text-center text-gray-600">
Vous n’avez pas encore de compte ?{" "}

<Link
href="/register"
className="font-bold text-[#007782] hover:underline"
>
Créer un compte
</Link>

</p>

</div>

</section>

</main>
);
}