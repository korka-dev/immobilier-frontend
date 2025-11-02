import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Users, Award, Home, Heart, MapPin, Phone, Mail, Clock } from "lucide-react"

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Qui sommes nous</h1>
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">SunuVilla</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">L'Immobilier connecté à vos besoins</p>
          </div>

          {/* Contact Info Section */}
          <div className="bg-blue-50 rounded-lg p-8 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-center space-x-3">
                <MapPin className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Adresse</p>
                  <p className="text-gray-600 text-sm">Colobane, Dakar, Sénégal</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Téléphone</p>
                  <p className="text-gray-600 text-sm">+221 77 766 67 33</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">E-mail</p>
                  <p className="text-gray-600 text-sm">contact@sunuvilla.sn</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Nos horaires</p>
                  <p className="text-gray-600 text-sm">Lun-Sam 9H00 à 19H00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mission Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">SunuVilla : L'Immobilier connecté à vos besoins</h2>
              <p className="text-gray-600 mb-4">
                SunuVilla est une plateforme immobilière de nouvelle génération, alliant le meilleur du digital à une approche
                humaine et personnalisée. 
              </p>
              <p className="text-gray-600 mb-4">
                Nous connectons propriétaires, acheteurs et locataires dans un environnement sécurisé et convivial,
                facilitant ainsi toutes les transactions immobilières au Sénégal.
              </p>
              <p className="text-gray-600">
                Notre objectif est de démocratiser l'accès à l'immobilier et d'accompagner chaque Sénégalais dans la
                réalisation de ses projets de logement.
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Nos services</h3>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <Home className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700 font-medium">Achat</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700 font-medium">Vente</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700 font-medium">Location</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Heart className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700 font-medium">Gestion locative</span>
                </li>
              
              </ul>
            </div>
          </div>

          {/* Values Section */}
          <div className="bg-gray-50 rounded-lg p-8 mb-16">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Nos Valeurs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <Heart className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Confiance et transparence</h4>
                <p className="text-gray-600 text-sm">Des relations basées sur la confiance mutuelle</p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Service client exceptionnel</h4>
                <p className="text-gray-600 text-sm">Un accompagnement personnalisé à chaque étape</p>
              </div>
              <div className="text-center">
                <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Excellence et professionnalisme</h4>
                <p className="text-gray-600 text-sm">La qualité au cœur de nos prestations</p>
              </div>
              <div className="text-center">
                <Home className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Innovation technologique</h4>
                <p className="text-gray-600 text-sm">Des outils modernes pour faciliter vos démarches</p>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Prêt à commencer ?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Rejoignez des milliers de Sénégalais qui font confiance à SunuVilla
            </p>
            <div className="space-x-4">
              <a
                href="/login"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Créer un compte
              </a>
             
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

