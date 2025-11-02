import { Card, CardContent } from "@/components/ui/card"
import { Home, MessageCircle, UserCheck } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Home,
      title: "Catalogue complet",
      titleMobile: "Tous les biens",
      description: "Accédez à un large éventail de biens immobiliers mis en ligne par les agences partenaires",
      descriptionMobile: "Voir tous les biens disponibles",
    },
    {
      icon: MessageCircle,
      title: "Contact direct",
      titleMobile: "Communiquez facilement",
      description: "Entrez en contact avec les propriétaires ou agences en quelques clics pour concrétiser votre projet",
      descriptionMobile: "Échangez directement avec les vendeurs",
    },
    {
      icon: UserCheck,
      title: "Transactions sécurisées",
      titleMobile: "Fiabilité garantie",
      description: "Bénéficiez d’un environnement sécurisé pour vos échanges et démarches immobilières",
      descriptionMobile: "Achetez ou louez en toute confiance",
    },
  ]

  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-extrabold text-blue-600 mb-3">
    SunuVilla
  </h1>

          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            <span className="hidden sm:inline">L’immobilier connecté à vos besoins</span>
            <span className="sm:hidden">Pourquoi nous choisir ?</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
            <span className="hidden sm:inline">
              Un site simple et sécurisé pour trouver et contacter les bons propriétaires.
            </span>
            <span className="sm:hidden">Votre projet immobilier, facilité.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="text-center border-0 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6 md:p-8">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2 md:mb-3">
                  <span className="hidden sm:inline">{feature.title}</span>
                  <span className="sm:hidden">{feature.titleMobile}</span>
                </h3>
                <p className="text-sm md:text-base text-muted-foreground font-medium">
                  <span className="hidden sm:inline">{feature.description}</span>
                  <span className="sm:hidden">{feature.descriptionMobile}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
