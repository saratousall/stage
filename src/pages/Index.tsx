import { useState } from "react";
import { RoleCard } from "@/components/RoleCard";
import { Dashboard } from "@/components/Dashboard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GraduationCap, Users, Building2, ArrowLeft } from "lucide-react";
import heroImage from "@/assets/hero-stages.jpg";

const Index = () => {
  const [selectedRole, setSelectedRole] = useState<"student" | "professor" | "gerant_entreprise" | null>(null);

  if (selectedRole) {
    return (
      <div>
        <div className="p-4">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedRole(null)}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </Button>
        </div>
        <Dashboard userRole={selectedRole} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        
        <div className="relative container mx-auto px-6 py-24">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                  🎓 Solution complète de gestion des stages
                </div>
                <h1 className="text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                  EduStage
                </h1>
                <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed">
                  La plateforme moderne qui <span className="text-accent font-semibold">révolutionne</span> la gestion des stages
                </p>
                <p className="text-lg mb-10 opacity-75">
                  Facilitez la collaboration entre étudiants, professeurs et entreprises avec nos outils innovants
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button 
                    size="lg" 
                    className="px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                    onClick={() => {
                      document.getElementById('role-selection')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Découvrir la plateforme
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:scale-105"
                    onClick={() => {
                      window.open('#demo', '_blank');
                    }}
                  >
                    Voir la démo
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 z-10"></div>
                  <img 
                    src={heroImage} 
                    alt="Gestion des stages moderne avec EduStage" 
                    className="w-full h-80 lg:h-96 object-cover"
                  />
                </div>
                {/* Floating stats */}
                <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Stages gérés</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Role Selection */}
      <div id="role-selection" className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Choisissez votre rôle
          </h2>
          <p className="text-lg text-muted-foreground">
            Accédez à votre espace personnalisé selon votre profil
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <RoleCard
            title="Étudiant"
            description="Gérez vos candidatures, missions et évaluations"
            icon={GraduationCap}
            features={[
              "Profil et CV numérique",
              "Candidatures aux offres",
              "Carnet de bord digital",
              "Suivi des missions",
              "Consultation des évaluations"
            ]}
            onSelect={() => setSelectedRole("student")}
          />
          
          <RoleCard
            title="Professeur"
            description="Supervisez et évaluez vos étudiants en stage"
            icon={Users}
            features={[
              "Validation des offres",
              "Suivi des étudiants",
              "Validation des carnets",
              "Création d'évaluations",
              "Rapports et statistiques"
            ]}
            onSelect={() => setSelectedRole("professor")}
          />
          
          <RoleCard
            title="Entreprise"
            description="Publiez des offres et gérez vos stagiaires"
            icon={Building2}
            features={[
              "Publication d'offres",
              "Sélection de candidats",
              "Attribution de missions",
              "Suivi des stagiaires",
              "Évaluations finales"
            ]}
            onSelect={() => setSelectedRole("gerant_entreprise")}
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-muted/30 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              🚀 Fonctionnalités avancées
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Une solution complète pour la gestion moderne des stages
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez comment EduStage révolutionne la collaboration entre tous les acteurs du monde des stages
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Authentification sécurisée",
                description: "Connexion sécurisée avec gestion des rôles et permissions avancées",
                icon: "🔐",
                features: ["JWT Tokens", "Rôles multiples", "SSO disponible"]
              },
              {
                title: "Suivi des missions",
                description: "Attribution et suivi en temps réel des missions avec notifications",
                icon: "📋",
                features: ["Temps réel", "Notifications", "Historique complet"]
              },
              {
                title: "Carnet de bord intelligent",
                description: "Journal numérique avec validation automatique et suggestions",
                icon: "📖",
                features: ["Auto-sauvegarde", "Templates", "Export PDF"]
              },
              {
                title: "Évaluations personnalisées",
                description: "Système d'évaluation complet et configurable selon vos besoins",
                icon: "⭐",
                features: ["Critères custom", "Grilles flexibles", "Rapports détaillés"]
              },
              {
                title: "Analytics avancés",
                description: "Tableaux de bord et statistiques pour optimiser vos processus",
                icon: "📊",
                features: ["KPIs en temps réel", "Graphiques interactifs", "Prédictions IA"]
              },
              {
                title: "Collaboration fluide",
                description: "Communication intégrée entre étudiants, professeurs et entreprises",
                icon: "💬",
                features: ["Chat intégré", "Partage fichiers", "Visioconférence"]
              }
            ].map((feature, index) => (
              <div key={index} className="group">
                <Card className="p-8 h-full bg-gradient-card border-0 hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2">
                  <div className="text-center">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>
                    
                    <div className="space-y-2">
                      {feature.features.map((feat, featIndex) => (
                        <div key={featIndex} className="flex items-center justify-center text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                          {feat}
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-hero rounded-2xl p-12 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative">
                <h3 className="text-3xl font-bold mb-4">
                  Prêt à révolutionner votre gestion des stages ?
                </h3>
                <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                  Rejoignez les centaines d'établissements qui font déjà confiance à EduStage
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4">
                    Demander une démo
                  </Button>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-4">
                    Voir les tarifs
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            © 2024 EduStage - Plateforme de gestion des stages
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
