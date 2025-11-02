import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {/* Logo image dans un cercle */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full overflow-hidden shadow-md">
                <Image
                  src="/logo-concept-2.jpg" // ton image dans le dossier public
                  alt="SunuVilla Logo"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>
              {/* Texte SunuVilla en bleu */}
              <span className="font-semibold text-xl text-blue-600">SunuVilla</span>
            </div>
            <p className="text-background/80 mb-6 max-w-md">
              Votre partenaire de confiance pour tous vos projets immobiliers. Expertise, qualité et accompagnement
              personnalisé.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-background/80 hover:text-background transition-colors">
                  Vente
                </Link>
              </li>
              <li>
                <Link href="/" className="text-background/80 hover:text-background transition-colors">
                  Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-background/80">
              <li>(+221) 77-766-67-33</li>
              <li>
                Dakar, Colobane
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-background/60">© 2025 SunuVilla. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
