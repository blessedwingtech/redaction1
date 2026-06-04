import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 py-12 mt-20 border-t border-gray-800 dark:border-gray-800">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white dark:text-gray-100 text-lg font-semibold mb-4">Rédaction Pro</h3>
            <p className="text-sm">Plateforme moderne pour journalistes indépendants</p>
          </div>
          <div>
            <h4 className="text-white dark:text-gray-100 font-medium mb-4">Liens</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white dark:hover:text-gray-200 transition">Accueil</Link></li>
              <li><Link href="/categories" className="hover:text-white dark:hover:text-gray-200 transition">Catégories</Link></li>
              <li><Link href="/about" className="hover:text-white dark:hover:text-gray-200 transition">À propos</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white dark:text-gray-100 font-medium mb-4">Légal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/mentions" className="hover:text-white dark:hover:text-gray-200 transition">Mentions légales</Link></li>
              <li><Link href="/privacy" className="hover:text-white dark:hover:text-gray-200 transition">Confidentialité</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white dark:text-gray-100 font-medium mb-4">Contact</h4>
            <p className="text-sm">contact@redactionpro.com</p>
          </div>
        </div>
        <div className="border-t border-gray-800 dark:border-gray-800 mt-8 pt-8 text-center text-sm">
          © 2026 Rédaction Pro. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
