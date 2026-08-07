import Link from "next/link";
import {
Mail,
MapPin,
Phone,
} from "lucide-react";

export default function Footer() {
return (
<footer className="border-t border-[#deded8] bg-white">

<div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-2 lg:grid-cols-4">

<div>

<Link
href="/"
className="text-2xl font-black text-[#111111]"
>
Market<span className="text-[#007782]">Flash</span>
</Link>

<p className="mt-4 max-w-sm leading-7 text-gray-500">
Achetez, vendez, louez ou proposez vos objets aux enchères simplement.
</p>

</div>

<div>

<h2 className="font-black text-[#111111]">
Explorer
</h2>

<div className="mt-4 flex flex-col gap-3 text-sm text-gray-500">

<Link
href="/annonces"
className="hover:text-[#007782]"
>
Toutes les annonces
</Link>

<Link
href="/annonces?type=sale"
className="hover:text-[#007782]"
>
Ventes
</Link>

<Link
href="/annonces?type=rental"
className="hover:text-[#007782]"
>
Locations
</Link>

<Link
href="/annonces?type=auction"
className="hover:text-[#007782]"
>
Enchères
</Link>

</div>

</div>

<div>

<h2 className="font-black text-[#111111]">
Mon compte
</h2>

<div className="mt-4 flex flex-col gap-3 text-sm text-gray-500">

<Link
href="/profil"
className="hover:text-[#007782]"
>
Mon profil
</Link>

<Link
href="/mes-annonces"
className="hover:text-[#007782]"
>
Mes annonces
</Link>

<Link
href="/favoris"
className="hover:text-[#007782]"
>
Mes favoris
</Link>

<Link
href="/messages"
className="hover:text-[#007782]"
>
Messages
</Link>

</div>

</div>

<div>

<h2 className="font-black text-[#111111]">
Contact
</h2>

<div className="mt-4 space-y-4 text-sm text-gray-500">

<p className="flex items-center gap-3">

<Mail
size={18}
className="text-[#007782]"
/>

contact@marketflash.fr

</p>

<p className="flex items-center gap-3">

<Phone
size={18}
className="text-[#007782]"
/>

06 60 23 01 62
</p>
<p className="flex items-center gap-3">

<MapPin
size={18}
className="text-[#007782]"
/>
Paris 11, France

</p>

</div>
</div>

</div>

<div className="border-t border-[#deded8]">

<div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">

<p>
© 2026 MarketFlash
</p>

<div className="flex flex-wrap gap-5">

<Link
href="/"
className="hover:text-[#007782]"
>
Conditions générales
</Link>

<Link
href="/"
className="hover:text-[#007782]"
>
Confidentialité
</Link>

<Link
href="/"
className="hover:text-[#007782]"
>
Aide
</Link>

</div>

</div>

</div>

</footer>
);
}