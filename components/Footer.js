import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#19043f] text-white">
      <div className="market-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="text-2xl font-black">
            Market<span className="text-orange-400">Flash</span>
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-7 text-violet-200">
            La marketplace pour acheter, vendre et louer simplement près de
            chez vous.
          </p>
        </div>

        <div>
          <h3 className="font-black">
            Marketplace
          </h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-violet-200">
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
          </div>
        </div>

        <div>
          <h3 className="font-black">
            Mon compte
          </h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-violet-200">
            <Link href="/login" className="hover:text-orange-300">
              Connexion
            </Link>

            <Link href="/register" className="hover:text-orange-300">
              Inscription
            </Link>

            <Link href="/mes-annonces" className="hover:text-orange-300">
              Mes annonces
            </Link>

            <Link href="/favoris" className="hover:text-orange-300">
              Mes favoris
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-black">
            Aide
          </h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-violet-200">
            <Link href="/" className="hover:text-orange-300">
              Centre d'aide
            </Link>

            <Link href="/" className="hover:text-orange-300">
              Sécurité
            </Link>

            <Link href="/" className="hover:text-orange-300">
              Nous contacter
            </Link>

            <Link href="/" className="hover:text-orange-300">
              Conditions générales
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="market-container flex flex-col gap-3 py-6 text-sm text-violet-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MarketFlash</p>

          <p>
            Marketplace de vente et location entre particuliers
          </p>
        </div>
      </div>
    </footer>
  );
}