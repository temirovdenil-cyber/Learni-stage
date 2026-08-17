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
    <header className="sticky top-0 z-50 bg-[#24075c] text-white">
      <div className="market-container">
        <div className="flex h-20 items-center gap-5">
          <Link href="/" className="shrink-0 text-2xl font-black">
            Market<span className="text-orange-400">Flash</span>
          </Link>

          <div className="hidden flex-1 overflow-hidden rounded-xl bg-white md:flex">
            <button
              type="button"
              className="flex items-center gap-2 border-r border-slate-200 bg-slate-50 px-5 text-sm font-bold text-slate-700"
            >
              Catégories
              <ChevronDown size={16} />
            </button>

            <input
              type="search"
              placeholder="Que recherchez-vous ?"
              className="min-w-0 flex-1 px-5 text-slate-900 outline-none"
            />

            <button
              type="button"
              className="flex w-16 items-center justify-center bg-orange-500 transition hover:bg-orange-600"
            >
              <Search size={21} />
            </button>
          </div>

          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/favoris"
              className="hidden rounded-xl p-3 transition hover:bg-white/10 sm:block"
            >
              <Heart size={21} />
            </Link>

            <Link
              href="/notifications"
              className="relative hidden rounded-xl p-3 transition hover:bg-white/10 sm:block"
            >
              <Bell size={21} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-400" />
            </Link>

            <Link
              href="/login"
              className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-white/10 lg:flex"
            >
              <UserRound size={20} />
              Connexion
            </Link>

            <Link
              href="/annonces/create"
              className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-black transition hover:bg-orange-600"
            >
              Déposer une annonce
            </Link>

            <button
              type="button"
              className="rounded-xl p-3 lg:hidden"
            >
              <Menu size={23} />
            </button>
          </div>
        </div>

        <div className="pb-4 md:hidden">
          <div className="flex overflow-hidden rounded-xl bg-white">
            <input
              type="search"
              placeholder="Rechercher une annonce"
              className="min-w-0 flex-1 px-4 py-3 text-slate-900 outline-none"
            />

            <button className="flex w-14 items-center justify-center bg-orange-500">
              <Search size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="hidden border-t border-white/10 bg-[#32106f] lg:block">
        <div className="market-container flex items-center gap-9 py-3 text-sm font-semibold text-violet-100">
          <Link href="/annonces" className="hover:text-orange-300">
            Toutes les annonces
          </Link>

          <Link
            href="/annonces?type=sale"
            className="hover:text-orange-300"
          >
            Ventes
          </Link>

          <Link
            href="/annonces?type=rental"
            className="hover:text-orange-300"
          >
            Locations
          </Link>

          <Link
            href="/annonces?type=auction"
            className="hover:text-orange-300"
          >
            Enchères
          </Link>

          <Link href="/messages" className="hover:text-orange-300">
            Messages
          </Link>
        </div>
      </div>
    </header>
  );
}