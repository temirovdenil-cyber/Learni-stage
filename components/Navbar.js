import Link from "next/link";
import {
Bell,
ChevronDown,
Heart,
Menu,
Search,
UserRound,
} from "lucide-react";

export default function Navbar() {
return (
<header className="sticky top-0 z-50 border-b border-[#deded8] bg-white">

<nav className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4">

<Link
href="/"
className="shrink-0 text-2xl font-black tracking-tight text-[#111111]"
>
Market<span className="text-[#007782]">Flash</span>
</Link>

<div className="hidden flex-1 overflow-hidden rounded-lg border border-[#deded8] bg-white md:flex">

<button
type="button"
className="flex items-center gap-2 border-r border-[#deded8] bg-[#f1f1ec] px-4 text-sm font-semibold text-gray-700 transition hover:bg-[#e8e8e2]"
>

Catégories

<ChevronDown size={16} />

</button>

<input
type="search"
placeholder="Rechercher une annonce"
className="min-w-0 flex-1 px-4 py-3 text-gray-900 outline-none"
/>

<button
type="button"
aria-label="Rechercher"
className="flex w-14 items-center justify-center bg-[#007782] text-white transition hover:bg-[#00636c]"
>

<Search size={20} />

</button>

</div>

<div className="ml-auto flex items-center gap-1">

<Link
href="/favoris"
aria-label="Mes favoris"
className="hidden rounded-lg p-3 text-gray-700 transition hover:bg-[#f1f1ec] sm:block"
>

<Heart size={21} />

</Link>

<Link
href="/notifications"
aria-label="Mes notifications"
className="relative hidden rounded-lg p-3 text-gray-700 transition hover:bg-[#f1f1ec] sm:block"
>

<Bell size={21} />

<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#007782]"></span>

</Link>

<Link
href="/login"
className="hidden items-center gap-2 rounded-lg px-3 py-2 font-semibold text-gray-700 transition hover:bg-[#f1f1ec] lg:flex"
>

<UserRound size={20} />

Connexion

</Link>

<Link
href="/annonces/create"
className="rounded-lg bg-[#007782] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#00636c]"
>
Déposer une annonce
</Link>

<button
type="button"
aria-label="Ouvrir le menu"
className="rounded-lg p-3 text-gray-700 transition hover:bg-[#f1f1ec] lg:hidden"
>

<Menu size={23} />

</button>

</div>

</nav>

<div className="border-t border-[#eeeeea] px-5 pb-4 md:hidden">

<div className="mx-auto flex max-w-7xl overflow-hidden rounded-lg border border-[#deded8]">

<input
type="search"
placeholder="Rechercher une annonce"
className="min-w-0 flex-1 px-4 py-3 text-gray-900 outline-none"
/>

<button
type="button"
aria-label="Rechercher"
className="flex w-14 items-center justify-center bg-[#007782] text-white"
>

<Search size={20} />

</button>

</div>

</div>

<div className="hidden border-t border-[#eeeeea] lg:block">

<div className="mx-auto flex max-w-7xl items-center gap-7 px-5 py-3 text-sm font-semibold text-gray-700">

<Link
href="/annonces"
className="transition hover:text-[#007782]"
>
Toutes les annonces
</Link>

<Link
href="/annonces?type=sale"
className="transition hover:text-[#007782]"
>
Ventes
</Link>

<Link
href="/annonces?type=rental"
className="transition hover:text-[#007782]"
>
Locations
</Link>

<Link
href="/annonces?type=auction"
className="transition hover:text-[#007782]"
>
Enchères
</Link>

<Link
href="/messages"
className="transition hover:text-[#007782]"
>
Messages
</Link>

<Link
href="/encheres"
className="transition hover:text-[#007782]"
>
Mes enchères
</Link>

</div>

</div>

</header>
);
}