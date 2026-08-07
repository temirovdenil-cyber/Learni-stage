import Link from "next/link";
import {
LockKeyhole,
Mail,
MapPin,
UserRound,
} from "lucide-react";

export default function RegisterPage() {
return (
<main className="min-h-screen bg-[#f7f7f4] px-5 py-12">

<section className="mx-auto max-w-3xl rounded-xl border border-[#deded8] bg-white p-7 sm:p-10">

<div className="text-center">

<p className="section-label">
Inscription
</p>

<h1 className="section-title">
Créer un compte
</h1>

<p className="section-description mx-auto">
Inscrivez-vous pour publier des annonces et contacter les autres utilisateurs.
</p>

</div>

<form className="mt-9 space-y-6">

<div className="grid gap-5 sm:grid-cols-2">

<div>

<label
htmlFor="firstName"
className="form-label"
>
Prénom
</label>

<div className="relative">

<UserRound
size={19}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
id="firstName"
type="text"
placeholder="Votre prénom"
required
className="form-field pl-11"
/>

</div>

</div>

<div>

<label
htmlFor="lastName"
className="form-label"
>
Nom
</label>

<div className="relative">

<UserRound
size={19}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
id="lastName"
type="text"
placeholder="Votre nom"
required
className="form-field pl-11"
/>

</div>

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
placeholder="exemple@email.com"
required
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
placeholder="Votre ville"
required
className="form-field pl-11"
/>

</div>

</div>

<div className="grid gap-5 sm:grid-cols-2">

<div>

<label
htmlFor="password"
className="form-label"
>
Mot de passe
</label>

<div className="relative">

<LockKeyhole
size={19}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
id="password"
type="password"
placeholder="Votre mot de passe"
required
className="form-field pl-11"
/>

</div>

</div>

<div>

<label
htmlFor="confirmPassword"
className="form-label"
>
Confirmation
</label>

<div className="relative">

<LockKeyhole
size={19}
className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
/>

<input
id="confirmPassword"
type="password"
placeholder="Confirmez le mot de passe"
required
className="form-field pl-11"
/>

</div>

</div>

</div>

<label className="flex items-start gap-3 text-sm leading-6 text-gray-600">

<input
type="checkbox"
required
className="mt-1 h-4 w-4 accent-[#007782]"
/>

<span>
J’accepte les conditions générales d’utilisation et la politique de confidentialité.
</span>

</label>

<button
type="submit"
className="btn-primary w-full"
>
Créer mon compte
</button>

</form>

<p className="mt-8 text-center text-gray-600">
Vous avez déjà un compte ?{" "}

<Link
href="/login"
className="font-bold text-[#007782] hover:underline"
>
Se connecter
</Link>

</p>

</section>

</main>
);
}